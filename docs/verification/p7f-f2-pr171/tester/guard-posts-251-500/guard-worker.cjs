const fs=require('node:fs'),path=require('node:path'),os=require('node:os'),assert=require('node:assert/strict'),{spawnSync}=require('node:child_process'),{createHash}=require('node:crypto');
const engine=require('./f2-engine.cjs'),[mode,shardText,shardsText]=process.argv.slice(2),shard=Number(shardText),shards=Number(shardsText),first=Number(process.env.FIRST),limit=Number(process.env.LAST);assert(first>0&&limit>=first);
assert(['ordinary','posts'].includes(mode));assert(Number.isInteger(shard)&&shard>=0&&shard<shards);assert.equal(process.env.GUARD_BOT_POSTS,mode==='posts'?'1':'0');
os.setPriority(process.pid,os.constants.priority.PRIORITY_BELOW_NORMAL);
if(process.argv.includes('--self-check')){console.log(`Worker arguments valid; priority=${os.getPriority(process.pid)}; no game run.`);process.exit(0);}
const job=`guard-${mode}-${first}-${limit}-${shard}`,file=path.join(__dirname,job+'.csv'),statusFile=path.join(__dirname,job+'-status.txt'),stop=path.join(__dirname,'STOP.txt');
const identity=spawnSync('git',['-C','/home/user/haven-c15','rev-parse','HEAD','HEAD^{tree}'],{shell:false,encoding:'utf8'});assert.equal(identity.status,0);const [head,tree]=identity.stdout.trim().split(/\r?\n/),started=Date.now();
const planned=Array.from({length:limit-first+1},(_,i)=>i+first).filter(seed=>(seed-first)%shards===shard).length*2;
let completed=0,teamGames=0,fullGames=0,trainingGames=0,leadChanges=0,playedWeeks=0,fallen=0;
fs.writeFileSync(file,'mode,shard,seed,difficulty,weeks,fallen,team,postedFullBarracks,training,assignments,leadChanges,maxTeams,maxFullBarracks,maxTrainingBarracks,commands_sha256,allFullBarracks,maxAllFullBarracks,volunteers,graduates\n');
function status(exit){fs.writeFileSync(statusFile,`HEAD ${head}\nTree ${tree}\nMode ${mode}\nShard ${shard}/${shards}\nGames ${completed}/${planned}\nTeams ${teamGames}\nFull Barracks ${fullGames}\nTraining ${trainingGames}\nLead changes ${leadChanges}\nWeeks ${playedWeeks}\nFallen ${fallen}\nElapsed seconds ${((Date.now()-started)/1000).toFixed(1)}\nExit: ${exit}\n`);}
status('RUNNING');
try{
 for(let seed=first+shard;seed<=limit;seed+=shards)for(const difficulty of ['normal','easy']){
  if(fs.existsSync(stop)){status('CANCELLED');console.log('Cancelled after another job failure; not a pass.');process.exit(2);}
  let team=false,full=false,training=false,allFull=false,maxTeams=0,maxFull=0,maxTraining=0,maxAllFull=0,volunteers=0,graduates=0;
  const run={seed,difficulty,weeks:104};
  const result=engine.runGuard(run,{execute(state,raw){const r=engine.execute(state,raw);if(r.success){
   const s=r.next,groups={};for(const n of s.npcs)if(n.postTileId)groups[n.postTileId]=(groups[n.postTileId]??0)+1;
   const teams=Object.values(groups).filter(n=>n>1).length;
   const filled=s.city.tiles.filter(t=>t.building?.enabled&&t.building.typeId==='military-barracks'&&t.building.workers===engine.core.buildingWorkerCap(t.building.typeId,t.building.level));
   const fullCamps=filled.filter(t=>groups[t.id]).length;
   const camps=Object.values(s.city.society.garrison).filter(g=>g.recruits.some(n=>n>0)).length;
   team ||= teams>0;full ||= fullCamps>0;training ||= camps>0;allFull ||= filled.length>0;maxTeams=Math.max(maxTeams,teams);maxFull=Math.max(maxFull,fullCamps);maxTraining=Math.max(maxTraining,camps);maxAllFull=Math.max(maxAllFull,filled.length);
   for(const row of r.report?.garrison??[]){volunteers+=row.volunteers;graduates+=row.soldiers;}
  }return r;}});
  if(result.failure){const failure=`${mode} shard=${shard} seed=${seed} ${difficulty}: ${result.failure.property} step=${result.failure.step}: ${result.failure.message}`;fs.writeFileSync(stop,failure+'\n');fs.writeFileSync(path.join(__dirname,job+'-replay.json'),JSON.stringify(engine.toReplay(run,result),null,2)+'\n');throw Error(failure);}
  assert.equal(!!result.preparedPosts,mode==='posts');assert(result.weeksPlayed===104||result.fallen,'Incomplete game without a legitimate fall');
  const assign=result.coverage.ASSIGN_NPC.accepted,leads=result.coverage.SET_POST_LEAD.accepted,hash=createHash('sha256').update(JSON.stringify(result.commands)).digest('hex');
  fs.appendFileSync(file,[mode,shard,seed,difficulty,result.weeksPlayed,Number(result.fallen),Number(team),Number(full),Number(training),assign,leads,maxTeams,maxFull,maxTraining,hash,Number(allFull),maxAllFull,volunteers,graduates].join(',')+'\n');
  completed++;teamGames+=Number(team);fullGames+=Number(full);trainingGames+=Number(training);leadChanges+=leads;playedWeeks+=result.weeksPlayed;fallen+=Number(result.fallen);status('RUNNING');
  if(completed%10===0)console.log(`${job}: ${completed}/${planned}; team=${teamGames}; full=${fullGames}; training=${trainingGames}; leads=${leadChanges}`);
 }
 assert.equal(completed,planned);status(0);console.log(`${job}: ${completed}/${planned}; weeks=${playedWeeks}; fallen=${fallen}; teams=${teamGames}; full=${fullGames}; training=${trainingGames}; leads=${leadChanges}; violations=0; exit=0`);
}catch(error){if(!fs.existsSync(stop))fs.writeFileSync(stop,String(error)+'\n');status(1);console.error(String(error));process.exitCode=1;}

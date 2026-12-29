const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const engine=require(process.argv[2]==='focused'?'./bot-focused-engine.cjs':process.argv[2]==='prepared'?'./bot-prepared-engine.cjs':process.argv[2]==='proposed'?'./bot-engine.cjs':'./f2-engine.cjs'),mode=process.argv[2];
const rows=['seed,difficulty,weeks,fallen,teamGame,BarracksGame,fullBarracksGame,trainingGame,assignAccepted,leadAccepted'];
const difficulties=process.env.DIFFICULTIES?.split(',')??['normal','easy'],tag=process.env.BOT_TAG??mode;
let teamGames=0,camps=0,fullCamps=0,trainedGames=0,assign=0,leads=0;
for(let seed=1;seed<=20;seed++)for(const difficulty of difficulties){
  let team=false,camp=false,full=false,training=false;
  const result=engine.runGuard({seed,difficulty,weeks:104},{preparedPosts:mode==='prepared'||mode==='focused',execute(value,raw){
    const r=engine.execute(value,raw);if(r.success){
      const s=r.next,groups={};for(const n of s.npcs)if(n.postTileId)groups[n.postTileId]=(groups[n.postTileId]??0)+1;
      team ||= Object.values(groups).some(n=>n>1);
      for(const t of s.city.tiles)if(t.building?.typeId==='military-barracks'&&t.building.enabled&&groups[t.id]){
        camp ||= t.building.workers>0;full ||= t.building.workers===engine.core.buildingWorkerCap(t.building.typeId,t.building.level);
      }
      training ||= Object.keys(s.city.society.garrison).length>0;
    }return r;
  }});
  assert.equal(result.failure,null,result.failure?JSON.stringify(result.failure):'');
  const a=result.coverage.ASSIGN_NPC.accepted,l=result.coverage.SET_POST_LEAD.accepted;assign+=a;leads+=l;teamGames+=Number(team);camps+=Number(camp);fullCamps+=Number(full);trainedGames+=Number(training);
  const row=[seed,difficulty,result.weeksPlayed,Number(result.fallen),Number(team),Number(camp),Number(full),Number(training),a,l].join(',');rows.push(row);console.log(row);
  fs.writeFileSync(path.join(__dirname,`bot-${tag}.txt`),rows.join('\n')+'\nRUNNING\n');
}
const summary=`mode=${mode}; seeds=20; games=${20*difficulties.length}; targetWeeks=104; teamGames=${teamGames}; BarracksGames=${camps}; fullBarracksGames=${fullCamps}; trainingGames=${trainedGames}; assignments=${assign}; leadChanges=${leads}; violations=0; exit=0`;
rows.push(summary,'Exit: 0');fs.writeFileSync(path.join(__dirname,`bot-${tag}.txt`),rows.join('\n')+'\n');console.log(summary);

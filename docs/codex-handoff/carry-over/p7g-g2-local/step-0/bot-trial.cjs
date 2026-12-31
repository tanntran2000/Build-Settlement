const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const [mode='camp',seedsText='20',weeksText='104']=process.argv.slice(2),seeds=+seedsText,weeks=+weeksText;
assert(['ordinary','camp'].includes(mode));
const e=require('./engines/'+(mode==='camp'?'camp':'trial')+'.cjs');
const baseline=mode==='ordinary'?require('./engines/main.cjs'):null;
const dir=path.join(__dirname,'measurements');fs.mkdirSync(dir,{recursive:true});
const rows=['mode\tseed\tdifficulty\tweeks\tcommands\tfallen\tfailure\tstep\tmessage\tbaselineSame'];
const counts=new Map();let changed=0,failures=0;
function count(key,ok){const row=counts.get(key)??[0,0];row[0]++;row[1]+=+ok;counts.set(key,row);}
for(let seed=0;seed<seeds;seed++)for(const difficulty of ['normal','easy']){
 const run={seed,difficulty,weeks,preparedCamp:mode==='camp',preparedPosts:false};
 const out=e.runGuard(run,{execute(s,raw){const r=e.executeCharacterLifeCommand(s,raw);if(Object.isFrozen(s)){
  const type=raw&&typeof raw==='object'&&!Array.isArray(raw)?raw.type:'MALFORMED';count(type??'MALFORMED',r.success);
  if(type==='CAMP_ANSWER'){const a=raw.answer;count('CAMP_ANSWER/'+a?.kind,r.success);if(a?.kind==='attack'){
   if(a.npcId)count('attack/lead',r.success);if(a.guards>0&&a.soldiers>0)count('attack/mixed',r.success);if(a.sell?.length)count('attack/sell',r.success);
  }}
  if(type==='ANSWER_LEADER')count('ANSWER_LEADER/'+raw.choice,r.success);
 }return r;}});
 let same='N/A';if(baseline){const old=baseline.runGuard(run,{execute:baseline.executeCharacterLifeCommand});same=JSON.stringify(old.commands)===JSON.stringify(out.commands)&&JSON.stringify(old.hashes)===JSON.stringify(out.hashes);changed+=+!same;}
 failures+=+!!out.failure;
 rows.push([mode,seed,difficulty,out.weeksPlayed,out.commands.length,+out.fallen,out.failure?.property??'none',out.failure?.step??0,out.failure?.message??'none',same].join('\t'));
 fs.writeFileSync(path.join(dir,mode+'-20-seeds.tsv'),rows.join('\n')+'\n');
 if(out.failure)fs.writeFileSync(path.join(dir,`${mode}-${seed}-${difficulty}-failure.txt`),`seed ${seed}; difficulty ${difficulty}; step ${out.failure.step}\n${out.failure.message}\nlast commands\n${out.commands.slice(-12).map(c=>JSON.stringify(c)).join('\n')}\n`);
}
fs.writeFileSync(path.join(dir,mode+'-commands.tsv'),'command\ttried\taccepted\n'+[...counts].sort((a,b)=>a[0].localeCompare(b[0])).map(([k,v])=>[k,...v].join('\t')).join('\n')+'\n');
console.log(`${mode}: ${seeds*2} games, requested ${weeks} weeks, ${failures} violations; ordinary changed games ${changed}`);
for(const [k,v] of counts)if(/CAMP|INSIDE|ADMIT|ANSWER_CALL|ANSWER_LEADER|attack\//.test(k))console.log(k,...v);
process.exitCode=failures||changed?1:0;

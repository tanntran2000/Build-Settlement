const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const camp=require('./camp-engine.cjs'),trial=require('./trial-engine.cjs'),base=require('./base-bot-engine.cjs');
const out=path.join(__dirname,'measurements');fs.mkdirSync(out,{recursive:true});
const write=(name,rows)=>fs.writeFileSync(path.join(out,name),rows.map(r=>r.join('\t')).join('\n')+'\n');
const counts={},runs=[['seed','difficulty','weeks','steps','fallen','failure']];
if(process.argv[2]!=='ordinary'){
for(let seed=0;seed<20;seed++)for(const difficulty of ['normal','easy']){
  const r=camp.runGuard({seed,difficulty,weeks:104,preparedCamp:true},{execute(s,c){const type=c?.type,kind=type==='CAMP_ANSWER'?c.answer?.kind:type==='CAMP_GUARD'?'guard':null;
    const result=camp.executeCharacterLifeCommand(s,c);if(kind){const row=counts[kind]??={tried:0,accepted:0};row.tried++;row.accepted+=Number(result.success);}return result;}});
  runs.push([seed,difficulty,r.weeksPlayed,r.commands.length,Number(r.fallen),r.failure?.message??'none']);
  if(r.failure){write('bot-20-runs.tsv',runs);throw Error('Camp bot seed '+seed+' '+difficulty+' '+r.failure.property+' step '+r.failure.step+': '+r.failure.message);}
  console.log('camp bot '+seed+' '+difficulty+' '+r.weeksPlayed+' weeks');
}
write('bot-20-runs.tsv',runs);write('bot-camp-commands.tsv',[['kind','tried','accepted'],...Object.entries(counts).map(([kind,c])=>[kind,c.tried,c.accepted])]);
}
function project(s){const copy=structuredClone(s);delete copy.camp;copy.npcs.forEach(n=>delete n.raiders);copy.city.society.rulesetId='tile-society-23';return JSON.stringify(copy);}
const parity=[['head','seed','difficulty','commands','successful','byteMismatches']];
for(let seed=0;seed<3;seed++)for(const difficulty of ['normal','easy']){
  const a=[],b=[],run={seed,difficulty,weeks:20,preparedCamp:false,preparedPosts:false};
  const old=base.runGuard(run,{execute(s,c){const r=base.executeCharacterLifeCommand(s,c);if(r.success)a.push(JSON.stringify(r.next));return r;}});
  const next=trial.runGuard(run,{execute(s,c){const r=trial.executeCharacterLifeCommand(s,c);if(r.success)b.push(project(r.next));return r;}});
  assert.deepEqual(next.commands,old.commands,'ordinary command tape changed');assert.deepEqual(a,b,'ordinary state bytes changed');assert.equal(old.failure,null);assert.equal(next.failure,null);
  parity.push([trial.__sourceHead,seed,difficulty,old.commands.length,a.length,0]);
}
write('ordinary-bot-parity.tsv',parity);console.log('ordinary bot command/state parity complete');

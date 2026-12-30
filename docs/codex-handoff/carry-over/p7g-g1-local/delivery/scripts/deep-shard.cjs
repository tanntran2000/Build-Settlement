const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict'),{performance}=require('node:perf_hooks');
const mode=process.env.GUARD_BOT_CAMP==='1'?'camp':'ordinary',first=Number(process.env.GUARD_BOT_FIRST_SEED),seeds=Number(process.env.GUARD_BOT_SEEDS),weeks=Number(process.env.GUARD_BOT_WEEKS??104),dir=process.env.GUARD_BOT_DELIVERY_OUT;
assert(dir);assert(Number.isInteger(first)&&first>=0&&Number.isInteger(seeds)&&seeds>0&&Number.isInteger(weeks)&&weeks>0);
fs.mkdirSync(dir,{recursive:true});const id=mode+'-'+first+'-'+seeds,prefix=path.join(dir,id),e=require('./'+(mode==='camp'?'camp':'trial')+'-engine.cjs'),C=e.core;
assert.equal(C.NPC_CAMP.enabled,mode==='camp');assert.equal(e.__sourceHead,process.env.GUARD_BOT_HEAD);fs.writeFileSync(prefix+'.pid',String(process.pid));
const count={kidnaps:0,leaderCaptured:0,answers:0,attacksWon:0,attacksLost:0,ransoms:0,joined:0,sold:0},commands=Object.fromEntries(['guard','word','scout','ransom','attack'].map(k=>[k,{tried:0,accepted:0}]));
const start=performance.now();let games=0,played=0,steps=0,fallen=0,priorWallMs=0;
const header='head\tmode\tseed\tdifficulty\trequestedWeeks\tplayedWeeks\tsteps\tfallen\tfailureProperty\tfailureStep\tfailureMessage\n';
if(process.env.GUARD_BOT_RESUME_FROM){const old=path.join(process.env.GUARD_BOT_RESUME_FROM,id),s=JSON.parse(fs.readFileSync(old+'.status.txt','utf8')),rows=fs.readFileSync(old+'.tsv','utf8').trim().split(/\r?\n/);assert.equal(s.head,e.__sourceHead);assert.equal(s.tree,e.__sourceTree);assert.equal(s.mode,mode);assert.equal(s.first,first);assert.equal(s.seeds,seeds);assert.equal(s.weeks,weeks);assert.equal(rows.length,s.games+1);assert(rows.slice(1).every(r=>r.split('\t')[8]==='none'));games=s.games;played=s.played;steps=s.steps;fallen=s.fallen;priorWallMs=s.wallMs;Object.assign(count,s.counts);for(const k of Object.keys(commands))Object.assign(commands[k],s.commands[k]);fs.writeFileSync(prefix+'.tsv',rows.join('\n')+'\n');}
else fs.writeFileSync(prefix+'.tsv',header);
const resumedGames=games;
// Append-only journal avoids overwriting/renaming a file while Windows readers have it open.
function publish(state,exit){const record=JSON.stringify({head:e.__sourceHead,tree:e.__sourceTree,mode,first,seeds,weeks,games,played,steps,fallen,counts:count,commands,resumedGames,wallMs:priorWallMs+performance.now()-start,state,...(exit===undefined?{}:{exit})})+'\n';fs.appendFileSync(prefix+'.journal.txt',record);if(state==='complete'||state==='failed')fs.writeFileSync(prefix+'.status.txt',record);}
publish('running');
try{
let ordinal=0;for(let seed=first;seed<first+seeds;seed++)for(const difficulty of ['normal','easy']){if(ordinal++<resumedGames)continue;
  const result=e.runGuard({seed,difficulty,weeks,preparedCamp:mode==='camp',preparedPosts:false},{execute(input,raw){const out=e.executeCharacterLifeCommand(input,raw);
    // Only the frozen primary dispatch counts; the independent unfrozen refusal probe does not.
    if(!Object.isFrozen(input))return out;const type=raw&&typeof raw==='object'?Object.getOwnPropertyDescriptor(raw,'type')?.value:null;
    const answer=type==='CAMP_ANSWER'?Object.getOwnPropertyDescriptor(raw,'answer')?.value:null,kind=type==='CAMP_GUARD'?'guard':answer&&typeof answer==='object'?Object.getOwnPropertyDescriptor(answer,'kind')?.value:null;
    if(typeof kind==='string'&&Object.hasOwn(commands,kind)){commands[kind].tried++;commands[kind].accepted+=Number(out.success);}
    if(!out.success)return out;if(type==='CAMP_ANSWER')count.answers++;
    if(type==='END_WEEK'){
      const beforeHeld=new Map(input.camp.held.map(r=>[r.npc.character.id,r])),report=out.report?.camp;
      for(const row of out.next.camp.held){const old=beforeHeld.get(row.npc.character.id);if(!old){if(input.camp.answer?.kind==='attack'&&input.camp.answer.npcId===row.npc.character.id)count.leaderCaptured++;else count.kidnaps++;}if(row.joined&&!old?.joined)count.joined++;}
      count.attacksWon+=Number(report?.lines.includes(C.NPC_CAMP_TEXT.won)??false);count.attacksLost+=Number(report?.lines.includes(C.NPC_CAMP_TEXT.lost)??false);count.ransoms+=Number(report?.lines.includes(C.NPC_CAMP_TEXT.ransom)??false);count.sold+=report?.sold?.length??0;
    }return out;
  }});
  games++;played+=result.weeksPlayed;steps+=result.commands.length;fallen+=Number(result.fallen);
  const failure=result.failure;fs.appendFileSync(prefix+'.tsv',[e.__sourceHead,mode,seed,difficulty,weeks,result.weeksPlayed,result.commands.length,Number(result.fallen),failure?.property??'none',failure?.step??0,(failure?.message??'none').replace(/[\t\r\n]/g,' ')].join('\t')+'\n');
  publish(failure?'failed':'running',failure?1:undefined);
  if(failure)throw Error('Guard violation '+seed+' '+difficulty+' '+failure.property+' step '+failure.step+': '+failure.message);
  assert(result.fallen||result.weeksPlayed===weeks,'nonfallen game ended early');
}
publish('complete',0);console.log(id+' '+games+' games '+played+' weeks, 0 violations');
}catch(error){publish('failed',1);console.error(error.stack??error);process.exitCode=1;}

import * as M from './base-c1b2.mjs'; import * as F from './f5.mjs';
const [from,count,weeks]=process.argv.slice(2).map(Number);
const strip=s=>JSON.stringify(s);
const rep=r=>r?JSON.stringify(r):'';
let cmds=0,skipped=0,ends=0,posted=0,bad=0,acc={};
for(let seed=from;seed<from+count;seed++)for(const difficulty of ['normal','easy']){
 const run={seed,weeks,difficulty};const g=M.bot.runGuard(run);if(g.failure)console.log('main bot failure',seed,g.failure);
 let sm=M.bot.startSession(run),sf=F.bot.startSession(run);
 if(strip(sm)!==strip(sf)){console.log('START differs',seed);bad++;continue;}
 for(const [i,raw] of g.commands.entries()){
  if(raw?.type==='ASSIGN_NPC'&&['military-barracks','watch-house'].includes(sm.city.tiles.find(t=>t.id===raw.tileId)?.building?.typeId)){skipped++;continue;}
  let rm,rf;try{rm=M.sim.executeCharacterLifeCommand(sm,structuredClone(raw));}catch(e){rm={thrown:String(e)};}
  cmds++;
  if(!rm.success&&rm.error?.code==='POST_OCCUPIED'){skipped++;continue;}
  try{rf=F.sim.executeCharacterLifeCommand(sf,structuredClone(raw));}catch(e){rf={thrown:String(e)};}
  const a=rm.success?strip(rm.next)+rep(rm.report):JSON.stringify(rm),b=rf.success?strip(rf.next)+rep(rf.report):JSON.stringify(rf);
  if(a!==b){let k=0;while(a[k]===b[k])k++;console.log('DIFF',seed,difficulty,i,JSON.stringify(raw).slice(0,200),'\n M',a.slice(Math.max(0,k-120),k+120),'\n F',b.slice(Math.max(0,k-120),k+120));bad++;break;}
  if(rm.success){sm=rm.next;sf=rf.next;acc[raw.type]=(acc[raw.type]??0)+1;if(raw.type==='END_WEEK'){ends++;posted+=sm.npcs.filter(n=>n.postTileId).length;}}
 }}
console.log(JSON.stringify({from,count,weeks,cmds,skipped,ends,postedNpcWeeks:posted,bad,assign:acc.ASSIGN_NPC,acceptedTypes:Object.keys(acc).length}));

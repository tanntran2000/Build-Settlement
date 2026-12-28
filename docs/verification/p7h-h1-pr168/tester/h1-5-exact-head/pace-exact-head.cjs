const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const policy=process.argv[2],out=__dirname,{core,execute}=require('./trial-engine.cjs');
assert(['rush','careful'].includes(policy));
const meta=JSON.parse(fs.readFileSync(path.join(out,'head.json'),'utf8')),rows=[];
const rare=Object.entries(core.ITEM_CATALOG).find(([,r])=>r.rarity==='rare'&&r.category!=='material')[0];
function initial(seed){
 const made=core.createCharacterLifeSession(seed,{...structuredClone(core.DEFAULT_PLAYER_DRAFT),currentName:'Pace Keeper'});assert(made.success);
 const s=made.value,stock=s.city.world.settlements[s.city.world.activeSettlementId].inventory;
 for(const key of Object.keys(stock))stock[key]=100_000_000;
 s.city.society.wallRing=3;s.city.tiles.find(t=>t.id==='estate-2').building={typeId:'retainers-hall',level:2,workers:0,enabled:true};
 return s;
}
function doCommand(s,raw){const result=execute(s,{expectedRevision:s.city.revision,...raw});assert(result.success,JSON.stringify({raw,error:result.error}));return result.next;}
function common(s){
 const society=s.city.society,base={expectedRevision:s.city.revision};
 if(s.city.phase==='report')return{...base,type:'NEXT_WEEK'};
 if(society.pendingCard){const stock=s.city.world.settlements[s.city.world.activeSettlementId].inventory;
  const option=core.crisisOptions(society.pendingCard.kind,{population:core.societyPopulation(society),goldMilli:stock.gold,security:society.order.security,promisePending:society.crisis.promise!==null}).find(r=>r.available);assert(option);
  return{...base,type:'CHOOSE_CARD_OPTION',cardId:society.pendingCard.id,option:option.option};}
 if(s.player.purse.robbery)return{...base,type:'ANSWER_ROBBERY',option:'let-go'};
 return null;
}
for(let seed=0;seed<200;seed++){
 let s=initial(seed),steps=0;
 while(!s.player.wander.meeting){const maintenance=common(s);if(maintenance)s=doCommand(s,maintenance);
  else if(core.actionPointsLeft(s)===0)s=doCommand(s,{type:'END_WEEK',expectedWeek:s.city.world.week});
  else s=doCommand(s,{type:'GO_OUT',place:'streets'});
 }
 s=doCommand(s,{type:'ANSWER_MEETING',choice:'introduce'});
 // Exact-head version: the week's log stays (a wiped log is refused since fix-1). The count starts in the
 // first planning week with at least two action points left: the week of the meeting, or the next one.
 while(core.actionPointsLeft(s)<2||s.city.phase!=='planning'){const m=common(s);s=doCommand(s,m??{type:'END_WEEK',expectedWeek:s.city.world.week});}
 s.player.purse.moneyMilli=1_000_000_000;
 const id=s.player.wander.known[0].id,startWeek=s.city.world.week;let points=0,husbands=0,result='limit';
 while(s.city.world.week-startWeek<300&&steps++<4000){
  if(s.npcs.some(n=>n.character.id===id)){result='joined';break;}
  if(s.city.society.crisis.stage==='fallen'){result='fallen';break;}
  const maintenance=common(s);if(maintenance){s=doCommand(s,maintenance);continue;}
  const row=s.player.wander.known.find(row=>row.id===id);if(!row){result='left';break;}
  if(row.card){husbands++;s.player.purse.moneyMilli=1_000_000_000;s=doCommand(s,{type:'ANSWER_HUSBAND',id,choice:'pay'});continue;}
  const used=s.player.actions.entries.filter(e=>e.npcId===id&&(e.action==='visit'||e.action==='persuade')).length;
  if(used>=2||policy==='careful'&&row.suspicion>=70){s=doCommand(s,{type:'END_WEEK',expectedWeek:s.city.world.week});continue;}
  if(row.affection>80&&row.suspicion<=60&&(row.askFrom===null||s.city.world.week>=row.askFrom))s=doCommand(s,{type:'PERSUADE',id,homeTileId:'estate-2'});
  else {const items=s.city.society.items,itemId=items.nextItemId++,target=core.ITEM_CATALOG[rare].category==='consumable'?items.consumables:items.inventory;
   target.push({id:itemId,defId:rare});s=doCommand(s,{type:'VISIT',id,action:'gift',itemId});}
  points++;
 }
 rows.push({seed,result,weeks:s.city.world.week-startWeek+1,points,husbands});
 if((seed+1)%20===0)console.log(policy+': '+(seed+1)+'/200 courtships');
}
const complete=rows.filter(r=>r.result==='joined');
const percentile=(key,p)=>{const values=complete.map(r=>r[key]).sort((a,b)=>a-b);return values[Math.floor((values.length-1)*p)];};
const median=key=>{const values=complete.map(r=>r[key]).sort((a,b)=>a-b),n=values.length;return n%2?values[(n-1)/2]:(values[n/2-1]+values[n/2])/2;};
const expected=policy==='rush'?{weeks:14,points:24,husbands:1.9}:{weeks:23,points:28,husbands:0};
const measured={weeks:{p10:percentile('weeks',.1),median:median('weeks'),p90:percentile('weeks',.9)},pointsMedian:median('points'),husbandsMedian:median('husbands'),husbandsMean:complete.reduce((a,r)=>a+r.husbands,0)/complete.length};
const data={head:meta.head,tree:meta.tree,policy,attempted:200,joined:complete.length,censored:rows.filter(r=>r.result!=='joined'),expected,measured,
 weekMedianDeviation:(measured.weeks.median/expected.weeks-1),pointsMedianDeviation:(measured.pointsMedian/expected.points-1),
 fixture:'Actual street meeting, log kept, count from the first week with two action points left; unfiltered traits/likes; two accepted courtship actions/week, rare gifts; Persuade only above 80 and suspicion <=60, respecting wait. Careful skips at suspicion >=70. Funded city, supplied rare gifts and sufficient Purse for Pay; no dates/intimacy/prints. All gameplay actions and End Weeks use the public executor. 200 attempts, censored outcomes retained.',rows};
fs.writeFileSync(path.join(out,'pace-'+policy+'.json'),JSON.stringify(data,null,2)+'\n');console.log(JSON.stringify({...data,rows:undefined,censored:data.censored.length}));

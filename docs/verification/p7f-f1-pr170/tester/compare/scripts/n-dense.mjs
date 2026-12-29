import * as M from './main.mjs'; import * as F from './f2.mjs';
const C=M.core,[from,count,weeks]=process.argv.slice(2).map(Number);
const strip=s=>{const c=structuredClone(s);delete c.city.society.garrison;c.city.society.rulesetId='R';for(const n of c.npcs)delete n.postLead;return JSON.stringify(c);};
const rep=r=>{if(!r)return '';if(r.newLeads)throw Error('newLeads');return JSON.stringify(r);};
const LAY=[['field-1','farm'],['plain-1','processor'],['forest-1','logging'],['ore-1','mine'],['spec-1','town-market'],['spec-2','smithy'],['service-1','military-barracks'],['service-2','watch-house'],['service-3','town-hall'],['slum-1','drug-store'],['service-4','hospital'],['plain-2','workshop']];
export function dense(seed){
 const rnd=C.createSeededRandom(seed*7919+13),R=(a,b)=>a+Math.floor(rnd()*(b-a+1));
 const s=M.fx.town(seed);const beds=Number(process.env.BEDS??8);
 M.fx.populate(s,[...Array(beds).fill('estate-2'),...Array(beds).fill('house-5'),'estate-1']);
 const soc=s.city.society;soc.classes.free=4000;for(const g of ['makers','luminaries','merchants'])soc.classes[g]={common:200,elite:10};
 s.city.world.settlements[s.city.world.activeSettlementId].cohorts.find(c=>c.id==='weekly_middle').count=C.societyPopulation(soc);
 s.player.purse.moneyMilli=50_000_000; const st=M.fx.stock(s);for(const k of Object.keys(st))if(typeof st[k]==='number')st[k]=50_000_000;for(const k of Object.keys(soc.stocksMilli))soc.stocksMilli[k]=5_000_000;
 for(const [id,typeId] of LAY){const t=s.city.tiles.find(t=>t.id===id);if(!t)continue;const lv=typeId==='watch-house'?1:R(1,2);t.building={typeId,level:lv,workers:C.buildingWorkerCap(typeId,lv),enabled:true};
  if(!C.isTileTrialState(s.city)){t.building.level=1;t.building.workers=C.buildingWorkerCap(typeId,1);if(!C.isTileTrialState(s.city)){t.building=null;}}}
 let item=soc.items.nextItemId;const defs=Object.values(C.ITEM_CATALOG).filter(d=>d.kind==='npc'&&['necklace','ring','weapon'].includes(d.slot));
 for(const n of [...s.npcs].sort((a,b)=>a.character.id<b.character.id?-1:1)){for(const k of Object.keys(n.character.skills))n.character.skills[k]=R(40,100);n.life.stress=R(0,70);n.household.obedience=R(50,90);if(n.household.contract)n.household.contract.weeksLeft=R(8,60);n.character.relationshipToPlayer.affection=R(0,90);n.character.relationshipToPlayer.attraction=R(0,90);
  if(rnd()<.6){const d=defs[R(0,defs.length-1)];const e={[d.slot]:{id:item,defId:d.id??Object.keys(C.ITEM_CATALOG).find(k=>C.ITEM_CATALOG[k]===d)}};soc.items.equipped[n.character.id]=e;item++;}}
 soc.items.nextItemId=item;
 const ids=s.npcs.map(n=>n.character.id).sort();for(let i=0;i<ids.length;i++)for(let j=i+1;j<ids.length;j++)if(rnd()<.35&&[ids[i],ids[j]].every(x=>s.bonds.filter(b=>b.a===x||b.b===x).length<C.NPC_BONDS.bonds.maxPerNpc))s.bonds.push({a:ids[i],b:ids[j],closeness:R(0,100),rivalry:R(0,100),lovers:false,since:1});
 if(!C.isLiveCharacterLifeSessionState(s))throw Error('dense start invalid '+seed);
 return {s,rnd,R};
}
if(process.argv[1].endsWith('n-dense.mjs')){
let bad=0,ends=0,posted=0,acc={},fell=0;const tm=[],tf=[];
for(let seed=from;seed<from+count;seed++){
 const {s,rnd,R}=dense(seed);let sm=s;
 const t=M.pers.serializeCharacterLifeSave(sm);const l=F.pers.deserializeCharacterLifeSave(t.text);if(!l.success)throw Error('F1 load '+l.error.message);let sf=l.state;
 const step=raw0=>{const raw={expectedRevision:sm.city.revision,...raw0};let a=performance.now();const rm=M.sim.executeCharacterLifeCommand(sm,raw);let b=performance.now();const rf=F.sim.executeCharacterLifeCommand(sf,raw);let c=performance.now();
  if(raw.type==='END_WEEK'){tm.push(b-a);tf.push(c-b);}
  const x=rm.success?strip(rm.next)+rep(rm.report):JSON.stringify(rm),y=rf.success?strip(rf.next)+rep(rf.report):JSON.stringify(rf);
  if(x!==y){let k=0;while(x[k]===y[k])k++;console.log('DIFF',seed,sm.city.world.week,JSON.stringify(raw),'\n M',x.slice(Math.max(0,k-150),k+100),'\n F',y.slice(Math.max(0,k-150),k+100));bad++;return null;}
  if(rm.success){sm=rm.next;sf=rf.next;acc[raw.type]=(acc[raw.type]??0)+1;}return rm;};
 let ok=true;
 const free=()=>C.managerSlotTileIds(sm.city).filter(id=>!sm.npcs.some(n=>n.postTileId===id));
 for(let w=0;w<weeks&&ok;w++){
  for(const n of [...sm.npcs]){if(n.postTileId===null&&n.household.home!=='estate-1'){const f=free();if(f.length&&step({type:'ASSIGN_NPC',npcId:n.character.id,tileId:f[R(0,f.length-1)]})===null){ok=false;break;}}}
  for(let k=0;k<4&&ok&&sm.npcs.length;k++){const n=sm.npcs[R(0,sm.npcs.length-1)],id=n.character.id,q=R(0,5);const r=step(q===0?{type:'UNASSIGN_NPC',npcId:id}:q===1?{type:'NPC_ACTION',npcId:id,action:['talk','praise','discipline','orderRest'][R(0,3)]}:q===2?{type:'SET_ENABLED',tileId:LAY[R(0,11)][0],enabled:rnd()<.8}:q===3?{type:'SET_WORKERS',tileId:LAY[R(0,11)][0],workers:R(0,8)}:q===4?{type:'RELEASE_NPC',npcId:rnd()<.15?id:'x'}:{type:'SET_TRAINING',npcId:id,skill:rnd()<.5?'technical':null});if(r===null)ok=false;}
  if(!ok)break;
  for(let k=0;k<6&&ok;k++){const card=sm.city.society.pendingCard;let raw;
   if(card){const o=C.crisisOptions(card.kind,{population:C.societyPopulation(sm.city.society),goldMilli:M.fx.stock(sm).gold,security:sm.city.society.order.security,promisePending:sm.city.society.crisis.promise!==null}).find(o=>o.available);raw={type:'CHOOSE_CARD_OPTION',cardId:card.id,option:o.option};}
   else if(sm.player.purse.robbery)raw={type:'ANSWER_ROBBERY',option:'let-go'};
   else if(sm.player.actions.pending)raw={type:'ANSWER_REFUSAL',choice:'accept'};
   else {posted+=sm.npcs.filter(n=>n.postTileId).length;raw={type:'END_WEEK',expectedWeek:sm.city.world.week};}
   const r=step(raw);if(r===null){ok=false;break;}if(!r.success){fell++;ok=false;break;}
   if(raw.type==='END_WEEK'){ends++;if(!step({type:'NEXT_WEEK'})?.success){fell++;ok=false;}break;}
  }
 }}
const med=a=>[...a].sort((x,y)=>x-y)[a.length>>1]?.toFixed(2);
console.log(JSON.stringify({from,count,weeks,bad,ends,stoppedEarly:fell,postedNpcWeeks:posted,medMain:med(tm),medF1:med(tf),acc}));}

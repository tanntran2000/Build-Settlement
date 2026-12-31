import * as M from './engine.mjs';
const {core:C,sim:S,pers:P,tnpc:T}=M;let geared=0,kept=0,wons=0,rolls=0,ledN=0,refused=0;
const wearNpc=Object.keys(C.ITEM_CATALOG).filter(i=>C.ITEM_CATALOG[i].kind==='npc'&&C.isWearable(C.ITEM_CATALOG[i])&&C.isOpenItemSlot(C.ITEM_CATALOG[i].slot));
const wearLord=Object.keys(C.ITEM_CATALOG).find(i=>C.ITEM_CATALOG[i].kind==='player'&&C.isWearable(C.ITEM_CATALOG[i]));
const allIds=s=>{const i=s.city.society.items;return [...i.inventory,...i.storage.map(r=>r.item),...Object.values(i.equipped).flatMap(w=>Object.values(w))].map(r=>r.id).sort((a,b)=>a-b).join();};
const dress=(s,rng)=>{const i=s.city.society.items;const free=Math.floor(rng()*3);while(i.inventory.length<C.ITEM_TRIAL.inventoryCap)i.inventory.push({id:i.nextItemId++,defId:wearLord});
 i.storage=[];while(i.storage.length<C.ITEM_TRIAL.storageCap-free)i.storage.push({item:{id:i.nextItemId++,defId:wearLord},expiresWeek:s.city.world.week+3});
 for(const n of s.npcs)if(!i.equipped[n.character.id]&&rng()<.6){const a=wearNpc[Math.floor(rng()*wearNpc.length)],b=wearNpc[Math.floor(rng()*wearNpc.length)],A=C.ITEM_CATALOG[a],B=C.ITEM_CATALOG[b];if(A.slot==='set'||B.slot==='set')continue;const w={[A.slot]:{id:i.nextItemId++,defId:a}};if(B.slot!==A.slot)w[B.slot]={id:i.nextItemId++,defId:b};i.equipped[n.character.id]=w;geared++;}
};let ends=0,att=0,held=0,joined=0,sold=0,taken=0,fail=0,saves=0,home=0,fallen=0;
const rngOf=s=>C.createSeededRandom(s);
const from=+process.argv[2],to=+process.argv[3];
for(let seed=from;seed<to;seed++){const rng=rngOf(seed*7+3);
 const m=C.createCharacterLifeSession(seed,{...C.DEFAULT_PLAYER_DRAFT,currentName:'Camp Keeper'});let s=T.withNpcs(m.value,T.NPC_TEST_KEYS);
 const inv=()=>s.city.world.settlements[s.city.world.activeSettlementId].inventory;Object.assign(inv(),{gold:5e7,food:5e7,wheat:5e7,wood:5e7,iron:5e7});
 const cmd=(f,must)=>{const b=JSON.stringify(s),r=S.executeCharacterLifeCommand(s,{expectedRevision:s.city.revision,...f});
  if(!r.success){if(JSON.stringify(s)!==b){console.log('MUTATED',f);fail++;}if(must||r.error.code==='EXECUTION_ERROR'){console.log('FAIL',seed,s.city.world.week,JSON.stringify(f),r.error);fail++;return null;}return null;}s=r.next;
  if(s.city.phase==='planning'){const a=P.serializeCharacterLifeSave(s),l=a.success&&P.deserializeCharacterLifeSave(a.text);saves++;if(!l||!l.success||JSON.stringify(l.state)!==JSON.stringify(s)){console.log('SAVE',seed,s.city.world.week,f,a.error,l?.error);fail++;}}return r;};
 for(let i=1;i<=2;i++){cmd({type:'BUILD',tileId:'service-'+i,typeId:'military-barracks'},true);}
 // everything but the Barracks empty, food scarce: people fall into debt while soldiers are out
 for(const t of s.city.tiles)if(t.building&&t.building.workers&&t.building.typeId!=='military-barracks')cmd({type:'SET_WORKERS',tileId:t.id,workers:0});
 for(let i=1;i<=2;i++)for(let w=8;w>0;w--)if(cmd({type:'SET_WORKERS',tileId:'service-'+i,workers:w}))break;
 const starve=seed%2===0;s.city.society.debtPressure.free=95;s.city.society.order.crime=40+seed%60;
 let dead=false;
 for(let w=0;w<45&&!dead;w++){
  if(s.camp.caught)cmd({type:'ANSWER_LEADER',choice:['execute','jail','ransom'][Math.floor(rng()*3)]});
  if(s.camp.call)cmd({type:'ANSWER_CALL',npcId:s.camp.call.npcId,answer:rng()<.5?'stop':'follow'});
  const danger=s.npcs.find(n=>C.campDangerous(s).some(d=>d.id===n.character.id));if(danger&&rng()<.25)cmd({type:'KEEP_INSIDE',npcId:danger.character.id});
  if(starve)Object.assign(inv(),{food:0,wheat:0,gold:w%3?0:5e6});
  if(w%5===0)dress(s,rng);if((!s.camp.leader||C.campLeaderFree(s.camp,s.city.world.week))&&!s.camp.held.length&&w<30&&s.npcs.length>1){const ids0=allIds(s);S.takeNpc(s,s.npcs[Math.floor(rng()*s.npcs.length)].character.id);if(allIds(s)!==ids0){console.log('GEAR LOST',seed,w);fail++;}if(s.city.society.items.equipped[s.camp.held.at(-1).npc.character.id])kept++;}
  if(rng()<.15&&s.camp.held.length&&!s.camp.held[0].joined)s.camp.held[0].npc.raiders.hold=97;
  if(w===2&&(!s.camp.leader||C.campLeaderFree(s.camp,s.city.world.week))){const room=s.city.society.mansion.rooms.find(r=>r.typeId==='master-suite'),n=s.npcs[0];if(n&&room&&seed%3===0){const c=structuredClone(s);Object.assign(c.npcs[0].household,{home:'estate-1',room:room.id,role:seed%2?'wife':'concubine'});c.npcs[0].postTileId=null;c.npcs[0].postLead=false;if(C.isCharacterLifeSessionState(c)){s=c;globalThis.MN=(globalThis.MN??0)+1;S.takeNpc(s,s.npcs[0].character.id);if(s.camp.held.filter(r=>!r.joined).length>1)s.camp.held[0].joined||(s.camp.held[0].joined=true,s.camp.event=null,s.camp.held[0].npc.raiders.hold=100);}}}
  if(!C.isLiveCharacterLifeSessionState(s)){console.log('INVALID',seed,w);fail++;break;}
  for(let i=1;i<=2;i++)for(let w=8;w>0;w--)if(cmd({type:'SET_WORKERS',tileId:'service-'+i,workers:w}))break;
  if(s.camp.held.length){const k=rng();const cs=s.city.tiles.filter(t=>t.building?.enabled&&t.building.typeId==='military-barracks').map(t=>C.barracksCounts(s.city,t.id));
   const g=cs.reduce((n,c)=>n+c.guards+c.recruits.reduce((a,b)=>a+b,0),0),so=cs.reduce((n,c)=>n+c.soldiers,0);
   if(k<.6&&g+so){const lead=rng()<.5?s.npcs[Math.floor(rng()*s.npcs.length)]?.character.id??null:null;const a={kind:'attack',guards:rng()<.7?g:Math.floor(rng()*(g+1)),soldiers:so,npcId:lead,sell:rng()<.3?s.camp.held.filter(r=>r.joined).map(r=>r.npc.character.id).slice(0,1):[]};if(a.guards+a.soldiers&&(cmd({type:'CAMP_ANSWER',answer:a})||cmd({type:'CAMP_ANSWER',answer:{...a,npcId:null}})))att++;}
   else if(k<.7){s.player.purse.moneyMilli=Math.max(s.player.purse.moneyMilli,300000);cmd({type:'CAMP_ANSWER',answer:{kind:'ransom'}});}
   else cmd({type:'CAMP_ANSWER',answer:{kind:k<.85?'scout':'word'}});}
  if(!s.camp.answer)for(let i=1;i<=2;i++)for(let w=8;w>0;w--)if(cmd({type:'SET_WORKERS',tileId:'service-'+i,workers:w}))break;
  if(rng()<.3)cmd({type:'BUY_NPC',source:'guild',slot:0,homeTileId:'estate-2'});
  let n=0;while((s.city.society.pendingCard||s.player.purse.robbery||s.npcs.some(n=>n.household.notice==='renewal'||n.household.notice==='lifelong'))&&n++<20){
   if(s.city.society.pendingCard){const c=s.city.society.pendingCard;let ok=false;const ids=(c.options??[]).map(o=>o.id??o);for(const o of [...ids,'accept','refuse','negotiate','compromise','pay','grant','concede','ignore'])if(cmd({type:'CHOOSE_CARD_OPTION',cardId:c.cardId??c.id,option:o})){ok=true;break;}if(!ok){console.log('CARD',JSON.stringify(c).slice(0,300));break;}}
   else if(s.player.purse.robbery){if(!cmd({type:'ANSWER_ROBBERY',option:'pay'})&&!cmd({type:'ANSWER_ROBBERY',option:'let-go'})){console.log('ROB');break;}}
   else{const x=s.npcs.find(n=>n.household.notice==='renewal'||n.household.notice==='lifelong');if(!['accept','decline','renew','release','refuse'].some(a=>cmd({type:'ANSWER_NOTICE',npcId:x.character.id,accept:a==='accept',answer:a})||cmd({type:'ANSWER_NOTICE',npcId:x.character.id,answer:a})||cmd({type:'ANSWER_NOTICE',npcId:x.character.id,accept:a==='accept'}))){console.log('NOTICE');break;}}
  }
  const popOf=()=>C.societyPopulation(s.city.society),p0=popOf(),b0=new Set([...s.npcs,...s.camp.held.map(r=>r.npc)].map(n=>n.character.id));
  const ans=s.camp.answer,pre=s,leadId=ans?.kind==='attack'?ans.npcId:null,preLead=leadId&&structuredClone(s.npcs.find(n=>n.character.id===leadId));const shown=ans?.kind==='attack'?C.rescueFacts(s,ans):null;
  const r=cmd({type:'END_WEEK',expectedWeek:s.city.world.week},true);if(!r){break;}ends++;
  if(shown){rolls++;const won=C.npcLifeRandom(s.city.world.worldMetadata.worldSeed,'camp-attack:'+s.city.world.week)()*100<shown.chance;const said=r.report.camp.lines.includes(C.NPC_CAMP_TEXT.won);if(won!==said||r.report.camp.deaths!==(won?shown.wonDead:shown.lostDead)){console.log('ODDS',seed,w,shown,said,r.report.camp);fail++;}wons+=won;
   if(leadId){ledN++;const L=[...s.npcs,...s.camp.held.map(r=>r.npc)].find(n=>n.character.id===leadId);if(!L){console.log('LEADER GONE',seed,w);fail++;}else if(won&&L.life.stress<preLead.life.stress){console.log('LEADER RESTED',L.intent?.id,L.intent?.week===s.city.world.week,seed,w,preLead.life.stress,L.life.stress,preLead.postTileId);fail++;}}}
  const d=(r.report.crimeEvent?.event?.soldiersKilled??0)+(r.report.camp?.deaths??0),ar=r.report.immigration?.arrivals??0;if(popOf()!==p0+ar-d){console.log('POP',seed,w,p0,ar,d,popOf());fail++;}
  const now=new Set([...s.npcs,...s.camp.held.map(r=>r.npc)].map(n=>n.character.id)),so2=r.report.camp?.sold??[];sold+=so2.length;
  for(const id of b0)if(!now.has(id)&&!so2.includes(id)&&!JSON.stringify(r.report.household??{}).includes('"')){console.log('LOST',seed,id);fail++;}
  held+=s.camp.held.length;joined+=s.camp.held.filter(r=>r.joined).length;home+=s.npcs.filter(n=>n.raiders?.homeWeek).length;
  if(s.city.society.crisis.stage==='fallen'){fallen++;break;}
  if(!cmd({type:'NEXT_WEEK'},true))break;
 }}
console.log({mansion:globalThis.MN,geared,kept,rolls,wons,ledN,ends,att,held,joined,sold,home,saves,fallen,fail});

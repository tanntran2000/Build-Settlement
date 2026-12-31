// node away10.mjs <engine> <from> <to>: every bot command while women are away; forced returns; her place must wait for her.
const M=await import(process.argv[2]);const {core:C,sim:S,pers:P,tnpc:T,bot:B}=M;
const [from,to]=[+process.argv[3],+process.argv[4]];const n0={cmds:0,ok:0,ends:0,took:0,back:0,sameBed:0,otherBed:0,sold:0,meet:0,known:0,persuaded:0,suite:0,loads:0,logweek:0,fail:0};
const kinds={};const bad=(k,...a)=>{n0.fail++;kinds[k]=(kinds[k]??0)+1;if(kinds[k]<=4)console.log(k,...a);};
const roles=['maid','head-maid','guard','captain','accountant','fucktoy','concubine','wife'];
for(let seed=from;seed<to;seed++){const rng=C.createSeededRandom(seed*13+5);
 let s=C.createCharacterLifeSession(seed,{...C.DEFAULT_PLAYER_DRAFT,currentName:'Camp Keeper'}).value;s=T.withNpcs(s,T.NPC_TEST_KEYS);
 const inv=()=>s.city.world.settlements[s.city.world.activeSettlementId].inventory;
 const suite=s.city.society.mansion.rooms.find(r=>r.typeId==='master-suite');
 if(seed%3)s.npcs.forEach((n,i)=>{if(i<1+seed%3){Object.assign(n.household,{home:'estate-1',room:suite.id,role:['concubine','fucktoy','wife'][Math.floor(rng()*3)]});}});
 if(!C.isCharacterLifeSessionState(s)){s.npcs.forEach(n=>{if(n.household.role==='wife')n.household.role='concubine';});if(!C.isCharacterLifeSessionState(s)){console.log('setup',seed);continue;}}
 const cmd=(f,quiet)=>{const b=JSON.stringify(s);let r;try{r=S.executeCharacterLifeCommand(s,f);}catch(e){bad('THROW',seed,f.type,String(e).slice(0,90));return null;}n0.cmds++;
  if(!r.success){if(JSON.stringify(s)!==b)bad('MUTATED',seed,f);if(r.error.code==='EXECUTION_ERROR')bad('EXEC '+f.type,seed,s.city.world.week,JSON.stringify(f).slice(0,170),s.camp.held.map(h=>h.npc.character.name+(h.joined?'*':'')).join());return null;}
  n0.ok++;const prev=s;s=r.next;if(s.player.actions.week!==s.city.world.week)n0.logweek++;return {r,prev};};
 const rev=()=>({expectedRevision:s.city.revision});
 const beds=new Map();
 for(let w=0;w<30;w++){
  Object.assign(inv(),{gold:5e6,food:5e6,wheat:5e6,wood:5e6,iron:5e6});s.player.purse.moneyMilli=Math.max(s.player.purse.moneyMilli,4e5);
  if((!s.camp.leader||C.campLeaderFree(s.camp,s.city.world.week))&&rng()<.5&&s.npcs.length&&s.camp.held.filter(h=>!h.joined).length<C.NPC_CAMP.kidnap.heldMax){const n=s.npcs[Math.floor(rng()*s.npcs.length)],x=n.character.id;S.takeNpc(s,x);n0.took++;const h=s.camp.held.at(-1);
   if(rng()<.2&&s.camp.held.filter(r=>r.joined).length<C.NPC_CAMP.kidnap.joinedMax){h.joined=true;h.npc.raiders.hold=100;}else if(rng()<.3)h.npc.raiders.hold=95;
   beds.set(x,JSON.stringify([h.npc.household.home,h.npc.household.room,h.npc.household.role]));if(!C.isCharacterLifeSessionState(s)){const t=structuredClone(s),why=[];h.joined&&why.push('joined');why.push('ntr '+C.isNpcBondList(t.bonds,t.npcs),'camp '+C.isCamp(t.camp,t.city,t.npcs),'npcs '+C.isWorldNpcList?.(t.npcs,t.city),'proof '+C.hasAcquisitionRosterProof?.(t.city,[...t.npcs,...t.camp.held.map(r=>r.npc)]));bad('INVALID TAKE',seed,w,why.join(' '),JSON.stringify(h.npc.raiders),JSON.stringify(t.camp.event),t.camp.held.filter(r=>!r.joined).length,'plan',t.camp.plan,JSON.stringify(t.camp.answer));break;}}
  for(let k=0;k<14;k++){
   if(s.city.society.pendingCard||s.player.purse.robbery||s.player.actions.pending)break;
   let f;const u=rng();
   if(u<.3)f={type:'GO_OUT',...rev(),place:['market','tavern','streets'][Math.floor(rng()*3)]};
   else if(u<.45&&s.player.wander.known.length){const id=s.player.wander.known[Math.floor(rng()*s.player.wander.known.length)].id;const row=s.player.wander.known.find(r=>r.id===id);if(rng()<.4&&!row.card)row.affection=95;f={type:'PERSUADE',...rev(),id,homeTileId:rng()<.5?'estate-2':'estate-1'};}
   else {f=M.cm.drawCommand(s,rng);if(f?.type==='END_WEEK'||f?.type==='NEXT_WEEK')continue;}
   if(!f||typeof f!=='object')continue;const g=cmd(f);if(g&&f.type==='PERSUADE')n0.persuaded++;
   if(s.player.wander.meeting){n0.meet++;cmd({type:'ANSWER_MEETING',...rev(),choice:'introduce'});}
  }
  n0.known+=s.player.wander.known.length;
  const heldNow=s.camp.held.filter(h=>!h.joined).length;
  if(heldNow&&!s.camp.answer&&s.city.phase==='planning'){const q=rng();if(q<.45)cmd({type:'CAMP_ANSWER',...rev(),answer:{kind:'ransom'}});else if(q<.6&&!s.player.actions.pending)cmd({type:'CAMP_ANSWER',...rev(),answer:{kind:rng()<.5?'word':'scout'}});}
  let g=0;while((s.city.society.pendingCard||s.player.purse.robbery||s.player.actions.pending)&&g++<12){
   if(s.city.society.pendingCard){const c=s.city.society.pendingCard;let ok=false;for(const o of C.crisisOptions(c.kind,{population:C.societyPopulation(s.city.society),goldMilli:inv().gold,security:s.city.society.order.security,promisePending:s.city.society.crisis.promise!==null}).filter(r=>r.available))if(cmd({type:'CHOOSE_CARD_OPTION',...rev(),cardId:c.id,option:o.option})){ok=true;break;}if(!ok)break;}
   else if(s.player.purse.robbery)cmd({type:'ANSWER_ROBBERY',...rev(),option:'let-go'});else cmd({type:'ANSWER_REFUSAL',...rev(),choice:'accept'});}
  if(s.city.phase==='planning'){const a=P.serializeCharacterLifeSave(s);n0.loads++;const l=a.success&&P.deserializeCharacterLifeSave(a.text);if(!l||!l.success)bad('SAVE',seed,w,a.error,l?.error);try{P.recordsToSession(P.sessionToRecords('x',s));}catch(e){bad('STORE',seed,w,String(e));}}
  const before=new Map(s.camp.held.filter(h=>!h.joined).map(h=>[h.npc.character.id,h.npc])),had=s.camp.held.map(h=>h.npc.character.id),was=new Map(before),roomsWere=s;
  const e=cmd({type:'END_WEEK',...rev(),expectedWeek:s.city.world.week});if(!e)break;n0.ends++;
  for(const id of had){const n=s.npcs.find(x=>x.character.id===id),still=s.camp.held.some(h=>h.npc.character.id===id);if(still)continue;n0.back++;if(!n){n0.sold++;const h=was.get(id);if(h)bad('SOLD THOUGH RESERVED',seed,w,JSON.stringify(h.household).slice(0,90));continue;}
   const h=was.get(id);if(!h)continue;const tile=s.city.tiles.find(t=>t.id===h.household.home),old=[h.household.home,h.household.room,h.household.role].join(),now=[n.household.home,n.household.room,n.household.role].join();
   if(h.household.room==='room-1')n0.suite++;if(old===now)n0.sameBed++;else{n0.otherBed++;if(C.homeBeds(s.city,h.household.home)>=s.npcs.filter(x=>x.household.home===h.household.home).length+1)bad('OTHER BED',seed,w,old,'->',now,tile?.building?.typeId);}}
  if(s.city.society.crisis.stage==='fallen')break;if(!cmd({type:'NEXT_WEEK',...rev()}))break;
 }}
console.log(JSON.stringify(n0),JSON.stringify(kinds));

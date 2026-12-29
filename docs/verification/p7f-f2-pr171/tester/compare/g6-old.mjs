import * as M from './main.mjs'; import * as F from './f3.mjs'; import {dense} from './dense.mjs';
const C=F.core,[from,count,weeks]=process.argv.slice(2).map(Number);
let bad=0;const say=(...a)=>{if(bad++<12)console.log('BAD',...a);};
const st={ends:0,exact:0,skipped:0,trained:0,volunteers:0,signed:0,paused:0,raids:0,saved:0,dead:0,trims:0,removed:0,upgraded:0,chance:0,chanceBad:0,team:0,choice:0,replaced:0,npcOnlyWatch:0,refused:{}};
const sum=a=>a.reduce((x,y)=>x+y,0),cap=(l)=>4*l;
const G=(s,id)=>s.city.society.garrison[id]?structuredClone(s.city.society.garrison[id]):{soldiers:0,recruits:[0,0,0,0]};
const empty=g=>g.soldiers+sum(g.recruits)===0;
const B=(s,id)=>s.city.tiles.find(t=>t.id===id).building;
const same=(a,b)=>a.soldiers===b.soldiers&&a.recruits.every((n,i)=>n===b.recruits[i]);
// guards leave first, then youngest recruits, then soldiers
function trim(g,w){g=structuredClone(g);let over=g.soldiers+sum(g.recruits)-w;for(let i=0;i<4&&over>0;i++){const d=Math.min(over,g.recruits[i]);g.recruits[i]-=d;over-=d;}if(over>0)g.soldiers-=over;return g;}
const posts0=s=>C.buildItemWeekContext(s).posts;
const camps=s=>s.city.tiles.filter(t=>t.building?.typeId==='military-barracks').map(t=>t.id);
function basic(s){let n=0;for(const t of s.city.tiles)if(t.building?.enabled&&C.societyStaff(t.building.typeId)==='basic')n+=t.building.workers;for(const o of Object.values(s.city.society.outside))n+=o.clearWorkers??0;return n;}
for(let seed=from;seed<from+count;seed++){
 const {s:m,rnd,R}=dense(seed);let s=F.pers.deserializeCharacterLifeSave(M.pers.serializeCharacterLifeSave(m).text).state;
 const t4=s.city.tiles.find(t=>t.id==='service-4');t4.building={typeId:'military-barracks',level:R(1,2),workers:0,enabled:true};
 for(const id of camps(s)){const b=B(s,id);b.workers=R(0,cap(b.level));let left=b.workers;const g={soldiers:R(0,left),recruits:[0,0,0,0]};left-=g.soldiers;for(let i=0;i<4;i++){const d=R(0,Math.min(2,left));g.recruits[i]=d;left-=d;}if(!empty(g))s.city.society.garrison[id]=g;}
 if(seed%2===0){const need=basic(s)+R(0,3);s.city.society.classes.free=5;s.city.society.classes.bound={free:0,makers:0,luminaries:0,merchants:0};while(F.sim.societyWorkforce(s.city.society).free<need)s.city.society.classes.free++;}
 s.city.world.settlements[s.city.world.activeSettlementId].cohorts.find(c=>c.id==='weekly_middle').count=C.societyPopulation(s.city.society);
 if(!C.isLiveCharacterLifeSessionState(s)){F.sim.releaseSocietyWorkers?.(s.city);}
 if(!C.isLiveCharacterLifeSessionState(s)){console.log('skip start',seed);continue;}
 const step=raw0=>{const raw={expectedRevision:s.city.revision,...raw0};const before=JSON.stringify(s);const r=F.sim.executeCharacterLifeCommand(s,raw);
  if(JSON.stringify(s)!==before)say(seed,'input changed',raw.type);
  if(!r.success){const k=raw.type+':'+r.error.code;st.refused[k]=(st.refused[k]??0)+1;return r;}
  const o=s;s=r.next;if(!C.isLiveCharacterLifeSessionState(s))say(seed,'not live',raw.type);
  for(const id of Object.keys(s.city.society.garrison)){const b=B(s,id);if(b?.typeId!=='military-barracks'||!b.enabled||empty(G(s,id))||sum(G(s,id).recruits)+G(s,id).soldiers>b.workers)say(seed,'counts',id);}
  if(raw.type!=='END_WEEK')for(const id of camps(o)){const b=B(s,id),g=G(o,id),h=G(s,id);let want=g;
    if(b?.typeId!=='military-barracks'||!b.enabled||(raw.type==='REPLACE'&&raw.tileId===id)){want={soldiers:0,recruits:[0,0,0,0]};if(!empty(g))st.removed++;}
    else if(b.workers<B(o,id).workers){want=trim(g,b.workers);if(!same(want,g))st.trims++;}
    if(raw.type==='UPGRADE'&&raw.tileId===id&&!empty(g))st.upgraded++;
    if(!same(want,h))say(seed,raw.type,id,JSON.stringify(g),JSON.stringify(h),JSON.stringify(want),B(o,id).workers,b?.workers);}
  return r;};
 for(let w=0;w<weeks;w++){
  s.city.society.order.crime=Math.max(s.city.society.order.crime,60);
  for(const n of [...s.npcs])if(n.postTileId===null&&n.household.home!=='estate-1'&&rnd()<.6){const c=[...camps(s),...C.managerSlotTileIds(s.city)].filter(id=>C.freePostPlaces(s,id)>0);if(c.length){const id=c[rnd()<.6?0:R(0,c.length-1)];
    const ch=F.pv.postChoices(s,n.character.id).find(x=>x.tileId===id),t0=F.pv.postTeamView(s,id).total;const r=step({type:'ASSIGN_NPC',npcId:n.character.id,tileId:id});if(r.success){st.choice++;const t1=F.pv.postTeamView(s,id).total;if(t1-t0!==ch.addition)say(seed,'choice',id,ch.label,t0,t1);}}}
  for(let k=0;k<5&&s.npcs.length;k++){const c=camps(s),q=c.length&&rnd()<.6?c[R(0,c.length-1)]:'service-2',n=s.npcs[R(0,s.npcs.length-1)].character.id;
   step([()=>({type:'UNASSIGN_NPC',npcId:n}),()=>({type:'SET_POST_LEAD',npcId:n}),()=>({type:'SET_ENABLED',tileId:q,enabled:rnd()<.75}),()=>({type:'SET_WORKERS',tileId:q,workers:R(0,8)}),()=>({type:'SET_WORKERS',tileId:'service-2',workers:0}),()=>({type:'UPGRADE',tileId:q}),()=>({type:'NPC_ACTION',npcId:n,action:'orderRest'}),()=>rnd()<.15?{type:'REPLACE',tileId:q,typeId:'military-barracks'}:{type:'SET_WORKERS',tileId:q,workers:R(2,8)}][R(0,7)]());}
  for(const id of new Set(s.npcs.map(n=>n.postTileId).filter(Boolean))){const v=F.pv.postTeamView(s,id);st.team++;if(Math.floor(sum(v.members.map(x=>x.part)))!==v.total)say(seed,'team sum',id,JSON.stringify(v.members.map(x=>x.part)),v.total);if(v.members.filter(x=>x.lead).length!==1)say(seed,'lead shown',id);}
  if(s.player.scene===null)for(let k=0;k<s.npcs.length;k++){const n=s.npcs[k];if(!n.postTileId||rnd()>.35||n.condition.loveGain)continue;
   const c=structuredClone(n),g=10;c.condition.doses.love=s.city.world.week;c.condition.loveGain=g;c.character.relationshipToPlayer.affection=R(40,49);c.character.relationshipToPlayer.attraction=R(25,45);
   c.ntr.planned={week:s.city.world.week,kind:'encounter',laneId:'strangers',venue:'slum',part:'mouth',absent:true};
   s.npcs[k]=c;if(C.isLiveCharacterLifeSessionState(s))st.potion=(st.potion??0)+1;else s.npcs[k]=n;}
  if(!C.isLiveCharacterLifeSessionState(s))say(seed,w,'potion town not live');
  if(rnd()<.15)F.fx.stock(s).gold=0;else F.fx.stock(s).gold=50_000_000;
  F.fx.stock(s).food=50_000_000;
  let done=false;for(let k=0;k<6;k++){const card=s.city.society.pendingCard;let raw;if(card){const o=C.crisisOptions(card.kind,{population:C.societyPopulation(s.city.society),goldMilli:F.fx.stock(s).gold,security:s.city.society.order.security,promisePending:s.city.society.crisis.promise!==null}).find(o=>o.available);raw={type:'CHOOSE_CARD_OPTION',cardId:card.id,option:o.option};}else if(s.player.purse.robbery)raw={type:'ANSWER_ROBBERY',option:'let-go'};else if(s.player.actions.pending)raw={type:'ANSWER_REFUSAL',choice:'accept'};else raw={type:'END_WEEK',expectedWeek:s.city.world.week};
   const old=s;let row='',cards=null;if(raw.type==='END_WEEK')cards=camps(s).map(id=>[id,F.pv.barracksView(s,id),F.pv.postTeamView(s,id)]);if(raw.type==='END_WEEK')if(F.iv)for(const t of s.city.tiles)if(['smithy','hospital','drug-store'].includes(t.building?.typeId)){const f=F.iv.workshopForecast(s.city,s.npcs,t.id,s),v=F.pv.postTeamView(s,t.id),base=t.building.typeId==='drug-store'?C.CRAFT_TRIAL.drugStoreBase:t.building.workers;st.craft=(st.craft??0)+1;if(f.capacity!==(f.reason?0:base+v.total)||(f.reason&&v.total))say(seed,w,'craft',t.id,JSON.stringify(f),v.total);if(f.reason)st.idle=(st.idle??0)+1;}if(raw.type==='END_WEEK')row=F.sv.crimeChanceRow(F.sv.planningOrderCity(s));
   const r=step(raw);if(!r.success)break;if(raw.type!=='END_WEEK')continue;
   for(const [id,v,team] of cards){st.cards=(st.cards??0)+1;const q=(r.report.garrison??[]).find(x=>x.tileId===id),paused=/paused/.test(v.reason);if((q?.volunteers??0)!==v.nextVolunteers)say(seed,w,'card volunteers',id);if((q?.volunteers||q?.soldiers)&&v.reason)say(seed,w,'card reason',id,v.reason);if(q?.paused&&!paused)say(seed,w,'card not paused',id,v.reason);if(q&&!q.paused&&team.leadWarning)say(seed,w,'team warning',id);const grads=v.recruits.filter(x=>x.weeksLeft===1).reduce((a,x)=>a+x.count,0);if(q&&!q.paused&&!r.report.crimeEvent?.event?.soldiersKilled&&q.soldiers!==grads)say(seed,w,'card grads',id,q.soldiers,grads);}
   st.ends++;const rep=r.report,ev=rep.crimeEvent?.event;
   if(rep.crimeEvent){st.chance++;if(row!==`Crime events: ${rep.crimeEvent.chancePercent}% a week`){st.chanceBad++;if(st.chanceBad<4)console.log('chance',seed,w,row,rep.crimeEvent.chancePercent);}}
   const wh=old.city.tiles.find(t=>t.building?.typeId==='watch-house'&&t.building.enabled&&t.building.workers===0&&old.npcs.some(n=>n.postTileId===t.id));if(wh)st.npcOnlyWatch++;
   const rel=rep.activities.some(a=>/released/.test(a));
   if(rel||rep.unpaidUpkeepMilli>0||(rep.crisis&&JSON.stringify(rep.crisis).match(/people|fled|killed/i)&&C.societyPopulation(s.city.society)!==C.societyPopulation(old.city.society)&&false)){st.skipped++;for(const id of camps(old))if(!B(old,id).enabled===false&&!rel&&!ev&&!posts0(old)[id]&&!same(G(s,id),G(old,id)))say(seed,'unpaid moved',id);}
   else{
    const open=F.hw.payNpcWages(F.hw.settleLove(F.ls.closeOpenScene(old).session)).session,posts=C.buildItemWeekContext(open).posts,raw0=C.buildItemWeekContext(old).posts;for(const id of camps(old)){const a=!!raw0[id]?.members.some(x=>x.lead),b=!!posts[id]?.members.some(x=>x.lead);if(a!==b)st.flip=(st.flip??0)+1;}const ids=camps(old).filter(id=>B(old,id).enabled);
    const cur=Object.fromEntries(ids.map(id=>[id,{w:B(old,id).workers,g:G(old,id)}]));
    const houses=old.city.tiles.filter(t=>t.building?.typeId==='watch-house'&&t.building.enabled).map(t=>({id:t.id,w:t.building.workers}));
    if(ev?.kind==='raid'){st.raids++;const people=sum(houses.map(h=>h.w))+sum(ids.map(i=>cur[i].w)),base=Math.min(people,{minor:1,serious:2,severe:3}[ev.severity]),keep=Math.floor(sum(ids.map(i=>cur[i].g.soldiers))/4),dead=Math.max(0,base-keep);
     if(ev.soldiersKilled!==dead||(ev.soldiersSaved??0)!==base-dead||('soldiersSaved' in ev)!==(base-dead>0))say(seed,'raid',JSON.stringify(ev),people,keep);
     st.dead+=dead;st.saved+=base-dead;
     for(let d=0;d<dead;d++){const h=houses.find(h=>h.w>0);if(h){h.w--;continue;}let hit=ids.find(i=>cur[i].w-cur[i].g.soldiers-sum(cur[i].g.recruits)>0);if(hit){cur[hit].w--;continue;}
      let ok=false;for(let a=0;a<4&&!ok;a++){hit=ids.find(i=>cur[i].g.recruits[a]>0);if(hit){cur[hit].g.recruits[a]--;cur[hit].w--;ok=true;}}if(ok)continue;hit=ids.find(i=>cur[i].g.soldiers>0);cur[hit].g.soldiers--;cur[hit].w--;}
     for(const h of houses)if(B(s,h.id).workers!==h.w)say(seed,'watch dead',h.id);}
    const street=sum((rep.garrison??[]).map(x=>x.volunteers-x.guardsSigned));let idle=Math.max(0,F.sim.societyWorkforce(s.city.society).free-(basic(s)-street));
    const rows=[];for(const t of old.city.tiles.filter(t=>t.building?.typeId==='military-barracks')){const id=t.id,L=posts[id]?.members.find(x=>x.lead);
     if(!t.building.enabled)continue;const c=cur[id];
     if(!L){if(sum(c.g.recruits)>0){rows.push({tileId:id,volunteers:0,guardsSigned:0,soldiers:0,paused:true});st.paused++;}}
     else{const good=L.skills.combat>=70,need=good?3:4,n={soldiers:c.g.soldiers,recruits:[0,0,0,0]};let grad=0;c.g.recruits.forEach((x,i)=>{if(i+1>=need){n.soldiers+=x;grad+=x;}else n.recruits[i+1]+=x;});
      let v=0,sg=0;for(let i=0;i<(good?2:1);i++){const guards=c.w-n.soldiers-sum(n.recruits);if(c.w<cap(t.building.level)&&idle>0){c.w++;idle--;}else if(guards>0)sg++;else break;n.recruits[0]++;v++;}
      c.g=n;st.trained+=grad;st.volunteers+=v;st.signed+=sg;if(v||grad)rows.push({tileId:id,volunteers:v,guardsSigned:sg,soldiers:grad,paused:false});}
     if(B(s,id).workers!==c.w||!same(G(s,id),c.g))say(seed,w,'train',id,JSON.stringify([c,B(s,id).workers,G(s,id)]),JSON.stringify(ev));}
    if(JSON.stringify(rows)!==JSON.stringify(rep.garrison??[]))say(seed,w,'rows',JSON.stringify(rows),JSON.stringify(rep.garrison));if(rep.garrison&&!rep.garrison.length)say('empty rows');
    st.exact++;}
   if(w%4===0){const t=F.pers.serializeCharacterLifeSave(r.next);}
   done=step({type:'NEXT_WEEK'}).success;break;}
  if(!done)break;
  if(w%5===0){const a=F.pers.deserializeCharacterLifeSave(F.pers.serializeCharacterLifeSave(s).text);if(!a.success||JSON.stringify(a.state)!==JSON.stringify(s))say(seed,'round trip');}
 }}
console.log(JSON.stringify({from,count,bad,...st}));

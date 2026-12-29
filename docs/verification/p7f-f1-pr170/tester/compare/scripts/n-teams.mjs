import * as M from './main.mjs'; import * as F from './f2.mjs'; import {dense} from './dense.mjs';
const C=F.core,[from,count,weeks]=process.argv.slice(2).map(Number);
const places=(t,l)=>t==='watch-house'?1:[2,3,3][l-1];
const SK={farm:'management',processor:'management','sheep-pasture':'management','herb-garden':'management',logging:'technical',mine:'technical',quarry:'technical',workshop:'technical',weaver:'technical',smithy:'technical','town-market':'negotiation','town-hall':'negotiation','watch-house':'combat','military-barracks':'combat',hospital:'medical','drug-store':'medical'};
let bad=0;const say=(...a)=>{if(bad++<12)console.log('BAD',...a);};
const stat={ends:0,cmds:0,full3:0,teams:0,promoted:0,leadsSet:0,rivalTeams:0,leadAway:0,garrisonWeeks:0,trims:0,occupied:0,refused:{}};
const B=s=>new Map(s.city.tiles.map(t=>[t.id,t.building]));
function structure(s,ctx){const b=B(s),g=new Map();for(const n of s.npcs){if(n.postTileId===null){if(n.postLead)say(ctx,'postless lead');continue;}(g.get(n.postTileId)??g.set(n.postTileId,[]).get(n.postTileId)).push(n);}
 for(const [id,t] of g){const x=b.get(id);if(!x||t.length>places(x.typeId,x.level))say(ctx,'over places',id);if(t.filter(n=>n.postLead).length!==1)say(ctx,'leads',id,t.filter(n=>n.postLead).length);}
 for(const [id,e] of Object.entries(s.city.society.garrison)){const x=b.get(id);if(x?.typeId!=='military-barracks'||!x.enabled||e.soldiers+e.recruits.reduce((a,c)=>a+c,0)>x.workers)say(ctx,'garrison',id,JSON.stringify(e),JSON.stringify(x));}
 return g;}
// independent team rule: exhaustive, own code
function oracle(s,g,ctx){const work=C.buildItemWeekContext(s);const b=B(s);
 for(const [id,t] of g){stat.teams++;if(t.length===3)stat.full3++;
  const at=t.filter(n=>n.life.working&&!n.interaction.orderedRest&&n.household.training===null&&n.condition.surgeryWeek!==s.city.world.week&&!C.ntrPostAbsent({city:s.city},n,s.city.world.week,s.city.world.worldMetadata.worldSeed));
  const team=work.posts[id];if((team?.members.length??0)!==at.length){say(ctx,'attendance',id,at.length,team?.members.length);continue;}if(!team)continue;
  const skill=SK[b.get(id).typeId];const eq=s.city.society.items.equipped;
  const val=new Map(at.map(n=>{const worn=Object.values(eq[n.character.id]??{}).map(i=>C.ITEM_CATALOG[i.defId]);let v=C.effectiveSkills(C.npcSkills(n),worn,n.character.socialClass,b.get(id).typeId);v=C.ntrPostSkills(s.city,n,v);return [n.character.id,Math.max(0,Math.min(50,Math.trunc((v[skill]-50)/5)))];}));
  const lead=at.find(n=>n.postLead);if(!lead)stat.leadAway++;
  const riv=(a,c)=>s.bonds.some(x=>x.rivalry>=60&&(x.a===a&&x.b===c||x.a===c&&x.b===a));
  let hs=at.filter(n=>n!==lead).map(n=>n.character.id);const h0=hs.length;if(lead)hs=hs.filter(h=>!riv(h,lead.character.id));
  if(hs.length===2&&riv(hs[0],hs[1])){const [p,q]=[...hs].sort();hs=[val.get(p)>=val.get(q)?p:q];}
  if(hs.length<h0)stat.rivalTeams++;
  const want=Math.floor((2*(lead?val.get(lead.character.id):0)+hs.reduce((a,h)=>a+val.get(h),0))/2);
  const got=C.teamBonus(team,v=>Math.trunc((v[skill]-50)/5));if(got!==want)say(ctx,'bonus',id,got,want);
 }
 // stress neighbours
 const active=n=>n.postTileId!==null&&b.get(n.postTileId)?.enabled&&work.posts[n.postTileId]?.members.some(m=>m.id===n.character.id);
 for(const n of s.npcs){const f={friend:false,rival:false};for(const x of s.bonds){const o=x.a===n.character.id?x.b:x.b===n.character.id?x.a:null;if(!o)continue;const m=s.npcs.find(k=>k.character.id===o);if(!m)continue;if(m.household.home===n.household.home||active(m)&&active(n)&&m.postTileId===n.postTileId){f.friend||=x.closeness>=60;f.rival||=x.rivalry>=60;}}
  const w=work.neighbours.get(n.character.id);if(w.friend!==f.friend||w.rival!==f.rival)say(ctx,'neighbours',n.character.id);}
}
for(let seed=from;seed<from+count;seed++){const {s:m,rnd,R}=dense(seed);const l=F.pers.deserializeCharacterLifeSave(M.pers.serializeCharacterLifeSave(m).text);let s=l.state;
 const bar=s.city.tiles.find(t=>t.building?.typeId==='military-barracks');if(bar?.building.workers>=4)s.city.society.garrison[bar.id]={soldiers:2,recruits:[1,0,1,0]};
 if(!C.isLiveCharacterLifeSessionState(s))throw Error('start');
 const step=raw0=>{const raw={expectedRevision:s.city.revision,...raw0};const before=JSON.stringify(s);const r=F.sim.executeCharacterLifeCommand(s,raw);stat.cmds++;const ctx=seed+'/'+s.city.world.week+'/'+raw.type;
  if(JSON.stringify(s)!==before)say(ctx,'input changed');
  if(!r.success){stat.refused[raw.type+':'+r.error.code]=(stat.refused[raw.type+':'+r.error.code]??0)+1;return r;}
  const old=s;s=r.next;const g=structure(s,ctx);if(!C.isLiveCharacterLifeSessionState(s))say(ctx,'not live');
  const ol=new Set(old.npcs.filter(n=>n.postLead).map(n=>n.character.id)),nl=s.npcs.filter(n=>n.postLead&&!ol.has(n.character.id));
  if(raw.type==='END_WEEK'){const rep=(r.report.newLeads??[]).map(x=>x.npcId+'@'+x.tileId).sort().join(),want=nl.map(n=>n.character.id+'@'+n.postTileId).sort().join();if(rep!==want)say(ctx,'newLeads',rep,want);stat.promoted+=nl.length;}
  // a promotion takes the best basic skill, lower id on a tie
  if(raw.type!=='SET_POST_LEAD'&&raw.type!=='ASSIGN_NPC')for(const n of nl){const sk=SK[B(s).get(n.postTileId).typeId];for(const o of g.get(n.postTileId)){const d=o.character.skills[sk]-n.character.skills[sk];if(raw.type!=='END_WEEK'&&(d>0||d===0&&o.character.id<n.character.id))say(ctx,'promotion',n.character.id,o.character.id);}}
  if(JSON.stringify(old.city.society.garrison)!==JSON.stringify(s.city.society.garrison))stat.trims++;
  return r;};
 for(let w=0;w<weeks;w++){
  for(const n of [...s.npcs])if(n.postTileId===null&&n.household.home!=='estate-1'){const f=C.managerSlotTileIds(s.city).filter(id=>C.freePostPlaces(s,id)>0);const all=C.managerSlotTileIds(s.city);if(f.length&&rnd()<.8)step({type:'ASSIGN_NPC',npcId:n.character.id,tileId:rnd()<.85?f[R(0,f.length-1)]:all[R(0,all.length-1)]});}
  for(let k=0;k<7&&s.npcs.length;k++){const n=s.npcs[R(0,s.npcs.length-1)],id=n.character.id,t=s.city.tiles[R(0,s.city.tiles.length-1)],bt=s.city.tiles.filter(t=>t.building&&SK[t.building.typeId]);const q=bt[R(0,bt.length-1)];
   step([()=>({type:'UNASSIGN_NPC',npcId:id}),()=>({type:'SET_POST_LEAD',npcId:id}),()=>({type:'SET_POST_LEAD',npcId:id}),()=>({type:'SET_ENABLED',tileId:q.id,enabled:rnd()<.8}),()=>({type:'SET_WORKERS',tileId:q.id,workers:R(0,8)}),()=>({type:'RELEASE_NPC',npcId:rnd()<.3?id:'x'}),()=>({type:'SET_TRAINING',npcId:id,skill:rnd()<.5?'technical':null}),()=>({type:'NPC_ACTION',npcId:id,action:'orderRest'}),()=>({type:'REPLACE',tileId:q.id,typeId:q.building.typeId}),()=>({type:'UPGRADE',tileId:q.id}),()=>({type:'MOVE_NPC_HOME',npcId:id,homeTileId:'estate-1',roomId:s.city.society.mansion.rooms[0]?.id??'x'})][R(0,10)]());
   const lead=s.npcs.find(n=>n.postLead);if(lead)stat.leadsSet++;}
  oracle(s,structure(s,'plan'),seed+'/'+s.city.world.week);if(Object.keys(s.city.society.garrison).length)stat.garrisonWeeks++;
  if(w%5===0){const t=F.pers.serializeCharacterLifeSave(s);const a=F.pers.deserializeCharacterLifeSave(t.text);if(!a.success||JSON.stringify(a.state)!==JSON.stringify(s))say(seed,w,'file round trip');const rec=F.pers.recordsToSession(F.pers.sessionToRecords('slot',s));if(JSON.stringify(rec)!==JSON.stringify(s))say(seed,w,'records round trip');}
  let done=false;for(let k=0;k<6;k++){const card=s.city.society.pendingCard;let raw;if(card){const o=C.crisisOptions(card.kind,{population:C.societyPopulation(s.city.society),goldMilli:F.fx.stock(s).gold,security:s.city.society.order.security,promisePending:s.city.society.crisis.promise!==null}).find(o=>o.available);raw={type:'CHOOSE_CARD_OPTION',cardId:card.id,option:o.option};}else if(s.player.purse.robbery)raw={type:'ANSWER_ROBBERY',option:'let-go'};else if(s.player.actions.pending)raw={type:'ANSWER_REFUSAL',choice:'accept'};else raw={type:'END_WEEK',expectedWeek:s.city.world.week};
   const r=step(raw);if(!r.success)break;if(raw.type==='END_WEEK'){stat.ends++;done=step({type:'NEXT_WEEK'}).success;break;}}
  if(!done)break;
 }}
console.log(JSON.stringify({from,count,bad,...stat}));

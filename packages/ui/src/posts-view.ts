import { buildItemWeekContext, managerSlotTileIds, freePostPlaces, postPlaces, postPart, teamBonus, teamContributions, NPC_POSTS, npcTrainingSkill, sceneOpen, SCENE_OPEN, TRIAL_BUILDINGS, type CharacterLifeSessionState, type WorldNpc } from '@haven/core';
import { workshopIdleReason } from './items-view.js';
import { openWeek } from '../../simulation/src/character-life-command.js';
import text from './posts-text.json' with { type: 'json' };
import { barracksCounts, garrisonTrainingTerms, trainingWeeksLeft, trimGarrison } from '@haven/core';
import { executeCharacterLifeCommand, resolveWorkshopOperation } from '@haven/simulation';
export { text as POSTS_TEXT };
export function postText(pattern:string, values:Record<string,string|number>):string {
  return pattern.replace(/\{(\w+)\}/g,(_,key:string)=>String(values[key]??`{${key}}`));
}
export type PostUnit='output'|'discount'|'security'|'authority'|'orders';
export function postUnit(typeId:string):PostUnit {
  return typeId==='town-market'?'discount':typeId==='town-hall'?'authority':['military-barracks','watch-house'].includes(typeId)?'security':['smithy','hospital','drug-store'].includes(typeId)?'orders':'output';
}
export const postSuffix=(unit:string)=>unit==='output'||unit==='discount'?' %':'';
const previews=new WeakMap<CharacterLifeSessionState,ReturnType<typeof executeCharacterLifeCommand>>();
function weeklyPreview(session:CharacterLifeSessionState) {
  let preview=previews.get(session);
  if(!preview){preview=executeCharacterLifeCommand(session,{type:'END_WEEK',expectedRevision:session.city.revision,expectedWeek:session.city.world.week});previews.set(session,preview);}
  return preview;
}
function postFacts(opening:CharacterLifeSessionState) {
  const ctx=buildItemWeekContext(opening);
  let operation:ReturnType<typeof resolveWorkshopOperation>|undefined;
  try {operation=resolveWorkshopOperation(opening.city,ctx);} catch { /* Match the other forecasts on unsafe weekly arithmetic. */ }
  return {ctx,operation};
}
function postReason(city:CharacterLifeSessionState['city'],tileId:string,operation:ReturnType<typeof resolveWorkshopOperation>|undefined):string {
  const b=city.tiles.find(t=>t.id===tileId)?.building;
  if(!b?.enabled)return text.proposed.disabled;
  if(b.typeId==='town-market')return '';
  if(['smithy','hospital','drug-store'].includes(b.typeId)&&operation?.byTile[tileId])return workshopIdleReason(operation.byTile[tileId],b.workers)??'';
  return operation?.operatingIds.has(tileId)?'':text.proposed.upkeep;
}
function bestMarket(opening:CharacterLifeSessionState,ctx:ReturnType<typeof buildItemWeekContext>):number {
  return opening.city.tiles.reduce((best,tile)=>tile.building?.enabled&&tile.building.typeId==='town-market'?Math.max(best,teamBonus(ctx.posts[tile.id],s=>postPart('town-market',s))):best,0);
}
export function barracksView(session:CharacterLifeSessionState,tileId:string,workers?:number) {
  const opening=openWeek(session).session,{ctx,operation}=postFacts(opening);
  const counts=barracksCounts(session.city,tileId),terms=garrisonTrainingTerms(ctx.posts[tileId]);
  const b=session.city.tiles.find(t=>t.id===tileId)?.building,lead=opening.npcs.find(n=>n.postTileId===tileId&&n.postLead);
  let reason=postReason(opening.city,tileId,operation)||(!terms.hasLead?lead?absentReason(opening,lead):text.trainingNeeds:'');
  if(reason&&counts.recruits.some(n=>n>0))reason=`${text.paused} ${reason}`;
  const preview=weeklyPreview(session);
  if(!preview.success&&!reason)reason=preview.error.message;
  const nextVolunteers=preview.success?preview.report?.garrison?.find(r=>r.tileId===tileId)?.volunteers??0:0;
  const copy=structuredClone(session.city);
  if(workers!==undefined&&Number.isSafeInteger(workers)&&workers>=0&&workers<(b?.workers??0)){
    copy.tiles.find(t=>t.id===tileId)!.building!.workers=workers;trimGarrison(copy.society!,tileId,workers);
  }
  const after=barracksCounts(copy,tileId);
  return {guards:counts.guards,soldiers:counts.soldiers,recruits:counts.recruits.flatMap((count,learned)=>count?[{count,weeksLeft:trainingWeeksLeft(learned,terms)}]:[]),nextVolunteers,reason,
    losses:{guards:counts.guards-after.guards,recruits:counts.recruits.reduce((a,n)=>a+n,0)-after.recruits.reduce((a,n)=>a+n,0),soldiers:counts.soldiers-after.soldiers}};
}
function absentReason(session:CharacterLifeSessionState,npc:WorldNpc):string {
  return !npc.life.working?text.proposed.exhausted:npc.interaction.orderedRest?text.proposed.resting:npcTrainingSkill(npc)?text.proposed.training:npc.condition.surgeryWeek===session.city.world.week?text.proposed.surgery:text.proposed.away;
}
export function leadReason(session:CharacterLifeSessionState,npcId:string):string {
  return session.city.phase==='report'?text.proposed.planning:session.player.actions.pending?.npcId===npcId?text.proposed.refusal:sceneOpen(session,npcId)?SCENE_OPEN.message:'';
}
export function postTeamView(session:CharacterLifeSessionState,tileId:string) {
  const opening=openWeek(session).session,{ctx,operation}=postFacts(opening);
  const b=opening.city.tiles.find(t=>t.id===tileId)?.building,typeId=b?.typeId??'',team=ctx.posts[tileId],reason=postReason(opening.city,tileId,operation);
  const effective=reason?undefined:team,parts=teamContributions(effective,s=>postPart(typeId,s));
  const people=opening.npcs.filter(n=>n.postTileId===tileId).sort((a,b)=>a.character.id<b.character.id?-1:1);
  const members=people.map(n=>{
    const working=!!effective?.members.some(m=>m.id===n.character.id);
    return {id:n.character.id,name:n.character.name,lead:n.postLead,counted:parts.find(p=>p.id===n.character.id)?.counted??false,part:(parts.find(p=>p.id===n.character.id)?.numerator??0)/NPC_POSTS.helperDivisor,working,
      reason:working?text.proposed.working:reason||absentReason(opening,n),makeLeadReason:leadReason(session,n.character.id)};
  });
  const relations:string[]=[];
  for(const bond of opening.bonds){
    const a=members.find(n=>n.id===bond.a),b=members.find(n=>n.id===bond.b);
    if(!a||!b)continue;
    if(bond.closeness>=NPC_POSTS.friendMin)relations.push(postText(text.friends,{a:a.name,b:b.name}));
    if(bond.rivalry>=NPC_POSTS.rivalMin&&a.working&&b.working){
      const excluded=parts.find(p=>p.id===a.id)?.counted===false?a:b;
      relations.push(postText(text.rivals,{a:excluded===a?b.name:a.name,b:excluded.name}));
    }
  }
  const lead=members.find(n=>n.lead);
  return {members,total:teamBonus(effective,s=>postPart(typeId,s)),unit:postUnit(typeId),relations,leadWarning:lead&&!lead.working?postText(text.leadNotWorking,{name:lead.name}):''};
}
export function postChoices(session:CharacterLifeSessionState,npcId:string) {
  const npc=session.npcs.find(n=>n.character.id===npcId);if(!npc)return [];
  const opening=openWeek(session).session,{ctx}=postFacts(opening);
  return managerSlotTileIds(session.city).map(tileId=>{
    const b=session.city.tiles.find(t=>t.id===tileId)!.building!,free=freePostPlaces(session,tileId),places=postPlaces(b.typeId,b.level);
    const hasTeam=session.npcs.some(n=>n.postTileId===tileId),role=hasTeam?text.helps.toLowerCase():text.leads.toLowerCase();
    const preview={...opening,npcs:opening.npcs.map(n=>n.character.id===npcId?{...n,postTileId:tileId,postLead:!hasTeam}:n)},{ctx:after,operation}=postFacts(preview);
    const note=postReason(preview.city,tileId,operation);
    const addition=note?0:b.typeId==='town-market'?bestMarket(preview,after)-bestMarket(opening,ctx):teamBonus(after.posts[tileId],s=>postPart(b.typeId,s))-teamBonus(ctx.posts[tileId],s=>postPart(b.typeId,s));
    const reason=free===0?text.proposed.full:'';
    const unit=postUnit(b.typeId),building=`${TRIAL_BUILDINGS[b.typeId].name} (${tileId})`;
    return {tileId,free,places,role,addition,reason,label:postText(reason?text.proposed.fullPost:text.proposed.places,{building,free,places,role,unit:text.proposed[unit],addition,suffix:postSuffix(unit),reason})+(!reason&&note?` · ${note}`:'')};
  }).sort((a,b)=>Number(!!a.reason)-Number(!!b.reason));
}

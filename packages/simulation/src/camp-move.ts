import { campLeaderName, createDefaultRelationship, emptyRaiders, homeBeds, homeResidents, mansionRecruitment, roomBeds, MANSION_CATALOG, NPC_CAMP, npcValueMilli, returnEquippedToStorage, settlePostLeads,
  type CharacterLifeSessionState } from '@haven/core';
import { settleDepartingEquipment } from './household-week.js';

// Only the owner of a detached transaction calls this function.
export function takeNpc(session: CharacterLifeSessionState, npcId: string): void {
  const index = session.npcs.findIndex(n => n.character.id === npcId), npc = session.npcs[index], profile = session.profiles[index];
  if (!npc || !profile || session.camp.held.some(row => row.npc.character.id === npcId)) throw Error('Cannot take an absent NPC.');
  if (session.player.scene?.npcId === npcId) session.player.scene = null;
  if (session.player.actions.pending?.npcId === npcId) session.player.actions.pending = null;
  if (session.camp.plan?.npcId === npcId) session.camp.plan = null;
  if (session.camp.call?.npcId === npcId) session.camp.call = null;
  const bonds = session.bonds.filter(b => b.a === npcId || b.b === npcId);
  session.bonds = session.bonds.filter(b => b.a !== npcId && b.b !== npcId);
  npc.postTileId = null; npc.postLead = false; npc.household.notice = null; npc.household.training = null;
  npc.ntr.planned = null; npc.ntr.choice = null; npc.ntr.confrontations = []; npc.ntr.doorstep = null;
  npc.interaction.orderedRest = false;
  npc.raiders = { ...(npc.raiders ?? emptyRaiders()), homeWeek: null, inside: false, patient: null, healed: 0 };
  if (!npc.ntr.lanes.some(lane => lane.id === 'leader')) npc.ntr.lanes.push({id:'leader',live:0,core:0});
  if (!session.camp.leader) session.camp.leader = {name:campLeaderName(session, session.city.world.week, session.outside.seed),week:session.city.world.week};
  const returned = returnEquippedToStorage(session.city.society!.items, npcId, session.city.world.week);
  if (returned) session.city.society!.items = returned;
  const joined = npc.raiders.hold === NPC_CAMP.joined.at && session.camp.held.filter(h => h.joined).length < NPC_CAMP.kidnap.joinedMax;
  if (!joined && npc.raiders.hold === NPC_CAMP.joined.at) npc.raiders.hold = NPC_CAMP.joined.at - 1;
  session.camp.held.push({npc,profile,bonds,week:session.city.world.week,mistreated:0,joined});
  session.npcs.splice(index, 1); session.profiles.splice(index, 1);
  settlePostLeads(session.npcs, session.city);
}

export type CampHome={tileId:string;roomId:string|null}|null;
// null asks for the old reserved bed first, then the first ordinary free bed.
export function returnNpc(session:CharacterLifeSessionState,npcId:string,home:CampHome, sell=false):'home'|'sold' {
  const index=session.camp.held.findIndex(r=>r.npc.character.id===npcId),row=session.camp.held[index];
  if(!row) throw Error('Cannot return an absent captive.');
  const npc=row.npc,raiders=npc.raiders!,week=session.city.world.week;
  if(row.joined)npc.household.role=null;
  const others=[...session.npcs,...session.camp.held.filter(r=>r!==row&&!r.joined).map(r=>r.npc)];
  const hasBed=(choice:NonNullable<CampHome>)=>choice.tileId==='estate-1'
    ? session.city.society!.mansion.rooms.some(r=>r.id===choice.roomId && homeBeds(session.city,'estate-1')>homeResidents(others,'estate-1') &&
      (MANSION_CATALOG.roomTypes[r.typeId].suiteRoles===null || !row.joined && npc.household.home===choice.tileId && npc.household.room===choice.roomId) && others.filter(n=>n.household.home==='estate-1'&&n.household.room===r.id).length<
      roomBeds(r))
    : homeBeds(session.city,choice.tileId)>homeResidents(others,choice.tileId);
  let chosen=home;
  if(!chosen) {
    const old={tileId:npc.household.home,roomId:npc.household.room}; if(hasBed(old)) chosen=old;
    else for(const tile of session.city.tiles) {
      const candidate={tileId:tile.id,roomId:tile.id==='estate-1'?mansionRecruitment(session.city,others).roomId:null};
      if(hasBed(candidate)) {chosen=candidate;break;}
    }
  }
  session.camp.held.splice(index,1);
  if(session.camp.event?.npcId===npcId) session.camp.event=null;
  if(sell || !chosen || !hasBed(chosen)) {
    settleDepartingEquipment(session, new Set([npcId]));
    const value=npcValueMilli(npc,npc.household.source,npc.character.id.endsWith('_lot'));
    const stock=session.city.world.settlements[session.city.world.activeSettlementId!].inventory;
    stock.gold+=Math.floor(value*NPC_CAMP.joined.salePercent/100);
    if(!Number.isSafeInteger(stock.gold)) throw Error('Camp sale overflow.');
    return 'sold';
  }
  Object.assign(npc.household,{home:chosen.tileId,room:chosen.roomId,role:chosen.tileId===npc.household.home&&chosen.roomId===npc.household.room?npc.household.role:null,training:null,notice:null});
  if(row.joined) {npc.character.relationshipToPlayer={...createDefaultRelationship(),trust:NPC_CAMP.joined.backTrust};raiders.hold=NPC_CAMP.joined.backHold;}
  else npc.character.relationshipToPlayer.trust=Math.max(0,npc.character.relationshipToPlayer.trust+NPC_CAMP.joined.homeTrust);
  Object.assign(raiders,{homeWeek:week,haunted:row.mistreated>0||raiders.hold>=NPC_CAMP.home.haunted.hold,inside:false,patient:null,healed:0,
    wornOutUntil:row.mistreated?week+NPC_CAMP.events.men.wornOutWeeks:null});
  if (raiders.hold < NPC_CAMP.home.haunted.endBelow) raiders.haunted = false;
  if(row.mistreated) npc.life.working=false;
  // Frozen conditions leave the camp unchanged; expiration happens only on re-entering the live roster.
  const c=npc.condition;
  c.gear={nipple:null,vagina:null,anus:null,mouth:null};
  if(c.perfume && c.perfume.untilWeek<week) c.perfume=null;
  if(c.lipstick && c.lipstick.untilWeek<week) c.lipstick=null;
  c.prints=c.prints.filter(p=>p.untilWeek>=week);c.marks=c.marks.filter(m=>m.untilWeek>=week);c.smearWeek=null;
  if(c.pheromoneUntil!==null&&c.pheromoneUntil<week)c.pheromoneUntil=null;
  if(c.berserkUntil!==null&&c.berserkUntil<week)c.berserkUntil=null;
  if(c.loveGain) {npc.character.relationshipToPlayer.affection=Math.max(0,npc.character.relationshipToPlayer.affection-c.loveGain);c.loveGain=0;}
  session.npcs.push(npc);session.profiles.push(row.profile);
  for(const bond of row.bonds) {
    const other=bond.a===npcId?bond.b:bond.a;
    if(session.npcs.some(n=>n.character.id===other)) {
      if(!session.bonds.some(b=>b.a===bond.a&&b.b===bond.b))session.bonds.push(bond);
    } else {
      const held=session.camp.held.find(r=>r.npc.character.id===other);
      if(held&&!held.bonds.some(b=>b.a===bond.a&&b.b===bond.b))held.bonds.push(bond);
    }
  }
  return 'home';
}

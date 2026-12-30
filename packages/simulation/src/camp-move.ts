import { campLeaderName, emptyRaiders, settlePostLeads, type CharacterLifeSessionState } from '@haven/core';
import { settleDepartingEquipment } from './household-week.js';

// Only the owner of a detached transaction calls this function.
export function takeNpc(session: CharacterLifeSessionState, npcId: string): void {
  const index = session.npcs.findIndex(n => n.character.id === npcId), npc = session.npcs[index], profile = session.profiles[index];
  if (!npc || !profile || session.camp.held.some(row => row.npc.character.id === npcId)) throw Error('Cannot take an absent NPC.');
  if (session.player.scene?.npcId === npcId) session.player.scene = null;
  if (session.player.actions.pending?.npcId === npcId) session.player.actions.pending = null;
  if (session.camp.plan?.npcId === npcId) session.camp.plan = null;
  const bonds = session.bonds.filter(b => b.a === npcId || b.b === npcId);
  session.bonds = session.bonds.filter(b => b.a !== npcId && b.b !== npcId);
  npc.postTileId = null; npc.postLead = false; npc.household.notice = null; npc.household.training = null;
  npc.ntr.planned = null; npc.ntr.choice = null; npc.ntr.confrontations = []; npc.ntr.doorstep = null;
  npc.interaction.orderedRest = false;
  npc.raiders = { ...(npc.raiders ?? emptyRaiders()), homeWeek: null, inside: false, patient: null, healed: 0 };
  if (!npc.ntr.lanes.some(lane => lane.id === 'leader')) npc.ntr.lanes.push({id:'leader',live:0,core:0});
  if (!session.camp.leader) session.camp.leader = {name:campLeaderName(session, session.city.world.week, session.outside.seed),week:session.city.world.week};
  settleDepartingEquipment(session, new Set([npcId]));
  session.camp.held.push({npc,profile,bonds,week:session.city.world.week,mistreated:0,joined:false});
  session.npcs.splice(index, 1); session.profiles.splice(index, 1);
  settlePostLeads(session.npcs, session.city);
}

import type { CharacterLifeSessionState } from '../character/types.js';
import type { WorldNpc } from '../world/npc.js';
import { npcLifeRandom } from '../world/npc-life.js';
import { sceneOpen } from '../lipstick/rules.js';
import type { Camp } from './types.js';
import { NPC_CAMP } from './catalog.js';

export function campLeaderFree(camp: Camp, week: number): boolean {
  return camp.leader !== null && !camp.caught && !camp.jailed && !camp.executed && (camp.quietUntil === null || week >= camp.quietUntil);
}
export function callEligible(session: Pick<CharacterLifeSessionState, 'city' | 'camp'>, npc: WorldNpc, week: number): boolean {
  const r = npc.raiders;
  return !!r && r.hold >= NPC_CAMP.call.holdMin && r.homeWeek !== null && r.homeWeek < week && !r.inside && r.patient === null &&
    !(session.camp.answer?.kind === 'attack' && session.camp.answer.npcId === npc.character.id) &&
    campLeaderFree(session.camp, week) && npc.ntr.lanes.some(l => l.id === 'leader') && npc.ntr.planned === null && session.city.tiles.find(t => t.id === npc.household.home)?.building?.typeId === 'retainers-hall';
}
export function planCampCall(session: CharacterLifeSessionState, week: number, seed: number): Camp['call'] {
  if (session.camp.call || !campLeaderFree(session.camp, week)) return null;
  const eligible = session.npcs.filter(n => callEligible(session, n, week) && !sceneOpen(session, n.character.id))
    .sort((a, b) => a.character.id < b.character.id ? -1 : a.character.id > b.character.id ? 1 : 0);
  for (const n of eligible) {
    const r = n.raiders!, percent = r.hold / NPC_CAMP.call.divisor + (r.haunted ? NPC_CAMP.home.haunted.call : 0);
    if (npcLifeRandom(seed, `camp-call:${week}:${n.character.id}`)() * 100 < percent) return { npcId: n.character.id, week };
  }
  return null;
}
export function clearInvalidCampCall(session: CharacterLifeSessionState): void {
  const call = session.camp.call;
  if (!call) return;
  const npc = session.npcs.find(n => n.character.id === call.npcId);
  if (!npc || !callEligible(session, npc, call.week) || sceneOpen(session, npc.character.id)) session.camp.call = null;
}
export function campDangerous(session: Pick<CharacterLifeSessionState, 'city' | 'camp' | 'npcs'>) {
  if (!campLeaderFree(session.camp, session.city.world.week)) return [];
  return session.npcs.filter(n => n.raiders && n.raiders.hold >= NPC_CAMP.betrayal.holdMin && n.raiders.homeWeek !== null &&
    !(session.camp.answer?.kind === 'attack' && session.camp.answer.npcId === n.character.id) &&
    n.raiders.homeWeek < session.city.world.week && !n.raiders.inside && n.raiders.patient === null)
    .sort((a, b) => a.character.id < b.character.id ? -1 : a.character.id > b.character.id ? 1 : 0)
    .map(n => ({ id: n.character.id, hold: n.raiders!.hold, mansion: n.household.home === 'estate-1' }));
}

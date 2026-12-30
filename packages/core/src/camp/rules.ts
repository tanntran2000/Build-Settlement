import { npcLifeRandom } from '../world/npc-life.js';
import { NPC_NTR } from '../ntr/catalog.js';
import type { WorldNpc } from '../world/npc.js';
import type { CharacterLifeSessionState } from '../character/types.js';
import { NPC_CAMP } from './catalog.js';
import type { Camp } from './types.js';

export function kidnapPercent(crime: number, security: number): number {
  const data = NPC_CAMP.kidnap;
  return Math.max(data.clamp[0], Math.min(data.clamp[1], data.base + Math.floor(crime / data.crimeDivisor) - Math.floor(security / data.securityDivisor)));
}
export function kidnapEligible(session: Pick<CharacterLifeSessionState, 'city'>, npc: WorldNpc): boolean {
  return session.city.tiles.find(t => t.id === npc.household.home)?.building?.typeId === 'retainers-hall' &&
    session.city.tiles.find(t => t.id === npc.postTileId)?.building?.typeId !== 'military-barracks';
}
export function allCampNpcs(session: Pick<CharacterLifeSessionState, 'npcs' | 'camp'>): WorldNpc[] {
  return [...session.npcs, ...session.camp.held.map(row => row.npc)];
}
export function holdRise(relationship: number): number {
  const r = NPC_CAMP.hold;
  return r.perWeek + (relationship < r.low[0] ? r.low[1] : relationship < r.middle[0] ? r.middle[1] : 0);
}
export function npcBeauty(npc: Pick<WorldNpc, 'life' | 'raiders'>): number {
  return Math.max(0, npc.life.beauty - NPC_CAMP.events.men.scarBeauty * (npc.raiders?.scars ?? 0));
}
export function campLeaderName(session: CharacterLifeSessionState, week: number, seed: number): string {
  const used = new Set([session.player.character.name, ...allCampNpcs(session).flatMap(n => [n.character.name, ...n.ntr.regulars.map(r => r.name)])]);
  const names = NPC_NTR.regulars.names.filter(name => !used.has(name));
  if (!names.length) return NPC_NTR.regulars.names[0] + ' II';
  return names[Math.floor(npcLifeRandom(seed, `camp-leader:${week}`)() * names.length)];
}
// The returned week is the coming Planning week, as for the existing NTR plans.
export function planKidnap(session: CharacterLifeSessionState, week: number, seed: number): Camp['plan'] {
  const camp = session.camp, data = NPC_CAMP.kidnap;
  if (!NPC_CAMP.enabled || week < data.fromWeek || week < camp.nextPlanWeek || camp.plan || camp.caught || camp.jailed ||
      camp.quietUntil !== null && week < camp.quietUntil || camp.held.some(row => !row.joined) ||
      camp.held.filter(row => row.joined).length >= data.joinedMax) return null;
  const eligible = session.npcs.filter(npc => kidnapEligible(session, npc));
  if (!eligible.length) return null;
  const draw = npcLifeRandom(seed, `camp-plan:${week}`), order = session.city.society!.order;
  if (draw() * 100 >= kidnapPercent(order.crime, order.security)) return null;
  return { npcId: eligible[Math.floor(draw() * eligible.length)].character.id, week, guarded: false };
}

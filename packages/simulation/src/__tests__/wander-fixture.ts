import { generateNpc, type Acquaintance } from '@haven/core';
import { town } from './acquisition-fixture.js';
export const woman = (week = 1): Acquaintance => ({ id: 'npc_w1_city_0', place: 'streets', nameSalt: 0,
  husband: { name: 'Aldric', socialClass: 'free' }, likes: 'company', affection: 55, trust: 10, suspicion: 0,
  lastMetWeek: week, awayUntil: null, askFrom: null, payments: 0, warned: false, card: false, intimacy: {}, lipstick: null });
export function wandering(firstSeed = 0) {
  let seed = firstSeed;
  while (['tenderness', 'roleplay'].includes(generateNpc(seed, 1, 'city', 0).npc.household.will.preference.id) ||
    generateNpc(seed, 1, 'city', 0).npc.household.will.flaw.id === 'greedy') seed++;
  const s = town(seed);
  s.player.actions.entries = [{ seq: 0, action: 'goOut', npcId: null, outcome: 'done' }];
  s.player.wander.known = [woman()];
  return s;
}

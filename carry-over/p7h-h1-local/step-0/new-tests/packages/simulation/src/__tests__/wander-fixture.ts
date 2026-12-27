import { generateNpc, type Acquaintance } from '@haven/core';
import { town } from './acquisition-fixture.js';
export const woman = (week = 1): Acquaintance => ({ id: 'npc_w1_city_0', place: 'streets', nameSalt: 0,
  husband: { name: 'Aldric', socialClass: 'free' }, likes: 'company', affection: 55, trust: 10, suspicion: 0,
  lastMetWeek: week, awayUntil: null, askFrom: null, payments: 0, warned: false, card: false, intimacy: {}, lipstick: null });
export function wandering() {
  let seed = 0;
  while (['greedy'].includes(generateNpc(seed, 1, 'city', 0).npc.household.will.flaw.id)) seed++;
  const s = town(seed);
  s.player.wander.known = [woman()];
  return s;
}

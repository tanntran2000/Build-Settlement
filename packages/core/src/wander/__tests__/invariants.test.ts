import { expect, it } from 'vitest';
import * as core from '../../index.js';
import { limitCases, limitSession } from './limits.js';

const woman = (slot = 0): core.Acquaintance => ({id: `npc_w1_city_${slot}`, nameSalt: 0, place: 'streets',
  husband: {name: core.NPC_NTR.regulars.names[slot], socialClass: 'free'}, likes: 'gifts', affection: 10, trust: 10,
  suspicion: 0, lastMetWeek: 1, awayUntil: null, askFrom: null, payments: 0, warned: false, card: false, intimacy: {}, lipstick: null});

it('accepts empty wandering state and rejects extra fields', () => {
  const empty = Reflect.get(core, 'emptyWander');
  const valid = Reflect.get(core, 'isWanderState');
  expect(empty).toBeTypeOf('function');
  expect(valid).toBeTypeOf('function');
  const city = core.createSocietyState();
  expect(valid(empty(), { city, npcs: [] })).toBe(true);
  expect(valid({ ...empty(), extra: true }, { city, npcs: [] })).toBe(false);
});
it('accepts meeting and three known; rejects duplicates, future weeks, malformed meters and keys', () => {
  const city = core.createSocietyState(), context = {city, npcs: []};
  expect(core.isWanderState({bonus: 60, meeting: woman(), known: []}, context)).toBe(true);
  const valid = {bonus: 0, meeting: null, known: [woman(), woman(1), woman(2)]};
  expect(core.isWanderState(valid, context)).toBe(true);
  for (const mutate of [
    (s: typeof valid) => s.known.push(woman(3)), (s: typeof valid) => { s.known[1].id = s.known[0].id; },
    (s: typeof valid) => { s.known[0].id = 'npc_w2_city_0'; }, (s: typeof valid) => { s.known[0].lastMetWeek = 2; },
    (s: typeof valid) => { s.known[0].affection = 101; }, (s: typeof valid) => { s.known[0].trust = 1.5; },
    (s: typeof valid) => { Reflect.set(s.known[0], 'extra', true); },
    (s: typeof valid) => { s.known[0].intimacy = {hand: 3}; },
    (s: typeof valid) => { s.known[0].lipstick = {colour: 'wrong' as core.LipstickColour, untilWeek: 2}; },
    (s: typeof valid) => { s.known[0].nameSalt = core.ACQUISITION_NAME_SALT_MAX + 1; },
    (s: typeof valid) => { s.known[0].lipstick = {colour: 'peach', untilWeek: 0}; },
    (s: typeof valid) => { s.known[0].lipstick = {colour: 'strawberry', untilWeek: 3}; },
  ]) { const broken = structuredClone(valid); mutate(broken); expect(core.isWanderState(broken, context)).toBe(false); }
  const npc = core.wanderNpc(city.world.worldMetadata.worldSeed, woman()).npc;
  npc.character.id = 'different-id';
  expect(core.isWanderState({bonus: 0, meeting: null, known: [woman()]}, {city, npcs: [npc]})).toBe(false);
});
it('does not let a known woman reuse a departed identity or name in the same week', () => {
  const city = core.createSocietyState(), row = woman(), name = core.wanderNpc(city.world.worldMetadata.worldSeed, row).npc.character.name;
  city.society!.acquisition = {...core.emptyAcquisition(), week: 1, departures: [{kind: 'released', id: row.id, name}]};
  expect(core.isWanderState({bonus: 0, meeting: null, known: [row]}, {city, npcs: []})).toBe(false);
});
it.each(limitCases)('enforces the last valid and first invalid %s', (_name, valid, invalid) => {
  const state = limitSession(); valid(state);
  expect(core.isCharacterLifeSessionState(state)).toBe(true);
  invalid(state);
  expect(core.isCharacterLifeSessionState(state)).toBe(false);
});
it('preserves legacy acceptance of a log week different from the city week', () => {
  const state = limitSession(); state.player.wander = core.emptyWander(); state.player.actions.week = 2;
  expect(core.isCharacterLifeSessionState(state)).toBe(true);
});

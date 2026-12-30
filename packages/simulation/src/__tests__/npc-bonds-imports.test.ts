import { expect, it } from 'vitest';
import * as core from '@haven/core';
import * as persistence from '@haven/persistence';
import { executeCharacterLifeCommand } from '../character-life-command.js';
import { populate, town } from './acquisition-fixture.js';

type Bond = { a: string; b: string; closeness: number; rivalry: number; lovers: boolean; since: number };
const INVALID = { success: false, error: { code: 'INVALID_SAVE_STATE', message: 'Checkpoint must contain a valid complete Character Life session in Planning.' } };
function raw(count = 2) {
  const state = town(); populate(state, Array<string>(count).fill('estate-2'));
  state.player.actions.week = state.city.world.week;
  Reflect.set(state.city.society!, 'rulesetId', 'tile-society-24');
  Reflect.set(state.player, 'road', { light: 0, dark: 0, trait: null });
  for (const npc of state.npcs) {
    Reflect.set(npc.interaction, 'lastRefusedWeek', null);
    Reflect.set(npc, 'intent', null); Reflect.set(npc, 'arc', { stage: 0, stageWeek: state.city.world.week, road: null });
    Reflect.set(npc, 'secret', { id: 'spy', sinceWeek: state.city.world.week, revealed: false, answer: null });
    npc.life.arousal = 0;
  }
  const ids = state.npcs.map(n => n.character.id).sort();
  const bonds: Bond[] = [{ a: ids[0], b: ids[1], closeness: 10, rivalry: 0, lovers: false, since: 1 }];
  return { city: state.city, outside: state.outside, npcs: state.npcs, bonds, player: state.player, profiles: state.profiles, camp: state.camp };
}
const envelope = (state: unknown) => JSON.stringify({ format: 'haven.character-life-session.save', schemaVersion: 1, cityRulesetId: 'tile-society-24', state });
function imported(state: core.CharacterLifeSessionState) {
  const decoded = persistence.deserializeCharacterLifeSave(envelope(state));
  expect(decoded.success, 'Valid v17 bond fixture imports through the real codec').toBe(true);
  if (!decoded.success) throw Error(decoded.error.message); return decoded.state;
}
function text(state: unknown): string {
  const encoded = persistence.serializeCharacterLifeSave(state); expect(encoded.success).toBe(true);
  if (!encoded.success) throw Error(encoded.error.message); return encoded.text;
}
function act(state: core.CharacterLifeSessionState, type: string, fields: Record<string, unknown> = {}) {
  const result = executeCharacterLifeCommand(state, { type, expectedRevision: state.city.revision, ...fields });
  expect(result.success, `${type} succeeds`).toBe(true); if (!result.success) throw Error(result.error.message); return result;
}
it('imports a complete v17 bond session through the real codec', async () => { // I001
  const state = imported(raw(7)), bytes = text(state);
  expect(persistence.deserializeCharacterLifeSave(bytes)).toStrictEqual({ success: true, state });
  expect(text(persistence.recordsToSession(persistence.sessionToRecords('valid', state)))).toBe(bytes);
  const store = persistence.createMemoryGameStore(); await store.replaceSlot('valid', persistence.sessionToRecords('valid', state));
  const stored = JSON.stringify(await store.read('valid'));
  const ids = state.npcs.map(n => n.character.id).sort();
  const bond = (a: string, b: string): Bond => ({ a, b, closeness: 10, rivalry: 0, lovers: false, since: 1 });
  const mutations: ((s: core.CharacterLifeSessionState) => void)[] = [
    s => { Reflect.set(s, 'bonds', [bond(ids[0], 'unknown-npc')]); },
    s => { Reflect.set(s, 'bonds', [bond(ids[0], 'sold-npc')]); },
    s => { Reflect.set(s.npcs[0], 'secret', { id: 'spy', sinceWeek: 1, revealed: false, answer: 'accept' }); },
    s => { Reflect.set(s, 'bonds', ids.slice(1).map(id => bond(ids[0], id))); },
  ];
  for (const mutate of mutations) {
    const candidate = structuredClone(state); mutate(candidate); const before = JSON.stringify(candidate);
    expect(persistence.deserializeCharacterLifeSave(envelope(candidate))).toStrictEqual(INVALID);
    expect(JSON.stringify(candidate)).toBe(before); expect(text(state)).toBe(bytes);
    expect(JSON.stringify(await store.read('valid'))).toBe(stored);
  }
});
it('preserves bonds through existing city and NPC commands', () => { // I002
  let state = imported(raw()), bonds = structuredClone(Reflect.get(state, 'bonds'));
  const npcId = state.npcs[0].character.id;
  for (const [type, fields] of [
    ['NPC_ACTION', { npcId, action: 'talk' }], ['ASSIGN_NPC', { npcId, tileId: 'field-1' }], ['UNASSIGN_NPC', { npcId }],
    ['END_WEEK', { expectedWeek: state.city.world.week }], ['NEXT_WEEK', {}],
  ] as [string, Record<string, unknown>][]) {
    if (type === 'END_WEEK') bonds = bonds.map((bond: Bond) => ({ ...bond, closeness: bond.closeness + 2 + Number(state.npcs[0].life.hobbies.some(h => state.npcs[1].life.hobbies.includes(h))) }));
    state = act(state, type, fields).next;
    expect(Reflect.get(state, 'bonds')).toStrictEqual(bonds);
    expect(Reflect.get(state.player, 'road')).toStrictEqual({ light: 0, dark: 0, trait: null });
  }
  bonds = structuredClone(Reflect.get(state, 'bonds'));
  const before = text(state);
  expect(executeCharacterLifeCommand(state, { type: 'NPC_ACTION', expectedRevision: state.city.revision - 1, npcId, action: 'talk' })).toStrictEqual({
    success: false, error: { code: 'STALE_COMMAND', message: 'The plan changed. Refresh the action before retrying.' },
  });
  expect(text(state)).toBe(before); expect(Reflect.get(state, 'bonds')).toStrictEqual(bonds);
});
it('preserves interaction report bytes while only adding state fields', () => { // I003
  const state = imported(raw()), before = text(state), baseline = structuredClone(state);
  Reflect.set(baseline, 'bonds', []);
  const npcId = state.npcs[0].character.id;
  const end = (s: core.CharacterLifeSessionState) => act(act(s, 'NPC_ACTION', { npcId, action: 'talk' }).next, 'END_WEEK', { expectedWeek: s.city.world.week });
  const actual = end(state), control = end(baseline);
  expect(actual.report).toStrictEqual(control.report);
  expect(actual.report!.interactions).toStrictEqual({ actions: [{ npcId, action: 'talk', outcome: 'done' }], requests: [], expired: [] });
  for (const key of ['unasked', 'bonds', 'arcs', 'trait', 'secrets']) expect(Object.hasOwn(actual.report!.interactions!, key)).toBe(false);
  for (const training of [false, true]) {
    const input = structuredClone(state);
    input.player.actions.entries = training ? [{ seq: 0, action: 'training', npcId: null, outcome: 'done' }] : [];
    const report = act(imported(input), 'END_WEEK', { expectedWeek: input.city.world.week }).report!;
    expect(Object.hasOwn(report, 'interactions')).toBe(false);
  }
  expect(text(state)).toBe(before);
});

import { expect, it } from 'vitest';
import * as core from '@haven/core';
import { NPC_TEST_KEYS, withNpcs } from '@haven/core/testing/npcs';
import { deserializeCharacterLifeSave, recordsToSession, serializeCharacterLifeSave, sessionToRecords } from '@haven/persistence';
import { executeCharacterLifeCommand } from '../character-life-command.js';
import { executeTileTrialCommand } from '../tile-trial.js';

// Catalog omissions, wrong costs, dropped fields and cross-NPC writes break these regressions.
const ZERO = { lanes: [{ id: 'strangers', live: 0, core: 0 }], regulars: [], sharing: { live: 0, core: 0 },
  pleas: 0, caught: 0, lastView: null, planned: null, choice: null, discovered: [], confrontations: [],
  letGo: false, boundaries: {}, lastTier: 'pure', strayed: false , lastSceneWeek: null, doorstep: null };
type Body = Record<string, {
  acts: Record<string, Record<string, number>>;
  how: { together: number; cheating: number; shared: number };
}>;
function fixture() {
  const made = core.createCharacterLifeSession(42, { ...core.DEFAULT_PLAYER_DRAFT, currentName: 'Synthetic Keeper' });
  if (!made.success) throw Error(made.error.message);
  return withNpcs(made.value, NPC_TEST_KEYS.slice(0, 2));
}
it('I001 activates the complete approved Brothel definition in the Slum', () => {
  expect(core.TRIAL_BUILDINGS.brothel).toStrictEqual({ name: 'Brothel', operation: 'society', terrain: ['town'],
    maxLevel: 1, maxWorkers: 0, cost: { gold: 8000, wood: 4000, iron: 2000 }, upkeepMilli: 1500 });
  expect(core.SOCIETY_BUILDINGS.brothel).toStrictEqual({ tier: 'slum', staff: null, reserved: false });
  expect([Object.keys(core.TRIAL_BUILDINGS).length, Object.keys(core.SOCIETY_BUILDINGS).length,
    Object.values(core.TRIAL_BUILDINGS).filter(b => b.terrain.includes('town')).length,
    Object.values(core.SOCIETY_BUILDINGS).filter(b => b.reserved).length]).toStrictEqual([35, 28, 26, 2]);
});
it('I002 builds on the empty Ring 1 Slum plot with exact costs and no input changes', () => {
  const state = core.createSocietyState(), before = structuredClone(state), expected = structuredClone(state);
  expect(core.societyPlot('slum-1')).toStrictEqual({ tier: 'slum', ring: 1 });
  expect(state.tiles.find(t => t.id === 'slum-1')).toStrictEqual({ id: 'slum-1', terrain: 'town', building: null });
  const result = executeTileTrialCommand(state, { type: 'BUILD', expectedRevision: state.revision, tileId: 'slum-1', typeId: 'brothel' });
  expect(result.success).toBe(true);
  expected.revision++;
  expected.tiles.find(t => t.id === 'slum-1')!.building = { typeId: 'brothel', level: 1, workers: 0, enabled: true };
  const inventory = expected.world.settlements[expected.world.activeSettlementId!].inventory;
  inventory.gold -= 8000; inventory.wood -= 4000; inventory.iron -= 2000;
  expect(result).toStrictEqual({ success: true, nextState: expected }); expect(state).toStrictEqual(before);
});
it('I003 carries exact ntr and body through city commands, NPC commands and both persistence paths', () => {
  const state = fixture(), npc = state.npcs[0];
  Object.assign(npc, { ntr: { ...structuredClone(ZERO), caught: 2, lastView: 'her' },
    body: { hand: { acts: { earlier: { player: 1000001 } }, how: { together: 1000001, cheating: 0, shared: 0 } } } });
  Object.assign(state.npcs[1], { ntr: structuredClone(ZERO), body: {} });
  expect(core.isCharacterLifeSessionState(state)).toBe(true);
  let next = state;
  for (const fields of [
    { type: 'NPC_ACTION', npcId: npc.character.id, action: 'talk' },
    { type: 'ASSIGN_NPC', npcId: npc.character.id, tileId: 'field-1' },
    { type: 'UNASSIGN_NPC', npcId: npc.character.id },
    { type: 'END_WEEK', expectedWeek: state.city.world.week }, { type: 'NEXT_WEEK' },
  ]) {
    const before = JSON.stringify(next), result = executeCharacterLifeCommand(next, { ...fields, expectedRevision: next.city.revision });
    expect(result.success).toBe(true); if (!result.success) throw Error(result.error.message);
    expect(Reflect.get(result.next.npcs[0], 'ntr')).toStrictEqual({ ...ZERO, caught: 2, lastView: 'her' });
    expect(Reflect.get(result.next.npcs[0], 'body')).toStrictEqual({ hand: {
      acts: { earlier: { player: 1000001 } }, how: { together: 1000001, cheating: 0, shared: 0 },
    } });
    expect(JSON.stringify(next)).toBe(before); next = result.next;
  }
  const encoded = serializeCharacterLifeSave(next); expect(encoded.success).toBe(true);
  if (!encoded.success) throw Error(encoded.error.message);
  expect(deserializeCharacterLifeSave(encoded.text)).toStrictEqual({ success: true, state: next });
  expect(recordsToSession(sessionToRecords('e1', next))).toStrictEqual(next);
});
it('I004 retains independent NPC records when an input shares the new nested objects', () => {
  const state = fixture(), first = state.npcs[0], second = state.npcs[1];
  const shared = structuredClone(ZERO), body: Body = { hand: {
    acts: { earlier: { player: 7 } }, how: { together: 7, cheating: 0, shared: 0 },
  } };
  Object.assign(first, { ntr: shared, body }); Object.assign(second, { ntr: shared, body });
  expect(core.isCharacterLifeSessionState(state)).toBe(true);
  const before = JSON.stringify(state), result = executeCharacterLifeCommand(state,
    { type: 'NPC_ACTION', expectedRevision: state.city.revision, npcId: first.character.id, action: 'talk' });
  expect(result.success).toBe(true); if (!result.success) throw Error(result.error.message);
  (Reflect.get(result.next.npcs[0], 'ntr') as typeof ZERO).lanes[0].live = 9;
  const firstBody = Reflect.get(result.next.npcs[0], 'body') as Body;
  firstBody.hand.acts.earlier.player = 99; firstBody.hand.how.together = 99;
  expect(Reflect.get(result.next.npcs[1], 'ntr')).toStrictEqual(ZERO);
  expect(Reflect.get(result.next.npcs[1], 'body')).toStrictEqual({ hand: {
    acts: { earlier: { player: 7 } }, how: { together: 7, cheating: 0, shared: 0 },
  } });
  expect(JSON.stringify(state)).toBe(before);
});

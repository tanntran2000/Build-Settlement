import { withoutV23, withV23 } from '@haven/core/testing/npcs';
import { expect, it } from 'vitest';
import * as core from '@haven/core';
import { NPC_TEST_KEYS, withNpcs, withoutV20, withV20, withoutV21, withV21 } from '@haven/core/testing/npcs';
import * as persistence from '@haven/persistence';
import { prepareCharacterLifeLoad, readLocalCharacterLife } from '../character-life-session.js';
import { prepareNpcWorldSessionLoad } from '../world-npc-session.js';
import { prepareWorldSessionLoad } from '../world-session.js';

// Missing version routing, missing v17 bonds and a destructive local upgrade break these tests.
const ZERO = { lanes: [{ id: 'strangers', live: 0, core: 0 }], regulars: [], sharing: { live: 0, core: 0 },
  pleas: 0, caught: 0, lastView: null, planned: null, choice: null, discovered: [], confrontations: [],
  letGo: false, boundaries: {}, lastTier: 'pure', strayed: false , lastSceneWeek: null, doorstep: null };
function live() {
  const result = core.createCharacterLifeSession(42, { ...core.DEFAULT_PLAYER_DRAFT, currentName: 'Synthetic Keeper' });
  if (!result.success) throw Error(result.error.message); return result.value;
}
function source() {
  const state = withNpcs(live(), NPC_TEST_KEYS.slice(0, 2));
  Reflect.set(state.city.society!, 'rulesetId', 'tile-society-17'); withoutV20(withoutV23(withoutV21(state)));
  state.npcs.forEach(npc => { Reflect.deleteProperty(npc, 'ntr'); Reflect.deleteProperty(npc, 'body'); Reflect.deleteProperty(npc, 'condition'); });
  state.npcs[0].life.history.counters = { 'withPlayer.hand': 3, 'sex.hand.player': 9 };
  state.npcs[1].life.history.counters = {};
  const ids = state.npcs.map(n => n.character.id).sort();
  state.bonds = [{ a: ids[0], b: ids[1], closeness: 37, rivalry: 12, lovers: false, since: 1 }];
  state.player.road = { light: 1, dark: 0, trait: { road: 'light', tier: 1 } };
  return withoutV23(withoutV21(state));
}
function expected(old: core.CharacterLifeSessionState) {
  const next = structuredClone(old); Reflect.set(next.city.society!, 'rulesetId', 'tile-society-23');
  Object.assign(next.npcs[0], { ntr: structuredClone(ZERO), body: { hand: {
    acts: { earlier: { player: 3 } }, how: { together: 3, cheating: 0, shared: 0 },
  } } });
  Object.assign(next.npcs[1], { ntr: structuredClone(ZERO), body: {} });
  for (const npc of next.npcs) Object.assign(npc, { condition: {"parts":{"hand":{"wear":0,"worn":0,"permanent":false,"load":0,"careWeek":null},"mouth":{"wear":0,"worn":0,"permanent":false,"load":0,"careWeek":null},"breast":{"wear":0,"worn":0,"permanent":false,"load":0,"careWeek":null},"vagina":{"wear":0,"worn":0,"permanent":false,"load":0,"careWeek":null},"ass":{"wear":0,"worn":0,"permanent":false,"load":0,"careWeek":null}},"marks":[],"perfume":null,"surgeryWeek":null,"basics":{"rags":true,"bra":true,"panties":true}} });
  return withV23(withV21(withV20(next)));
}
it('L001 prepares a v17 life load with complete values and exact ordered bytes', () => {
  const current = live(), old = source(), before = JSON.stringify([current, old]), want = expected(old);
  want.city.revision = Math.max(current.city.revision, old.city.revision) + 1;
  const result = prepareCharacterLifeLoad(current, old, current.city.revision);
  expect(result.success).toBe(true); if (!result.success) throw Error(result.message);
  expect(result.next.city.society!.rulesetId).toBe('tile-society-23');
  expect(result).toEqual({ success: true, next: want });
  expect(JSON.stringify(result)).toBe(JSON.stringify({ success: true, next: want }));
  expect(JSON.stringify([current, old])).toBe(before);
});
it('L002 prepares a v17 NPC World load while preserving bonds and body counts', () => {
  const current = live(), old = source(), want = expected(old);
  const input = { city: old.city, outside: old.outside, npcs: old.npcs, bonds: old.bonds }, before = JSON.stringify(input);
  const result = prepareNpcWorldSessionLoad(current, input, current.city.revision);
  expect(result.success).toBe(true); if (!result.success) throw Error(result.message);
  expect(result.next.city.society!.rulesetId).toBe('tile-society-23');
  want.city.revision = 1;
  const full = { success: true, next: { city: want.city, outside: want.outside, npcs: want.npcs, bonds: want.bonds } };
  expect(result).toEqual(full); expect(JSON.stringify(result)).toBe(JSON.stringify(full));
  expect(JSON.stringify(input)).toBe(before);
});
it('L003 prepares v17 plain World without adding NPC or Player keys', () => {
  const current = live(), old = source(), input = { city: old.city, outside: old.outside }, before = JSON.stringify(input);
  const result = prepareWorldSessionLoad(current, input, current.city.revision);
  expect(result.success).toBe(true); if (!result.success) throw Error(result.message);
  expect(result.next.city.society!.rulesetId).toBe('tile-society-23');
  const want = expected(old); want.city.revision = 1;
  expect(result).toEqual({ success: true, next: { city: want.city, outside: want.outside } });
  expect(Object.keys(result.next)).toStrictEqual(['city', 'outside']); expect(JSON.stringify(input)).toBe(before);
});
it.each(['rows', 'legacy'] as const)('L004 upgrades v17 %s without rewriting either stored copy or migration marker', async medium => {
  const old = source(), want = expected(old), store = persistence.createMemoryGameStore();
  const text = JSON.stringify({ format: 'haven.character-life-session.save', schemaVersion: 1, cityRulesetId: 'tile-society-17', state: old });
  if (medium === 'rows') await store.replaceSlot('main', persistence.sessionToRecords('main', old));
  const before = JSON.stringify(await store.read('main')); let removals = 0;
  const result = await readLocalCharacterLife({ store, legacy: { getItem: () => medium === 'legacy' ? text : null, removeItem: () => { removals++; } } });
  expect(result.success).toBe(true); if (!result.success) throw Error(result.message);
  expect(result.state.city.society!.rulesetId).toBe('tile-society-23');
  expect(result).toStrictEqual({ success: true, state: want });
  expect(JSON.stringify(await store.read('main'))).toBe(before);
  expect(await store.getSystem('migration:legacy-local-checkpoint')).toBeNull();
  expect(removals).toBe(0);
});
it('L005 refuses incomplete v17 bonds without changing the live session', () => {
  const exported: unknown = Reflect.get(persistence, 'upgradeV17NpcWorldSession');
  expect(typeof exported, 'Missing persistence export upgradeV17NpcWorldSession').toBe('function');
  const current = live(), old = source(), before = JSON.stringify(current);
  Reflect.deleteProperty(old, 'bonds');
  expect(prepareCharacterLifeLoad(current, old, current.city.revision)).toStrictEqual({
    success: false, message: 'Checkpoint must contain a valid complete Character Life session in Planning.',
  });
  expect(JSON.stringify(current)).toBe(before);
});

import { withoutV23, withV23 } from '@haven/core/testing/npcs';
import { readFileSync } from 'node:fs';
import { expect, it } from 'vitest';
import * as core from '@haven/core';
import { withV20, withoutV21, withV21 } from '@haven/core/testing/npcs';
import * as persistence from '@haven/persistence';
import { prepareCharacterLifeLoad, readLocalCharacterLife } from '../character-life-session.js';
import { prepareNpcWorldSessionLoad } from '../world-npc-session.js';
import { prepareWorldSessionLoad } from '../world-session.js';

const marker = 'migration:legacy-local-checkpoint';
const E1_NTR = { lanes: [{ id: 'strangers', live: 0, core: 0 }], regulars: [], sharing: { live: 0, core: 0 },
  pleas: 0, caught: 0, lastView: null, planned: null, choice: null, discovered: [], confrontations: [],
  letGo: false, boundaries: {}, lastTier: 'pure', strayed: false , lastSceneWeek: null, doorstep: null };
function earlierBody(counters: Record<string, number>) {
  const body: Record<string, { acts: { earlier: Record<string, number> }; how: { together: number; cheating: number; shared: number } }> = {};
  for (const part of ['hand', 'mouth', 'breast', 'vagina', 'ass']) {
    const strangers = counters['sex.' + part + '.outsider'] ?? 0;
    const player = Object.hasOwn(counters, 'withPlayer.' + part) ? counters['withPlayer.' + part] : counters['sex.' + part + '.player'] ?? 0;
    if (strangers > 0 || player > 0) body[part] = { acts: { earlier: { ...(strangers > 0 ? { strangers } : {}), ...(player > 0 ? { player } : {}) } },
      how: { together: player, cheating: strangers, shared: 0 } };
  }
  return body;
}
function live() {
  const made = core.createCharacterLifeSession(42, { ...structuredClone(core.DEFAULT_PLAYER_DRAFT), currentName: 'Synthetic Keeper' });
  expect(made.success).toBe(true); if (!made.success) throw Error(made.error.message); return made.value;
}
function source(version: number) {
  const state = JSON.parse(readFileSync(new URL('../../../persistence/src/__tests__/fixtures/society-v16/life-5-weeks.json', import.meta.url), 'utf8')).state as core.CharacterLifeSessionState;
  expect([state.city.world.week, state.city.world.worldMetadata.worldSeed]).toStrictEqual([6, 20261028]);
  const rows = [0, 1].map(slot => core.generateNpc(20261028, 1, 'guild', slot));
  state.npcs = rows.map(row => row.npc); state.profiles = rows.map(row => row.profile);
  for (const npc of state.npcs) {
    npc.household.home = 'estate-2';
    for (const key of ['intent', 'arc', 'secret', 'ntr', 'body', 'condition', 'postLead', 'raiders']) Reflect.deleteProperty(npc, key);
    Reflect.deleteProperty(npc.interaction, 'lastRefusedWeek');
    if (version < 16) Reflect.deleteProperty(npc, 'interaction');
    if (version === 14) for (const key of ['room', 'role', 'training']) Reflect.deleteProperty(npc.household, key);
  }
  Reflect.deleteProperty(state, 'bonds'); Reflect.deleteProperty(state.player, 'road');
  if (version < 16) Reflect.deleteProperty(state.player, 'actions');
  if (version === 14) { Reflect.deleteProperty(state.player, 'needs'); Reflect.deleteProperty(state.city.society!, 'mansion'); }
  Reflect.set(state.city.society!, 'rulesetId', `tile-society-${version}`); return withoutV23(withoutV21(state));
}
function expected(old: core.CharacterLifeSessionState, version: number) {
  const next = structuredClone(old), week = next.city.world.week;
  if (version === 14) {
    next.city.society!.mansion = core.createMansionState(); next.player.needs = core.createPlayerNeeds(week);
    for (const npc of next.npcs) Object.assign(npc.household, { room: null, role: null, training: null });
  }
  if (version < 16) {
    next.player.actions = core.createPlayerActionLog(week, next.player.needs.trainingSkill !== null);
    for (const npc of next.npcs) npc.interaction = core.createNpcInteraction();
  }
  Reflect.set(next.city.society!, 'rulesetId', 'tile-society-24');
  Reflect.set(next.player, 'road', { light: 0, dark: 0, trait: null });
  for (const npc of next.npcs) {
    const random = core.npcLifeRandom(next.city.world.worldMetadata.worldSeed, npc.character.id + ':secret');
    const id = random() < 15 / 100 ? ['spy', 'debtor', 'noble', 'thief'][Math.floor(random() * 4)] : null;
    Reflect.set(npc.interaction, 'lastRefusedWeek', null);
    Reflect.set(npc, 'intent', null); Reflect.set(npc, 'arc', { stage: 0, stageWeek: week, road: null });
    Reflect.set(npc, 'secret', id === null ? null : { id, sinceWeek: week, revealed: false, answer: null });
    Object.assign(npc, { ntr: structuredClone(E1_NTR), body: earlierBody(npc.life.history.counters), condition: {"parts":{"hand":{"wear":0,"worn":0,"permanent":false,"load":0,"careWeek":null},"mouth":{"wear":0,"worn":0,"permanent":false,"load":0,"careWeek":null},"breast":{"wear":0,"worn":0,"permanent":false,"load":0,"careWeek":null},"vagina":{"wear":0,"worn":0,"permanent":false,"load":0,"careWeek":null},"ass":{"wear":0,"worn":0,"permanent":false,"load":0,"careWeek":null}},"marks":[],"perfume":null,"surgeryWeek":null,"basics":{"rags":true,"bra":true,"panties":true}} });
  }
  return withV23(withV21(withV20({ city: next.city, outside: next.outside, npcs: next.npcs, bonds: [], player: next.player, profiles: next.profiles, camp: core.emptyCamp() })));
}
const encode = (state: core.CharacterLifeSessionState, version: number) => JSON.stringify({
  format: 'haven.character-life-session.save', schemaVersion: 1, cityRulesetId: `tile-society-${version}`, state,
});
it('prepares occupied v14 v15 and v16 life loads at the saved week', () => { // L001
  for (const version of [14, 15, 16]) {
    const current = live(), old = source(version), before = JSON.stringify([current, old]);
    const result = prepareCharacterLifeLoad(current, old, current.city.revision);
    expect(result.success).toBe(true); if (!result.success) throw Error(result.message);
    expect(result.next.city.society!.rulesetId).toBe('tile-society-24');
    const wanted = expected(old, version); wanted.city.revision = Math.max(current.city.revision, old.city.revision) + 1;
    expect(result).toEqual({ success: true, next: wanted });
    expect(JSON.stringify(result)).toBe(JSON.stringify({ success: true, next: wanted }));
    expect(result.next.city.world.week).toBe(6);
    expect(JSON.stringify([current, old])).toBe(before);
  }
});
it('prepares occupied v16 NPC World and plain World with exact shapes', () => { // L002
  const current = live(), old = source(16), before = JSON.stringify([current, old]);
  const input = { city: old.city, outside: old.outside, npcs: old.npcs };
  const npc = prepareNpcWorldSessionLoad(current, input, current.city.revision);
  expect(npc.success).toBe(true); if (!npc.success) throw Error(npc.message);
  expect(npc.next.city.society!.rulesetId).toBe('tile-society-24');
  const wanted = expected(old, 16); wanted.city.revision = Math.max(current.city.revision, old.city.revision) + 1;
  expect(npc).toEqual({ success: true, next: { city: wanted.city, outside: wanted.outside, npcs: wanted.npcs, bonds: [] } });
  expect(JSON.stringify(npc)).toBe(JSON.stringify({ success: true, next: { city: wanted.city, outside: wanted.outside, npcs: wanted.npcs, bonds: [] } }));
  expect(Object.keys(npc.next)).toStrictEqual(['city', 'outside', 'npcs', 'bonds']);
  const world = prepareWorldSessionLoad({ city: current.city, outside: current.outside }, { city: old.city, outside: old.outside }, current.city.revision);
  expect(world).toEqual({ success: true, next: { city: wanted.city, outside: wanted.outside } });
  expect(JSON.stringify(world)).toBe(JSON.stringify({ success: true, next: { city: wanted.city, outside: wanted.outside } }));
  expect(JSON.stringify([current, old])).toBe(before);
});
it('reads supported historical local rows and backups without rewriting them', async () => { // L003
  for (const version of [14, 15, 16]) for (const medium of ['legacy', 'rows']) {
    const old = source(version), backup = encode(old, version), store = persistence.createMemoryGameStore();
    if (medium === 'rows') await store.replaceSlot('main', persistence.sessionToRecords('main', old));
    const stored = JSON.stringify(await store.read('main')); let removals = 0;
    const result = await readLocalCharacterLife({ store, legacy: { getItem: () => medium === 'legacy' ? backup : null, removeItem: () => { removals++; } } });
    expect(result.success).toBe(true); if (!result.success) throw Error(result.message);
    expect(result.state.city.society!.rulesetId).toBe('tile-society-24');
    expect(result).toStrictEqual({ success: true, state: expected(old, version) });
    expect(JSON.stringify(await store.read('main'))).toBe(stored); expect(await store.getSystem(marker)).toBe(null);
    expect(removals).toBe(0); expect(encode(old, version)).toBe(backup);
  }
});
it('rejects damaged v17 loads and preserves the previous checkpoint', async () => { // L004
  const current = live(), loaded: core.CharacterLifeSessionState = expected(source(16), 16);
  const ids = loaded.npcs.map(npc => npc.character.id).sort();
  loaded.bonds = [{ a: ids[0], b: ids[1], closeness: 37, rivalry: 12, lovers: false, since: 6 }];
  loaded.player.road = { light: 1, dark: 0, trait: { road: 'light', tier: 1 } };
  const positive = prepareCharacterLifeLoad(current, loaded, current.city.revision);
  expect(positive.success, 'Valid v17 load prepares before negative mutations').toBe(true);
  const wanted = structuredClone(loaded); wanted.city.revision = Math.max(current.city.revision, loaded.city.revision) + 1;
  expect(positive).toEqual({ success: true, next: wanted });
  expect(JSON.stringify(positive)).toBe(JSON.stringify({ success: true, next: wanted }));
  const store = persistence.createMemoryGameStore(); await store.replaceSlot('main', persistence.sessionToRecords('main', current));
  const before = JSON.stringify([current, loaded]), stored = JSON.stringify(await store.read('main'));
  const mutations: ((s: core.CharacterLifeSessionState) => void)[] = [
    s => { Reflect.deleteProperty(s, 'bonds'); }, s => { Reflect.deleteProperty(s.player, 'road'); },
    s => { Reflect.deleteProperty(s.npcs[0], 'arc'); }, s => { s.outside.generator = 'unsupported'; },
  ];
  for (const mutate of mutations) {
    const bad = structuredClone(loaded); mutate(bad); const badBytes = JSON.stringify(bad);
    expect(prepareCharacterLifeLoad(current, bad, current.city.revision)).toStrictEqual({ success: false,
      message: 'Checkpoint must contain a valid complete Character Life session in Planning.' });
    expect(JSON.stringify(bad)).toBe(badBytes);
    expect(JSON.stringify([current, loaded])).toBe(before); expect(JSON.stringify(await store.read('main'))).toBe(stored);
  }
  expect(prepareCharacterLifeLoad(current, loaded, current.city.revision - 1)).toStrictEqual({ success: false,
    message: 'The plan changed. Refresh the action before retrying.' });
  expect(JSON.stringify([current, loaded])).toBe(before); expect(JSON.stringify(await store.read('main'))).toBe(stored);
});

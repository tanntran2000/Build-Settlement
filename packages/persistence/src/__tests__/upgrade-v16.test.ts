import { withoutV23, withV23 } from '@haven/core/testing/npcs';
import { readFileSync } from 'node:fs';
import { expect, it } from 'vitest';
import * as core from '@haven/core';
import { withV20, withoutV20, withoutV21, withV21 } from '@haven/core/testing/npcs';
import * as persistence from '../index.js';
const D1_CONDITION = {"parts":{"hand":{"wear":0,"worn":0,"permanent":false,"load":0,"careWeek":null},"mouth":{"wear":0,"worn":0,"permanent":false,"load":0,"careWeek":null},"breast":{"wear":0,"worn":0,"permanent":false,"load":0,"careWeek":null},"vagina":{"wear":0,"worn":0,"permanent":false,"load":0,"careWeek":null},"ass":{"wear":0,"worn":0,"permanent":false,"load":0,"careWeek":null}},"marks":[],"perfume":null,"surgeryWeek":null,"basics":{"rags":true,"bra":true,"panties":true}};

type Upgrade = (raw: unknown, week: number) => core.CharacterLifeSessionState | null;
type Secret = 'spy' | 'debtor' | 'noble' | 'thief';
type Bond = { a: string; b: string; closeness: number; rivalry: number; lovers: boolean; since: number };
const ZERO_ROAD = { light: 0, dark: 0, trait: null };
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
const OLD = { success: false, error: { code: 'INCOMPATIBLE_SAVE', message: 'This checkpoint is from an older version of Haven and can no longer be played. Start a New Game.' } };
function required<T>(name: string): T {
  const value: unknown = Reflect.get(persistence, name);
  expect(typeof value, `Missing persistence export ${name}`).toBe('function');
  return value as T;
}
function secret(seed: number, id: string): Secret | null {
  const random = core.npcLifeRandom(seed, id + ':secret');
  return random() < 15 / 100 ? (['spy', 'debtor', 'noble', 'thief'] as const)[Math.floor(random() * 4)] : null;
}
function stripD1(state: core.CharacterLifeSessionState) {
  const old = withoutV20(withoutV23(withoutV21(structuredClone(state))));
  Reflect.deleteProperty(old, 'bonds'); Reflect.deleteProperty(old.player, 'road');
  for (const npc of old.npcs) {
    for (const key of ['intent', 'arc', 'secret', 'ntr', 'body', 'condition', 'postLead', 'raiders']) Reflect.deleteProperty(npc, key);
    Reflect.deleteProperty(npc.interaction, 'lastRefusedWeek');
  }
  return old;
}
function source(version = 16, selected = false): core.CharacterLifeSessionState {
  const file = new URL('./fixtures/society-v16/life-5-weeks.json', import.meta.url);
  const state = JSON.parse(readFileSync(file, 'utf8')).state as core.CharacterLifeSessionState;
  expect([state.city.world.week, state.city.world.worldMetadata.worldSeed]).toStrictEqual([6, 20261028]);
  const draws: ReturnType<typeof core.generateNpc>[] = [];
  for (let week = 1; week <= 5; week++) for (const source of ['guild', 'auction-house', 'slave-market'] as const)
    for (let slot = 0; slot < 4; slot++) draws.push(core.generateNpc(20261028, week, source, slot));
  const first = selected ? draws.find(row => secret(20261028, row.npc.character.id) !== null) : draws[0];
  expect(first, 'An earlier generated NPC has the required source key').toBeDefined();
  if (!first) throw Error('No selected secret fixture key');
  const second = draws.find(row => row.npc.character.id !== first.npc.character.id && row.npc.character.name !== first.npc.character.name)!;
  state.npcs = [first.npc, second.npc]; state.profiles = [first.profile, second.profile];
  for (const npc of state.npcs) npc.household.home = 'estate-2';
  const old = stripD1(state); Reflect.set(old.city.society!, 'rulesetId', `tile-society-${version}`);
  if (version < 16) {
    Reflect.deleteProperty(old.player, 'actions');
    for (const npc of old.npcs) Reflect.deleteProperty(npc, 'interaction');
  }
  if (version === 14) {
    Reflect.deleteProperty(old.player, 'needs'); Reflect.deleteProperty(old.city.society!, 'mansion');
    for (const npc of old.npcs) for (const key of ['room', 'role', 'training']) Reflect.deleteProperty(npc.household, key);
  }
  return withoutV23(withoutV21(old));
}
const envelope = (state: core.CharacterLifeSessionState, version: number) => JSON.stringify({
  format: 'haven.character-life-session.save', schemaVersion: 1, cityRulesetId: `tile-society-${version}`, state,
});
function expected(old: core.CharacterLifeSessionState) {
  const next = structuredClone(old), week = next.city.world.week;
  Reflect.set(next.city.society!, 'rulesetId', 'tile-society-24');
  Reflect.set(next.player, 'road', structuredClone(ZERO_ROAD));
  for (const npc of next.npcs) {
    const id = secret(next.city.world.worldMetadata.worldSeed, npc.character.id);
    Reflect.set(npc.interaction, 'lastRefusedWeek', null);
    Reflect.set(npc, 'intent', null); Reflect.set(npc, 'arc', { stage: 0, stageWeek: week, road: null });
    Reflect.set(npc, 'secret', id === null ? null : { id, sinceWeek: week, revealed: false, answer: null });
    Object.assign(npc, { ntr: structuredClone(E1_NTR), body: earlierBody(npc.life.history.counters), condition: structuredClone(D1_CONDITION) });
  }
  return withV23(withV21(withV20({ city: next.city, outside: next.outside, npcs: next.npcs, bonds: [], player: next.player, profiles: next.profiles })));
}
function full(upgrade: Upgrade, old: core.CharacterLifeSessionState) {
  const next = upgrade(old, old.city.world.week); expect(next).not.toBeNull();
  if (!next) throw Error('Valid source must upgrade'); return next;
}
function text(state: unknown) {
  const encoded = persistence.serializeCharacterLifeSave(state); expect(encoded.success).toBe(true);
  if (!encoded.success) throw Error(encoded.error.message); return encoded.text;
}
it('upgrades a v16 life save with only the approved v17 paths', () => { // U001
  const upgrade = required<Upgrade>('upgradeV16Session'), old = source(), before = JSON.stringify(old);
  const next = full(upgrade, old); expect(next).toStrictEqual(expected(old));
  expect(Object.keys(next)).toStrictEqual(['city', 'outside', 'npcs', 'bonds', 'player', 'profiles', 'camp']);
  expect(Object.keys(next.player)).toStrictEqual(['character', 'profile', 'purse', 'needs', 'actions', 'road', 'prints', 'scene', 'wander']);
  for (const npc of next.npcs) expect(Object.keys(npc)).toStrictEqual(['character', 'traits', 'postTileId', 'life', 'household', 'interaction', 'intent', 'arc', 'secret', 'ntr', 'body', 'condition', 'postLead', 'raiders']);
  const restored = stripD1(next); Reflect.set(restored.city.society!, 'rulesetId', 'tile-society-16');
  expect(JSON.stringify(restored)).toBe(before); expect(JSON.stringify(old)).toBe(before);
});
it('upgrades v16 City World and NPC World without crossing formats', () => { // U002
  const cityUpgrade = required<(raw: unknown) => core.TileTrialState | null>('upgradeV16City');
  const worldUpgrade = required<(raw: unknown) => core.WorldSessionState | null>('upgradeV16WorldSession');
  const npcUpgrade = required<(raw: unknown) => core.NpcWorldSessionState | null>('upgradeV16NpcWorldSession');
  const old = source(), before = JSON.stringify(old), wanted = expected(old);
  expect(cityUpgrade(old.city)).toStrictEqual(wanted.city);
  expect(worldUpgrade({ city: old.city, outside: old.outside })).toStrictEqual({ city: wanted.city, outside: wanted.outside });
  expect(npcUpgrade({ city: old.city, outside: old.outside, npcs: old.npcs })).toStrictEqual({ city: wanted.city, outside: wanted.outside, npcs: wanted.npcs, bonds: [] });
  expect(JSON.stringify(old)).toBe(before);
});
it('carries v14 and v15 owned NPCs through the complete v17 chain', () => { // U003
  for (const version of [14, 15]) {
    const old = source(version), before = JSON.stringify(old);
    const next = (version === 14 ? persistence.upgradeV14Session : persistence.upgradeV15Session)(old, 6);
    expect(next?.city.society!.rulesetId).toBe('tile-society-24');
    expect(next).not.toBeNull(); if (!next) throw Error('Supported occupied source must upgrade');
    const intermediate = structuredClone(old);
    if (version === 14) {
      intermediate.city.society!.mansion = core.createMansionState();
      intermediate.player.needs = core.createPlayerNeeds(6);
      for (const npc of intermediate.npcs) Object.assign(npc.household, { room: null, role: null, training: null });
    }
    intermediate.player.actions = core.createPlayerActionLog(6, intermediate.player.needs.trainingSkill !== null);
    for (const npc of intermediate.npcs) { npc.interaction = core.createNpcInteraction(); Reflect.deleteProperty(npc.interaction, 'lastRefusedWeek'); }
    expect(next).toStrictEqual(expected(intermediate));
    expect(next.npcs.map(npc => npc.character.id)).toStrictEqual(old.npcs.map(npc => npc.character.id));
    expect(next.profiles.map(profile => profile.id)).toStrictEqual(old.profiles.map(profile => profile.id));
    expect(JSON.stringify(old)).toBe(before);
  }
});
it('accepts supported portable v16 and keeps v13 refused', () => { // U004
  const old = source(), before = envelope(old, 16), decoded = persistence.deserializeCharacterLifeSave(before);
  expect(decoded.success).toBe(true); if (!decoded.success) throw Error(decoded.error.message);
  expect(decoded.state.city.society!.rulesetId).toBe('tile-society-24');
  expect(decoded).toStrictEqual({ success: true, state: expected(old) });
  const world = persistence.deserializeWorldSessionSave(JSON.stringify({ format: 'haven.world-session.save', schemaVersion: 1,
    cityRulesetId: 'tile-society-16', state: { city: old.city, outside: old.outside } }));
  expect(world).toStrictEqual({ success: true, state: { city: expected(old).city, outside: old.outside } });
  expect(persistence.deserializeWorldSessionSave(JSON.stringify({ format: 'haven.world-session.save', schemaVersion: 1,
    cityRulesetId: 'tile-society-16', state: { city: old.city, outside: old.outside, npcs: old.npcs } }))).toStrictEqual({
    success: false, error: { code: 'INCOMPATIBLE_SAVE', message: 'Unsupported city economy.' },
  });
  const v13 = readFileSync(new URL('./fixtures/society-v13/life-5-weeks.json', import.meta.url), 'utf8');
  expect(persistence.deserializeCharacterLifeSave(v13)).toStrictEqual(OLD);
  expect(envelope(old, 16)).toBe(before);
});
it('round trips current bond records and preserves historical rows', async () => { // U005
  const upgrade = required<Upgrade>('upgradeV16Session'), next = full(upgrade, source());
  const ids = next.npcs.map(npc => npc.character.id).sort();
  const bonds: Bond[] = [{ a: ids[0], b: ids[1], closeness: 10, rivalry: 0, lovers: false, since: 1 }];
  Reflect.set(next, 'bonds', bonds);
  const bytes = text(next), rows = persistence.sessionToRecords('v17', next), rowBytes = JSON.stringify(rows);
  expect(rows.find(row => row.table === 'world' && row.id === 'bonds')).toStrictEqual({ slotId: 'v17', id: 'bonds', table: 'world', schemaVersion: 1, value: bonds });
  expect(persistence.deserializeCharacterLifeSave(bytes)).toStrictEqual({ success: true, state: next });
  expect(text(persistence.recordsToSession(rows))).toBe(bytes); expect(JSON.stringify(rows)).toBe(rowBytes);
  const store = persistence.createMemoryGameStore(); await store.replaceSlot('v17', rows);
  const stored = JSON.stringify(await store.read('v17'));
  for (const missing of [true, false]) {
    const bad = structuredClone(rows);
    const index = bad.findIndex(row => row.table === 'world' && row.id === 'bonds');
    if (missing) bad.splice(index, 1); else bad[index].value = [{ ...bonds[0], b: 'sold-npc' }];
    const before = JSON.stringify(bad); let error: unknown;
    try { persistence.recordsToSession(bad); } catch (caught) { error = caught; }
    expect(error).toBeInstanceOf(persistence.StoreRecordError);
    expect((error as persistence.StoreRecordError).ref).toBe('world:bonds');
    expect(JSON.stringify(bad)).toBe(before); expect(JSON.stringify(await store.read('v17'))).toBe(stored);
  }
  const dateBond = Object.assign(Object.setPrototypeOf(new Date(0), Object.prototype), bonds[0]);
  expect(core.isNpcBondList([dateBond], next.npcs)).toBe(true);
  const malformed = [
    [() => undefined],
    [Object.defineProperty({ ...bonds[0] }, 'extra', { value: 1 })],
    [{ ...bonds[0], since: next.city.world.week + 1 }],
    [dateBond],
  ];
  for (const value of malformed) {
    const bad = structuredClone(rows), index = bad.findIndex(row => row.table === 'world' && row.id === 'bonds');
    bad[index].value = value;
    const before = JSON.stringify(bad), descriptors = Object.getOwnPropertyDescriptors(value[0]); let error: unknown;
    try { persistence.recordsToSession(bad); } catch (caught) { error = caught; }
    expect.soft(error).toBeInstanceOf(persistence.StoreRecordError);
    expect.soft((error as persistence.StoreRecordError | undefined)?.ref).toBe('world:bonds');
    expect.soft((error as Error | undefined)?.message).toBe('Invalid store record: world:bonds');
    expect(bad[index].value).toBe(value);
    expect(Object.getOwnPropertyDescriptors(value[0])).toStrictEqual(descriptors);
    expect(JSON.stringify(bad)).toBe(before); expect(JSON.stringify(await store.read('v17'))).toBe(stored);
  }
  expect(Object.getPrototypeOf(dateBond)).toBe(Object.prototype);
  expect(Date.prototype.getTime.call(dateBond)).toBe(0);
  {
    const entries = [{ ...bonds[0] }];
    const unreadable = new Proxy(entries, {
      get(target, key, receiver) {
        if (key === '0') throw new Error('Cannot read bond element');
        return Reflect.get(target, key, receiver);
      },
    });
    expect(core.isNpcBondList(unreadable, next.npcs)).toBe(true);
    const bad = structuredClone(rows), index = bad.findIndex(row => row.table === 'world' && row.id === 'bonds');
    bad[index].value = unreadable;
    const snapshot = () => JSON.stringify(bad.map((row, rowIndex) => rowIndex === index ? { ...row, value: entries } : row));
    const before = snapshot(), descriptors = Object.getOwnPropertyDescriptors(entries[0]); let error: unknown;
    try { persistence.recordsToSession(bad); } catch (caught) { error = caught; }
    expect.soft(error).toBeInstanceOf(persistence.StoreRecordError);
    expect.soft((error as persistence.StoreRecordError | undefined)?.ref).toBe('world:bonds');
    expect.soft((error as Error | undefined)?.message).toBe('Invalid store record: world:bonds');
    expect(bad[index].value).toBe(unreadable);
    expect(Object.getOwnPropertyDescriptors(entries[0])).toStrictEqual(descriptors);
    expect(snapshot()).toBe(before); expect(JSON.stringify(await store.read('v17'))).toBe(stored);
  }
  for (const version of [14, 15, 16]) {
    const old = source(version), historical = persistence.sessionToRecords('old', old), before = JSON.stringify(historical);
    const decoded = persistence.deserializeCharacterLifeSave(envelope(old, version));
    expect(decoded.success).toBe(true); if (!decoded.success) throw Error(decoded.error.message);
    expect(persistence.recordsToSession(historical)).toStrictEqual(decoded.state);
    expect(JSON.stringify(historical)).toBe(before);
    const mixed = [...historical, { slotId: 'old', id: 'bonds', table: 'world' as const, schemaVersion: 1 as const, value: structuredClone(bonds) }];
    await store.replaceSlot('old', mixed);
    const mixedBefore = JSON.stringify(mixed), mixedStored = JSON.stringify(await store.read('old')); let error: unknown;
    try { persistence.recordsToSession(mixed); } catch (caught) { error = caught; }
    expect.soft(error).toBeInstanceOf(persistence.StoreRecordError);
    expect.soft((error as persistence.StoreRecordError | undefined)?.ref).toBe('world:bonds');
    expect.soft((error as Error | undefined)?.message).toBe('Invalid store record: world:bonds');
    expect(JSON.stringify(mixed)).toBe(mixedBefore);
    expect(JSON.stringify(await store.read('old'))).toBe(mixedStored);
    expect(JSON.stringify(historical)).toBe(before);
  }
});
it('rejects forged or malformed historical shapes atomically', () => { // U006
  const upgrade = required<Upgrade>('upgradeV16Session'), old = source();
  const mutations: ((state: core.CharacterLifeSessionState) => void)[] = [
    state => { Reflect.set(state, 'bonds', []); },
    state => { Reflect.set(state.player, 'road', structuredClone(ZERO_ROAD)); },
    state => { Reflect.set(state.npcs[0], 'intent', null); },
    state => { Reflect.deleteProperty(state.npcs[0], 'interaction'); },
    state => { state.city.world.week = -1; },
  ];
  for (const mutate of mutations) {
    const raw = structuredClone(old); mutate(raw); const before = JSON.stringify(raw);
    expect(upgrade(raw, 6)).toBe(null);
    expect(persistence.deserializeCharacterLifeSave(envelope(raw, 16))).toStrictEqual(OLD);
    expect(JSON.stringify(raw)).toBe(before);
  }
  for (const week of [0, -1, 6.5, 7, NaN, Infinity]) {
    const before = JSON.stringify(old); expect(upgrade(old, week)).toBe(null); expect(JSON.stringify(old)).toBe(before);
  }
  let calls = 0; const getter = structuredClone(old);
  Object.defineProperty(getter, 'npcs', { enumerable: true, get() { calls++; return old.npcs; } });
  expect(upgrade(getter, 6)).toBe(null); expect(calls).toBe(0);
});
it('dates every migrated secret from the saved week rather than the live log', () => { // U007
  const upgrade = required<Upgrade>('upgradeV16Session'), old = source(16, true);
  old.player.actions.week = 1; const before = JSON.stringify(old);
  const next = full(upgrade, old); expect(next).toStrictEqual(expected(old));
  const actual = Reflect.get(next.npcs[0], 'secret');
  const id = secret(old.city.world.worldMetadata.worldSeed, old.npcs[0].character.id);
  expect(id).not.toBe(null);
  expect(actual).toStrictEqual({ id, sinceWeek: 6, revealed: false, answer: null });
  expect([6 - (actual as { sinceWeek: number }).sinceWeek, 7 - (actual as { sinceWeek: number }).sinceWeek]).toStrictEqual([0, 1]);
  for (const age of [0, 1]) { expect(age).toBeLessThan(3); expect(age).toBeLessThan(8); }
  expect(full(upgrade, old)).toStrictEqual(next); expect(JSON.stringify(old)).toBe(before);
});

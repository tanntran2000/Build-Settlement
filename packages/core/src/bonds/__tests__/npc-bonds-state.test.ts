import { withoutV23 } from '@haven/core/testing/npcs';
import { withoutV21 } from '@haven/core/testing/npcs';
import { readFileSync } from 'node:fs';
import { expect, it } from 'vitest';
import * as core from '../../index.js';
import { NPC_TEST_KEYS, withNpcs } from '../../__tests__/helpers/npcs.js';

type Data = Record<string, unknown>;
type Check = (raw: unknown) => boolean;
type Secret = 'spy' | 'debtor' | 'noble' | 'thief';
type SecretFor = (seed: number, id: string) => Secret | null;
type Bond = { a: string; b: string; closeness: number; rivalry: number; lovers: boolean; since: number };
type BondCheck = (raw: unknown, npcs: readonly core.WorldNpc[]) => boolean;
const ZERO_ROAD = { light: 0, dark: 0, trait: null };
const NPC_KEYS = ['character', 'traits', 'postTileId', 'life', 'household', 'interaction', 'intent', 'arc', 'secret', 'ntr', 'body', 'condition', 'postLead', 'raiders'];
function required<T>(name: string): T {
  const value: unknown = Reflect.get(core, name);
  expect(typeof value, `Missing core export ${name}`).toBe('function');
  return value as T;
}
function put(raw: unknown, path: string, value: unknown, remove = false): void {
  const keys = path.split('.'); let parent = raw as Data;
  for (const key of keys.slice(0, -1)) parent = parent[key] as Data;
  if (remove) delete parent[keys.at(-1)!]; else parent[keys.at(-1)!] = value;
}
function start() {
  const result = core.createCharacterLifeSession(42, { ...structuredClone(core.DEFAULT_PLAYER_DRAFT), currentName: 'Synthetic Keeper' });
  expect(result.success).toBe(true);
  if (!result.success) throw Error(result.error.message);
  return result.value;
}
function augmented() {
  const state = withNpcs(start(), NPC_TEST_KEYS.slice(0, 2));
  for (const npc of state.npcs) {
    Reflect.set(npc.interaction, 'lastRefusedWeek', null);
    Reflect.set(npc, 'intent', { id: 'hobby', week: 1, hobby: 'music', factors: ['low Stress', 'a venue is open', 'high Arousal'] });
    Reflect.set(npc, 'arc', { stage: 0, stageWeek: 1, road: null });
    Reflect.set(npc, 'secret', { id: 'spy', sinceWeek: 1, revealed: false, answer: null });
  }
  const ids = state.npcs.map(n => n.character.id).sort();
  Reflect.set(state, 'bonds', [{ a: ids[0], b: ids[1], closeness: 10, rivalry: 0, lovers: false, since: 1 }]);
  Reflect.set(state.player, 'road', structuredClone(ZERO_ROAD));
  return state;
}
const roster = () => Array.from({ length: 7 }, (_, i) => core.generateNpc(42, i + 1, 'guild', 0).npc)
  .sort((a, b) => a.character.id < b.character.id ? -1 : 1);
const pair = (a: string, b: string, lovers = false): Bond => ({ a, b, closeness: 10, rivalry: 0, lovers, since: 1 });

it('appends empty bonds and the zero road to new games', () => { // S001
  const state = start();
  expect(Reflect.get(state, 'bonds')).toStrictEqual([]);
  expect(Reflect.get(state.player, 'road')).toStrictEqual(ZERO_ROAD);
  expect(Object.keys(state)).toStrictEqual(['city', 'outside', 'npcs', 'bonds', 'player', 'profiles', 'camp']);
  expect(Object.keys(state.player)).toStrictEqual(['character', 'profile', 'purse', 'needs', 'actions', 'road', 'prints', 'scene', 'wander']);
  const world = core.createNpcWorldSession(42); expect(world.success).toBe(true);
  if (!world.success) throw Error(world.error.message);
  expect(Object.keys(world.value)).toStrictEqual(['city', 'outside', 'npcs', 'bonds']);
});
it('preserves all v16 generator fields for fifty seeds and three sources', () => { // S002
  type Row = { seed: number; week: number; source: core.AcquisitionSource; slot: number; nameSalt: number; result: ReturnType<typeof core.generateNpc> };
  const rows = JSON.parse(readFileSync(new URL('./fixtures/generator-v16.json', import.meta.url), 'utf8')) as Row[];
  expect(rows.length).toBe(150);
  for (const [index, row] of rows.entries()) {
    expect([row.seed, row.week, row.source, row.slot, row.nameSalt]).toStrictEqual([
      Math.floor(index / 3), 7, ['guild', 'auction-house', 'slave-market'][index % 3], 0, 0,
    ]);
    const made = core.generateNpc(row.seed, row.week, row.source, row.slot, row.nameSalt);
    expect(Object.keys(made.npc)).toStrictEqual(NPC_KEYS);
    const secretFor = required<SecretFor>('secretFor'), id = secretFor(row.seed, made.npc.character.id);
    expect(Reflect.get(made.npc, 'intent')).toBe(null);
    expect(Reflect.get(made.npc, 'arc')).toStrictEqual({ stage: 0, stageWeek: 7, road: null });
    expect(Reflect.get(made.npc.interaction, 'lastRefusedWeek')).toBe(null);
    expect(Reflect.get(made.npc, 'secret')).toStrictEqual(id === null ? null : { id, sinceWeek: 7, revealed: false, answer: null });
    const legacy = structuredClone(made); withoutV23(withoutV21({ npcs: [legacy.npc] }));
    for (const key of ['intent', 'arc', 'secret', 'ntr', 'body', 'condition', 'postLead', 'raiders']) Reflect.deleteProperty(legacy.npc, key);
    Reflect.deleteProperty(legacy.npc.interaction, 'lastRefusedWeek');
    legacy.profile.appearance = row.result.profile.appearance;
    expect(JSON.stringify(legacy)).toBe(JSON.stringify(row.result));
    expect({ ...made.profile, appearance: row.result.profile.appearance }).toStrictEqual(row.result.profile);
    const again = core.generateNpc(row.seed, row.week, row.source, row.slot, row.nameSalt);
    expect(JSON.stringify(again)).toBe(JSON.stringify(made));
    expect(again.npc.character).not.toBe(made.npc.character);
  }
});
it('selects deterministic secrets on an isolated identity salt', () => { // S003
  const secretFor = required<SecretFor>('secretFor'), types: Secret[] = ['spy', 'debtor', 'noble', 'thief'];
  const ids = Array.from({ length: 2000 }, (_, i) => `npc-secret-${i}`);
  const actual = ids.map(id => secretFor(2026, id));
  expect(ids.map(id => secretFor(2026, id))).toStrictEqual(actual);
  const selected = actual.filter(id => id !== null);
  expect(selected.length).toBeGreaterThanOrEqual(260); expect(selected.length).toBeLessThanOrEqual(340);
  expect([...new Set(selected)].sort()).toStrictEqual(['debtor', 'noble', 'spy', 'thief']);
  expect(actual).toStrictEqual(ids.map(id => {
    const random = core.npcLifeRandom(2026, id + ':secret');
    return random() < 15 / 100 ? types[Math.floor(random() * 4)] : null;
  }));
});
it('validates intent ids hobbies factors and closed data', () => { // S004
  const check = required<Check>('isNpcIntent');
  const good = { id: 'hobby', week: 7, hobby: 'music', factors: ['low Stress', 'a venue is open', 'high Arousal'] };
  expect(check(good)).toBe(true);
  for (const bad of [{ ...good, id: 'unknown' }, { ...good, hobby: 'unknown' },
    { ...good, factors: good.factors.slice(0, 2) }, { ...good, factors: [...good.factors, 'sad'] },
    { ...good, factors: ['unknown', 'sad', 'high Stress'] }, { ...good, extra: 1 }]) expect(check(bad)).toBe(false);
  const missing = structuredClone(good); Reflect.deleteProperty(missing, 'week'); expect(check(missing)).toBe(false);
  let calls = 0; const getter = structuredClone(good);
  Object.defineProperty(getter, 'id', { enumerable: true, get() { calls++; return 'hobby'; } });
  expect(check(getter)).toBe(false); expect(calls).toBe(0);
});
it('validates all six arc stages and road consistency', () => { // S005
  const check = required<Check>('isNpcArc');
  for (const stage of [0, 1, 2, 3]) expect(check({ stage, stageWeek: 7, road: null })).toBe(true);
  for (const stage of [4, 5]) for (const road of ['light', 'dark']) expect(check({ stage, stageWeek: 7, road })).toBe(true);
  for (const stage of [6, -1, 0.5, NaN]) expect(check({ stage, stageWeek: 7, road: null })).toBe(false);
  expect(check({ stage: 3, stageWeek: 7, road: 'light' })).toBe(false);
  expect(check({ stage: 4, stageWeek: 7, road: null })).toBe(false);
  for (const stageWeek of [-1, 0.5, Infinity]) expect(check({ stage: 0, stageWeek, road: null })).toBe(false);
  expect(check({ stage: 0, stageWeek: 7 })).toBe(false);
  expect(check({ stage: 0, stageWeek: 7, road: null, extra: 1 })).toBe(false);
});
it('allows an answer only on a revealed known secret', () => { // S006
  const check = required<Check>('isNpcSecret');
  for (const id of ['spy', 'debtor', 'noble', 'thief']) {
    expect(check({ id, sinceWeek: 7, revealed: false, answer: null })).toBe(true);
    for (const answer of ['accept', 'punish', 'use', null]) {
      expect(check({ id, sinceWeek: 7, revealed: true, answer })).toBe(true);
      if (answer !== null) expect(check({ id, sinceWeek: 7, revealed: false, answer })).toBe(false);
    }
  }
  const good = { id: 'spy', sinceWeek: 7, revealed: false, answer: null };
  for (const bad of [{ ...good, id: 'unknown' }, { ...good, answer: 'unknown' }, { ...good, revealed: 1 },
    { ...good, sinceWeek: -1 }, { ...good, sinceWeek: 0.5 }, { ...good, extra: 1 }]) expect(check(bad)).toBe(false);
  const missing = structuredClone(good); Reflect.deleteProperty(missing, 'answer'); expect(check(missing)).toBe(false);
});
it('validates canonical owned bond pairs and integer stats', () => { // S007
  const check = required<BondCheck>('isNpcBondList'), npcs = roster(), ids = npcs.map(n => n.character.id);
  const good = pair(ids[0], ids[1]); expect(check([good], npcs)).toBe(true);
  for (const bad of [{ ...good, a: ids[1] }, { ...good, a: ids[1], b: ids[0] }, { ...good, b: 'unknown' },
    { ...good, since: 0.5 }, { ...good, extra: 1 }]) expect(check([bad], npcs)).toBe(false);
  expect(check([good, good], npcs)).toBe(false); expect(check(new Array(1), npcs)).toBe(false);
  for (const key of ['closeness', 'rivalry']) {
    for (const value of [-1, 100.5, 101]) expect(check([{ ...good, [key]: value }], npcs)).toBe(false);
    for (const value of [0, 100]) expect(check([{ ...good, [key]: value }], npcs)).toBe(true);
  }
});
it('rejects a sixth bond and a second lover for one NPC', () => { // S008
  const check = required<BondCheck>('isNpcBondList'), npcs = roster(), ids = npcs.map(n => n.character.id);
  const five = ids.slice(1, 6).map(id => pair(ids[0], id)), before = JSON.stringify(five);
  expect(check(five, npcs)).toBe(true); expect(check([...five, pair(ids[0], ids[6])], npcs)).toBe(false);
  expect(check([pair(ids[0], ids[1], true), pair(ids[2], ids[3], true)], npcs)).toBe(true);
  expect(check([pair(ids[0], ids[1], true), pair(ids[0], ids[2], true)], npcs)).toBe(false);
  expect(JSON.stringify(five)).toBe(before);
});
it('validates road counts selected road and capped tier exactly', () => { // S009
  const check = required<Check>('isLordRoad'); expect(check(ZERO_ROAD)).toBe(true);
  for (const road of ['light', 'dark']) for (const [count, tier] of [[1, 1], [2, 2], [3, 3], [4, 3]])
    expect(check({ light: road === 'light' ? count : 0, dark: road === 'dark' ? count : 0, trait: { road, tier } })).toBe(true);
  expect(check({ light: 1, dark: 2, trait: { road: 'light', tier: 1 } })).toBe(true);
  expect(check({ light: 1, dark: 2, trait: { road: 'dark', tier: 2 } })).toBe(true);
  for (const bad of [{ light: 0, dark: 0, trait: { road: 'light', tier: 1 } }, { light: 1, dark: 0, trait: null },
    { light: 0, dark: 1, trait: { road: 'light', tier: 1 } }, { light: 1, dark: 0, trait: { road: 'light', tier: 2 } },
    { light: 1, dark: 0, trait: { road: 'unknown', tier: 1 } }]) expect(check(bad)).toBe(false);
  for (const count of [-1, 0.5, Number.MAX_SAFE_INTEGER + 1]) expect(check({ light: count, dark: 0, trait: { road: 'light', tier: 1 } })).toBe(false);
});
it('checks saved week bounds in planning and live session validators', () => { // S010
  const good = augmented(), before = JSON.stringify(good);
  expect(core.isCharacterLifeSessionState(good)).toBe(true);
  expect(core.isLiveCharacterLifeSessionState(good)).toBe(true);
  expect(core.isLiveCharacterLifeSessionState({ ...good, city: { ...good.city, phase: 'report' } })).toBe(true);
  for (const path of ['npcs.0.intent.week', 'npcs.0.arc.stageWeek', 'npcs.0.secret.sinceWeek', 'npcs.0.interaction.lastRefusedWeek', 'bonds.0.since']) {
    const equal = structuredClone(good); put(equal, path, 1);
    expect(core.isCharacterLifeSessionState(equal)).toBe(true);
    const bad = structuredClone(good); put(bad, path, 2);
    expect(core.isCharacterLifeSessionState(bad)).toBe(false);
    expect(core.isLiveCharacterLifeSessionState(bad)).toBe(false);
    expect(core.isLiveCharacterLifeSessionState({ ...bad, city: { ...bad.city, phase: 'report' } })).toBe(false);
  }
  const absent = structuredClone(good); put(absent, 'npcs.0.intent', null); put(absent, 'npcs.0.secret', null);
  expect(core.isCharacterLifeSessionState(absent)).toBe(true);
  expect(JSON.stringify(good)).toBe(before);
});
it('requires every v17 field without repairing current saves', () => { // S011
  const good = augmented(), before = JSON.stringify(good);
  expect(core.isCharacterLifeSessionState(good)).toBe(true);
  for (const path of ['npcs.0.intent', 'npcs.0.arc', 'npcs.0.secret', 'npcs.0.interaction.lastRefusedWeek', 'bonds', 'player.road']) {
    const bad = structuredClone(good); put(bad, path, undefined, true);
    expect(core.isCharacterLifeSessionState(bad)).toBe(false);
  }
  const extra = structuredClone(good); Reflect.set(extra, 'extra', 1); expect(core.isCharacterLifeSessionState(extra)).toBe(false);
  const symbol = structuredClone(good); Reflect.set(symbol, Symbol('extra'), 1); expect(core.isCharacterLifeSessionState(symbol)).toBe(false);
  let calls = 0; const getter = structuredClone(good);
  Object.defineProperty(getter, 'bonds', { enumerable: true, get() { calls++; return []; } });
  expect(core.isCharacterLifeSessionState(getter)).toBe(false); expect(calls).toBe(0);
  expect(JSON.stringify(good)).toBe(before);
});

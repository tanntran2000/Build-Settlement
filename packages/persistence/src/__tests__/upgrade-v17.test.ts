import { withoutV23, withV23 } from '@haven/core/testing/npcs';
import { readFileSync } from 'node:fs';
import { expect, it } from 'vitest';
import * as core from '@haven/core';
import { NPC_TEST_KEYS, withNpcs, withoutV20, withV20, withoutV21, withV21 } from '@haven/core/testing/npcs';
import * as persistence from '../index.js';
const D1_CONDITION = {"parts":{"hand":{"wear":0,"worn":0,"permanent":false,"load":0,"careWeek":null},"mouth":{"wear":0,"worn":0,"permanent":false,"load":0,"careWeek":null},"breast":{"wear":0,"worn":0,"permanent":false,"load":0,"careWeek":null},"vagina":{"wear":0,"worn":0,"permanent":false,"load":0,"careWeek":null},"ass":{"wear":0,"worn":0,"permanent":false,"load":0,"careWeek":null}},"marks":[],"perfume":null,"surgeryWeek":null,"basics":{"rags":true,"bra":true,"panties":true}};

// A dropped old field, wrong alias precedence, malformed-input repair, or shared new record breaks this suite.
type Session = core.CharacterLifeSessionState;
type Body = Record<string, {
  acts: Record<string, Record<string, number>>;
  how: { together: number; cheating: number; shared: number };
}>;
type Upgrade = (raw: unknown, week: number) => Session | null;
const ZERO = {
  lanes: [{ id: 'strangers', live: 0, core: 0 }], regulars: [], sharing: { live: 0, core: 0 },
  pleas: 0, caught: 0, lastView: null, planned: null, choice: null, discovered: [],
  confrontations: [], letGo: false, boundaries: {}, lastTier: 'pure', strayed: false,
 lastSceneWeek: null, doorstep: null };
const INVALID = { success: false, error: { code: 'INVALID_SAVE_STATE', message: 'Checkpoint must contain a valid complete Character Life session in Planning.' } };
const OLD = { success: false, error: { code: 'INCOMPATIBLE_SAVE', message: 'This checkpoint is from an older version of Haven and can no longer be played. Start a New Game.' } };
function required<T>(name: string): T {
  const value: unknown = Reflect.get(persistence, name);
  expect(typeof value, 'Missing persistence export ' + name).toBe('function');
  return value as T;
}
function source(): Session {
  const made = core.createCharacterLifeSession(42, { ...core.DEFAULT_PLAYER_DRAFT, currentName: 'Synthetic Keeper' });
  if (!made.success) throw Error(made.error.message);
  const old = withNpcs(made.value, NPC_TEST_KEYS.slice(0, 2));
  Reflect.set(old.city.society!, 'rulesetId', 'tile-society-17'); withoutV20(withoutV23(withoutV21(old)));
  for (const npc of old.npcs) { Reflect.deleteProperty(npc, 'ntr'); Reflect.deleteProperty(npc, 'body'); Reflect.deleteProperty(npc, 'condition'); }
  old.npcs[0].life.history.counters = { 'withPlayer.hand': 3, 'sex.hand.player': 7, 'sex.hand.outsider': 5 };
  old.npcs[1].life.history.counters = {};
  const ids = old.npcs.map(n => n.character.id).sort();
  old.bonds = [{ a: ids[0], b: ids[1], closeness: 37, rivalry: 12, lovers: false, since: 1 }];
  old.player.road = { light: 1, dark: 0, trait: { road: 'light', tier: 1 } };
  return withoutV23(withoutV21(old));
}
function expected(old: Session, bodies: Body[] = [{ hand: {
  acts: { earlier: { strangers: 5, player: 3 } }, how: { together: 3, cheating: 5, shared: 0 },
} }, {}]): Session {
  const next = structuredClone(old); Reflect.set(next.city.society!, 'rulesetId', 'tile-society-24');
  next.npcs.forEach((npc, i) => Object.assign(npc, { ntr: structuredClone(ZERO), body: structuredClone(bodies[i]), condition: structuredClone(D1_CONDITION) }));
  return withV23(withV21(withV20(next)));
}
function encode(state: Session, version = 17): string {
  return JSON.stringify({ format: 'haven.character-life-session.save', schemaVersion: 1, cityRulesetId: 'tile-society-' + version, state });
}
function get(upgrade: Upgrade, old: Session): Session {
  const value = upgrade(old, old.city.world.week); expect(value).not.toBeNull();
  if (!value) throw Error('Valid v17 input must upgrade'); return value;
}
function stripE1(next: Session): Session {
  const result = withoutV20(withoutV23(withoutV21(structuredClone(next)))); Reflect.set(result.city.society!, 'rulesetId', 'tile-society-17');
  for (const npc of result.npcs) { Reflect.deleteProperty(npc, 'ntr'); Reflect.deleteProperty(npc, 'body'); Reflect.deleteProperty(npc, 'condition'); }
  return result;
}
it('U001 exports the historical version constant', () => {
  expect(Reflect.get(persistence, 'V17_RULESET')).toBe('tile-society-17');
});
it('U002 adds only ntr and body and the ruleset while preserving exact old bytes', () => {
  const upgrade = required<Upgrade>('upgradeV17Session'), old = source(), before = JSON.stringify(old), next = get(upgrade, old);
  expect(next).toStrictEqual(expected(old));
  expect(Object.keys(next.npcs[0])).toStrictEqual(['character', 'traits', 'postTileId', 'life', 'household', 'interaction', 'intent', 'arc', 'secret', 'ntr', 'body', 'condition', 'postLead', 'raiders']);
  expect(Object.keys(Reflect.get(next.npcs[0], 'ntr'))).toStrictEqual(Object.keys(ZERO));
  expect(JSON.stringify(stripE1(next))).toBe(before); expect(JSON.stringify(old)).toBe(before);
});
it('U003 upgrades City World and NPC World without crossing formats', () => {
  const city = required<(raw: unknown) => core.TileTrialState | null>('upgradeV17City');
  const world = required<(raw: unknown) => core.WorldSessionState | null>('upgradeV17WorldSession');
  const npcs = required<(raw: unknown) => core.NpcWorldSessionState | null>('upgradeV17NpcWorldSession');
  const old = source(), before = JSON.stringify(old), want = expected(old);
  expect(city(old.city)).toStrictEqual(want.city);
  expect(world({ city: old.city, outside: old.outside })).toStrictEqual({ city: want.city, outside: want.outside });
  expect(npcs({ city: old.city, outside: old.outside, npcs: old.npcs, bonds: old.bonds })).toStrictEqual({
    city: want.city, outside: want.outside, npcs: want.npcs, bonds: want.bonds,
  });
  expect(world({ city: old.city, outside: old.outside, npcs: old.npcs })).toBeNull();
  expect(npcs({ city: old.city, outside: old.outside, npcs: old.npcs })).toBeNull();
  expect(JSON.stringify(old)).toBe(before);
});
it.each([14, 15, 16])('U004 chains occupied v%s input all the way to v18', version => {
  const upgrade = required<Upgrade>('upgradeV17Session');
  expect(upgrade).toBeTypeOf('function');
  const old = source();
  Reflect.set(old.city.society!, 'rulesetId', 'tile-society-' + version); old.bonds = [];
  Reflect.deleteProperty(old, 'bonds'); Reflect.deleteProperty(old.player, 'road');
  for (const npc of old.npcs) {
    for (const key of ['intent', 'arc', 'secret']) Reflect.deleteProperty(npc, key);
    Reflect.deleteProperty(npc.interaction, 'lastRefusedWeek');
    if (version < 16) Reflect.deleteProperty(npc, 'interaction');
    if (version === 14) for (const key of ['room', 'role', 'training']) Reflect.deleteProperty(npc.household, key);
  }
  if (version < 16) Reflect.deleteProperty(old.player, 'actions');
  if (version === 14) { Reflect.deleteProperty(old.player, 'needs'); Reflect.deleteProperty(old.city.society!, 'mansion'); }
  const before = JSON.stringify(old), bytes = encode(old, version), loaded = persistence.deserializeCharacterLifeSave(bytes);
  expect(loaded.success).toBe(true); if (!loaded.success) throw Error(loaded.error.message);
  expect(loaded.state.city.society!.rulesetId).toBe('tile-society-24');
  expect(loaded.state.npcs.map(npc => Reflect.get(npc, 'ntr'))).toStrictEqual([ZERO, ZERO]);
  expect(loaded.state.npcs.map(npc => Reflect.get(npc, 'body'))).toStrictEqual([{ hand: {
    acts: { earlier: { strangers: 5, player: 3 } }, how: { together: 3, cheating: 5, shared: 0 },
  } }, {}]);
  expect(encode(old, version)).toBe(bytes); expect(JSON.stringify(old)).toBe(before);
});
it('U005 loads portable v17 and detaches stored rows without rewriting historical input', () => {
  const upgrade = required<Upgrade>('upgradeV17Session'), old = source(), bytes = encode(old), want = expected(old);
  expect(get(upgrade, old)).toStrictEqual(want);
  expect(persistence.deserializeCharacterLifeSave(bytes)).toStrictEqual({ success: true, state: want });
  const rows = persistence.sessionToRecords('v17', old), before = JSON.stringify(rows);
  expect(rows.find(r => r.table === 'world' && r.id === 'bonds')).toStrictEqual({ slotId: 'v17', table: 'world', id: 'bonds', schemaVersion: 1, value: old.bonds });
  expect(persistence.recordsToSession(rows)).toStrictEqual(want);
  expect(JSON.stringify(rows)).toBe(before); expect(encode(old)).toBe(bytes);
});
it('U006 requires and validates original v17 bonds with the exact row error', () => {
  const upgrade = required<Upgrade>('upgradeV17Session'), old = source(); get(upgrade, old);
  const rows = persistence.sessionToRecords('v17', old);
  for (const missing of [true, false]) {
    const bad = structuredClone(rows), i = bad.findIndex(r => r.table === 'world' && r.id === 'bonds');
    if (missing) bad.splice(i, 1); else bad[i].value = [{ ...old.bonds[0], b: 'missing-npc' }];
    const before = JSON.stringify(bad); let error: unknown;
    try { persistence.recordsToSession(bad); } catch (caught) { error = caught; }
    expect(error).toBeInstanceOf(persistence.StoreRecordError);
    expect((error as persistence.StoreRecordError).ref).toBe('world:bonds');
    expect((error as Error).message).toBe('Invalid store record: world:bonds');
    expect(JSON.stringify(bad)).toBe(before);
  }
});
const mappings: [string, Record<string, number>, Body][] = [
  ['empty', {}, {}],
  ['positive outsider', { 'sex.hand.outsider': 3 },
    { hand: { acts: { earlier: { strangers: 3 } }, how: { together: 0, cheating: 3, shared: 0 } } }],
  ['existing withPlayer', { 'withPlayer.mouth': 5 },
    { mouth: { acts: { earlier: { player: 5 } }, how: { together: 5, cheating: 0, shared: 0 } } }],
  ['large', { 'withPlayer.hand': 1000001 },
    { hand: { acts: { earlier: { player: 1000001 } }, how: { together: 1000001, cheating: 0, shared: 0 } } }],
  ['alias fallback', { 'sex.mouth.player': 7 },
    { mouth: { acts: { earlier: { player: 7 } }, how: { together: 7, cheating: 0, shared: 0 } } }],
  ['precedence', { 'withPlayer.ass': 4, 'sex.ass.player': 9 },
    { ass: { acts: { earlier: { player: 4 } }, how: { together: 4, cheating: 0, shared: 0 } } }],
  ['present zero', { 'withPlayer.ass': 0, 'sex.ass.player': 9 }, {}],
  ['present zero keeps outsider', { 'withPlayer.hand': 0, 'sex.hand.player': 9, 'sex.hand.outsider': 5 },
    { hand: { acts: { earlier: { strangers: 5 } }, how: { together: 0, cheating: 5, shared: 0 } } }],
  ['both partners with precedence', { 'withPlayer.breast': 2, 'sex.breast.player': 9, 'sex.breast.outsider': 8 },
    { breast: { acts: { earlier: { strangers: 8, player: 2 } }, how: { together: 2, cheating: 8, shared: 0 } } }],
  ['alias and outsider', { 'sex.mouth.player': 6, 'sex.mouth.outsider': 5 },
    { mouth: { acts: { earlier: { strangers: 5, player: 6 } }, how: { together: 6, cheating: 5, shared: 0 } } }],
  ['zero-only counters', { 'withPlayer.hand': 0, 'sex.hand.outsider': 0 }, {}],
  ['aggregate counters only', { 'partners.outsider': 12, 'player.intimacy': 4, 'brothel.customers': 6, 'act.threesome': 2, 'act.withNpc': 1 }, {}],
  ['maximum outsider', { 'sex.ass.outsider': 9007199254740991 },
    { ass: { acts: { earlier: { strangers: 9007199254740991 } }, how: { together: 0, cheating: 9007199254740991, shared: 0 } } }],
  ['maximum Player', { 'withPlayer.ass': 9007199254740991 },
    { ass: { acts: { earlier: { player: 9007199254740991 } }, how: { together: 9007199254740991, cheating: 0, shared: 0 } } }],
];
it.each(mappings)('U007 migrates %s counters and preserves them through both persistence paths', (_name, counters, body) => {
  const upgrade = required<Upgrade>('upgradeV17Session'), old = source();
  old.npcs[0].life.history.counters = { ...counters };
  const before = JSON.stringify(old), next = get(upgrade, old);
  expect(Reflect.get(next.npcs[0], 'body')).toStrictEqual(body);
  expect(next.npcs[0].life.history.counters).toStrictEqual(counters);
  const encoded = persistence.serializeCharacterLifeSave(next); expect(encoded.success).toBe(true);
  if (!encoded.success) throw Error(encoded.error.message);
  expect(persistence.deserializeCharacterLifeSave(encoded.text)).toStrictEqual({ success: true, state: next });
  expect(persistence.recordsToSession(persistence.sessionToRecords('current', next))).toStrictEqual(next);
  expect(JSON.stringify(old)).toBe(before);
});
it.each(['missing field', 'extra old field', 'wrong saved week', 'wrong supplied week', 'accessor'])('U008 refuses %s without changing the old data', kind => {
  const upgrade = required<Upgrade>('upgradeV17Session'), old = source();
  if (kind === 'missing field') Reflect.deleteProperty(old.npcs[0], 'secret');
  if (kind === 'extra old field') Reflect.set(old.npcs[0], 'ntr', structuredClone(ZERO));
  if (kind === 'wrong saved week') old.city.world.week = 2;
  let calls = 0;
  if (kind === 'accessor') Object.defineProperty(old.npcs[0], 'secret', { enumerable: true, get() { calls++; return null; } });
  const before = Object.getOwnPropertyDescriptors(old.npcs[0]);
  expect(upgrade(old, kind === 'wrong supplied week' ? 2 : 1)).toBeNull();
  expect(Object.getOwnPropertyDescriptors(old.npcs[0])).toStrictEqual(before); expect(calls).toBe(0);
});
it.each(['missing body', 'broken sum', 'missing how'])('U009 keeps v13 refused and current %s unrepairable', kind => {
  const upgrade = required<Upgrade>('upgradeV17Session'), next = get(upgrade, source());
  const old = readFileSync(new URL('./fixtures/society-v13/life-new-game.json', import.meta.url), 'utf8');
  expect(persistence.deserializeCharacterLifeSave(old)).toStrictEqual(OLD);
  if (kind === 'missing body') Reflect.deleteProperty(next.npcs[0], 'body');
  if (kind === 'broken sum') Reflect.set(next.npcs[0], 'body', {
    hand: { acts: { handjob: { player: 1 } }, how: { together: 0, cheating: 0, shared: 0 } },
  });
  if (kind === 'missing how') Reflect.set(next.npcs[0], 'body', { hand: { acts: { handjob: { player: 1 } } } });
  expect(persistence.deserializeCharacterLifeSave(encode(next, 24))).toStrictEqual(INVALID);
});
it('U010 owns new records independently even when old NPC counters share an object', () => {
  const upgrade = required<Upgrade>('upgradeV17Session'), old = source();
  old.npcs[1].life.history.counters = old.npcs[0].life.history.counters;
  const before = JSON.stringify(old), next = get(upgrade, old);
  const first = Reflect.get(next.npcs[0], 'ntr') as typeof ZERO, second = Reflect.get(next.npcs[1], 'ntr') as typeof ZERO;
  first.lanes[0].live = 10;
  const firstBody = Reflect.get(next.npcs[0], 'body') as Body;
  firstBody.hand.acts.earlier.player = 99; firstBody.hand.how.together = 99;
  expect(second).toStrictEqual(ZERO);
  expect(Reflect.get(next.npcs[1], 'body')).toStrictEqual({ hand: {
    acts: { earlier: { strangers: 5, player: 3 } }, how: { together: 3, cheating: 5, shared: 0 },
  } });
  expect(JSON.stringify(old)).toBe(before);
});
it('U011 round trips 100 full NPC records within the unchanged 1 MiB cap', () => {
  const upgrade = required<Upgrade>('upgradeV17Session');
  const made = core.createCharacterLifeSession(42, { ...core.DEFAULT_PLAYER_DRAFT, currentName: 'Synthetic Keeper' });
  if (!made.success) throw Error(made.error.message);
  const base = made.value; base.city.world.week = 40; base.player.actions.week = 40;
  base.city.society!.wallRing = 2; base.city.tiles.find(t => t.id === 'estate-2')!.building!.level = 2;
  base.city.tiles.find(t => t.id === 'house-5')!.building = { typeId: 'retainers-hall', level: 2, workers: 0, enabled: true };
  const keys = Array.from({ length: 100 }, (_, i) => ({ week: Math.floor(i / 3) + 1, source: 'guild' as const, slot: i % 3, homeTileId: i < 50 ? 'estate-2' : 'house-5' }));
  const old = withNpcs(base, keys);
  Reflect.set(old.city.society!, 'rulesetId', 'tile-society-17'); withoutV20(withoutV23(withoutV21(old)));
  for (const npc of old.npcs) { Reflect.deleteProperty(npc, 'ntr'); Reflect.deleteProperty(npc, 'body'); Reflect.deleteProperty(npc, 'condition'); }
  const next = get(upgrade, old);
  const parts: Record<string, string[]> = { hand: ['handjob'], mouth: ['kissing', 'oral', 'swallow'],
    breast: ['groped', 'breastPlay'], vagina: ['groped', 'fingering', 'sex', 'creampie'], ass: ['groped', 'anal'] };
  const fullHow: Record<string, Body[string]['how']> = {
    hand: { together: 2000002, cheating: 4000004, shared: 4000004 },
    mouth: { together: 4000004, cheating: 8000008, shared: 8000008 },
    breast: { together: 3000003, cheating: 6000006, shared: 6000006 },
    vagina: { together: 5000005, cheating: 10000010, shared: 10000010 },
    ass: { together: 3000003, cheating: 6000006, shared: 6000006 },
  };
  for (const npc of next.npcs) {
    const ntr = { ...structuredClone(ZERO), lanes: ['strangers', 'r1', 'r2', 'r3'].map(id => ({ id, live: 100, core: 100 })),
      regulars: ['r1', 'r2', 'r3'].map(id => ({ id, name: 'Aldric ' + id, socialClass: 'merchants' })),
      confrontations: Array.from({ length: 5 }, (_, i) => ({ id: 'c' + i, laneId: 'r1', kind: 'encounter', week: 40 })) };
    const body: Body = {};
    for (const [part, acts] of Object.entries(parts)) {
      body[part] = { acts: {}, how: { ...fullHow[part] } };
      for (const act of [...acts, 'earlier']) body[part].acts[act] = { player: 1000001, strangers: 1000001, r1: 1000001, r2: 1000001, r3: 1000001 };
    }
    Object.assign(npc, { ntr, body });
  }
  const encoded = persistence.serializeCharacterLifeSave(next); expect(encoded.success).toBe(true);
  if (!encoded.success) throw Error(encoded.error.message);
  expect(Buffer.byteLength(encoded.text, 'utf8') <= 1048576).toBe(true);
  console.info('P7E_E1_SAVE_SIZE_BYTES=' + Buffer.byteLength(encoded.text, 'utf8'));
  const loaded = persistence.deserializeCharacterLifeSave(encoded.text); expect(loaded).toStrictEqual({ success: true, state: next });
  expect(persistence.serializeCharacterLifeSave(persistence.recordsToSession(persistence.sessionToRecords('full', next)))).toStrictEqual(encoded);
});

it.each([14, 15, 16, 17])('C9F1 rejects a v%s checkpoint containing a v18-only Brothel without changing its source', version => {
  const old = source(), upgrade = required<Upgrade>('upgradeV' + version + 'Session');
  Reflect.set(old.city.society!, 'rulesetId', 'tile-society-' + version);
  if (version < 17) {
    Reflect.deleteProperty(old, 'bonds'); Reflect.deleteProperty(old.player, 'road');
    for (const npc of old.npcs) {
      for (const key of ['intent', 'arc', 'secret']) Reflect.deleteProperty(npc, key);
      Reflect.deleteProperty(npc.interaction, 'lastRefusedWeek');
      if (version < 16) Reflect.deleteProperty(npc, 'interaction');
      if (version === 14) for (const key of ['room', 'role', 'training']) Reflect.deleteProperty(npc.household, key);
    }
    if (version < 16) Reflect.deleteProperty(old.player, 'actions');
    if (version === 14) { Reflect.deleteProperty(old.player, 'needs'); Reflect.deleteProperty(old.city.society!, 'mansion'); }
  }
  expect(upgrade(old, old.city.world.week) === null).toBe(false);
  const slum = old.city.tiles.find(tile => tile.id === 'slum-1');
  if (!slum) throw Error('The historical fixture must contain slum-1.');
  slum.building = { typeId: 'brothel', level: 1, workers: 0, enabled: true };
  const before = JSON.stringify(old), bytes = encode(old, version);
  const migrated = upgrade(old, old.city.world.week);
  expect(JSON.stringify(old)).toBe(before);
  expect(encode(old, version)).toBe(bytes);
  expect(migrated).toBeNull();
});
it.each(['choice', 'confrontation'] as const)('C9F3 rejects letGo with a pending %s through the save validator', kind => {
  const state = get(required<Upgrade>('upgradeV17Session'), source());
  const npc = state.npcs[0], ntr = npc.ntr, week = state.city.world.week;
  Object.assign(npc.character.relationshipToPlayer, { affection: 100, attraction: 100 });
  ntr.letGo = true;
  ntr.planned = { week, kind: 'encounter', laneId: 'strangers', venue: 'slum', part: 'mouth', absent: false };
  const control = encode(state, 24);
  expect(persistence.deserializeCharacterLifeSave(control)).toStrictEqual({ success: true, state });
  if (kind === 'choice') ntr.choice = 'peek';
  else ntr.confrontations.push({ id: 'c9-card', laneId: 'strangers', kind: 'encounter', week });
  const invalid = encode(state, 24);
  const loaded = persistence.deserializeCharacterLifeSave(invalid);
  ntr.letGo = false; expect(persistence.deserializeCharacterLifeSave(encode(state, 24))).toStrictEqual({ success: true, state });
  expect(loaded).toStrictEqual(INVALID);
});

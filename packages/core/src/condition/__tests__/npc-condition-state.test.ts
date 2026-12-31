import { withoutV23, withV23 } from '@haven/core/testing/npcs';
import { withV21, withoutV21 } from '@haven/core/testing/npcs';
import { readFileSync } from 'node:fs';
import { expect, it } from 'vitest';
import * as core from '../../index.js';
import { recordsToSession, sessionToRecords } from '@haven/persistence';

const parts = ['hand', 'mouth', 'breast', 'vagina', 'ass'] as const;
const fresh = (lust = 0): core.NpcCondition => ({ parts: Object.fromEntries(parts.map(p => [p,
  { wear: 0, worn: 0, permanent: false, load: 0, careWeek: null }])) as core.NpcCondition['parts'],
  marks: [], perfume: null, surgeryWeek: null, basics: { rags: true, bra: true, panties: true },
  lustOpen: lust, pheromoneUntil: null, gear: { nipple: null, vagina: null, anus: null, mouth: null },
  doses: { lust: null, love: null, berserker: null, mindbreak: null }, loveGain: 0, berserkUntil: null, bookWeek: null , lipstick: null, prints: [], smearWeek: null });
type OldNpc = Omit<core.WorldNpc, 'condition' | 'ntr'> & { ntr: Omit<core.NpcNtr, 'strayed' | 'lastSceneWeek' | 'doorstep'> };
type Row = { seed: number; week: number; source: core.AcquisitionSource; slot: number | 'lot'; nameSalt: number;
  result: { npc: OldNpc; profile: core.CharacterProfile }; value: number;
  auction: { opening: number; rivals: core.AuctionRival[] } | null };
const snapshot = JSON.parse(readFileSync(new URL('./fixtures/generator-v18.json', import.meta.url), 'utf8')) as {
  rows: Row[]; occupiedV18: { owned: unknown };
};
function api<T>(name: string): T {
  const fn: unknown = Reflect.get(core, name); expect(fn, 'D1b missing feature: ' + name).toBeTypeOf('function'); return fn as T;
}
const make = () => api<() => core.NpcCondition>('freshCondition')();
const valid = (raw: unknown, week = 7) => api<(raw: unknown, week: number) => boolean>('isNpcCondition')(raw, week);
it('D201 allocates the exact fresh condition independently', () => {
  const a = make(), b = make(); expect(a).toStrictEqual(fresh()); expect(Object.keys(a.parts)).toStrictEqual(parts);
  for (const p of parts) { expect(a.parts[p]).not.toBe(b.parts[p]); expect(a.parts[p]).not.toBe(a.parts[parts[(parts.indexOf(p) + 1) % 5]]); }
  a.parts.hand.wear = 20; a.marks.push({ region: 'leg', kind: 'bruise', untilWeek: 7 }); a.basics.bra = false;
  expect(b).toStrictEqual(fresh()); expect(a.parts.mouth.wear).toBe(0);
});
it.each([[0, 0], [5, 20], [12, 48], [15, 60], [20, 60], [Number.MAX_SAFE_INTEGER, 60]])(
  'D202 maps body total %s to capped wear %s without counting acts twice', (total, wear) => {
    const from = api<(body: core.NpcBody) => core.NpcCondition>('conditionFromBody');
    for (const p of parts) {
      const body: core.NpcBody = total ? { [p]: { acts: { earlier: { strangers: total } }, how: { together: 0, cheating: total, shared: 0 } } } : {};
      expect(core.isNpcBody(body)).toBe(true); const before = JSON.stringify(body), expected = fresh(); expected.parts[p].wear = wear;
      expect(from(body)).toStrictEqual(expected); expect(JSON.stringify(body)).toBe(before);
    }
    const body: core.NpcBody = { hand: { acts: { earlier: { player: 4, strangers: 4, r1: 4 } }, how: { together: 4, cheating: 4, shared: 4 } } };
    expect(from(body).parts.hand.wear).toBe(48);
    const max = Number.MAX_SAFE_INTEGER;
    expect(from({ hand: { acts: { earlier: { player: max, strangers: max, r1: max } }, how: { together: max, cheating: max, shared: max } } }).parts.hand.wear).toBe(60);
  });
it.each([[0, 1], [24, 1], [25, 2], [49, 2], [50, 3], [74, 3], [75, 4], [100, 4]])('D203 wear %i has level %i', (wear, level) => {
  expect(api<(wear: number) => number>('wearLevel')(wear)).toBe(level);
});
it('D204 mean is the five-part arithmetic mean', () => {
  const value = fresh(); value.parts.hand.wear = 1;
  expect(api<(condition: core.NpcCondition) => number>('meanWear')(value)).toBe(0.2);
});
const mutate = (path: string, value: unknown) => (c: core.NpcCondition) => {
  const keys = path.split('.'); let cursor: object = c;
  for (const key of keys.slice(0, -1)) cursor = Reflect.get(cursor, key) as object;
  Reflect.set(cursor, keys.at(-1)!, value);
};
const bad: [string, (c: core.NpcCondition) => void][] = [
  ...[-1, 101, 0.5, NaN, Infinity].map(v => ['wear ' + v, mutate('parts.hand.wear', v)] as [string, (c: core.NpcCondition) => void]),
  ...[-1, 4, 0.5].map(v => ['worn ' + v, mutate('parts.hand.worn', v)] as [string, (c: core.NpcCondition) => void]),
  ...[-1, 0.5, Number.MAX_SAFE_INTEGER + 1].map(v => ['load ' + v, mutate('parts.hand.load', v)] as [string, (c: core.NpcCondition) => void]),
  ['permanent below75', c => { c.parts.hand.wear = 74; c.parts.hand.permanent = true; }],
  ['permanent boolean', mutate('parts.hand.permanent', 1)], ['care zero', mutate('parts.hand.careWeek', 0)],
  ['care future', mutate('parts.hand.careWeek', 8)], ['care fraction', mutate('parts.hand.careWeek', 1.5)],
  ['surgery zero', mutate('surgeryWeek', 0)], ['surgery future', mutate('surgeryWeek', 8)], ['surgery fraction', mutate('surgeryWeek', 1.5)],
  ['six marks', c => { c.marks = Array.from({ length: 6 }, () => ({ region: 'leg', kind: 'bruise', untilWeek: 7 })); }],
  ['vagina mark', c => { c.marks = [{ region: 'vagina', kind: 'bruise', untilWeek: 7 }]; }],
  ['unknown region', c => { Reflect.set(c, 'marks', [{ region: 'head', kind: 'bruise', untilWeek: 7 }]); }],
  ['unknown kind', c => { Reflect.set(c, 'marks', [{ region: 'leg', kind: 'scar', untilWeek: 7 }]); }],
  ['expired mark', c => { c.marks = [{ region: 'leg', kind: 'bruise', untilWeek: 6 }]; }],
  ['fraction mark', c => { c.marks = [{ region: 'leg', kind: 'bruise', untilWeek: 7.5 }]; }],
  ['unsafe mark', c => { c.marks = [{ region: 'leg', kind: 'bruise', untilWeek: Number.MAX_SAFE_INTEGER + 1 }]; }],
  ['extra mark key', c => { Reflect.set(c, 'marks', [{ region: 'leg', kind: 'bruise', untilWeek: 7, extra: true }]); }],
  ['missing mark key', c => { Reflect.set(c, 'marks', [{ region: 'leg', untilWeek: 7 }]); }],
  ['sparse marks', c => { c.marks = Array(1) as core.NpcMark[]; }], ['extra marks key', c => { Reflect.set(c.marks, 'extra', true); }],
  ['missing part', c => { Reflect.deleteProperty(c.parts, 'hand'); }], ['extra part', c => { Reflect.set(c.parts, 'leg', c.parts.hand); }],
  ['missing nested key', c => { Reflect.deleteProperty(c.parts.hand, 'wear'); }], ['extra nested key', c => { Reflect.set(c.parts.hand, 'extra', true); }],
  ['missing outer key', c => { Reflect.deleteProperty(c, 'perfume'); }], ['extra outer key', c => { Reflect.set(c, 'extra', true); }],
  ['symbol key', c => { Reflect.set(c, Symbol('extra'), true); }], ['prototype', c => { Object.setPrototypeOf(c, { extra: true }); }],
  ['inherited wear', c => { Reflect.deleteProperty(c.parts.hand, 'wear'); Object.setPrototypeOf(c.parts.hand, { wear: 0 }); }],
  ['unknown perfume', c => { Reflect.set(c, 'perfume', { kind: 'other', untilWeek: 7 }); }],
  ['expired perfume', c => { c.perfume = { kind: 'fresh', untilWeek: 6 }; }],
  ['fraction perfume', c => { c.perfume = { kind: 'rose', untilWeek: 7.5 }; }],
  ['extra perfume', c => { Reflect.set(c, 'perfume', { kind: 'rose', untilWeek: 7, extra: true }); }],
  ['missing basic', c => { Reflect.deleteProperty(c.basics, 'rags'); }], ['extra basic', c => { Reflect.set(c.basics, 'extra', true); }],
  ['nonboolean basic', mutate('basics.panties', 0)],
];
it.each(bad)('D205 rejects %s without changing descriptors', (_name, change) => {
  const value = fresh(); expect(valid(value)).toBe(true); change(value);
  const before = Object.getOwnPropertyDescriptors(value), partsBefore = Object.getOwnPropertyDescriptors(value.parts);
  expect(valid(value)).toBe(false); expect(Object.getOwnPropertyDescriptors(value)).toStrictEqual(before);
  expect(Object.getOwnPropertyDescriptors(value.parts)).toStrictEqual(partsBefore);
});
it('D205 never runs an own or inherited getter and never throws on hostile input', () => {
  let reads = 0; const getter = () => { reads++; throw Error('getter ran'); };
  for (const path of ['parts', 'perfume', 'parts.hand', 'parts.hand.wear', 'basics.bra']) {
    const value = fresh(), keys = path.split('.'); let cursor: object = value;
    for (const key of keys.slice(0, -1)) cursor = Reflect.get(cursor, key) as object;
    Object.defineProperty(cursor, keys.at(-1)!, { enumerable: true, configurable: true, get: getter });
    expect(valid(value)).toBe(false);
  }
  const value = fresh(); Reflect.deleteProperty(value.parts.hand, 'wear');
  Object.defineProperty(Object.prototype, 'wear', { configurable: true, get: getter });
  try { expect(valid(value)).toBe(false); } finally { Reflect.deleteProperty(Object.prototype, 'wear'); }
  expect(valid(new Proxy({}, { ownKeys() { throw Error('proxy'); } }))).toBe(false); expect(reads).toBe(0);
  for (const week of [0, -1, 1.5, NaN, Infinity, Number.MAX_SAFE_INTEGER + 1]) expect(valid(fresh(), week)).toBe(false);
  const good = fresh(); good.parts.hand = { wear: 75, worn: 3, permanent: true, load: Number.MAX_SAFE_INTEGER, careWeek: 7 };
  good.surgeryWeek = 1; good.perfume = { kind: 'rose', untilWeek: 7 }; good.marks = [{ region: 'leg', kind: 'scratch', untilWeek: 7 }];
  expect(valid(good)).toBe(true);
});
it('D206 preserves main fields, wages, values and rivals for all 700 acquisition keys', () => {
  expect(snapshot.rows).toHaveLength(700);
  for (const row of snapshot.rows) {
    const next = core.generateNpc(row.seed, row.week, row.source, row.slot, row.nameSalt), projected = structuredClone(next);
    expect(Object.keys(next.npc)).toStrictEqual([...Object.keys(row.result.npc), 'condition', 'postLead', 'raiders']);
    expect(Object.keys(next.npc.ntr)).toStrictEqual([...Object.keys(row.result.npc.ntr), 'strayed', 'lastSceneWeek', 'doorstep']);
    expect(Reflect.get(next.npc.ntr, 'strayed')).toBe(false);
    const expected = fresh(row.result.npc.life.lust);
    for (const part of parts) {
      const how = row.result.npc.body[part]?.how;
      expected.parts[part].wear = how ? Math.min(60, 4 * (how.together + how.cheating + how.shared)) : 0;
    }
    expect(Reflect.get(next.npc, 'condition')).toStrictEqual(expected);
    withoutV23(withoutV21({ npcs: [projected.npc] })); Reflect.deleteProperty(projected.npc, 'postLead'); Reflect.deleteProperty(projected.npc, 'condition'); Reflect.deleteProperty(projected.npc.ntr, 'strayed');
    projected.profile.appearance = row.result.profile.appearance;
    expect(JSON.stringify(projected)).toBe(JSON.stringify(row.result)); expect(core.npcValueMilli(next.npc, row.source, row.slot === 'lot')).toBe(row.value);
    if (row.auction && row.source !== 'guild') {
      expect(core.auctionOpeningMilli(row.value)).toBe(row.auction.opening);
      expect(core.auctionRivals(row.seed, row.week, row.source)).toStrictEqual(row.auction.rivals);
    }
  }
});
it('D207 reaches every catalog skin hair and build while keeping the default outfit', () => {
  const list = core.NPC_GENERATOR_CATALOG.appearance, ids = (rows: readonly { id: string }[]) => rows.map(r => r.id);
  expect(list.skinTone).toStrictEqual(ids(core.SKIN_TONES)); expect(list.eyeColor).toStrictEqual(ids(core.EYE_COLORS));
  expect(list.hair).toStrictEqual({ color: ids(core.HAIR_COLORS), length: ids(core.HAIR_LENGTHS), texture: ids(core.HAIR_TEXTURES), style: ids(core.HAIR_STYLES) });
  expect(list.face).toStrictEqual({ shape: ids(core.FACE_SHAPES), features: ids(core.FACE_FEATURES).map(id => [id]) });
  expect(list.build).toStrictEqual(ids(core.BUILDS)); expect(list.outfit).toStrictEqual(['role_default']);
  const looks = snapshot.rows.map(r => core.generateNpc(r.seed, r.week, r.source, r.slot, r.nameSalt).profile.appearance);
  expect([...new Set(looks.map(a => a.skinTone))].sort()).toStrictEqual(ids(core.SKIN_TONES).sort());
  expect([...new Set(looks.map(a => a.hair.color))].sort()).toStrictEqual(ids(core.HAIR_COLORS).sort());
  expect([...new Set(looks.map(a => a.build))].sort()).toStrictEqual(ids(core.BUILDS).sort());
  expect(looks.every(a => a.outfit === 'role_default' && a.face.features.length === 1)).toBe(true);
});
it('D208 requires condition and strayed through complete sessions and record rebuilds', () => {
  const state = structuredClone(snapshot.occupiedV18.owned) as core.CharacterLifeSessionState;
  Reflect.set(state.city.society!, 'rulesetId', 'tile-society-24');
  for (const npc of state.npcs) Object.assign(npc, { ntr: { ...npc.ntr, strayed: false }, condition: fresh() });
  Object.assign(state.city.society!.items, { drugShelf: core.drawDrugShelf(state.city.world.worldMetadata.worldSeed, state.city.world.week) });
  withV23(withV21(state)); expect(core.isCharacterLifeSessionState(state)).toBe(true);
  for (const key of ['condition', 'strayed', 'corrupt condition', 'extra condition']) {
    const bad = structuredClone(state);
    if (key === 'condition') Reflect.deleteProperty(bad.npcs[0], 'condition');
    if (key === 'strayed') Reflect.deleteProperty(bad.npcs[0].ntr, 'strayed');
    if (key === 'corrupt condition') Reflect.get(bad.npcs[0], 'condition').parts.hand.wear = 101;
    if (key === 'extra condition') Reflect.set(Reflect.get(bad.npcs[0], 'condition'), 'extra', true);
    expect(core.isCharacterLifeSessionState(bad)).toBe(false); expect(() => recordsToSession(sessionToRecords('d208', bad))).toThrow();
  }
});

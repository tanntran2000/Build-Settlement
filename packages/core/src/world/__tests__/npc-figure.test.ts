import { withoutV23, withoutV21 } from '@haven/core/testing/npcs';
import { createHash } from 'node:crypto';
import { describe, expect, it } from 'vitest';
import * as core from '../../index.js';
import { CatalogError } from '../../data/validate.js';

const sources = ['guild', 'auction-house', 'slave-market'] as const;
type Source = typeof sources[number];
const slots = (source: Source) => source === 'guild' ? [0, 1, 2, 3] as const : [0, 1, 2, 3, 'lot'] as const;
const builds: Record<string, { bmi10: [number, number]; waistCm: [number, number] }> = {
  very_slim: { bmi10: [170, 184], waistCm: [56, 60] }, slim: { bmi10: [185, 204], waistCm: [60, 65] },
  average: { bmi10: [205, 234], waistCm: [66, 72] }, sturdy: { bmi10: [235, 259], waistCm: [72, 78] },
  broad: { bmi10: [260, 289], waistCm: [78, 85] }, heavy_set: { bmi10: [290, 340], waistCm: [86, 98] },
};
const bust: Record<string, { share: number; overWaistCm: [number, number] }> = {
  small: { share: 30, overWaistCm: [14, 17] }, medium: { share: 45, overWaistCm: [19, 23] }, large: { share: 25, overWaistCm: [26, 32] } };
const hips: Record<string, { share: number; overWaistCm: [number, number] }> = {
  narrow: { share: 30, overWaistCm: [22, 24] }, medium: { share: 45, overWaistCm: [26, 30] }, wide: { share: 25, overWaistCm: [33, 40] } };
const approved = { heightCm: [155, 180], builds, bust, hips };
const sizeOf = (sizes: typeof bust, over: number) => Object.keys(sizes).find(id => over >= sizes[id].overWaistCm[0] && over <= sizes[id].overWaistCm[1]);
const rows = sources.flatMap(source => slots(source).flatMap(slot => Array.from({ length: 200 }, (_, seed) =>
  ({ source, ...core.generateNpc(seed, 7, source, slot) }))));
const figures = rows.map(({ profile: { appearance: a } }) => ({ a, m: a.measurements,
  bust: sizeOf(bust, (a.measurements?.chestCm ?? NaN) - (a.measurements?.waistCm ?? NaN)),
  hips: sizeOf(hips, (a.measurements?.hipsCm ?? NaN) - (a.measurements?.waistCm ?? NaN)) }));

describe('generated figures', () => {
  it('D1C01 holds exactly the approved numbers', () => {
    expect(Reflect.get(core.NPC_GENERATOR_CATALOG, 'figure')).toStrictEqual(approved);
    for (const key of ['heightCm', 'weightKg', 'measurements']) expect(core.NPC_GENERATOR_CATALOG.appearance).not.toHaveProperty(key);
  });
  it('D1C02 fits height, weight and waist of 2,800 NPCs to their build', () => {
    expect(rows).toHaveLength(2800);
    for (const { a, m } of figures) {
      const { bmi10, waistCm } = builds[a.build];
      expect(a.heightCm).toBeGreaterThanOrEqual(155); expect(a.heightCm).toBeLessThanOrEqual(180);
      const weights = Array.from({ length: bmi10[1] - bmi10[0] + 1 }, (_, i) => Math.round((bmi10[0] + i) * a.heightCm ** 2 / 100_000));
      expect(weights).toContain(a.weightKg);
      expect(m).toStrictEqual({ chestCm: expect.any(Number), waistCm: expect.any(Number), hipsCm: expect.any(Number), disclosure: 'unknown' });
      expect(m!.waistCm).toBeGreaterThanOrEqual(waistCm[0]); expect(m!.waistCm).toBeLessThanOrEqual(waistCm[1]);
    }
    expect(rows.every(({ npc, profile }) => core.isCharacterProfile(profile, npc.character))).toBe(true);
  });
  it('D1C03 rolls bust and hips in the approved shares, free of the build and of each other', () => {
    expect(figures.every(f => f.bust && f.hips)).toBe(true);
    for (const [key, sizes] of [['bust', bust], ['hips', hips]] as const) for (const [id, { share }] of Object.entries(sizes)) {
      const percent = 100 * figures.filter(f => f[key] === id).length / figures.length;
      expect(Math.abs(percent - share)).toBeLessThan(3);
    }
    for (const build of Object.keys(builds)) {
      const pairs = new Set(figures.filter(f => f.a.build === build).map(f => f.bust + ' ' + f.hips));
      expect([...pairs].sort()).toStrictEqual(Object.keys(bust).flatMap(b => Object.keys(hips).map(h => b + ' ' + h)).sort());
    }
  });
  it.each([
    ['guild', '900afb3fe82e63f86050ee359caadfd06f46c5d48153eb42f488f08ad42b5d72'], ['auction-house', '9c779f3e5a7179b0e333af021bbeaa7493d8650fcb9c7cf2f41760e17476b49a'], ['slave-market', '66bb954918494799656a0f7bf930174affdb9fe7389e385cbdc7b94e3b0d53da'],
  ] as const)('D1C04 changes nothing but height, weight and measurements for %s', (source, hash) => {
    const rest = rows.filter(row => row.source === source).map(({ npc, profile }) => {
      const { heightCm: _height, weightKg: _weight, measurements: _measurements, ...appearance } = profile.appearance;
      // The hash is older than the P6-C fields of the condition.
      const { parts, marks, perfume, surgeryWeek, basics } = npc.condition;
      withoutV23(withoutV21({ npcs: [npc] }));
      return { npc: { ...npc, condition: { parts, marks, perfume, surgeryWeek, basics } }, profile: { ...profile, appearance } };
    });
    expect(createHash('sha256').update(JSON.stringify(rest), 'utf8').digest('hex')).toBe(hash);
  });
  it('D1C05 repeats a figure for the same key and shares no object', () => {
    const [first, again] = [0, 1].map(() => core.generateNpc(2026, 4, 'slave-market', 'lot').profile.appearance);
    expect(again).toStrictEqual(first); expect(again.measurements).not.toBe(first.measurements);
  });
});

const missing = Symbol('missing');
const rejected: [string, unknown, string][] = [
  ['figure', missing, 'catalog.figure: expected object'],
  ['figure.extra', 1, 'figure.extra: unexpected field'],
  ['figure.heightCm', [180, 155], 'figure.heightCm: expected an ascending inclusive range'],
  ['figure.heightCm', [1, 180], 'figure.heightCm.0: expected integer in [140, 210]'],
  ['figure.builds.slim', missing, 'figure.builds.slim: expected object'],
  ['figure.builds.giant', { bmi10: [170, 184], waistCm: [56, 60] }, 'figure.builds.giant: unexpected field'],
  ['figure.builds.slim.bmi10', [204, 185], 'figure.builds.slim.bmi10: expected an ascending inclusive range'],
  ['figure.builds.slim.bmi10', [185.5, 204], 'figure.builds.slim.bmi10.0: expected integer > 0'],
  ['figure.builds.very_slim.bmi10', [100, 184], 'figure.builds.very_slim.bmi10: expected every weight in [35, 180]'],
  ['figure.builds.heavy_set.bmi10', [290, 2000], 'figure.builds.heavy_set.bmi10: expected every weight in [35, 180]'],
  ['figure.builds.slim.waistCm', [65, 60], 'figure.builds.slim.waistCm: expected an ascending inclusive range'],
  ['figure.builds.slim.waistCm', [1, 65], 'figure.builds.slim.waistCm.0: expected integer in [45, 150]'],
  ['figure.bust.small', missing, 'figure.bust.small: expected object'],
  ['figure.bust.huge', { share: 5, overWaistCm: [33, 40] }, 'figure.bust.huge: unexpected field'],
  ['figure.bust.small.share', 0, 'figure.bust.small.share: expected integer > 0'],
  ['figure.bust.small.share', 31, 'figure.bust: expected shares that total 100'],
  ['figure.bust.large.overWaistCm', [32, 26], 'figure.bust.large.overWaistCm: expected an ascending inclusive range'],
  ['figure.bust.large.overWaistCm', [26, 200], 'figure.bust: expected every total in [60, 160]'],
  ['figure.hips.wide.share', 24, 'figure.hips: expected shares that total 100'],
  ['figure.hips.wide.overWaistCm', [33, 200], 'figure.hips: expected every total in [60, 170]'],
  ['appearance.heightCm', [168, 174, 162], 'appearance.heightCm: unexpected field'],
];
describe('figure catalog', () => {
  it.each(rejected)('D1C06 refuses %s set to %j', (path, value, message) => {
    const data = structuredClone(core.NPC_GENERATOR_CATALOG), keys = path.split('.');
    let row: object = data;
    for (const key of keys.slice(0, -1)) row = Reflect.get(row, key) as object;
    if (value === missing) Reflect.deleteProperty(row, keys.at(-1)!); else Reflect.set(row, keys.at(-1)!, value);
    let error: unknown;
    try { core.validateNpcGenerator(data); } catch (caught) { error = caught; }
    expect(error).toBeInstanceOf(CatalogError);
    expect((error as Error).message).toBe('npc-generator.json#' + message);
  });
});

const objects = ['figure', 'figure.builds', ...Object.keys(builds).map(id => 'figure.builds.' + id),
  'figure.bust', ...Object.keys(bust).map(id => 'figure.bust.' + id), 'figure.hips', ...Object.keys(hips).map(id => 'figure.hips.' + id)];
const ranges = ['figure.heightCm', ...Object.keys(builds).flatMap(id => ['figure.builds.' + id + '.bmi10', 'figure.builds.' + id + '.waistCm']),
  ...Object.keys(bust).map(id => 'figure.bust.' + id + '.overWaistCm'), ...Object.keys(hips).map(id => 'figure.hips.' + id + '.overWaistCm')];
const at = (data: object, path: string) => path.split('.').reduce((row, key) => Reflect.get(row, key) as object, data);
function refusal(data: unknown): string {
  let error: unknown;
  try { core.validateNpcGenerator(data); } catch (caught) { error = caught; }
  expect(error).toBeInstanceOf(CatalogError);
  return (error as Error).message;
}
describe('figure catalog as plain data', () => {
  const fresh = () => structuredClone(core.NPC_GENERATOR_CATALOG);
  it.each(objects)('D1C07 refuses a getter, a symbol and hidden fields at %s', path => {
    const message = 'npc-generator.json#' + (path === 'figure' ? 'catalog.figure' : path) + ': expected plain data fields';
    let reads = 0;
    const changes: ((row: object, key: string, value: unknown) => void)[] = [
      (row, key, value) => Object.defineProperty(row, key, { enumerable: true, configurable: true, get() { reads++; return value; } }),
      (row, key) => Object.defineProperty(row, key, { enumerable: false }),
      row => Object.defineProperty(row, 'hidden', { value: 1 }),
      row => Reflect.set(row, Symbol('extra'), 1),
    ];
    for (const change of changes) {
      const data = fresh(), row = at(data, path), key = Object.keys(row)[0];
      change(row, key, Reflect.get(row, key));
      expect(refusal(data)).toBe(message);
    }
    expect(reads).toBe(0);
  });
  it.each(ranges)('D1C08 refuses a getter, an inherited entry and extra fields at %s', path => {
    let reads = 0;
    const changes: ((row: object, value: unknown) => void)[] = [
      (row, value) => Object.defineProperty(row, '0', { enumerable: true, configurable: true, get() { reads++; return value; } }),
      (row, value) => { Reflect.deleteProperty(row, '0'); Object.setPrototypeOf(row, Object.assign(Object.create(Array.prototype) as object, { 0: value })); },
      row => Reflect.set(row, 'extra', 1), row => Reflect.set(row, Symbol('extra'), 1),
    ];
    for (const change of changes) {
      const data = fresh(), row = at(data, path);
      change(row, Reflect.get(row, '0'));
      expect(refusal(data)).toBe('npc-generator.json#' + path + ': expected array of length 2');
    }
    expect(reads).toBe(0);
  });
  it('D1C09 refuses a figure behind a getter without running it', () => {
    const data = fresh(), { figure } = data; let reads = 0;
    Object.defineProperty(data, 'figure', { enumerable: true, configurable: true, get() { reads++; return figure; } });
    expect(refusal(data)).toBe('npc-generator.json#catalog.entries: expected plain data fields');
    expect(reads).toBe(0);
  });
  it.each([['bmi10', [1, 1]], ['waistCm', [150, 150]]])('D1C10 refuses a hidden slim build with %s %j', (key, range) => {
    const data = fresh(), all = at(data, 'figure.builds');
    Reflect.set(Reflect.get(all, 'slim') as object, key, range);
    Object.defineProperty(all, 'slim', { enumerable: false });
    expect(refusal(data)).toBe('npc-generator.json#figure.builds: expected plain data fields');
  });
});

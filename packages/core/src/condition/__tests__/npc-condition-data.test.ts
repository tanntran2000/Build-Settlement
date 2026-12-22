import { readFileSync } from 'node:fs';
import { expect, it } from 'vitest';
import * as core from '../../index.js';
import { CatalogError, validateNpcCondition } from '../../data/validate.js';
import { NPC_CONDITION, type NpcConditionCatalog } from '../catalog.js';

// Independent Decision 1 literal: catches omitted data, changed trial values and permissive schemas.
const EXPECTED = {
  marker: 'TRIAL',
  wear: { levels: [25, 50, 75], freeLoad: 2, perLoad: 3, actLoad: 2, extraLoad: 1, harassment: 10,
    rest: 2, restWorn: 1, permanentWeeks: 4, warnAt: 3, pastPerCount: 4, pastCap: 60 },
  marks: { max: 5, harassmentPercent: 25, weeks: [2, 4], kinds: ['bruise', 'scratch'],
    regions: ['hand', 'mouth', 'breast', 'ass', 'armpit', 'belly', 'leg'] },
  scent: { heavyMean: 50, alluringMind: 80, pleasantBelow: 25,
    alluring: { consent: 5, intimacyAffection: 2, harassmentPercent: 10 } },
  exposure: { rags: 2, partial: 3, naked: 4, braless: 1, cap: 4 },
  lewd: { consent: 5, alluringConsentMultiplier: 2, light: { stress: 4, obedience: -1 } },
  missing: { naked: { light: { stress: 8, obedience: -2 }, middle: { stress: 4 }, dark: { arousal: 5 } },
    braless: { light: { stress: 2 } },
    pantieless: { light: { stress: 3 }, middle: { stress: 2 }, dark: { arousal: 5 } },
    lifelong: { trust: -2, affection: -1 } },
  dateBeautyDivisor: 5,
  harassment: { basePercent: 10, perExposure: 5, corruptionDivisor: 10, capPercent: 60, stress: 3, darkStress: 1 },
  horny: { arousalMin: 80, loyalAbove: 80, requestMin: 40, neglectWeeks: 6, strayPercent: 30,
    perWeekPercent: 5, strayCapPercent: 70, reliefDivisor: 2 },
  care: { ointment: { 'ointment-1': 10, 'ointment-2': 20, 'ointment-3': 35 }, clearsPermanent: ['ointment-3'],
    perfume: { 'fresh-perfume': 'fresh', 'rose-perfume': 'rose' }, perfumeWeeks: 4,
    surgery: { priceMilli: 20000, stress: 10 } },
  sale: { levelBps: [10000, 9500, 8800, 8000], pleasantBps: 10500, heavyBps: 9500 },
  workGroups: { field: ['farm', 'processor', 'sheep-pasture', 'herb-garden'], labour: ['logging', 'mine', 'quarry'],
    craft: ['workshop', 'weaver', 'smithy'], trade: ['town-market', 'town-hall'],
    guard: ['watch-house', 'military-barracks'], care: ['hospital', 'drug-store'] },
  text: { harassment: 'Men bothered {names} at work this week.',
    warn: '{name}: one more week without rest and her {part} will not recover by itself.',
    permanent: '{name}: her {part} will not recover without strong medicine or surgery.',
    exposed: '{name} spent the week {state}.', stray: 'Went looking for a man at the {venue}' },
} satisfies NpcConditionCatalog;

function changed(path: string, value: unknown): unknown {
  const raw: unknown = structuredClone(EXPECTED), keys = path.split('.');
  let parent = raw as Record<string, unknown>;
  for (const key of keys.slice(0, -1)) parent = parent[key] as Record<string, unknown>;
  Reflect.set(parent, keys.at(-1)!, value);
  return raw;
}
function rejects(raw: unknown, path: string, rule: string): void {
  expect(validateNpcCondition(structuredClone(EXPECTED))).toStrictEqual(EXPECTED);
  let error: unknown;
  try { validateNpcCondition(raw); } catch (caught) { error = caught; }
  expect(error).toBeInstanceOf(CatalogError);
  expect((error as Error).message).toBe(`npc-condition.json#${path}: ${rule}`);
}

it('D101 catalog equals the approved Decision 1 object', () => {
  const raw: unknown = JSON.parse(readFileSync(new URL('../../data/npc-condition.json', import.meta.url), 'utf8'));
  expect(validateNpcCondition(raw)).toStrictEqual(EXPECTED);
  expect(NPC_CONDITION).toStrictEqual(EXPECTED);
  expect(core.NPC_CONDITION).toBe(NPC_CONDITION);
  expect(core.validateNpcCondition).toBe(validateNpcCondition);
  const frozen = (value: unknown): void => {
    if (value && typeof value === 'object') {
      expect(Object.isFrozen(value)).toBe(true);
      Object.values(value).forEach(frozen);
    }
  };
  frozen(NPC_CONDITION);
  expect(() => { NPC_CONDITION.wear.levels[0] = 1; }).toThrow(TypeError);
  expect(NPC_CONDITION).toStrictEqual(EXPECTED);
});
it.each([[25, 25, 75], [50, 25, 75], [25, 75, 50]])('D102 rejects unordered wear levels %j', (...levels) => {
  rejects(changed('wear.levels', levels), 'wear.levels', 'expected strictly ascending levels');
});
const percentages = ['marks.harassmentPercent', 'scent.alluring.harassmentPercent', 'harassment.basePercent',
  'harassment.perExposure', 'harassment.capPercent', 'horny.strayPercent', 'horny.perWeekPercent', 'horny.strayCapPercent'];
it.each(percentages)('D103 rejects out of range percentages at %s', path => {
  for (const bad of [-1, 101, 0.5, NaN, Infinity])
    rejects(changed(path, bad), path, 'expected integer in [0, 100]');
  for (const edge of [0, 100]) expect(() => validateNpcCondition(changed(path, edge))).not.toThrow();
});
it('D104 rejects reversed mark lifetime', () => {
  rejects(changed('marks.weeks', [4, 2]), 'marks.weeks', 'expected ascending week range');
});
it('D105 rejects genital mark region', () => {
  rejects(changed('marks.regions.0', 'vagina'), 'marks.regions.0', 'unknown mark region');
});
it.each([
  ['missing', ['processor', 'sheep-pasture', 'herb-garden']],
  ['repeated', ['farm', 'processor', 'sheep-pasture', 'herb-garden', 'farm']],
  ['unknown', ['farm', 'processor', 'sheep-pasture', 'unknown']],
] as const)('D106 requires a partition of manager buildings: %s', (_kind, field) => {
  rejects(changed('workGroups.field', [...field]), 'workGroups', 'expected every manager building exactly once');
});
it('D106 rejects a manager repeated across groups', () => {
  rejects(changed('workGroups.labour', ['logging', 'mine', 'quarry', 'farm']),
    'workGroups', 'expected every manager building exactly once');
});
it('D107 rejects increasing sale factors', () => {
  rejects(changed('sale.levelBps', [10000, 9500, 9600, 8000]), 'sale.levelBps', 'expected nonincreasing levelBps');
});
const templates = [
  ['harassment', ['{names}']], ['warn', ['{name}', '{part}']], ['permanent', ['{name}', '{part}']],
  ['exposed', ['{name}', '{state}']], ['stray', ['{venue}']],
] as const;
it.each(templates)('D108 requires every documented placeholder in %s', (key, tokens) => {
  for (const token of tokens)
    rejects(changed('text.' + key, EXPECTED.text[key].replace(token, '')), 'text.' + key, 'missing placeholder ' + token);
  rejects(changed('text.' + key, EXPECTED.text[key] + ' {unknown}'), 'text.' + key, 'unknown placeholder');
});
it.each(['{pa{name}rt}', '{name} {pa{name}rt}'])('D110 does not join text fragments into a placeholder: %s', value => {
  rejects(changed('text.warn', value), 'text.warn', 'missing placeholder {part}');
});
it('D110 rejects a broken fragment beside every required placeholder', () => {
  rejects(changed('text.warn', '{name} {part} {pa{name}rt}'), 'text.warn', 'unknown placeholder');
});
it.each(['getter', 'value'])('D111 rejects a missing field that Object.prototype would supply: %s', kind => {
  const raw = structuredClone(EXPECTED); Reflect.deleteProperty(raw.wear, 'rest');
  let reads = 0, error: unknown;
  Object.defineProperty(Object.prototype, 'rest', kind === 'getter'
    ? { configurable: true, get() { reads++; return 2; } } : { configurable: true, value: 2 });
  try { validateNpcCondition(raw); } catch (caught) { error = caught; }
  finally { Reflect.deleteProperty(Object.prototype, 'rest'); }
  expect(reads).toBe(0);
  expect(error).toBeInstanceOf(CatalogError);
  expect((error as Error).message).toBe('npc-condition.json#wear.rest: expected integer >= 0');
});
it.each([
  ['extra', 0, 'extra', 'unexpected field'],
  ['wear.extra', 0, 'wear.extra', 'unexpected field'],
  ['scent.alluring.extra', 0, 'scent.alluring.extra', 'unexpected field'],
  ['missing.naked.light.extra', 0, 'missing.naked.light.extra', 'unexpected field'],
  ['wear.levels', new Array(3), 'wear.levels', 'expected array of length 3'],
  ['marks.kinds', new Array(2), 'marks.kinds', 'expected nonempty dense array'],
  ['marks.kinds', [], 'marks.kinds', 'expected nonempty dense array'],
  ['marks.kinds', ['bruise', 'bruise'], 'marks.kinds', 'expected unique values'],
  ['marks.kinds', ['unknown'], 'marks.kinds.0', 'expected bruise | scratch'],
  ['marks.max', 0, 'marks.max', 'expected integer > 0'],
  ['wear.freeLoad', Number.MAX_SAFE_INTEGER + 1, 'wear.freeLoad', 'expected integer >= 0'],
  ['wear.pastCap', 101, 'wear.pastCap', 'expected integer in [0, 100]'],
  ['wear.warnAt', 4, 'wear.warnAt', 'expected less than permanentWeeks'],
  ['dateBeautyDivisor', 0, 'dateBeautyDivisor', 'expected integer > 0'],
  ['missing.lifelong.trust', Infinity, 'missing.lifelong.trust', 'expected integer'],
  ['care.clearsPermanent', ['unknown'], 'care.clearsPermanent.0', 'expected ointment-1 | ointment-2 | ointment-3'],
  ['care.perfume.fresh-perfume', 'unknown', 'care.perfume.fresh-perfume', 'expected fresh'],
  ['sale.levelBps.0', -1, 'sale.levelBps.0', 'expected integer >= 0'],
] as const)('D109 rejects unknown keys sparse arrays and unsafe values: %s', (path, value, errorPath, rule) => {
  const raw = changed(path, value), before = structuredClone(raw);
  rejects(raw, errorPath, rule); expect(raw).toStrictEqual(before);
});
it('D109 rejects missing keys and non-data records without invoking a getter', () => {
  const missing = structuredClone(EXPECTED); Reflect.deleteProperty(missing.wear, 'rest');
  rejects(missing, 'wear.rest', 'expected integer >= 0');
  const raw = structuredClone(EXPECTED); let reads = 0;
  Object.defineProperty(raw.wear, 'rest', { enumerable: true, get() { reads++; return 2; } });
  const before = Object.getOwnPropertyDescriptors(raw.wear);
  rejects(raw, 'wear', 'expected plain data fields');
  expect(reads).toBe(0); expect(Object.getOwnPropertyDescriptors(raw.wear)).toStrictEqual(before);
  const symbol = structuredClone(EXPECTED); Reflect.set(symbol, Symbol('extra'), 0);
  rejects(symbol, '', 'expected plain data fields');
  rejects(Object.assign(Object.create({ inherited: true }), EXPECTED), '', 'expected object');
});

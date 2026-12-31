import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { describe, expect, it } from 'vitest';
import * as core from '../../index.js';
import { CatalogError, type NpcGeneratorCatalog } from '../../data/validate.js';
import type { AcquisitionSource } from '../npc-generator.js';
import { freshCondition } from '../../condition/rules.js';

const api = core as typeof core & Pick<typeof import('../../index.js'),
  'generateNpc' | 'isNpcHousehold' | 'npcValueMilli' | 'npcSellMilli' | 'validateNpcGenerator' | 'NPC_GENERATOR_CATALOG' | 'P7B_TRIAL'>;
const sha = (value: unknown) => createHash('sha256').update(JSON.stringify(value), 'utf8').digest('hex');

function expectExactError(run: () => unknown, type: typeof CatalogError | typeof RangeError, message: string) {
  let error: unknown;
  try { run(); } catch (caught) { error = caught; }
  expect(error).toBeInstanceOf(type);
  expect((error as Error).message).toBe(message);
}

function generator() {
  expect(api.generateNpc).toBeTypeOf('function');
  return api.generateNpc;
}

const basePins = JSON.parse(readFileSync(new URL('../../condition/__tests__/fixtures/generator-v18.json', import.meta.url), 'utf8')).samplePins as { seed: number; week: number; source: string; slot: number | 'lot'; result: { profile: core.CharacterProfile } }[];
const samplePins = [
  [0, 1, 'guild', 0, 'npc_w1_guild_0', 'Adrel Brassmark', 40, 'workshop_district', 8000, '62ef6ef9bdffe9bb28e7b6b3b127837eac0fb1e1e641f9451f72e5749592bd19'],
  [42, 3, 'auction-house', 2, 'npc_w3_auction-house_2', 'Neraya Dustlark', 19, 'caravan', 15000, '7def8e1daa7a494016aefaa7ebbda1a8678407290b68cde3de727ae61c306bd9'],
  [2026, 4, 'slave-market', 'lot', 'npc_w4_slave-market_lot', 'Halla Ironbrook', 32, 'frontier', 63000, '4a2b44b7d0f7030ff41789452254b09afe7ee618d493c0ec62130f6eb2b4f5bf'],
  [2026, 1, 'auction-house', 'lot', 'npc_w1_auction-house_lot', 'Orielle Seawick', 29, 'port_town', 60000, '636e1d72e36626fe8052f33f45ff3e99209c4640431b4dd69b1f0c94852f1184'],
] as const;

const sourceBands = [
  ['guild', 0, [30, 70], [20, 45], [40, 70], [50, 70], [20, 60], [0, 3]],
  ['auction-house', 0, [5, 45], [10, 30], [45, 75], [45, 65], [10, 30], [0, 2]],
  ['slave-market', 0, [55, 95], [8, 28], [30, 65], [20, 45], [10, 30], [5, 12]],
  ['auction-house', 'lot', [5, 45], [55, 85], [70, 95], [45, 65], [10, 30], [0, 3]],
  ['slave-market', 'lot', [55, 95], [55, 85], [70, 95], [20, 45], [10, 30], [10, 20]],
] as const;
const inRange = (value: number, [minimum, maximum]: readonly [number, number]) =>
  Number.isSafeInteger(value) && value >= minimum && value <= maximum;

const partCounters = ['ass', 'breast', 'hand', 'mouth', 'vagina'].map(part => `sex.${part}.outsider`);
const historyKeys = ['act.threesome', 'act.withNpc', 'brothel.customers', 'partners.outsider', ...partCounters];

describe('seeded NPC generation', () => {
  it('generates detached byte-identical records and separates seed, week, source and slot', () => {
    const generate = generator();
    const first = generate(2026, 1, 'guild', 0);
    const again = generate(2026, 1, 'guild', 0);
    expect(JSON.stringify(again)).toBe(JSON.stringify(first));
    expect(again.npc.character).not.toBe(first.npc.character);
    expect(again.profile.appearance.hair).not.toBe(first.profile.appearance.hair);
    const variants = [generate(2027, 1, 'guild', 0), generate(2026, 2, 'guild', 0),
      generate(2026, 1, 'auction-house', 0), generate(2026, 1, 'guild', 1)];
    expect(new Set([first, ...variants].map(sha)).size).toBe(5);
  });

  it.each(samplePins)('pins seed %i week %i from %s slot %s', (seed, week, source, slot, id, name, age, origin, price, hash) => {
    const generated = generator()(seed, week, source, slot);
    expect([generated.npc.character.id, generated.npc.character.name, generated.npc.character.age, generated.npc.life.origin])
      .toStrictEqual([id, name, age, origin]);
    expect(generated.npc.interaction).toStrictEqual({ weeksNeglected: 0, consentLocked: false, forcedThisTerm: 0, orderedRest: false, lastActionWeek: {}, lastRefusedWeek: null , tsundere: core.drawTsundere(seed, id), noticed: null });
    const { raiders, postLead, interaction, intent, arc, secret, ntr, body, condition, ...npc } = generated.npc as core.WorldNpc & { intent?: unknown; arc?: unknown; secret?: unknown };
    const witness = basePins.find(row => row.seed === seed && row.week === week && row.source === source && row.slot === slot);
    expect(raiders).toBeNull(); expect(postLead).toBe(false); expect(witness).toBeDefined(); expect(condition).toBeDefined();
    expect(sha({ ...generated, npc, profile: { ...generated.profile, appearance: witness!.result.profile.appearance } })).toBe(hash);
    expect(api.npcValueMilli(generated.npc, source, slot === 'lot')).toBe(price);
  });

  it('changes only the epithet with salt and exhausts the eight candidates', () => {
    const generate = generator();
    const first = generate(112, 1, 'guild', 0);
    expect(first.npc.character.name).toBe('Veylathenne Ternwatch');
    const draws = Array.from({ length: 8 }, (_, salt) => generate(112, 1, 'guild', 0, salt));
    expect(new Set(draws.map(({ npc }) => npc.character.name)).size).toBe(8);
    for (const draw of draws) {
      expect(draw.npc.character.name.split(' ')[0]).toBe('Veylathenne');
      draw.npc.character.name = first.npc.character.name;
      expect(draw).toStrictEqual(first);
    }
    expectExactError(() => generate(112, 1, 'guild', 0, 8), RangeError, 'No more epithets are available for this NPC key.');
    for (const [week, source, slot, salt] of [
      [0, 'guild', 0, 0], [1, 'guild', -1, 0], [1, 'guild', 4, 0],
      [1, 'guild', 'lot', 0], [1, 'other' as AcquisitionSource, 0, 0], [1, 'guild', 0, -1],
    ] as const) expectExactError(() => generate(0, week, source, slot, salt), RangeError, 'Invalid NPC generator key.');
  });

  it.each([0, 4294967295])('generates deterministically at unsigned seed endpoint %i', seed => {
    const generate = generator();
    const first = generate(seed, 1, 'guild', 0);
    expect(first.npc.character.id).toBe('npc_w1_guild_0');
    expect(generate(seed, 1, 'guild', 0)).toStrictEqual(first);
  });

  it.each([NaN, 4294967296, -1, 0.5, Infinity])('refuses invalid unsigned seed %s', seed => {
    expectExactError(() => generator()(seed, 1, 'guild', 0), RangeError, 'Invalid NPC generator key.');
  });

  it('generates fourteen distinct names across one week of basic and lot keys', () => {
    const generate = generator();
    const sources = ['guild', 'auction-house', 'slave-market'] as const;
    const basic = sources.flatMap(source => [0, 1, 2, 3].map(slot => generate(2026, 1, source, slot)));
    const lots = [generate(2026, 1, 'auction-house', 'lot'), generate(2026, 1, 'slave-market', 'lot')];
    expect(new Set([...basic, ...lots].map(r => r.npc.character.name)).size).toBe(14);
  });

  it('keeps 500 draws adult and valid with titles and culture matching origin', () => {
    const generate = generator();
    const { cultures, originCulture, appearance } = api.NPC_GENERATOR_CATALOG;
    const seen = new Set<string>();
    let grannies = 0;
    for (let week = 1; week <= 500; week += 1) {
      const { npc, profile } = generate(2026, week, 'guild', 0);
      expect(npc.character.gender).toBe('female');
      expect(inRange(npc.character.age, [18, 55])).toBe(true);
      expect(core.npcAge(npc.life, week)).toBe(npc.character.age);
      expect(core.isCharacterProfile(profile, npc.character)).toBe(true);
      expect(api.isNpcHousehold(npc.household)).toBe(true);
      expect(new Set(npc.life.hobbies).size).toBe(2);
      const culture = originCulture[npc.life.origin];
      if (core.npcAgeTitle(npc.character.age) === 'Granny') grannies += 1;
      seen.add(culture);
      const [given, epithet] = npc.character.name.split(' ');
      expect(cultures[culture].given).toContain(given);
      expect(cultures[culture].epithets).toContain(epithet);
      expect(appearance.hair.color).toContain(profile.appearance.hair.color);
      expect(inRange(profile.appearance.heightCm, [155, 180])).toBe(true);
      expect(profile.appearance.measurements!.disclosure).toBe('unknown');
    }
    expect([...seen].sort()).toStrictEqual(['ashfield', 'greywater', 'northreach', 'saltmere', 'sunroad']);
    expect(grannies).toBe(46);
  });

  it.each(sourceBands)('generates the approved %s / %s source bands and status', (source, slot, mind, skill, beauty, obedience, affection, past) => {
    const generate = generator();
    for (let week = 1; week <= 40; week += 1) {
      const { npc } = generate(2026, week, source, slot);
      expect(inRange(npc.life.mind, mind)).toBe(true);
      expect(Object.values(npc.character.skills).every(value => inRange(value, skill))).toBe(true);
      expect(inRange(npc.life.beauty, beauty)).toBe(true);
      expect(inRange(npc.household.obedience, obedience)).toBe(true);
      expect(inRange(npc.character.relationshipToPlayer.affection, affection)).toBe(true);
      expect(partCounters.every(key => inRange(npc.life.history.counters[key], past))).toBe(true);
      if (source === 'guild') {
        expect([npc.household.status, npc.character.legalStatus, npc.household.contract?.weeksLeft])
          .toStrictEqual(['servant', 'contract_bound', 20]);
        expect([1000, 2000]).toContain(npc.household.contract?.wageMilli);
      } else {
        expect([npc.household.status, npc.character.legalStatus, npc.household.contract]).toStrictEqual(['slave', 'enslaved', null]);
      }
    }
  });

  it('records only the approved starting-past keys and separates source averages over 200 draws', () => {
    const generate = generator();
    const average = (source: 'auction-house' | 'slave-market') => Array.from({ length: 200 }, (_, index) => {
      const { npc } = generate(2026, index + 1, source, 0);
      const { counters, recent } = npc.life.history;
      expect(Object.keys(counters).sort()).toStrictEqual(historyKeys);
      expect(recent).toStrictEqual([]);
      expect(counters['partners.outsider']).toBe(partCounters.reduce((total, key) => total + counters[key], 0));
      return counters['partners.outsider'];
    }).reduce((total, count) => total + count, 0) / 200;
    const auction = average('auction-house'), market = average('slave-market');
    expect([auction, market]).toStrictEqual([4.87, 42.085]);
    expect(market).toBeGreaterThan(auction);
  });

  it('prices skills, Beauty and experience monotonically with whole-Gold rounding and a sale near 60 percent', () => {
    const { npc } = generator()(0, 1, 'auction-house', 0);
    npc.character.skills = { management: 0, technical: 0, medical: 0, combat: 0, negotiation: 0 };
    npc.life.beauty = 0;
    for (const key of Object.keys(npc.life.sexExp) as (keyof typeof npc.life.sexExp)[]) {
      npc.life.sexExp[key] = { level: 'novice', exp: 0 };
    }
    const value = (candidate: typeof npc) => api.npcValueMilli(candidate, 'auction-house', false);
    expect(value(npc)).toBe(12000);
    expect(api.npcValueMilli(npc, 'slave-market', false)).toBe(10000);
    expect(api.npcValueMilli(npc, 'guild', false)).toBe(6000);
    expect(api.npcValueMilli(npc, 'auction-house', true)).toBe(40000);
    expect(api.npcSellMilli(npc)).toBe(7560);
    const skills = structuredClone(npc);
    skills.character.skills.technical = 70;
    const beauty = structuredClone(npc);
    beauty.life.beauty = 80;
    const exp = structuredClone(npc);
    for (const key of Object.keys(exp.life.sexExp) as (keyof typeof exp.life.sexExp)[]) {
      exp.life.sexExp[key] = { level: 'expert', exp: 12 };
    }
    expect([value(skills), value(beauty), value(exp)]).toStrictEqual([13000, 15000, 13000]);
    skills.character.skills.technical += 1;
    expect(value(skills)).toBeGreaterThanOrEqual(13000);
    expect(api.NPC_GENERATOR_CATALOG.price.conditionFactor).toBe(1);
  });
});

function worth12000() {
  const { npc } = generator()(0, 1, 'auction-house', 0);
  npc.character.skills = { management: 0, technical: 0, medical: 0, combat: 0, negotiation: 0 }; npc.life.beauty = 0; npc.life.mind = 0;
  for (const key of Object.keys(npc.life.sexExp) as (keyof typeof npc.life.sexExp)[]) npc.life.sexExp[key] = { level: 'novice', exp: 0 };
  npc.condition = freshCondition(); return npc;
}
const parts = ['hand', 'mouth', 'breast', 'vagina', 'ass'] as const;
describe('sale value by condition', () => {
  it.each([
    [[0, 0, 0, 0, 0], 7560], [[24, 24, 24, 24, 24], 7560], [[25, 25, 25, 25, 24], 7560], [[25, 25, 25, 25, 25], 6840], [[30, 30, 30, 30, 30], 6840], [[0, 0, 0, 50, 100], 6840],
    [[49, 49, 49, 49, 49], 6840], [[50, 50, 50, 50, 50], 6019], [[60, 60, 60, 60, 60], 6019], [[74, 74, 74, 74, 74], 6019], [[75, 75, 75, 75, 75], 5472], [[80, 80, 80, 80, 80], 5472], [[100, 100, 100, 100, 100], 5472],
  ])('D4_P01 an NPC worth 12,000 with wear %j sells for %i', (wear, milli) => {
    const npc = worth12000(); parts.forEach((part, index) => { npc.condition.parts[part].wear = wear[index]; });
    expect([api.npcValueMilli(npc, 'auction-house', false), api.npcSellMilli(npc)]).toStrictEqual([12000, milli]);
  });
  it('D4_P02 scent alone moves the price: rose is neutral, fresh is Pleasant, a permanent part is Heavy, a high Mind is Alluring', () => {
    const sell = (edit: (npc: ReturnType<typeof worth12000>) => void) => { const npc = worth12000(); edit(npc); return api.npcSellMilli(npc); };
    expect(sell(npc => { npc.condition.perfume = { kind: 'rose', untilWeek: 9 }; })).toBe(7200);
    expect(sell(npc => { npc.life.mind = 80; })).toBe(7200);
    expect(sell(npc => { Object.assign(npc.condition.parts.ass, { wear: 80, permanent: true }); })).toBe(6840);
    expect(sell(npc => { parts.forEach(part => { npc.condition.parts[part].wear = 60; }); npc.condition.perfume = { kind: 'fresh', untilWeek: 9 }; })).toBe(6653);
  });
  it('D4_P03 buying prices ignore condition, and buying then selling loses Gold for 50 seeds', () => {
    const rows: number[] = [];
    for (let seed = 0; seed < 50; seed++) for (const source of ['guild', 'slave-market', 'auction-house'] as const) {
      const { npc } = generator()(seed, 1, source, 0), value = api.npcValueMilli(npc, source, false);
      rows.push(value, api.npcValueMilli(npc, source, true));
      npc.condition = freshCondition(); expect(api.npcValueMilli(npc, source, false)).toBe(value);
      npc.condition.perfume = { kind: 'fresh', untilWeek: 9 }; expect(api.npcSellMilli(npc)).toBeLessThan(value);
    }
    expect(sha(rows)).toBe('81b970c62b240babd0e7679a449508a8f6fefe75903dacdeb40fea61c23cf57c');
  });
});

function change(data: NpcGeneratorCatalog, keys: string[], value: unknown) {
  const copy = structuredClone(data) as unknown as Record<string, unknown>;
  let object = copy;
  for (const key of keys.slice(0, -1)) object = object[key] as Record<string, unknown>;
  if (value === undefined) delete object[keys.at(-1)!];
  else object[keys.at(-1)!] = value;
  return copy;
}

describe('NPC generator catalog', () => {
  it('pins the complete frozen data including all 80 globally distinct given names', () => {
    expect(api.validateNpcGenerator).toBeTypeOf('function');
    const data = api.NPC_GENERATOR_CATALOG;
    expect(api.validateNpcGenerator(structuredClone(data))).toStrictEqual(data);
    const { figure: _figure, ...old } = data, { outfit, ...looks } = data.appearance;
    const before = { ...old, appearance: { ...looks, skinTone: ['light_olive', 'deep_brown', 'fair'], eyeColor: ['grey', 'brown', 'green'],
      hair: { ...data.appearance.hair, color: ['brown', 'black', 'red'], length: ['shoulder_length', 'short', 'long'], texture: ['straight', 'wavy'], style: ['tied_back', 'loose', 'braided'] },
      face: { ...data.appearance.face, shape: ['oval', 'heart_shaped', 'round'], features: [['freckles'], ['glasses'], ['high_cheekbones']] }, build: ['slim', 'average'],
      heightCm: [168, 174, 162], weightKg: [58, 70, 55], measurements: [null, { chestCm: 88, waistCm: 67, hipsCm: 96, disclosure: 'unknown' },
        { chestCm: 92, waistCm: 72, hipsCm: 99, disclosure: 'unknown' }], outfit } };
    expect(sha(before)).toBe('24a9b1ed5f3ba1a6748880c36131af2f894b329f365b16eafaf1f7c50e727d71');
    expect(sha(data)).toBe('8965b09d664996864e0e0435248fcb2b24d711259a2dcbd6348769e6ac2c5a86');
    expect(Object.isFrozen(data.cultures.saltmere.given)).toBe(true);
    const cultures = Object.values(data.cultures);
    expect(cultures.map(c => [c.given.length, c.epithets.length])).toStrictEqual(Array.from({ length: 5 }, () => [16, 8]));
    expect(new Set(cultures.flatMap(c => [...c.given])).size).toBe(80);
    expect(new Set(cultures.flatMap(c => [...c.epithets])).size).toBe(40);
    expect([api.P7B_TRIAL.npcCap, api.P7B_TRIAL.startGoldMilli, api.P7B_TRIAL.stockSize]).toStrictEqual([100, 120000, 4]);
  });

  it('caps the generator trait range at the four available traits', () => {
    const data = api.NPC_GENERATOR_CATALOG;
    const atLimit = change(data, ['P7B_TRIAL', 'traitCount'], [4, 4]);
    expect(api.validateNpcGenerator(atLimit).P7B_TRIAL.traitCount).toStrictEqual([4, 4]);
    expectExactError(() => api.validateNpcGenerator(change(data, ['P7B_TRIAL', 'traitCount'], [5, 5])),
      CatalogError, 'npc-generator.json#P7B_TRIAL.traitCount: expected at most 4 available traits');
  });

  const invalidRows = [
    [['sources', 'guild'], undefined, 'sources.guild'],
    [['sources', 'guild'], [], 'sources.guild'],
    [['price'], undefined, 'catalog.price'],
    [['price'], false, 'catalog.price'],
    [['originCulture'], undefined, 'catalog.originCulture'],
    [['originProfile'], null, 'catalog.originProfile'],
    [['appearance'], [], 'catalog.appearance'],
    [['P7B_TRIAL'], undefined, 'catalog.P7B_TRIAL'],
    [['cultures', 'northreach'], false, 'cultures.northreach'],
  ] as const;
  it.each(invalidRows)('names the parent field for invalid generator row %j with value %j', (keys, value, field) => {
    expectExactError(() => api.validateNpcGenerator(change(api.NPC_GENERATOR_CATALOG, [...keys], value)),
      CatalogError, `npc-generator.json#${field}: expected object`);
  });

  const rejected = [
    [['originCulture', 'frontier'], undefined, 'originCulture.frontier: expected northreach | saltmere | greywater | ashfield | sunroad'],
    [['originCulture', 'frontier'], 'unknown', 'originCulture.frontier: expected northreach | saltmere | greywater | ashfield | sunroad'],
    [['cultures', 'northreach', 'given'], [], 'northreach.given: expected nonempty dense array'],
    [['cultures', 'northreach', 'epithets'], ['Alder', 'Alder'], 'northreach.epithets: expected unique entries'],
    [['appearance', 'presentation'], ['other'], 'appearance.presentation.0: expected feminine'],
    [['figure', 'builds', 'average', 'waistCm', '0'], 0, 'figure.builds.average.waistCm.0: expected integer in [45, 150]'],
    [['P7B_TRIAL', 'age', '0'], 17, 'P7B_TRIAL.age.0: expected integer in [18, 90]'],
    [['sources', 'guild', 'mind'], [70, 30], 'guild.mind: expected an ascending inclusive range'],
    [['sources', 'guild', 'mind'], [-1, 30], 'guild.mind.0: expected integer in [0, 100]'],
    [['P7B_TRIAL', 'wageMilli'], [1000.5, 2000], 'P7B_TRIAL.wageMilli.0: expected integer > 0'],
    [['P7B_TRIAL', 'wageMilli'], [1001, 2000], 'P7B_TRIAL.wageMilli: expected whole Gold amounts in milli'],
    [['sources', 'guild', 'socialClass'], ['common'], 'guild.socialClass: expected common and skilled'],
    [['price', 'skillPointBps'], -1, 'price.skillPointBps: expected integer > 0'],
    [['price', 'conditionFactor'], 2, 'price.conditionFactor: expected 1'],
    [['P7B_TRIAL', 'npcCap'], 0, 'P7B_TRIAL.npcCap: expected integer > 0'],
    [['P7B_TRIAL', 'household', 'unpaidAffectionLoss'], -1, 'P7B_TRIAL.household.unpaidAffectionLoss: expected integer in [0, 100]'],
    [['P7B_TRIAL', 'household', 'stressRefusalHits'], 0, 'P7B_TRIAL.household.stressRefusalHits: expected integer > 0'],
    [['P7B_TRIAL', 'household', 'renewalWageMultiplier'], 0.75, 'P7B_TRIAL.household.renewalWageMultiplier: expected finite number >= 1'],
    [['sources', 'guild', 'skills'], undefined, 'guild.skills: expected array of length 2'],
  ] as const;
  it.each(rejected)('rejects malformed generator data at %j', (keys, value, message) => {
    expect(api.validateNpcGenerator).toBeTypeOf('function');
    expectExactError(() => api.validateNpcGenerator(change(api.NPC_GENERATOR_CATALOG, [...keys], value)),
      CatalogError, `npc-generator.json#${message}`);
  });
});

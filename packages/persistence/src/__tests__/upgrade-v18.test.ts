import { withV23, withV23City } from '@haven/core/testing/npcs';
import { readFileSync, readdirSync } from 'node:fs';
import { expect, it } from 'vitest';
import * as core from '@haven/core';
import { v20Condition, withNpcs, withV20, withV20City, withV21 } from '@haven/core/testing/npcs';
import { executeCharacterLifeCommand } from '@haven/simulation';
import * as persistence from '../index.js';

type Session = core.CharacterLifeSessionState;
type OldNpc = Omit<core.WorldNpc, 'condition' | 'ntr'> & { ntr: Omit<core.NpcNtr, 'strayed' | 'lastSceneWeek' | 'doorstep'> };
type OldCity = Omit<core.TileTrialState, 'society'> & { society: Omit<core.SocietyState, 'rulesetId'> & { rulesetId: string } };
type Old = Omit<Session, 'city' | 'npcs'> & { city: OldCity; npcs: OldNpc[] };
const data = JSON.parse(readFileSync(new URL('../../../core/src/condition/__tests__/fixtures/generator-v18.json', import.meta.url), 'utf8')) as {
  occupiedV18: { owned: Old; midweek: Old };
};
const old = (midweek = false): Old => structuredClone(data.occupiedV18[midweek ? 'midweek' : 'owned']);
const parts = ['hand', 'mouth', 'breast', 'vagina', 'ass'] as const;
const fresh = (lust = 0): core.NpcCondition => ({ parts: Object.fromEntries(parts.map(part => [part,
  { wear: 0, worn: 0, permanent: false, load: 0, careWeek: null }])) as core.NpcCondition['parts'],
  marks: [], perfume: null, surgeryWeek: null, basics: { rags: true, bra: true, panties: true }, ...v20Condition(lust), lipstick: null, prints: [], smearWeek: null });
const v19Condition = (npc: OldNpc) => { const { parts, marks, perfume, surgeryWeek, basics } = fresh(npc.life.lust); return { parts, marks, perfume, surgeryWeek, basics }; };
const OLD = { success: false, error: { code: 'INCOMPATIBLE_SAVE', message: 'This checkpoint is from an older version of Haven and can no longer be played. Start a New Game.' } };
const INVALID = { success: false, error: { code: 'INVALID_SAVE_STATE', message: 'Checkpoint must contain a valid complete Character Life session in Planning.' } };
const encode = (state: unknown, version = 18) => JSON.stringify({ format: 'haven.character-life-session.save', schemaVersion: 1, cityRulesetId: 'tile-society-' + version, state });
function required<T>(name: string): T {
  const fn: unknown = Reflect.get(persistence, name); expect(fn, 'D1b missing feature: ' + name).toBeTypeOf('function'); return fn as T;
}
function upgrade(source: Old): Session {
  const result = required<(raw: unknown, week: number) => Session | null>('upgradeV18Session')(source, source.city.world.week);
  expect(result).not.toBeNull(); if (!result) throw Error('Valid v18 must upgrade'); return result;
}
function expected(source: Old): Session {
  const result = structuredClone(source); result.city.society.rulesetId = 'tile-society-23';
  for (const npc of result.npcs) { Object.assign(npc.ntr, { strayed: false }); Object.assign(npc, { condition: v19Condition(npc) }); }
  return withV23(withV21(withV20(result))) as unknown as Session;
}
// sessionToRecords also encodes historical data; this cast is only its existing input adapter.
const records = (source: Old) => persistence.sessionToRecords('d1b', source as unknown as Session);
it('D301 upgrades all ten frozen v18 saves with exactly the version paths and the shelf', () => {
  required('upgradeV18Session'); expect(Reflect.get(persistence, 'V18_RULESET')).toBe('tile-society-18');
  const folder = new URL('./fixtures/society-v18/', import.meta.url), names = readdirSync(folder).sort(); expect(names).toHaveLength(10);
  for (const name of names) {
    const bytes = readFileSync(new URL(name, folder), 'utf8'), input = JSON.parse(bytes), wanted = JSON.parse(bytes);
    if (name === 'new-game.json') {
      wanted.rulesetId = 'tile-society-23'; wanted.state.society.rulesetId = 'tile-society-23'; withV23City(withV20City(wanted.state));
      const state = required<(raw: unknown) => unknown>('upgradeV18City')(input.state);
      expect(JSON.stringify({ ...input, rulesetId: 'tile-society-23', state })).toBe(JSON.stringify(wanted));
    } else {
      expect(input.state.npcs).toStrictEqual([]);
      wanted.cityRulesetId = 'tile-society-23'; wanted.state.city.society.rulesetId = 'tile-society-23'; withV23City(withV20City(wanted.state.city)); withV23(withV21(wanted.state));
      const loaded = persistence.deserializeCharacterLifeSave(bytes); expect(loaded.success, name).toBe(true);
      if (!loaded.success) throw Error(loaded.error.message);
      expect(encode(loaded.state, 23)).toBe(JSON.stringify(wanted));
    }
    expect(readFileSync(new URL(name, folder), 'utf8')).toBe(bytes);
  }
});
it('D302 appends only fresh condition and false strayed to owned NPCs through every format', () => {
  const source = old(), before = JSON.stringify(source), wanted = expected(source), next = upgrade(source);
  expect(source.npcs).toHaveLength(2); expect(Object.keys(source.npcs[0].body)).toHaveLength(5);
  expect(source.npcs[0].ntr.lanes[0]).toStrictEqual({ id: 'strangers', live: 30, core: 15 });
  expect(JSON.stringify(next)).toBe(JSON.stringify(wanted)); expect(JSON.stringify(source)).toBe(before);
  expect(required<(raw: unknown, week: number) => unknown>('upgradeV18Session')(source, 8)).toBeNull();
  expect(next.profiles).toStrictEqual(source.profiles); expect(next.npcs[0].condition).not.toBe(next.npcs[1].condition);
  for (const npc of next.npcs) { expect(npc.condition).toStrictEqual(fresh(npc.life.lust)); expect(npc.ntr.strayed).toBe(false); }
  const city = required<(raw: unknown) => unknown>('upgradeV18City'), world = required<(raw: unknown) => unknown>('upgradeV18WorldSession');
  const roster = required<(raw: unknown) => unknown>('upgradeV18NpcWorldSession');
  expect(city(source.city)).toStrictEqual(wanted.city);
  expect(world({ city: source.city, outside: source.outside })).toStrictEqual({ city: wanted.city, outside: wanted.outside });
  expect(roster({ city: source.city, outside: source.outside, npcs: source.npcs, bonds: source.bonds })).toStrictEqual({ city: wanted.city, outside: wanted.outside, npcs: wanted.npcs, bonds: wanted.bonds });
  expect(world(source)).toBeNull(); expect(roster({ city: source.city, outside: source.outside, npcs: source.npcs })).toBeNull();
  const text = JSON.stringify({ format: 'haven.world-session.save', schemaVersion: 1, cityRulesetId: 'tile-society-18', state: { city: source.city, outside: source.outside } });
  expect(persistence.deserializeWorldSessionSave(text)).toStrictEqual({ success: true, state: { city: wanted.city, outside: wanted.outside } });
  for (const key of ['condition', 'strayed']) {
    const bad = old(); if (key === 'condition') Object.assign(bad.npcs[0], { condition: v19Condition(bad.npcs[0]) }); else Object.assign(bad.npcs[0].ntr, { strayed: false });
    const beforeBad = JSON.stringify(bad); expect(required<(raw: unknown, week: number) => unknown>('upgradeV18Session')(bad, 7)).toBeNull(); expect(JSON.stringify(bad)).toBe(beforeBad);
  }
});
it.each([14, 15, 16, 17])('D303 reaches v19 from all frozen and occupied v%i saves', version => {
  required('upgradeV18Session');
  const folder = new URL('./fixtures/society-v' + version + '/', import.meta.url), names = readdirSync(folder); expect(names).toHaveLength(10);
  for (const name of names) {
    const bytes = readFileSync(new URL(name, folder), 'utf8'), input = JSON.parse(bytes);
    if (name === 'new-game.json') {
      const result = required<(raw: unknown) => core.TileTrialState | null>('upgradeV' + version + 'City')(input.state);
      expect(result?.society?.rulesetId).toBe('tile-society-23');
    } else {
      const result = persistence.deserializeCharacterLifeSave(bytes); expect(result.success).toBe(true);
      if (!result.success) throw Error(result.error.message); expect(result.state.city.society!.rulesetId).toBe('tile-society-23');
    }
    expect(readFileSync(new URL(name, folder), 'utf8')).toBe(bytes);
  }
  const source = old(); source.city.society.rulesetId = 'tile-society-' + version;
  for (const npc of source.npcs) { Reflect.deleteProperty(npc, 'ntr'); Reflect.deleteProperty(npc, 'body'); }
  if (version < 17) {
    Reflect.deleteProperty(source, 'bonds'); Reflect.deleteProperty(source.player, 'road');
    for (const npc of source.npcs) { for (const key of ['intent', 'arc', 'secret']) Reflect.deleteProperty(npc, key); Reflect.deleteProperty(npc.interaction, 'lastRefusedWeek'); }
  }
  if (version < 16) { Reflect.deleteProperty(source.player, 'actions'); for (const npc of source.npcs) Reflect.deleteProperty(npc, 'interaction'); }
  if (version === 14) { Reflect.deleteProperty(source.player, 'needs'); Reflect.deleteProperty(source.city.society, 'mansion'); for (const npc of source.npcs) for (const key of ['room', 'role', 'training']) Reflect.deleteProperty(npc.household, key); }
  const text = encode(source, version), result = persistence.deserializeCharacterLifeSave(text); expect(result.success).toBe(true);
  if (!result.success) throw Error(result.error.message);
  expect(result.state.city.society!.rulesetId).toBe('tile-society-23'); expect(result.state.profiles).toStrictEqual(source.profiles);
  for (const npc of result.state.npcs) { expect(npc.condition).toStrictEqual(fresh(npc.life.lust)); expect(npc.ntr.strayed).toBe(false); }
  expect(encode(source, version)).toBe(text); expect(persistence.deserializeCharacterLifeSave(encode(source, 13))).toStrictEqual(OLD);
});
it('D304 refuses corrupt portable v18 and keeps original text, descriptors and stored rows', () => {
  upgrade(old());
  for (const value of [null, {}, Array(1), undefined]) {
    const source = old(); if (value === undefined) Reflect.deleteProperty(source, 'npcs'); else Reflect.set(source, 'npcs', value);
    const bytes = encode(source), descriptors = Object.getOwnPropertyDescriptors(source);
    expect(persistence.deserializeCharacterLifeSave(bytes)).toStrictEqual(OLD); expect(encode(source)).toBe(bytes); expect(Object.getOwnPropertyDescriptors(source)).toStrictEqual(descriptors);
  }
  for (const field of ['ntr', 'body']) {
    const source = old(); Reflect.set(source.npcs[0], field, null); const before = JSON.stringify(source), rows = records(source), rowBytes = JSON.stringify(rows);
    expect(persistence.deserializeCharacterLifeSave(encode(source))).toStrictEqual(OLD);
    expect(() => persistence.recordsToSession(rows)).toThrow('Invalid store record: characters:' + source.npcs[0].character.id);
    expect(JSON.stringify(rows)).toBe(rowBytes); expect(JSON.stringify(source)).toBe(before);
  }
  let reads = 0; const source = old(); Object.defineProperty(source.npcs[0], 'body', { enumerable: true, get() { reads++; throw Error('getter'); } });
  expect(required<(raw: unknown, week: number) => unknown>('upgradeV18Session')(source, 7)).toBeNull(); expect(reads).toBe(0);
  const current = upgrade(old()); current.npcs[0].condition.parts.hand.wear = 101;
  expect(persistence.deserializeCharacterLifeSave(encode(current, 23))).toStrictEqual(INVALID);
  const rows = records(old()), before = JSON.stringify(rows);
  expect(() => persistence.recordsToSession(rows.filter(r => !(r.table === 'world' && r.id === 'bonds')))).toThrow('Invalid store record: world:bonds');
  const brokenCity = structuredClone(rows), city = brokenCity.find(r => r.table === 'city')!; Reflect.set(city.value as object, 'tiles', null);
  expect(() => persistence.recordsToSession(brokenCity)).toThrow('Invalid store record: city:city'); expect(JSON.stringify(rows)).toBe(before);
});
it('D305 preserves midweek refusal, planned encounter and raised auction, then replays real commands', () => {
  const source = old(true), bytes = encode(source), rows = records(source), stored = JSON.stringify(rows), next = upgrade(source);
  expect(source.player.actions.pending).not.toBeNull(); expect(source.npcs[1].ntr.planned).not.toBeNull();
  expect(source.npcs[1].household.home).toBe('estate-2'); expect(source.city.society.acquisition.lots[0].raises).toStrictEqual([5000]);
  expect(source.city.society.acquisition.lots[0].status).toBe('open'); expect(source.player.purse.moneyMilli).toBeGreaterThan(0);
  expect(JSON.stringify(next)).toBe(JSON.stringify(expected(source)));
  expect(next.player.actions).toStrictEqual(source.player.actions); expect(next.npcs[1].ntr.planned).toStrictEqual(source.npcs[1].ntr.planned);
  expect(next.city.society!.acquisition).toStrictEqual(source.city.society.acquisition); expect(next.profiles).toStrictEqual(source.profiles);
  expect(persistence.deserializeCharacterLifeSave(bytes)).toStrictEqual({ success: true, state: next }); expect(persistence.recordsToSession(rows)).toStrictEqual(next);
  const replay = () => {
    let state = upgrade(source); const steps: string[] = [];
    const rivals = core.auctionRivals(state.city.world.worldMetadata.worldSeed, state.city.world.week, 'auction-house');
    const lot = state.city.society!.acquisition.lots[0], lotName = core.marketNpcName(state.city.world.worldMetadata.worldSeed, 7, 'auction-house', 'lot', lot.nameSalt).name;
    for (const command of [{ type: 'ANSWER_REFUSAL', choice: 'accept' }, { type: 'WITHDRAW_BID', source: 'auction-house' }, { type: 'END_WEEK' }]) {
      const input = JSON.stringify(state), result = executeCharacterLifeCommand(state, { ...command, expectedRevision: state.city.revision,
        ...(command.type === 'END_WEEK' ? { expectedWeek: state.city.world.week } : {}) });
      expect(result.success).toBe(true); if (!result.success) throw Error(result.error.code + ': ' + result.error.message);
      expect(JSON.stringify(state)).toBe(input); state = result.next; steps.push(JSON.stringify(result));
      if (command.type === 'ANSWER_REFUSAL') expect(state.player.actions.pending).toBeNull();
      if (command.type === 'WITHDRAW_BID') {
        expect(state.city.society!.acquisition.lots[0].priceMilli).toBe(source.city.society.acquisition.lots[0].priceMilli);
        expect(core.auctionRivals(state.city.world.worldMetadata.worldSeed, state.city.world.week, 'auction-house')).toStrictEqual(rivals);
        expect(core.marketNpcName(state.city.world.worldMetadata.worldSeed, 7, 'auction-house', 'lot', state.city.society!.acquisition.lots[0].nameSalt).name).toBe(lotName);
      }
    }
    expect(state.city.world.week).toBe(8); return steps;
  };
  expect(replay()).toStrictEqual(replay()); expect(encode(source)).toBe(bytes); expect(JSON.stringify(rows)).toBe(stored);
});
it('D306 round trips the exact U011 100-NPC workload with maximal condition and fourteen worn pieces below 1 MiB', () => {
  required('upgradeV18Session');
  const made = core.createCharacterLifeSession(42, { ...core.DEFAULT_PLAYER_DRAFT, currentName: 'Synthetic Keeper' });
  if (!made.success) throw Error(made.error.message);
  const base = made.value; base.city.world.week = 40; base.player.actions.week = 40; base.city.society!.wallRing = 2;
  base.city.tiles.find(t => t.id === 'estate-2')!.building!.level = 2;
  base.city.tiles.find(t => t.id === 'house-5')!.building = { typeId: 'retainers-hall', level: 2, workers: 0, enabled: true };
  const state = withNpcs(base, Array.from({ length: 100 }, (_, i) => ({ week: Math.floor(i / 3) + 1, source: 'guild' as const, slot: i % 3, homeTileId: i < 50 ? 'estate-2' : 'house-5' })));
  const acts = { hand: ['handjob'], mouth: ['kissing', 'oral', 'swallow'], breast: ['groped', 'breastPlay'], vagina: ['groped', 'fingering', 'sex', 'creampie'], ass: ['groped', 'anal'] };
  const totals = { hand: [2000002, 4000004, 4000004], mouth: [4000004, 8000008, 8000008], breast: [3000003, 6000006, 6000006], vagina: [5000005, 10000010, 10000010], ass: [3000003, 6000006, 6000006] };
  for (const npc of state.npcs) {
    npc.ntr = { ...core.emptyNtr(), lanes: ['strangers', 'r1', 'r2', 'r3'].map(id => ({ id, live: 100, core: 100 })) as core.NpcNtr['lanes'],
      regulars: ['r1', 'r2', 'r3'].map(id => ({ id, name: 'Aldric ' + id, socialClass: 'merchants' })) as core.NpcNtr['regulars'],
      confrontations: Array.from({ length: 5 }, (_, i) => ({ id: 'c' + i, laneId: 'r1', kind: 'encounter', week: 40 })), strayed: false };
    npc.body = {};
    for (const part of parts) {
      const [together, cheating, shared] = totals[part];
      npc.body[part] = { acts: Object.fromEntries([...acts[part], 'earlier'].map(act => [act, { player: 1000001, strangers: 1000001, r1: 1000001, r2: 1000001, r3: 1000001 }])), how: { together, cheating, shared } };
    }
    npc.condition = fresh();
    for (const part of parts) npc.condition.parts[part] = { wear: 100, worn: 3, permanent: true, load: Number.MAX_SAFE_INTEGER, careWeek: 40 };
    npc.condition.marks = Array.from({ length: 5 }, () => ({ region: 'armpit', kind: 'scratch', untilWeek: 44 }));
    npc.condition.perfume = { kind: 'fresh', untilWeek: 43 }; npc.condition.surgeryWeek = 40;
    Object.assign(npc.condition, { lustOpen: 100, pheromoneUntil: 42, berserkUntil: 42, bookWeek: 40, loveGain: 10, doses: { lust: 40, love: 40, berserker: 40, mindbreak: 40 } });
    const { items } = state.city.society!;
    items.equipped[npc.character.id] = Object.fromEntries(['common-weapon-npc', 'common-earrings-npc', 'common-necklace-npc', 'common-ring-npc', 'common-hand-npc', 'common-top-npc',
      'common-bottom-npc', 'common-shoes-npc', 'nipple-barbell', 'bullet-vibrator', 'gem-buttplug', 'mouth-gag', 'satin-panties', 'satin-bra'].map(defId => [core.ITEM_CATALOG[defId].slot!, { id: items.nextItemId++, defId }]));
    const gear = (slot: core.GearSlot) => ({ itemId: items.equipped[npc.character.id][slot]!.id, weeks: 1000 });
    npc.condition.gear = { nipple: gear('nipple'), vagina: gear('vagina'), anus: gear('anus'), mouth: gear('mouth') };
  }
  const encoded = persistence.serializeCharacterLifeSave(state); expect(encoded.success).toBe(true); if (!encoded.success) throw Error(encoded.error.message);
  const bytes = Buffer.byteLength(encoded.text); expect(bytes).toBeLessThanOrEqual(1048576); console.info('P7DESC_D306_SAVE_SIZE_BYTES=' + bytes);
  expect(persistence.deserializeCharacterLifeSave(encoded.text)).toStrictEqual({ success: true, state });
  expect(persistence.serializeCharacterLifeSave(persistence.recordsToSession(persistence.sessionToRecords('full', state)))).toStrictEqual(encoded);
  expect(new Set(state.npcs.map(npc => npc.condition)).size).toBe(100);
});

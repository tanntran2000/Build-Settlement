import { withoutV23, withV23 } from '@haven/core/testing/npcs';
import { readFileSync, readdirSync } from 'node:fs';
import { expect, it } from 'vitest';
import * as core from '@haven/core';
import { v20Condition, withV20, withoutV21, withV21 } from '@haven/core/testing/npcs';
import { executeCharacterLifeCommand } from '@haven/simulation';
import * as persistence from '../index.js';

// Catches an upgrade that changes more than the new fields, repairs a broken save, or loses what is open in the week.
type Session = core.CharacterLifeSessionState;
type Old = Omit<Session, 'city'> & { city: Omit<Session['city'], 'society'> & { society: Omit<core.SocietyState, 'rulesetId'> & { rulesetId: string } } };
const OLD = { success: false, error: { code: 'INCOMPATIBLE_SAVE', message: 'This checkpoint is from an older version of Haven and can no longer be played. Start a New Game.' } };
const NEW_KEYS = ['lustOpen', 'pheromoneUntil', 'gear', 'doses', 'loveGain', 'berserkUntil', 'bookWeek', 'lipstick', 'prints', 'smearWeek'];
const encode = (state: unknown, version: number) => JSON.stringify({ format: 'haven.character-life-session.save', schemaVersion: 1, cityRulesetId: 'tile-society-' + version, state });
function required<T>(name: string): T {
  const fn: unknown = Reflect.get(persistence, name); expect(fn, 'P6-C missing feature: ' + name).toBeTypeOf('function'); return fn as T;
}
const upgradeSession = (raw: unknown, week = 7) => required<(raw: unknown, week: number) => Session | null>('upgradeV19Session')(raw, week);
// An open refusal, a planned encounter, a raised lot, two NPCs with a used body, and a brew in the Hospital.
function source(): Old {
  const state = (JSON.parse(readFileSync(new URL('../../../core/src/condition/__tests__/fixtures/generator-v18.json', import.meta.url), 'utf8')) as { occupiedV18: { midweek: Old } }).occupiedV18.midweek;
  state.city.society.rulesetId = 'tile-society-19';
  const part = { wear: 0, worn: 0, permanent: false, load: 0, careWeek: null };
  for (const [index, npc] of state.npcs.entries()) {
    npc.ntr.strayed = false;
    Object.assign(npc, { condition: { parts: { hand: { ...part, wear: 30 + index }, mouth: { ...part }, breast: { ...part }, vagina: { ...part }, ass: { ...part } },
      marks: [], perfume: { kind: 'rose', untilWeek: 8 }, surgeryWeek: null, basics: { rags: true, bra: false, panties: true } } });
  }
  state.city.tiles.find(tile => tile.id === 'service-1')!.building = { typeId: 'hospital', level: 1, workers: 0, enabled: true };
  Object.assign(state.city.society.items, { nextItemId: 2, workshops: { 'service-1': { orders: [{ recipeId: 'brew-heal-potion-1', items: [], materials: { 'green-leaf': 2 }, feeMilli: core.RECIPES['brew-heal-potion-1'].feeMilli }], ready: [] } } });
  state.city.society.items.inventory = [{ id: 1, defId: 'common-top' }];
  return withoutV23(withoutV21(state));
}
const expected = (old: Old) => { const next = structuredClone(old); next.city.society.rulesetId = 'tile-society-24'; return withV23(withV21(withV20(next))) as unknown as Session; };
const rowsOf = (state: Old) => persistence.sessionToRecords('c1', state as unknown as Session);
it('C1_P01 upgrades all ten frozen v19 saves to the frozen v20 saves, adding only the shelf', () => {
  const root = new URL('./fixtures/', import.meta.url), names = readdirSync(new URL('society-v19/', root)).sort();
  expect(Reflect.get(persistence, 'V19_RULESET')).toBe('tile-society-19'); expect(names).toHaveLength(10); expect(readdirSync(new URL('society-v24/', root)).sort()).toStrictEqual(names);
  for (const name of names) {
    const before = readFileSync(new URL('society-v19/' + name, root), 'utf8'), after = readFileSync(new URL('society-v24/' + name, root), 'utf8');
    const old = JSON.parse(before), next = JSON.parse(after), life = name !== 'new-game.json', city = life ? next.state.city : next.state, { items } = city.society;
    if (life) { const loaded = persistence.deserializeCharacterLifeSave(before); if (!loaded.success) throw Error(name + loaded.error.message); expect(encode(loaded.state, 24)).toBe(after); }
    else expect(JSON.stringify(required<(raw: unknown) => unknown>('upgradeV19City')(old.state))).toBe(JSON.stringify(next.state));
    expect(items.drugShelf).toStrictEqual(core.drawDrugShelf(city.world.worldMetadata.worldSeed, city.world.week));
    withoutV23(next.state);
    if (life) withoutV21(next.state);
    delete items.drugShelf; city.society.rulesetId = next[life ? 'cityRulesetId' : 'rulesetId'] = 'tile-society-19';
    expect(JSON.stringify(next)).toBe(before);
  }
});
it('C1_P02 adds exactly the new fields for owned NPCs through every format and leaves the source alone', () => {
  const old = source(), before = JSON.stringify(old), wanted = expected(old), next = upgradeSession(old)!;
  expect(JSON.stringify(next)).toBe(JSON.stringify(wanted)); expect(Object.keys(next.city.society!.items).slice(-2)).toStrictEqual(['drugShelf', 'workshops']);
  for (const [index, npc] of next.npcs.entries()) {
    expect(npc.condition).toStrictEqual({ ...old.npcs[index].condition, ...v20Condition(npc.life.lust), lipstick: null, prints: [], smearWeek: null });
    expect(Object.keys(npc.condition).slice(-10)).toStrictEqual(NEW_KEYS); expect(npc.condition.lustOpen).toBeGreaterThan(0);
  }
  expect(next.npcs[0].condition.gear).not.toBe(next.npcs[1].condition.gear);
  const { city, outside, npcs, bonds } = old, world = required<(raw: unknown) => unknown>('upgradeV19WorldSession'), roster = required<(raw: unknown) => unknown>('upgradeV19NpcWorldSession');
  expect(required<(raw: unknown) => unknown>('upgradeV19City')(city)).toStrictEqual(wanted.city);
  expect(world({ city, outside })).toStrictEqual({ city: wanted.city, outside }); expect(world(old)).toBeNull();
  expect(roster({ city, outside, npcs, bonds })).toStrictEqual({ city: wanted.city, outside, npcs: wanted.npcs, bonds }); expect(roster({ city, outside, npcs })).toBeNull();
  expect(persistence.deserializeWorldSessionSave(JSON.stringify({ format: 'haven.world-session.save', schemaVersion: 1, cityRulesetId: 'tile-society-19', state: { city, outside } })))
    .toStrictEqual({ success: true, state: { city: wanted.city, outside } });
  expect(persistence.deserializeCharacterLifeSave(encode(old, 19))).toStrictEqual({ success: true, state: wanted });
  const rows = rowsOf(old), stored = JSON.stringify(rows);
  expect(persistence.recordsToSession(rows)).toStrictEqual(wanted); expect(JSON.stringify(rows)).toBe(stored); expect(JSON.stringify(old)).toBe(before);
  expect(persistence.recordsToSession(persistence.sessionToRecords('c1', next))).toStrictEqual(next);
});
it.each<[string, (state: Old) => void]>([
  ['a shelf from nowhere', s => { Object.assign(s.city.society.items, { drugShelf: [] }); }],
  ['one new condition field', s => { Object.assign(s.npcs[0].condition, { lustOpen: 0 }); }],
  ['no condition', s => { Reflect.deleteProperty(s.npcs[0], 'condition'); }],
  ['wear above 100', s => { s.npcs[0].condition.parts.hand.wear = 101; }],
  ['text for Lust', s => { Reflect.set(s.npcs[0].life, 'lust', '20'); }],
  ['no items', s => { Reflect.deleteProperty(s.city.society, 'items'); }],
  ['a negative week', s => { s.city.world.week = -7; }],
])('C1_P03 refuses a v19 save with %s and repairs nothing', (_name, damage) => {
  expect(upgradeSession(source())).not.toBeNull();
  const old = source(); damage(old); const before = JSON.stringify(old);
  expect(upgradeSession(old)).toBeNull(); expect(persistence.deserializeCharacterLifeSave(encode(old, 19))).toStrictEqual(OLD); expect(JSON.stringify(old)).toBe(before);
});
it('C1_P04 refuses a v19 save for another week or with a getter, without running it', () => {
  const old = source(); expect(upgradeSession(old, 8)).toBeNull(); expect(upgradeSession(old, 0)).toBeNull();
  let reads = 0; Object.defineProperty(old.npcs[0], 'condition', { enumerable: true, get() { reads++; throw Error('getter'); } });
  expect(upgradeSession(old)).toBeNull(); expect(reads).toBe(0);
});
it('C1_P05 keeps the refusal, the plan, the lot and the brew, and plays the week on', () => {
  const old = source(), play = () => {
    let state = upgradeSession(old)!;
    expect(state.player.actions).toStrictEqual(old.player.actions); expect(state.npcs[1].ntr.planned).toStrictEqual(old.npcs[1].ntr.planned);
    expect(state.city.society!.acquisition).toStrictEqual(old.city.society.acquisition); expect(state.city.society!.items.workshops).toStrictEqual(old.city.society.items.workshops);
    for (const command of [{ type: 'ANSWER_REFUSAL', choice: 'accept' }, { type: 'WITHDRAW_BID', source: 'auction-house' }, { type: 'END_WEEK', expectedWeek: 7 }]) {
      const result = executeCharacterLifeCommand(state, { ...command, expectedRevision: state.city.revision });
      if (!result.success) throw Error(command.type + ': ' + result.error.message); state = result.next;
    }
    return state;
  };
  const played = play(); expect(play()).toStrictEqual(played); expect(played.city.world.week).toBe(8); expect(played.player.actions.pending).toBeNull();
  expect(played.city.society!.items.drugShelf).toStrictEqual(core.drawDrugShelf(played.city.world.worldMetadata.worldSeed, 8));
});
it.each<[string, (state: Old) => void]>([
  ['a new item in the inventory', s => { s.city.society.items.inventory = [{ id: 1, defId: 'mouth-gag' }]; }],
  ['a new item among the consumables', s => { s.city.society.items.consumables = [{ id: 2, defId: 'condom' }]; s.city.society.items.nextItemId = 3; }],
  ['a new item in the storage', s => { s.city.society.items.storage = [{ item: { id: 2, defId: 'silk-bra' }, expiresWeek: 9 }]; s.city.society.items.nextItemId = 3; }],
  ['a new piece on an NPC', s => { s.city.society.items.equipped = { [s.npcs[0].character.id]: { mouth: { id: 2, defId: 'mouth-gag' } } }; s.city.society.items.nextItemId = 3; }],
  ['a new material', s => { s.city.society.items.materials = { steel: 1 }; }],
  ['a new item ready in the workshop', s => { s.city.society.items.workshops!['service-1'].ready = [{ item: { id: 2, defId: 'lust-potion' } }]; s.city.society.items.nextItemId = 3; }],
  ['a new material ready in the workshop', s => { s.city.society.items.workshops!['service-1'].ready = [{ material: 'book', count: 1 }]; }],
  ['eleven pieces in the storage', s => { s.city.society.items.storage = Array.from({ length: 11 }, (_, i) => ({ item: { id: i + 2, defId: 'common-ring' }, expiresWeek: 9 })); s.city.society.items.nextItemId = 13; }],
  ['a condom in the open refusal', s => { const log = s.player.actions, { seq, npcId } = log.pending!; log.entries.find(entry => entry.seq === seq)!.action = 'intimacy'; log.pending = { seq, npcId, action: 'intimacy', part: 'hand', condom: 1 }; }],
])('C1_P07 refuses a v19 save with %s, which that version never wrote', (_name, damage) => {
  const old = source(); damage(old); const before = JSON.stringify(old);
  expect(upgradeSession(old)).toBeNull(); expect(persistence.deserializeCharacterLifeSave(encode(old, 19))).toStrictEqual(OLD);
  expect(() => persistence.recordsToSession(rowsOf(old))).toThrow(persistence.StoreRecordError); expect(JSON.stringify(old)).toBe(before);
});
it('C1_P08 still upgrades a v19 save with a full storage of ten', () => {
  const old = source(); old.city.society.items.storage = Array.from({ length: 10 }, (_, i) => ({ item: { id: i + 2, defId: 'common-ring' }, expiresWeek: 9 })); old.city.society.items.nextItemId = 12;
  expect(upgradeSession(old)!.city.society!.items.storage).toHaveLength(10);
});
it('C1_P09 refuses a current save whose gear record names an item that was never issued', () => {
  const next = upgradeSession(source())!, { nextItemId } = next.city.society!.items, load = (itemId: number) => {
    const state = structuredClone(next); state.npcs[0].condition.gear.mouth = { itemId, weeks: 9 }; return persistence.deserializeCharacterLifeSave(encode(state, 24)).success; };
  expect([load(nextItemId - 1), load(nextItemId), load(nextItemId + 5)]).toStrictEqual([true, false, false]);
});
it('C1_P10 ends the week for a loaded save whose potion effects run out', () => {
  const start = upgradeSession(source())!; start.player.actions.pending = null;
  const base = executeCharacterLifeCommand(start, { type: 'END_WEEK', expectedWeek: 7, expectedRevision: start.city.revision }); if (!base.success) throw Error(base.error.message);
  const [first, second] = start.npcs; expect(second).toBeDefined();
  Object.assign(first.condition, { pheromoneUntil: 7, berserkUntil: 8, loveGain: 10 }); first.condition.doses.love = 7;
  Object.assign(second.condition, { pheromoneUntil: 8, berserkUntil: 7 });
  const loaded = persistence.deserializeCharacterLifeSave(encode(start, 24)); if (!loaded.success) throw Error(loaded.error.message);
  const ended = executeCharacterLifeCommand(loaded.state, { type: 'END_WEEK', expectedWeek: 7, expectedRevision: start.city.revision }); if (!ended.success) throw Error(ended.error.message);
  const [one, two] = ended.next.npcs.map(npc => npc.condition);
  expect([one.pheromoneUntil, one.berserkUntil, one.loveGain, one.doses.love]).toStrictEqual([null, 8, 0, 7]); expect([two.pheromoneUntil, two.berserkUntil]).toStrictEqual([8, null]);
  // The Love Potion takes its affection back and the Berserker Potion costs Stress; nothing else moves.
  base.next.npcs[0].character.relationshipToPlayer.affection -= 10; base.next.npcs[1].life.stress += 15;
  const plain = (state: Session) => state.npcs.map(npc => ({ ...npc, condition: { ...npc.condition, pheromoneUntil: null, berserkUntil: null, loveGain: 0, doses: null } }));
  expect(plain(ended.next)).toStrictEqual(plain(base.next));
});

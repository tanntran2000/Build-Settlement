import { expect, it } from 'vitest';
import * as core from '../../index.js';

// Catches a broken intimate record that a save would keep, and a shelf that drifts or offers what it must not.
const required = <T>(name: string): T => { const fn: unknown = Reflect.get(core, name); expect(fn, 'P6-C missing feature: ' + name).toBeTypeOf('function'); return fn as T; };
const WEEK = 7;
const fresh = (lust?: number) => core.freshCondition(lust) as core.NpcCondition;
it('C1_S01 starts her record empty and opens the week with her Lust', () => {
  expect(core.freshCondition(33)).toMatchObject({ lustOpen: 33, pheromoneUntil: null, gear: { nipple: null, vagina: null, anus: null, mouth: null },
    doses: { lust: null, love: null, berserker: null, mindbreak: null }, loveGain: 0, berserkUntil: null, bookWeek: null });
  expect(fresh().lustOpen).toBe(0); expect(fresh().gear).not.toBe(fresh().gear); expect(fresh().doses).not.toBe(fresh().doses);
  const { npc } = core.generateNpc(42, 1, 'guild', 0); expect(npc.condition.lustOpen).toBe(npc.life.lust);
});
const change = (path: string, value: unknown) => {
  const condition = fresh(), keys = path.split('.'); let cursor: object = condition;
  for (const key of keys.slice(0, -1)) cursor = Reflect.get(cursor, key) as object;
  Reflect.set(cursor, keys.at(-1)!, value); return condition;
};
it.each<[string, unknown, boolean]>([
  ['lustOpen', 0, true], ['lustOpen', 100, true], ['lustOpen', -1, false], ['lustOpen', 101, false], ['lustOpen', 1.5, false], ['lustOpen', null, false],
  ['pheromoneUntil', WEEK, true], ['pheromoneUntil', WEEK + 1, true], ['pheromoneUntil', WEEK - 1, false], ['pheromoneUntil', undefined, false],
  ['berserkUntil', WEEK, true], ['berserkUntil', WEEK - 1, false], ['bookWeek', WEEK, true], ['bookWeek', WEEK + 1, false], ['bookWeek', 0, false],
  ['doses.lust', 1, true], ['doses.berserker', WEEK, true], ['doses.mindbreak', WEEK + 1, false], ['doses.lust', '1', false], ['doses.extra', null, false],
  ['gear.nipple', { itemId: 1, weeks: 1 }, true], ['gear.vagina', { itemId: 0, weeks: 1 }, false], ['gear.anus', { itemId: 1, weeks: 0 }, false],
  ['gear.mouth', { itemId: 1 }, false], ['gear.mouth', { itemId: 1, weeks: 1, extra: 1 }, false], ['gear.bra', null, false],
  ['loveGain', 1, false], ['loveGain', -1, false],
])('C1_S02 with %s = %j the record is valid: %s', (path, value, valid) => {
  expect(core.isNpcCondition(fresh(), WEEK)).toBe(true); expect(core.isNpcCondition(change(path, value), WEEK)).toBe(valid);
});
it('C1_S03 keeps a Love Potion gain only in the week of the dose and up to its strength', () => {
  const dosed = (week: number, gain: number) => { const c = fresh(); c.doses.love = week; c.loveGain = gain; return core.isNpcCondition(c, WEEK); };
  expect([dosed(WEEK, 10), dosed(WEEK, 0), dosed(WEEK - 1, 0)]).toStrictEqual([true, true, true]);
  expect([dosed(WEEK, 11), dosed(WEEK - 1, 10)]).toStrictEqual([false, false]);
  for (const key of ['lustOpen', 'pheromoneUntil', 'gear', 'doses', 'loveGain', 'berserkUntil', 'bookWeek']) {
    const short = fresh(); Reflect.deleteProperty(short, key); expect(core.isNpcCondition(short, WEEK), key).toBe(false);
  }
});
it('C1_S04 remembers the chosen condom of a refused Intimacy, never of a Date', () => {
  const log = (action: 'date' | 'intimacy', extra: object) => ({ week: 1, entries: [{ seq: 0, action, npcId: 'npc', outcome: 'refused' }],
    pending: { seq: 0, npcId: 'npc', action, part: action === 'intimacy' ? 'hand' : null, ...extra } });
  expect(core.isPlayerActionLog(log('intimacy', {}))).toBe(true); expect(core.isPlayerActionLog(log('intimacy', { condom: 5 }))).toBe(true);
  expect(core.isPlayerActionLog(log('date', { venue: 'tavern' }))).toBe(true);
  for (const raw of [log('date', { condom: 5 }), log('date', { venue: 'tavern', condom: 5 }), log('intimacy', { condom: 0 }), log('intimacy', { condom: '5' }), log('intimacy', { condom: undefined })])
    expect(core.isPlayerActionLog(raw)).toBe(false);
});
it('C1_S05 fills the Drug Store shelf by rarity, the same every time for one seed and week', () => {
  const draw = required<(seed: number, week: number) => { defId: string; priceMilli: number }[]>('drawDrugShelf'), seen = new Set<string>();
  for (let week = 1; week <= 500; week++) {
    const shelf = draw(42, week); expect(draw(42, week)).toStrictEqual(shelf);
    expect(shelf.map(offer => [core.ITEM_CATALOG[offer.defId].rarity, offer.priceMilli])).toStrictEqual([['common', 5000], ['common', 5000], ['rare', 15000], ['epic', 40000]]);
    for (const offer of shelf) seen.add(offer.defId);
  }
  expect([...seen].sort()).toStrictEqual(['bullet-vibrator', 'buttplug', 'dildo', 'gem-barbell', 'gem-buttplug', 'lace-bra', 'lace-panties', 'maiden-pearl', 'mouth-gag',
    'nipple-barbell', 'nipple-ring', 'rose-quartz', 'satin-bra', 'satin-panties', 'silk-bra', 'silk-panties']);
  expect(draw(43, 1)).not.toStrictEqual(draw(42, 1));
});
it('C1_S06 refuses a shelf with a foreign item, a wrong shape or a fifth offer', () => {
  const items = core.createItemsState(42), good = items.drugShelf, check = (drugShelf: unknown) => core.isItemsState({ ...items, drugShelf }, ['player']);
  expect(check(good)).toBe(true); expect(check([])).toBe(true); expect(check(good.slice(1))).toBe(true);
  for (const defId of ['used-condom', 'magic-condom', 'common-ring', 'steel', 'unknown']) expect(check([{ defId, priceMilli: 5000 }]), defId).toBe(false);
  for (const bad of [[...good, good[0]], [{ ...good[0], priceMilli: -1 }], [{ ...good[0], sold: false }], [{ defId: good[0].defId }], null, undefined]) expect(check(bad)).toBe(false);
  const { drugShelf: _shelf, ...old } = items; expect(core.isItemsState(old, ['player'])).toBe(false);
});
it('C1_S07 refuses a shelf that no draw could leave behind', () => {
  const items = core.createItemsState(42), good = items.drugShelf, check = (drugShelf: unknown) => core.isItemsState({ ...items, drugShelf }, ['player']);
  const [common, second, rare, epic] = good;
  // Bought offers leave gaps, and the same item can be drawn twice.
  for (const left of [[common, epic], [second, rare], [rare], [common, common, rare, epic]]) expect(check(left)).toBe(true);
  for (const bad of [[epic, epic, epic, epic], [common, second, common], [rare, rare], [epic, common], [{ ...common, priceMilli: 0 }], [{ ...epic, priceMilli: 5000 }]])
    expect(check(bad), JSON.stringify(bad)).toBe(false);
});

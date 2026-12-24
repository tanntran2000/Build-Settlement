import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { expect, it } from 'vitest';
import * as core from '../../index.js';
import { validateItems, validateRecipes } from '../../data/validate.js';

// Catches wrong item values, items of this set reaching the Town Market, and pieces lost when worn gear is returned.
const read = (name: string) => JSON.parse(readFileSync(new URL(`../../data/${name}.json`, import.meta.url), 'utf8'));
const hash = (value: unknown) => createHash('sha256').update(JSON.stringify(value)).digest('hex');
const required = <T>(name: string): T => { const fn: unknown = Reflect.get(core, name); expect(fn, 'P6-C missing feature: ' + name).toBeTypeOf('function'); return fn as T; };
const price = { common: 5000, rare: 15000, epic: 40000 };
// id, name, rarity, slot, type, arousal, max or beauty
const worn: [string, string, keyof typeof price, string, string, number, number?][] = [
  ['nipple-ring', 'Nipple Ring', 'common', 'nipple', 'piercing', 1, 3], ['nipple-barbell', 'Nipple Barbell', 'rare', 'nipple', 'piercing', 1, 4],
  ['gem-barbell', 'Gem Barbell', 'epic', 'nipple', 'piercing', 1, 5], ['bullet-vibrator', 'Bullet Vibrator', 'common', 'vagina', 'toy', 2],
  ['dildo', 'Dildo', 'rare', 'vagina', 'toy', 3], ['buttplug', 'Buttplug', 'common', 'anus', 'toy', 2],
  ['gem-buttplug', 'Gem Buttplug', 'epic', 'anus', 'toy', 4], ['mouth-gag', 'Mouth Gag', 'common', 'mouth', 'toy', 2],
  ['lace-bra', 'Lace Bra', 'common', 'bra', 'underwear', 0, 2], ['satin-bra', 'Satin Bra', 'rare', 'bra', 'underwear', 0, 4],
  ['silk-bra', 'Silk Bra', 'epic', 'bra', 'underwear', 0, 6], ['lace-panties', 'Lace Panties', 'common', 'panties', 'underwear', 0, 2],
  ['satin-panties', 'Satin Panties', 'rare', 'panties', 'underwear', 0, 4], ['silk-panties', 'Silk Panties', 'epic', 'panties', 'underwear', 0, 6],
];
const consumables: [string, string, string, number][] = [
  ['lust-potion', 'Lust Potion', 'rare', 8000], ['love-potion', 'Love Potion', 'rare', 15000], ['berserker-potion', 'Berserker Potion', 'rare', 8000],
  ['mindbreak-potion', 'Mindbreak Potion', 'epic', 40000], ['condom', 'Condom', 'common', 3000], ['magic-condom', 'Magic Condom', 'rare', 8000],
  ['lust-book', 'Lust Book', 'rare', 15000], ['perverse-book', 'Perverse Book', 'rare', 15000], ['magic-book', 'Magic Book', 'epic', 30000],
  ['rose-quartz', 'Rose Quartz', 'rare', 15000], ['maiden-pearl', 'Maiden Pearl', 'rare', 15000],
];
const materials: [string, string, string, string, number][] = [
  ['steel', 'Steel', 'rare', 'metal', 3000], ['water', 'Water', 'common', 'paper', 1000], ['purple-powder', 'Purple Powder', 'common', 'paper', 1000],
  ['black-powder', 'Black Powder', 'common', 'paper', 1000], ['purple-paint', 'Purple Paint', 'common', 'paper', 1000],
  ['black-paint', 'Black Paint', 'common', 'paper', 1000], ['book', 'Book', 'common', 'paper', 1000],
];
it('C1_I01 holds exactly the approved items', () => {
  const approved: Record<string, unknown> = { 'used-condom': { name: 'Used Condom', category: 'accessory', rarity: 'common', kind: 'npc', slot: 'necklace',
    intimate: { type: 'keepsake', arousal: 1 }, basePriceMilli: 0 } };
  for (const [id, name, rarity, slot, type, arousal, last] of worn) approved[id] = { name, category: type === 'underwear' ? 'outfit' : 'accessory', rarity, kind: 'npc', slot,
    intimate: { type, arousal, ...(type === 'piercing' ? { max: last } : {}) }, ...(type === 'underwear' ? { beauty: last } : {}), basePriceMilli: price[rarity] };
  for (const [id, name, rarity, basePriceMilli] of consumables) approved[id] = { name, category: 'consumable', rarity, basePriceMilli };
  for (const [id, name, rarity, family, basePriceMilli] of materials) approved[id] = { name, category: 'material', rarity, family, basePriceMilli };
  expect(Object.keys(approved)).toHaveLength(33);
  for (const [id, definition] of Object.entries(approved)) expect(core.ITEM_CATALOG[id], id).toStrictEqual(definition);
  expect(Object.keys(core.ITEM_CATALOG).filter(id => core.ITEM_CATALOG[id].intimate)).toStrictEqual(expect.arrayContaining([...worn.map(row => row[0]), 'used-condom']));
  expect(Object.values(core.ITEM_CATALOG).filter(d => d.intimate)).toHaveLength(15); expect(core.ITEM_TRIAL.storageCap).toBe(20);
});
it('C1_I02 leaves the new goods without a recipe until the shop opens, and fixes their fees', () => {
  const ids = [...worn, ...consumables, ...materials].map(row => row[0]);
  expect(Object.values(core.RECIPES).filter(r => ids.includes(r.output) || r.inputs.some(i => ids.includes(i.defId)))).toStrictEqual([]);
  expect(core.CRAFT_TRIAL.slotFamily).toMatchObject({ nipple: 'metal', bra: 'cloth', panties: 'cloth', vagina: 'paper', anus: 'paper', mouth: 'paper' });
  expect(core.CRAFT_TRIAL.fees.fixed['gem-buttplug']).toBe(10000); expect(core.CRAFT_TRIAL.fees.fixed['mindbreak-potion']).toBe(8000);
  expect(core.CRAFT_TRIAL.brews).toStrictEqual(expect.arrayContaining(['lust-potion', 'love-potion', 'berserker-potion', 'mindbreak-potion']));
});
it.each<[string, string, Record<string, unknown>, string]>([
  ['a Player item in an NPC slot', 'nipple-ring', { kind: 'player' }, 'kind'],
  ['a plain accessory in an NPC slot', 'common-ring-npc', { slot: 'mouth' }, 'slot'],
  ['an intimate consumable', 'condom', { intimate: { type: 'toy', arousal: 1 } }, 'intimate'],
  ['a toy with a skill', 'dildo', { mainStat: 'medical' }, 'mainStat'],
  ['a toy in a piercing slot', 'dildo', { slot: 'nipple' }, 'slot'],
  ['underwear with a style', 'lace-bra', { style: 'casual' }, 'style'],
  ['underwear with arousal', 'lace-bra', { intimate: { type: 'underwear', arousal: 1 } }, 'intimate.arousal'],
  ['a piercing without a maximum', 'nipple-ring', { intimate: { type: 'piercing', arousal: 1 } }, 'intimate.max'],
])('C1_I03 refuses %s', (_name, id, change, field) => {
  const data = read('items'); expect(() => validateItems(structuredClone(data))).not.toThrow();
  Object.assign(data.definitions[id], change);
  expect(() => validateItems(data)).toThrow(`items.json#${id}.${field}:`);
});
it.each<[string, string, Record<string, unknown>, string]>([
  ['two finished items', 'make-dildo', { inputs: [{ defId: 'bullet-vibrator', count: 2 }], output: 'dildo', workshops: ['smithy'], feeMilli: 5000 }, 'inputs'],
  ['an output without a fee', 'make-silk-bra', { inputs: [{ defId: 'silk', count: 2 }], output: 'silk-bra', workshops: ['smithy'], feeMilli: 5000 }, 'feeMilli'],
  ['a paper good at the Hospital', 'make-dildo', { inputs: [{ defId: 'rubber', count: 2 }], output: 'dildo', workshops: ['hospital'], feeMilli: 5000 }, 'workshops'],
  ['a potion at the Smithy', 'make-lust-potion', { inputs: [{ defId: 'red-leaf', count: 2 }], output: 'lust-potion', workshops: ['smithy'], feeMilli: 5000 }, 'workshops'],
])('C1_I04 refuses a recipe with %s', (_name, id, recipe, field) => {
  const data = read('recipes'); expect(() => validateRecipes(structuredClone(data))).not.toThrow();
  data.recipes[id] = { kind: 'fixed', ...recipe };
  expect(() => validateRecipes(data)).toThrow(`recipes.json#${id}.${field}`);
});
it('C1_I05 draws the same Town Market as before for 200 seeds and ten weeks', () => {
  // Both digests were taken on main before this set of items was added.
  const isMarketItem = required<(d: core.ItemDefinition) => boolean>('isMarketItem');
  const market = Array.from({ length: 200 }, (_, seed) => Array.from({ length: 10 }, (_, week) => core.drawItemMarket(seed, week + 1)));
  expect(hash(market)).toBe('96556226a3c3741d080eec63ab173b45702e590bb1b606e7be7958b4fd9245da');
  expect(market.flat(2).some(offer => core.ITEM_CATALOG[offer.defId].intimate)).toBe(false);
  // The weekly find and the Legendary rewards pick from these lists by position.
  const pools = ['common', 'rare', 'epic', 'legendary'].map(rarity => Object.keys(core.ITEM_CATALOG).filter(id => isMarketItem(core.ITEM_CATALOG[id]) && core.ITEM_CATALOG[id].rarity === rarity));
  expect(hash(pools)).toBe('83c48a8a627f70ac1cb527bccd3e666b0e88bb86bef0a2bf258c6af87eced7aa');
});
const wardrobe = ['common-weapon-npc', 'common-earrings-npc', 'common-necklace-npc', 'common-ring-npc', 'common-hand-npc', 'common-top-npc', 'common-bottom-npc',
  'common-shoes-npc', 'nipple-ring', 'dildo', 'buttplug', 'mouth-gag', 'lace-bra', 'lace-panties'];
function dressed(inventory: number, storage: number): core.ItemsState {
  const items = core.createItemsState(42); let id = 1;
  items.equipped.npc = Object.fromEntries(wardrobe.map(defId => [core.ITEM_CATALOG[defId].slot!, { id: id++, defId }]));
  items.inventory = Array.from({ length: inventory }, () => ({ id: id++, defId: 'common-ring' }));
  items.storage = Array.from({ length: storage }, () => ({ item: { id: id++, defId: 'common-ring' }, expiresWeek: 9 }));
  items.nextItemId = id; return items;
}
it('C1_I06 returns fourteen worn pieces to the inventory first and the rest to the storage', () => {
  const items = dressed(45, 0), before = JSON.stringify(items);
  expect(core.isItemsState(items, ['player', 'npc'])).toBe(true);
  const next = core.returnEquippedToStorage(items, 'npc', 7)!;
  expect(next.inventory).toHaveLength(50); expect(next.inventory.slice(0, 5).map(item => item.defId)).toStrictEqual(wardrobe.slice(0, 5));
  expect(next.storage).toStrictEqual(wardrobe.slice(5).map((defId, i) => ({ item: { id: i + 6, defId }, expiresWeek: 7 + core.ITEM_TRIAL.storageWeeks })));
  expect(next.equipped).toStrictEqual({}); expect(core.isItemsState(next, ['player'])).toBe(true); expect(JSON.stringify(items)).toBe(before);
});
it('C1_I07 returns nothing at all when one of fourteen pieces has no place', () => {
  const full = dressed(50, 7), before = JSON.stringify(full);
  expect(core.returnEquippedToStorage(full, 'npc', 7)).toBeNull(); expect(JSON.stringify(full)).toBe(before);
  expect(core.returnEquippedToStorage(dressed(50, 6), 'npc', 7)!.storage).toHaveLength(20);
});
it('C1_I08 lets only an NPC wear the six new slots, and only the matching item', () => {
  const items = dressed(0, 0); expect(core.isItemsState(items, ['npc'])).toBe(true);
  for (const defId of ['nipple-ring', 'dildo', 'buttplug', 'mouth-gag', 'lace-bra', 'lace-panties', 'used-condom']) {
    const slot = core.ITEM_CATALOG[defId].slot!, own = core.createItemsState(42); own.nextItemId = 2;
    expect(core.isItemsState({ ...own, equipped: { npc: { [slot]: { id: 1, defId } } } }, ['player', 'npc']), defId).toBe(true);
    expect(core.isItemsState({ ...own, equipped: { player: { [slot]: { id: 1, defId } } } }, ['player', 'npc']), defId).toBe(false);
    expect(core.isItemsState({ ...own, equipped: { npc: { weapon: { id: 1, defId } } } }, ['player', 'npc']), defId).toBe(false);
  }
});
it('C1_I09 refuses paper goods in the Hospital lists', () => {
  const recipes = read('recipes'); recipes.CRAFT_TRIAL.brews.push('book');
  recipes.recipes['make-book'] = { kind: 'fixed', inputs: [{ defId: 'paper', count: 2 }], output: 'book', workshops: ['hospital'], feeMilli: 1000 };
  expect(() => validateRecipes(recipes)).toThrow('recipes.json#CRAFT_TRIAL.brews: expected potions');
});

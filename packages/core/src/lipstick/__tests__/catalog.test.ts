import { expect, it } from 'vitest';
import * as core from '../../index.js';
import * as data from '../../data/validate.js';
import items from '../../data/items.json' with { type: 'json' };

// Catches a missing colour, an invalid tuning record, or lipstick entering an old draw pool.
const colours = ['lychee', 'cherry', 'strawberry', 'peach', 'grape', 'blackberry'];
function feature<T>(source: object, name: string): T {
  const value = Reflect.get(source, name); expect(value, name).toBeDefined(); return value as T;
}
it('L1.1 sells six recipe-free consumables in a separate list at the approved prices', () => {
  const colour = feature<(id: string) => string | null>(core, 'lipstickColour');
  const listed = Reflect.get(core.NPC_CONDITION.drugStore, 'lipsticks');
  expect(listed).toStrictEqual(colours.map(id => id + '-lipstick'));
  for (const [i, id] of colours.entries()) {
    const defId = id + '-lipstick', definition = core.ITEM_CATALOG[defId];
    expect(definition).toMatchObject({ category: 'consumable', rarity: i < 4 ? 'common' : 'rare', basePriceMilli: i < 4 ? 5000 : 15000 });
    expect(colour(defId)).toBe(id); expect(core.isMarketItem(definition)).toBe(false);
    expect(Object.values(core.RECIPES).some(recipe => recipe.inputs.some(input => input.defId === defId))).toBe(false);
  }
  expect(colour('rose-perfume')).toBeNull(); expect(colour('toString')).toBeNull();
});
it('L1.1 keeps all approved TRIAL numbers in data and the scene switch off', () => {
  expect(feature(core, 'NPC_LIPSTICK')).toStrictEqual({ marker: 'TRIAL',
    colours: { lychee: { closeness: 1, live: 1 }, cherry: { dateConsent: 5, harassmentPercent: 5 },
      strawberry: { affection: 1, weeks: 2 }, peach: { stress: -2, printWeeks: 2 },
      grape: { lust: 1, lightStress: 2 }, blackberry: { obedience: 1, affection: -1 } },
    weeks: 4, printWeeks: 1, printsMax: 6,
    regions: { date: ['cheek', 'hand', 'neck'], intimacy: ['neck', 'chest', 'belly'] },
    tsundere: { percent: 15, consent: -5, resentment: 2, attraction: 1, affection: 1 },
    scene: { enabled: false, cooldownWeeks: 4, doorPercent: 50, awayPercent: { curious: 10, willing: 20, corrupted: 35 },
      kissingPercent: 70, awayLive: 3, silentLive: 2, excuseTrust: -3,
      truth: { base: 30, trustDivisor: 2, cap: 90, smeared: 10, forgotten: 20 },
      smeared: { atMind0: 75, atMind100: 15 }, forgottenPercent: 25 } });
});
it.each([
  ['colours', (raw: Record<string, any>) => { raw.colours.missing = { closeness: 1 }; }],
  ['regions.date.0', (raw: Record<string, any>) => { raw.regions.date[0] = 'leg'; }],
  ['regions.intimacy.0', (raw: Record<string, any>) => { raw.regions.intimacy[0] = 'cheek'; }],
  ['scene.doorPercent', (raw: Record<string, any>) => { raw.scene.doorPercent = 101; }],
  ['tsundere.percent', (raw: Record<string, any>) => { raw.tsundere.percent = -1; }],
  ['scene.smeared', (raw: Record<string, any>) => { raw.scene.smeared.atMind0 = 76; }],
])('L1.1 rejects invalid tuning at %s with file#path diagnostics', (path, damage) => {
  const validate = feature<(raw: unknown, definitions?: unknown) => unknown>(data, 'validateNpcLipstick');
  const raw = structuredClone(feature<Record<string, any>>(core, 'NPC_LIPSTICK')); damage(raw);
  expect(() => validate(raw)).toThrow(new RegExp('npc-lipstick\\.json#' + path.replaceAll('.', '\\.')));
});
it('L1.1 rejects a colour whose consumable definition is missing', () => {
  const validate = feature<(raw: unknown, definitions?: unknown) => unknown>(data, 'validateNpcLipstick');
  const definitions = structuredClone(items.definitions); Reflect.deleteProperty(definitions, 'cherry-lipstick');
  expect(() => validate(feature(core, 'NPC_LIPSTICK'), definitions)).toThrow(/npc-lipstick\.json#colours.cherry:/);
});

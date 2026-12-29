import { createHash } from 'node:crypto';
import { expect, it, vi } from 'vitest';
import { createSocietyState, isItemsState, type ItemsState } from '@haven/core';
import { runTileTrialWeek } from '../tile-trial-week.js';

// Sixty-week replay digests: they keep the original balance inputs and the item pool from before the D3 outfits.
vi.mock('../../../core/src/data/tuning.json', async load => {
  const { legacyEconomyTuning } = await import('./fixtures/legacy-economy.js');
  return legacyEconomyTuning(load);
});
vi.mock('../../../core/src/data/buildings.json', async load => {
  const { legacyExtractionUpkeep } = await import('./fixtures/legacy-economy.js');
  return legacyExtractionUpkeep(load);
});
vi.mock('../../../core/src/data/items.json', async load => (await import('./fixtures/legacy-outfits.js')).legacyOutfitItems(load));
vi.mock('../../../core/src/data/recipes.json', async load => (await import('./fixtures/legacy-outfits.js')).legacyOutfitRecipes(load));

// The digests predate the Drug Store shelf of ruleset 20, the only key it adds here.
const noShelf = ({ drugShelf: _shelf, ...items }: ItemsState) => items;
const hash = (value: unknown) => createHash('sha256').update(JSON.stringify(value)).digest('hex');
// Captured from untouched 0de2d1f before the first PR B product edit.
const noOrderBaseline: Record<number, {reports:string;items:string;city:string;priorCity:string}> = {
  0: {reports:'9393b71033175e5dc6c1da65ed116a574521672d2c1a3631141ba57e654d8a45',items:'cddabceee23c2746d4dd3408d05e71ee624dd800d8a0f761cb88f130122deb65',city:'e3b100fb8c08944508cf7b5c11370bb1633c0cb0bb4f046e7317475c64f547c4',priorCity:'cb607d6b5265d7785f66cc110ef489bf616c242efac0b965be55a09b75708693'},
  42: {reports:'6238af7420c55fcf75acef911011bb4b50138231397853150d5433cf76fbb319',items:'283da6a1e4fed8fdc3a419e72e00827020ab1ace63f68277db0c1d7cee5616e8',city:'d78cc71ec051368389518846e3ed4af72cce714217f55cc690df89f61b943762',priorCity:'e648285ab2b75d05498b2a3fb6bf72c362a0c8a63b5beeef0ced78b4360e0577'},
  20261028: {reports:'e7c96f5378373cc7108072dbda1dbb123d60dfd623c49c8a1f0f69368da7275d',items:'3ad4de4ea7c6a0687ac6d8481778a2513e841dd061e1712429d8bb2dacc31515',city:'37b386c5040d73d91181cfa9fd0e7725a8a7a53d2984b24a1c0593e2f05cb17a',priorCity:'a2bf676b0d60745f0350eb54ce1884b35151d541bf30d54b6deb3f2fb4e28af5'},
};
it.each([0, 42, 20261028])('preserves all no-order reports and item states for sixty weeks at seed %i', seed => {
  const city = createSocietyState();
  city.world.worldMetadata.worldSeed = seed;
  const stocks = city.world.settlements[city.world.activeSettlementId!].inventory;
  for (const key of ['gold', 'food', 'wood', 'iron'] as const) stocks[key] = 1_000_000;
  city.goodsStock!.amountMilli = 1_000_000;
  const reports = [], itemStates: ItemsState[] = [];
  for (let i = 0; i < 60; i++) {
    reports.push(runTileTrialWeek(city));
    itemStates.push(structuredClone(city.society!.items));
    city.phase = 'planning';
  }
  expect(city.society!.rulesetId).toBe('tile-society-23');
  const { garrison: _garrison, ...legacySociety } = city.society!;
  const { priorCity, ...expected } = noOrderBaseline[seed];
  expect({ reports:hash(reports),items:hash(itemStates.map(noShelf)),city:hash({ ...city, society: { ...legacySociety, rulesetId: 'tile-society-15', items: noShelf(city.society!.items) } }) }).toEqual(expected);
  expect(city.society!.acquisition).toStrictEqual({ week: 0, stock: [], lots: [], departures: [] });
  const { acquisition, difficulty, mansion, ...v12Society } = legacySociety;
  expect(hash({ ...city, society: { ...v12Society, rulesetId: 'tile-society-12', items: noShelf(city.society!.items) } })).toBe(priorCity);
  expect(city.world.week).toBe(61);
  expect(isItemsState(city.society!.items, ['player'])).toBe(true);
});

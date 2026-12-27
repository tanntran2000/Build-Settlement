import { afterEach, describe, expect, it, vi } from 'vitest';
import * as validators from '../data/validate.js';
import wander from '../data/npc-wander.json' with { type: 'json' };

afterEach(() => { vi.doUnmock('../data/validate.js'); vi.resetModules(); });

describe('shipped data checks', () => {
  it('checks every shipped table successfully', async () => {
    const { checkShippedData } = await import('../data/check.js');
    expect(() => checkShippedData()).not.toThrow();
  });

  it('covers every exported data validator exactly once', async () => {
    const { SHIPPED_CHECKS } = await import('../data/check.js');
    expect(Object.keys(SHIPPED_CHECKS).sort()).toEqual(Object.keys(validators).filter(key => key.startsWith('validate')).sort());
  });

  it('names the table and path when a shipped number is wrong', async () => {
    const { checkShippedData } = await import('../data/check.js');
    const { CatalogError } = await import('../data/freeze.js');
    expect(() => checkShippedData({ 'npc-wander.json': { ...wander, meetCap: 900 } })).toThrow(CatalogError);
    expect(() => checkShippedData({ 'npc-wander.json': { ...wander, meetCap: 900 } })).toThrow('npc-wander.json#meetCap');
  });

  it('imports catalogs without executing or loading data validators', async () => {
    vi.resetModules();
    vi.doMock('../data/validate.js', () => { throw Error('Runtime catalog loaded the shipped-data validators'); });
    const catalog = await import('../wander/catalog.js');
    expect(catalog.NPC_WANDER).toEqual(wander);
    expect(Object.isFrozen(catalog.NPC_WANDER)).toBe(true);
    expect(Object.isFrozen(catalog.NPC_WANDER.places.market)).toBe(true);
    await Promise.all([
      import('../bonds/catalog.js'), import('../character/purse.js'), import('../character/session.js'),
      import('../condition/catalog.js'), import('../interaction/catalog.js'), import('../lipstick/catalog.js'),
      import('../mansion/catalog.js'), import('../ntr/catalog.js'), import('../trial/acquisition.js'),
      import('../trial/catalog.js'), import('../trial/crime.js'), import('../trial/crisis.js'),
      import('../trial/difficulty.js'), import('../trial/goods-stock.js'), import('../trial/items.js'),
      import('../trial/law.js'), import('../trial/order.js'), import('../trial/outside.js'),
      import('../trial/recipes.js'), import('../trial/society-map.js'), import('../trial/society.js'),
      import('../world/npc-generator.js'), import('../world/npc-life.js'),
    ]);
  });
});

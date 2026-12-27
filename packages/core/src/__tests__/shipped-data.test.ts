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

  it('preserves catalog values, array order and recursive freezing', async () => {
    const { SHIPPED_CHECKS } = await import('../data/check.js');
    const core = await import('../index.js');
    const values: Record<string, unknown> = { ...core, ...await import('../world/npc-generator.js') };
    const frozen = (value: unknown): void => {
      if (value && typeof value === 'object') {
        expect(Object.isFrozen(value)).toBe(true);
        for (const child of Object.values(value)) frozen(child);
      }
    };
    const same = (key: string, expected: unknown) => { expect(values[key], key).toEqual(expected); frozen(values[key]); };
    const checked = Object.fromEntries(Object.entries(SHIPPED_CHECKS).map(([key, row]) => [key, row.check(row.json)])) as Record<string, Record<string, unknown>>;
    for (const [key, value] of Object.entries(checked.validateTuning)) same(key, value);
    for (const [key, validator] of [
      ['NPC_BONDS', 'validateNpcBonds'], ['NPC_CONDITION', 'validateNpcCondition'], ['NPC_INTERACTION', 'validateNpcInteraction'],
      ['NPC_LIPSTICK', 'validateNpcLipstick'], ['NPC_NTR', 'validateNpcNtr'], ['NPC_WANDER', 'validateNpcWander'],
      ['NPC_GENERATOR_CATALOG', 'validateNpcGenerator'], ['RESEARCH_TOPICS', 'validateResearch'], ['OUTSIDE_PLOTS', 'validateOutsidePlots'],
    ]) same(key, checked[validator]);
    for (const [key, validator, field] of [
      ['TRIAL_BUILDINGS', 'validateBuildings', 'trial'], ['SOCIETY_BUILDINGS', 'validateBuildings', 'society'],
      ['LAW_CATALOG', 'validateLaws', 'catalog'], ['LAW_TRIAL', 'validateLaws', 'trial'], ['LAW_MESSAGES', 'validateLaws', 'messages'],
      ['ITEM_CATALOG', 'validateItems', 'definitions'], ['ITEM_TRIAL', 'validateItems', 'ITEM_TRIAL'],
      ['RECIPES', 'validateRecipes', 'recipes'], ['CRAFT_TRIAL', 'validateRecipes', 'CRAFT_TRIAL'],
      ['NPC_ORIGINS', 'validateNpcLife', 'origins'], ['NPC_HOBBIES', 'validateNpcLife', 'hobbies'], ['P7A_TRIAL', 'validateNpcLife', 'P7A_TRIAL'],
      ['AUCTION_TRIAL', 'validateNpcAcquisition', 'AUCTION_TRIAL'], ['CARD_TRIAL', 'validateNpcAcquisition', 'CARD_TRIAL'],
    ]) same(key, checked[validator][field]);
    frozen(core.DEFAULT_PLAYER_DRAFT); frozen(core.PLAYER_APPEARANCE_PRESETS); frozen(core.MANSION_CATALOG);
  });
});

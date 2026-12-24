import { readFileSync } from 'node:fs';
import { expect, it } from 'vitest';
import { validateItems, validateRecipes } from '../../data/validate.js';
import { effectiveSkills, ITEM_CATALOG, type ItemDefinition, type Skill } from '../items.js';
import { RECIPES } from '../recipes.js';

const read = (name: string) => JSON.parse(readFileSync(new URL(`../../data/${name}.json`, import.meta.url), 'utf8'));
const tiers = ['common', 'rare', 'epic'] as const;
const base = { management: 10, technical: 20, medical: 30, combat: 40, negotiation: 50 };
const groups: [string, Skill, Skill][] = [
  ['labour', 'technical', 'management'], ['craft', 'technical', 'negotiation'], ['trade', 'negotiation', 'management'],
  ['guard', 'combat', 'technical'], ['care', 'medical', 'management'],
];
const npcOutfits = Object.entries(ITEM_CATALOG).filter(([, d]) => d.category === 'outfit' && d.kind === 'npc' && !d.intimate);
const worn = (...ids: string[]): ItemDefinition[] => ids.map(id => ITEM_CATALOG[id]);

it('D3_I01 gives all 30 NPC outfits the approved style and values', () => {
  expect(npcOutfits).toHaveLength(30);
  for (const [index, rarity] of tiers.entries()) {
    const id = (slot: string) => rarity === 'rare' ? `rare-${slot}` : `${rarity}-${slot}-npc`;
    for (const slot of ['top', 'bottom', 'shoes']) {
      const d = ITEM_CATALOG[id(slot)];
      expect(d, id(slot)).toMatchObject({ kind: 'npc', slot, style: 'casual', comfort: [1, 2, 3][index], beauty: [2, 5, 10][index],
        exposure: rarity === 'epic' && slot !== 'shoes' ? 1 : 0 });
      for (const key of ['mainStat', 'secondaryStat', 'group']) expect(Object.hasOwn(d, key), id(slot) + key).toBe(false);
    }
    expect(ITEM_CATALOG[id('set')]).toMatchObject({ kind: 'npc', style: 'work', group: 'field', mainStat: 'management', exposure: 0 });
    for (const [group, main, secondary] of groups) {
      const d = ITEM_CATALOG[`${rarity}-${group}-set`];
      expect(d).toMatchObject({ category: 'outfit', kind: 'npc', slot: 'set', rarity, style: 'work', group, mainStat: main,
        exposure: 0, comfort: 0, beauty: 0, basePriceMilli: [15000, 45000, 120000][index] });
      expect(d.secondaryStat).toBe(rarity === 'common' ? undefined : secondary);
    }
    const lewd = ITEM_CATALOG[`${rarity}-lewd-set`];
    expect(lewd).toMatchObject({ category: 'outfit', kind: 'npc', slot: 'set', rarity, style: 'lewd', exposure: 3, comfort: 0, beauty: [2, 5, 10][index],
      basePriceMilli: [15000, 45000, 120000][index] });
    for (const key of ['mainStat', 'secondaryStat', 'group']) expect(Object.hasOwn(lewd, key)).toBe(false);
  }
});
it('D3_I02 adds 12 Smithy upgrades with wool and silk', () => {
  for (const group of [...groups.map(([name]) => name), 'lewd']) for (const [rarity, from, material] of [['rare', 'common', 'wool'], ['epic', 'rare', 'silk']])
    expect(RECIPES[`upgrade-${rarity}-${group}-set`]).toMatchObject({ kind: 'upgrade', workshops: ['smithy'], output: `${rarity}-${group}-set`,
      inputs: [{ defId: `${from}-${group}-set`, count: 1 }, { defId: material, count: 1 }] });
  expect(() => validateRecipes(read('recipes'))).not.toThrow();
});
it.each([
  ['a casual item with a skill', 'rare-top', { mainStat: 'management' }],
  ['a lewd item with a skill', 'rare-lewd-set', { mainStat: 'management' }],
  ['a casual item with a group', 'rare-top', { group: 'field' }],
  ['a work item without a group', 'rare-craft-set', { group: undefined }],
  ['a work item without a skill', 'rare-craft-set', { mainStat: undefined }],
  ['a common work item with a secondary skill', 'common-craft-set', { secondaryStat: 'medical' }],
  ['an old common work item with a secondary skill', 'common-set-npc', { secondaryStat: 'negotiation' }],
  ['an unknown group', 'rare-craft-set', { group: 'sea' }],
  ['an NPC outfit without a style', 'rare-top', { style: undefined }],
  ['a Player outfit with a style', 'common-top', { style: 'casual' }],
  ['a weapon with comfort', 'common-weapon', { comfort: 1 }],
  ['a casual set', 'rare-lewd-set', { style: 'casual' }],
  ['exposure above 4', 'rare-lewd-set', { exposure: 5 }],
  ['comfort above 3', 'rare-top', { comfort: 4 }],
  ['beauty above 10', 'rare-top', { beauty: 11 }],
  ['a fractional comfort', 'rare-top', { comfort: 1.5 }],
] as const)('D3_I03 refuses %s', (_name, id, change) => {
  const json = read('items'); expect(() => validateItems(json)).not.toThrow();
  for (const [key, value] of Object.entries(change)) if (value === undefined) delete json.definitions[id][key]; else json.definitions[id][key] = value;
  expect(() => validateItems(json)).toThrow(`items.json#${id}`);
});
it('D3_I04 a work set helps only at a post of its group', () => {
  const posts: Record<string, string[]> = { field: ['farm', 'processor', 'sheep-pasture', 'herb-garden'], labour: ['logging', 'mine', 'quarry'],
    craft: ['workshop', 'weaver', 'smithy'], trade: ['town-market', 'town-hall'], guard: ['watch-house', 'military-barracks'], care: ['hospital', 'drug-store'] };
  const all = Object.values(posts).flat();
  for (const [group, own] of Object.entries(posts)) {
    const set = ITEM_CATALOG[group === 'field' ? 'rare-set' : `rare-${group}-set`];
    const dressed = { ...base }; dressed[set.mainStat!] += 12; dressed[set.secondaryStat!] += 3;
    for (const post of all) expect(effectiveSkills(base, [set], null, post), group + ' at ' + post).toStrictEqual(own.includes(post) ? dressed : base);
    expect(effectiveSkills(base, [set], null)).toStrictEqual(base);
  }
});
it('D3_I05 casual and lewd outfits give no skill, and Player outfits are unchanged', () => {
  for (const post of [undefined, 'farm', 'weaver', 'town-hall']) {
    expect(effectiveSkills(base, worn('common-top-npc', 'common-bottom-npc', 'common-shoes-npc'), null, post)).toStrictEqual(base);
    expect(effectiveSkills(base, worn('epic-lewd-set'), null, post)).toStrictEqual(base);
    expect(effectiveSkills(base, worn('common-set'), null, post)).toStrictEqual({ ...base, management: 16 });
  }
});

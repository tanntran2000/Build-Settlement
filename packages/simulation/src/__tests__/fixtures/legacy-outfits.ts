// The item catalog before P7-DESC D3 added 18 NPC sets and 12 recipes. The Market and
// weekly finds draw from the whole catalog, so older replay pins need the older pool.
const added = /^(common|rare|epic)-(labour|craft|trade|guard|care|lewd)-set$/;
type Module<K extends string> = { default: Record<K, Record<string, unknown>> };

export async function legacyOutfitItems(load: () => Promise<unknown>) {
  const { default: items } = await load() as Module<'definitions'>;
  return { default: { ...items, definitions: Object.fromEntries(Object.entries(items.definitions).filter(([id]) => !added.test(id))) } };
}
export async function legacyOutfitRecipes(load: () => Promise<unknown>) {
  const { default: recipes } = await load() as Module<'recipes'>;
  return { default: { ...recipes, recipes: Object.fromEntries(Object.entries(recipes.recipes).filter(([id]) => !added.test(id.replace('upgrade-', '')))) } };
}

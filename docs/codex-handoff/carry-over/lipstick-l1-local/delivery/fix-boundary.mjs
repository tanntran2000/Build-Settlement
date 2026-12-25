import { edit, note, out } from './edit.mjs';
import { readFileSync, writeFileSync } from 'node:fs';
edit('packages/persistence/src/__tests__/upgrade-v20.test.ts', text => text
  .replace("async load => (await import('../../../simulation/src/__tests__/fixtures/legacy-outfits.js')).legacyOutfitItems(load)", "async load => legacyCatalog(load, 'definitions')")
  .replace("async load => (await import('../../../simulation/src/__tests__/fixtures/legacy-outfits.js')).legacyOutfitRecipes(load)", "async load => legacyCatalog(load, 'recipes')")
  .replace("it('L1.2 builds the four crime fixtures", `// Same historical market pool as the crime witnesses; scoped to this generator only.
async function legacyCatalog(load: () => Promise<unknown>, key: 'definitions' | 'recipes') {
  const { default: data } = await load() as { default: Record<string, Record<string, unknown>> };
  const added = /^(common|rare|epic)-(labour|craft|trade|guard|care|lewd)-set$/;
  return { default: { ...data, [key]: Object.fromEntries(Object.entries(data[key]).filter(([id]) => !added.test(id.replace('upgrade-', '')))) } };
}
it('L1.2 builds the four crime fixtures`));
const script = out+'measure-diff.mjs';
writeFileSync(script,readFileSync(script,'utf8').replaceAll('/\\/fixtures\\//.test(file)', '/\\/fixtures\\/.*\\.json$/.test(file)'));
note('Preflight typecheck found an out-of-root test helper import in the new upgrade-v20 test. Copied the exact existing historic outfit-pool projection into that new test and kept it scoped to the generator; production catalogs and all assertions are unchanged.');

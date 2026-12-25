import { read, write, edit, addImport, out, base, git, note } from './edit.mjs';
import { readFileSync, writeFileSync } from 'node:fs';
for (const file of JSON.parse(readFileSync(out + 'approved-existing-tests.json', 'utf8')).filter(file => file.endsWith('.test.ts'))) {
  const old = read(file), next = old.replaceAll("Omit<core.NpcNtr, 'strayed'>", "Omit<core.NpcNtr, 'strayed' | 'lastSceneWeek' | 'doorstep'>");
  if (next !== old) write(file, next);
}
edit('packages/persistence/src/__tests__/upgrade-v17.test.ts', text => text.replaceAll('encode(next, 20)','encode(next, 21)').replaceAll('encode(state, 20)','encode(state, 21)'));
edit('packages/core/src/ntr/__tests__/npc-ntr-state.test.ts', text => text.replace('expect(condition).toBeDefined();', 'expect(condition).toBeDefined(); withoutV21({ npcs: [oldNpc] });'));
addImport('packages/core/src/ntr/__tests__/npc-ntr-state.test.ts', ['withoutV21']);
edit('packages/persistence/src/__tests__/upgrade-v20.test.ts', text => text.replace("import { expect, it } from 'vitest';", "import { expect, it, vi } from 'vitest';")
  .replace('// Catches destructive upgrade,', "// Crime witnesses predate D3 outfits; preserve that original draw pool while replaying production setup.\nvi.mock('../../../core/src/data/items.json', async load => (await import('../../../simulation/src/__tests__/fixtures/legacy-outfits.js')).legacyOutfitItems(load));\n\n// Catches destructive upgrade,"));
writeFileSync(out + 'catalog-golden-before.json', git(['show', base + ':packages/simulation/src/__tests__/fixtures/catalog-golden.json']));
note('Fixture script starting-state correction: the initial six-writer invocation omitted the three GENERATE_* flags; generate-six-corrected ran with them and passed 47/47. No assertion or product fix. Crime replay uses the same existing legacy-outfit catalog adapter as historical replay pins: v20 crime twins came from the older pool; the unmocked main snapshot remains independently checked.');

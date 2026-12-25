import { edit, addImport, write, read, note } from './edit.mjs';
edit('packages/persistence/src/__tests__/session-records.test.ts', text => text
  .replace("version === 'society-v19')", "version === 'society-v19' || version === 'society-v20')")
  .replace("if (version === 'society-v20')", "if (version === 'society-v21')")
  .replace('road?: unknown }', 'road?: unknown; prints?: unknown; scene?: unknown }')
  .replace('const { purse, needs, actions, road, ...historicalPlayer }', 'const { purse, needs, actions, road, prints, scene, ...historicalPlayer }'));
edit('packages/persistence/src/__tests__/upgrade-v18.test.ts', text => text.replace('...v20Condition(lust) });', '...v20Condition(lust), lipstick: null, prints: [], smearWeek: null });'));
edit('packages/simulation/src/__tests__/npc-interaction-imports.test.ts', text => text
  .replace('envelope(candidate, 20)', 'envelope(candidate, 21)')
  .replace('expect(npc.interaction).toStrictEqual(EMPTY);', 'expect(npc.interaction).toStrictEqual({ ...EMPTY, tsundere: core.drawTsundere(actual.city.world.worldMetadata.worldSeed, npc.character.id) });')
  .replace('const before = JSON.stringify(npc), projected = structuredClone(npc);', 'const oldNpc = withoutV21({ npcs: [structuredClone(npc)] }).npcs[0];\n      const before = JSON.stringify(oldNpc), projected = structuredClone(oldNpc);'));
addImport('packages/simulation/src/__tests__/npc-interaction-imports.test.ts', ['withoutV21']);
// Limit the legacy catalog to its four historical crime witnesses; current imports keep the full catalog.
edit('packages/persistence/src/__tests__/upgrade-v20.test.ts', text => {
  text = text.replace("import { executeCharacterLifeCommand } from '@haven/simulation';\n", '');
  text = text.replace(/\/\/ Crime witnesses predate D3 outfits;[^\n]*\nvi\.mock\([^\n]+\nvi\.mock\([^\n]+\n\n/, '');
  const start = text.indexOf("it('L1.2 builds the four crime fixtures"), end = text.indexOf("it('L1.2 preserves the exact v20 bytes", start);
  let body = text.slice(start,end);
  body = body.replace("twins', () => {", `twins', async () => {
  vi.resetModules();
  vi.doMock('../../../core/src/data/items.json', async load => (await import('../../../simulation/src/__tests__/fixtures/legacy-outfits.js')).legacyOutfitItems(load));
  vi.doMock('../../../core/src/data/recipes.json', async load => (await import('../../../simulation/src/__tests__/fixtures/legacy-outfits.js')).legacyOutfitRecipes(load));
  try {
  const core = await import('@haven/core'), persistence = await import('../index.js');
  const { executeCharacterLifeCommand } = await import('@haven/simulation');`);
  const tail = body.lastIndexOf('});');
  body = body.slice(0,tail) + `  } finally {
    vi.doUnmock('../../../core/src/data/items.json'); vi.doUnmock('../../../core/src/data/recipes.json'); vi.resetModules();
  }
` + body.slice(tail);
  return text.slice(0,start) + body + text.slice(end);
});
// Keep the same 5-second limit and every witness, but make each seed a bounded case under the full parallel suite.
let snapshot = read('packages/simulation/src/__tests__/baseline.test.ts');
const prefix = snapshot.slice(0,snapshot.indexOf("it('L1 keeps"));
write('packages/simulation/src/__tests__/baseline.test.ts', prefix + `const expected = JSON.parse(readFileSync(file, 'utf8')) as { draws: string[]; npcs: string[] };
it.each(Array.from({ length: 200 }, (_, seed) => seed))('L1 keeps shelf, market and actual weekly finds for seed %i across 10 weeks', seed => {
  const draws: string[] = [], state = createSocietyState();
  state.world.worldMetadata.worldSeed = seed; state.society!.items = createItemsState(seed);
  for (let week = 1; week <= 10; week++) {
    state.world.week = week;
    const report = runTileTrialWeek(state);
    draws.push(hash([drawDrugShelf(seed, week), drawItemMarket(seed, week), report.items?.found]));
  }
  expect(draws).toStrictEqual(expected.draws.slice(seed * 10, seed * 10 + 10));
});
it('L1 preserves all old fields of 500 generated NPC keys', () => {
  const npcs: string[] = [];
  for (let i = 0; i < 500; i++) npcs.push(hash(oldNpc(generateNpc(i, 1 + i % 10, ['guild', 'auction-house', 'slave-market'][i % 3] as 'guild', i % 3))));
  expect(npcs).toStrictEqual(expected.npcs);
});
`);
note('First full GREEN run: 31 failures. No existing failure is outside the approved list; failures.mjs initially mislabelled the newly moved baseline as an existing file. Sources: version dispatch in the all-archives loop, historical player projection, current condition default, old-field byte-count projections, current envelope 20, scoped legacy catalog, and the 5s aggregate baseline timeout. Baseline is now 200 seed cases plus one 500-NPC case; witness count/values and the default timeout are unchanged. Crime fixtures themselves already compare equal; their legacy catalog is now scoped to that one test.');

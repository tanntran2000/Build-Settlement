import { edit, addImport, write, read, cwd, note } from './edit.mjs';
import { mkdirSync } from 'node:fs';
edit('packages/core/src/__tests__/catalog-data.test.ts', text => text.replace('35a66a6edfcfefda220595104d352406842383abb3507ff976c3453b7dd82780','1ceee8c744fb974dc3a99a8bd12813280c9ea15da3f25e87abd4a702e973c4b5'));
edit('packages/core/src/interaction/__tests__/npc-interaction-data.test.ts', text => text.replace('expect(Reflect.get(second, \'interaction\')).toStrictEqual(EMPTY_INTERACTION);', "expect(Reflect.get(second, 'interaction')).toStrictEqual({ ...EMPTY_INTERACTION, tsundere: core.drawTsundere(42, second.character.id) });"));
edit('packages/persistence/src/__tests__/upgrade-v18.test.ts', text => text
  .replaceAll('encode(loaded.state, 20)', 'encode(loaded.state, 21)').replaceAll('encode(current, 20)', 'encode(current, 21)')
  .replace('withV20City(wanted.state.city);', 'withV20City(wanted.state.city); withV21(wanted.state);')
  .replace("Omit<core.NpcNtr, 'strayed'>", "Omit<core.NpcNtr, 'strayed' | 'lastSceneWeek' | 'doorstep'>"));
edit('packages/persistence/src/__tests__/upgrade-v19.test.ts', text => text
  .replace("'berserkUntil', 'bookWeek'];", "'berserkUntil', 'bookWeek', 'lipstick', 'prints', 'smearWeek'];")
  .replaceAll(', 20)', ', 21)').replace('slice(-7)', 'slice(-10)')
  .replace('...v20Condition(npc.life.lust) });', '...v20Condition(npc.life.lust), lipstick: null, prints: [], smearWeek: null });')
  .replace('delete items.drugShelf;', 'if (life) withoutV21(next.state); delete items.drugShelf;'));
edit('packages/ui/src/__tests__/v18-load.test.ts', text => text.replaceAll("? 20 :", "? 21 :").replace('text(bad, 20)', 'text(bad, 21)'));
// A current fixture is distinct from the frozen migration input.
edit('packages/simulation/src/__tests__/catalog-golden.test.ts', text => text
  .replace("import { readFileSync } from 'node:fs';", "import { readFileSync, writeFileSync } from 'node:fs';")
  .replace('const golden = JSON.parse(', "if (process.env.GENERATE_LIPSTICK_GOLDEN === '1') writeFileSync(new URL('./fixtures/catalog-golden.json', import.meta.url), JSON.stringify(CATALOG_SEEDS.map(runCatalogScenario), null, 2) + '\\n');\nconst golden = JSON.parse("));
for (const file of ['tests/e2e/mansion-rooms.spec.ts','tests/e2e/society.spec.ts','tests/e2e/tile-save.spec.ts','tests/e2e/world-session.spec.ts']) edit(file, text => text
  .replaceAll('tile-society-20','tile-society-21').replaceAll('society-v20/', 'society-v21/')
  .replace('delete value.player.road;', 'delete value.player.road; delete value.player.prints; delete value.player.scene;')
  .replace('...v20Condition(npc.life.lust) }', '...v20Condition(npc.life.lust), lipstick: null, prints: [], smearWeek: null }'));
// The v14 re-read fixture regenerates its trait through the same independent salt.
edit('tests/e2e/mansion-rooms.spec.ts', text => text.replace("import { v20Condition }", "import { v20Condition, withV21 }")
  .replace("expect(loaded.npcs).toEqual(state.npcs.map(npc =>", "expect(loaded.npcs).toEqual(withV21({ ...state, npcs: state.npcs.map(npc =>")
  .replace('smearWeek: null } })));', 'smearWeek: null } })) }).npcs);'));
mkdirSync(cwd + '/packages/persistence/src/__tests__/fixtures/society-v21', { recursive: true });
// These four witnesses replay the original production setup and verify the actual End Week event.
edit('packages/persistence/src/__tests__/upgrade-v20.test.ts', text => text.replace("import * as persistence from '../index.js';", "import * as persistence from '../index.js';\nimport { executeCharacterLifeCommand } from '@haven/simulation';") + `

it('L1.2 builds the four crime fixtures through production commands and preserves their v20 twins', () => {
  const folder = new URL('./fixtures/', import.meta.url);
  for (const name of ['robbery', 'raid', 'wound', 'death'] as const) {
    const old = JSON.parse(readFileSync(new URL('society-v20/life-crime-' + name + '.json', folder), 'utf8'));
    const made = core.createCharacterLifeSession(20261028, { ...structuredClone(core.DEFAULT_PLAYER_DRAFT), currentName: 'Synthetic Keeper' });
    if (!made.success) throw Error(made.error.message);
    let state = made.value;
    if (name === 'raid') for (const command of [{ type: 'BUILD', typeId: 'military-barracks', tileId: 'service-1' }, { type: 'SET_WORKERS', tileId: 'service-1', workers: 3 }]) {
      const result = executeCharacterLifeCommand(state, { ...command, expectedRevision: state.city.revision });
      if (!result.success) throw Error(result.error.message); state = result.next;
    }
    state.city.society!.order.crime = name === 'death' ? 100 : name === 'wound' ? 80 : 60;
    state.city.society!.order.security = 0;
    state.city.world.worldMetadata.worldSeed = old.state.city.world.worldMetadata.worldSeed;
    // The C1 shelf was added to these archived seeds at migration time.
    state.city.society!.items.drugShelf = core.drawDrugShelf(state.city.world.worldMetadata.worldSeed, state.city.world.week);
    const resolved = executeCharacterLifeCommand(state, { type: 'END_WEEK', expectedRevision: state.city.revision, expectedWeek: state.city.world.week });
    expect(resolved.success).toBe(true); if (!resolved.success) throw Error(resolved.error.message);
    const event = resolved.report!.crimeEvent!.event;
    expect(name === 'wound' ? event?.outcome === 'wounded' : name === 'death' ? event?.outcome === 'killed' : event?.kind === name).toBe(true);
    expect(removeNew(state)).toStrictEqual(old.state);
    const saved = persistence.serializeCharacterLifeSave(state); if (!saved.success) throw Error(saved.error.message);
    const file = new URL('society-v21/life-crime-' + name + '.json', folder);
    if (process.env.GENERATE_LIPSTICK_FIXTURES === '1') writeFileSync(file, saved.text);
    expect(saved.text).toBe(readFileSync(file, 'utf8'));
  }
});
it('L1.2 preserves the exact v20 bytes of all ten new v21 fixtures after removing only L1 fields and ruleset', () => {
  const folder = new URL('./fixtures/', import.meta.url);
  const names = readdirSync(new URL('society-v20/', folder)).sort();
  expect(readdirSync(new URL('society-v21/', folder)).sort()).toStrictEqual(names);
  for (const name of names) {
    const old = readFileSync(new URL('society-v20/' + name, folder), 'utf8');
    const next = JSON.parse(readFileSync(new URL('society-v21/' + name, folder), 'utf8'));
    if (name === 'new-game.json') { next.rulesetId = next.state.society.rulesetId = 'tile-society-20'; }
    else { next.cityRulesetId = 'tile-society-20'; next.state = removeNew(next.state); }
    expect(JSON.stringify(next), name).toBe(old);
  }
});
`);
note('All existing edits are restricted to the approved 56 unit files, 3 helpers, and 4 browser specs. Existing fixture-generation commands now write v21 only; no archive rewrite. New regression cases will verify every v20 twin byte-for-byte.');

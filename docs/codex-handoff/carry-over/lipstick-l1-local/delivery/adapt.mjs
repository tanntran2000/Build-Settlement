import { createRequire } from 'node:module';
import { readFileSync } from 'node:fs';
import { cwd, out, read, write, edit, addImport, note } from './edit.mjs';
const require = createRequire(import.meta.url), ts = require(cwd + '/node_modules/typescript');
const approved = JSON.parse(readFileSync(out + 'approved-existing-tests.json', 'utf8'));
// Exact historical/current adapters; do not change the meaning of the v20 helpers.
edit('packages/core/src/__tests__/helpers/npcs.ts', text => "import { drawTsundere } from '../../lipstick/catalog.js';\n" + text + `

// L1 fields only. Both adapters own the supplied test copy; historical archives stay frozen.
type LipstickState = { city: City; npcs?: unknown[]; player?: object };
type LipstickNpc = { character: { id: string }; condition?: object; interaction?: object; ntr?: object };
export function withV21<T extends LipstickState>(state: T): T {
  for (const npc of (state.npcs ?? []) as LipstickNpc[]) {
    if (npc.condition) Object.assign(npc.condition, { lipstick: null, prints: [], smearWeek: null });
    if (npc.interaction) Object.assign(npc.interaction, { tsundere: drawTsundere(state.city.world.worldMetadata.worldSeed, npc.character.id), noticed: null });
    if (npc.ntr) Object.assign(npc.ntr, { lastSceneWeek: null, doorstep: null });
  }
  if (state.player) Object.assign(state.player, { prints: [], scene: null });
  return state;
}
export function withoutV21<T extends { npcs?: unknown[]; player?: object }>(state: T): T {
  for (const npc of (state.npcs ?? []) as LipstickNpc[]) {
    if (npc.condition) for (const key of ['lipstick', 'prints', 'smearWeek']) Reflect.deleteProperty(npc.condition, key);
    if (npc.interaction) for (const key of ['tsundere', 'noticed']) Reflect.deleteProperty(npc.interaction, key);
    if (npc.ntr) for (const key of ['lastSceneWeek', 'doorstep']) Reflect.deleteProperty(npc.ntr, key);
  }
  if (state.player) for (const key of ['prints', 'scene']) Reflect.deleteProperty(state.player, key);
  return state;
}
`);
const unit = approved.filter(file => file.endsWith('.test.ts'));
for (const file of unit) {
  let text = read(file).replaceAll('tile-society-20', 'tile-society-21').replaceAll('society-v20/', 'society-v21/');
  text = text.replaceAll("['character', 'profile', 'purse', 'needs', 'actions', 'road']", "['character', 'profile', 'purse', 'needs', 'actions', 'road', 'prints', 'scene']");
  const source = ts.createSourceFile(file, text, ts.ScriptTarget.Latest, true), inserts = [], imports = new Set();
  const insert = (at, value) => inserts.push({ at, value });
  function walk(node) {
    if (ts.isCallExpression(node) && ts.isIdentifier(node.expression) && node.arguments.length === 1) {
      if (node.expression.text === 'withV20') { insert(node.getStart(source), 'withV21('); insert(node.end, ')'); imports.add('withV21'); }
      if (node.expression.text === 'withoutV20') { insert(node.arguments[0].getStart(source), 'withoutV21('); insert(node.arguments[0].end, ')'); imports.add('withoutV21'); }
    }
    if (ts.isObjectLiteralExpression(node)) {
      const names = new Set(node.properties.flatMap(prop => prop.name && (ts.isIdentifier(prop.name) || ts.isStringLiteral(prop.name)) ? [prop.name.text] : []));
      const has = (...keys) => keys.every(key => names.has(key));
      let fields = '';
      if (has('parts','marks','perfume','bookWeek','gear','doses') && !names.has('lipstick')) fields = 'lipstick: null, prints: [], smearWeek: null';
      else if (has('weeksNeglected','consentLocked','lastActionWeek','lastRefusedWeek') && !names.has('tsundere')) fields = 'tsundere: false, noticed: null';
      else if (has('lanes','regulars','sharing','lastTier','strayed') && !names.has('lastSceneWeek')) fields = 'lastSceneWeek: null, doorstep: null';
      else if (has('character','profile','purse','needs','actions','road') && !names.has('prints')) fields = 'prints: [], scene: null';
      if (fields) { const prefix = text.slice(node.getStart(source), node.end - 1).trimEnd(); insert(node.end - 1, (prefix.endsWith(',') ? ' ' : ', ') + fields + ' '); }
    }
    // Sources projected from current factories must drop L1 fields before an older version label.
    if (ts.isFunctionDeclaration(node) && node.name && node.body && ['source','old','occupiedV14','v15','v16','stripD1'].includes(node.name.text) && /tile-society-(?:1[4-9]|\$|' \+ version)/.test(node.body.getText(source))) {
      const returns = node.body.statements.filter(stmt => ts.isReturnStatement(stmt) && stmt.expression && ts.isIdentifier(stmt.expression));
      for (const statement of returns) { insert(statement.expression.getStart(source), 'withoutV21('); insert(statement.expression.end, ')'); imports.add('withoutV21'); }
    }
    ts.forEachChild(node, walk);
  }
  walk(source);
  for (const { at, value } of inserts.sort((a,b) => b.at-a.at)) text = text.slice(0, at) + value + text.slice(at);
  if (text !== read(file)) write(file, text);
  if (imports.size) addImport(file, [...imports]);
}
// Direct current literals and projections not expressed through withV20.
edit('packages/core/src/condition/__tests__/npc-condition-state.test.ts', text => text
  .replace("Omit<core.NpcNtr, 'strayed'>", "Omit<core.NpcNtr, 'strayed' | 'lastSceneWeek' | 'doorstep'>")
  .replace("[...Object.keys(row.result.npc.ntr), 'strayed']", "[...Object.keys(row.result.npc.ntr), 'strayed', 'lastSceneWeek', 'doorstep']")
  .replace('Reflect.deleteProperty(projected.npc,', 'withoutV21({ npcs: [projected.npc] }); Reflect.deleteProperty(projected.npc,')
  .replace('  expect(core.isCharacterLifeSessionState(state)).toBe(true);', '  withV21(state); expect(core.isCharacterLifeSessionState(state)).toBe(true);'));
addImport('packages/core/src/condition/__tests__/npc-condition-state.test.ts', ['withV21','withoutV21']);
edit('packages/core/src/bonds/__tests__/npc-bonds-state.test.ts', text => text.replace('const legacy = structuredClone(made);', 'const legacy = structuredClone(made); withoutV21({ npcs: [legacy.npc] });'));
addImport('packages/core/src/bonds/__tests__/npc-bonds-state.test.ts', ['withoutV21']);
edit('packages/core/src/world/__tests__/npc-figure.test.ts', text => text.replace('const { parts, marks, perfume, surgeryWeek, basics } = npc.condition;', 'const { parts, marks, perfume, surgeryWeek, basics } = npc.condition;\n      withoutV21({ npcs: [npc] });'));
addImport('packages/core/src/world/__tests__/npc-figure.test.ts', ['withoutV21']);
edit('packages/core/src/world/__tests__/npc-generator.test.ts', text => text.replace('lastRefusedWeek: null , tsundere: false, noticed: null', 'lastRefusedWeek: null , tsundere: core.drawTsundere(seed, id), noticed: null'));
edit('packages/core/src/interaction/__tests__/npc-interaction-data.test.ts', text => text
  .replace('toStrictEqual(EMPTY_INTERACTION);', "toStrictEqual({ ...EMPTY_INTERACTION, tsundere: core.drawTsundere(42, first.character.id) });"));
edit('packages/core/src/ntr/__tests__/npc-ntr-state.test.ts', text => text.replace('lastTier: string; strayed: boolean;', "lastTier: string; strayed: boolean; lastSceneWeek: number | null; doorstep: core.NpcNtr['doorstep'];"));
// Preserve every old guard check and independently validate the added condition fields.
edit('packages/simulation/src/__tests__/guard-bot/properties.ts', text => text
  .replace("'loveGain', 'berserkUntil', 'bookWeek']", "'loveGain', 'berserkUntil', 'bookWeek', 'lipstick', 'prints', 'smearWeek']")
  .replace("    if (!keys(raw.gear,", `    const colours = ['lychee', 'cherry', 'strawberry', 'peach', 'grape', 'blackberry'];
    if (!(raw.smearWeek === null || raw.smearWeek === week) ||
        !(raw.lipstick === null || keys(raw.lipstick, ['colour', 'untilWeek']) && colours.includes(raw.lipstick.colour as string) && integer(raw.lipstick.untilWeek, week))) return false;
    const prints = raw.prints;
    if (!Array.isArray(prints) || Object.getPrototypeOf(prints) !== Array.prototype || prints.length > 6 || Reflect.ownKeys(prints).length !== prints.length + 1) return false;
    for (let i = 0; i < prints.length; i++) {
      const entry = Object.getOwnPropertyDescriptor(prints, String(i));
      if (!entry?.enumerable || !('value' in entry) || !keys(entry.value, ['from', 'name', 'colour', 'region', 'untilWeek'])) return false;
      const print = entry.value;
      if (![print.from, print.name].every(value => typeof value === 'string' && value.length > 0 && value.length <= 64 && value.trim() === value) ||
          !colours.includes(print.colour as string) || !['hand', 'mouth', 'breast', 'ass', 'armpit', 'belly', 'leg'].includes(print.region as string) || !integer(print.untilWeek, week)) return false;
    }
    if (!keys(raw.gear,`)
  .replace('      const planned = ntr.planned;', `      if (!(ntr.lastSceneWeek === null || count(ntr.lastSceneWeek) && ntr.lastSceneWeek >= 1 && ntr.lastSceneWeek <= week) ||
          ntr.doorstep !== null && (ntr.doorstep.week !== week - 1 || week < 2 || !laneIds.includes(ntr.doorstep.laneId) ||
            !(ntr.doorstep.colour === null || ['lychee', 'cherry', 'strawberry', 'peach', 'grape', 'blackberry'].includes(ntr.doorstep.colour)))) return invalid();
      const planned = ntr.planned;`));
edit('packages/simulation/src/__tests__/fixtures/p7e-e2-path-diff.ts', text => text
  .replace('assert(state.city?.society); Reflect.set', 'assert(state.city?.society); withoutV21(state); Reflect.set'));
addImport('packages/simulation/src/__tests__/fixtures/p7e-e2-path-diff.ts', ['withoutV21']);
note('Script correction: preserve existing BOM status in edit.mjs rather than rejecting an unchanged historical BOM in session-records.ts. No new BOM or EOF delta is permitted. Path glob in a read command was corrected using rg -g.');

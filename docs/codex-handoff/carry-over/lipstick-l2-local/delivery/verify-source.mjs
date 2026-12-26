import { readFileSync, readdirSync } from 'node:fs';
import { join, basename, dirname, resolve } from 'node:path';
import { createRequire } from 'node:module';
import { spawnSync } from 'node:child_process';
const repo = 'C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p6c-c1', require = createRequire(repo + '/package.json'), ts = require('typescript');
const diff = spawnSync('git', ['diff', '--name-only', '73487163', 'HEAD'], { cwd: repo, shell: false, encoding: 'utf8' });
if (diff.status) throw Error(diff.stderr);
const changed = diff.stdout.trim().split('\n');
const allowedCore = new Set(['condition/rules.ts', 'index.ts', 'interaction/rules.ts', 'interaction/types.ts', 'lipstick/rules.ts', 'data/npc-lipstick-text.json']);
const allowedSim = new Set(['character-life-command.ts', 'household-week.ts', 'item-command.ts', 'mansion-command.ts', 'npc-acquisition.ts', 'npc-basics-command.ts', 'npc-body-week.ts', 'npc-bonds-week.ts', 'npc-care-command.ts', 'npc-gift-command.ts', 'npc-interaction-command.ts', 'npc-interaction-week.ts', 'npc-lipstick-command.ts', 'npc-ntr-command.ts', 'npc-ntr-week.ts', 'npc-secret-command.ts']);
const allowedTests = new Set(['guard-bot/commands.ts', 'guard-bot/properties.ts', 'guard-bot.test.ts', 'guard-bot-self.test.ts', 'npc-gift-command.test.ts', 'lipstick-colours.test.ts', 'lipstick-fixture.ts', 'lipstick-guard.test.ts', 'lipstick-prints.test.ts', 'lipstick-scene-block.test.ts', 'lipstick-scene-lifecycle.test.ts', 'lipstick-scenes.test.ts']);
for (const path of changed) {
  const ok = path.startsWith('packages/core/src/') ? allowedCore.has(path.slice(18)) : path.startsWith('packages/simulation/src/__tests__/') ? allowedTests.has(path.slice(34)) : path.startsWith('packages/simulation/src/') && allowedSim.has(path.slice(24));
  if (!ok) throw Error('File outside approved scope: ' + path);
  if (path.startsWith('packages/simulation/src/') && !path.includes('/__tests__/')) {
    const text = readFileSync(join(repo, path), 'utf8');
    if ([...text.matchAll(/from ['"]@haven\/core['"]/g)].length > 1) throw Error('Duplicate core imports: ' + path);
    if (/import.*SCENE_OPEN.*npc-lipstick-command/.test(text)) throw Error('SCENE_OPEN still comes from a command: ' + path);
  }
}
const root = repo + '/packages/simulation/src', graph = new Map();
for (const name of readdirSync(root).filter(n => n.endsWith('.ts'))) {
  const path = resolve(root, name), source = ts.createSourceFile(path, readFileSync(path, 'utf8'), ts.ScriptTarget.Latest, true), edges = [];
  for (const node of source.statements) if (ts.isImportDeclaration(node) && ts.isStringLiteral(node.moduleSpecifier)) {
    const clause = node.importClause, bindings = clause?.namedBindings;
    if (clause?.isTypeOnly || bindings && ts.isNamedImports(bindings) && bindings.elements.every(n => n.isTypeOnly)) continue;
    const spec = node.moduleSpecifier.text;
    if (spec.startsWith('./')) edges.push(resolve(dirname(path), spec.replace(/\.js$/, '.ts')));
  }
  graph.set(path, edges);
}
const visited = new Set(), stack = [], active = new Set(), cycles = [];
function walk(path) {
  if (active.has(path)) { const cycle = [...stack.slice(stack.indexOf(path)), path]; if (cycle.some(p => /-command\.ts$|npc-acquisition\.ts$/.test(p))) cycles.push(cycle.map(p => basename(p))); return; }
  if (visited.has(path)) return; visited.add(path); active.add(path); stack.push(path);
  for (const edge of graph.get(path) ?? []) walk(edge);
  stack.pop(); active.delete(path);
}
for (const path of graph.keys()) walk(path);
if (cycles.length) throw Error('Runtime command import cycles: ' + JSON.stringify(cycles));
const rules = readFileSync(repo + '/packages/core/src/lipstick/rules.ts', 'utf8');
if (!rules.includes('export const SCENE_OPEN')) throw Error('Missing core SCENE_OPEN');
const data = JSON.parse(readFileSync(repo + '/packages/core/src/data/npc-lipstick.json', 'utf8'));
if (data.scene.enabled !== false) throw Error('Shipped scene switch must stay false.');
console.log(JSON.stringify({ changedFiles: changed.length, approvedScope: true, duplicateCoreImports: 0, runtimeCommandCycles: [], shippedSceneEnabled: false }));

const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const { spawnSync } = require('node:child_process');
const root = process.argv[2], out = __dirname;
const base = 'b8a2b5a38ed1a0c9625798bfe205a02992ff04a3';
const indexFile = path.join(out, '.trial-index');
function git(args, env = {}) {
  const result = spawnSync('git', args, {cwd: root, shell: false, env: {...process.env, ...env}, maxBuffer: 64 * 1024 * 1024});
  if (result.status !== 0) throw Error(result.stderr.toString());
  return result.stdout;
}
if (git(['rev-parse', 'HEAD']).toString().trim() !== base) throw Error('Wrong HEAD');
const tracked = git(['diff', '--name-only', base]).toString().trim().split('\n').filter(Boolean);
const added = git(['ls-files', '--others', '--exclude-standard']).toString().trim().split('\n').filter(Boolean);
const env = {GIT_INDEX_FILE: indexFile};
git(['read-tree', base], env);
git(['add', '--', ...tracked, ...added], env);
const tree = git(['write-tree'], env).toString().trim();
const patch = git(['diff', '--cached', '--binary', '--full-index', base], env);
fs.writeFileSync(path.join(out, 'trial.patch'), patch);
fs.writeFileSync(path.join(out, 'tree.txt'), `Status: HOLD — incomplete H1 trial\nBase: ${base}\nBase tree: 95d9a2a3856bd8a6e1a9aee50a099aa5fc2082c9\nTrial tree: ${tree}\nPatch SHA256: ${crypto.createHash('sha256').update(patch).digest('hex')}\nNo commit was created.\n`);
const rows = git(['diff', '--cached', '--numstat', base], env).toString().trim().split('\n').filter(Boolean).map(line => {
  const [plus, minus, file] = line.split('\t');
  return {file, added: +plus, removed: +minus, slice: file.includes('packages/simulation/') ? 'H1.2–H1.5 (tests only)' : 'H1.1',
    excluded: file.endsWith('.json') || file.includes('/fixtures/')};
});
const sizes = Object.fromEntries(['H1.1', 'H1.2–H1.5 (tests only)'].map(slice => [slice, rows.filter(r => r.slice === slice && !r.excluded).reduce((n, r) => n + r.added + r.removed, 0)]));
const info = {status: 'HOLD', tree, base, tracked, added, sizes, totalWithoutFixturesOrJson: Object.values(sizes).reduce((a, b) => a + b, 0), rows};
fs.writeFileSync(path.join(out, 'trial-inventory.json'), JSON.stringify(info, null, 2) + '\n');
for (const file of added.filter(file => file.includes('/__tests__/'))) {
  const dest = path.join(out, 'new-tests', file); fs.mkdirSync(path.dirname(dest), {recursive: true});
  fs.copyFileSync(path.join(root, file), dest);
}
for (const file of added.filter(file => file.endsWith('.json'))) {
  const dest = path.join(out, 'data', path.basename(file)); fs.mkdirSync(path.dirname(dest), {recursive: true});
  fs.copyFileSync(path.join(root, file), dest);
}
const excerpts = [
  ['packages/core/src/world/npc-generator.ts', [[107, 134]]],
  ['packages/core/src/world/npc.ts', [[43, 53], [85, 100]]],
  ['packages/core/src/world/npc-household.ts', [[45, 63]]],
  ['packages/core/src/world/npc-price.ts', [[1, 26]]],
  ['packages/core/src/trial/acquisition-replay.ts', [[60, 91], [110, 146]]],
  ['packages/core/src/interaction/invariants.ts', [[29, 53]]],
  ['packages/simulation/src/character-life-command.ts', [[162, 190], [220, 226]]],
  ['packages/simulation/src/npc-interaction-week.ts', [[12, 34], [99, 111]]],
  ['packages/simulation/src/character-life-observation.ts', [[112, 139]]],
  ['packages/ui/src/acquisition-view.ts', [[10, 24], [85, 90]]],
];
let proof = `Source proof from main base ${base}\nNo line below comes from the trial.\n`;
for (const [file, ranges] of excerpts) {
  const lines = git(['show', base + ':' + file]).toString('utf8').split('\n');
  proof += '\n' + file + '\n';
  for (const [first, last] of ranges) for (let line = first; line <= Math.min(last, lines.length); line++) proof += `${line}: ${lines[line - 1]}\n`;
}
fs.writeFileSync(path.join(out, 'main-source-proof.txt'), proof);
for (const [kind, file] of [['plan', 'docs/superpowers/plans/2026-12-27-p7h-wandering-women.md'], ['spec', 'docs/superpowers/specs/2026-12-27-p7h-wandering-women-design.md']])
  fs.writeFileSync(path.join(out, 'approved-' + kind + '.md'), git(['show', '43da815647106b6353bc34624023ee5ad24b1a2b:' + file]));
fs.unlinkSync(indexFile);
console.log(JSON.stringify({tree, sizes, totalWithoutFixturesOrJson: info.totalWithoutFixturesOrJson, tracked: tracked.length, added: added.length}));

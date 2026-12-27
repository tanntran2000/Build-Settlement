const fs = require('node:fs'), path = require('node:path'), assert = require('node:assert/strict'), { spawnSync } = require('node:child_process');
const root = process.argv[2], out = __dirname;
function git(args) { const r = spawnSync('git', args, { cwd: root, shell: false, encoding: 'utf8', maxBuffer: 16 * 1024 * 1024 }); assert.equal(r.status, 0, r.stderr); return r.stdout.trim(); }
const scope = JSON.parse(fs.readFileSync(path.join(out, 'scope.json'), 'utf8'));
const head = git(['rev-parse', 'HEAD']), tree = git(['rev-parse', 'HEAD^{tree}']);
assert.equal(head, JSON.parse(fs.readFileSync(path.join(out, 'green-commit.json'), 'utf8')).commit); assert.equal(git(['status', '--porcelain']), '');
scope.allowed = [...scope.product, ...scope.tests];
const rows = git(['diff', '--numstat', scope.start + '..HEAD']).split('\n').map(line => { const [a, d, file] = line.split('\t'); return { file, added: +a, removed: +d }; });
for (const row of rows) assert(scope.allowed.includes(row.file), 'Out of scope: ' + row.file);
assert(!rows.some(r => r.file === 'packages/simulation/src/npc-wander-week.ts'));
const branchRows = git(['diff', '--numstat', scope.mainBase + '..HEAD']).split('\n').map(line => { const [a, d, file] = line.split('\t'); return { file, added: +a, removed: +d }; });
const changedLines = branchRows.filter(r => !r.file.endsWith('.json') && !r.file.includes('/fixtures/')).reduce((n, r) => n + r.added + r.removed, 0);
assert(changedLines <= 2400, 'Size stop: ' + changedLines);
const commits = git(['log', '--reverse', '--format=%H %s', scope.start + '..HEAD']).split('\n');
fs.writeFileSync(path.join(out, 'head.json'), JSON.stringify({ base: scope.mainBase, start: scope.start, head, tree, plan: scope.plan,
  changedLines, fixLinesWithoutJson: rows.filter(r => !r.file.endsWith('.json')).reduce((n, r) => n + r.added + r.removed, 0), rows, branchRows, commits }, null, 2) + '\n');
const steps = [['git', 'diff', '--check', 'origin/main...HEAD'], ['npm', 'run', 'lint'], ['npm', 'run', 'typecheck'], ['npm', 'run', 'check:architecture'],
  ['npm', 'run', 'test:architecture'], ['npm', 'test', '--', '--reporter=default', '--reporter=json', '--outputFile=' + path.join(out, 'unit.raw.json')], ['npm', 'run', 'build']];
const results = [];
for (const [index, args] of steps.entries()) {
  assert.equal(git(['rev-parse', 'HEAD']), head); assert.equal(git(['status', '--porcelain']), ''); const start = new Date().toISOString();
  const r = spawnSync(process.execPath, [path.join(out, 'run.cjs'), root, 'gate-' + (index + 1), ...args], { cwd: root, shell: false, encoding: 'utf8', maxBuffer: 32 * 1024 * 1024 });
  process.stdout.write(r.stdout); process.stderr.write(r.stderr);
  results.push({ gate: index + 1, command: args.map(v => v.startsWith('--outputFile=') ? '--outputFile=<packet>/unit.raw.json' : v).join(' '), utc: start, exit: r.status });
  fs.writeFileSync(path.join(out, 'gates.json'), JSON.stringify({ head, tree, results, complete: results.length === 7 && results.every(r => r.exit === 0), localSmoke: 'Not run, as explicitly instructed' }, null, 2) + '\n');
  if (r.status !== 0) process.exit(r.status ?? 1);
}
assert.equal(git(['status', '--porcelain']), ''); console.log('All seven gates passed at ' + head);

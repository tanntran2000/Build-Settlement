const fs = require('node:fs'), path = require('node:path'), assert = require('node:assert/strict');
const { spawnSync } = require('node:child_process');
const [root, mode] = process.argv.slice(2), out = __dirname;
const scope = JSON.parse(fs.readFileSync(path.join(out, 'scope.json'), 'utf8'));
function git(args) { const r = spawnSync('git', args, { cwd: root, shell: false, encoding: 'utf8', maxBuffer: 16 * 1024 * 1024 }); assert.equal(r.status, 0, r.stderr); return r.stdout.trim(); }
assert.equal(git(['branch', '--show-current']), 'feat/wander-rules');
const files = git(['diff', '--name-only']).split('\n').filter(Boolean);
assert(files.length > 0); assert.equal(git(['diff', '--cached', '--name-only']), '');
for (const file of files) assert(scope.allowed.includes(file), 'Out of scope: ' + file);
if (mode === 'red') {
  assert.equal(git(['rev-parse', 'HEAD']), scope.start);
  for (const file of files) assert(file.includes('/__tests__/'), 'RED product edit: ' + file);
  const result = JSON.parse(fs.readFileSync(path.join(out, 'r2-red.raw.json'), 'utf8'));
  assert.equal(result.numTotalTests, 221); assert.equal(result.numFailedTests, 49);
  const two = result.testResults.flatMap(f => f.assertionResults).find(t => t.fullName.includes('opens two per-woman cards'));
  assert.equal(two.status, 'passed');
} else if (mode !== 'green') throw Error('Unknown checkpoint mode');
git(['diff', '--check']); git(['add', '--', ...files]);
git(['commit', '-m', mode === 'red' ? 'test: edited saves of wandering women (H1 fix-1)' : "fix: wandering women agree with the week's log"]);
const data = { mode, commit: git(['rev-parse', 'HEAD']), tree: git(['rev-parse', 'HEAD^{tree}']), files, utc: new Date().toISOString() };
fs.writeFileSync(path.join(out, mode + '-commit.json'), JSON.stringify(data, null, 2) + '\n');
assert.equal(git(['status', '--porcelain']), ''); console.log(JSON.stringify(data));

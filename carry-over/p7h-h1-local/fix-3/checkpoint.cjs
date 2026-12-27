const fs = require('node:fs'), path = require('node:path'), assert = require('node:assert/strict'), { spawnSync } = require('node:child_process');
const [root, mode] = process.argv.slice(2), out = __dirname, scope = JSON.parse(fs.readFileSync(path.join(out, 'scope.json'), 'utf8'));
function git(args) { const r = spawnSync('git', args, { cwd: root, shell: false, encoding: 'utf8', maxBuffer: 16 * 1024 * 1024 }); assert.equal(r.status, 0, r.stderr); return r.stdout.trim(); }
assert.equal(git(['branch', '--show-current']), 'feat/wander-rules'); assert.equal(git(['diff', '--cached', '--name-only']), '');
const files = git(['diff', '--name-only']).split('\n').filter(Boolean); assert(files.length);
for (const file of files) assert((mode === 'red' ? scope.tests : scope.product).includes(file), file);
if (mode === 'red') {
  assert.equal(git(['rev-parse', 'HEAD']), scope.start);
  const red = JSON.parse(fs.readFileSync(path.join(out, 'red.raw.json'), 'utf8')); assert.equal(red.numTotalTests, 66); assert.equal(red.numFailedTests, 6);
} else if (mode === 'green') {
  const green = JSON.parse(fs.readFileSync(path.join(out, 'green.raw.json'), 'utf8')); assert.equal(green.numTotalTests, 66); assert.equal(green.numFailedTests, 0);
  assert(fs.readFileSync(path.join(out, 'green-typecheck.txt'), 'utf8').includes('Exit: 0'));
  assert.equal((git(['diff', '--unified=0']).match(/^\+.*Math\.min\(Number\.MAX_SAFE_INTEGER/gm) ?? []).length, 5);
} else throw Error('Unknown checkpoint mode');
git(['diff', '--check']); git(['add', '--', ...files]);
git(['commit', '-m', mode === 'red' ? 'test: deadlines at the end of the number range (H1 fix-3)' : 'fix: cap wander deadlines at the last safe week']);
const data = { mode, commit: git(['rev-parse', 'HEAD']), tree: git(['rev-parse', 'HEAD^{tree}']), files, utc: new Date().toISOString() };
fs.writeFileSync(path.join(out, mode + '-commit.json'), JSON.stringify(data, null, 2) + '\n'); assert.equal(git(['status', '--porcelain']), ''); console.log(JSON.stringify(data));

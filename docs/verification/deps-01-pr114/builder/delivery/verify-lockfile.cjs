const fs = require('node:fs');
const cp = require('node:child_process');
const assert = require('node:assert/strict');
const cwd = 'C:/Users/Admin/.t3/worktrees/Build-Settlement/qa-g6-closeout-01';
const git = (...args) => cp.execFileSync('git', args, { cwd, encoding: 'utf8' }).trim();
const beforeText = cp.execFileSync('git', ['show', '3c956f790bfd2e16ddfb5e8cf8cfba616b5cdaa9:package-lock.json'], { cwd, encoding: 'utf8' });
const afterText = fs.readFileSync(cwd + '/package-lock.json', 'utf8');
const before = JSON.parse(beforeText);
const after = JSON.parse(afterText);
const entry = 'node_modules/cross-spawn';
assert.equal(before.packages[entry].version, '7.0.6');
assert.equal(after.packages[entry].version, '7.1.2');
assert.equal(after.packages[entry].resolved, 'https://registry.npmjs.org/cross-spawn/-/cross-spawn-7.1.2.tgz');
assert.match(after.packages[entry].integrity, /^sha512-/);
for (const key of ['version', 'resolved', 'integrity']) {
  assert.notEqual(before.packages[entry][key], after.packages[entry][key]);
  before.packages[entry][key] = after.packages[entry][key];
}
assert.deepEqual(before, after);
assert.equal(git('diff', '--name-only', '3c956f790bfd2e16ddfb5e8cf8cfba616b5cdaa9'), 'package-lock.json');
assert.equal(git('diff', '--numstat', '3c956f790bfd2e16ddfb5e8cf8cfba616b5cdaa9'), '3\t3\tpackage-lock.json');
assert.equal(git('diff', '3c956f790bfd2e16ddfb5e8cf8cfba616b5cdaa9', '--', 'package.json', ':(glob)**/package.json'), '');
assert.equal(git('status', '--porcelain=v1', '--untracked-files=all').includes('??'), false);
console.log('PASS: only version, resolved, integrity in node_modules/cross-spawn changed; 3 additions / 3 deletions; all package.json files unchanged.');
console.log(git('diff', '3c956f790bfd2e16ddfb5e8cf8cfba616b5cdaa9', '--', 'package-lock.json'));

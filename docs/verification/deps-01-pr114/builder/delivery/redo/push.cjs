const { run, git, hold, dir } = require('./run.cjs');
const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');
try {
  assert(!fs.existsSync(path.join(dir, 'HOLD.txt')));
  assert.equal(git('branch', '--show-current'), 'chore/deps-01-cross-spawn');
  assert.equal(git('rev-parse', 'HEAD'), '34db76e2e20773d311e8976fbf29a429a62159d4');
  assert.equal(git('rev-parse', 'HEAD^{tree}'), '2445212c0a56a456802535ad4970924eebe7891d');
  assert.equal(git('status', '--porcelain=v1'), '');
  assert.equal(git('rev-parse', 'hold/deps-01-829e7ef'), '829e7efd2e4663736738d94d6421e3179e60b978');
  const summary = JSON.parse(fs.readFileSync(path.join(dir, 'gate-summary.json'), 'utf8'));
  assert.equal(summary.results.length, 8);
  assert(summary.results.every(row => row.exit === 0));
  assert(JSON.parse(fs.readFileSync(path.join(dir, 'bundle-comparison.json'), 'utf8')).verdict.startsWith('PASS:'));
  const pushed = 'refs/heads/chore/deps-01-cross-spawn';
  run('push', 'git', ['push', '-u', 'origin', pushed + ':' + pushed]);
  run('remote-verification', 'git', ['ls-remote', '--heads', 'origin', pushed, 'refs/heads/hold/deps-01-829e7ef']);
  const remote = git('ls-remote', '--heads', 'origin', pushed, 'refs/heads/hold/deps-01-829e7ef');
  assert.equal(remote, '34db76e2e20773d311e8976fbf29a429a62159d4\t' + pushed);
  run('final-state', 'git', ['status', '--short', '--branch']);
} catch (error) { hold(error); }

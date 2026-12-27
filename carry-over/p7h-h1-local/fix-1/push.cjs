const fs = require('node:fs'), path = require('node:path'), assert = require('node:assert/strict'), { spawnSync } = require('node:child_process');
const root = process.argv[2], out = __dirname, meta = JSON.parse(fs.readFileSync(path.join(out, 'head.json'), 'utf8'));
function git(args) { const r = spawnSync('git', args, { cwd: root, shell: false, encoding: 'utf8' }); assert.equal(r.status, 0, r.stderr); return r.stdout.trim(); }
const gates = JSON.parse(fs.readFileSync(path.join(out, 'gates.json'), 'utf8'));
assert(gates.complete); assert.equal(gates.head, meta.head); assert.equal(git(['rev-parse', 'HEAD']), meta.head);
assert.equal(git(['status', '--porcelain']), ''); assert.equal(git(['branch', '--show-current']), 'feat/wander-rules');
const before = git(['ls-remote', 'origin', 'refs/heads/feat/wander-rules']).split(/\s+/)[0];
git(['merge-base', '--is-ancestor', before, meta.head]);
const r = spawnSync(process.execPath, [path.join(out, 'run.cjs'), root, 'push', 'git', 'push', '-u', 'origin', 'feat/wander-rules'],
  { cwd: root, shell: false, encoding: 'utf8', maxBuffer: 16 * 1024 * 1024 });
process.stdout.write(r.stdout); process.stderr.write(r.stderr); assert.equal(r.status, 0);
const remote = git(['ls-remote', 'origin', 'refs/heads/feat/wander-rules']).split(/\s+/)[0]; assert.equal(remote, meta.head);
fs.writeFileSync(path.join(out, 'push.json'), JSON.stringify({ head: meta.head, tree: meta.tree, before, remote, fastForward: true, exit: r.status, utc: new Date().toISOString() }, null, 2) + '\n');
console.log('Pushed ' + remote);

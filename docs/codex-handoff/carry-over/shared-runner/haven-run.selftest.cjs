// Self-test for haven-run.cjs in a throwaway git repo with a local bare remote.
// Usage: node haven-run.selftest.cjs <emptyScratchDir>   (exit 0 = all cases pass)
'use strict';
const fs = require('node:fs');
const path = require('node:path');
const cp = require('node:child_process');
const assert = require('node:assert/strict');

const dir = path.resolve(process.argv[2]);
assert(!fs.existsSync(dir) || fs.readdirSync(dir).length === 0, 'scratch dir must be empty');
const remote = path.join(dir, 'remote.git'), wt = path.join(dir, 'wt'), delivery = path.join(dir, 'delivery');
const runner = path.join(__dirname, 'haven-run.cjs');
const sh = (exe, args, cwd = wt) => { const r = cp.spawnSync(exe, args, { cwd, encoding: 'utf8' }); assert.equal(r.status, 0, exe + ' ' + args.join(' ') + r.stderr); return r.stdout; };
const git = (...a) => sh('git', a);
const write = (p, s) => { fs.mkdirSync(path.dirname(path.join(wt, p)), { recursive: true }); fs.writeFileSync(path.join(wt, p), s); };
const hr = (spec, ...a) => cp.spawnSync(process.execPath, [runner, path.join(dir, 'cfg.json'), spec, ...a], { encoding: 'utf8' });
const pass = name => console.log('PASS ' + name);

fs.mkdirSync(wt, { recursive: true });
sh('git', ['init', '-q', '--bare', '-b', 'main', remote], dir);
git('init', '-q', '-b', 'main'); git('config', 'user.email', 'selftest@example.invalid'); git('config', 'user.name', 'selftest');
git('config', 'core.autocrlf', 'false');
const ok = 'node -e ""';
const pkg = fail => JSON.stringify({ name: 'selftest', private: true, scripts: { lint: fail ? 'node -e "process.exit(4)"' : ok, typecheck: ok, 'check:architecture': ok,
  'test:architecture': ok, test: ok, build: ok, 'test:smoke': 'node -e "process.exit(process.env.CI===\'1\'?0:3)"' } }, null, 2) + '\n';
write('package.json', pkg(false)); write('a.txt', 'a\n'); write('old.txt', 'old\n');
git('add', '.'); git('commit', '-q', '-m', 'base'); git('remote', 'add', 'origin', remote); git('push', '-q', 'origin', 'main');
const base = git('rev-parse', 'HEAD').trim();
git('switch', '-q', '-c', 'feat/selftest');
fs.writeFileSync(path.join(dir, 'cfg.json'), JSON.stringify({ worktree: wt, delivery, base, branch: 'feat/selftest',
  allowlist: ['a.txt', 'old.txt', 'new.txt', 'src/deep/new-file.ts', 'package.json'] }));
fs.writeFileSync(path.join(dir, 'msg.txt'), 'selftest commit\n');

// 1. HOLD 5 regression: first porcelain row starts with a space (" M a.txt"), plus a rename and a nested untracked file.
write('a.txt', 'a2\n'); git('mv', 'old.txt', 'new.txt'); write('src/deep/new-file.ts', 'export {};\n');
assert.match(git('status', '--porcelain=v1'), /^ M a\.txt/m);
let r = hr('commit:task1', path.join(dir, 'msg.txt'));
assert.equal(r.status, 0, r.stdout + r.stderr);
const t = JSON.parse(fs.readFileSync(path.join(delivery, 'tested-head.json'), 'utf8'));
assert.equal(t.head, git('rev-parse', 'HEAD').trim()); assert.equal(git('status', '--porcelain=v1'), '');
assert.equal(git('show', '--name-status', '--format=', 'HEAD').trim().split('\n').length, 3);
pass('commit with leading-space status row, rename and nested untracked file');

// 2–4. gates, smoke (needs CI=1), push.
r = hr('gates'); assert.equal(r.status, 0, r.stdout + r.stderr);
assert.equal([...fs.readFileSync(path.join(delivery, 'gates.txt'), 'utf8').matchAll(/^Exit code: (.*)$/gm)].map(m => m[1]).join(','), '0,0,0,0,0,0,0');
pass('gates 1–7 logged, all exit 0');
r = hr('smoke'); assert.equal(r.status, 0, r.stdout + r.stderr); pass('smoke runs with CI=1');
r = hr('push'); assert.equal(r.status, 0, r.stdout + r.stderr);
assert.equal(sh('git', ['rev-parse', 'refs/heads/feat/selftest'], remote).trim(), t.head); pass('push: remote equals tested HEAD');

// 5. An existing label is never overwritten.
r = hr('gates'); assert.equal(r.status, 1); assert(!fs.existsSync(path.join(delivery, 'HOLD.txt'))); pass('existing log label refused');

// 6. File outside the allowlist: HOLD, nothing staged or committed.
write('a.txt', 'a3\n'); write('rogue.txt', 'x\n');
const before = git('rev-parse', 'HEAD');
r = hr('commit:task2', path.join(dir, 'msg.txt')); assert.equal(r.status, 1);
assert(fs.existsSync(path.join(delivery, 'HOLD.txt'))); assert.equal(git('rev-parse', 'HEAD'), before); assert.equal(git('diff', '--cached', '--name-only'), '');
assert.match(fs.readFileSync(path.join(delivery, 'task2.txt'), 'utf8'), /outside: rogue\.txt/); pass('outside-allowlist file → HOLD, nothing committed');

// 7. While HOLD.txt exists nothing runs.
r = hr('run:probe', '--', 'git', 'status'); assert.equal(r.status, 1); assert(!fs.existsSync(path.join(delivery, 'probe.txt'))); pass('HOLD.txt blocks every phase');

// 8. A failing gate stops at that gate with its real exit code.
fs.renameSync(path.join(delivery, 'HOLD.txt'), path.join(delivery, 'HOLD-1.txt')); fs.rmSync(path.join(wt, 'rogue.txt'));
write('package.json', pkg(true)); r = hr('commit:task3', path.join(dir, 'msg.txt')); assert.equal(r.status, 0, r.stdout + r.stderr);
r = hr('gates:gates2'); assert.equal(r.status, 1);
const g2 = fs.readFileSync(path.join(delivery, 'gates2.txt'), 'utf8');
assert.equal([...g2.matchAll(/^Exit code: (.*)$/gm)].map(m => m[1]).join(','), '0,4'); assert(!g2.includes('npm run typecheck'));
pass('failing lint → exit 4 logged, later gates not run, HOLD');

// 9. Push refuses an old passing gates.txt / smoke.txt from an earlier HEAD.
fs.renameSync(path.join(delivery, 'HOLD.txt'), path.join(delivery, 'HOLD-2.txt'));
r = hr('push:push2'); assert.equal(r.status, 1);
assert.match(fs.readFileSync(path.join(delivery, 'push2.txt'), 'utf8'), /FAIL: gates\.txt: gates 1–7 all exit 0 at tested HEAD/);
assert.notEqual(sh('git', ['rev-parse', 'refs/heads/feat/selftest'], remote).trim(), git('rev-parse', 'HEAD').trim());
pass('push refused: gates were not run at this HEAD');

// 10. run: logs a single command with its real exit code.
fs.renameSync(path.join(delivery, 'HOLD.txt'), path.join(delivery, 'HOLD-3.txt'));
r = hr('run:exit5', '--', process.execPath, '-e', 'process.exit(5)'); assert.equal(r.status, 1);
assert.match(fs.readFileSync(path.join(delivery, 'exit5.txt'), 'utf8'), /^Exit code: 5$/m); pass('run: real exit code logged');
// 11. npx (a .cmd shim on Windows) runs and returns its real exit code.
fs.renameSync(path.join(delivery, 'HOLD.txt'), path.join(delivery, 'HOLD-4.txt'));
r = hr('run:npx-ok', '--', 'npx', '--version'); assert.equal(r.status, 0, r.stdout + r.stderr);
assert.match(fs.readFileSync(path.join(delivery, 'npx-ok.txt'), 'utf8'), /^Exit code: 0$/m); pass('run: npx works');
// 12. red: passes on a non-zero exit and HOLDs on exit 0.
r = hr('red:red-ok', '--', process.execPath, '-e', 'process.exit(1)'); assert.equal(r.status, 0, r.stdout + r.stderr);
assert.match(fs.readFileSync(path.join(delivery, 'red-ok.txt'), 'utf8'), /^PASS: RED: command exits non-zero$/m); pass('red: non-zero exit passes');
r = hr('red:red-green', '--', process.execPath, '-e', 'process.exit(0)'); assert.equal(r.status, 1);
assert(fs.existsSync(path.join(delivery, 'HOLD.txt'))); pass('red: exit 0 is a HOLD');
console.log('ALL PASS');

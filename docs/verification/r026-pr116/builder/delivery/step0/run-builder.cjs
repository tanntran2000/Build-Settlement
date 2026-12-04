const fs = require('node:fs');
const path = require('node:path');
const cp = require('node:child_process');
const assert = require('node:assert/strict');
const crypto = require('node:crypto');
const root = 'C:/Users/Admin/.t3/worktrees/Build-Settlement/qa-g6-closeout-01';
const delivery = 'C:/Users/Admin/.t3/local-drafts/r026/delivery';
const phase = process.argv[2];
const utc = () => new Date().toISOString();
const holdPath = path.join(delivery, 'HOLD-release1.txt');
assert(!fs.existsSync(holdPath), 'HOLD: no further attempt authorized');
const logPath = path.join(delivery, phase + '.txt');
fs.mkdirSync(path.dirname(logPath), { recursive: true });
assert(!fs.existsSync(logPath), 'Phase already logged: no rerun');
function append(s) { fs.appendFileSync(logPath, s, 'utf8'); }
function run(exe, args, label, options = {}) {
  append(`\nUTC start: ${utc()}\nCommand: ${label || JSON.stringify([exe, ...args])}\n`);
  const r = cp.spawnSync(exe, args, { cwd: root, windowsHide: true, encoding: 'utf8', maxBuffer: 128 * 1024 * 1024, ...options });
  append('STDOUT:\n' + (r.stdout || '') + '\nSTDERR:\n' + (r.stderr || '') + `\nExit code: ${r.status}\nUTC end: ${utc()}\n`);
  if (r.error) throw r.error;
  if (!options.expectedRed) assert.equal(r.status, 0, 'Command failed: ' + (label || exe));
  return r;
}
const git = (...args) => run('git', args).stdout.trim();
const npm = (args, options) => run(process.execPath, [path.join(path.dirname(process.execPath), 'node_modules/npm/bin/npm-cli.js'), ...args], 'npm ' + args.join(' '), options);
const npx = (args, options) => run(process.execPath, [path.join(path.dirname(process.execPath), 'node_modules/npm/bin/npx-cli.js'), ...args], 'npx ' + args.join(' '), options);
const write = (name, text) => { const p = path.join(delivery, name); fs.mkdirSync(path.dirname(p), { recursive: true }); fs.writeFileSync(p, text, 'utf8'); };
const check = (ok, label) => { append(`${ok ? 'PASS' : 'FAIL'}: ${label}\n`); assert(ok, label); };
try {
  const head = git('rev-parse', 'HEAD'), tree = git('rev-parse', 'HEAD^{tree}');
  const prefix = `HEAD: ${head}\nTree: ${tree}\nPhase: ${phase}\nUTC start: ${utc()}\n`;
  fs.writeFileSync(logPath, prefix + fs.readFileSync(logPath, 'utf8'));
  const context = { fs, path, cp, assert, crypto, root, delivery, phase, run, git, npm, npx, write, check, append, head, tree, utc };
  if (phase === 'step0/npm-ci-rerun') {
    const wp = fs.readFileSync('C:/Users/Admin/.t3/local-drafts/r026/r026-wp.md');
    check(crypto.createHash('sha256').update(wp).digest('hex') === 'd60ef171ae502dccbe516b46a0b85c20cd8a8953d8547a76706b0451d9487d78', 'Correction 1 WP SHA-256');
    check(head === 'e2f4b781cde09950458cf92067aad5e317656b64', 'Required base HEAD');
    check(git('branch', '--show-current') === 'perf/r026-end-week', 'Required branch');
    check(git('status', '--porcelain=v1') === '', 'Worktree clean');
    run(process.execPath, ['--version']);
    npm(['ci']);
    check(git('status', '--porcelain=v1') === '', 'npm ci preserved clean worktree');
  } else {
    require(path.resolve(process.argv[3]))(context);
  }
  append(`\nPhase completed: ${phase}\nUTC end: ${utc()}\n`);
  console.log(fs.readFileSync(logPath, 'utf8').slice(-7000));
} catch (e) {
  append(`\nHOLD: ${e.stack}\nUTC: ${utc()}\n`);
  fs.writeFileSync(holdPath, `Phase: ${phase}\nUTC: ${utc()}\n${e.stack}\nNo further attempt.\n`, 'utf8');
  console.error(fs.readFileSync(logPath, 'utf8').slice(-9000));
  process.exitCode = 1;
}

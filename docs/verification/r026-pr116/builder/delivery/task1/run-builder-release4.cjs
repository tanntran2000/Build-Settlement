const fs = require('node:fs');
const path = require('node:path');
const cp = require('node:child_process');
const assert = require('node:assert/strict');
const crypto = require('node:crypto');
const root = 'C:/Users/Admin/.t3/worktrees/Build-Settlement/qa-g6-closeout-01';
const delivery = 'C:/Users/Admin/.t3/local-drafts/r026/delivery';
const phase = process.argv[2];
const log = path.join(delivery, phase + '.txt');
const hold = path.join(delivery, 'HOLD-release4.txt');
const utc = () => new Date().toISOString();
assert(!fs.existsSync(hold), 'HOLD release 4: no further attempt authorized');
assert(!fs.existsSync(log), 'Phase already logged: no repeat');
fs.mkdirSync(path.dirname(log), { recursive: true });
const append = s => fs.appendFileSync(log, s, 'utf8');
function run(exe, args, options = {}) {
  const { expectedExit = 0, label, ...spawnOptions } = options;
  append(`\nUTC start: ${utc()}\nCommand: ${label || JSON.stringify([exe, ...args])}\n`);
  const r = cp.spawnSync(exe, args, { cwd: root, windowsHide: true, encoding: 'utf8', maxBuffer: 128 * 1024 * 1024, ...spawnOptions });
  append('STDOUT:\n' + (r.stdout || '') + '\nSTDERR:\n' + (r.stderr || '') + `\nExit code: ${r.status}\nUTC end: ${utc()}\n`);
  if (r.error) throw r.error;
  assert.equal(r.status, expectedExit, 'Command exit differs from expected: ' + (label || exe));
  return r;
}
const git = (...args) => run('git', args).stdout.trim();
const npm = (args, options = {}) => run(process.execPath, [path.join(path.dirname(process.execPath), 'node_modules/npm/bin/npm-cli.js'), ...args], { label: 'npm ' + args.join(' '), ...options });
const npx = (args, options = {}) => run(process.execPath, [path.join(path.dirname(process.execPath), 'node_modules/npm/bin/npx-cli.js'), ...args], { label: 'npx ' + args.join(' '), ...options });
const write = (name, s) => { const p = path.join(delivery, name); fs.mkdirSync(path.dirname(p), { recursive: true }); fs.writeFileSync(p, s, 'utf8'); };
const check = (ok, label) => { append(`${ok ? 'PASS' : 'FAIL'}: ${label}\n`); assert(ok, label); };
try {
  const head = git('rev-parse', 'HEAD'), tree = git('rev-parse', 'HEAD^{tree}');
  fs.writeFileSync(log, `HEAD: ${head}\nTree: ${tree}\nPhase: ${phase}\nUTC: ${utc()}\n` + fs.readFileSync(log, 'utf8'));
  require(path.resolve(process.argv[3]))({ fs, path, cp, assert, crypto, root, delivery, phase, run, git, npm, npx, write, check, append, head, tree, utc });
  append(`\nPhase completed: ${phase}\nUTC end: ${utc()}\n`);
  console.log(fs.readFileSync(log, 'utf8').slice(-6000));
} catch (e) {
  append(`\nHOLD: ${e.stack}\nUTC: ${utc()}\n`);
  fs.writeFileSync(hold, `Phase: ${phase}\nUTC: ${utc()}\n${e.stack}\nNo further attempt.\n`, 'utf8');
  console.error(fs.readFileSync(log, 'utf8').slice(-9000));
  process.exitCode = 1;
}

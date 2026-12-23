// Haven shared Builder runner (Claude-owned; owner Tân 2026-12-03: "Duyệt A + B").
// One tested runner for every WP, so Builders never write ad-hoc wrapper scripts.
// Usage: node haven-run.cjs <config.json> <kind>[:<label>] [args]
//   run:<label> -- <exe> [args...]   one logged command (npm → use `npm` as exe)
//   red:<label> -- <exe> [args...]   one logged RED test command: passes only on a non-zero exit (exit 0 = HOLD)
//   commit:<label> <messageFile>     allowlist check (porcelain -z) → git add → git commit → tested-head.json
//   quiet[:<label>]                  5 CPU samples per round; quiet = mean <= quietMeanMax (10) %, max <= quietPeakMax (15) %, ports 4173/4174 free;
//                                    re-checks every quietIntervalSec (300) up to quietRounds (12) before a HOLD
//   gates[:<l>] | smoke[:<l>]        AGENTS.md §6 gates 1–7 in order / CI=1 full smoke, at the tested HEAD
//   push[:<l>] [gatesLabel smokeLabel] regular push (never force); needs passing gates + smoke logs from this HEAD
// Config: { worktree, delivery, base, branch, allowlist: [repo-relative paths], quietRounds?, quietIntervalSec?, quietMeanMax?, quietPeakMax? }.
// Each log is <delivery>/<label>.txt with command, stdout, stderr, exit code and UTC times.
// Any failure writes <delivery>/HOLD.txt and exits 1; while HOLD.txt exists nothing runs (no further attempt).
// A log that already exists is never overwritten: a release names a new label (for example commit:task1-rerun).
'use strict';
const fs = require('node:fs');
const path = require('node:path');
const cp = require('node:child_process');
const assert = require('node:assert/strict');

const [configPath, spec, ...rest] = process.argv.slice(2);
const cfg = JSON.parse(fs.readFileSync(configPath, 'utf8'));
for (const k of ['worktree', 'delivery', 'base', 'branch', 'allowlist']) assert(cfg[k], 'config.' + k + ' missing');
const [kind, label = kind] = spec.split(':');
const utc = () => new Date().toISOString();
fs.mkdirSync(cfg.delivery, { recursive: true });
const holdPath = path.join(cfg.delivery, 'HOLD.txt');
const logPath = path.join(cfg.delivery, label + '.txt');
if (fs.existsSync(holdPath)) { console.error('HOLD.txt exists: no further attempt without an owner release'); process.exit(1); }
if (fs.existsSync(logPath)) { console.error(label + '.txt exists: use a new label'); process.exit(1); }

function spawn(exe, args, env) {
  // npm and npx are .cmd shims on Windows: run them through cmd.exe so the real exit code comes back.
  const [e, a] = (exe === 'npm' || exe === 'npx') && process.platform === 'win32' ? ['cmd.exe', ['/d', '/s', '/c', exe + ' ' + args.join(' ')]] : [exe, args];
  const r = cp.spawnSync(e, a, { cwd: cfg.worktree, windowsHide: true, encoding: 'utf8', maxBuffer: 256 * 1024 * 1024, env: env || process.env });
  if (r.error) throw r.error;
  return r;
}
// Raw git output: never trimmed at the start (porcelain rows begin with a space).
const git = (...a) => { const r = spawn('git', a); assert.equal(r.status, 0, 'git ' + a.join(' ') + ': ' + r.stderr); return r.stdout; };
const one = (...a) => git(...a).replace(/\n$/, '');
const log = s => { fs.appendFileSync(logPath, s, 'utf8'); process.stdout.write(s); };
function run(exe, args, env, expectFail = false) {
  log(`\nUTC start: ${utc()}\nCommand: ${[exe, ...args].join(' ')}\n`);
  const r = spawn(exe, args, env);
  log(`STDOUT:\n${r.stdout}\nSTDERR:\n${r.stderr}\nExit code: ${r.status}\nUTC end: ${utc()}\n`);
  if (expectFail) { check(r.status !== 0, 'RED: command exits non-zero'); return r.stdout; }
  assert.equal(r.status, 0, 'Command failed: ' + [exe, ...args].join(' '));
  return r.stdout;
}
const check = (ok, what) => { log(`${ok ? 'PASS' : 'FAIL'}: ${what}\n`); assert(ok, what); };

// Changed paths from `git status --porcelain=v1 -z --untracked-files=all` (renames carry their old path too).
// The old path of a staged rename/copy is already gone from index and worktree: it is checked, never passed to `git add`.
function changedPaths(withSources = true) {
  const parts = git('status', '--porcelain=v1', '-z', '--untracked-files=all').split('\0').filter(Boolean);
  const out = [];
  for (let i = 0; i < parts.length; i++) {
    const xy = parts[i].slice(0, 2);
    out.push(parts[i].slice(3));
    if (/[RC]/.test(xy)) { i++; if (withSources) out.push(parts[i]); }
  }
  return out;
}
const tested = () => JSON.parse(fs.readFileSync(path.join(cfg.delivery, 'tested-head.json'), 'utf8'));
function atTestedHead() {
  const t = tested();
  check(one('rev-parse', 'HEAD') === t.head && one('rev-parse', 'HEAD^{tree}') === t.tree, 'At tested HEAD ' + t.head);
  check(changedPaths().length === 0, 'Worktree clean');
}

try {
  log(`HEAD: ${one('rev-parse', 'HEAD')}\nTree: ${one('rev-parse', 'HEAD^{tree}')}\nBase: ${cfg.base}\nBranch: ${cfg.branch}\nPhase: ${label}\nUTC start: ${utc()}\n`);
  if (kind === 'run' || kind === 'red') {
    assert(rest[0] === '--' && rest.length > 1, 'usage: ' + kind + ':<label> -- <exe> [args]');
    run(rest[1], rest.slice(2), undefined, kind === 'red');
  } else if (kind === 'commit') {
    const msg = path.resolve(rest[0] || '');
    check(fs.existsSync(msg), 'Commit message file ' + msg);
    check(one('branch', '--show-current') === cfg.branch, 'On branch ' + cfg.branch);
    const paths = changedPaths();
    check(paths.length > 0, 'Something to commit: ' + paths.length + ' path(s)');
    const outside = paths.filter(p => !cfg.allowlist.includes(p));
    check(outside.length === 0, 'All changed paths in allowlist' + (outside.length ? '; outside: ' + outside.join(', ') : ''));
    run('git', ['add', '-A', '--', ...changedPaths(false)]); // -A: also stages unstaged deletions
    run('git', ['commit', '-F', msg]);
    check(changedPaths().length === 0, 'Worktree clean after commit');
    const t = { head: one('rev-parse', 'HEAD'), tree: one('rev-parse', 'HEAD^{tree}'), base: cfg.base, branch: cfg.branch };
    fs.writeFileSync(path.join(cfg.delivery, 'tested-head.json'), JSON.stringify(t, null, 2) + '\n');
    log(`Committed HEAD: ${t.head}\nTree: ${t.tree}\n`);
  } else if (kind === 'quiet') {
    const ps = "$s=@();for($i=0;$i -lt 5;$i++){Start-Sleep -Seconds 1;$c=Get-CimInstance Win32_PerfFormattedData_PerfOS_Processor -Filter \"Name='_Total'\";$s+=[double]$c.PercentProcessorTime};" +
      "$l=@([System.Net.NetworkInformation.IPGlobalProperties]::GetIPGlobalProperties().GetActiveTcpListeners()|?{$_.Port -eq 4173 -or $_.Port -eq 4174}|%{$_.ToString()});" +
      "[pscustomobject]@{samples=$s;listeners=$l}|ConvertTo-Json -Compress";
    // WP rule: a busy machine is not a failure; wait and re-check (default 12 rounds, 300 s apart), HOLD only if never quiet.
    const rounds = cfg.quietRounds ?? 12, waitSec = cfg.quietIntervalSec ?? 300;
    const meanMax = cfg.quietMeanMax ?? 10, peakMax = cfg.quietPeakMax ?? 15;
    check([meanMax, peakMax].every(x => Number.isFinite(x) && x > 0 && x <= 100), `Quiet thresholds in (0, 100]: ${meanMax}, ${peakMax}`);
    let quiet = false;
    for (let round = 1; round <= rounds && !quiet; round++) {
      if (round > 1) Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, waitSec * 1000);
      const d = JSON.parse(run('powershell.exe', ['-NoProfile', '-Command', ps]));
      const s = [].concat(d.samples), l = [].concat(d.listeners || []);
      check(s.length === 5 && s.every(x => Number.isFinite(x) && x >= 0 && x <= 100), 'Five valid CPU samples: ' + s.join(', '));
      const mean = s.reduce((a, b) => a + b, 0) / 5, max = Math.max(...s);
      quiet = mean <= meanMax && max <= peakMax && l.length === 0;
      log(`Round ${round}/${rounds}: quiet=${quiet}; mean ${mean.toFixed(1)} % (<= ${meanMax}), max ${max} % (<= ${peakMax}), ports 4173/4174 listeners ${l.length}\n`);
    }
    check(quiet, `Machine quiet within ${rounds} round(s)`);
  } else if (kind === 'gates') {
    atTestedHead();
    run('git', ['diff', '--check', 'origin/main...HEAD']);
    for (const s of ['lint', 'typecheck', 'check:architecture', 'test:architecture']) run('npm', ['run', s]);
    run('npm', ['test']);
    run('npm', ['run', 'build']);
    atTestedHead();
  } else if (kind === 'smoke') {
    atTestedHead();
    run('npm', ['run', 'test:smoke'], { ...process.env, CI: '1' });
    atTestedHead();
  } else if (kind === 'push') {
    atTestedHead();
    // The passing gates and smoke logs must be from this exact HEAD (labels default to gates / smoke).
    const [gatesLabel = 'gates', smokeLabel = 'smoke'] = rest;
    const passed = (f, n) => {
      const p = path.join(cfg.delivery, f + '.txt'), s = fs.existsSync(p) ? fs.readFileSync(p, 'utf8') : '';
      return s.startsWith('HEAD: ' + tested().head + '\n') && s.includes('\nPhase completed: ' + f + '\n') &&
        [...s.matchAll(/^Exit code: (.*)$/gm)].map(m => m[1]).join(',') === Array(n).fill('0').join(',');
    };
    check(passed(gatesLabel, 7), gatesLabel + '.txt: gates 1–7 all exit 0 at tested HEAD');
    check(passed(smokeLabel, 1), smokeLabel + '.txt: full smoke exit 0 at tested HEAD');
    check(one('branch', '--show-current') === cfg.branch, 'On branch ' + cfg.branch);
    run('git', ['push', '-u', 'origin', cfg.branch]);
    check(run('git', ['ls-remote', '--heads', 'origin', cfg.branch]).split(/\s+/)[0] === tested().head, 'Remote branch equals tested HEAD');
  } else throw new Error('Unknown kind: ' + kind);
  log(`\nPhase completed: ${label}\nUTC end: ${utc()}\n`);
} catch (e) {
  log(`\nHOLD: ${e.stack}\nUTC: ${utc()}\n`);
  fs.writeFileSync(holdPath, `Phase: ${label}\nUTC: ${utc()}\n${e.stack}\nNo further attempt.\n`);
  process.exitCode = 1;
}

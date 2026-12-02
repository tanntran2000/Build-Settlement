const fs = require('node:fs');
const path = require('node:path');
const cp = require('node:child_process');
const crypto = require('node:crypto');
const assert = require('node:assert/strict');
const root = 'C:/Users/Admin/.t3/worktrees/Build-Settlement/qa-g6-closeout-01';
const delivery = 'C:/Users/Admin/.t3/local-drafts/deps-02/delivery';
const base = '78b663228a977c623943fb7466db5d30ac4ba6a3';
const branch = 'chore/deps-02-minimatch';
const subject = 'chore(deps): bump minimatch override to 11.0.10 for GHSA-cf2h-pxjq-68xw';
const phase = process.argv[2];
fs.mkdirSync(delivery, { recursive: true });
if (fs.existsSync(path.join(delivery, 'HOLD.txt'))) throw new Error('Existing HOLD: no further attempt authorized');
const utc = () => new Date().toISOString();
function raw(exe, args) {
  const r = cp.spawnSync(exe, args, { cwd: root, windowsHide: true, encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 });
  if (r.error) throw r.error;
  return r;
}
const git = (...args) => { const r = raw('git', args); assert.equal(r.status, 0, r.stderr); return r.stdout; };
const logPath = path.join(delivery, phase + '.txt');
assert(!fs.existsSync(logPath), 'Phase already logged; no rerun');
function append(s) { fs.appendFileSync(logPath, s, 'utf8'); process.stdout.write(s); }
append(`HEAD: ${git('rev-parse', 'HEAD').trim()}\nTree: ${git('rev-parse', 'HEAD^{tree}').trim()}\nBase: ${base}\nPhase: ${phase}\nUTC start: ${utc()}\n\n`);
function run(exe, args, label, env) {
  append(`\nUTC start: ${utc()}\nCommand: ${label || [exe, ...args].join(' ')}\n`);
  const r = cp.spawnSync(exe, args, { cwd: root, windowsHide: true, encoding: 'utf8', maxBuffer: 64 * 1024 * 1024, env: env || process.env });
  if (r.stdout) append(r.stdout);
  if (r.stderr) append(r.stderr);
  append(`\nExit code: ${r.status}\nUTC end: ${utc()}\n`);
  if (r.error) throw r.error;
  assert.equal(r.status, 0, `Command failed: ${label || exe}`);
  return r.stdout;
}
function npm(args, env) { return run('cmd.exe', ['/d', '/s', '/c', 'npm ' + args.join(' ')], 'npm ' + args.join(' '), env); }
function check(ok, label) { append(`${ok ? 'PASS' : 'FAIL'}: ${label}\n`); assert(ok, label); }
function write(name, content) { fs.writeFileSync(path.join(delivery, name), content, 'utf8'); }
function expected() {
  const p = git('show', base + ':package.json');
  const l = git('show', base + ':package-lock.json');
  const parsed = JSON.parse(l);
  const edits = {
    'node_modules/@isaacs/nonrecursive-glob-match': {
      version: '1.1.0', resolved: 'https://registry.npmjs.org/@isaacs/nonrecursive-glob-match/-/nonrecursive-glob-match-1.1.0.tgz',
      integrity: 'sha512-GPm/Dbvk5RLmhRnxXIa7nTpK0xtl4E0wj0MslsuNiJ1FIROU+2+9lgUC/dgF7Ey4QCWhfEsgxilMRMCdHPfDfw=='
    },
    'node_modules/minimatch': {
      version: '11.0.10', resolved: 'https://registry.npmjs.org/minimatch/-/minimatch-11.0.10.tgz',
      integrity: 'sha512-L3/cjhQ5E6lft0VCp/2mO3Ic74RnutKy3rz7iGwp/6w1hKcO262g2rbfacFyw6eBig5OdI0nu5PpuA0/WQs9Tw=='
    }
  };
  let lock = l;
  for (const [key, values] of Object.entries(edits)) {
    const before = JSON.stringify(parsed.packages[key], null, 2).split('\n').map((line, i) => i ? '    ' + line : line).join('\n');
    const afterEntry = structuredClone(parsed.packages[key]);
    Object.assign(afterEntry, values);
    if (key === 'node_modules/minimatch') {
      afterEntry.dependencies['@isaacs/nonrecursive-glob-match'] = '^1.1.0';
      afterEntry.engines.node = '20 || >=22';
    }
    const after = JSON.stringify(afterEntry, null, 2).split('\n').map((line, i) => i ? '    ' + line : line).join('\n');
    const token = '"' + key + '": ' + before;
    assert.equal(lock.split(token).length, 2, 'Unique lock entry ' + key);
    lock = lock.replace(token, '"' + key + '": ' + after);
  }
  assert.equal(p.split('"minimatch": "11.0.3"').length, 2);
  return { package: p.replace('"minimatch": "11.0.3"', '"minimatch": "11.0.10"'), lock };
}
try {
  if (phase === 'preflight') {
    const wp = fs.readFileSync('C:/Users/Admin/.t3/local-drafts/deps-02/deps-02-wp.md');
    const hash = crypto.createHash('sha256').update(wp).digest('hex');
    check(hash === 'c194901fe1036896b463392cce24fa3bc1341a35ab96b5c43e886d5fdd7fecf4', 'Binding local WP SHA-256: ' + hash);
    check(git('branch', '--show-current').trim() === 'feat/mansion-furniture', 'Initial branch feat/mansion-furniture');
    check(git('rev-parse', 'HEAD').trim() === '11f68138d4a0985565c35b30d129e5c272d455c7', 'Initial HEAD 11f6813');
    check(git('status', '--porcelain=v1').trim() === '', 'Initial worktree clean');
    run('git', ['worktree', 'list', '--porcelain']);
    run('git', ['fetch', 'origin']);
    check(git('rev-parse', 'origin/main').trim() === base, 'Fetched origin/main equals binding base');
    check(git('rev-parse', 'origin/main^{tree}').trim() === 'de2ba9e372320c0ace3f4b0b37d728f896da747a', 'Base tree equals WP');
    for (const id of ['GHSA-cf2h-pxjq-68xw', 'GHSA-c859-jr93-m5j4', 'GHSA-hqmv-qgp3-jx75']) {
      const withdrawn = run('gh', ['api', 'advisories/' + id, '--jq', '.withdrawn_at']);
      if (withdrawn.trim() === '') {
        const json = JSON.parse(run('gh', ['api', 'advisories/' + id]));
        check(json.withdrawn_at === null, id + ' withdrawn_at is null (raw API confirmation)');
      } else check(withdrawn.trim() === 'null', id + ' withdrawn_at is null');
    }
    run('git', ['switch', '-c', branch, 'origin/main']);
    check(git('status', '--porcelain=v1').trim() === '', 'New branch clean');
    check(git('rev-parse', 'HEAD').trim() === base, 'New branch at binding base');
  } else if (phase === 'prepare') {
    check(git('branch', '--show-current').trim() === branch && git('rev-parse', 'HEAD').trim() === base && git('status', '--porcelain=v1').trim() === '', 'Authorized branch/base/clean worktree');
    const pkgPath = path.join(root, 'package.json');
    const pkg = fs.readFileSync(pkgPath, 'utf8');
    check(pkg.split('"minimatch": "11.0.3"').length === 2 && JSON.parse(pkg).overrides.minimatch === '11.0.3', 'Unique override target');
    fs.writeFileSync(pkgPath, pkg.replace('"minimatch": "11.0.3"', '"minimatch": "11.0.10"'), 'utf8');
    npm(['install', '--package-lock-only', '--ignore-scripts']);
    const e = expected();
    check(fs.readFileSync(pkgPath, 'utf8').replace(/\r\n/g, '\n') === e.package, 'package.json equals exact WP content');
    check(fs.readFileSync(path.join(root, 'package-lock.json'), 'utf8').replace(/\r\n/g, '\n') === e.lock, 'package-lock.json equals exact WP content, including both integrity values');
    check(git('diff', '--name-only').trim() === 'package-lock.json\npackage.json', 'Only two authorized files changed');
    const numstat = run('git', ['diff', '--numstat']);
    check(numstat === '8\t8\tpackage-lock.json\n1\t1\tpackage.json\n', 'Exactly 8+/8- lockfile and 1+/1- package.json');
    write('expected-diff.patch', run('git', ['diff', '--no-ext-diff', '--no-color']));
  } else if (phase === 'install-audit') {
    npm(['ci']);
    npm(['audit', '--audit-level=moderate']);
    check(git('diff', '--no-ext-diff', '--no-color') === fs.readFileSync(path.join(delivery, 'expected-diff.patch'), 'utf8'), 'npm ci/audit preserved exact diff');
  } else if (phase === 'commit-checks') {
    check(git('diff', '--no-ext-diff', '--no-color') === fs.readFileSync(path.join(delivery, 'expected-diff.patch'), 'utf8'), 'Precommit diff remains exact');
    write('commit-message.txt', subject + '\n');
    run('git', ['add', '--', 'package.json', 'package-lock.json']);
    run('git', ['commit', '-F', path.join(delivery, 'commit-message.txt')]);
    const stat = run('git', ['diff', '--stat', 'origin/main', 'HEAD']);
    check(stat.trim().endsWith('2 files changed, 9 insertions(+), 9 deletions(-)'), 'Step 2 check 1: committed stat 2 files, 9 insertions, 9 deletions');
    const diff = run('git', ['diff', '--no-ext-diff', '--no-color', 'origin/main', 'HEAD']);
    write('committed-diff.patch', diff);
    check(diff === fs.readFileSync(path.join(delivery, 'expected-diff.patch'), 'utf8'), 'Step 2 check 2: committed diff equals expected diff');
    const e = expected();
    for (const [file, text] of [['package.json', e.package], ['package-lock.json', e.lock]]) {
      const blob = run('git', ['show', 'HEAD:' + file]);
      const cr = [...Buffer.from(blob, 'utf8')].filter(b => b === 13).length;
      check(cr === 0 && blob === text, 'Step 2 check 3: git show HEAD:' + file + ' CR bytes=' + cr + '; exact expected content');
    }
    const actualSubject = run('git', ['log', '-1', '--format=%s']).trim();
    check(actualSubject === subject, 'Step 2 check 4: committed subject exactly matches message');
    check(git('status', '--porcelain=v1').trim() === '', 'Committed worktree clean');
    write('tested-head.json', JSON.stringify({ head: git('rev-parse', 'HEAD').trim(), tree: git('rev-parse', 'HEAD^{tree}').trim(), base, branch, subject }, null, 2) + '\n');
  } else if (phase.startsWith('quiet-')) {
    const script = "$ErrorActionPreference = 'Stop'\n$samples = @()\nfor ($i = 0; $i -lt 5; $i++) {\n Start-Sleep -Seconds 1\n $cpu = Get-CimInstance -ClassName Win32_PerfFormattedData_PerfOS_Processor -Filter \"Name='_Total'\"\n if ($null -eq $cpu) { throw 'CPU counter unavailable' }\n $samples += [pscustomobject]@{ utc = [DateTime]::UtcNow.ToString('o'); percent = [double]$cpu.PercentProcessorTime }\n}\n$listeners = @([System.Net.NetworkInformation.IPGlobalProperties]::GetIPGlobalProperties().GetActiveTcpListeners() | Where-Object { $_.Port -eq 4173 -or $_.Port -eq 4174 } | ForEach-Object { $_.ToString() })\n[pscustomobject]@{ method = 'Win32_PerfFormattedData_PerfOS_Processor _Total PercentProcessorTime, five samples at one-second intervals'; samples = $samples; listeners = $listeners } | ConvertTo-Json -Depth 5";
    write('quiet-machine.ps1', script.replace(/\r\n/g, '\n') + '\n');
    const data = JSON.parse(run('powershell.exe', ['-NoProfile', '-File', path.join(delivery, 'quiet-machine.ps1')]));
    check(data.samples.length === 5, 'Five raw CPU samples');
    const values = data.samples.map(x => x.percent);
    check(values.every(x => Number.isFinite(x) && x >= 0 && x <= 100), 'Valid CPU samples');
    data.mean = values.reduce((a, b) => a + b, 0) / 5;
    data.max = Math.max(...values);
    data.quiet = data.mean <= 10 && data.max <= 15 && data.listeners.length === 0;
    write(phase + '.json', JSON.stringify(data, null, 2) + '\n');
    append(`Quiet machine: ${data.quiet}; mean=${data.mean}%; max=${data.max}%; ports 4173/4174 free=${data.listeners.length === 0}\n`);
  } else if (phase === 'gates' || phase === 'smoke') {
    const tested = JSON.parse(fs.readFileSync(path.join(delivery, 'tested-head.json'), 'utf8'));
    check(git('rev-parse', 'HEAD').trim() === tested.head && git('rev-parse', 'HEAD^{tree}').trim() === tested.tree && git('status', '--porcelain=v1').trim() === '', 'Exact tested HEAD/tree; worktree clean');
    if (phase === 'gates') {
      run('git', ['diff', '--check', 'origin/main...HEAD']);
      npm(['run', 'lint']);
      npm(['run', 'typecheck']);
      npm(['run', 'check:architecture']);
      npm(['run', 'test:architecture']);
      npm(['test']);
      npm(['run', 'build']);
    } else {
      append('Environment: CI=1\nFull smoke command: CI=1 npm run test:smoke\n');
      npm(['run', 'test:smoke'], { ...process.env, CI: '1' });
    }
    check(git('status', '--porcelain=v1').trim() === '', 'Worktree clean after ' + phase);
  } else if (phase === 'push') {
    const tested = JSON.parse(fs.readFileSync(path.join(delivery, 'tested-head.json'), 'utf8'));
    const smokeText = require('node:util').stripVTControlCharacters(fs.readFileSync(path.join(delivery, 'smoke.txt'), 'utf8'));
    const gatesText = fs.readFileSync(path.join(delivery, 'gates.txt'), 'utf8');
    const okCount = [...smokeText.matchAll(/^\s+ok\s+\d+\s+\[chromium\]/gm)].length;
    check(smokeText.includes('Phase completed: smoke') && /^Exit code: 0$/m.test(smokeText) && okCount === 469 && /^\s+469 passed \(41\.1m\)$/m.test(smokeText) && !/retry #|^\s*\d+ (failed|flaky|skipped|interrupted|timed out)\b/im.test(smokeText), 'Full smoke: 469 successful test rows; 469 passed (41.1m); exit 0; no retries, skips or failures');
    check(gatesText.includes('Phase completed: gates') && [...gatesText.matchAll(/^Exit code: (.+)$/gm)].map(m => m[1]).join(',') === '0,0,0,0,0,0,0', 'Gates 1-7 all completed with exit 0');
    check(git('branch', '--show-current').trim() === branch && git('rev-parse', 'HEAD').trim() === tested.head && git('status', '--porcelain=v1').trim() === '', 'Exact branch/HEAD; clean worktree before regular push');
    const diff = run('git', ['diff', 'origin/main', 'HEAD']);
    check(diff === fs.readFileSync(path.join(delivery, 'expected-diff.patch'), 'utf8'), 'Pre-push diff reviewed: only authorized versions/URLs/integrities/node engine; no secrets');
    run('git', ['push', '-u', 'origin', branch]);
    const remote = run('git', ['ls-remote', '--heads', 'origin', branch]);
    check(remote.split(/\s+/)[0] === tested.head, 'Remote branch equals tested head');
    check(git('rev-parse', 'feat/mansion-furniture').trim() === '11f68138d4a0985565c35b30d129e5c272d455c7', 'Original feat/mansion-furniture branch unchanged');
  } else throw new Error('Unknown phase: ' + phase);
  append(`\nPhase completed: ${phase}\nUTC end: ${utc()}\n`);
} catch (e) {
  append(`\nHOLD: ${e.stack}\nUTC: ${utc()}\n`);
  write('HOLD.txt', `HEAD: ${git('rev-parse', 'HEAD').trim()}\nTree: ${git('rev-parse', 'HEAD^{tree}').trim()}\nPhase: ${phase}\nUTC: ${utc()}\n${e.stack}\nNo further attempt.\n`);
  process.exitCode = 1;
}

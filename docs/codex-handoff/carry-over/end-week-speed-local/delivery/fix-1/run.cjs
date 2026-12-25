const fs = require('node:fs'), path = require('node:path'), { spawnSync } = require('node:child_process');
const dir = __dirname, wt = 'C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p6c-c1';
const startHead = '9bdf30d2d7facc684d7d331793ac87e53e635bd9', startTree = 'a02bd4b8c48edbc163d4d28e0dd2c0f358639885';
const base = '49a294090c3bef92bfc2778b3f812ea4ab4c9601', planCommit = '272e57923888062e7329473862ed4f7bb715fd1e';
const products = ['packages/core/src/domain/canonical-state.ts', 'packages/simulation/src/world-npc-apply.ts', 'packages/simulation/src/world-npc.ts', 'packages/simulation/src/npc-life-week.ts', 'packages/simulation/src/society-week.ts'];
const tests = ['packages/core/src/domain/__tests__/canonical-state.test.ts', 'packages/simulation/src/__tests__/end-week-checks.test.ts'];
const save = (name, value) => fs.writeFileSync(path.join(dir, name), typeof value === 'string' ? value : JSON.stringify(value, null, 2) + '\n', 'utf8');
const ledger = line => fs.appendFileSync(path.join(dir, 'progress.md'), line + '\n', 'utf8');
function run(args, { bin = 'git', log, expected = 0 } = {}) {
  const utc = new Date().toISOString(), r = spawnSync(bin, args, { cwd: wt, shell: false, encoding: 'utf8', maxBuffer: 64 * 1024 * 1024, env: { ...process.env, NO_COLOR: '1', FORCE_COLOR: '0' } });
  const body = (r.stdout || '') + (r.stderr || '') + (r.error ? '\n' + r.error : '');
  const packet = `UTC_START=${utc}\nCWD=${wt}\nCOMMAND=${JSON.stringify([bin, ...args])}\n${body}\nEXIT_CODE=${r.status}\nUTC_END=${new Date().toISOString()}\n`;
  if (log) fs.appendFileSync(path.join(dir, log), packet + '\n');
  if (!(expected === 'zeroOrOne' ? r.status === 0 || r.status === 1 : r.status === expected)) { console.log(packet); throw Error('HOLD: unexpected exit ' + r.status); }
  return { ...r, body, packet };
}
const git = args => run(args).stdout.trim();
const npm = (args, options) => run([path.join(path.dirname(process.execPath), 'node_modules/npm/bin/npm-cli.js'), ...args], { ...options, bin: process.execPath });
const phase = process.argv[2];
if (phase === 'init') {
  if (git(['rev-parse', 'HEAD']) !== startHead || git(['rev-parse', 'HEAD^{tree}']) !== startTree || git(['branch', '--show-current']) !== 'feat/end-week-speed' || git(['status', '--porcelain=v1', '--untracked-files=all']) !== '') throw Error('HOLD: starting worktree differs');
  save('plan.md', run(['show', planCommit + ':docs/superpowers/plans/2026-12-25-end-week-speed.md']).stdout);
  save('TASK-49.md', run(['show', 'c2087675:docs/codex-handoff/reports/TASK-49.md']).stdout);
  save('binding-AGENTS.md', fs.readFileSync(path.join(wt, 'AGENTS.md'), 'utf8'));
  for (const name of ['baseline-1.json', 'baseline-2.json', 'baseline-1.txt', 'baseline-2.txt', 'end-week-timing.mjs']) fs.copyFileSync(path.join(dir, '..', name), path.join(dir, name));
  save('starting-state.json', { startHead, startTree, base, wt, branch: 'feat/end-week-speed', clean: true, reusedWorktree: true, createdWorktrees: 0 });
  save('progress.md', '# End Week speed fix-1 ledger\n\nPlan: ' + planCommit + ', Correction 1. Report: c2087675, TASK-49.\nAuthority: Tân, “Duyệt sửa PR 164”.\nCorrection 1 wins: no alias map; separate repeated records intentionally. Outside/bonds return to structuredClone. Direct world-city wrapper clones NPCs with structuredClone. Existing tests outside the first-release allowance are immutable.\nDelivery stays only in this fix-1 directory; the previous untracked main-checkout copy is untouched.\n');
  console.log('INIT_OK ' + startHead + ' ' + startTree);
} else if (phase === 'red' || phase === 'focused' || phase === 'core-simulation') {
  const args = phase === 'core-simulation' ? ['packages/core', 'packages/simulation'] : tests;
  const r = npm(['test', '--', ...args], { log: phase + '.txt', expected: phase === 'red' ? 1 : 0 });
  console.log(r.packet);
  save(phase + '-metadata.json', { head: git(['rev-parse', 'HEAD']), exitCode: r.status });
  ledger(phase + ': exit ' + r.status + ', full output in ' + phase + '.txt.');
} else if (phase === 'red-commit') {
  if (git(['diff', '--name-only']).split('\n').some(file => !tests.includes(file))) throw Error('HOLD: RED scope differs');
  run(['diff', '--check'], { log: 'commits.txt' });
  save('test-diff.txt', run(['diff', startHead, '--', ...tests]).stdout);
  run(['add', '--', ...tests], { log: 'commits.txt' });
  const tree = git(['write-tree']);
  console.log(run(['commit', '-m', 'test: three findings of TASK-49'], { log: 'commits.txt' }).packet);
  save('test-commit.json', { head: git(['rev-parse', 'HEAD']), tree, parent: startHead });
  ledger('RED committed: ' + git(['rev-parse', 'HEAD']) + ', tree ' + tree + '.');
} else if (phase === 'record-helper-correction') {
  ledger('One test-helper correction: the first GREEN had 2 S_C05 failures at canonical-state.test.ts:178 because Vitest not.toBe(proxy) itself reads input properties. Replaced only that identity assertion with expect(copy === value).toBe(false). Copy behavior and fixture are unchanged; the original RED failed earlier inside copyData. This is the release exception for one own helper/test setup correction, not a product repair. No recurrence allowed.');
  console.log('RECORDED_ONE_TEST_HELPER_CORRECTION');
} else if (phase === 'record-typing-correction') {
  for (const name of ['gate-1.txt', 'gate-2.txt', 'gate-3.txt', 'gates-1-7.txt', 'gates-results.json']) {
    if (fs.existsSync(path.join(dir, name))) fs.renameSync(path.join(dir, name), path.join(dir, 'typing-attempt-1-' + name));
  }
  ledger('One distinct typing correction: first gate 3 exited 2, TS2322 at end-week-checks.test.ts:182, because hobbies has tuple length 2 and cannot be assigned length 0. The new S_F02 mutation now uses reverse(), preserving the tuple shape while proving the returned copy is independent. Product code unchanged. This is a separate release-allowed own typing correction; each issue corrected once, neither recurred. Original gate logs preserved as typing-attempt-1-*. Focused/core and gates rerun on the final tree.');
  console.log('RECORDED_ONE_DISTINCT_TYPING_CORRECTION');
} else if (phase === 's-f03-head') {
  console.log(npm(['test', '--', tests[1], '-t', 'S_F03', '--reporter=verbose'], { log: 's-f03-head.txt' }).packet);
  ledger('S_F03 already passes at the starting head; the identical report fixture fails on main with EXECUTION_ERROR while its JSON-round-trip control succeeds. See s-f03-head.txt and main-s-f03.json/txt.');
} else if (phase === 'gates-push') {
  const changed = git(['diff', '--name-only', startHead]).split('\n');
  if (changed.some(file => ![...products, ...tests].includes(file))) throw Error('HOLD: fix-1 scope differs');
  const diff = run(['diff', startHead]).stdout;
  save('final-diff.txt', diff);
  const patterns = { privateKey: /-----BEGIN (?:RSA |EC |OPENSSH )?PRIVATE KEY-----/, githubToken: /\b(?:gh[pousr]_[A-Za-z0-9]{30,}|github_pat_[A-Za-z0-9_]{30,})\b/, serviceToken: /\bsk-[A-Za-z0-9_-]{24,}\b/, awsAccess: /\b(?:AKIA|ASIA)[A-Z0-9]{16}\b/ };
  const hits = Object.entries(patterns).filter(([, pattern]) => pattern.test(diff)).map(([name]) => name);
  save('secret-scan.json', { hits, exitCode: hits.length ? 1 : 0, scope: 'full fix-1 diff from ' + startHead });
  if (hits.length) throw Error('HOLD: secret pattern in fix-1 diff');
  run(['add', '--', ...products, ...tests], { log: 'commits.txt' });
  const testedHead = git(['rev-parse', 'HEAD']), tree = git(['write-tree']);
  const header = `HEAD_BEFORE_PRODUCT_COMMIT=${testedHead}\nTESTED_GIT_TREE=${tree}\nFIX_BASE=${startHead}\nORIGINAL_BASE=${base}\nRelease orders gates before product commit; the committed tree must match this staged tree.\n\n`;
  save('gates-1-7.txt', header);
  const gates = [['git', ['diff', '--check', 'origin/main...HEAD']], ['npm', ['run', 'lint']], ['npm', ['run', 'typecheck']], ['npm', ['run', 'check:architecture']], ['npm', ['run', 'test:architecture']], ['npm', ['test']], ['npm', ['run', 'build']]];
  const outcomes = [];
  for (const [i, [bin, args]] of gates.entries()) {
    const log = `gate-${i + 1}.txt`; save(log, header);
    console.log(`START_GATE_${i + 1} ${new Date().toISOString()}`);
    const r = bin === 'git' ? run(args, { log }) : npm(args, { log });
    fs.appendFileSync(path.join(dir, 'gates-1-7.txt'), r.packet + '\n');
    if (i === 0) for (const extraArgs of [['diff', '--cached', '--check'], ['diff', '--check', base]]) {
      const extra = run(extraArgs, { log }); fs.appendFileSync(path.join(dir, 'gates-1-7.txt'), extra.packet + '\n');
    }
    outcomes.push({ gate: i + 1, command: [bin, ...args], exitCode: r.status });
    save('gates-results.json', { testedHeadBeforeProductCommit: testedHead, testedTree: tree, outcomes });
    ledger(`Gate ${i + 1}: exit ${r.status}.`);
    console.log(`DONE_GATE_${i + 1}\n` + r.body.split('\n').slice(-18).join('\n'));
  }
  if (git(['write-tree']) !== tree || git(['diff', '--name-only']) !== '') throw Error('HOLD: tree changed during gates');
  console.log(run(['commit', '-m', 'fix: copy game data without trusting its input'], { log: 'commits.txt' }).packet);
  const head = git(['rev-parse', 'HEAD']);
  if (git(['rev-parse', 'HEAD^{tree}']) !== tree) throw Error('HOLD: committed tree differs');
  save('product-commit.json', { head, tree, testCommit: testedHead, startHead, testedTreeIdentical: true });
  console.log(run(['push', 'origin', 'feat/end-week-speed'], { log: 'push.txt' }).packet);
  const remote = git(['ls-remote', 'origin', 'refs/heads/feat/end-week-speed']);
  if (remote.split(/\s+/)[0] !== head || git(['status', '--porcelain=v1']) !== '') throw Error('HOLD: remote or checkout differs after push');
  save('push-proof.json', { head, tree, remote, status: '', utc: new Date().toISOString() });
  ledger('Product commit pushed immediately after gates: ' + head + ', tree ' + tree + ', remote verified.');
  console.log('PUSHED_HEAD=' + head + '\nTREE=' + tree);
} else if (phase === 'timing') {
  const n = process.argv[3], pushed = JSON.parse(fs.readFileSync(path.join(dir, 'push-proof.json'), 'utf8'));
  if (!['1', '2'].includes(n) || git(['rev-parse', 'HEAD']) !== pushed.head || git(['rev-parse', 'HEAD^{tree}']) !== pushed.tree || git(['status', '--porcelain=v1']) !== '') throw Error('HOLD: timing state differs');
  const check = '$other = @(Get-CimInstance Win32_Process | Where-Object { $_.ProcessId -ne $PID -and $_.CommandLine -match "(vitest|playwright|npm-cli\\.js|[\\\\/]tsc(?:[ .]|$)|eslint\\.js|end-week-timing\\.mjs)" } | Select-Object ProcessId, Name); ConvertTo-Json -InputObject $other -Compress';
  const workloads = JSON.parse(run(['-NoProfile', '-Command', check], { bin: 'powershell.exe', log: `head-${n}-workloads.txt` }).stdout.trim() || '[]');
  if (workloads.length) throw Error('HOLD: another test/build/timing workload is running');
  save(`head-${n}-environment.json`, { ...pushed, otherTestBuildTimingWorkloads: workloads, serialTiming: true, runningDelegatesStartedByBuilder: 0 });
  const r = run([path.join(dir, 'end-week-timing.mjs'), wt, path.join(dir, `head-${n}.json`)], { bin: process.execPath, log: `head-${n}.txt`, expected: 'zeroOrOne' });
  console.log(r.packet);
  const data = JSON.parse(fs.readFileSync(path.join(dir, `head-${n}.json`), 'utf8'));
  if (data.head !== pushed.head || data.tree !== pushed.tree || data.status !== '' || data.rows.length !== 3 || data.rows.some(row => row.count !== 200 || row.samples.length !== 200)) throw Error('HOLD: timing metadata differs');
  const before = JSON.parse(fs.readFileSync(path.join(dir, 'baseline-1.json'), 'utf8'));
  if (data.rows.some((row, i) => row.resultSha256 !== before.rows[i].resultSha256)) throw Error('HOLD: timing result hash differs');
  if (r.status !== 0 || !data.met) throw Error('HOLD: timing median cap failed');
  ledger('Timing ' + n + ': exit ' + r.status + ', medians ' + data.rows.map(row => row.median.toFixed(3)).join(', ') + ' ms, hashes equal main baseline.');
} else if (phase === 'report') require('./report.cjs')({ fs, path, dir, wt, base, startHead, startTree, planCommit, git, save, ledger });
else if (phase === 'git') console.log(run(process.argv.slice(3)).body);
else if (phase === 'main-probe') console.log(run([path.join(dir, 'main-s-f03.cjs')], { bin: process.execPath, log: 'main-s-f03.txt', expected: 1 }).packet);
else throw Error('HOLD: unknown phase ' + phase);

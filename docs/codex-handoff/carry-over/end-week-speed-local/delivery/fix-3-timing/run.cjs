const fs = require('node:fs'), path = require('node:path'), { spawnSync } = require('node:child_process');
const dir = __dirname, wt = 'C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p6c-c1';
const head = 'd92716669556efa19f679caec40ef5899620df2c', tree = 'd579bbd75f7343046a8cadaa4b58f6d228c144be';
const base = '49a294090c3bef92bfc2778b3f812ea4ab4c9601', planCommit = '27c981834825f21483542e3e1896221f8dc6d6eb';
const save = (name, value) => fs.writeFileSync(path.join(dir, name), typeof value === 'string' ? value : JSON.stringify(value, null, 2) + '\n', 'utf8');
function run(args, { bin = 'git', log, expected = 0 } = {}) {
  const start = new Date().toISOString(), r = spawnSync(bin, args, { cwd: wt, shell: false, encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 });
  const body = (r.stdout || '') + (r.stderr || '') + (r.error ? '\n' + r.error : '');
  const packet = `UTC_START=${start}\nCWD=${wt}\nCOMMAND=${JSON.stringify([bin, ...args])}\n${body}\nEXIT_CODE=${r.status}\nUTC_END=${new Date().toISOString()}\n`;
  if (log) fs.appendFileSync(path.join(dir, log), packet + '\n');
  if (!(expected === 'zeroOrOne' ? [0, 1].includes(r.status) : r.status === expected)) { console.log(packet); throw Error('HOLD: unexpected exit ' + r.status); }
  return { ...r, body, packet };
}
const git = args => run(args).stdout.trim();
function assertHead() {
  if (git(['branch', '--show-current']) !== 'feat/end-week-speed' || git(['rev-parse', 'HEAD']) !== head || git(['rev-parse', 'HEAD^{tree}']) !== tree || git(['status', '--porcelain=v1', '--untracked-files=all']) !== '') throw Error('HOLD: assigned checkout differs');
}
function environment(log) {
  const command = '$osInfo = Get-CimInstance Win32_OperatingSystem; $otherWork = @(Get-CimInstance Win32_Process | Where-Object { $_.ProcessId -ne $PID -and $_.CommandLine -match "(vitest|playwright|npm-cli\\.js|[\\\\/]tsc(?:[ .]|$)|eslint\\.js|end-week-timing\\.mjs)" } | Select-Object ProcessId, Name); [pscustomobject]@{ LastBootUtc = $osInfo.LastBootUpTime.ToUniversalTime().ToString("o"); Workloads = $otherWork } | ConvertTo-Json -Depth 4 -Compress';
  const result = JSON.parse(run(['-NoProfile', '-Command', command], { bin: 'powershell.exe', log }).stdout);
  if (result.Workloads.length) throw Error('HOLD: another test/build/timing workload is running');
  return result;
}
const phase = process.argv[2];
if (phase === 'init') {
  assertHead();
  const l1 = git(['rev-parse', 'refs/heads/feat/lipstick-l1']);
  run(['fetch', 'origin', 'docs/p7-npc-design'], { log: 'setup.txt' });
  save('plan.md', run(['show', planCommit + ':docs/superpowers/plans/2026-12-25-end-week-speed.md']).stdout);
  for (const name of ['baseline-1.json', 'baseline-2.json', 'baseline-1.txt', 'baseline-2.txt', 'end-week-timing.mjs']) fs.copyFileSync(path.join(dir, '..', name), path.join(dir, name));
  const env = environment('environment.txt'), baseline = JSON.parse(fs.readFileSync(path.join(dir, 'baseline-1.json'), 'utf8'));
  const restarted = Date.parse(env.LastBootUtc) > Date.parse(baseline.utcStart);
  const record = { head, tree, base, planCommit, worktree: wt, retainedL1: l1, clean: true, environment: env, baselineStart: baseline.utcStart, restartedSinceBaseline: restarted, baselineLoadTelemetryAvailable: false, rerunMain: true, reason: restarted ? 'PC restarted since original main baseline; repeat main in alternating order.' : 'Original baseline did not retain background-load telemetry; repeat main in alternating order to compare current conditions.' };
  save('starting-state.json', record);
  save('progress.md', '# End Week speed fix-3 timing only\n\nAuthority: Tân, “Chấp nhận, làm tiếp”. Correction 5: ' + planCommit + '.\nNo repository edits, commits or pushes. Per latest relay, retain feat/end-week-speed; do not touch L1 branch.\nUnmodified C3 script. Current main baselines will be measured in alternating order because old baseline load comparability is not established.\n');
  console.log(JSON.stringify(record, null, 2));
} else if (phase === 'measure') {
  const label = process.argv[3], n = process.argv[4];
  if (!['main', 'head'].includes(label) || !['1', '2'].includes(n)) throw Error('HOLD: unknown measurement');
  assertHead();
  const env = environment(`${label}-${n}-workloads.txt`);
  const prior = JSON.parse(fs.readFileSync(path.join(dir, 'starting-state.json'), 'utf8'));
  if (env.LastBootUtc !== prior.environment.LastBootUtc) throw Error('HOLD: PC rebooted during paired runs');
  let measured;
  try {
    if (label === 'main') run(['switch', '--detach', base], { log: 'branch-switches.txt' });
    save(`${label}-${n}-environment.json`, { ...env, label, run: n, expectedHead: label === 'main' ? base : head, serialized: true, runningDelegatesStartedByBuilder: 0 });
    measured = run([path.join(dir, 'end-week-timing.mjs'), wt, path.join(dir, `${label}-${n}.json`)], { bin: process.execPath, log: `${label}-${n}.txt`, expected: 'zeroOrOne' });
  } finally {
    if (label === 'main') run(['switch', 'feat/end-week-speed'], { log: 'branch-switches.txt' });
  }
  assertHead();
  const data = JSON.parse(fs.readFileSync(path.join(dir, `${label}-${n}.json`), 'utf8'));
  const baseline = JSON.parse(fs.readFileSync(path.join(dir, 'baseline-1.json'), 'utf8'));
  if (data.head !== (label === 'main' ? base : head) || data.status !== '' || data.rows.length !== 3 || data.rows.some(row => row.count !== 200 || row.samples.length !== 200)) throw Error('HOLD: measurement metadata differs');
  if (data.rows.some((row, i) => row.resultSha256 !== baseline.rows[i].resultSha256)) throw Error('HOLD: result hash differs from original baseline');
  fs.appendFileSync(path.join(dir, 'progress.md'), `${label}-${n}: exit ${measured.status}, medians ${data.rows.map(row => row.median.toFixed(3)).join(', ')} ms; all hashes equal original baseline.\n`);
  console.log(measured.packet);
} else if (phase === 'report') require('./report.cjs')({ fs, path, dir, wt, head, tree, base, planCommit, save, git, assertHead });
else throw Error('HOLD: unknown phase ' + phase);

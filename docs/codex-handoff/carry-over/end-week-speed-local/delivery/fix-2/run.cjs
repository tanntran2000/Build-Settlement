const fs = require('node:fs'), path = require('node:path'), { spawnSync } = require('node:child_process');
const dir = __dirname, wt = 'C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p6c-c1';
const startHead = '2c8cf904d7e96c606678fc0d3246a022aa095c6c', startTree = '95ac4f560e2a37d337634b771a05c4c0869620a2';
const base = '49a294090c3bef92bfc2778b3f812ea4ab4c9601', planCommit = 'c5c417e6fb7dd4efec77a77a514973d12ac90254';
const restored = ['packages/simulation/src/world-npc-apply.ts', 'packages/simulation/src/world-npc.ts'];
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
  save('TASK-50.md', run(['show', '23840f20:docs/codex-handoff/reports/TASK-50.md']).stdout);
  save('binding-AGENTS.md', fs.readFileSync(path.join(wt, 'AGENTS.md'), 'utf8'));
  for (const name of ['baseline-1.json', 'baseline-2.json', 'baseline-1.txt', 'baseline-2.txt', 'end-week-timing.mjs']) fs.copyFileSync(path.join(dir, '..', name), path.join(dir, name));
  save('starting-state.json', { startHead, startTree, base, wt, branch: 'feat/end-week-speed', clean: true, createdWorktrees: 0 });
  save('progress.md', '# End Week speed fix-2 ledger\n\nPlan: ' + planCommit + ', Correction 2; TASK-50: 23840f20.\nAuthority under AGENTS §4: Tân, “Sửa tận gốc PR 164”.\nCorrection 2 point 4 specifically authorizes the S_F02 update as well as the first-release clone assertion; no other existing test changes.\nOnly the two entry files return to exact main text. Optional product files will remain unchanged unless a real need is found. No fast copier selection or new command entry is introduced.\nDelivery only in this fix-2 directory; other checkouts and previous deliveries remain untouched.\n');
  console.log('INIT_OK ' + startHead + ' ' + startTree);
} else if (phase === 'red' || phase === 'focused' || phase === 'core-simulation') {
  const r = npm(['test', '--', ...(phase === 'core-simulation' ? ['packages/core', 'packages/simulation'] : tests)], { log: phase + '.txt', expected: phase === 'red' ? 1 : 0 });
  console.log(r.packet); save(phase + '-metadata.json', { head: git(['rev-parse', 'HEAD']), exitCode: r.status });
  ledger(phase + ': exit ' + r.status + ', full output in ' + phase + '.txt.');
} else if (phase === 'red-commit') {
  if (git(['diff', '--name-only']).split('\n').some(file => !tests.includes(file))) throw Error('HOLD: RED scope differs');
  run(['diff', '--check'], { log: 'commits.txt' });
  save('test-diff.txt', run(['diff', startHead, '--', ...tests]).stdout);
  run(['add', '--', ...tests], { log: 'commits.txt' });
  const tree = git(['write-tree']);
  console.log(run(['commit', '-m', 'test: findings of TASK-50'], { log: 'commits.txt' }).packet);
  save('test-commit.json', { head: git(['rev-parse', 'HEAD']), tree, parent: startHead });
  ledger('RED committed: ' + git(['rev-parse', 'HEAD']) + ', tree ' + tree + '.');
} else if (phase === 'restore') {
  console.log(run(['checkout', base, '--', ...restored], { log: 'restore.txt' }).packet);
  const r = run(['diff', '--exit-code', base, '--', ...restored], { log: 'restore.txt' });
  if (r.stdout.trim() !== '') throw Error('HOLD: restored text differs from main');
  ledger('Restored both entry files from main Git objects with normal checkout; git diff main -- both files is empty, exit 0.');
  console.log('ENTRY_FILES_IDENTICAL_TO_MAIN');
} else if (phase === 'gates-push') {
  const changed = git(['diff', '--name-only', startHead]).split('\n');
  if (changed.some(file => ![...restored, ...tests].includes(file))) throw Error('HOLD: changes exceed the root fix scope');
  if (git(['diff', base, '--', ...restored]) !== '') throw Error('HOLD: restored entry files differ from main');
  const diff = run(['diff', startHead]).stdout; save('final-diff.txt', diff);
  const patterns = { privateKey: /-----BEGIN (?:RSA |EC |OPENSSH )?PRIVATE KEY-----/, githubToken: /\b(?:gh[pousr]_[A-Za-z0-9]{30,}|github_pat_[A-Za-z0-9_]{30,})\b/, serviceToken: /\bsk-[A-Za-z0-9_-]{24,}\b/, awsAccess: /\b(?:AKIA|ASIA)[A-Z0-9]{16}\b/ };
  const hits = Object.entries(patterns).filter(([, regex]) => regex.test(diff)).map(([name]) => name);
  save('secret-scan.json', { hits, exitCode: hits.length ? 1 : 0 });
  if (hits.length) throw Error('HOLD: secret pattern in diff');
  const testedHead = git(['rev-parse', 'HEAD']), tree = git(['write-tree']);
  if (git(['diff', '--name-only']) !== '') throw Error('HOLD: unstaged changes before gates');
  const header = `HEAD_BEFORE_PRODUCT_COMMIT=${testedHead}\nTESTED_GIT_TREE=${tree}\nFIX_BASE=${startHead}\nMAIN_BASE=${base}\nRelease orders gates before product commit; committed tree must equal tested staged tree.\n\n`;
  save('gates-1-7.txt', header);
  const gates = [['git', ['diff', '--check', 'origin/main...HEAD']], ['npm', ['run', 'lint']], ['npm', ['run', 'typecheck']], ['npm', ['run', 'check:architecture']], ['npm', ['run', 'test:architecture']], ['npm', ['test']], ['npm', ['run', 'build']]], outcomes = [];
  for (const [i, [bin, args]] of gates.entries()) {
    const log = `gate-${i + 1}.txt`; save(log, header); console.log(`START_GATE_${i + 1} ${new Date().toISOString()}`);
    const r = bin === 'git' ? run(args, { log }) : npm(args, { log }); fs.appendFileSync(path.join(dir, 'gates-1-7.txt'), r.packet + '\n');
    if (i === 0) for (const extraArgs of [['diff', '--cached', '--check'], ['diff', '--check', base]]) {
      const extra = run(extraArgs, { log }); fs.appendFileSync(path.join(dir, 'gates-1-7.txt'), extra.packet + '\n');
    }
    outcomes.push({ gate: i + 1, command: [bin, ...args], exitCode: r.status }); save('gates-results.json', { testedHeadBeforeProductCommit: testedHead, testedTree: tree, outcomes });
    ledger(`Gate ${i + 1}: exit ${r.status}.`); console.log(`DONE_GATE_${i + 1}\n` + r.body.split('\n').slice(-18).join('\n'));
  }
  if (git(['write-tree']) !== tree || git(['diff', '--name-only']) !== '') throw Error('HOLD: tree changed during gates');
  console.log(run(['commit', '-m', 'fix: keep the fast copy behind the entry of a command'], { log: 'commits.txt' }).packet);
  const head = git(['rev-parse', 'HEAD']);
  if (git(['rev-parse', 'HEAD^{tree}']) !== tree) throw Error('HOLD: committed tree differs');
  save('product-commit.json', { head, tree, testCommit: testedHead, startHead, testedTreeIdentical: true });
  console.log(run(['push', 'origin', 'feat/end-week-speed'], { log: 'push.txt' }).packet);
  const remote = git(['ls-remote', 'origin', 'refs/heads/feat/end-week-speed']);
  if (remote.split(/\s+/)[0] !== head || git(['status', '--porcelain=v1']) !== '') throw Error('HOLD: remote or checkout differs');
  save('push-proof.json', { head, tree, remote, status: '', utc: new Date().toISOString() }); ledger('Pushed immediately after gates: ' + head + ', tree ' + tree + ', remote verified.');
  console.log('PUSHED_HEAD=' + head + '\nTREE=' + tree);
} else if (phase === 'audit') {
  const pushed = JSON.parse(fs.readFileSync(path.join(dir, 'push-proof.json'), 'utf8'));
  if (git(['rev-parse', 'HEAD']) !== pushed.head || git(['status', '--porcelain=v1']) !== '') throw Error('HOLD: audit checkout differs');
  const grep = run(['grep', '-n', '-w', 'copyData', 'HEAD', '--', '.', ':(exclude)docs/**'], { log: 'copyData-callers.txt' });
  const lines = grep.stdout.trim().split('\n'), codeFiles = new Set();
  for (const line of lines) {
    const file = line.match(/^HEAD:(.*?):\d+:/)?.[1];
    if (!file) throw Error('HOLD: cannot classify copyData reference');
    if (file.includes('/__tests__/')) continue;
    if (!['packages/core/src/domain/canonical-state.ts', 'packages/simulation/src/npc-life-week.ts', 'packages/simulation/src/society-week.ts'].includes(file)) throw Error('HOLD: copyData may receive outside data in ' + file);
    codeFiles.add(file);
  }
  console.log(run(['diff', '--exit-code', base, 'HEAD', '--', ...restored], { log: 'entry-main-equivalence.txt' }).packet);
  const origin = run(['grep', '-n', '-E', 'structuredClone|runNpcLifeWeek|runTileTrialWeek|resolveSocietyWeek|resolveTraining|resolveDebt', 'HEAD', '--', 'packages/simulation/src/world-npc-apply.ts', 'packages/simulation/src/character-life-command.ts', 'packages/simulation/src/tile-trial-apply.ts', 'packages/simulation/src/tile-trial-week.ts', 'packages/simulation/src/society-week.ts', 'packages/ui/src/society-view.ts', 'packages/ui/src/mansion-projection.ts'], { log: 'copyData-origins.txt' });
  const callers = [
    { file: 'packages/simulation/src/npc-life-week.ts', line: 18, caller: 'runNpcLifeWeek', argument: 'npc.life', origin: 'executeCharacterLifeCommand:151 receives result.next.npcs after applyWorldNpcCityCommand:18 structuredClone of each NPC in the same END_WEEK command.' },
    { file: 'packages/simulation/src/society-week.ts', line: 183, caller: 'resolveSocietyWeek', argument: 'i.society', origin: 'runTileTrialWeek:109 receives next created by structuredClone(state) at tile-trial-apply.ts:28, passed to the weekly step at :108 in the same END_WEEK command.' },
    { file: 'packages/simulation/src/society-week.ts', line: 121, caller: 'resolveTraining', argument: 'before', origin: 'resolveSocietyWeek:194 passes its owned plain society derived from the same structuredClone city snapshot.' },
    { file: 'packages/simulation/src/society-week.ts', line: 133, caller: 'resolveDebt', argument: 'before', origin: 'resolveSocietyWeek:195 passes training.society derived from that same structuredClone city snapshot.' },
  ];
  const projections = [
    { file: 'packages/ui/src/mansion-projection.ts', cloneLine: 14, weekLine: 14, origin: 'runTileTrialWeek(structuredClone(opening.city), ...) in the same projection invocation; no outside city reaches copyData.' },
    { file: 'packages/ui/src/society-view.ts', cloneLine: 126, weekLine: 127, origin: 'storageCapacityMilli creates projected with structuredClone(opening.city) immediately before the weekly projection.' },
    { file: 'packages/ui/src/society-view.ts', cloneLine: 171, weekLine: 172, origin: 'planningOrderCity creates draft with structuredClone(opening.city) immediately before the weekly projection.' },
  ];
  save('copyData-callers.json', { head: pushed.head, tree: pushed.tree, verdict: 'PASS', productionCallers: callers, recursiveCallers: [{ file: 'packages/core/src/domain/canonical-state.ts', lines: [65, 74], origin: 'Recursion reads descendants of the same owned snapshot, or descends a direct test input.' }], testCallers: lines.filter(line => line.includes('/__tests__/')), additionalOwnedProjectionPaths: projections, outsideDataProductionCallers: [], method: 'Complete tracked non-doc Git grep at pushed head; inspected all direct call sites and transitive production origins. Graph was stale and tests excluded; source read/grep fallback used.', sourceOriginEvidence: origin.stdout });
  save('copyData-callers.md', '# copyData caller audit\n\nHead: ' + pushed.head + '\nTree: ' + pushed.tree + '\nVerdict: PASS; no production path passes outside data to copyData.\n\n' + callers.map(row => '- ' + row.file + ':' + row.line + ' — ' + row.caller + '(' + row.argument + '): ' + row.origin).join('\n') + '\n\nThe two recursive calls in canonical-state.ts:65/74 inherit their caller snapshot. Direct test callers are enumerated in copyData-callers.json and the complete grep log.\n\nUI weekly projections also use fresh structuredClone city snapshots in the same projection invocation: mansion-projection.ts:14; society-view.ts:126→127 and :171→172. These are existing read-only forecasts, not additional command entries; no UI source changed.\n\nScope: all tracked non-doc files, supplemented by current source inspection of every direct caller and every production weekly-step caller. No reliance on stale graph absence.\n');
  ledger('Pushed-head copyData audit PASS: four direct production sites, two recursive sites, all test sites listed, plus three UI projection snapshot origins. Both restored entry files have an empty diff from main.');
  console.log('COPY_DATA_CALLER_AUDIT_PASS: 4 production sites, 2 recursive sites, all direct test sites; 3 projection paths also structuredClone their city.');
} else if (phase === 'timing') {
  const n = process.argv[3], pushed = JSON.parse(fs.readFileSync(path.join(dir, 'push-proof.json'), 'utf8'));
  if (!['1', '2'].includes(n) || git(['rev-parse', 'HEAD']) !== pushed.head || git(['rev-parse', 'HEAD^{tree}']) !== pushed.tree || git(['status', '--porcelain=v1']) !== '') throw Error('HOLD: timing state differs');
  const check = '$other = @(Get-CimInstance Win32_Process | Where-Object { $_.ProcessId -ne $PID -and $_.CommandLine -match "(vitest|playwright|npm-cli\\.js|[\\\\/]tsc(?:[ .]|$)|eslint\\.js|end-week-timing\\.mjs)" } | Select-Object ProcessId, Name); ConvertTo-Json -InputObject $other -Compress';
  const others = JSON.parse(run(['-NoProfile', '-Command', check], { bin: 'powershell.exe', log: `head-${n}-workloads.txt` }).stdout.trim() || '[]');
  if (others.length) throw Error('HOLD: another test/build/timing workload is running');
  save(`head-${n}-environment.json`, { ...pushed, otherTestBuildTimingWorkloads: others, serialTiming: true, runningDelegatesStartedByBuilder: 0 });
  const r = run([path.join(dir, 'end-week-timing.mjs'), wt, path.join(dir, `head-${n}.json`)], { bin: process.execPath, log: `head-${n}.txt`, expected: 'zeroOrOne' }); console.log(r.packet);
  const data = JSON.parse(fs.readFileSync(path.join(dir, `head-${n}.json`), 'utf8')), before = JSON.parse(fs.readFileSync(path.join(dir, 'baseline-1.json'), 'utf8'));
  if (data.head !== pushed.head || data.tree !== pushed.tree || data.status !== '' || data.rows.length !== 3 || data.rows.some(row => row.count !== 200 || row.samples.length !== 200)) throw Error('HOLD: timing metadata differs');
  if (data.rows.some((row, i) => row.resultSha256 !== before.rows[i].resultSha256)) throw Error('HOLD: timing result hash differs');
  if (r.status !== 0 || !data.met) throw Error('HOLD: timing median cap failed');
  ledger('Timing ' + n + ': exit 0, medians ' + data.rows.map(row => row.median.toFixed(3)).join(', ') + ' ms; hashes equal main baseline.');
} else if (phase === 'report') require('./report.cjs')({ fs, path, dir, wt, base, startHead, startTree, planCommit, restored, tests, git, save, ledger });
else if (phase === 'git') console.log(run(process.argv.slice(3)).body);
else throw Error('HOLD: unknown phase ' + phase);

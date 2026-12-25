const fs = require('node:fs'), path = require('node:path'), { spawnSync } = require('node:child_process');
const dir = __dirname, wt = 'C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p6c-c1';
const startHead = '5d60c358b847333ffe2fbc00851ba5b1e6974f41', startTree = 'bd36d552a4ab4ccf2e0977bda6fe51d5f605638c';
const base = '49a294090c3bef92bfc2778b3f812ea4ab4c9601', planCommit = '200b4526aa27f2eef8a56764e858bac2fdbcca14';
const restored = ['packages/simulation/src/npc-life-week.ts', 'packages/simulation/src/society-week.ts'];
const product = ['packages/core/src/domain/canonical-state.ts', 'packages/simulation/src/world-npc.ts', 'packages/simulation/src/world-npc-apply.ts', ...restored];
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
  if (git(['status', '--porcelain=v1', '--untracked-files=all']) !== '' || git(['branch', '--show-current']) !== 'feat/lipstick-l1' || git(['rev-parse', 'HEAD']) !== '565df14f7002d2c62e9a393f1ce2d3e39f232f63') throw Error('HOLD: L1 worktree differs');
  save('worktrees.txt', run(['worktree', 'list', '--porcelain']).stdout);
  run(['switch', 'feat/end-week-speed'], { log: 'setup.txt' });
  if (git(['rev-parse', 'HEAD']) !== startHead || git(['rev-parse', 'HEAD^{tree}']) !== startTree || git(['status', '--porcelain=v1', '--untracked-files=all']) !== '') throw Error('HOLD: starting worktree differs');
  run(['fetch', 'origin', 'docs/codex-handoff', 'docs/p7-npc-design'], { log: 'setup.txt' });
  save('plan.md', run(['show', planCommit + ':docs/superpowers/plans/2026-12-25-end-week-speed.md']).stdout);
  save('TASK-51.md', run(['show', '63edb5e8:docs/codex-handoff/reports/TASK-51.md']).stdout);
  save('binding-AGENTS.md', fs.readFileSync(path.join(wt, 'AGENTS.md'), 'utf8'));
  for (const name of ['baseline-1.json', 'baseline-2.json', 'baseline-1.txt', 'baseline-2.txt', 'end-week-timing.mjs']) fs.copyFileSync(path.join(dir, '..', name), path.join(dir, name));
  save('starting-state.json', { startHead, startTree, base, wt, branch: 'feat/end-week-speed', clean: true, retainedL1: '565df14f7002d2c62e9a393f1ce2d3e39f232f63', createdWorktrees: 0 });
  save('progress.md', '# End Week speed fix-3 ledger\n\nPlan: ' + planCommit + ', Correction 4; TASK-51: 63edb5e8.\nAuthority under AGENTS §4: Tân, “Duyệt sửa PR 164 lượt 3”.\nRuling: User release governs workflow, delivery and final independent review: use this existing worktree and this delivery directory; Orchestrator owns Tester/Cloud review; no extra workspace or delegate.\nL1 clean trial preserved; switch back is explicitly deferred by latest relay.\n');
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
  console.log(run(['commit', '-m', 'test: findings of TASK-51'], { log: 'commits.txt' }).packet);
  save('test-commit.json', { head: git(['rev-parse', 'HEAD']), tree, parent: startHead });
  ledger('RED committed: ' + git(['rev-parse', 'HEAD']) + ', tree ' + tree + '.');
} else if (phase === 'green-prep') {
  run(['checkout', base, '--', ...restored], { log: 'restore.txt' });
  run(['diff', '--exit-code', base, '--', ...restored], { log: 'restore.txt' });
  const canonical = path.join(wt, tests[0]), simulation = path.join(wt, tests[1]);
  const coreText = fs.readFileSync(canonical, 'utf8'), marker = 'describe("plain game data copy", () => {';
  if (!coreText.includes(marker)) throw Error('HOLD: core copy tests marker missing');
  fs.writeFileSync(canonical, coreText.slice(0, coreText.indexOf(marker)).replace('copyData, ', '').trimEnd() + '\n');
  let simText = fs.readFileSync(simulation, 'utf8');
  const begin = simText.indexOf("it('S_C01 "), end = simText.indexOf("it('S_C04 ");
  if (begin < 0 || end < begin) throw Error('HOLD: simulation copy test markers missing');
  simText = simText.slice(0, begin) + simText.slice(end);
  simText = simText.replace('copyData, ', '').replace(', ITEM_CATALOG', '').replace(/import \{ serializeCharacterLifeSave \} from '@haven\/persistence';\r?\n/, '');
  const oldTest = run(['show', base + ':' + tests[1]]).stdout;
  const cloneTest = text => text.match(/it\('End Week makes no extra copy',[\s\S]*?\n\}\);/)?.[0];
  if (!cloneTest(oldTest) || !cloneTest(simText)) throw Error('HOLD: main clone test missing');
  save('main-clone-test.txt', cloneTest(oldTest));
  simText = simText.replace(cloneTest(simText), cloneTest(oldTest));
  fs.writeFileSync(simulation, simText);
  ledger('GREEN preparation: weekly files restored exactly from main; all copy tests removed; End Week clone test restored verbatim from main.');
  console.log('GREEN_PREP_OK');
} else if (phase === 'gates-push') {
  const changed = git(['diff', '--name-only', startHead]).split('\n');
  if (changed.some(file => ![...product, ...tests].includes(file))) throw Error('HOLD: changes exceed allowed scope');
  run(['diff', '--exit-code', base, '--', ...restored], { log: 'weekly-main-equivalence.txt' });
  run(['grep', '-n', 'copyData'], { log: 'removed-copy-proof.txt', expected: 1 });
  const mainTest = run(['show', base + ':' + tests[1]]).stdout, currentTest = fs.readFileSync(path.join(wt, tests[1]), 'utf8');
  const cloneTest = text => text.match(/it\('End Week makes no extra copy',[\s\S]*?\n\}\);/)?.[0].replace(/\r\n/g, '\n');
  if (cloneTest(mainTest) !== cloneTest(currentTest) || !currentTest.includes('const POST_TASK1_END_WEEK_CLONES = 15;')) throw Error('HOLD: clone test differs from main');
  const diff = run(['diff', base]).stdout; save('final-pr-diff.txt', diff); save('fix-3-diff.txt', run(['diff', startHead]).stdout);
  const patterns = { privateKey: /-----BEGIN (?:RSA |EC |OPENSSH )?PRIVATE KEY-----/, githubToken: /\b(?:gh[pousr]_[A-Za-z0-9]{30,}|github_pat_[A-Za-z0-9_]{30,})\b/, serviceToken: /\bsk-[A-Za-z0-9_-]{24,}\b/, awsAccess: /\b(?:AKIA|ASIA)[A-Z0-9]{16}\b/ };
  const hits = Object.entries(patterns).filter(([, regex]) => regex.test(diff)).map(([name]) => name);
  save('secret-scan.json', { hits, exitCode: hits.length ? 1 : 0 });
  if (hits.length) throw Error('HOLD: secret pattern in diff');
  run(['add', '--', ...product, ...tests], { log: 'commits.txt' });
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
  console.log(run(['commit', '-m', 'fix: drop the fast copy and detach commands at the entry'], { log: 'commits.txt' }).packet);
  const head = git(['rev-parse', 'HEAD']);
  if (git(['rev-parse', 'HEAD^{tree}']) !== tree) throw Error('HOLD: committed tree differs');
  save('product-commit.json', { head, tree, testCommit: testedHead, startHead, testedTreeIdentical: true });
  console.log(run(['push', 'origin', 'feat/end-week-speed'], { log: 'push.txt' }).packet);
  ledger('Pushed immediately after gates: ' + head + ', tree ' + tree + '. Next tool call links PR, then remote is verified.');
  console.log('PUSHED_HEAD=' + head + '\nTREE=' + tree);
} else if (phase === 'verify-remote') {
  const p = JSON.parse(fs.readFileSync(path.join(dir, 'product-commit.json'), 'utf8'));
  const remote = git(['ls-remote', 'origin', 'refs/heads/feat/end-week-speed']);
  const status = git(['status', '--porcelain=v1', '--untracked-files=all']);
  if (remote.split(/\s+/)[0] !== p.head || git(['rev-parse', 'HEAD']) !== p.head || git(['rev-parse', 'refs/heads/feat/lipstick-l1']) !== '565df14f7002d2c62e9a393f1ce2d3e39f232f63' || status !== '') throw Error('HOLD: remote, L1 or checkout differs');
  save('push-proof.json', { head: p.head, tree: p.tree, remote, status, retainedL1: '565df14f7002d2c62e9a393f1ce2d3e39f232f63', utc: new Date().toISOString() });
  ledger('Remote head checked: ' + p.head + '; checkout clean; L1 trial branch unchanged.'); console.log('REMOTE_HEAD_VERIFIED ' + p.head);
} else if (phase === 'audit-probe') {
  console.log(run([path.join(dir, 'paired-session-audit.cjs')], { bin: process.execPath, log: 'paired-session-audit.txt' }).packet);
} else if (phase === 'audit-inventory') {
  const pushed = JSON.parse(fs.readFileSync(path.join(dir, 'push-proof.json'), 'utf8'));
  if (git(['rev-parse', 'HEAD']) !== pushed.head || git(['status', '--porcelain=v1']) !== '') throw Error('HOLD: audit checkout differs');
  const refs = run(['grep', '-n', '-w', 'hasWeeklyKeys', 'HEAD', '--', 'packages', ':(exclude)**/__tests__/**', ':(exclude)**/*.test.*'], { log: 'weekly-keys-references.txt' }).stdout;
  const files = [...new Set(refs.trim().split('\n').map(line => line.match(/^HEAD:(.*?):\d+:/)?.[1]).filter(Boolean))];
  save('weekly-keys-files.json', files);
  const source = files.map(file => '\nFILE=' + file + '\n' + run(['show', 'HEAD:' + file]).stdout.split('\n').map((line, i) => (i + 1) + ': ' + line).join('\n')).join('\n');
  save('weekly-keys-source.txt', source);
  save('weekly-keys-main-source.txt', files.map(file => '\nFILE=' + file + '\n' + run(['show', base + ':' + file]).stdout.split('\n').map((line, i) => (i + 1) + ': ' + line).join('\n')).join('\n'));
  console.log(JSON.stringify({ head: pushed.head, files, referenceLines: refs.trim().split('\n').length }, null, 2));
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
} else if (phase === 'report') require('./report.cjs')({ fs, path, dir, wt, base, startHead, startTree, planCommit, restored, product, tests, git, run, save, ledger });
else if (phase === 'correct-clone-constant') {
  const mainText = run(['show', base + ':' + tests[1]]).stdout;
  const constant = mainText.match(/const POST_TASK1_END_WEEK_CLONES[^\r\n]*/)?.[0];
  if (!constant) throw Error('HOLD: main clone constant missing');
  const file = path.join(wt, tests[1]), text = fs.readFileSync(file, 'utf8');
  if (text.includes('const POST_TASK1_END_WEEK_CLONES')) throw Error('HOLD: repeated helper correction');
  fs.renameSync(path.join(dir, 'focused.txt'), path.join(dir, 'focused-helper-attempt-1.txt'));
  fs.writeFileSync(file, text.replace("it('End Week makes no extra copy',", constant + '\n\n' + "it('End Week makes no extra copy',"));
  save('helper-correction.json', { location: tests[1], cause: 'green-prep restored the test body but omitted its main constant', fix: constant, attempts: 1 });
  ledger('Own helper correction once: green-prep omitted the main clone constant; focused first attempt had ReferenceError only. Restored exact main constant; first log preserved as focused-helper-attempt-1.txt. No product failure or unrelated test change.');
  console.log('MAIN_CLONE_CONSTANT_RESTORED ' + constant);
} else if (phase === 'git') console.log(run(process.argv.slice(3)).body);
else if (phase === 'read') for (const file of process.argv.slice(3)) { console.log('\nFILE=' + file + '\n' + fs.readFileSync(path.join(wt, file), 'utf8')); }
else throw Error('HOLD: unknown phase ' + phase);

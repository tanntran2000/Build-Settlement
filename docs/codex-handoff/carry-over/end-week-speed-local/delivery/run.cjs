const fs = require('node:fs');
const path = require('node:path');
const { spawnSync } = require('node:child_process');
const wt = 'C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p6c-c1';
const dir = __dirname;
const base = '49a294090c3bef92bfc2778b3f812ea4ab4c9601';
const baseTree = '1d913236875ef593be7821d8c810b280a533e94a';
const planCommit = '47946f8edb51cc29dba0f7caaefae5e60c0323a5';
const npmCli = path.join(path.dirname(process.execPath), 'node_modules/npm/bin/npm-cli.js');
fs.mkdirSync(dir, { recursive: true });
function save(name, value) { fs.writeFileSync(path.join(dir, name), typeof value === 'string' ? value : JSON.stringify(value, null, 2) + '\n'); }
function ledger(value) { fs.appendFileSync(path.join(dir, 'progress.md'), value + '\n'); }
function run(args, { bin = 'git', log, expected = 0 } = {}) {
  const start = new Date().toISOString();
  const r = spawnSync(bin, args, { cwd: wt, shell: false, encoding: 'utf8', maxBuffer: 64 * 1024 * 1024, env: { ...process.env, FORCE_COLOR: '0', NO_COLOR: '1' } });
  const body = (r.stdout || '') + (r.stderr || '') + (r.error ? '\n' + r.error : '');
  const packet = `UTC_START=${start}\nCWD=${wt}\nCOMMAND=${JSON.stringify([bin, ...args])}\n${body}\nEXIT_CODE=${r.status}\nUTC_END=${new Date().toISOString()}\n`;
  if (log) fs.appendFileSync(path.join(dir, log), packet + '\n');
  const okay = expected === 'zeroOrOne' ? r.status === 0 || r.status === 1 : r.status === expected;
  if (!okay) { console.log(packet); throw Error('HOLD: unexpected exit ' + r.status); }
  return { ...r, body, packet };
}
const git = args => run(args).stdout.trim();
const npm = (args, opts) => run([npmCli, ...args], { ...opts, bin: process.execPath });
const action = process.argv[2];
if (action === 'setup') {
  if (git(['status', '--porcelain=v1', '--untracked-files=all']) !== '') throw Error('HOLD: C4 worktree not clean');
  run(['merge-base', '--is-ancestor', 'd3641ba290030cecdfddf97a5fba1d52d68b29f4', base], { log: 'setup.txt' });
  if (git(['rev-parse', base + '^{tree}']) !== baseTree) throw Error('HOLD: base tree mismatch');
  save('plan.md', run(['show', planCommit + ':docs/superpowers/plans/2026-12-25-end-week-speed.md']).stdout);
  save('binding-AGENTS.md', run(['show', base + ':AGENTS.md']).stdout);
  save('end-week-timing.mjs', run(['show', 'origin/docs/codex-handoff:docs/codex-handoff/carry-over/p6c-c3-local/end-week-timing.mjs']).stdout);
  save('progress.md', '# End Week speed execution ledger\n\nPlan: ' + planCommit + ':docs/superpowers/plans/2026-12-25-end-week-speed.md\nBase: ' + base + '\nTree: ' + baseTree + '\nAuthority: Tân approved variant A, “Duyệt tăng tốc End Week”.\n\nRuling: use the authorized local-drafts folder for the execution ledger; preserve all delivery evidence. Orchestrator assigns independent review to Tester after this Builder pass; no extra delegate.\nPre-flight: Task 1 keeps hasWeeklyKeys signature; Task 2 exports copyData directly from canonical-state, consumed by exactly three simulation files. S_C01 may use simulation fixture as the plan permits. No save schema or command validation edits.\nHelper correction (one): unquoted ^{tree} was split by PowerShell in an initial read command; corrected using spawnSync argument arrays, shell:false. No repository file was edited by that failed read.\n');
  save('starting-state.json', { assignedExecutionEnvironment: wt, threadAttached: false, worktreeList: git(['worktree', 'list', '--porcelain']), branchBefore: git(['branch', '--show-current']), headBefore: git(['rev-parse', 'HEAD']), base, baseTree, clean: true, createdWorktrees: 0 });
  console.log(run(['switch', '-c', 'feat/end-week-speed', base], { log: 'setup.txt' }).packet);
  if (git(['rev-parse', 'HEAD']) !== base || git(['status', '--porcelain=v1']) !== '') throw Error('HOLD: branch setup differs');
  console.log('NPM_CI_START ' + new Date().toISOString());
  const r = npm(['ci'], { log: 'npm-ci.txt' });
  console.log(r.packet);
  ledger('Step 1 complete: reused clean C4 worktree, base tree verified, feat/end-week-speed created, npm ci exit 0.');
} else if (action === 'read') {
  for (const name of process.argv.slice(3)) { console.log('FILE ' + name + '\n' + fs.readFileSync(path.join(wt, name), 'utf8')); }
} else if (action === 'git') {
  console.log(run(process.argv.slice(3)).body);
} else if (action === 'red-keys-clones') {
  ledger('Helper path correction (one): rg was given literal Windows wildcard path arguments; corrected once with rg --files -g. Distinct from the earlier PowerShell tree argument correction; neither touched repository content.');
  const files = ['packages/core/src/domain/__tests__/canonical-state.test.ts', 'packages/simulation/src/__tests__/end-week-checks.test.ts'];
  const r = npm(['test', '--', ...files], { log: 'red-keys-clones.txt', expected: 1 });
  console.log(r.packet);
  save('red-keys-clones.json', { head: git(['rev-parse', 'HEAD']), exitCode: r.status });
} else if (action === 'red') {
  const files = ['packages/core/src/domain/__tests__/canonical-state.test.ts', 'packages/simulation/src/__tests__/end-week-checks.test.ts'];
  const r = npm(['test', '--', ...files], { log: 'red-tests.txt', expected: 1 });
  console.log(r.packet);
  save('red-proof.json', { head: git(['rev-parse', 'HEAD']), exitCode: r.status, priorIsolatedLog: 'red-keys-clones.txt', baseCloneCounts: [18, 52], npcCounts: [3, 20] });
  ledger('RED Tasks 1 and 2: isolated C3_F02 failed with 2/3 key reads; C3_F09 failed on the late symbol; clone counts were 18 and 52 for 3 and 20 NPCs. New copy tests fail because copyData is missing. C3_K01/C3_K02 unchanged. S_C01 uses simulation fixture as allowed by the plan.');
} else if (action === 'red-commit') {
  const allowed = ['packages/core/src/domain/__tests__/canonical-state.test.ts', 'packages/simulation/src/__tests__/end-week-checks.test.ts'];
  if (git(['diff', '--name-only']).split('\n').some(name => !allowed.includes(name))) throw Error('HOLD: RED scope differs');
  run(['diff', '--check'], { log: 'commits.txt' });
  save('test-diff.txt', run(['diff', base, '--', ...allowed]).stdout);
  run(['add', '--', ...allowed], { log: 'commits.txt' });
  const tree = git(['write-tree']);
  console.log(run(['commit', '-m', 'test: one read of the keys and a plain copy'], { log: 'commits.txt' }).packet);
  const head = git(['rev-parse', 'HEAD']);
  save('test-commit.json', { head, tree, base, redTestsExit: 1 });
  ledger('RED committed: ' + head + ', tree ' + tree + '.');
} else if (action === 'green-focused' || action === 'green-core-simulation') {
  const focused = ['packages/core/src/domain/__tests__/canonical-state.test.ts', 'packages/simulation/src/__tests__/end-week-checks.test.ts'];
  const r = npm(['test', '--', ...(action === 'green-focused' ? focused : ['packages/core', 'packages/simulation'])], { log: action + '.txt' });
  console.log(r.packet);
  save(action + '.json', { headBeforeProductCommit: git(['rev-parse', 'HEAD']), exitCode: r.status, workingDiffFromBase: git(['diff', '--stat', base]) });
  ledger(action + ': exit 0. See full test counts in ' + action + '.txt.');
} else if (action === 'gates-push') {
  const products = ['packages/core/src/domain/canonical-state.ts', 'packages/simulation/src/world-npc-apply.ts', 'packages/simulation/src/npc-life-week.ts', 'packages/simulation/src/society-week.ts'];
  const tests = ['packages/core/src/domain/__tests__/canonical-state.test.ts', 'packages/simulation/src/__tests__/end-week-checks.test.ts'];
  const allowed = [...products, ...tests];
  if (git(['diff', '--name-only', base]).split('\n').some(name => !allowed.includes(name))) throw Error('HOLD: final scope differs');
  const diff = run(['diff', base]).stdout;
  save('final-diff.txt', diff);
  const patterns = {
    privateKey: /-----BEGIN (?:RSA |EC |OPENSSH )?PRIVATE KEY-----/,
    githubToken: /\b(?:gh[pousr]_[A-Za-z0-9]{30,}|github_pat_[A-Za-z0-9_]{30,})\b/,
    serviceToken: /\bsk-[A-Za-z0-9_-]{24,}\b/,
    awsAccess: /\b(?:AKIA|ASIA)[A-Z0-9]{16}\b/,
  };
  const hits = Object.entries(patterns).filter(([, pattern]) => pattern.test(diff)).map(([name]) => name);
  save('secret-scan.json', { scope: 'full branch diff from ' + base, patterns: Object.keys(patterns), hits, exitCode: hits.length ? 1 : 0 });
  if (hits.length) throw Error('HOLD: secret pattern in diff');
  run(['add', '--', ...products], { log: 'commits.txt' });
  const testedHead = git(['rev-parse', 'HEAD']), testedTree = git(['write-tree']);
  const header = `TESTED_HEAD_BEFORE_PRODUCT_COMMIT=${testedHead}\nTESTED_GIT_TREE=${testedTree}\nBASE=${base}\nThe release orders gates before the product commit; the committed tree must equal this tested staged tree.\n\n`;
  save('gates-1-7.txt', header);
  const gates = [
    ['git', ['diff', '--check', 'origin/main...HEAD']],
    ['npm', ['run', 'lint']],
    ['npm', ['run', 'typecheck']],
    ['npm', ['run', 'check:architecture']],
    ['npm', ['run', 'test:architecture']],
    ['npm', ['test']],
    ['npm', ['run', 'build']],
  ];
  const outcomes = [];
  for (const [i, [bin, args]] of gates.entries()) {
    const log = `gate-${i + 1}.txt`;
    save(log, header);
    console.log(`START_GATE_${i + 1} ${new Date().toISOString()}`);
    const r = bin === 'git' ? run(args, { log }) : npm(args, { log });
    fs.appendFileSync(path.join(dir, 'gates-1-7.txt'), r.packet + '\n');
    if (i === 0) {
      for (const extraArgs of [['diff', '--cached', '--check'], ['diff', '--check', base]]) {
        const extra = run(extraArgs, { log });
        fs.appendFileSync(path.join(dir, 'gates-1-7.txt'), extra.packet + '\n');
      }
    }
    outcomes.push({ gate: i + 1, command: [bin, ...args], exitCode: r.status });
    save('gates-results.json', { testedHeadBeforeProductCommit: testedHead, testedTree, outcomes });
    ledger(`Gate ${i + 1}: exit ${r.status}, log ${log}.`);
    console.log(`DONE_GATE_${i + 1}\n` + r.body.split('\n').slice(-18).join('\n'));
  }
  if (git(['write-tree']) !== testedTree || git(['diff', '--name-only']) !== '') throw Error('HOLD: tree changed during gates');
  console.log(run(['commit', '-m', 'perf: read the keys once and copy game data directly'], { log: 'commits.txt' }).packet);
  const head = git(['rev-parse', 'HEAD']), tree = git(['rev-parse', 'HEAD^{tree}']);
  if (tree !== testedTree) throw Error('HOLD: product commit tree differs from gates');
  save('product-commit.json', { head, tree, testCommit: testedHead, base, testedTreeIdentical: true });
  console.log(run(['push', '-u', 'origin', 'feat/end-week-speed'], { log: 'push.txt' }).packet);
  const remote = git(['ls-remote', 'origin', 'refs/heads/feat/end-week-speed']);
  if (remote.split(/\s+/)[0] !== head || git(['status', '--porcelain=v1']) !== '') throw Error('HOLD: remote head or clean status differs');
  save('push-proof.json', { head, tree, remote, branch: 'feat/end-week-speed', status: '', utc: new Date().toISOString() });
  ledger('Product committed and pushed immediately after gates: ' + head + ', tree ' + tree + '. Remote head verified; worktree clean.');
  console.log('PUSHED_HEAD=' + head + '\nTREE=' + tree);
} else if (action === 'baseline' || action === 'head-timing') {
  const n = process.argv[3];
  if (!['1', '2'].includes(n)) throw Error('HOLD: timing run must be 1 or 2');
  const head = git(['rev-parse', 'HEAD']);
  if (git(['status', '--porcelain=v1']) !== '') throw Error('HOLD: dirty timing state');
  if (action === 'baseline' && head !== base) throw Error('HOLD: baseline not at base');
  const prefix = action === 'baseline' ? 'baseline' : 'head';
  if (action === 'head-timing') {
    const pushed = JSON.parse(fs.readFileSync(path.join(dir, 'push-proof.json'), 'utf8'));
    if (head !== pushed.head || git(['rev-parse', 'HEAD^{tree}']) !== pushed.tree) throw Error('HOLD: head timing not at pushed tree');
    const check = '$other = @(Get-CimInstance Win32_Process | Where-Object { $_.ProcessId -ne $PID -and $_.CommandLine -match "(vitest|playwright|npm-cli\\.js|[\\\\/]tsc(?:[ .]|$)|eslint\\.js|end-week-timing\\.mjs)" } | Select-Object ProcessId, Name); ConvertTo-Json -InputObject $other -Compress';
    const workloads = run(['-NoProfile', '-Command', check], { bin: 'powershell.exe', log: `head-${n}-workloads.txt` });
    const others = JSON.parse(workloads.stdout.trim() || '[]');
    if (others.length) throw Error('HOLD: another test/build/timing workload is running');
    save(`head-${n}-environment.json`, { head, tree: pushed.tree, otherTestBuildTimingWorkloads: others, runningDelegatesStartedByBuilder: 0, timingExecutedSerially: true, utc: new Date().toISOString() });
  }
  const r = run([path.join(dir, 'end-week-timing.mjs'), wt, path.join(dir, `${prefix}-${n}.json`)], { bin: process.execPath, log: `${prefix}-${n}.txt`, expected: 'zeroOrOne' });
  console.log(r.packet);
  const data = JSON.parse(fs.readFileSync(path.join(dir, `${prefix}-${n}.json`), 'utf8'));
  if (data.head !== head || data.status !== '' || data.rows.length !== 3 || data.rows.some(row => row.count !== 200 || row.samples.length !== 200)) throw Error('HOLD: timing metadata differs');
  if (action === 'baseline' && data.tree !== baseTree) throw Error('HOLD: baseline tree differs');
  if (action === 'head-timing') {
    const before = JSON.parse(fs.readFileSync(path.join(dir, 'baseline-1.json'), 'utf8'));
    if (data.rows.some((row, i) => row.resultSha256 !== before.rows[i].resultSha256)) throw Error('HOLD: result hash differs from baseline');
    if (r.status !== 0 || !data.met) throw Error('HOLD: head timing cap failed');
  }
  if (action === 'baseline' && n === '2') {
    const first = JSON.parse(fs.readFileSync(path.join(dir, 'baseline-1.json'), 'utf8'));
    if (data.rows.some((row, i) => row.resultSha256 !== first.rows[i].resultSha256)) throw Error('HOLD: baseline result hashes differ');
  }
  ledger(`${prefix} timing ${n}: exit ${r.status}, medians ${data.rows.map(row => row.median.toFixed(3)).join(', ')} ms; hashes preserved in JSON.`);
} else if (action === 'report') {
  const pushed = JSON.parse(fs.readFileSync(path.join(dir, 'push-proof.json'), 'utf8'));
  const redCommit = JSON.parse(fs.readFileSync(path.join(dir, 'test-commit.json'), 'utf8'));
  const productCommit = JSON.parse(fs.readFileSync(path.join(dir, 'product-commit.json'), 'utf8'));
  const gates = JSON.parse(fs.readFileSync(path.join(dir, 'gates-results.json'), 'utf8'));
  const timing = Object.fromEntries(['baseline-1', 'baseline-2', 'head-1', 'head-2'].map(name => [name, JSON.parse(fs.readFileSync(path.join(dir, name + '.json'), 'utf8'))]));
  const median = samples => { const sorted = [...samples].sort((a, b) => a - b); return (sorted[(sorted.length - 1) >> 1] + sorted[sorted.length >> 1]) / 2; };
  const rows = timing['baseline-1'].rows.map((row, i) => {
    const all = Object.values(timing).map(data => data.rows[i]);
    if (all.some(other => other.label !== row.label || other.resultSha256 !== row.resultSha256)) throw Error('HOLD: report result hashes differ');
    const before = median([...timing['baseline-1'].rows[i].samples, ...timing['baseline-2'].rows[i].samples]);
    const after = median([...timing['head-1'].rows[i].samples, ...timing['head-2'].rows[i].samples]);
    return { label: row.label, baselineMediansMs: [timing['baseline-1'].rows[i].median, timing['baseline-2'].rows[i].median], headMediansMs: [timing['head-1'].rows[i].median, timing['head-2'].rows[i].median], baselinePooledMedianMs: before, headPooledMedianMs: after, reductionPercent: 100 * (before - after) / before, resultSha256: row.resultSha256, hashesEqualAcrossAllFourRuns: true };
  });
  const counts = name => {
    const body = fs.readFileSync(path.join(dir, name), 'utf8').replace(/\u001b\[[0-9;]*m/g, '');
    const match = [...body.matchAll(/Tests\s+(\d+) passed\s*\((\d+)\)/g)].at(-1);
    if (!match) throw Error('HOLD: missing test summary in ' + name);
    return { passed: Number(match[1]), total: Number(match[2]), exitCode: 0, log: name };
  };
  if (git(['rev-parse', 'HEAD']) !== pushed.head || git(['rev-parse', 'HEAD^{tree}']) !== pushed.tree || git(['status', '--porcelain=v1']) !== '') throw Error('HOLD: final checkout differs');
  const remote = git(['ls-remote', 'origin', 'refs/heads/feat/end-week-speed']);
  if (remote.split(/\s+/)[0] !== pushed.head) throw Error('HOLD: final remote differs');
  const report = {
    verdict: 'BUILDER_LOCAL_PASS', branch: 'feat/end-week-speed', base, baseTree, head: pushed.head, tree: pushed.tree, planCommit,
    commits: [redCommit, productCommit],
    tests: { red: { failed: 7, passed: 130, total: 137, exitCode: 1, log: 'red-tests.txt', isolatedLog: 'red-keys-clones.txt' }, focused: counts('green-focused.txt'), coreSimulation: counts('green-core-simulation.txt'), allUnit: counts('gate-6.txt'), architecture: { passed: 154, total: 154, exitCode: 0, log: 'gate-5.txt' } },
    gates, clones: { npcCounts: [3, 20], baseline: [18, 52], head: [7, 7], evidence: ['red-keys-clones.txt', 'green-focused.txt'] }, timing, comparison: rows,
    constraints: { changedFiles: git(['diff', '--name-only', base, pushed.head]).split('\n'), existingTestsChanged: ['C3_F02', 'C3_F09 first half only', 'End Week makes no extra copy'], characterLifeCommandUnchanged: true, tileTrialApplyUnchanged: true, completePrePostValidationRetained: true, noCacheOrSkippedCheck: true, ruleset: 20, saveFormat: 20, newDependencies: 0, browserRun: false, localFullSmoke: 'Not run, as explicitly required by this Builder release; Tester owns full smoke.', prOpened: false, merged: false },
    review: { builderDiffReview: 'Completed: four product files and two test files only; key snapshot checked against names, sparse expected-key behavior retained, recursive copy normalizes null prototypes and preserves own __proto__, complete command validation unchanged.', independentReview: 'Pending Orchestrator Tester and Codex Cloud; no independent-review PASS claimed.' },
    helperCorrections: ['PowerShell split an unquoted ^{tree} read argument; corrected once with spawnSync argument array, shell:false.', 'rg received literal wildcard file path arguments on Windows; corrected once with rg --files -g. Distinct issue; no recurrence.'],
    environments: { executionWorktree: wt, retainedReason: 'Pushed branch and clean tested checkout retained for Tester.', createdWorktrees: 0, removedWorktrees: 0, existingOtherTrackedWorkUnchanged: true, deliveryCopiedToMainCheckout: true, storageReclaimedBytes: 0 },
    remainingAcceptance: 'Tester cloud: gates 1–7, full smoke, eight alternating timing pairs with >=20% gain in each case, equal hashes, 400,000 plain-value key comparisons, 500-seed guard bot in both difficulties. Orchestrator opens the PR after Tester passes and arranges Codex Cloud review.',
    utc: new Date().toISOString(),
  };
  if (gates.outcomes.length !== 7 || gates.outcomes.some(gate => gate.exitCode !== 0) || gates.testedTree !== pushed.tree) throw Error('HOLD: gates evidence differs');
  save('report.json', report);
  const comparison = rows.map(row => `| ${row.label} | ${row.baselineMediansMs.map(ms => ms.toFixed(3)).join(' / ')} | ${row.headMediansMs.map(ms => ms.toFixed(3)).join(' / ')} | ${row.reductionPercent.toFixed(1)}% |`).join('\n');
  const hashes = rows.map(row => `- ${row.label}: \`${row.resultSha256}\``).join('\n');
  const gateLines = gates.outcomes.map(gate => `| ${gate.gate} | \`${gate.command.join(' ')}\` | ${gate.exitCode} |`).join('\n');
  save('README.md', `# End Week speed — Builder delivery\n\nVerdict: **BUILDER_LOCAL_PASS**. Independent Tester and Cloud review remain pending.\n\nBranch: \`feat/end-week-speed\`\n\nBase: \`${base}\`\n\nBase tree: \`${baseTree}\`\n\nPushed head: \`${pushed.head}\`\n\nHead tree: \`${pushed.tree}\`\n\nApproved plan: \`${planCommit}:docs/superpowers/plans/2026-12-25-end-week-speed.md\`\n\nOwner authority, verbatim: “Duyệt tăng tốc End Week” (variant A, 2026-12-25).\n\n## Commits and behavior\n\n1. \`${redCommit.head}\` — test: one read of the keys and a plain copy. RED: 7 failed / 130 passed (137); isolated evidence exposes 2/3 key reads and 18/52 clones.\n2. \`${pushed.head}\` — perf: read the keys once and copy game data directly. Gates tested staged Git tree \`${pushed.tree}\`; the product commit has that identical tree. Pushed immediately after gates, remote head verified.\n\nOnly the six authorized paths changed. Existing test edits are C3_F02, the first half of C3_F09, and End Week makes no extra copy. S_C01 uses the simulation fixture as permitted by the plan. S_K01/S_K02 retain wrong-name and sparse-key cases; S_C04 checks every returned object is detached from input.\n\nThe key check reads once and compares the captured names. copyData copies validated acyclic data, normalizes null-prototype records, retains own __proto__ as a data key, and makes frozen input writable in the copy. Command validation is complete before and after; no cache or skipped check. character-life-command.ts and tile-trial-apply.ts are unchanged and retain structuredClone. No new dependency, ruleset 20 and save format v20 unchanged.\n\n## Verification\n\n- Focused: ${report.tests.focused.passed}/${report.tests.focused.total}, exit 0.\n- Core/simulation: ${report.tests.coreSimulation.passed}/${report.tests.coreSimulation.total}, exit 0.\n- Full unit: ${report.tests.allUnit.passed}/${report.tests.allUnit.total}, exit 0.\n- Architecture: 154/154, exit 0.\n- structuredClone calls: exactly 7 for both 3 and 20 NPCs (baseline 18 and 52).\n\n| Gate | Command | Exit |\n|---|---|---|\n${gateLines}\n\nGates ran in order before the product commit, per the release. Gate 1 also checked the staged changes and full diff from the base. Header and final tree proof are in gates-1-7.txt, gates-results.json and product-commit.json. Full smoke and browser were not run on TUF, as explicitly instructed; no PR was opened.\n\n## TUF timing\n\nTwo serial runs per version, 100 NPCs, 32 warmups and 200 samples per case per run, using the unmodified C3 timing script. Baselines ran before any product/test edit. Head runs used the pushed commit with a clean checkout and no other detected test/build/timing workload.\n\n| Case | Base median run 1 / 2, ms | Head median run 1 / 2, ms | Reduction of pooled 400-sample median |\n|---|---|---|---|\n${comparison}\n\nEvery head case is below 50 ms in each run. All three result hashes match the baseline in all four runs:\n\n${hashes}\n\nRaw samples, all per-run hashes, command exits and UTC times are in baseline-1/2.json/txt and head-1/2.json/txt. report.json includes the two complete baseline and head result sets and pooled medians. Result hashes are measurement outputs; repository identity and scope were decided by Git commits and trees. SHA256SUMS.txt protects delivery files only.\n\n## Helper corrections and environment\n\nTwo distinct read-command issues were each corrected once: PowerShell split an unquoted ^{tree} argument; rg received literal wildcard path arguments on Windows. Both are recorded in progress.md; neither changed repository content or recurred. All subsequent orchestration uses spawnSync argument arrays, shell:false, and npm-cli.js through process.execPath.\n\nReused ${wt}; no worktree or clone created or deleted. The execution checkout is retained clean for Tester, and other existing worktrees were untouched. Storage reclaimed: 0 bytes. Local evidence is retained in C:/Users/ADMIN/.t3/local-drafts/end-week-speed/.\n\n## Next action\n\nOrchestrator: send the pushed head and this delivery to Tester. Cloud acceptance still requires gates 1–7, full smoke, eight alternating timing pairs (>=20% faster in each case), 400,000 random plain-value comparisons, the 500-seed guard bot in both difficulties, and Codex Cloud review before the Orchestrator opens the PR.\n`);
  const readmePath = path.join(dir, 'README.md');
  const readme = fs.readFileSync(readmePath, 'utf8')
    .replace('and Codex Cloud review before the Orchestrator opens the PR.', 'then the Orchestrator opens the PR after Tester passes and arranges Codex Cloud review.')
    .replace('and other existing worktrees were untouched.', 'and other existing tracked work was unchanged. The authorized delivery copy is untracked in the main project checkout.');
  fs.writeFileSync(readmePath, readme, 'utf8');
  if (!fs.readFileSync(readmePath, 'utf8').includes('Duyệt tăng tốc End Week')) throw Error('HOLD: owner quote did not survive UTF-8 write');
  ledger('Step 5 complete: two pushed-head timings below 50 ms; all three hashes equal both baselines. Builder delivery complete; independent Tester and Cloud review pending.');
  const deliveryPatterns = { email: /[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/i, privateKey: /-----BEGIN (?:RSA |EC |OPENSSH )?PRIVATE KEY-----/, githubToken: /\b(?:gh[pousr]_[A-Za-z0-9]{30,}|github_pat_[A-Za-z0-9_]{30,})\b/, serviceToken: /\bsk-[A-Za-z0-9_-]{24,}\b/, awsAccess: /\b(?:AKIA|ASIA)[A-Z0-9]{16}\b/ };
  const contentHits = [];
  for (const name of fs.readdirSync(dir)) {
    const full = path.join(dir, name);
    if (!fs.statSync(full).isFile()) continue;
    if (fs.statSync(full).size > 5 * 1024 * 1024 || name === 'trace.zip') throw Error('HOLD: oversized or disallowed delivery file');
    const content = fs.readFileSync(full, 'utf8');
    for (const [pattern, regex] of Object.entries(deliveryPatterns)) if (regex.test(content)) contentHits.push({ name, pattern });
  }
  save('delivery-content-scan.json', { checkedUtc: new Date().toISOString(), patterns: Object.keys(deliveryPatterns), hits: contentHits, exitCode: contentHits.length ? 1 : 0, maxFileBytes: 5 * 1024 * 1024 });
  if (contentHits.length) throw Error('HOLD: prohibited content in delivery');
  const { createHash } = require('node:crypto');
  const sums = fs.readdirSync(dir).filter(name => name !== 'SHA256SUMS.txt' && fs.statSync(path.join(dir, name)).isFile()).sort().map(name => createHash('sha256').update(fs.readFileSync(path.join(dir, name))).digest('hex') + '  ' + name).join('\n') + '\n';
  save('SHA256SUMS.txt', sums);
  const destination = 'C:/Users/ADMIN/Desktop/Thông tin/Build-Settlement/docs/codex-handoff/carry-over/end-week-speed-local/delivery';
  fs.mkdirSync(destination, { recursive: true });
  let bytes = 0;
  for (const name of fs.readdirSync(dir)) {
    const from = path.join(dir, name);
    if (!fs.statSync(from).isFile()) continue;
    const to = path.join(destination, name), data = fs.readFileSync(from);
    if (fs.existsSync(to) && !fs.readFileSync(to).equals(data)) throw Error('HOLD: preserving a different existing delivery file ' + name);
    fs.writeFileSync(to, data); bytes += data.length;
  }
  console.log(JSON.stringify({ head: pushed.head, tree: pushed.tree, tests: report.tests, clones: report.clones, comparison: rows, delivery: destination, bytes, files: fs.readdirSync(destination).length }, null, 2));
} else throw Error('HOLD: unknown helper action ' + action);
module.exports = { wt, dir, base, baseTree, save, ledger, run, git, npm };

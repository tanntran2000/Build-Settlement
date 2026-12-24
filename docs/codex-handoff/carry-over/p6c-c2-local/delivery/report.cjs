const fs = require('node:fs');
const path = require('node:path');
const cp = require('node:child_process');
const crypto = require('node:crypto');
const dir = __dirname;
const wt = 'C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p6c-c1';
const base = 'c19d4a1889cac0bcc6ce1a8e4c21889c3ec77004';
const expectedHead = '531be7584f855c38418598f672630e1fe44fcd92';
const expectedTree = '709d595c5b3f08ce76ab44be87d27d1b1488d754';
const read = name => fs.readFileSync(path.join(dir, name), 'utf8');
const json = name => JSON.parse(read(name));
const write = (name, value) => fs.writeFileSync(path.join(dir, name), value, 'utf8');
const writeJson = (name, value) => write(name, JSON.stringify(value, null, 2) + '\n');
const ensure = (condition, message) => { if (!condition) throw Error(message); };
function git(...args) {
  const r = cp.spawnSync('git', args, { cwd: wt, shell: false, encoding: 'utf8', windowsHide: true });
  ensure(!r.error && r.status === 0, `Report Git command failed: ${args.join(' ')} (${r.status})`);
  return r.stdout.trim();
}
function main() {
  const head = git('rev-parse', 'HEAD'), tree = git('rev-parse', 'HEAD^{tree}'), status = git('status', '--porcelain');
  ensure(head === expectedHead && tree === expectedTree && status === '', 'Final HEAD/tree/status differs from approved delivery');
  const remoteHead = git('ls-remote', '--heads', 'origin', 'refs/heads/feat/p6c-c2').split(/\s+/)[0];
  ensure(remoteHead === head, 'Remote branch no longer matches delivery HEAD');
  const red = json('red-proof.json'), testsCommit = json('test-commit.json'), productCommit = json('product-commit.json');
  const gates = Array.from({ length: 7 }, (_, i) => ({ gate: i + 1, log: `gate-${i + 1}-r2.txt`, ...json(`gate-${i + 1}-r2.result.json`) }));
  ensure(gates.every(g => g.exitCode === 0 && g.head === head && g.testedTree === tree), 'Gate evidence does not match exact pushed HEAD/tree');
  const unitText = read('gate-6-r2.txt');
  ensure(/Tests\s+5576 passed\s*\(5576\)/.test(unitText) && /Test Files\s+236 passed\s*\(236\)/.test(unitText), 'Full unit evidence totals mismatch');
  const timings = [json('timing-1.json'), json('timing-2.json')];
  ensure(timings.every(t => t.head === head && t.tree === tree && t.status === '' && t.met && t.rows.length === 3 && t.rows.every(r => r.npcs === 100 && r.count === 200 && r.warmups === 32 && r.median < 50)), 'Timing evidence mismatch');
  ensure(timings[0].rows.every((r, i) => r.resultSha256 === timings[1].rows[i].resultSha256), 'Timing result hashes differ between runs');
  const balanceMatch = unitText.match(/C2_BALANCE\s+(\{[^\r\n]+\})/);
  const localBalance = balanceMatch ? JSON.parse(balanceMatch[1]) : null;
  const changes = git('diff', '--name-status', base + '...HEAD').split('\n').filter(Boolean);
  ensure(changes.length === 17, 'Delivery file count differs from two approved patches');
  const push = json('push.result.json');
  const report = {
    status: 'BUILDER_COMPLETE_PENDING_CLOUD_TESTER', utc: new Date().toISOString(),
    workPackage: 'P6-C C2 weekly rules of worn items', branch: 'feat/p6c-c2', base, head, tree, remoteHead, worktree: wt, statusObserved: status,
    sourceCommit: '8fd7edc107bd347c257ea89a54bbf7c3da4a0d1f', planSpecCommit: 'f19bba60bb11fa7cc9629c1b4734219448c59de1',
    approvals: ['Duyệt plan, làm C1', 'Duyệt thêm 1 file', 'Cho T3 làm tiếp C2'],
    testCommit: testsCommit, productCommit, red,
    focusedGreen: { files: 6, passed: 292, total: 292, exitCode: json('green-focused.result.json').exitCode },
    gates, unit: { files: 236, passed: 5576, total: 5576, exitCode: 0 }, architectureTests: { passed: 154, failed: 0, exitCode: 0 },
    push: { ...push, remoteHead, secondsAfterBuild: (Date.parse(push.utcStart) - Date.parse(gates[6].utcEnd)) / 1000 },
    timings: timings.map((t, i) => ({ file: `timing-${i + 1}.json`, ...t })),
    localBalance, balanceEvidence: localBalance ? 'C2_BALANCE JSON captured in full unit log.' : 'C2_B01 passed in the full unit suite; the default reporter did not emit its JSON. No additional diagnostic or rerun was made.',
    cloudBalanceFromApprovedPlan: { source: 'plan.md Correction 3.8; cloud measurements, not newly measured on TUF', mainPercent: 60.4, shippedC2Percent: 60.4, boredomEnabledPercent: 63.0, deltaPoints: 2.6, limitPoints: 5, allDarkDeltaPoints: 8.1 },
    changes, scope: 'Exact approved test and product trees; no custom product or test changes, no dependency/ruleset/state-key/command additions.',
    warnings: ['npm ci exited 0 with an esbuild postinstall allowScripts notice.', 'Build exited 0 with Vite large-chunk advisory.'],
    interruptions: ['Initial node -e comparison helper quoting failure; byte integrity subsequently confirmed independently by relay.', 'First patch-application helper retained literal quotes; no patch applied on that failed attempt.', 'Optional rg diagnostic used invalid wildcard path; prior gate 6 interrupted. Diagnostic dropped; all gates rerun in order at exact HEAD with streaming logs.'],
    prohibitedActions: 'No PR opened, browser run, full smoke on TUF, merge, force push, amend, stash, reset or clean.',
    testerHandoff: 'Cloud Tester runs full smoke and required independent review at this exact head. Orchestrator opens the PR later and commits exact-head evidence to its approved docs branch before G5.',
    environments: { retained: [{ path: wt, reason: 'Reused approved p6c-c1 environment, now feat/p6c-c2; clean and retained for Tester/Orchestrator handoff.' }], others: 'Other pre-existing worktrees left untouched.', created: 0, removed: 0, reclaimedBytes: 0 }
  };
  writeJson('report.json', report);
  const gateLog = ['P6-C C2 exact-head gates 1–7', `HEAD ${head}`, `TREE ${tree}`, `BASE ${base}`, 'All logs below are the complete ordered rerun after the read-only diagnostic HOLD was released.', '', ...gates.flatMap(g => [`===== GATE ${g.gate} =====`, read(g.log), ''])].join('\n');
  write('gates-1-7.txt', gateLog);
  const balanceText = localBalance ? 'Local balance output: `' + JSON.stringify(localBalance) + '`.' : report.balanceEvidence + ' The approved plan records cloud baseline 60.4%, shipped C2 60.4%, boredom enabled 63.0% (+2.6 points, cap 5). Those figures are cloud evidence, not a new TUF baseline run.';
  const timingRows = timings[0].rows.map((r, i) => `| ${r.label} | ${r.median.toFixed(4)} | ${timings[1].rows[i].median.toFixed(4)} | PASS |`).join('\n');
  const gateRows = gates.map(g => `| ${g.gate} | \`${g.command}\` | ${g.exitCode} | [${g.log}](${g.log}) |`).join('\n');
  const fileRows = changes.map(change => { const [kind, file] = change.split('\t'); return `| ${kind} | ${file} |`; }).join('\n');
  write('README.md', `# P6-C C2 — Builder delivery

Builder work is complete. Branch \`feat/p6c-c2\` is pushed at **${head}**. Its tree is **${tree}**, exactly the approved combined tree. Full smoke and independent review remain with the Cloud Tester; no PR was opened on TUF.

## Identity and authority

| Field | Value |
| --- | --- |
| Base | ${base} |
| Tests commit | ${testsCommit.head} |
| Tests tree | ${testsCommit.tree} |
| Product HEAD / remote HEAD | ${head} |
| Product tree | ${tree} |
| Brief and artifact source | 8fd7edc107bd347c257ea89a54bbf7c3da4a0d1f |
| Approved plan/spec with Corrections 1–3 | f19bba60bb11fa7cc9629c1b4734219448c59de1 |
| Worktree | ${wt} |
| Final Git status | clean |

Owner decisions, verbatim: “Duyệt plan, làm C1”; “Duyệt thêm 1 file” (simulation/src/household-week.ts); “Cho T3 làm tiếp C2”. The relay also released the optional read-only diagnostic HOLD under standing approval.

## What now works

Weekly gear effects, underwear bonuses, gag restrictions, long-wear limits, Lust drift, pheromone and taking items off are verified by the approved tests. Items return without loss, long gear alone never makes wear permanent, and seeded execution/save-load remains deterministic. Boredom remains disabled. Product and tests were applied without changes to their approved patches.

Step 0: seven test files (+372/-1), ten product files (+154/-25); 552 changed lines overall. C033 only aligns fixture opening Lust with its Lust; expected values stay unchanged. The bot gains an independent checkGear oracle, and bot-self/report tests gain rows. Product paths match C2 plus approved household-week.ts. Correction 3 explains why workshop-operation.ts, report-letters.ts and the command generator need no product edits.

## RED and GREEN evidence

| Stage | Result | Exit | Evidence |
| --- | --- | --- | --- |
| Tests-only tree | exact 910d04ead3f8902d0cc96ee56c6e5752aac5e0ed | 0 | test-commit.json |
| RED, six files only | 44 failed / 248 passed (292) | 1, expected | red.txt, red-proof.json |
| RED distribution | gear 22; npc-gear-week 16; C2_GUARD_GEAR six rows | — | red.txt |
| Focused GREEN | 292 passed in six files | 0 | green-focused.txt |
| Full unit suite | 5,576 passed in 236 files | 0 | gate-6-r2.txt |
| Architecture tests | 154 passed, 0 failed | 0 | gate-5-r2.txt |
| Targeted staged sensitive-content scan | zero matches | 0 | secret-scan.json |

Both commits have the required messages. The product was committed after focused GREEN and before gates so every gate ran at the exact final HEAD required by binding AGENTS §6. No pushed commit was amended.

## Gates 1–7 and immediate push

All seven gates ran in order at ${head}, tree ${tree}. Child stdout/stderr streamed directly to log files during execution; UTC start/end and exit codes are recorded. [gates-1-7.txt](gates-1-7.txt) contains all seven full logs.

| Gate | Command | Exit | Full log |
| --- | --- | --- | --- |
${gateRows}

The branch was pushed ${report.push.secondsAfterBuild.toFixed(3)} seconds after build finished. Push exited 0; remote HEAD was checked after push and again for this report. See push.txt and push-proof.json. The Vite large-chunk advisory and npm ci esbuild allowScripts notice are preserved; both commands exited 0.

## Timing: both runs meet the median limit

The unmodified supplied end-week-timing.mjs ran twice, sequentially after gates/build/push with no concurrent task command. Each case has 100 NPCs, 32 warmups and 200 samples; clone/validation/hashing stay outside the timer. Raw samples and machine metadata are in [timing-1.json](timing-1.json) and [timing-2.json](timing-2.json). Both script exits were 0, met=true, and result hashes agree across runs.

| Case | Run 1 median ms | Run 2 median ms | Limit: <50 ms |
| --- | ---: | ---: | --- |
${timingRows}

The supplied script also records cold, p95 and max values. The acceptance criterion is the median; no timing threshold was altered.

${balanceText}

No separate 500-seed or worn-item bot batch was rerun on TUF; the cloud run described in the approved plan is not claimed as a local run. The exact-head full smoke and further Tester checks remain pending in the cloud.

## Changed files

| Status | File |
| --- | --- |
${fileRows}

## Preserved HOLD history and handoff

HOLD.md, HOLD.json, HOLD-resumed.md, HOLD-resumed.json, HOLD-search.md and HOLD-search.json remain unchanged. They document two helper quoting failures and the optional read-only diagnostic failure. The optional diagnostic was dropped. No product change was made to resolve tooling failures. The earlier interrupted gate 6 has no completed result and is superseded by the complete ordered rerun; it is not reported as a unit-test failure.

The old helper remains in run-before-argv.cjs; run.cjs now passes argument arrays with shell:false and streams logs. The report helper is report.cjs. Initial artifact copies were exported byte-exact using cmd Git redirection and Get-FileHash; the relay independently confirmed all three SHA256 values against Git blobs. SHA256SUMS.txt hashes the delivered artifacts.

No PR, browser run, full smoke on TUF, merge, force push, amend, stash, reset or clean occurred. All scope, tests and expected trees stayed unchanged. No new dependency, command, state key, ruleset or screen change was added.

The approved p6c-c1 worktree is retained, clean, on feat/p6c-c2 for handoff. Other worktrees were left untouched; no auxiliary worktree was created or removed. No cleanup was performed and no storage reclamation is claimed.

Cloud Tester: use exact HEAD ${head} for full smoke and independent review. Orchestrator: open the PR after the Tester pass and commit these exact-head evidence files to the approved docs branch before G5. This local packet alone is not the G5 evidence commit.

Next action (under two minutes): read this README and hand the exact HEAD to the Cloud Tester.
`);
  fs.appendFileSync(path.join(dir, 'progress.md'), new Date().toISOString() + ` Builder complete: RED 44/248, focused GREEN 292/292, gates 1–7 exit 0 at ${head}, unit 5576 in 236 files, branch pushed and remote verified, timing runs both met all three median caps. Full local packet written; cloud smoke/review and PR remain with Tester/Orchestrator.\n`, 'utf8');
  const textFiles = fs.readdirSync(dir).filter(name => /\.(?:md|json|txt|cjs|mjs|patch)$/.test(name) && name !== 'SHA256SUMS.txt');
  const patterns = [ /-----BEGIN (?:RSA |EC |OPENSSH )?PRIVATE KEY-----/, /\b(?:gh[pousr]_[A-Za-z0-9]{20,}|github_pat_[A-Za-z0-9_]{20,}|sk-[A-Za-z0-9]{20,}|AKIA[0-9A-Z]{16})\b/, /\b[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}\b/i ];
  const matches = textFiles.flatMap(name => patterns.flatMap((pattern, kind) => pattern.test(read(name)) ? [{ file: name, kind }] : []));
  writeJson('delivery-content-scan.json', { utc: new Date().toISOString(), filesChecked: textFiles.length, checks: ['private key markers', 'common credential token forms', 'email addresses'], matches, limitation: 'Pattern-based check of all text artifacts; no matched text is printed.' });
  ensure(matches.length === 0, 'Delivery content scan found a match; see delivery-content-scan.json');
  const manifestNames = fs.readdirSync(dir).filter(name => name !== 'SHA256SUMS.txt' && fs.statSync(path.join(dir, name)).isFile()).sort();
  write('SHA256SUMS.txt', manifestNames.map(name => crypto.createHash('sha256').update(fs.readFileSync(path.join(dir, name))).digest('hex') + '  ' + name).join('\n') + '\n');
  console.log(JSON.stringify({ status: report.status, head, tree, remoteHead, gates: '7/7 exit 0', unit: '5576/5576 in 236 files', timingMet: timings.map(t => t.met), timingMedians: timings.map(t => t.rows.map(r => ({ label: r.label, median: r.median }))), localBalance, artifactFiles: manifestNames.length + 1, readme: path.join(dir, 'README.md'), contentScanMatches: matches.length }, null, 2));
}
try { main(); } catch (error) {
  writeJson('HOLD-report.json', { status: 'HOLD', utc: new Date().toISOString(), error: String(error), stack: error.stack, action: 'Stopped report generation without retry. Preserve all logs and pushed branch.' });
  console.error(error.message); process.exitCode = 1;
}

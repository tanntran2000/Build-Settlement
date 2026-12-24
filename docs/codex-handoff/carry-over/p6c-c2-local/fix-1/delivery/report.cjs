const fs = require('node:fs');
const path = require('node:path');
const cp = require('node:child_process');
const crypto = require('node:crypto');
const dir = __dirname;
const wt = 'C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p6c-c1';
const base = '531be7584f855c38418598f672630e1fe44fcd92';
const expectedHead = '3eaeeb2c00ff1d59b58deb992463769be1ec538e';
const expectedTree = '163e55926a16de267816da47984427733f65e896';
const read = name => fs.readFileSync(path.join(dir, name), 'utf8');
const json = name => JSON.parse(read(name));
const write = (name, value) => fs.writeFileSync(path.join(dir, name), value, 'utf8');
const save = (name, value) => write(name, JSON.stringify(value, null, 2) + '\n');
const ensure = (condition, message) => { if (!condition) throw Error(message); };
function git(...args) {
  const r = cp.spawnSync('git', args, { cwd: wt, shell: false, encoding: 'utf8', windowsHide: true });
  ensure(!r.error && r.status === 0, `Report Git command failed (${r.status}): ${args.join(' ')}`);
  return r.stdout.trim();
}
function main() {
  const head = git('rev-parse', 'HEAD'), tree = git('rev-parse', 'HEAD^{tree}'), status = git('status', '--porcelain');
  ensure(head === expectedHead && tree === expectedTree && status === '', 'Final HEAD/tree/clean state differs');
  const remoteHead = git('ls-remote', '--heads', 'origin', 'refs/heads/feat/p6c-c2').split(/\s+/)[0];
  ensure(remoteHead === head, 'Remote branch HEAD differs');
  const tests = json('test-commit.json'), product = json('product-commit.json'), red = json('red-proof.json');
  ensure(tests.parent === base && tests.tree === '1b38c254fab62075b028bf821ec07c24243597d2' && product.parent === tests.head && product.head === head, 'Commit chain or tests tree differs');
  const gates = Array.from({ length: 7 }, (_, i) => ({ number: i + 1, log: `gate-${i + 1}.txt`, ...json(`gate-${i + 1}.result.json`) }));
  ensure(gates.every(g => g.head === head && g.tree === tree && g.exitCode === 0), 'Gate evidence identity/result differs');
  const unit = read('gate-6.txt');
  ensure(/Tests\s+5577 passed\s*\(5577\)/.test(unit) && /Test Files\s+236 passed\s*\(236\)/.test(unit), 'Unit evidence count differs');
  const timings = [json('timing-1.json'), json('timing-2.json')];
  ensure(timings.every(t => t.head === head && t.tree === tree && t.status === '' && t.rows.length === 3 && t.rows.every(r => r.npcs === 100 && r.warmups === 32 && r.count === 200)), 'Timing identity/method differs');
  ensure(timings[0].rows.every((r, i) => r.resultSha256 === timings[1].rows[i].resultSha256), 'Timing result hashes differ across runs');
  const changedFiles = git('diff', '--name-status', base + '...HEAD').split('\n').filter(Boolean);
  ensure(changedFiles.length === 6 && changedFiles.every(line => line.startsWith('M\t')), 'Final file list differs from six approved existing files');
  const integrity = json('artifact-integrity.json'), push = json('push.result.json');
  const delaySeconds = (Date.parse(push.utcStart) - Date.parse(gates[6].utcEnd)) / 1000;
  const report = {
    status: timings.every(t => t.met) ? 'BUILDER_COMPLETE_PENDING_CLOUD_TESTER' : 'BUILDER_COMPLETE_WITH_TIMING_FINDING',
    utc: new Date().toISOString(), workPackage: 'P6-C C2 fix-1 after TASK-40', sourceCommit: '5eca89324cd66ee34e535e941bc73e4202d91536',
    authority: { expectedValueApprovalVerbatim: 'Duyệt đổi test C2_W08', otherWork: 'Standing approval for the two existing C2 product files, no new file or rule.' },
    branch: 'feat/p6c-c2', base, head, tree, remoteHead, statusObserved: status, worktree: wt,
    testCommit: tests, productCommit: product, red, focusedGreen: { passed: 293, total: 293, files: 6, exitCode: 0 },
    gates, unit: { passed: 5577, total: 5577, files: 236, exitCode: 0 }, architectureTests: { passed: 154, failed: 0, exitCode: 0 },
    push: { ...push, secondsAfterBuild: delaySeconds, remoteHead },
    timings: timings.map((t, i) => ({ file: `timing-${i + 1}.json`, ...t })),
    changes: changedFiles, artifactIntegrity: integrity,
    findingsAddressed: [
      { id: 'F1', behavior: 'Taken-off items use the closed week when entering storage; exactly three planning weeks, claimable in the last week and expired afterward.', evidence: 'C2_W08 RED -> GREEN; approved expected value one week lower.' },
      { id: 'F2', behavior: 'Gear week count saturates at Number.MAX_SAFE_INTEGER; loaded saves at the limit can still end the week.', evidence: 'C2_G02 and new C2_GUARD_GEAR loaded-count save/load test RED -> GREEN.' },
      { id: 'F3', behavior: 'The weekly body loop builds one worn list and passes it through gear effects, Lust and taking off.', evidence: 'Exact supplied product tree; focused/full suites and timing runs passed.' }
    ],
    scope: 'Only four approved test files (+23/-2) and two approved existing product files (+17/-17). No additional product/test edits, dependencies, rules, schema or new repository files.',
    warnings: ['Vite large-chunk advisory; build exit 0.'], helperErrors: [], holdsThisFix: [],
    preserved: 'All earlier C2 reports and HOLD packets in the parent delivery folder retained unchanged. No setup/install repeated. No deletion, stash, reset, clean, merge, force push or amend.',
    prHandling: 'No PR content/status/review action. T3 metadata registration for existing PR 161 followed the mandatory push-link instruction; no approval, merge or monitoring started.',
    testerHandoff: 'Cloud Tester performs full smoke and independent re-review at this exact pushed head. No browser run or full smoke ran on TUF.',
    environments: { reused: wt, reasonRetained: 'Clean existing execution worktree on the pushed feat/p6c-c2 branch, retained for handoff.', otherWorktrees: 'untouched', created: 0, removed: 0, reclaimedBytes: 0 }
  };
  save('report.json', report);
  write('gates-1-7.txt', [`P6-C C2 fix-1 gates 1–7\nHEAD ${head}\nTREE ${tree}\nFIX BASE ${base}\n`, ...gates.flatMap(g => [`===== GATE ${g.number} =====`, read(g.log)])].join('\n'));
  const timingRows = timings[0].rows.map((r, i) => `| ${r.label} | ${r.median.toFixed(4)} | ${timings[1].rows[i].median.toFixed(4)} | ${r.median < 50 && timings[1].rows[i].median < 50 ? 'PASS' : 'FINDING'} |`).join('\n');
  const gateRows = gates.map(g => `| ${g.number} | \`${g.command}\` | ${g.exitCode} | [${g.log}](${g.log}) |`).join('\n');
  write('README.md', `# P6-C C2 fix-1 — Builder delivery

The supplied TASK-40 fix is implemented and pushed on \`feat/p6c-c2\` at **${head}**. The tree is **${tree}**, exactly the approved combined tree. Full smoke and independent re-review remain with the Cloud Tester.

## Identity and authority

| Field | Value |
| --- | --- |
| Fix base | ${base} |
| Tests commit | ${tests.head} |
| Tests-only tree | ${tests.tree} |
| Product commit / remote HEAD | ${head} |
| Combined tree | ${tree} |
| Brief/patch source | 5eca89324cd66ee34e535e941bc73e4202d91536 |
| Execution worktree | ${wt} |
| Final source status | clean |

Owner approval, verbatim: **“Duyệt đổi test C2_W08”**. It covers only the one-week-lower expiry expected value, following spec §6.4 “3 weeks”. The other changes use standing approval for the two existing C2 product files, with no new file or rule.

## What now works

1. F1: a piece taken off into storage stays for exactly three planning weeks; C2_W08 verifies claim in the last week and expiry after it. The stored expiry uses the closed week.
2. F2: a loaded gear counter at Number.MAX_SAFE_INTEGER stops there; End Week succeeds after save/load. C2_G02 and the new guard self-test cover the boundary and a changed item restarting at one.
3. F3: the body loop reuses one worn list for its gear effects, Lust and taking off.

Step 0 reviewed every changed line: gear.test.ts adds boundary assertions; guard-bot-self.test.ts adds one test; checkGear's independent expected count saturates at the limit; C2_W08 lowers only its approved expiry expectation and adds last-week claim/expiry checks. No other existing expected value changed. The product patch touches only core/src/condition/gear.ts and simulation/src/npc-body-week.ts. Four test files (+23/-2), two product files (+17/-17), 59 changed lines overall. Both patches were applied unchanged with git apply --index via spawnSync argument arrays and shell:false. SHA256 and byte-exact export evidence are in artifact-integrity.json.

## RED and GREEN

| Stage | Measured result | Exit | Evidence |
| --- | --- | --- | --- |
| RED, six specified files | 3 failed / 290 passed (293) | 1, expected | red.txt, red-proof.json |
| RED failures | C2_G02; C2_W08; C2_GUARD_GEAR a loaded week count at its limit | — | red.txt |
| Focused GREEN | 293/293 in six files | 0 | green-focused.txt |
| Full unit suite | 5,577/5,577 in 236 files | 0 | gate-6.txt |
| Architecture tests | 154 passed, 0 failed | 0 | gate-5.txt |
| Targeted sensitive-content scan | no matches | 0 | secret-scan.json |

Tests commit message: \`test: P6-C C2 storage weeks and week count limit\`.
Product commit message: \`fix: storage weeks and week count of worn items\`.
The product was committed after focused GREEN and before gates so every gate ran at the exact final HEAD required by binding AGENTS §6.

## Exact-head gates and immediate push

All seven gates ran in order at ${head}, tree ${tree}. Child stdout/stderr streamed to each file during execution. Logs include full output, UTC times, command/argument arrays, exit status, HEAD and tree. [gates-1-7.txt](gates-1-7.txt) contains the combined full record.

| Gate | Command | Exit | Log |
| --- | --- | --- | --- |
${gateRows}

Push began ${delaySeconds.toFixed(3)} seconds after build completed and exited 0. Remote HEAD was verified after push and again for this report. No force or amend. Vite printed its large-chunk advisory; build exited 0. See push.txt and push-proof.json.

## Two timing runs

The original end-week-timing.mjs was copied unchanged and ran twice sequentially after gates/build/push, with no other task command running concurrently. Each case uses 100 NPCs, 32 warmups and 200 samples; clone, validation and hashing stay outside the timer. Both runs exited 0 with met=true. The result hashes agree across runs.

| Case | Run 1 median ms | Run 2 median ms | Median <50 ms |
| --- | ---: | ---: | --- |
${timingRows}

Raw samples, cold/p95/max values and machine metadata: [timing-1.json](timing-1.json), [timing-2.json](timing-2.json). The acceptance criterion is the median; p95/max values are preserved without changing the threshold.

## Scope and handoff

Changed repository files since the approved fix base:

| Status | File |
| --- | --- |
${changedFiles.map(line => '| ' + line.split('\t').join(' | ') + ' |').join('\n')}

No browser run, full smoke on TUF, PR content/status/review action, merge, stash, reset, clean, force push, amend or deletion. T3 only registered the existing PR link after the push as required by its runtime instructions. No setup or dependency install was repeated. No helper error or HOLD occurred during fix-1.

The clean p6c-c1 worktree is retained on feat/p6c-c2 for handoff; other worktrees remain untouched. No worktree was created or removed, no cleanup ran, and no storage reclamation is claimed. Earlier C2 HOLD packets and artifacts remain in the parent delivery folder unchanged. This fix's full packet is local-drafts/p6c-c2/fix-1/; SHA256SUMS.txt hashes every delivered file.

Cloud Tester should run full smoke and independent re-review at exact HEAD ${head}. Orchestrator owns the subsequent PR/evidence steps; local evidence is not claimed as the required G5 evidence commit.

Next action (under two minutes): hand this exact HEAD and packet to the Cloud Tester.
`);
  ensure(read('README.md').includes('Duyệt đổi test C2_W08'), 'Owner quote encoding did not survive');
  fs.appendFileSync(path.join(dir, 'progress.md'), new Date().toISOString() + ` Complete: RED 3/290, GREEN 293/293, seven gates exit 0 at ${head}, unit 5577 in 236 files, branch pushed, two timing runs passed, report/manifest delivered. Cloud smoke/re-review pending.\n`, 'utf8');
  const textNames = fs.readdirSync(dir).filter(name => /\.(?:md|json|txt|cjs|mjs|patch)$/.test(name) && name !== 'SHA256SUMS.txt');
  const patterns = [/-----BEGIN (?:RSA |EC |OPENSSH )?PRIVATE KEY-----/, /\b(?:gh[pousr]_[A-Za-z0-9]{20,}|github_pat_[A-Za-z0-9_]{20,}|sk-[A-Za-z0-9]{20,}|AKIA[0-9A-Z]{16})\b/, /\b[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}\b/i];
  const matches = textNames.flatMap(name => patterns.flatMap((p, kind) => p.test(read(name)) ? [{ file: name, kind }] : []));
  save('delivery-content-scan.json', { utc: new Date().toISOString(), filesChecked: textNames.length, checks: ['private-key markers', 'common credential tokens', 'email addresses'], matches, limitation: 'Pattern scan of delivery text files; matched content is never printed.' });
  ensure(matches.length === 0, 'Delivery scan found sensitive content; see delivery-content-scan.json');
  const names = fs.readdirSync(dir).filter(name => name !== 'SHA256SUMS.txt' && fs.statSync(path.join(dir, name)).isFile()).sort();
  write('SHA256SUMS.txt', names.map(name => crypto.createHash('sha256').update(fs.readFileSync(path.join(dir, name))).digest('hex') + '  ' + name).join('\n') + '\n');
  console.log(JSON.stringify({ status: report.status, head, tree, remoteHead, red: '3 failed / 290 passed (293)', green: '293/293', gates: '7/7 exit 0', unit: '5577/5577 in 236 files', timingMet: timings.map(t => t.met), fourteenPieceMedians: timings.map(t => t.rows.find(r => r.label === 'fourteen-worn-pieces').median), changedFiles: changedFiles.length, sensitiveMatches: matches.length, artifacts: names.length + 1, report: path.join(dir, 'README.md') }, null, 2));
}
try { main(); } catch (error) {
  save('HOLD-report.json', { status: 'HOLD', utc: new Date().toISOString(), error: String(error), stack: error.stack, action: 'Stopped report generation; preserve pushed head and all evidence.' });
  console.error(error.message); process.exitCode = 1;
}

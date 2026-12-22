'use strict';
const fs = require('node:fs');
const path = require('node:path');
const cp = require('node:child_process');
const os = require('node:os');
const crypto = require('node:crypto');
const assert = require('node:assert/strict');
const root = __dirname, out = path.join(root, 'delivery');
const git = (...args) => cp.execFileSync('git', args, { encoding: 'utf8', windowsHide: true });
const cfg = JSON.parse(fs.readFileSync(path.join(root, 'p7desc-d2b-run.json'), 'utf8'));
const head = git('rev-parse', 'HEAD').trim(), tree = git('rev-parse', 'HEAD^{tree}').trim();
const status = git('status', '--porcelain=v1', '-z', '--untracked-files=all').split('\0').filter(Boolean);
assert(status.every(row => cfg.allowlist.includes(row.slice(3))), 'All changes inside the17-path allowlist');
const results = JSON.parse(fs.readFileSync(path.join(out, 'RED-results.json'), 'utf8'));
const failures = results.testResults.flatMap(file => file.assertionResults.filter(test => test.status === 'failed').map(test => ({ file: path.basename(file.name), name: test.fullName, messages: test.failureMessages })));
assert.equal(failures.length, 27);
const fixtureFailures = failures.filter(test => test.name.includes('Light parity keeping neglect0') || test.name.includes('D2_Y13 real Mansion moves'));
assert.equal(fixtureFailures.length, 2);
const remoteRef = 'refs/heads/' + cfg.branch;
const remote = git('ls-remote', '--heads', 'origin', cfg.branch).trim();
assert.equal(remote, '', 'No remote branch exists; nothing was pushed');
let diff = git('diff', '--binary', cfg.base, '--');
for (const row of status.filter(row => row.startsWith('?? '))) {
  const file = row.slice(3), content = fs.readFileSync(file, 'utf8').replace(/\r\n/g, '\n');
  assert(content.endsWith('\n')); const lines = content.slice(0, -1).split('\n');
  diff += 'diff --git a/' + file + ' b/' + file + '\nnew file mode 100644\n--- /dev/null\n+++ b/' + file + '\n@@ -0,0 +1,' + lines.length + ' @@\n' + lines.map(line => '+' + line).join('\n') + '\n';
}
for (const name of ['RED.patch', 'FINAL.patch']) fs.writeFileSync(path.join(out, name), diff, 'utf8');
fs.writeFileSync(path.join(out, 'machine.json'), JSON.stringify({ utc: new Date().toISOString(), platform: process.platform, release: os.release(), arch: process.arch, node: process.version, cpu: os.cpus()[0]?.model, logicalProcessors: os.cpus().length, totalMemoryBytes: os.totalmem(), freeMemoryBytes: os.freemem(), note: 'Metadata collected at HOLD packaging; no timing benchmark or full-suite timeout occurred.' }, null, 2) + '\n');
for (const name of ['p7desc-d2b-run.json', 'prepare.cjs', 'prepare-tests.cjs', 'inspect-red.cjs', 'package-hold.cjs', 'brief.md', 'TEST-PLAN.md', 'commit-d2b.txt']) fs.copyFileSync(path.join(root, name), path.join(out, name));
fs.writeFileSync(path.join(out, 'RED-AUDIT.json'), JSON.stringify({ head, tree, totals: { tests: results.numTotalTests, passed: results.numPassedTests, failed: results.numFailedTests }, fixtureFailures, failures, alreadyPassingNewTests: results.testResults.flatMap(file => file.assertionResults.filter(test => test.status === 'passed' && /D2_Y|D2_B/.test(test.fullName)).map(test => ({ file: path.basename(file.name), name: test.fullName }))) }, null, 2) + '\n');
const report = `# P7-DESC D2b — HOLD at RED audit

Head: ${head}
Tree: ${tree}
Base: ${cfg.base} (origin/main; unchanged from the brief)
Branch: ${cfg.branch}
Remote ref: ${remoteRef} — absent, not pushed (verified with git ls-remote).
Delivery: ${out.replace(/\\/g, '/')}
Model: gpt-6.1-sol; effort: xhigh; runtime: T3 Code / Codex harness.

## Status

Step1 of5 complete; step2 halted. No product edit, commit, build, GREEN, gates, smoke, first-download measurement, guard campaign or timing run. No PR opened. The clean D2a worktree was reused; all old branches are retained. Nine changed paths are within the17-path allowlist. No environments were created or removed; storage reclaimed:0B. The main checkout and pre-existing auxiliary environments are retained, including p7e-e4b with the uncommitted RED tests.

## Observed RED

Shared runner red:d2b-red: child exit1; runner exit0 because RED expects failure. Vitest:209 tests,182 passed,27 failed. The RED is not accepted because two new tests fail for fixture errors rather than missing D2b behavior. Full messages and stack locations are in RED-results.json, RED-AUDIT.json and d2b-red-audit.txt.

1. packages/simulation/src/__tests__/npc-bonds-week.test.ts:323 — D2_Y10 Light parity keeping neglect0. Actual neglect1, expected0. Cause: the new fixture uses Light tier2, while npc-bonds.json#lordTraits.light.slowNeglectAtTier is3. The fixture assumption is wrong. A resumed fix would use the established tier3 parity condition, preserving the rule and assertion.
2. packages/simulation/src/__tests__/npc-horny-week.test.ts:245 — D2_Y13 move back to Hall. MOVE_NPC_HOME returns INVALID_COMMAND because the new command fixture passes roomId:null. The existing Hall move uses only npcId and homeTileId (mansion-command.test.ts:83). A resumed fix would omit roomId for a Hall destination, preserving command validation and the assertion.

These fixes were not applied. The release only exempts expected missing-feature RED failures and permits one correction to an evidence/packaging/runner script without HOLD; it excludes fixture corrections. The doubtful assumptions are stated above. Resume requires an Orchestrator/owner release covering those two fixture corrections. HOLD.txt remains in the shared-runner delivery directory.

The remaining25 failures are expected missing D2b behavior: hornyBand/runStray are absent; non-seek requests and priority are absent; no stray draws/outcomes/history; the low-bond route and clearing rule are absent; and affection81 planning is unprotected. The only failing old tests are the released N005 and N019. No unrelated existing test failed in this focused run. No timeout occurred.

## New tests already passing on D2a

- D2_B01/B02: the real harassment/wear path already shipped in D2a; these are regression balance coverage, not missing D2b features.
- D2_Y04 exclusions: old notice/lock/let-go gates, ordinary drifts candidate and Mansion behavior already satisfy these controls.
- D2_Y05 neglect5 and D2_Y06 exclusion controls: D2a opens no stray stream at all, so negative controls pass.
- D2_Y10 no affection raise: D2a skips tier behavior for the low-bond NPC because the strayed route has not opened yet; the positive route test is RED.
- D2_Y12: an earlier planned Encounter resolving at81 is existing behavior that must survive the refactor.
- D2_Y09 replay seeds0,1,42,2026: source ownership, ordering and codecs already remain deterministic when D2a performs no stray. Positive stray outcome tests are RED.

## Draft comparison and unexecuted work

Only the draft's released guard-bot oracle change was applied: strayed gate plus isNpcCondition, retaining the independent oracle. None of the eight product files has changed; the rest of the draft is unapplied. Tests were authored from the approved test plan. The UI case and fixed fixture are authored but unexecuted. Balance gates,500-seed guard campaign and100-NPC timing evidence remain unexecuted; no pass or speed claim is made.

RED.patch and FINAL.patch are identical at HOLD and include new files. Commit message is prepared as UTF-8 LF without BOM but has not been used. No assertion, fixture, timeout or cap was changed after RED. No fix attempt was made.

Next action: relay this REPORT.md and the two fixture failures to the Orchestrator for a release.
`;
fs.writeFileSync(path.join(out, 'REPORT.md'), report, 'utf8');
fs.writeFileSync(path.join(root, 'progress.md'), '# SDD ledger — plan: P7-DESC D2b / Correction3\n\nTask D2.3: HOLD at RED audit; see delivery/REPORT.md. Base ' + head + '. No product changes.\nTask D2.4: tests authored; evidence runs unexecuted.\nRuling: task brief overrides generic skill workspace, cleanup and runner instructions; retain all results and use the authorized shared runner.\n', 'utf8');
fs.writeFileSync(path.join(out, 'README.md'), '# D2b HOLD delivery\n\nRead REPORT.md first. RED-results.json is the raw Vitest report; RED-AUDIT.json records every failure and already-passing new test. RED.patch and FINAL.patch include all nine allowlisted test paths. All .cjs scripts are reproducibility artifacts; execute commands through haven-run.cjs with p7desc-d2b-run.json. No passing trace.zip is included. No product implementation or push occurred.\n\nSHA256SUMS.txt uses relative paths and SHA-256. It covers every delivery file except itself and d2b-hold-package.txt, the still-active shared-runner packaging log. The manifest was read back and each listed file rehashed inside the shared runner.\n', 'utf8');
fs.writeFileSync(path.join(out, 'HOLD.txt'), 'Phase: RED audit\nHead: ' + head + '\nCause: two new fixture failures unrelated to missing D2b behavior; Light tier2 versus required3, and roomId:null in a Hall move.\nNo further attempt without an Orchestrator/owner release.\n', 'utf8');
const files = fs.readdirSync(out).filter(name => name !== 'SHA256SUMS.txt' && name !== 'd2b-hold-package.txt').sort();
let total = 0;
for (const name of files) {
  const bytes = fs.readFileSync(path.join(out, name)); total += bytes.length;
  assert(!/[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/i.test(bytes.toString('utf8')), 'Email-free delivery: ' + name);
  assert(!name.endsWith('trace.zip'), 'No passing trace');
}
assert(total < 5_000_000, 'Delivery under5MB');
const hash = name => crypto.createHash('sha256').update(fs.readFileSync(path.join(out, name))).digest('hex');
fs.writeFileSync(path.join(out, 'SHA256SUMS.txt'), files.map(name => hash(name) + '  ' + name).join('\n') + '\n', 'utf8');
for (const line of fs.readFileSync(path.join(out, 'SHA256SUMS.txt'), 'utf8').trimEnd().split('\n')) { const match = /^([0-9a-f]{64})  (.+)$/.exec(line); assert(match); assert.equal(hash(match[2]), match[1], match[2]); }
console.log(JSON.stringify({ status: 'HOLD', head, tree, remoteRef, remotePresent: false, delivery: out, listedFiles: files.length, totalListedBytes: total, sha256ReadbackVerified: true, emailScan: 'clear', productFilesChanged: 0 }));

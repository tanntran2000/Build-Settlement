'use strict';
// Evidence only. Does not write to the worktree or run any check/test/editor.
const fs = require('node:fs');
const path = require('node:path');
const cp = require('node:child_process');
const crypto = require('node:crypto');
const root = 'C:/Users/ADMIN/.t3/local-drafts/p7e-e2b2';
const delivery = path.join(root, 'delivery');
const worktree = 'C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p7e-e2b2';
const prior = JSON.parse(fs.readFileSync(path.join(delivery, 'r2-hold/RED-RESULTS.json'), 'utf8'));
const git = (...args) => cp.execFileSync('git', args, { cwd: worktree, encoding: 'utf8' });
const sha = bytes => crypto.createHash('sha256').update(bytes).digest('hex');
const write = (file, text) => fs.writeFileSync(file, text.replace(/\r\n/g, '\n').trimEnd() + '\n', 'utf8');
const recordedUtc = new Date().toISOString();
const status = git('status', '--porcelain=v1');
const stat = git('diff', '--stat');
const numstat = git('diff', '--numstat');
const hold = fs.readFileSync(path.join(delivery, 'runner/HOLD.txt'), 'utf8');
const log = fs.readFileSync(path.join(delivery, 'runner/e2b2-redfix-r3.txt'), 'utf8');
const pendingEdit = {
  file: 'packages/core/src/ntr/__tests__/npc-ntr-data.test.ts', line: 571,
  before: 'const raw = structuredClone(EXPECTED);',
  after: 'const raw = structuredClone(currentData());',
  applied: false,
  expectedPreLfSha256: '0acc9b0f4a9a6a9e3b277530574af5e51bb8385b91564bca2558a4cb0e3bf7f4',
  expectedPostLfSha256: 'b911cc596852b234555fe1905801c50d61e40a843d8479bd5d1b94205c29f911'
};
const hashes = prior.authorizedEdits.map(edit => {
  const bytes = fs.readFileSync(path.join(worktree, edit.file));
  return { file: edit.file, currentLfSha256: sha(bytes.toString('utf8').replace(/\r\n/g, '\n')), r2PostLfSha256: edit.postLfSha256 };
});
const tests = prior.red.tests.map(test => ({
  file: test.file, title: test.title, expectedDisposition: test.expectedDisposition,
  expected: test.expected, r3Status: 'not-run', r3FailingAssertionLine: null,
  r3Actual: 'RED r3 was not started; editor command stopped on MODULE_NOT_FOUND.',
  previousR2: { status: test.status, classification: test.classification, actual: test.actual,
    failingAssertionLine: test.failingAssertionLine, failingAssertionSource: test.failingAssertionSource }
}));
const result = {
  status: 'HOLD', acceptance: 'NOT_EVALUATED_R3', release: 'r3',
  builder: { model: 'gpt-6.1-sol', effort: 'xhigh' },
  brief: { commit: '2ce502341a3015301e9d181dce039f8238956e34', path: 'docs/codex-handoff/carry-over/briefs/e2b2-red-tuf-r3.md', ownerApproval: 'Duyệt gửi RED r3 E2b.2', transportApproval: 'Duyệt gửi RED r3' },
  base: prior.base, head: git('rev-parse', 'HEAD').trim(), tree: git('rev-parse', 'HEAD^{tree}').trim(),
  branch: git('branch', '--show-current').trim(), worktree,
  originMainAfterFetch: '6183641ebbb7b2d5ee1e166b462cf6eda01eba44',
  archived: ['r2-hold/RED-REPORT.md', 'r2-hold/RED-RESULTS.json', 'r2-hold/RED.patch', 'r2-hold/README.md', 'r2-hold/SHA256SUMS.txt', 'r2-hold/red-vitest-r2.json', 'runner/released/HOLD-e2b2-red-controls-r2.txt'],
  r1: { status: 'HOLD', relay: '9861eb2d', baselinePassed: 268, baselineFiles: 6, typecheckExit: 2, lintRun: false, redRun: false, cause: 'TS2345 tuple arity; closed by r2 typing release.' },
  r2: { status: 'HOLD', relay: '1345c5ee', typecheckExit: 0, lintExit: 0, redFailed: 86, redPassed: 254, targetFailures: 84, protectedFailed: 2, cause: prior.hold.reason, details: 'r2-hold/RED-RESULTS.json' },
  authorizedEdits: [...prior.authorizedEdits.map(edit => ({ ...edit, applied: true, release: 'r2' })), { ...pendingEdit, release: 'r3' }],
  currentHashes: hashes,
  editor: { label: 'run:e2b2-redfix-r3', expectedScriptSha256: 'bb088680a48063f583e5c96a8ecfdf9fea4e1324f472d463c9986202c09e567b', scriptCopied: false, scriptExists: fs.existsSync(path.join(root, 'redfix-r3.cjs')), editorBodyRan: false, commandExit: 1, runnerExit: 1, utcStart: '2026-12-19T06:51:50.942Z', utcEnd: '2026-12-19T06:51:50.998Z', log: 'runner/e2b2-redfix-r3.txt', failure: 'MODULE_NOT_FOUND: redfix-r3.cjs' },
  error: { location: 'Step 2: copy script, then runner editor', cause: 'PowerShell/Windows native argument quoting stripped double quotes from the inline node -e copy command; it failed before writing the script. Builder then incorrectly ran the dependent runner command after the failed copy.', proposedCorrectionNotExecuted: 'Copy the committed script as bytes without inline native argument quoting; verify the required SHA-256 and await success before the editor command. Requires a new release to clear this HOLD.', builderResponsibility: true },
  typecheck: { label: 'run:e2b2-red-typecheck-r3', status: 'not-run', exit: null },
  lint: { label: 'run:e2b2-red-lint-r3', status: 'not-run', exit: null },
  red: { label: 'red:e2b2-red-r3', status: 'not-run', total: null, failed: null, passed: null, expectedTargetFailures: 84, expectedProtectedPasses: 256, cloudReference: { failed: 84, passed: 256, total: 340 }, tests },
  hold: { reason: 'Runner assertion after MODULE_NOT_FOUND', file: 'runner/HOLD.txt', text: hold, rerunAttempted: false },
  diff: { ...prior.diff, trackedStat: stat, trackedNumstat: numstat, unchangedFromR2: true },
  gitStatus: status, staged: git('diff', '--cached', '--name-only'),
  oracle: { ...prior.oracle, r3Action: 'Not touched; no new oracle check or recapture.' },
  productEdits: false, testEditsInR3: false, commitCreated: false, pushed: false, pr: null,
  baselineRerun: false, installRun: false, quietRun: false, timingRun: false, buildRun: false,
  recordedUtc
};
write(path.join(delivery, 'RED-RESULTS.json'), JSON.stringify(result, null, 2));
fs.copyFileSync(path.join(delivery, 'r2-hold/RED.patch'), path.join(delivery, 'RED.patch'));
const esc = value => String(value ?? '—').replace(/\|/g, '\\|').replace(/\r?\n/g, ' ');
const rows = tests.map((test, index) => `| ${index + 1} | ${esc(test.title)} | ${test.expectedDisposition.startsWith('Protected') ? 'pass' : 'target assertion failure'} | not run | — | ${test.previousR2.status}; ${test.previousR2.failingAssertionLine ?? '—'} |`).join('\n');
write(path.join(delivery, 'RED-REPORT.md'), `# E2b.2 RED release r3 — HOLD before test edit

**HOLD: the approved editor did not run.** Builder: **gpt-6.1-sol / xhigh**. Recorded ${recordedUtc}.

## 1. Owner / Orchestrator next action

1. Issue a release for the script-copy/runner setup error if continuation is wanted. Recommended: use a byte-preserving Git blob copy that avoids inline Windows native argument quoting; verify SHA-256, then run the approved editor only after a successful copy. Preserve both existing controls and all assertions. The runner's current HOLD has not been removed or bypassed.

This is an execution error in Step 2, not a new product/test failure. No second attempt, test edit, typecheck, lint, RED, timing, build, commit, push or PR followed it. The r3 acceptance result is **not evaluated**. The cloud reference 84 failed / 256 passed is a reference only; it is not a local r3 result.

## Authority and pinned environment

Release: 2ce502341a3015301e9d181dce039f8238956e34, docs/codex-handoff/carry-over/briefs/e2b2-red-tuf-r3.md. Owner: “Duyệt gửi RED r3 E2b.2”; relay approval: “Duyệt gửi RED r3”. Original RED 85e5d43b and r2 e6a541ff remain binding.

W: ${worktree}. Branch ${result.branch}. HEAD/base ${result.head}; tree ${result.tree}. Eight RED test/support paths only, nothing staged. No worktree was created or removed. The existing worktree and dependencies are retained for the approved follow-up; no storage cleanup, 0 bytes reclaimed.

The fetch observed origin/main at ${result.originMainAfterFetch}; W stayed at the explicit r3 base 000cf974. No branch update or rebase was attempted. The only current HOLD reason is the recorded editor invocation error.

## r1, r2 and this release

r1 (relay 9861eb2d): baseline 268/268 in six files; typecheck exit 2 at npc-ntr-data.test.ts:598; lint/RED did not run. r2 closed the typing issue with its two authorized lines. r1 evidence remains in r1-hold/.

r2 (relay 1345c5ee): typecheck exit 0, lint exit 0; focused RED 86 failed / 254 passed. All 84 intended cases reached target assertions, but the protected C16 divisor 1 and 100 controls failed at line 575. Those results remain historical in r2-hold/. The r2 report, results, patch, README, manifest and raw Vitest JSON were moved there without rewriting them. Its runner HOLD was moved to runner/released/HOLD-e2b2-red-controls-r2.txt.

r3 authorizes the single input-line repair. It has **not** been applied. The current working patch is still the r2 patch.

## Three authorized lines across r2 / r3

| Release | File and line | Before → after | Applied |
|---|---|---|---|
| r2 | packages/core/src/ntr/__tests__/npc-ntr-data.test.ts:596 | empty-confrontation tuple gains its fifth argument, false | yes |
| r2 | packages/simulation/src/__tests__/npc-ntr-behaviour.test.ts:323 | const expectedContext = → const expectedContext: core.ItemWeekContext = | yes |
| r3 | packages/core/src/ntr/__tests__/npc-ntr-data.test.ts:571 | structuredClone(EXPECTED) → structuredClone(currentData()) | **no** |

The r3 line leaves divisor values 1 and 100, the mutation and the exact assertion at line 575 unchanged. D001–D003 still pin the future full catalog. Current normalized hashes remain the r2 results:

| File | Current LF-normalized SHA-256 |
|---|---|
${hashes.map(entry => `| ${entry.file} | ${entry.currentLfSha256} |`).join('\n')}

r3 expected pre-edit ${pendingEdit.expectedPreLfSha256}; expected post-edit ${pendingEdit.expectedPostLfSha256}. The latter was not achieved. The script's required SHA-256 is bb088680a48063f583e5c96a8ecfdf9fea4e1324f472d463c9986202c09e567b; no local script was created or hash-verified.

## Error, commands, exits and times

Location: script copy in Step 2. The inline node -e command lost its JavaScript string quotes through PowerShell/native argument handling and exited 1 with “SyntaxError: missing ) after argument list”. It did not create redfix-r3.cjs. The builder incorrectly invoked the dependent runner anyway. The script body never executed, so no pre-edit/post-edit assertion or test write occurred.

| Command / stage | Actual exit | UTC / result |
|---|---|---|
| Script copy via inline node -e | 1 | Before runner; syntax failure, no script written |
| R run:e2b2-redfix-r3 -- node <draft>/redfix-r3.cjs W | child 1; runner 1 | 2026-12-19T06:51:50.942Z–06:51:50.998Z; MODULE_NOT_FOUND |
| R run:e2b2-red-typecheck-r3 -- npm run typecheck | not run | stopped at HOLD |
| R run:e2b2-red-lint-r3 -- npm run lint | not run | stopped at HOLD |
| R red:e2b2-red-r3 -- focused seven-file Vitest | not run | stopped at HOLD |

Exact runner output is in [e2b2-redfix-r3.txt](${delivery}/runner/e2b2-redfix-r3.txt); the generated [HOLD.txt](${delivery}/runner/HOLD.txt) is preserved. No current red-vitest-r3.json exists. The r2 raw results are archived, clearly labeled, and not claimed as a new run.

## Expected versus actual, every case

All 340 cases are **not run in r3**, so no r3 failing assertion exists. Expected disposition and the historical r2 failing assertion line are carried forward below. Full expected assertion sources, actual r2 messages/stacks and control groups remain in r2-hold/RED-RESULTS.json. The new RED-RESULTS.json has all 340 expected dispositions with explicit r3 not-run status and separate historical r2 fields.

| # | Test | Expected r3 | Actual r3 | Failing assertion r3 | Historical r2 result / line |
|---|---|---|---|---|---|
${rows}

No protected control is claimed to pass in r3. Historically, r2 passed 254/256 controls: frozen no-route 4/4; E2A_STREAMS 1/1; C14_F5 1/1; C14_F3 skip 8/8; C16_/E2B1_ 32/34; extra-act 30% edges 4/4; across-60 replay 1/1. The remaining two are exactly the authorized C16 acceptance input issue. r3 has no local count to compare with the cloud reference.

## Diff size and product estimate

Tracked git diff --stat:

\x60\x60\x60text
${stat.trimEnd()}
\x60\x60\x60

The untracked behaviour test adds 378 lines. Total current RED diff: 540 insertions + 15 deletions = **555 changed lines**: tests 490; fixture support 65; product 0. Remaining product estimate 305; indicative combined total 860. Below about 1,500; no split proposed. The diff size is unchanged from r2. RED.patch is the unchanged complete eight-path r2 patch, retained as the current patch; no r3 edit is implied.

Git status:

\x60\x60\x60text
${status.trimEnd()}
\x60\x60\x60

Staged diff is empty. The frozen oracle was not touched or recaptured; its historical committed blob is ae891b43371614e912e3f4bac7454bff5266feb3. No new oracle gate, archive whitespace gate, baseline run, install, quiet or timing was added.

## Handback

Current HOLD is preserved. T3 Claude on TUF relays the complete p7e-e2b2/ folder under docs/codex-handoff/carry-over/p7e-e2b2-local/. Active SHA256SUMS manifests cover current and archived bytes recursively; archived manifests retain their original historical meaning.

Next action (under two minutes): Orchestrator reviews this execution-error HOLD and sends a release with the safe byte-copy command if continuing.
`.replace(/\\x60/g, '`'));
write(path.join(delivery, 'README.md'), `# E2b.2 RED r3 — HOLD before editor

Open [RED-REPORT.md](${delivery}/RED-REPORT.md). Builder: **gpt-6.1-sol / xhigh**.

The script-copy command failed from Windows native argument quoting. The subsequent runner invocation failed with MODULE_NOT_FOUND and created HOLD.txt. The builder did not run the editor body, alter any test, or continue to typecheck, lint or RED. No r3 acceptance result exists.

r1 and r2 are preserved in r1-hold/ and r2-hold/. The current eight-path RED.patch is unchanged from r2. The two r2 typing lines remain applied; the authorized r3 fixture line at npc-ntr-data.test.ts:571 remains unapplied. Current diff 555 changed lines, remaining product estimate 305. No product change, commit, push or PR.

RED-RESULTS.json records all 340 expected cases as not run in r3 and separates historical r2 results. runner/e2b2-redfix-r3.txt and runner/HOLD.txt retain the failure. SHA256SUMS.txt covers delivery recursively except itself.

W retained: ${worktree}, branch ${result.branch}, HEAD ${result.head}. Storage reclaimed: 0 bytes.

Next action (under two minutes): Orchestrator reviews the HOLD and sends a release for safe script copying before any rerun.
`);
function filesUnder(folder) {
  return fs.readdirSync(folder, { withFileTypes: true }).flatMap(entry => {
    const full = path.join(folder, entry.name);
    return entry.isDirectory() ? filesUnder(full) : entry.isFile() ? [full] : [];
  });
}
function manifest(folder) {
  const own = path.join(folder, 'SHA256SUMS.txt');
  const files = filesUnder(folder).filter(file => file !== own).sort();
  write(own, files.map(file => `${sha(fs.readFileSync(file))}  ${path.relative(folder, file).replace(/\\/g, '/')}`).join('\n'));
  return files.length;
}
const deliveryCount = manifest(delivery);
const rootCount = manifest(root);
console.log(JSON.stringify({ status: result.status, testsRecordedNotRun: tests.length, editorBodyRan: false, currentHashes: hashes, deliveryManifestFiles: deliveryCount, rootManifestFiles: rootCount, report: path.join(delivery, 'RED-REPORT.md') }, null, 2));

'use strict';
const fs = require('node:fs');
const path = require('node:path');
const cp = require('node:child_process');
const crypto = require('node:crypto');
const assert = require('node:assert/strict');
const root = 'C:/Users/ADMIN/.t3/local-drafts/p7e-e3b';
const delivery = path.join(root, 'delivery');
const worktree = 'C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p7e-e3b';
const base = '2fdff2207835a671d79148fab1f1e50530054825';
const tree = '94f8968bf71bfd3d7ce5ca95e748078d98d964fa';
const git = (...args) => cp.execFileSync('git', args, { cwd: worktree, encoding: 'utf8', windowsHide: true });
const sha = bytes => crypto.createHash('sha256').update(bytes).digest('hex');
const readJson = file => JSON.parse(fs.readFileSync(path.join(delivery, file), 'utf8'));
assert.equal(git('rev-parse', 'HEAD').trim(), base);
assert.equal(git('rev-parse', 'HEAD^{tree}').trim(), tree);
assert.equal(git('branch', '--show-current').trim(), 'feat/p7e-e3b-ntr-consent-body');
assert.equal(git('diff', '--cached', '--name-only'), '');
const edit = readJson('RED-EDIT.json'), expected = readJson('RED-EXPECTATIONS.json'), red = readJson('red-vitest.json'), baseline = readJson('baseline-vitest.json');
assert.equal(baseline.numTotalTests, 236); assert.equal(baseline.numPassedTests, 236); assert.equal(baseline.numFailedTests, 0);
const oldTargets = new Set(expected.changedExistingTargetNames);
const isControl = title => title.startsWith('E3B_CONTROL') || title.startsWith('E3B_RELOAD_PLEAS');
const isTarget = title => title.startsWith('E3B_') && !isControl(title) || oldTargets.has(title);
const rows = red.testResults.flatMap(file => file.assertionResults.map(test => {
  const errors = test.failureMessages.join('\n'), sourceLine = errors.split('\n').find(line => line.includes('/packages/') && !line.includes('/node_modules/'));
  return { file: file.name.slice(file.name.indexOf('packages/')), title: test.title, status: test.status,
    expected: isTarget(test.title) ? 'failed' : 'passed', classification: oldTargets.has(test.title) ? 'approved old pin' : isTarget(test.title) ? 'new feature target' : isControl(test.title) ? 'new protected control' : 'unchanged baseline control',
    assertion: test.status === 'failed' ? errors.includes('AssertionError') : null,
    setupFailure: test.status === 'failed' && /E3B setup command|E3B guard building setup|E3A hooks valid Planning setup/.test(errors),
    message: test.status === 'failed' ? errors.split('\n')[0] : null, location: sourceLine?.trim() ?? null };
}));
const unexpected = rows.filter(row => row.status !== row.expected), failures = rows.filter(row => row.status === 'failed');
assert.deepEqual(unexpected, []); assert(failures.every(row => row.assertion && !row.setupFailure));
assert.equal(red.numTotalTests, expected.expectedTotal); assert.equal(red.numFailedTests, expected.expectedFailed); assert.equal(red.numPassedTests, expected.expectedPassed);
const changed = git('status', '--porcelain=v1', '-z', '--untracked-files=all').split('\0').filter(Boolean).map(row => {
  assert.equal(row.slice(0, 2), ' M', 'Only unstaged tracked RED edits'); return row.slice(3);
});
assert.deepEqual([...changed].sort(), edit.edits.map(row => row.file).sort());
assert.equal(changed.length, 8); assert(changed.every(file => file.includes('/__tests__/')));
for (const entry of edit.edits) {
  const bytes = fs.readFileSync(path.join(worktree, entry.file)); assert.equal(sha(bytes), entry.afterSha256);
  entry.afterLfSha256 = sha(Buffer.from(bytes.toString('utf8').replace(/\r\n/g, '\n')));
}
const oracle = fs.readFileSync(path.join(worktree, 'packages/simulation/src/__tests__/fixtures/p7e-e2-main-baseline.json'));
assert.equal(sha(oracle), '010bb061277f8e605b58be59c5a67b2f909a307bbe10a7a092e4956382070834');
for (const label of ['e3b-red-typecheck', 'e3b-red-lint', 'e3b-baseline', 'e3b-red']) {
  const text = fs.readFileSync(path.join(delivery, 'runner', label + '.txt'), 'utf8');
  assert(text.startsWith('HEAD: ' + base + '\n')); assert(text.includes('\nPhase completed: ' + label + '\n'));
  assert(text.includes(label === 'e3b-red' ? '\nExit code: 1\n' : '\nExit code: 0\n'));
}
const stat = git('diff', '--stat', base);
const numstat = git('diff', '--numstat', base).trim().split('\n').map(line => line.split('\t'));
const insertions = numstat.reduce((sum, row) => sum + Number(row[0]), 0), deletions = numstat.reduce((sum, row) => sum + Number(row[1]), 0);
assert(insertions + deletions < 1500);
const patch = cp.execFileSync('git', ['diff', '--binary', base, '--', ...changed], { cwd: worktree, windowsHide: true });
fs.writeFileSync(path.join(delivery, 'RED.patch'), patch);
fs.writeFileSync(path.join(delivery, 'RED-EDIT.json'), JSON.stringify(edit, null, 2) + '\n');
const byFile = red.testResults.map(file => ({ file: file.name.slice(file.name.indexOf('packages/')), total: file.assertionResults.length,
  failed: file.assertionResults.filter(test => test.status === 'failed').length, passed: file.assertionResults.filter(test => test.status === 'passed').length }));
const result = { status: 'RED verified; requested HOLD', model: 'gpt-6.1-sol', effort: 'xhigh', base, tree,
  branch: 'feat/p7e-e3b-ntr-consent-body', worktree, baseline: { passed: 236, failed: 0, files: 7, exit: 0 },
  typecheckExit: 0, lintExit: 0, red: { total: red.numTotalTests, failed: red.numFailedTests, passed: red.numPassedTests, childExit: 1, runnerExit: 0,
    newFeatureFailures: failures.filter(row => row.classification === 'new feature target').length,
    approvedOldPinFailures: failures.filter(row => row.classification === 'approved old pin').length,
    unchangedBaselineControls: rows.filter(row => row.classification === 'unchanged baseline control').length,
    newProtectedControls: rows.filter(row => row.classification === 'new protected control').length,
    unexpectedPasses: 0, unexpectedFailures: 0, setupFailures: 0, nonAssertionFailures: 0, byFile },
  diff: { files: changed.length, insertions, deletions, changedLines: insertions + deletions, stat },
  patch: { file: 'RED.patch', bytes: patch.length, sha256: sha(patch) }, oracleSha256: sha(oracle),
  productsChanged: 0, commits: 0, pushes: 0, storageReclaimedBytes: 0, failures,
  protectedControls: rows.filter(row => row.classification === 'new protected control').map(row => ({ title: row.title, status: row.status })) };
fs.writeFileSync(path.join(delivery, 'RED-RESULTS.json'), JSON.stringify(result, null, 2) + '\n');
for (const name of ['STEP0-CHECK.md', 'allowlist.json']) fs.copyFileSync(path.join(root, name), path.join(delivery, name));
const report = `# E3b Step 0 and RED — requested HOLD

Model and effort: gpt-6.1-sol / xhigh.

## Artifact and scope

Base HEAD: ${base}. Tree: ${tree}. Branch: feat/p7e-e3b-ntr-consent-body. No commit or push was made.

The accepted Step 0 check fixes the E3b allowlist at 15 paths within the approved E3 union, with an estimate of about 650 changed lines. STEP0-CHECK.md records the complete re-pinned before/after rows, routes R05/R06, E3a-protected behavior, graph coverage gaps and source fallback.

This turn changes exactly eight existing test/support files. No product file, guard generator, dependency, timeout, assertion outside the approved pins, oracle content or save format was changed. The timing helper changes only E2B2_BASE/TREE to this base/tree; its oracle, fixture construction and timing method remain unchanged.

## Setup and baseline

The r1 oracle repair ran the two explicit commands one at a time: remove only its tracked working copy, then restore from git with core.autocrlf=false. Verification passed: i/lf w/lf, SHA-256 ${sha(oracle)}, clean status and the original HEAD. Every command/output/exit is in runner/e3b-oracle-repair.txt. No second install was needed.

The prior setup HOLD is preserved in setup-hold-1/ and runner/released/HOLD-e3b-oracle-eol.txt. That setup issue is resolved under release 99bf20eb.

Baseline: 236/236 passed across all seven existing test files in the allowlist, exit 0. Evidence: runner/e3b-baseline.txt and baseline-vitest.json.

## RED verification

Typecheck exit 0, including Svelte 0 errors and 0 warnings. Lint exit 0. Evidence: runner/e3b-red-typecheck.txt and runner/e3b-red-lint.txt.

RED: **306 total, 58 intended failures, 248 protected passes**. The child test process exited 1; the shared runner's red kind exited 0 as required. Every failure is an AssertionError at its target. There are zero setup failures, unexpected passes, unexpected failures or failures outside the selected allowlist test files.

The pre-run RED-EXPECTATIONS.json declared these same totals before RED ran: 51 new feature failures, seven approved old-pin failures, 229 unchanged baseline controls and 19 new protected controls.

| Test file | Total | Intended failures | Protected passes |
|---|---:|---:|---:|
${byFile.map(row => '| ' + row.file.split('/').at(-1) + ' | ' + row.total + ' | ' + row.failed + ' | ' + row.passed + ' |').join('\n')}

Targets cover tier boundaries and highest regular, stable factor/rounding, the Corrupted refusal threshold and saved seq/replay, all five body parts through voluntary/Force/request completion, strict extras draw2 and same-week reuse, base/extra overflow rollback, per-NPC ownership, Brothel building/no-hobby/roleplay rules, optional venue schema, pending Brothel replay/Force, exact history catalog/template diagnostics and guard date generation. Old full-state body pins are extended independently without production addBody calls.

All existing E3a cases remain unchanged and pass. The added TASK-14 P3 E3B_RELOAD_PLEAS control passes with pleas=1 after both JSON and store reload and equal next resolution. The 19 new protected controls are explicitly listed in RED-RESULTS.json; they were classified before execution, not treated as unexpected feature passes.

The complete test stdout/stderr and exact command are in runner/e3b-red.txt. red-vitest.json contains every full failure message. RED-RESULTS.json contains the 58-case assertion/location inventory and per-file counts. One initial reporting read exceeded the tool output cap; a bounded read was used, without changing or rerunning tests.

## Change size and hashes

${changed.length} files, ${insertions} insertions and ${deletions} deletions: ${insertions + deletions} changed lines in this RED diff. The product portion is still unimplemented. With approximately 80–130 product lines remaining, the updated combined projection is about 399–449 lines, below the original estimate and the approximate 1,500-line checkpoint.

\`\`\`text
${stat.trimEnd()}
\`\`\`

RED.patch is ${patch.length} bytes, SHA-256 ${sha(patch)}. RED-EDIT.json records each file's original BOM/EOL, base blob, before/after working-byte hashes and LF-normalized post-hash. Existing BOM/EOL formats were preserved; no blank final line was added. Nothing is staged.

## HOLD and relay

This is the requested Step 5 handback HOLD, not an unexpected RED failure. No product implementation, commit or push may start without the next release.

Worktree retained: ${worktree}, for the resumed approved stage. The E3a and other existing worktrees remain untouched. The only deletion was the explicitly authorized temporary oracle working-copy removal immediately restored from git. No worktree/branch removal, stash, reset or clean occurred. No storage was reclaimed.

Delivery: ${delivery.replaceAll('\\', '/')}

T3 Claude can relay p7e-e3b/ to docs/codex-handoff under carry-over/p7e-e3b-local/, add/overwrite only.
`;
fs.writeFileSync(path.join(delivery, 'RED-REPORT.md'), report);
fs.writeFileSync(path.join(delivery, 'README.md'), `# E3b RED — requested HOLD\n\nModel: gpt-6.1-sol / xhigh.\n\nBase ${base}; tree ${tree}.\n\n1. Read RED-REPORT.md and STEP0-CHECK.md.\n2. Baseline 236/236; typecheck/lint exit 0. RED 306: 58 intended AssertionErrors, 248 protected passes, zero unexpected/setup failures.\n3. Apply RED.patch only on the pinned base; compare RED-EDIT.json LF-normalized hashes.\n4. Read red-vitest.json, RED-RESULTS.json and runner logs for exact assertions and exits.\n5. Relay p7e-e3b/ add/overwrite only to carry-over/p7e-e3b-local/.\n\nNo product change, commit or push. Await the next release.\n`);
console.log(JSON.stringify({ status: result.status, total: red.numTotalTests, failed: red.numFailedTests, passed: red.numPassedTests, diff: result.diff, patch: result.patch }));

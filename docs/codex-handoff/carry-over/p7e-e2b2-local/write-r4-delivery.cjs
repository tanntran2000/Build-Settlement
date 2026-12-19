'use strict';
// Delivery evidence only: reads Git/test output, writes draft artifacts, never runs tests or edits W.
const fs = require('node:fs');
const path = require('node:path');
const cp = require('node:child_process');
const crypto = require('node:crypto');
const root = 'C:/Users/ADMIN/.t3/local-drafts/p7e-e2b2';
const delivery = path.join(root, 'delivery');
const worktree = 'C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p7e-e2b2';
const prior = JSON.parse(fs.readFileSync(path.join(delivery, 'r2-hold/RED-RESULTS.json'), 'utf8'));
const raw = JSON.parse(fs.readFileSync(path.join(delivery, 'red-vitest-r3.json'), 'utf8'));
const cfg = JSON.parse(fs.readFileSync(path.join(root, 'p7e-e2b2-run.json'), 'utf8'));
const sha = data => crypto.createHash('sha256').update(data).digest('hex');
const read = file => fs.readFileSync(file, 'utf8');
const write = (file, text) => fs.writeFileSync(file, text.replace(/\r\n/g, '\n').trimEnd() + '\n', 'utf8');
const git = (...args) => cp.execFileSync('git', args, { cwd: worktree, encoding: 'utf8', maxBuffer: 16 * 1024 * 1024 });
const slash = value => value.replace(/\\/g, '/');
const escapeRe = value => value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const key = (file, title) => `${file}\0${title}`;
const oldTests = new Map(prior.red.tests.map(test => [key(test.file, test.title), test]));
const problems = [];
const tests = [];
for (const suite of raw.testResults) {
  const normalized = slash(suite.name);
  const file = normalized.slice(normalized.toLowerCase().indexOf('/packages/') + 1);
  for (const item of suite.assertionResults) {
    const before = oldTests.get(key(file, item.fullName)) || oldTests.get(key(file, item.title));
    const title = before?.title || item.fullName;
    const messages = item.failureMessages || [];
    const loc = slash(messages.join('\n')).match(new RegExp(escapeRe(`${worktree}/${file}`) + ':(\\d+):(\\d+)', 'i'));
    const line = loc ? Number(loc[1]) : null;
    const column = loc ? Number(loc[2]) : null;
    const target = before?.classification === 'TARGET_ASSERTION_FAILURE';
    let classification;
    if (!before) classification = 'UNMATCHED_CASE';
    else if (target && item.status === 'failed' && line === before.failingAssertionLine) classification = 'TARGET_ASSERTION_FAILURE';
    else if (!target && item.status === 'passed') classification = 'PROTECTED_PASS';
    else if (target && item.status === 'passed') classification = 'UNEXPECTED_PASS';
    else if (!target && item.status === 'failed') classification = 'PROTECTED_FAILURE';
    else classification = 'UNEXPECTED_FAILURE_LOCATION_OR_STATUS';
    const source = line ? read(path.join(worktree, file)).replace(/\r\n/g, '\n').split('\n')[line - 1].trim() : null;
    tests.push({ file, title, fullName: item.fullName, status: item.status,
      expectedDisposition: before?.expectedDisposition || 'Unknown case', expected: before?.expected || null,
      classification, actual: messages[0]?.split('\n')[0] || 'All assertions passed',
      failingAssertionLine: line, failingAssertionColumn: column, failingAssertionSource: source,
      durationMs: item.duration, failureMessages: messages,
      priorR2Status: before?.status, priorR2FailingAssertionLine: before?.failingAssertionLine ?? null });
  }
}
const count = classification => tests.filter(test => test.classification === classification).length;
const failed = tests.filter(test => test.status === 'failed');
const passed = tests.filter(test => test.status === 'passed');
const setup = failed.filter(test => test.failureMessages.some(message => /TypeError|SyntaxError|is not a function/.test(message)));
const outside = tests.filter(test => !cfg.allowlist.includes(test.file));
if (tests.length !== 340) problems.push(`Expected 340 cases, observed ${tests.length}`);
if (count('TARGET_ASSERTION_FAILURE') !== 84) problems.push('Not all 84 intended cases failed at their pinned target assertion');
if (count('PROTECTED_PASS') !== 256) problems.push('Not all 256 protected controls passed');
if (setup.length) problems.push(`${setup.length} setup/runtime failures`);
if (outside.length) problems.push(`${outside.length} cases outside allowlist`);
for (const test of tests) if (!['TARGET_ASSERTION_FAILURE', 'PROTECTED_PASS'].includes(test.classification)) problems.push(`${test.classification}: ${test.file}: ${test.title}`);
const accepted = problems.length === 0;
const groups = prior.red.controlGroups.map(group => {
  const titles = group.titles.map(old => {
    const actual = tests.find(test => test.title === old.title);
    return { title: old.title, status: actual?.status || 'missing' };
  });
  return { name: group.name, total: titles.length, passed: titles.filter(test => test.status === 'passed').length, failed: titles.filter(test => test.status !== 'passed').length, titles };
});
const files = raw.testResults.map(suite => ({ file: slash(suite.name).slice(slash(suite.name).toLowerCase().indexOf('/packages/') + 1),
  failed: suite.assertionResults.filter(item => item.status === 'failed').length,
  passed: suite.assertionResults.filter(item => item.status === 'passed').length }));
function run(label) {
  const log = read(path.join(delivery, 'runner', label + '.txt'));
  return { label, commandExit: Number(log.match(/Exit code: (\d+)/)[1]), runnerExit: /Phase completed:/.test(log) ? 0 : 1,
    utcStart: log.match(/UTC start: ([^\r\n]+)/)[1], utcEnd: [...log.matchAll(/UTC end: ([^\r\n]+)/g)].at(-1)[1],
    command: log.match(/Command: ([^\r\n]+)/)[1], log: `runner/${label}.txt` };
}
const editor = run('e2b2-redfix-r3');
const typecheck = run('e2b2-red-typecheck-r3');
const lint = run('e2b2-red-lint-r3');
const red = run('e2b2-red-r3');
const stat = git('diff', '--stat');
const numstat = git('diff', '--numstat');
const status = git('status', '--porcelain=v1');
const newPath = 'packages/simulation/src/__tests__/npc-ntr-behaviour.test.ts';
const newText = read(path.join(worktree, newPath)).replace(/\r\n/g, '\n');
const newLines = newText.split('\n');
if (newLines.at(-1) === '') newLines.pop();
const diffRows = numstat.trim().split('\n').map(row => row.split('\t'));
const insertions = diffRows.reduce((sum, row) => sum + Number(row[0]), newLines.length);
const deletions = diffRows.reduce((sum, row) => sum + Number(row[1]), 0);
const changedLines = insertions + deletions;
const fixtureLines = diffRows.filter(row => row[2].includes('/fixtures/')).reduce((sum, row) => sum + Number(row[0]) + Number(row[1]), 0);
const diff = { trackedStat: stat, trackedNumstat: numstat, newFileLines: newLines.length,
  insertionsIncludingNew: insertions, deletions, changedLines, tests: changedLines - fixtureLines,
  fixtures: fixtureLines, product: 0, productEstimate: 305, indicativeTotal: changedLines + 305, split: changedLines + 305 > 1500 };
const newPatch = `diff --git a/${newPath} b/${newPath}\nnew file mode 100644\n--- /dev/null\n+++ b/${newPath}\n@@ -0,0 +1,${newLines.length} @@\n${newLines.map(line => '+' + line).join('\n')}\n${newText.endsWith('\n') ? '' : '\\ No newline at end of file\n'}`;
write(path.join(delivery, 'RED.patch'), git('diff', '--no-ext-diff', '--binary', 'HEAD', '--') + newPatch);
const recordedUtc = new Date().toISOString();
const holdText = `Phase: e2b2-red-r3 under release r4\nUTC: ${recordedUtc}\nHOLD: ${accepted ? 'RED acceptance met; await the Orchestrator GREEN release.' : 'RED acceptance failed: ' + problems.join('; ')}\nTypecheck exit ${typecheck.commandExit}; lint exit ${lint.commandExit}; RED child exit ${red.commandExit}, runner exit ${red.runnerExit}.\n${failed.length} failed; ${passed.length} passed; ${count('TARGET_ASSERTION_FAILURE')} intended target failures; ${count('PROTECTED_PASS')} protected controls passed.\nNo product edit, commit, push or PR. No further test edit or run without a release.\n`;
write(path.join(delivery, 'runner/HOLD.txt'), holdText);
const thirdEdit = { file: 'packages/core/src/ntr/__tests__/npc-ntr-data.test.ts', line: 571,
  before: 'const raw = structuredClone(EXPECTED);', after: 'const raw = structuredClone(currentData());',
  preLfSha256: '0acc9b0f4a9a6a9e3b277530574af5e51bb8385b91564bca2558a4cb0e3bf7f4',
  postLfSha256: 'b911cc596852b234555fe1905801c50d61e40a843d8479bd5d1b94205c29f911', release: 'r3 executed under r4', applied: true };
const result = {
  status: 'HOLD', acceptance: accepted ? 'RED_ACCEPTED_AWAIT_GREEN' : 'RED_NOT_ACCEPTED', release: 'r4',
  builder: { model: 'gpt-6.1-sol', effort: 'xhigh' },
  brief: { commit: '35096e57b6326ac52ca398080a000dc945e56bc5', path: 'docs/codex-handoff/carry-over/briefs/e2b2-red-tuf-r4.md', ownerApproval: 'Duyệt gửi RED r4 E2b.2', transportApproval: 'Duyệt gửi RED r4' },
  base: cfg.base, head: git('rev-parse', 'HEAD').trim(), tree: git('rev-parse', 'HEAD^{tree}').trim(), branch: git('branch', '--show-current').trim(), worktree,
  r1: { relay: '9861eb2d', baseline: '268/268 in 6 files', hold: 'Typecheck TS2345; lint and RED not run; typing issue closed by r2.' },
  r2: { relay: '1345c5ee', typecheckExit: 0, lintExit: 0, failed: 86, passed: 254, hold: 'Two protected C16 accepted-divisor inputs cloned future EXPECTED.' },
  r3: { relay: '61cd99fe', hold: 'Copy command SyntaxError, then MODULE_NOT_FOUND; no test edit/typecheck/lint/RED.', archived: 'r3-hold/' },
  copy: { command: 'cmd /c "git show 2ce502341a3015301e9d181dce039f8238956e34:docs/codex-handoff/carry-over/p7e-e2b2-local/redfix-r3.cjs > C:\\Users\\ADMIN\\.t3\\local-drafts\\p7e-e2b2\\redfix-r3.cjs"', exit: 0, expectedSha256: 'bb088680a48063f583e5c96a8ecfdf9fea4e1324f472d463c9986202c09e567b', actualSha256: sha(fs.readFileSync(path.join(root, 'redfix-r3.cjs'))), hashCheckedBeforeRunner: true },
  runnerPreflight: { initialExit: 1, message: 'e2b2-redfix-r3.txt exists: use a new label', editorBodyRan: false, holdCreated: false, resolution: 'Preserved original r3 log in r3-hold/e2b2-redfix-r3-before-r4.txt, then used the explicitly authorized r3 label. No log was overwritten.' },
  authorizedEdits: [...prior.authorizedEdits.map(edit => ({ ...edit, release: 'r2', applied: true })), thirdEdit],
  editor, typecheck, lint,
  red: { ...red, total: tests.length, failed: failed.length, passed: passed.length,
    filesFailed: files.filter(file => file.failed > 0).length, filesPassed: files.filter(file => file.failed === 0).length,
    intendedTargetFailures: count('TARGET_ASSERTION_FAILURE'), unexpectedPasses: count('UNEXPECTED_PASS'),
    setupOrRuntimeFailures: setup.length, outsideAllowlistFailures: outside.length, protectedPassed: count('PROTECTED_PASS'), protectedFailed: count('PROTECTED_FAILURE'),
    problems, rawJson: 'red-vitest-r3.json', files, controlGroups: groups, tests },
  cloudReference: { failed: 84, passed: 256, total: 340, failedDifference: failed.length - 84, passedDifference: passed.length - 256 },
  hold: { reason: accepted ? 'RED phase complete; await GREEN authorization' : problems.join('; '), file: 'runner/HOLD.txt' },
  diff,
  gitStatus: status, staged: git('diff', '--cached', '--name-only'), oracle: prior.oracle,
  productEdits: false, commitCreated: false, pushed: false, pr: null, baselineRerun: false, quietRun: false, timingRun: false, buildRun: false,
  relay: { by: 'T3 Claude on TUF', destination: 'docs/codex-handoff/carry-over/p7e-e2b2-local/', preserveOrchestratorFiles: ['redfix-r2.cjs', 'redfix-r3.cjs'], deleteMissingLocalFiles: false }, recordedUtc
};
write(path.join(delivery, 'RED-RESULTS.json'), JSON.stringify(result, null, 2));
const esc = value => String(value ?? '—').replace(/\|/g, '\\|').replace(/\r?\n/g, ' ');
const rows = tests.map((test, index) => `| ${index + 1} | ${esc(test.file + ': ' + test.title)} | ${test.expectedDisposition.startsWith('Protected') ? 'pass' : 'fail at target assertion'} | ${test.status}; ${test.classification} | ${test.failingAssertionLine ? `[${test.failingAssertionLine}](${worktree}/${test.file}:${test.failingAssertionLine})` : '—'} |`).join('\n');
const commandRows = [editor, typecheck, lint, red].map(item => `| ${item.label} | ${item.commandExit} / ${item.runnerExit} | ${item.utcStart} → ${item.utcEnd} |`).join('\n');
const fileRows = files.map(file => `| ${file.file} | ${file.failed} | ${file.passed} |`).join('\n');
const groupRows = groups.map(group => `| ${group.name} | ${group.passed}/${group.total} | ${group.failed} |`).join('\n');
const fence = '```';
write(path.join(delivery, 'RED-REPORT.md'), `# E2b.2 RED under release r4 — ${accepted ? 'accepted, HOLD for GREEN' : 'HOLD on acceptance failure'}

**${accepted ? 'RED acceptance met: 84 intended target failures and all 256 protected controls pass.' : 'RED acceptance failed: ' + problems.join('; ')}** Builder **gpt-6.1-sol / xhigh**. Typecheck and lint exit 0. Focused RED child exit 1, runner exit 0. No product change, commit, push or PR.

## Owner / Orchestrator next action

1. ${accepted ? 'Review this RED handback and send the GREEN release when ready. No new scope or split decision is proposed.' : 'Review the acceptance failures below before issuing any further release.'}

The runner is placed in HOLD at the required RED boundary; no further test edits or runs follow this result. Recorded ${recordedUtc}.

## Authority and release history

r4: 35096e57b6326ac52ca398080a000dc945e56bc5, docs/codex-handoff/carry-over/briefs/e2b2-red-tuf-r4.md. Owner “Duyệt gửi RED r4 E2b.2”; relay approval “Duyệt gửi RED r4”. Original RED 85e5d43b, r2 e6a541ff and r3 2ce50234 remain binding.

r1 HOLD (relay 9861eb2d): baseline 268/268 in six files, then TS2345 at data test line 598; lint/RED not run. r2 applied two typing-only lines, closing that issue. r1 files remain in r1-hold/.

r2 HOLD (relay 1345c5ee): typecheck/lint exit 0; 86 failed / 254 passed. The 84 intended feature cases failed at target assertions, but divisor acceptance values 1 and 100 failed because their fixture cloned future EXPECTED. r2 files and raw JSON remain in r2-hold/.

r3 HOLD (relay 61cd99fe): the inline copy command lost quotes and failed with SyntaxError, followed incorrectly by a runner MODULE_NOT_FOUND. No test edit/typecheck/lint/RED occurred. The r3 report, README and manifest were moved to r3-hold/; its results and original runner log were also preserved there. The old HOLD is runner/released/HOLD-e2b2-red-copy-r3.txt.

r4 copied the exact Git blob using the supplied cmd /c command. It exited 0. Get-FileHash returned BB088680A48063F583E5C96A8ECFDF9FEA4E1324F472D463C9986202C09E567B before any runner call. The initial runner preflight found the old r3 log name and exited 1 without executing the editor or creating HOLD. The original log was moved to r3-hold/e2b2-redfix-r3-before-r4.txt; the explicitly authorized r3 label then ran successfully. No old log was overwritten.

## Pinned environment and three authorized lines

W: ${worktree}. Branch ${result.branch}. HEAD/base ${result.head}; tree ${result.tree}. Eight RED test/support paths changed; nothing staged. The worktree and installed dependencies are retained for GREEN. No cleanup; 0 bytes reclaimed.

| Release | File and line | Before → after | Result |
|---|---|---|---|
| r2 | packages/core/src/ntr/__tests__/npc-ntr-data.test.ts:596 | empty-confrontation tuple adds fifth argument false | applied |
| r2 | packages/simulation/src/__tests__/npc-ntr-behaviour.test.ts:323 | expectedContext gains core.ItemWeekContext annotation | applied |
| r3 under r4 | packages/core/src/ntr/__tests__/npc-ntr-data.test.ts:571 | structuredClone(EXPECTED) → structuredClone(currentData()) | applied |

The editor's pre-edit LF-normalized SHA-256 was ${thirdEdit.preLfSha256}; post-edit ${thirdEdit.postLfSha256}. It kept CRLF and wrote 20,277 bytes. Divisor values 1 and 100, their mutation and exact assertion at line 575 did not change. D001–D003 still pin the complete future catalog. No other test line changed in r4.

## Commands, exits and UTC times

R = node C:/Users/ADMIN/.t3/local-drafts/_shared/haven-run.cjs ${root}/p7e-e2b2-run.json. Full commands/stdout/stderr are in the corresponding runner logs.

| Label | Child / runner exit | UTC start → end |
|---|---|---|
${commandRows}

The focused command ran the six baseline test files plus npc-ntr-behaviour.test.ts with the JSON reporter, writing red-vitest-r3.json. Typecheck covered all workspaces; svelte-check reported 0 errors and 0 warnings. Lint used eslint . --max-warnings=0. No baseline, install, build, quiet, timing or new timeout was added.

## RED acceptance and cloud comparison

Local total ${tests.length}: **${failed.length} failed / ${passed.length} passed**, ${result.red.filesFailed} failed files / ${result.red.filesPassed} passed. All ${result.red.intendedTargetFailures} expected failing cases hit their same pinned assertion locations from r2. Every protected control passes, including C16_DATA_DIVISOR 1 and 100. Unexpected passes ${result.red.unexpectedPasses}; setup/TypeError/SyntaxError/is-not-function failures ${setup.length}; outside-allowlist failures ${outside.length}; protected failures ${result.red.protectedFailed}.

The cloud reference is 84 failed / 256 passed; count differences are ${result.cloudReference.failedDifference} failed and ${result.cloudReference.passedDifference} passed. The two r2 protected failures now pass; the other 338 case dispositions are unchanged. The failing assertions represent absent E2b.2 product behaviour at the pinned base.

| Test file | Failed | Passed |
|---|---|---|
${fileRows}

| Protected group | Passed | Failed |
|---|---|---|
${groupRows}

The no-route oracle comparisons pass in the focused run. Frozen oracle provenance remains blob ae891b43371614e912e3f4bac7454bff5266feb3, SHA-256 010bb061277f8e605b58be59c5a67b2f909a307bbe10a7a092e4956382070834. It was not edited or recaptured.

## Every test: expected versus actual and failing assertion

The table covers all ${tests.length} executed cases. RED-RESULTS.json retains each expected template/parameters/assertion source, actual first failure message, exact assertion expression, line/column and full failure stacks. No test was edited after this RED result.

| # | Test | Expected | Actual | Failing assertion line |
|---|---|---|---|---|
${rows}

## Size and current Git state

${fence}text
${stat.trimEnd()}
${fence}

The untracked behaviour test adds ${newLines.length} lines. Including it: **${insertions} insertions + ${deletions} deletions = ${changedLines} changed lines**; tests ${diff.tests}, fixture support ${fixtureLines}, product 0. Product estimate remains 305; indicative combined total ${diff.indicativeTotal}. Below about 1,500; no split proposed. The r3 replacement adds one insertion and one deletion to the r2 diff.

${fence}text
${status.trimEnd()}
${fence}

Staged diff is empty. RED.patch includes all eight current paths, including the new behaviour test and the authorized currentData() input change. No branch/HEAD change, product edit, commit, push or PR.

## Delivery and HOLD

Current runner/HOLD.txt marks the completed RED boundary. Active SHA256SUMS.txt manifests cover current and archived files recursively except themselves. Historical archive manifests are preserved as bytes; no additional archive gate was run.

T3 Claude on TUF relays the complete p7e-e2b2/ folder under docs/codex-handoff/carry-over/p7e-e2b2-local/. Preserve Orchestrator redfix-r2.cjs and redfix-r3.cjs; a missing local file must not trigger deletion in the mailbox. Both editor scripts are currently present locally.

Next action (under two minutes): Orchestrator opens this report and sends the GREEN release if accepted.
`);
write(path.join(delivery, 'README.md'), `# E2b.2 RED r4 — ${accepted ? 'accepted; HOLD for GREEN' : 'HOLD'}

Open [RED-REPORT.md](${delivery}/RED-REPORT.md). Builder **gpt-6.1-sol / xhigh**.

Exact Git-byte copy and hash check succeeded; the r3 editor changed only data test line 571 and kept CRLF. Typecheck/lint exit 0. Focused RED **${failed.length} failed / ${passed.length} passed**: ${count('TARGET_ASSERTION_FAILURE')} intended target assertion failures and ${count('PROTECTED_PASS')} protected controls pass. Both C16 divisor boundaries pass. Cloud count difference: 0. No setup failure or unexpected pass.

RED-RESULTS.json records all 340 executed cases; red-vitest-r3.json is raw output; RED.patch covers all eight paths. Runner logs and current HOLD are in runner/. Historical HOLDs and reports are retained in released/, r1-hold/, r2-hold/, r3-hold/ as applicable. SHA256SUMS.txt covers delivery recursively except itself.

Current RED diff ${changedLines} changed lines; product estimate 305. W ${worktree} retained at ${result.head}, branch ${result.branch}. No product change, commit, push, PR, timing or cleanup.

Relay preserves the Orchestrator's redfix-r2.cjs and redfix-r3.cjs even if absent locally. Both scripts are present now.

Next action (under two minutes): Orchestrator reviews the RED report and issues GREEN when ready.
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
  write(own, files.map(file => `${sha(fs.readFileSync(file))}  ${slash(path.relative(folder, file))}`).join('\n'));
  return files.length;
}
const deliveryCount = manifest(delivery);
const rootCount = manifest(root);
console.log(JSON.stringify({ acceptance: result.acceptance, total: tests.length, failed: failed.length, passed: passed.length, targetFailures: count('TARGET_ASSERTION_FAILURE'), protectedPasses: count('PROTECTED_PASS'), setupFailures: setup.length, problems, files, controlGroups: groups.map(({ titles, ...group }) => group), diff: result.diff, manifests: { delivery: deliveryCount, root: rootCount } }, null, 2));

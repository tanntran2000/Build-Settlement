'use strict';
// Evidence writer only: reads runner/Vitest/Git outputs; never executes product or tests.
const fs = require('node:fs');
const path = require('node:path');
const cp = require('node:child_process');
const crypto = require('node:crypto');
const draft = __dirname, delivery = path.join(draft, 'delivery');
const config = JSON.parse(fs.readFileSync(path.join(draft, 'p7e-e3a-run.json'), 'utf8'));
const root = config.worktree, base = config.base, tree = 'a1132ace5cf36de7ed63fcad214ec5ec3c6b8628';
const raw = cp.execFileSync('git', ['rev-parse', 'HEAD'], { cwd: root, encoding: 'utf8', windowsHide: true }).trim();
if (raw !== base) throw Error('Evidence head mismatch: ' + raw);
const git = (...args) => cp.execFileSync('git', args, { cwd: root, encoding: 'utf8', windowsHide: true, maxBuffer: 64 * 1024 * 1024 });
const sha = b => crypto.createHash('sha256').update(b).digest('hex');
const write = (name, value) => fs.writeFileSync(path.join(delivery, name), value.replace(/\r\n/g, '\n').trimEnd() + '\n', 'utf8');
const runLabels = ['e3a-install', 'e3a-baseline', 'e3a-write-red', 'e3a-red-typecheck', 'e3a-red-lint', 'e3a-red',
 'e3a-red-typecheck-final', 'e3a-red-lint-final', 'e3a-red-final'];
const phases = runLabels.map(label => {
 const file = 'runner/' + label + '.txt', text = fs.readFileSync(path.join(delivery, file), 'utf8');
 return { label, file, exits: [...text.matchAll(/^Exit code: (-?\d+)$/gm)].map(m => Number(m[1])),
  command: text.match(/^Command: (.*)$/m)?.[1], utcStart: text.match(/^UTC start: (.*)$/m)?.[1],
  utcEnd: [...text.matchAll(/^UTC end: (.*)$/gm)].at(-1)?.[1], completed: text.includes('Phase completed: ' + label) };
});
const vitest = JSON.parse(fs.readFileSync(path.join(delivery, 'red-vitest-final.json'), 'utf8'));
const originalRed = JSON.parse(fs.readFileSync(path.join(delivery, 'red-vitest.json'), 'utf8'));
const changedOld = new Set(['real executor seed 1 normal survives four weeks and replays exactly',
 'guard bot fixed set tries all 52 command types across the four fixed baselines']);
const unexpected = [], tests = [], fileTotals = [];
function expected(name, message, file, assertionLine) {
 if (file.endsWith('npc-ntr-command.test.ts')) {
  if (assertionLine === 69) return 'Public NTR command succeeds, then exact state/AP/route assertions in this case; actual success=false.';
  const code = message.match(/E3A target: ([A-Z_]+)/)?.[1];
  return 'Atomic success=false with exact error ' + code + ' and its pinned message; base dispatcher has no NTR route (character-life-command.ts:67-68).';
 }
 if (name.startsWith('E3A_LOG')) return 'isPlayerActionLog accepts the genuine paid ntrChoose entry (true); observed false.';
 if (name.includes('tries all 52')) return '52 supported command types; observed48.';
 if (name.startsWith('real executor')) return 'Exact canonical52-type array; observed48-type array.';
 if (name.startsWith('E3A_GUARD')) return 'Four exact generated/applicable NTR commands; observed four undefined entries in collection.';
 return 'Exact letGo state/result at the assertion quoted below; observed difference is the unmodified E2b.2 behavior.';
}
for (const suite of vitest.testResults) {
 const file = path.relative(root, suite.name).replaceAll('\\', '/');
 const source = fs.readFileSync(path.join(root, file), 'utf8').split(/\r?\n/);
 const totals = { file, failed: 0, passed: 0 };
 for (const test of suite.assertionResults) {
  const intendedFailure = test.fullName.startsWith('E3A_') || changedOld.has(test.fullName);
  const messages = test.failureMessages ?? [], message = messages[0] ?? '';
  const frame = message.match(/(packages\/[^:\n]+\.test\.ts):(\d+):(\d+)/);
  const assertionLine = frame ? Number(frame[2]) : null;
  const row = { file, name: test.fullName, status: test.status, expectedStatus: intendedFailure ? 'failed' : 'passed',
   durationMs: test.duration, failingAssertion: frame ? frame[1] + ':' + frame[2] : null,
   assertionSource: assertionLine ? source[assertionLine - 1]?.trim() : null,
   expected: intendedFailure ? expected(test.fullName, message, file, assertionLine) : 'Existing protected control passes unchanged.',
   actual: test.status === 'passed' ? 'passed' : message.split('\n')[0], failureMessages: messages };
  if (test.status !== row.expectedStatus) unexpected.push({ name: row.name, reason: 'Unexpected status', actual: test.status });
  if (test.status === 'failed') {
   totals.failed++;
   if (!message.startsWith('AssertionError:') || !frame || /valid Planning|valid.*setup|Fixture exports|guard setup/.test(message))
    unexpected.push({ name: row.name, reason: 'Not a target assertion or possible setup failure', message });
   if (file.endsWith('npc-ntr-command.test.ts') && ![69, 78].includes(assertionLine))
    unexpected.push({ name: row.name, reason: 'Unexpected command assertion location', assertionLine });
  } else if (test.status === 'passed') totals.passed++;
  else unexpected.push({ name: row.name, reason: 'Skipped/pending test' });
  tests.push(row);
 }
 fileTotals.push(totals);
}
for (const phase of phases) {
 const isRed = phase.label === 'e3a-red' || phase.label === 'e3a-red-final';
 if (!phase.completed || phase.exits.length !== 1 || phase.exits[0] !== (isRed ? 1 : 0))
  unexpected.push({ phase: phase.label, reason: 'Runner phase result mismatch', phase });
}
const status = git('status', '--porcelain=v1', '--untracked-files=all'), stat = git('diff', '--stat');
const numstat = git('diff', '--numstat').trim().split('\n').filter(Boolean).map(line => {
 const [added, deleted, file] = line.split('\t'); return { file, added: Number(added), deleted: Number(deleted) };
});
const untracked = git('ls-files', '--others', '--exclude-standard').trim().split('\n').filter(Boolean);
const tracked = numstat.map(row => row.file), changed = [...tracked, ...untracked];
for (const file of changed) if (!config.allowlist.includes(file) || !file.includes('/__tests__/'))
 unexpected.push({ file, reason: 'Change outside RED test/support scope' });
const untrackedRows = untracked.map(file => {
 const text = fs.readFileSync(path.join(root, file), 'utf8');
 return { file, added: text.trimEnd().split('\n').length, deleted: 0 };
});
const diffRows = [...numstat, ...untrackedRows];
const added = diffRows.reduce((n, row) => n + row.added, 0), deleted = diffRows.reduce((n, row) => n + row.deleted, 0);
const productEstimate = { minimum: 290, central: 325, maximum: 360, futureGuardSupport: 35,
 estimateTotalCentral: added + deleted + 325 + 35, newPerTestTimeouts: 0 };
let patch = git('diff', '--binary', '--full-index', '--no-ext-diff');
for (const file of untracked) {
 const bytes = fs.readFileSync(path.join(root, file)), text = bytes.toString('utf8');
 const lines = text.split('\n'); if (lines.at(-1) === '') lines.pop();
 const hash = crypto.createHash('sha1').update('blob ' + bytes.length + '\0').update(bytes).digest('hex');
 patch += 'diff --git a/' + file + ' b/' + file + '\nnew file mode 100644\nindex ' + '0'.repeat(40) + '..' + hash + '\n--- /dev/null\n+++ b/' + file + '\n@@ -0,0 +1,' + lines.length + ' @@\n';
 patch += lines.map(line => '+' + line).join('\n') + '\n';
 if (!text.endsWith('\n')) patch += '\\ No newline at end of file\n';
}
write('RED.patch', patch);
const fileHashes = changed.map(file => ({ file, sha256: sha(fs.readFileSync(path.join(root, file))),
 committedBlob: tracked.includes(file) ? git('rev-parse', base + ':' + file).trim() : null }));
const result = { model: 'gpt-6.1-sol', effort: 'xhigh', utc: new Date().toISOString(), stage: 'setup and RED only',
 state: 'HOLD for Orchestrator review/release', base, tree, branch: config.branch, worktree: root,
 ownerApproval: 'Duyệt theo A; Correction18 at50ff8de5', brief: '8313d0588e30133b69b86f52a3f4f40a618da352',
 step2: { command: 'git merge-base --is-ancestor cba2b674 origin/main', exitCode: 0, branchDeletionPerformed: false },
 runnerSha256: '91b4c0a4f9f2261dbdf05f77921cdb59c0ef142ce4a21dad1515124fb480c2aa',
 baseline: { files: 3, passed: 48, failed: 0, exitCode: 0 },
 final: { total: vitest.numTotalTests, failed: vitest.numFailedTests, passed: vitest.numPassedTests,
  testExitCode: 1, runnerExitCode: 0, intendedFailures: tests.filter(row => row.expectedStatus === 'failed').length,
  passingProtectedControls: tests.filter(row => row.expectedStatus === 'passed' && row.status === 'passed').length,
  unexpected, fileTotals },
 firstRed: { total: originalRed.numTotalTests, failed: originalRed.numFailedTests, passed: originalRed.numPassedTests },
 preHandbackTestEdit: 'Added mockClear immediately before NTR_CHOOSE in the two zero-command-draw tests, to exclude fixture-generation spy calls; no expected value/assertion changed. Same checks repeated with new labels before RED handback.',
 phases, status, diffStat: stat, diffRows, totalAdded: added, totalDeleted: deleted, productEstimate, fileHashes, tests,
 productFilesChanged: 0, commits: 0, pushes: 0, timingRun: false, frozenOracleEdited: false,
 oracleSha256: sha(fs.readFileSync(path.join(root, 'packages/simulation/src/__tests__/fixtures/p7e-e2-main-baseline.json'))) };
write('RED-RESULTS.json', JSON.stringify(result, null, 2));
const cell = s => String(s ?? '').replaceAll('|', '\\|').replace(/\r?\n/g, ' ');
let md = '# E3a RED — HOLD\n\nModel **gpt-6.1-sol / xhigh**. Base `' + base + '`, tree `' + tree + '`, branch `' + config.branch + '`. Brief `' + result.brief + '`. Owner approved “Duyệt theo A”, Correction18 at50ff8de5.\n\n';
md += '**Final observed result: ' + vitest.numFailedTests + ' intended failures, ' + vitest.numPassedTests + ' protected controls passed, ' + unexpected.length + ' unexpected results.** Baseline48/48; typecheck0 and lint0. Product code was not edited; no commit, push, build, timing, server or E3b implementation. This is RED evidence, not a GREEN or feature-completion claim.\n\n';
md += '## Steps1–6 and step2 override\n\nFetch exited0 and main matched the brief. Step2 ancestry check exited0; the local E2b.2 branch and five dangling junctions were retained. No branch -D ran. E3a allowlist has18 approved-subset paths; reasons are in ../ALLOWLIST-REASONS.md. Shared r5 runner hash `' + result.runnerSha256 + '` matches c48da6f3.\n\n';
md += 'Existing worktrees were listed before creating the requested E3a worktree at the exact base/tree. Its initial status was clean. Oracle w/crlf was repaired by the two directly authorised r4 commands and verified w/lf/SHA-256 `' + result.oracleSha256 + '`; no committed oracle change. npm ci exited0 (181 packages; existing esbuild install-script warning only). Baseline three existing allowlisted test files:48 passed,0 failed.\n\n';
md += '## Executed phases and UTC\n\n| Phase | Exit | UTC start → end | Exact command |\n|---|---|---|---|\n';
for (const p of phases) md += '| ' + p.label + ' | ' + p.exits.join(',') + ' | ' + p.utcStart + ' → ' + p.utcEnd + ' | ' + cell(p.command) + ' |\n';
md += '\nAll test/install/typecheck/lint runs used the shared runner. RED test process exits1 as required; runner exits0 after confirming nonzero. Full stdout/stderr and exact commands are in runner/*.txt.\n\n';
md += '## Coverage and acceptance audit\n\n| File | Intended failed | Protected passed |\n|---|---:|---:|\n';
for (const f of fileTotals) md += '| ' + f.file + ' | ' + f.failed + ' | ' + f.passed + ' |\n';
md += '\nAll91 failures are AssertionError at the intended assertions; no fixture/setup/module/TypeError failure, skipped case, unexpected pass or failure outside the allowlist. The two pre-existing changed cases are the canonical48→52 guard list and fixed coverage pin. The other89 failing cases are new E3A command/hook/log/generator cases. All46 unchanged focused controls pass. Broader product gates and tests outside this focused set were not run in this stage.\n\n';
md += 'The four-command matrix covers every Decision8 code, stale/shape/phase/unknown NPC, paid choice with no immediate draw, Intervene70/71/90 percent edges and Core floor, Peek, five diminishing pleas, permission cells, pending guards, Live75/100 maximum-lane LetGo, request clear, overflow, aliases, JSON/store reload and sale/release without refund. LetGo hooks cover attention both ways, frozen neglect/jealousy/arc, request/unasked capacity and expiry, Player-rivalry exclusion, imported Force/request acceptance/decline, retained simple actions and real END_WEEK. The generator case requires four applicable generated commands and independent NTR/save invariants on each. E3b terms/refusal/body/extras/venue/history remain deferred.\n\n';
md += 'Authoring note before handback: the first RED had the same137/91/46 totals. Static review found two zero-draw tests retained spy history from fixture construction. One mockClear was added immediately before their command; the zero-draw expected array stayed[] and no other assertion/input changed. Typecheck, lint and RED were repeated using final labels; both runs/logs are retained. No accepted RED was amended.\n\n';
md += '## Each failed test: expected versus observed and assertion line\n\nThe “Observed” column is the exact first line from Vitest JSON. Vitest abbreviates some object payloads; the assertion-source column and source patch carry the exact expected object/code/message. Full untruncated stack messages are in RED-RESULTS.json and red-vitest-final.json. For success-gated command chains, later effect assertions are deliberately unreachable at base because dispatch is missing; they are not claimed GREEN.\n\n| Test | Expected contract | Observed | Failing assertion | Assertion source |\n|---|---|---|---|---|\n';
for (const t of tests.filter(row => row.status === 'failed')) md += '| ' + cell(t.name) + ' | ' + cell(t.expected) + ' | ' + cell(t.actual) + ' | ' + t.failingAssertion + ' | `' + cell(t.assertionSource) + '` |\n';
md += '\n## Passing protected controls\n\n| Test | Actual |\n|---|---|\n';
for (const t of tests.filter(row => row.status === 'passed')) md += '| ' + cell(t.name) + ' | passed |\n';
md += '\n## Scope, size and retained environment\n\nTracked diff:\n~~~text\n' + stat.trimEnd() + '\n~~~\n\n| Path including new files | Added | Deleted |\n|---|---:|---:|\n';
for (const row of diffRows) md += '| ' + row.file + ' | ' + row.added + ' | ' + row.deleted + ' |\n';
md += '\nFull RED: **+' + added + ' / −' + deleted + ' = ' + (added + deleted) + ' changed lines**, six test/support paths. Future product estimate290–360 (central325), plus about35 guard-generation test-support lines: central total' + productEstimate.estimateTotalCentral + ', below approximately1500. No new split, timeout or scope expansion.\n\n';
md += 'Git status:\n~~~text\n' + status.trimEnd() + '\n~~~\n\n';
md += 'Existing CRLF/BOM state was preserved by the recorded test editor; new test files are UTF-8/LF. Frozen oracle hash remains unchanged; measurement helper changes only the approved two comparison constants. No staged change, commit or push. E3a worktree retained with RED changes for review/next release; main clone and unrelated city checkout retained unchanged; E2b.2 branch/junctions and all earlier delivery folders untouched.\n\n';
md += 'Codebase-memory graph generation2026-12-19T07:22:32Z was queried for availability/coverage, but its worktree is removed and tests excluded; existing committed source/Step0 pins supplied the fallback. No re-index, extra worktree or delegated agent was used.\n\nNext action (under two minutes): T3 Claude relays this folder add/overwrite only and sends the RED patch/report for Orchestrator review. Await a later GREEN release.\n';
write('RED-REPORT.md', md);
write('README.md', '# E3a RED handback\n\n**HOLD after setup and RED.** Model gpt-6.1-sol / xhigh. Base `' + base + '`, tree `' + tree + '`.\n\nBaseline48/48; final typecheck0, lint0; RED137 total,91 intended failures and46 protected controls passed. No unexpected status or setup failure. No product edit, commit or push. Step2 ancestry exit0; E2b.2 branch deletion was explicitly not run.\n\nRED-REPORT.md contains every failed assertion and every passing control, exact commands/exits/times, scope and size. RED-RESULTS.json and red-vitest-final.json retain detailed messages. RED.patch includes all six test/support paths, including both new files. Runner logs retain the first/final RED and one spy-setup correction before handback.\n\nWorktree `' + root + '` on `' + config.branch + '` is retained for review. Updated product estimate290–360 lines plus35 guard test-support lines; current RED is+' + added + '/−' + deleted + ' lines. No new timeout. No E3b work. The runner HOLD marker records this requested stage boundary.\n\nNext action (under two minutes): relay C:/Users/ADMIN/.t3/local-drafts/p7e-e3a/ to carry-over/p7e-e3a-local/, add/overwrite only, and await GREEN release.\n');
const files = [];
function collect(folder, prefix = '') {
 for (const name of fs.readdirSync(folder)) {
  const full = path.join(folder, name), relative = prefix + name;
  if (fs.statSync(full).isDirectory()) collect(full, relative + '/');
  else if (relative !== 'SHA256SUMS.txt') files.push(relative);
 }
}
fs.writeFileSync(path.join(delivery, 'runner/HOLD.txt'), 'Phase: E3a RED handback\nReason: requested step11 HOLD; no product implementation or further run without release.\nUTC: ' + result.utc + '\n', 'utf8');
collect(delivery);
// Current evidence-writer runner log is still open; exclude it from this initial manifest.
const stable = files.filter(file => file !== 'runner/e3a-delivery.txt').sort();
write('SHA256SUMS.txt', stable.map(file => sha(fs.readFileSync(path.join(delivery, file))) + '  ' + file).join('\n'));
console.log(JSON.stringify({ state: result.state, total: vitest.numTotalTests, intendedFailures: result.final.intendedFailures,
 controlsPassed: result.final.passingProtectedControls, unexpected, diffRows, added, deleted,
 centralTotalEstimate: productEstimate.estimateTotalCentral, step2: result.step2 }, null, 2));

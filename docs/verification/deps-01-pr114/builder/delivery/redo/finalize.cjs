const { git, header, dir, base } = require('./run.cjs');
const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const assert = require('node:assert/strict');
const root = path.dirname(dir);
const sha = bytes => crypto.createHash('sha256').update(bytes).digest('hex');
const clean = text => text.replace(/\x1b\[[0-?]*[ -/]*[@-~]/g, '');
const read = name => fs.readFileSync(path.join(dir, name), 'utf8');
const summary = JSON.parse(read('gate-summary.json'));
const unit = clean(read('gate-6-unit.txt'));
const smokeFile = path.join(dir, 'smoke.txt');
const smoke = fs.existsSync(smokeFile) ? clean(read('smoke.txt')) : '';
const unitTests = unit.match(/^\s*Tests\s+(\d+)\s+passed/m)?.[1] || 'unavailable';
const unitFiles = unit.match(/^\s*Test Files\s+(\d+)\s+passed/m)?.[1] || 'unavailable';
const smokePassed = smoke.match(/\b(\d+) passed \(/)?.[1] || String((smoke.match(/^\s*ok\s+\d+\s+\[chromium\]/gm) || []).length);
const smokeFailed = String((smoke.match(/^\s*x\s+\d+\s+\[chromium\]/gm) || []).length);
const smokeTotal = Number(smoke.match(/Running (\d+) tests/)?.[1] || 0);
const smokeSkipped = smoke.match(/\b(\d+) skipped\b/)?.[1] || '0';
const architecture = clean(read('gate-5-architecture-tests.txt')).match(/pass (\d+)/)?.[1] || 'unavailable';
const isHold = fs.existsSync(path.join(dir, 'HOLD.txt'));
const pushExists = fs.existsSync(path.join(dir, 'push.txt'));
const pushed = pushExists && read('push.txt').includes('EXIT CODE: 0');
const status = isHold ? 'HOLD' : pushed ? 'Builder steps complete; branch pushed' : 'Validation complete; ready for authorized push';
const bundleFile = path.join(dir, 'bundle-comparison.json');
const bundle = fs.existsSync(bundleFile) ? JSON.parse(read('bundle-comparison.json')) : null;
const quiet = read('quiet-machine.ndjson').trim().split('\n').map(line => JSON.parse(line));
const gateRows = [
  [1, 'git diff --check origin/main...HEAD', 'gate-1-diff.txt'],
  [2, 'npm run lint', 'gate-2-lint.txt'],
  [3, 'npm run typecheck', 'gate-3-typecheck.txt'],
  [4, 'npm run check:architecture', 'gate-4-architecture.txt'],
  [5, 'npm run test:architecture', 'gate-5-architecture-tests.txt'],
  [6, 'npm test', 'gate-6-unit.txt'],
  [7, 'npm run build', 'gate-7-build.txt'],
  ['smoke', 'CI=1 npm run test:smoke', 'smoke.txt'],
].map(([number, command, log]) => {
  const file = path.join(dir, log);
  const exit = fs.existsSync(file) ? clean(read(log)).match(/EXIT CODE: (\d+)/)?.[1] : undefined;
  return { number, command, log, exit: exit === undefined ? 'not completed' : exit };
});
// Preserve and verify every original HOLD-1 delivery file against its original manifest.
for (const line of fs.readFileSync(path.join(root, 'SHA256SUMS-HOLD-1.txt'), 'utf8').trim().split('\n')) {
  const [expected, originalName] = line.split('  ');
  const name = originalName === 'README.md' ? 'README-HOLD-1.md' : originalName;
  assert.equal(sha(fs.readFileSync(path.join(root, name))), expected, 'HOLD-1 evidence changed: ' + name);
}
const bundleRows = bundle ? bundle.measurements.map(row => `| ${path.extname(row.baseName)} | ${row.baseBytes} | ${row.headBytes} | ${row.baseGzipBytes} | ${row.headGzipBytes} |`).join('\n') : '| Unavailable | — | — | — | — |';
const redoReadme = `# DEPS-01 redo — ${status}

Owner (Tân), verbatim: "Mở PR deps riêng".
Owner (Tân), verbatim, releasing HOLD 1 for one redo: "Cho làm lại".

Binding WP: docs/superpowers/plans/2026-12-01-deps-01-cross-spawn.md on docs/deps-01 at 9f613354491e438ab95719c7acf8d8375b527f32. Local copy SHA-256: 39d4f5f3dc8474ba6cd8b870b24306c3ba61bc22d3798c0102a7cf97bfb0f9c0.

Date: ${new Date().toISOString()}. Builder: Codex. No delegated tester/reviewer was started in this Builder scope. PR creation belongs to the orchestrator; no PR was opened.

${header()}
Branch: chore/deps-01-cross-spawn.
Commit subject: ${git('log', '-1', '--format=%s')}.
HOLD-1 commit retained on local-only hold/deps-01-829e7ef: ${git('rev-parse', 'hold/deps-01-829e7ef')}.
Feature branch feat/mansion-furniture retained unchanged: ${git('rev-parse', 'feat/mansion-furniture')}.

## Four committed-result checks

| Check | Observed result | Evidence |
| --- | --- | --- |
| git diff --stat origin/main HEAD | 1 file changed, 3 insertions(+), 3 deletions(-) | 11-committed-stat.txt |
| git diff origin/main HEAD | Only node_modules/cross-spawn version, resolved, integrity change 7.0.6 → 7.1.2; package.json and every other lock entry unchanged | 12-committed-diff.txt; run.cjs semantic/dependency assertions |
| Committed blob line endings | Raw git show Buffer begins 7b 0a ({ followed by LF); zero CR bytes throughout | 13-committed-lf.txt |
| git log -1 --format=%s | Exact required subject | 14-committed-subject.txt |

These four checks ran immediately after commit, before quiet-machine sampling or any gate. The redo used git commit -F commit-message.txt and did not modify or override core.autocrlf or another line-ending setting.

## Setup and audit

The failed commit was preserved locally, the unpushed dependency branch was reset to the exact approved base, and a clean tree was confirmed. The live advisory check returned withdrawn_at null. npm update cross-spawn --package-lock-only --ignore-scripts, npm ci, and npm audit --audit-level=moderate each exited 0. The audit reported "found 0 vulnerabilities". Full outputs: 00–10 .txt records. npm ci emitted the existing esbuild install-script approval warning and exited 0; no approvals or settings were changed.

## Quiet machine, gates and smoke

Quiet records: ${quiet.map(row => `${row.utc}: samples [${row.samples.map(sample => sample.cpu_percent).join(', ')}]%; mean ${row.mean_cpu_percent}%; max ${row.max_cpu_percent}%; ports 4173/4174 ${row.listeners_4173_4174.length === 0 ? 'free' : 'occupied'}`).join('; ')}.

Thresholds: five samples, mean ≤10%, maximum ≤15%, both ports free. Unavailable windows are rechecked every five minutes, with HOLD after 60 minutes; the first window was available. A new record is required before smoke if more than five minutes have elapsed. During smoke, Playwright owns both preview ports. Raw records and the exact sampling script are preserved.

| Order | Command | Exit | Full output |
| --- | --- | --- | --- |
${gateRows.map(row => `| ${row.number} | ${row.command} | ${row.exit} | ${row.log} |`).join('\n')}

Unit total: ${unitTests} passed across ${unitFiles} files. Architecture test total: ${architecture} passed. Smoke observed progress: ${smokePassed} passed; ${smokeFailed} reported failure; ${smokeSkipped} skipped; ${smokeTotal - Number(smokePassed) - Number(smokeFailed)} not completed out of ${smokeTotal}. Full smoke was launched with CI=1 set by the runner's explicit child environment. No test was retried; Playwright's configured retries remain zero. Individual logs begin with exact HEAD/tree and contain full output, UTC start/end and actual exit code. gate-summary.json and gates-and-smoke.txt summarize execution order.

HOLD 2: the Windows System power log records host sleep from 2026-12-01T09:31:50.594393600Z to 2026-12-01T10:38:17.934097100Z, with reason Button or Lid. After resume, test 21 (375px life shell accessibility baseline) reported failure after 1.1 hours. Its raw error-context.md reports "Test timeout of 300000ms exceeded" at locator.evaluate while examining visible life-shell controls. The owned smoke process tree was stopped on detecting that failure. Smoke wrapper exit 1 reflects that stop; the suite did not finish with a natural aggregate summary. host-interruption.txt, HOLD-2.txt, stop-smoke.txt, smoke.txt, and smoke-failure-artifacts/ preserve the evidence, including error-context.md and trace.zip. No retry, baseline build, comparison or push followed the failure.

## Bundle comparison

${bundle ? bundle.verdict : 'NOT RUN after HOLD 2. Gate 7 passed and its build output is preserved; no claim that the bundle is unchanged apart from the build SHA literal is made.'}

The prepared build-baseline.mjs script was not executed. Historical R4 baseline artifacts had different JS/CSS bytes, so they were not used to assert a bundle equivalence verdict. A fresh baseline comparison was planned after smoke to avoid competing with the test workload; HOLD 2 prevented that work.

The gate 7 JS/CSS assets were retained as raw artifacts. compare-bundle.cjs is preserved as prepared, unexecuted measurement code. No extra checkout was created. No validation gate or test was rerun.

| Asset | Base bytes | Head bytes | Base gzip bytes | Head gzip bytes |
| --- | --- | --- | --- | --- |
${bundleRows}

## Push and handoff

Push: ${pushed ? 'exit 0, regular explicit dependency-branch refspec; no force. remote-verification.txt confirms the remote head and absence of the local HOLD branch.' : 'not yet performed'}.
The working tree is ${git('status', '--porcelain=v1') === '' ? 'clean' : 'not clean'}. The assigned worktree is retained for the orchestrator/tester handoff. No new worktree or clone was created. Storage reclaimed: 0 bytes.

Original HOLD-1 files are preserved beside redo/; README-HOLD-1.md and SHA256SUMS-HOLD-1.txt preserve their original index and manifest. All original file hashes were checked before updating this delivery index. The local evidence is prepared for the orchestrator; independent review and committed docs/verification/deps-01-pr<N>/ evidence remain WP step 5 and are required before G5.
`;
fs.writeFileSync(path.join(dir, 'README.md'), redoReadme, 'utf8');
fs.writeFileSync(path.join(root, 'README.md'), `# DEPS-01 delivery — ${status}\n\nOwner (Tân), verbatim: "Mở PR deps riêng".\n\nOwner (Tân), verbatim, releasing HOLD 1 for one redo: "Cho làm lại".\n\n${header()}\nThe authorized redo is documented in [redo/README.md](redo/README.md). It contains the four committed-result checks, audit, quiet-machine records, exact-head gate/smoke outputs, raw bundle comparison and push result.\n\nThe original failure is retained in [README-HOLD-1.md](README-HOLD-1.md), [HOLD.txt](HOLD.txt) and the original command/diff files. [SHA256SUMS-HOLD-1.txt](SHA256SUMS-HOLD-1.txt) is the original manifest; its README.md entry refers to the preserved README-HOLD-1.md. The original files have been verified against it. Bad commit 829e7efd2e4663736738d94d6421e3179e60b978 is retained locally on hold/deps-01-829e7ef and was never pushed.\n\n${isHold ? 'Redo HOLD recorded in redo/HOLD.txt.' : 'No redo HOLD occurred.'} No PR was opened. No new worktree or clone was created; storage reclaimed: 0 bytes.\n\nSHA256SUMS.txt is UTF-8 with LF line endings and covers every current delivery file recursively except itself.\n`, 'utf8');
for (const name of [path.join(root, 'README.md'), path.join(dir, 'README.md')]) {
  const text = fs.readFileSync(name, 'utf8');
  assert(text.includes('Mở PR deps riêng'));
  assert(text.includes('Cho làm lại'));
}
function entries(at, prefix = '') {
  return fs.readdirSync(at, { withFileTypes: true }).sort((a,b) => a.name.localeCompare(b.name)).flatMap(entry => entry.isDirectory() ? entries(path.join(at, entry.name), prefix + entry.name + '/') : [prefix + entry.name]);
}
const decoder = new TextDecoder('utf-8', { fatal: true });
for (const name of entries(root)) {
  if (/\.(txt|json|ndjson|md|cjs|mjs|js|css|html|ps1)$/.test(name)) decoder.decode(fs.readFileSync(path.join(root, name)));
}
function manifest(at) {
  const names = entries(at).filter(name => name !== 'SHA256SUMS.txt');
  const text = names.map(name => sha(fs.readFileSync(path.join(at, name))) + '  ' + name + '\n').join('');
  fs.writeFileSync(path.join(at, 'SHA256SUMS.txt'), text, 'utf8');
  assert(!fs.readFileSync(path.join(at, 'SHA256SUMS.txt')).includes(13));
  for (const name of names) assert(text.includes(sha(fs.readFileSync(path.join(at, name))) + '  ' + name + '\n'));
  return names.length;
}
const redoCount = manifest(dir);
const count = manifest(root);
console.log(JSON.stringify({ status, head: git('rev-parse', 'HEAD'), tree: git('rev-parse', 'HEAD^{tree}'), unitTests, unitFiles, architecture, smokePassed, smokeFailed, smokeSkipped, pushed, redoFiles: redoCount, deliveryFiles: count, utf8Verified: true, manifestsLFVerified: true, originalHold1FilesVerified: true }, null, 2));

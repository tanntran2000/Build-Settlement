'use strict';
const fs = require('node:fs');
const path = require('node:path');
const cp = require('node:child_process');
const { createHash } = require('node:crypto');
const assert = require('node:assert/strict');
const root = __dirname;
const read = file => fs.readFileSync(path.join(root, file), 'utf8');
const json = file => JSON.parse(read(file));
const write = (file, value) => fs.writeFileSync(path.join(root, file), typeof value === 'string' || Buffer.isBuffer(value) ? value : JSON.stringify(value, null, 2) + '\n');
const git = (...args) => cp.execFileSync('git', args, { encoding: 'utf8', windowsHide: true }).trim();
const sha = bytes => createHash('sha256').update(bytes).digest('hex');
const email = /[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/i;
const excluded = new Set(['SHA256SUMS.txt', 'runner/fix1-package.txt']);
function inventory() {
  const rows = [];
  function visit(dir, prefix = '') {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const relative = prefix + entry.name, file = path.join(dir, entry.name);
      if (entry.isDirectory()) visit(file, relative + '/');
      else {
        const bytes = fs.readFileSync(file);
        assert(bytes.length < 5000000, relative + ': below 5 MB');
        assert(entry.name.toLowerCase() !== 'trace.zip', 'No passing trace.zip');
        assert(!email.test(bytes.toString('utf8')), relative + ': email scan clear');
        if (!excluded.has(relative)) rows.push({ file: relative, bytes: bytes.length, sha256: sha(bytes) });
      }
    }
  }
  visit(root); rows.sort((a, b) => a.file.localeCompare(b.file));
  return rows;
}
try {
  const summary = json('EVIDENCE-SUMMARY.json'), source = json('SOURCE-CHECKS.json'), size = json('first-download.json'), timing = json('end-week-timing.json');
  const { head, tree } = summary;
  assert.equal(git('rev-parse', 'HEAD'), head); assert.equal(git('rev-parse', 'HEAD^{tree}'), tree);
  assert.equal(git('status', '--porcelain=v1', '--untracked-files=all'), '');
  const remoteRef = 'refs/heads/feat/p7desc-d2b-horny-rule', remote = git('ls-remote', '--heads', 'origin', remoteRef);
  assert.equal(remote.split(/\s+/)[0], head);
  const push = read('runner/fix1-push-inner.txt');
  assert(push.startsWith('HEAD: ' + head + '\n') && push.includes('Phase completed: fix1-push-inner'));
  assert.deepEqual([...push.matchAll(/^Exit code: (.*)$/gm)].map(match => match[1]), ['0', '0']);
  assert(!fs.existsSync(path.join(root, 'runner/HOLD.txt')));
  const worktrees = git('worktree', 'list', '--porcelain');
  write('LOCAL-STATUS.md', '# Retained environments\n\nExecution worktree: C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p7e-e4b, clean at ' + head + '. Retained for the existing PR and follow-up review. The main checkout and unrelated auxiliary worktree are retained; no task cleanup was requested. All older branches and deliveries are preserved. No worktree, branch or cache deleted; storage reclaimed: 0 B.\n\n```text\n' + worktrees + '\n```\n');
  write('BOOTSTRAP-NOTE.md', '# Read-only launcher correction\n\nLocation: the initial PowerShell inspection command, before runner preparation. Cause: unquoted HEAD^{tree} was parsed as a script block; git rejected the generated argument dAByAGUAZQA=. Fix: one repeat with a quoted literal returned 25dd764686b98c92cd3a2d01c8c05d6de9868425. This did not change source or run any test/build. Counted as the sole allowed evidence correction; later Node git calls pass argument arrays. There were no subsequent script failures or retries. All runner phases succeeded; the RED test command intentionally exited 1 with exactly the released 2 failures.\n');
  write('README.md', '# D2b Fix-1 delivery\n\nStart with REPORT.md, then EVIDENCE-SUMMARY.json and runner/fix1-push-inner.txt. The report describes the pushed head and pending cloud guard campaign.\n\nRED.patch is the tests-only delta from 0c57d0d6; FIX1.patch is the entire two-file Fix-1 delta from that base; FINAL.patch is the complete D2b delta from main base 3e628b3e. All patches omit author metadata. The released patches and briefs are saved byte-exact from their pinned git objects. Product differences from the released Fix-1 draft: none.\n\nThe unchanged shared haven-run.cjs and its config are included. Logs under runner/ retain commands, head/tree, UTC times, stdout/stderr and real exit codes. Outer run phases preserve the built-in gates, CI smoke and push verification. No local 500-seed guard campaign was started, per r2a. guard-bot/STATUS.json records the cloud handoff without a PASS claim.\n\nSHA256SUMS.txt uses lowercase SHA256, two spaces, then plain forward-slash relative paths. fix1-package.cjs reads the manifest back and checks every listed file before successful exit. It excludes itself as a manifest target (SHA256SUMS.txt) and the still-active finalization transcript runner/fix1-package.txt. That transcript contains only runner metadata, package totals and exit status. Its exit 0 is the final verification record. All other files, including the packaging script, are covered. Every delivered file and the total delivery are below 5 MB. There is no trace.zip or email address. Earlier delivery folders stay unchanged.\n');
  write('EVIDENCE-COMMANDS.md', '# Commands\n\nR = node <T3>/local-drafts/_shared/haven-run.cjs <T3>/local-drafts/p7desc-d2b/p7desc-d2b-fix1-run.json. Every execution after bootstrap used that unchanged shared runner.\n\n| Phase | Invocation after R | Evidence |\n| --- | --- | --- |\n| Prepare | run:fix1-prepare -- node fix1-prepare.cjs | runner/fix1-prepare.txt |\n| RED | red:fix1-red -- npx vitest run packages/simulation/src/__tests__/npc-horny-week.test.ts --reporter=verbose --reporter=json --outputFile.json=<delivery>/RED-results.json | runner/fix1-red.txt; RED-results.json |\n| Apply product | run:fix1-red-check-product -- node fix1-checkpoint.cjs red-product | runner/fix1-red-check-product.txt |\n| GREEN | run:fix1-green -- npx vitest run packages/simulation/src/__tests__/npc-horny-week.test.ts --reporter=verbose --reporter=json --outputFile.json=<delivery>/GREEN-results.json | runner/fix1-green.txt; GREEN-results.json |\n| Typecheck | run:fix1-typecheck -- npm run typecheck | runner/fix1-typecheck.txt |\n| Commit | commit:fix1-commit <delivery>/commit-fix1.txt | runner/fix1-commit.txt |\n| Gates | run:fix1-gates -- node <runner> <config> gates:fix1-gates-inner | runner/fix1-gates-inner.txt |\n| Smoke | run:fix1-smoke -- node <runner> <config> smoke:fix1-smoke-inner | runner/fix1-smoke-inner.txt |\n| Size | run:fix1-size -- node fix1-size.cjs | first-download.json |\n| Timing | run:fix1-timing -- node end-week-timing.mjs <worktree> <delivery>/end-week-timing.json | end-week-timing.json |\n| Balance | run:fix1-balance -- npx vitest run packages/simulation/src/__tests__/npc-body-balance.test.ts --reporter=verbose | runner/fix1-balance.txt |\n| Source checks | run:fix1-prepush -- node fix1-prepush.cjs | SOURCE-CHECKS.json |\n| Push | run:fix1-push -- node <runner> <config> push:fix1-push-inner fix1-gates-inner fix1-smoke-inner | runner/fix1-push-inner.txt |\n| Package | run:fix1-package -- node fix1-package.cjs | runner/fix1-package.txt |\n\nAdditional green-check and committed-check phases are in runner/. No build at RED. Gates, smoke, size and timing ran sequentially with no other evidence campaign alongside them.\n');
  fs.appendFileSync(path.join(root, 'progress-fix1.md'), 'Step 4: complete — normal push and ls-remote confirm ' + head + ' on ' + remoteRef + '; existing PR 156 linked, no new PR.\nStep 5: complete if runner/fix1-package.txt exits 0 — reports, scope and delivery scans, manifest generation and full readback verification; cloud guard remains pending.\n');
  const result = { status: 'PUSHED; local release complete, cloud guard pending', head, tree, fixBase: summary.fixBase, mainBase: summary.mainBase, remoteRef, remoteHead: head, pr: 'https://github.com/tanntran2000/Build-Settlement/pull/156', model: 'gpt-6.1-sol', effort: 'xhigh', draftDifferences: [], evidence: summary, packaging: { format: 'Node SHA256 with plain relative paths; read back every listed file', excluded: [...excluded], emailMatches: 0, traceZipFiles: 0, evidenceCorrections: 1, packagingFailures: 0 } };
  function report(totals) {
    return '# P7-DESC D2b Fix-1 — pushed\n\nCancelled next-week events now lose their warning in the report. Resolved-event rows and other NPC warnings remain. Both released regression cases failed first and passed after the unchanged released product patch.\n\n' +
      '| Identity | Value |\n| --- | --- |\n| Head | `' + head + '` |\n| Tree | `' + tree + '` (exact released tree) |\n| Fix base / parent | `' + summary.fixBase + '` |\n| Main / D2a base | `' + summary.mainBase + '` |\n| Remote ref | `' + remoteRef + '` |\n| Verified remote head | `' + head + '` |\n| Existing PR | https://github.com/tanntran2000/Build-Settlement/pull/156 |\n| Release brief pin | `ca898bb28ec3024d6ad7ec5270026ad981ed3ab9` |\n| Execution model / effort | `gpt-6.1-sol` / `xhigh` |\n| Delivery | `C:/Users/ADMIN/.t3/local-drafts/p7desc-d2b/delivery-fix1/` |\n\n' +
      '| Acceptance | Observed result and evidence |\n| --- | --- |\n| RED | Exactly 2 failed, 32 passed (34), intentional test exit 1; runner exit 0. RED-results.json and runner/fix1-red.txt. No build at RED. |\n| GREEN | 34/34, exit 0; typecheck exit 0. GREEN-results.json and runner/fix1-typecheck.txt. |\n| Gates | 7/7 exit 0 at this head: diff check, lint, typecheck, architecture, 154 architecture tests, 5,149 unit tests in 222 files, build. runner/fix1-gates-inner.txt. |\n| Full smoke | CI=1, one worker, 613/613, 27.9 minutes, exit 0. runner/fix1-smoke-inner.txt; current D2_E01 screenshot retained. |\n| First download | ' + size.gzipBytes + ' B gzip <250,000 B; +23 B from D2b r2, +660 B from D2a. Production eager JS/CSS with the existing browser size inclusion rule. first-download.json. |\n| End Week, 100 NPCs | Ordinary median ' + timing.rows[0].median.toFixed(5) + ' ms; all-horny-neglected median ' + timing.rows[1].median.toFixed(5) + ' ms. Both <50 ms; 32 warmups and 200 recorded samples per case, 68 stray in the latter. Unchanged pinned script, raw samples, hashes and machine data in end-week-timing.mjs/json. |\n| Balance | 200 seeds, 104 weeks: 1.0475 at 10 percent (<10), 45.265 at 50 percent (30–55), 2/2 exit 0. runner/fix1-balance.txt. |\n| Push | Normal push, no force, ls-remote matched this head; both git commands exit 0. runner/fix1-push-inner.txt. No new PR. |\n| Integrity | ' + totals.files + ' manifest-listed files, ' + totals.bytes + ' listed bytes; every hash read back by fix1-package.cjs. See successful finalization transcript runner/fix1-package.txt. All files and total delivery <5 MB; no email addresses or trace.zip. |\n\n' +
      'Fix-1 changes only npc-horny-week.test.ts and npc-interaction-week.ts: 22 insertions and 4 deletions. The complete main-base D2b diff stays on the 17-path allowlist. Source, exact-tree, cleanliness and sensitive-data checks passed; see SOURCE-CHECKS.json. Differences from the released patches: none. No assertion, fixture, timeout, threshold, schema, balance value or dependency was loosened or changed. PRODUCT-REVIEW.md records the source check.\n\n' +
      'Cloud guard remains pending at this pushed tree. Per r2a and Fix-1, no local 500-seed campaign was started. No older cloud result is presented as evidence for this head. The Orchestrator owns that campaign; guard-bot/STATUS.json records its parameters.\n\n' +
      'One read-only bootstrap inspection needed a quoting correction: PowerShell parsed unquoted HEAD^{tree}; repeating once with a quoted literal succeeded. Counted as the sole allowed evidence correction. No later script failed, and packaging needed no retry. There was no full-suite-only unit timeout. Details: BOOTSTRAP-NOTE.md. Existing Vite chunk-size and FORCE_COLOR/NO_COLOR warnings remain informational; their commands exited 0.\n\n' +
      'This is the released single fix pass for TASK-27; no extra delegate re-review was started. No product deviation or deferred finding was added. The sole execution ruling is to consume the already-reviewed Fix-1 as that fix pass. Its remaining review and cloud guard result belong to the Orchestrator.\n\n' +
      'Earlier deliveries and branches are preserved. The assigned execution worktree remains clean and retained for PR follow-up; the main and unrelated auxiliary worktrees are untouched. Storage reclaimed: 0 B. See LOCAL-STATUS.md. SHA256SUMS.txt excludes itself and its still-active finalization log; README.md explains verification.\n';
  }
  let totals = { files: 0, bytes: 0 }, rows;
  for (let pass = 0; pass < 8; pass++) {
    write('RESULTS.json', { ...result, delivery: totals }); write('REPORT.md', report(totals));
    rows = inventory(); const next = { files: rows.length, bytes: rows.reduce((sum, row) => sum + row.bytes, 0) };
    if (next.files === totals.files && next.bytes === totals.bytes) break;
    totals = next; assert(pass < 7, 'Delivery totals converge');
  }
  assert(totals.bytes + 100000 < 5000000, 'Total below 5 MB including finalization and manifest margin');
  write('SHA256SUMS.txt', rows.map(row => row.sha256 + '  ' + row.file).join('\n') + '\n');
  const entries = read('SHA256SUMS.txt').trimEnd().split('\n'); assert.equal(entries.length, rows.length);
  for (const line of entries) {
    const match = /^([a-f0-9]{64})  (.+)$/.exec(line); assert(match, 'Valid manifest line');
    const target = path.resolve(root, match[2]); assert(target.startsWith(root + path.sep), 'Manifest path inside delivery');
    assert.equal(sha(fs.readFileSync(target)), match[1], match[2] + ': checksum reads back');
  }
  inventory();
  assert.equal(git('rev-parse', 'HEAD'), head); assert.equal(git('status', '--porcelain=v1', '--untracked-files=all'), '');
  console.log(JSON.stringify({ head, tree, remoteRef, remoteHead: head, manifestFiles: entries.length, manifestListedBytes: totals.bytes, manifestBytes: fs.statSync(path.join(root, 'SHA256SUMS.txt')).size, sha256ReadbackVerified: true, emailMatches: 0, traceZipFiles: 0, under5MB: true, packagingAttempt: 1, packagingFailures: 0, delivery: root, guardBot: 'pending Orchestrator cloud run' }));
} catch (error) {
  fs.appendFileSync(path.join(root, 'REPORT.md'), '\nPACKAGING FAILED: ' + error.message + '. Do not treat any packaging success text above as verified. Keep the runner output; no automatic retry.\n');
  throw error;
}

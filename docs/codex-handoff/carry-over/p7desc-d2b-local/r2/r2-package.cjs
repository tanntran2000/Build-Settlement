'use strict';
const fs = require('node:fs');
const path = require('node:path');
const cp = require('node:child_process');
const crypto = require('node:crypto');
const assert = require('node:assert/strict');
const root = __dirname, out = path.join(root, 'delivery-r2');
const cfg = JSON.parse(fs.readFileSync(path.join(root, 'p7desc-d2b-r2-run.json'), 'utf8'));
const git = (...args) => cp.execFileSync('git', args, { encoding: 'utf8', windowsHide: true }).trim();
const digest = bytes => crypto.createHash('sha256').update(bytes).digest('hex');
const write = (name, content) => fs.writeFileSync(path.join(out, name), content.trimEnd() + '\n', 'utf8');
try {
  const evidence = JSON.parse(fs.readFileSync(path.join(out, 'EVIDENCE-SUMMARY.json'), 'utf8'));
  const focused = JSON.parse(fs.readFileSync(path.join(out, 'FOCUSED-SUMMARY.json'), 'utf8'));
  const head = git('rev-parse', 'HEAD'), tree = git('rev-parse', 'HEAD^{tree}'), remoteRef = 'refs/heads/' + cfg.branch;
  assert.equal(head, evidence.head); assert.equal(tree, evidence.tree); assert.equal(git('status', '--porcelain=v1'), '');
  const remote = git('ls-remote', '--heads', 'origin', cfg.branch);
  assert.equal(remote.split(/\s+/)[0], head);
  for (const name of ['p7desc-d2b-r2-run.json', 'r2-prepare.cjs', 'r2-checkpoint.cjs', 'r2-size.cjs', 'r2-prepush.cjs', 'r2a-stop-guard.ps1', 'r2a-record-stop.cjs', 'r2-package.cjs', 'commit-d2b-r2.txt']) fs.copyFileSync(path.join(root, name), path.join(out, name));
  fs.copyFileSync(path.join(root, '../_shared/haven-run.cjs'), path.join(out, 'haven-run.cjs'));
  fs.copyFileSync(path.join(root, 'delivery-r1/d2b-product-r1.patch'), path.join(out, 'd2b-product-r1.patch'));
  fs.copyFileSync(path.join(root, 'delivery-r1/runner/d2b-r1-red.txt'), path.join(out, 'accepted-r1-red.txt'));
  fs.copyFileSync(path.join(root, 'commit-d2b-r1.txt'), path.join(out, 'commit-d2b-r1.txt'));
  fs.mkdirSync(path.join(out, 'guard-bot/source'), { recursive: true });
  fs.copyFileSync('packages/simulation/src/__tests__/guard-bot.test.ts', path.join(out, 'guard-bot/source/guard-bot.test.ts'));
  for (const name of fs.readdirSync('packages/simulation/src/__tests__/guard-bot')) if (name.endsWith('.ts')) fs.copyFileSync(path.join('packages/simulation/src/__tests__/guard-bot', name), path.join(out, 'guard-bot/source', name));
  const pins = { base: cfg.base, featureCommit: 'c0b555a01ad77221df47ece14d504819c9c5d43a', head, tree, originalBrief: '0862ca5be7a0f9c0b68bec65406290e6deecca3e', r1: '0be91bda89df8d55ca1491a59646b4dd030d80dc', r2: 'b4f2f27e1ef2616b69d98db0424300707dbe3539', r2a: 'f2f701ef94d6a411550443bce97df509e8c97b32', endWeekScriptSha256: digest(fs.readFileSync(path.join(out, 'end-week-timing.mjs'))), sharedRunnerSha256: digest(fs.readFileSync(path.join(out, 'haven-run.cjs'))) };
  write('SOURCE-PINS.json', JSON.stringify(pins, null, 2));
  const reportData = { ...evidence, status: 'pushed; local delivery complete; deep guard pending in cloud per r2a', remoteRef, remoteHead: head, focused, model: 'gpt-6.1-sol', effort: 'xhigh', productDraftDifferences: [], r2Change: 'Only the released test preparation hunk; validated the two template sessions once, retained500 seeds/both grid settings/assertions/default5000ms.', noPrOpened: true, sequentialEvidence: true, rawResults: { gates: 'runner/d2b-r2-gates-inner.txt', smoke: 'runner/d2b-r2-smoke-inner.txt', size: 'first-download.json', timing: 'end-week-timing.json', balance: 'runner/d2b-r2-balance.txt', stoppedGuard: 'runner/d2b-r2-guard.txt' } };
  write('RESULTS.json', JSON.stringify(reportData, null, 2));
  const ordinary = evidence.timing.rows.find(row => row.label === 'ordinary');
  const horny = evidence.timing.rows.find(row => row.label === 'all-horny-neglected');
  const b10 = evidence.balance.find(row => row.rate === 10), b50 = evidence.balance.find(row => row.rate === 50);
  const report = `# P7-DESC D2b r2 / r2a — pushed

Head: ${head}
Tree: ${tree}
Base: ${cfg.base}
Feature commit: c0b555a01ad77221df47ece14d504819c9c5d43a
Remote ref: ${remoteRef}
Verified remote head: ${head}
Delivery folder: ${out.replace(/\\/g, '/')}/
Runtime: T3 Code / Codex harness; model gpt-6.1-sol; effort xhigh.

## Result

The branch is pushed without force. No PR was opened. All local requirements retained by r2a passed at this committed head. The full deep guard campaign is pending in the cloud under the Orchestrator's r2a release; no local guard PASS is claimed.

The r2 commit is a new commit above c0b555a0, not an amend. Its tree exactly matches25dd764686b98c92cd3a2d01c8c05d6de9868425. Product draft differences:none. The only change above the accepted r1 source is the approved preparation optimization in D2_Y11: validate the same two starting sessions once each.500 seeds, both grid settings, assertions and the5000ms limit are unchanged. There are17 changed source/test paths from the main base; all are allowlisted. SOURCE-CHECKS.json records current blobs, format checks and the clear source address/secret scan. No schema, data, save key, ruleset, command or screen change was made.

## Verification

| Requirement | Observed result | Evidence |
|---|---|---|
| Accepted RED at main base |27 failed /183 passed; child exit1, shared RED exit0; no r2 RED rerun required |RED-results.json, accepted-r1-red.txt, RED-AUDIT.md |
| Focused six-file GREEN |210/210, exit0; D2_Y11 ${focused.durationMs}ms |GREEN-results.json, FOCUSED-SUMMARY.json, runner/d2b-r2-focused.txt |
| Gates1–7 at head |all7 exit0; unit5148/5148 in222 files; architecture154/154; build pass |runner/d2b-r2-gates-inner.txt |
| Full CI=1 smoke |613/613 using1 worker, exit0;29.5minutes |runner/d2b-r2-smoke-inner.txt |
| Real D2b browser case at1280px |exact stray History entry, no stray Letters row and no overflow passed |SMOKE-SUMMARY.json, screenshots/npc-ntr-silent-stray-1280.png |
| First download |${evidence.size.gzipBytes}B gzip <250000B; D2a baseline214663B, delta${evidence.size.deltaBytes}B |first-download.json, r2-size.cjs |
| Wear balance, seeds0–199 ×104 weeks |10% mean${b10.mean} (<10);50% mean${b50.mean} (30–55) |runner/d2b-r2-balance.txt |
| End Week,100 NPCs ordinary |median${ordinary.median}ms <50;32 warmups,200 samples |end-week-timing.json |
| End Week,100 horny/neglected NPCs |median${horny.median}ms <50;32 warmups,200 samples;${horny.strayed} strayed |end-week-timing.json |
| Push |normal push exit0; ls-remote equals tested head |runner/d2b-r2-push-inner.txt |

Gates, full smoke, size, local guard attempt, timing and verbose balance were run one after another. No other test or benchmark was run alongside them. Raw timing samples, cold values, p95/max, deterministic result hashes and machine data are in end-week-timing.json; the supplied esbuild timing script is unchanged and pinned in SOURCE-PINS.json. Both medians passed on the first timing run. The first-download measurement uses the same eager module/modulepreload/stylesheet inclusion and gzip defaults as the independent first-download tests that passed in full smoke.

## Guard bot moved to the cloud

Release r2a at f2f701ef94d6a411550443bce97df509e8c97b32 supersedes the local500-seed step. The local command had started seeds1000–1499,104 weeks,both normal/easy. Only its verified worker PID2672 was stopped; owning CLI6400 and shared runner6744 were identified before stopping. Local elapsed runtime was1095.12s. The expected worker-exit error gives child exit1 after the explicit stop; no P1–P6 failure or replay was observed. This is recorded as **stopped, moved to the cloud**, not PASS. guard-bot/STOPPED.json and the full raw guard log are retained. The Orchestrator runs four125-seed parts at the pushed tree. The test file's3600000ms time limit remains unchanged.

Two stop-record launcher attempts failed before touching the worker: Windows blocked the -File script under its existing execution policy; the sole -Command retry then lost quoting at the JSON newline expression. Those failed scripts were not retried again. The original requested atomic Stop-Process action was executed directly against the verified PID2672 and succeeded. Logs for both launcher errors are retained; no execution policy, product, fixture, assertion, timeout or cap changed. The runner's intentional-stop marker was archived under guard-bot/STOPPED-RUNNER-HOLD.txt in accordance with r2a so the authorized remaining steps could continue. The startup marker is also retained.

## Review and retained environments

The fresh-context read-only source review at the accepted product commit c0b555a0 reported no verified Critical/Important/Minor finding. It used exact source fallback because the available graph index was stale and belonged to another checkout. It covered Mansion exclusions, planned Encounter RNG, request ranking, four stray draws, shared Corruption, actual-attention clearing and final route cleanup. r2 changes only the explicitly reviewed/approved test preparation hunk. No new product edit was made after that review.

The reviewer declined to judge runtime gates, smoke, size, guard and timing. Executor ruling: these are mandatory evidence; this delivery supplies the passing local results above and explicitly leaves deep guard pending under r2a. The source verdict is not a claim that the cloud campaign passed. There are no deferred code findings or waived product issues.

The same p7e-e4b worktree is retained with a clean committed head for review/follow-up. All old branches and both earlier delivery folders are retained. Existing unrelated worktrees were not changed. No worktree, repository clone or dependency installation was created; no source cache or output cleanup was performed. Storage reclaimed:0B.

SHA256SUMS.txt is generated and read back with Node inside the shared runner; its verification result is recorded in runner/d2b-r2-package.txt. README.md names the manifest exclusions. No trace.zip is included, and delivery files are checked for email addresses and the5MB limit during packaging.

Next action: relay this folder and pushed head to the Orchestrator for the cloud guard campaign. No merge or PR action is authorized in this turn.
`;
  write('REPORT.md', report);
  write('README.md', '# D2b r2 / r2a delivery\n\nRead REPORT.md and RESULTS.json. The branch was pushed at the exact tested head; no PR was opened. The deep guard campaign is explicitly pending in cloud per brief-r2a.md. Local guard output records an intentional stop and is not a PASS.\n\nRED.patch is the accepted repaired RED test set; FINAL.patch is the complete committed main-base-to-head diff; d2b-tests-r2.patch is the sole r2 preparation change. Raw results, runner logs, machine data, scripts and the real D2b History screenshot are included. Source pins identify each approved release. Historical stop scripts contain historical process IDs and are audit artifacts, not instructions to execute again.\n\nSHA256SUMS.txt uses SHA-256 and plain relative path strings generated with Node; all listed files are rehashed after reading the manifest back. It excludes only itself and runner/d2b-r2-package.txt, the still-active finalization log. No passing trace.zip is included.');
  write('EVIDENCE-COMMANDS.md', '# Evidence commands\n\nAll recorded commands used the unchanged shared haven-run.cjs and p7desc-d2b-r2-run.json. run: encloses the standard gates/smoke/push kinds so their built-in committed-head checks remain in force. commit: used commit-d2b-r2.txt (UTF-8 LF,no BOM).\n\n1. Focused six-file Vitest run with JSON reporter; then new commit and exact-tree check.\n2. run:d2b-r2-gates -> gates:d2b-r2-gates-inner; run:d2b-r2-smoke -> smoke:d2b-r2-smoke-inner (CI=1 set by the shared runner).\n3. run:d2b-r2-size -> node r2-size.cjs.\n4. The local guard command used GUARD_BOT_SEEDS=500, GUARD_BOT_FIRST_SEED=1000, GUARD_BOT_WEEKS=104 and absolute GUARD_BOT_OUT, then npx vitest run packages/simulation/src/__tests__/guard-bot.test.ts --reporter=verbose. It was stopped per r2a; those environment variables were removed on command exit.\n5. run:d2b-r2-timing -> node end-week-timing.mjs <worktree> <delivery>/end-week-timing.json; then run:d2b-r2-balance -> npx vitest run packages/simulation/src/__tests__/npc-body-balance.test.ts --reporter=verbose.\n\nAfter source/evidence checks, run:d2b-r2-push enclosed push:d2b-r2-push-inner with the exact passing inner gates/smoke labels. No force flag or PR creation command was used. Full arguments, UTC times and exits are in runner/.');
  write('LOCAL-STATUS.md', '# Local delivery status\n\nLocal scope complete and pushed at ' + head + '. Deep guard: pending cloud execution per r2a; local run stopped, moved to the cloud. No PR opened. Gates7/7,unit5148/5148,smoke613/613,size215300B,balance1.0475/45.265,timing28.47955/28.5207ms all passed at the pushed tree.');
  fs.writeFileSync(path.join(root, 'progress-r2.md'), '# SDD ledger — plan: P7-DESC D2b / Correction3 / releases r2,r2a\n\nTask source: complete at ' + head + '; expected tree ' + tree + '.\nLocal validation: gates7/7,unit5148/5148,smoke613/613,size,balance,timing all exit0.\nGuard ruling: r2a explicitly moves the deep campaign to cloud; local worker stopped by its verified PID, no local PASS claimed.\nRemote ref verified at the tested head; no PR opened.\nSource review: accepted product commit reviewed with no verified findings; r2 is only the approved test preparation hunk.\nFinal Ruling: runtime evidence is mandatory; deep guard remains pending under r2a and is not waived or claimed passed.\n', 'utf8');
  fs.copyFileSync(path.join(root, 'progress-r2.md'), path.join(out, 'progress-r2.md'));
  const files = [];
  function walk(dir, prefix = '') { for (const name of fs.readdirSync(dir).sort()) { const rel = prefix + name, full = path.join(dir, name); if (fs.statSync(full).isDirectory()) walk(full, rel + '/'); else if (rel !== 'SHA256SUMS.txt' && rel !== 'runner/d2b-r2-package.txt') files.push(rel); } }
  walk(out);
  let total = 0;
  for (const name of files) {
    const bytes = fs.readFileSync(path.join(out, name)); total += bytes.length;
    assert(bytes.length < 5000000, name + ': file exceeds5MB');
    assert(!/[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/i.test(bytes.toString('utf8')), name + ': email address');
    assert(!name.endsWith('trace.zip'), name + ': trace excluded');
  }
  assert(total < 5000000, 'Whole delivery below5MB');
  const hashFile = name => digest(fs.readFileSync(path.join(out, name)));
  write('SHA256SUMS.txt', files.map(name => hashFile(name) + '  ' + name).join('\n'));
  for (const line of fs.readFileSync(path.join(out, 'SHA256SUMS.txt'), 'utf8').trimEnd().split('\n')) { const match = /^([0-9a-f]{64})  (.+)$/.exec(line); assert(match); assert.equal(hashFile(match[2]), match[1], match[2]); }
  assert.equal(git('status', '--porcelain=v1'), '');
  console.log(JSON.stringify({ head, tree, remoteRef, remoteHead: head, delivery: out, listedFiles: files.length, listedBytes: total, manifestBytes: fs.statSync(path.join(out, 'SHA256SUMS.txt')).size, checksumReadbackVerified: true, emailScan: 'clear', traceZipFiles: 0, sourceClean: true, guard: 'stopped, moved to the cloud; cloud campaign pending', packaging: 'complete' }));
} catch (error) {
  fs.appendFileSync(path.join(out, 'REPORT.md'), '\nPackaging failed: ' + (error.stack || error) + '\nNo successful checksum verification is claimed for this failed packaging run. The branch remains pushed; source was not modified.\n', 'utf8');
  console.error(error.stack || error); process.exitCode = 1;
}

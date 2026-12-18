# P7-E E2a — HOLD: final release preflight stopped on native stderr

## 1. Current HOLD and required disposition

The final Orchestrator release replaced the clean-status guard with the tested-byte guard and empty content/staged diffs, prohibited further refresh/checkout/reset/stash/clean/source edits, and instructed: **"Any failure: HOLD with the exact output."** The Builder's new preflight failed before the shared runner started. With PowerShell `ErrorActionPreference = 'Stop'`, the expression `$e2Diff = @(git diff --no-ext-diff 2>$null)` promoted Git's ordinary LF/CRLF warning to a terminating `NativeCommandError`. The outer command exited **1**. This was a Builder preflight scripting fault; no test, product or size budget failed.

**STOP / HOLD.** No retry or alternative command followed. All 14 source filesystem SHA-256 values matched before that expression and again during read-only evidence collection after the failure, including the frozen oracle. The fresh content-diff guard did not complete, and the fresh cached-diff guard was not reached. Earlier read-only checks found empty content/staged diffs; those observations are preserved and are not represented as a completed new guard.

Head **1018fdfba6c8beb37ebc1d03a5410bc9bf44fd1c**, tree **981cf1f33d2ae9ba404ed39847e19560427469d7**, branch **feat/p7e-e2a-ntr-week**, base **e762c9d0ca3025347f17b38caba02ae9addec0d8** remain unchanged. No refresh, checkout, reset, stash, clean, source/config edit, build, measurement, commit or push was run in this release. No PR or merge. The old `runner/HOLD.txt` remains byte-untouched because failure preceded its planned archival; it still describes the historical index-refresh failure. The current HOLD is documented here and in [FINAL-RELEASE-PREFLIGHT-HOLD.json](FINAL-RELEASE-PREFLIGHT-HOLD.json).

[Exact complete preflight error](FINAL-RELEASE-PREFLIGHT-ERROR.txt). No release is inferred from earlier queued instructions. Further execution requires Orchestrator release of this current tooling HOLD; no owner scope, timeout or product change is proposed.

## Exact error

```text
Preflight PowerShell exit code: 1
Failure location: $e2Diff = @(git diff --no-ext-diff 2>$null)
ErrorActionPreference: Stop
The shared runner was not started in this attempt.

git : warning: in the working copy of 'packages/core/src/interaction/types.ts', LF will be replaced by CRLF the next
time Git touches it
At line:2 char:865
+ ... 4 pinned files' }; $e2Diff = @(git diff --no-ext-diff 2>$null); if ($ ...
+                                    ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~
    + CategoryInfo          : NotSpecified: (warning: in the... Git touches it:String) [], RemoteException
    + FullyQualifiedErrorId : NativeCommandError
```

## Stat-only paths explicitly accepted by the final release

The Orchestrator diagnosed `i/lf w/lf` under system `core.autocrlf=true`; the other checkout files are generally `w/crlf`. The following 11 status rows are preserved. Their bytes match the tested snapshot. No normalization or index refresh was attempted in this release.

```text
 M packages/core/src/interaction/types.ts
 M packages/core/src/ntr/rules.ts
 M packages/persistence/src/__tests__/upgrade-v17.test.ts
 M packages/simulation/src/__tests__/fixtures/p7e-e2-main-baseline.json
 M packages/simulation/src/__tests__/fixtures/p7e-e2-path-diff.ts
 M packages/simulation/src/__tests__/npc-intents.test.ts
 M packages/simulation/src/__tests__/npc-interaction-simple.test.ts
 M packages/simulation/src/__tests__/npc-interaction-week.test.ts
 M packages/simulation/src/__tests__/npc-ntr-week.test.ts
 M packages/simulation/src/npc-interaction-week.ts
 M packages/simulation/src/npc-ntr-week.ts
```

## Validation and remaining work

Gates 1–7 **all exit 0**, unit **4501/4501 in 208 files**, architecture **154/154**, A1 fixed guard-bot set PASS, and full **CI=1 smoke 554/554** remain passed at this exact head. No gate or smoke rerun was attempted. Candidate warmed medians remain **30.17630 / 40.96250 ms**, measured at product-identical 8b05f7e7, against main **39.04710 / 42.90865 ms**; no new timing run is claimed.

Captured first-download size remains **205963 B head**, **203470 B base**, **+2493 B**, below **250000 B**. The final head rebuild, rebuilt-asset identity/measurement, normal push and remote-ref verification remain **UNRUN**. Ignored build outputs still belong to the measured base. All three feature commits and the approved 14-path scope are preserved. The frozen oracle remains **010bb061277f8e605b58be59c5a67b2f909a307bbe10a7a092e4956382070834**.

Builder **gpt-6.1-sol / xhigh**. Required delivery evidence only was updated after the failure. The assigned worktree is retained; storage reclaimed **0 B**. The recursive SHA256 manifest covers every file under this evidence root except itself. Historical reports below are preserved for their raw validation, timing, scope and size evidence; their earlier HOLD/remaining-work instructions are superseded by this current section.

---

# P7-E E2a GREEN delivery — HOLD after the single index refresh failed

## 1. Released refresh failed; no retry authorized

The Orchestrator released one index/stat-only command, **git update-index --refresh**, with no checkout/reset/stash/clean or file edit. The release requires **"Any failure: HOLD with the exact output."** That one command was run through the shared runner and exited **1**, listing the same 11 paths as "needs update". The runner wrote a new HOLD and stopped. No second refresh, alternate repair, source rewrite, rebuild, size remeasurement or push was attempted.

Head **1018fdfba6c8beb37ebc1d03a5410bc9bf44fd1c**, tree **981cf1f33d2ae9ba404ed39847e19560427469d7**, feature branch unchanged. A read-only post-failure check confirms **14/14 source filesystem hashes still match the tested snapshot**, including the frozen oracle. Git status still has 11 M rows. The previous content/staged diff checks were empty. The prior restoration HOLD was copied and hash-verified in runner/size-restore-postcheck-attempt-1/ before the explicitly released marker was removed.

All seven gates, 4501 unit tests/208 files, 154 architecture tests and 554/554 full CI=1 smoke remain passed at this exact head. Actual size captures remain **205963 B gzip head /203470 B base /+2493 B delta**, below 250000 B, with identical toolchain and algorithm. The ignored build outputs still belong to the base. Head rebuild and final rebuilt-asset identity, plus push, remain unrun. No test rerun was performed or requested by this release.

[Current refresh diagnostic and all 14 source hashes](INDEX-REFRESH-HOLD.json), [exact refresh log](runner/e2a-size-index-refresh.txt), [active HOLD](runner/HOLD.txt), [preserved previous HOLD](runner/size-restore-postcheck-attempt-1/HOLD.txt), [previous report](GREEN-REPORT-SIZE-RESTORE-HOLD.md). No further repair command is proposed under the exhausted release; the failed refresh requires Orchestrator assessment before another action.

## Exact single-attempt output

```text
HEAD: 1018fdfba6c8beb37ebc1d03a5410bc9bf44fd1c
Tree: 981cf1f33d2ae9ba404ed39847e19560427469d7
Base: e762c9d0ca3025347f17b38caba02ae9addec0d8
Branch: feat/p7e-e2a-ntr-week
Phase: e2a-size-index-refresh
UTC start: 2026-12-18T06:47:29.583Z

UTC start: 2026-12-18T06:47:29.585Z
Command: git update-index --refresh
STDOUT:
packages/core/src/interaction/types.ts: needs update
packages/core/src/ntr/rules.ts: needs update
packages/persistence/src/__tests__/upgrade-v17.test.ts: needs update
packages/simulation/src/__tests__/fixtures/p7e-e2-main-baseline.json: needs update
packages/simulation/src/__tests__/fixtures/p7e-e2-path-diff.ts: needs update
packages/simulation/src/__tests__/npc-intents.test.ts: needs update
packages/simulation/src/__tests__/npc-interaction-simple.test.ts: needs update
packages/simulation/src/__tests__/npc-interaction-week.test.ts: needs update
packages/simulation/src/__tests__/npc-ntr-week.test.ts: needs update
packages/simulation/src/npc-interaction-week.ts: needs update
packages/simulation/src/npc-ntr-week.ts: needs update

STDERR:

Exit code: 1
UTC end: 2026-12-18T06:47:29.649Z

HOLD: AssertionError [ERR_ASSERTION]: Command failed: git update-index --refresh

1 !== 0

    at run (C:\Users\Admin\.t3\local-drafts\_shared\haven-run.cjs:48:10)
    at Object.<anonymous> (C:\Users\Admin\.t3\local-drafts\_shared\haven-run.cjs:76:5)
    at Module._compile (node:internal/modules/cjs/loader:1872:14)
    at Object..js (node:internal/modules/cjs/loader:2003:10)
    at Module.load (node:internal/modules/cjs/loader:1594:32)
    at Module._load (node:internal/modules/cjs/loader:1396:12)
    at wrapModuleLoad (node:internal/modules/cjs/loader:255:19)
    at Module.executeUserEntryPoint [as runMain] (node:internal/modules/run_main:154:5)
    at node:internal/main/run_main_module:33:47
UTC: 2026-12-18T06:47:29.657Z
```

## Preserved validation, measurements and original restoration history

## Current state

Builder **gpt-6.1-sol / xhigh**. Branch feat/p7e-e2a-ntr-week. Head **1018fdfba6c8beb37ebc1d03a5410bc9bf44fd1c**, tree **981cf1f33d2ae9ba404ed39847e19560427469d7**, base **e762c9d0ca3025347f17b38caba02ae9addec0d8**. The tested branch has been restored from the temporary detached base. All **14 source files exactly match their tested filesystem SHA-256 values**, including the frozen oracle **010bb061277f8e605b58be59c5a67b2f909a307bbe10a7a092e4956382070834**.

Git status currently reports 11 modified LF paths. Git diff --stat, --raw, --name-status and the staged diff return no content changes. The original three CRLF source files already match their tested bytes. The released index refresh was attempted once and exited 1. No worktree-file repair or later retry followed. The active HOLD is now e2a-size-index-refresh. [Diagnostic with every byte hash and status path](SIZE-RESTORE-HOLD.json), [exact outer error](SIZE-RESTORE-OUTER-ERROR.txt), [active HOLD](runner/HOLD.txt).

**All seven gates and all 554 smoke tests passed at this head before the base comparison.** The two captured size values are below the cap. The head rebuild and final rebuilt-asset identity check did not run, and the branch has not been pushed. Ignored UI/core/simulation build outputs currently come from the measured base. No new commit or PR was created during measurement; no merge.

## Captured first-download sizes

| Revision actually built | Initial JS gzip B | Initial CSS gzip B | Total gzip B |
|---|---:|---:|---:|
|main e762c9d0|197605|5865|203470|
|tested head1018fdfb, captured after smoke|200098|5865|205963|

Captured delta **+2493 B**; cap **250000 B**; captured head headroom **44037 B**. The +300 B growth stop is withdrawn under Correction6. These are actual builds of both commits, with the build SHA embedded; an older equal-tree E1 artifact was not substituted for e762c9d0.

Both builds use Node v24.19.0, zlib1.3.2.1-motley-3246f1b, the same package-lock SHA-256 ab9403e419e3aa5193e7ed720e02d5499212ed270fba92a5b09aa3d412972046 and identical installed manifest hashes: Vite6.4.6, Svelte5.59.2, plugin5.1.1, TypeScript5.9.3. The unchanged existing algorithm reads initial module/modulepreload/stylesheet JS/CSS and sums gzipSync sizes. Algorithm SHA-256 **8412df7dc7683baf9972125b6be9987d40dd2b3924f440c939311dd295202de5**; [evidence-only identical script copy](MEASUREMENT-ALGORITHM.txt). All executions used the original existing script path.

[Captured size comparison](SIZE-COMPARISON-CAPTURED.json), [head measurement](first-download-head-before-base.json), [base measurement](first-download-base.json), [head raw/gzip assets](size-e2a-head-before-base-assets/), [base raw/gzip assets](size-e2a-base-e762-assets/). The final restored-head build/measurement remains **UNRUN** and asset identity **UNVERIFIED**. This report does not claim completed size restoration or delivery.

## Exact restoration failure and observations

The clean, committed tested head was selected to the pinned base through the shared runner, base core/simulation/UI and regression builds passed, and the base was measured. The feature branch then returned successfully. To restore its pre-test raw line endings from committed Git objects, the procedure ran git -c core.autocrlf=false checkout-index --force on11 known LF paths. That command and its runner phase exited0. The next guard inspected git status --porcelain=v1 and threw:

```text
Outer PowerShell command stopped after run:e2a-size-restore-lf completed with exit 0.

Unexpected change after LF materialization
At line:2 char:1722
+ ... ount -ne 0){throw 'Unexpected change after LF materialization'}; node ...
+                 ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~
    + CategoryInfo          : OperationStopped: (Unexpected chan...materialization:String) [], RuntimeException
    + FullyQualifiedErrorId : Unexpected change after LF materialization

Outer command exit code:1
```

No CRLF materialization, head rebuild, final head measurement or push followed. A subsequently released index refresh was attempted once and failed, as recorded above. Read-only diagnostics confirmed14/14 byte identities,11 status M rows, no staged/content diff, core.autocrlf=true from the system config and core.filemode=false from the repository. The underlying index/status condition remains unresolved after the failed refresh.

The logical content and tested bytes are preserved. The released refresh failed; further index/source actions require a new instruction. No stash/reset/clean, uncommitted-file parking, new worktree or new execution wrapper was used. Source materialization used committed index objects; evidence snapshots were only read for comparison.

Relevant logs: [head capture](runner/e2a-size-head-before-base.txt), [select base](runner/e2a-size-select-base.txt), [base build](runner/e2a-size-base-build.txt), [base regression](runner/e2a-size-base-regression.txt), [base measurement](runner/e2a-size-base-measure.txt), [return tested branch](runner/e2a-size-return-head.txt), [LF command exit 0](runner/e2a-size-restore-lf.txt).

## Exact-head validation completed

| Gate | Command | Exit | UTC start–end |
|---:|---|---:|---|
| 1 | git diff --check origin/main...HEAD | 0 | 05:32:56.530–05:32:56.604 |
| 2 | npm run lint | 0 | 05:32:56.604–05:33:08.799 |
| 3 | npm run typecheck | 0 | 05:33:08.805–05:33:46.924 |
| 4 | npm run check:architecture | 0 | 05:33:46.925–05:33:54.960 |
| 5 | npm run test:architecture | 0 | 05:33:54.960–05:34:33.124 |
| 6 | npm test | 0 | 05:34:33.124–05:38:03.160 |
| 7 | npm run build | 0 | 05:38:03.160–05:38:37.864 |

All gates ran at 1018fdfb/tree981cf1f3. Unit **4501/4501 across 208 files**, architecture tests **154/154**, no failure/timeout/skip. Typecheck passed every workspace, with Svelte0 errors/0 warnings. Architecture scan had0 violations/cycles/errors. The A1 fixed guard-bot set passed; baseline/reload counts155/154/133/145 are unchanged, seed 1 determinism matched 155 steps. [Complete gates](runner/e2a-gates-r3.txt), [structured results](GATES-RESULTS-R3.json), [guard summary](GUARD-FIXED-SUMMARY-R3.json), [MAINT-01 timings](MAINT01-TIMINGS-R3.json).

**Full CI=1 smoke:554/554 passed**, one worker, zero failures/skips/retries. Command UTC05:42:26.632–06:32:42.202,3015.570s; phase ended06:32:42.422. Runner confirmed tested head and clean worktree afterward. No agent file edits occurred during the run. [Full smoke log](runner/e2a-smoke-r1.txt), [structured summary](SMOKE-RESULTS.json), [138 current smoke artifacts](smoke-pass-copy/), [copy proof](SMOKE-PASS-COPY-PROOF.json). Previous Playwright results were preserved before the run,138 files hash-verified: [proof](PRE-SMOKE-RESULTS-PROOF.json). No smoke failure/rerun occurred.

## Commits and scope

1. **8b05f7e7a2f6326abcee9cfcd0f28d5f2883be7c** — feat(simulation): ntr lanes, planning and outcomes.
2. **7f3f844a82b210e9cd01e0350bcfd3e74dda4315** — test(simulation): fix e2a test typing. Exactly the two released typing edits, standalone typecheck0 and targeted186/186: [proof](TYPING-FIX-PROOF.json), [JSON](green-e2a-typing-r1.json), [commit](runner/e2a-typing-fix.txt).
3. **1018fdfba6c8beb37ebc1d03a5410bc9bf44fd1c** — test(simulation): pin ntr report rows in intents test. Exactly the two line119 expectations, one path; isolated22/22: [proof](C13-PIN-PROOF.json), [JSON](intents-report-pin-r1.json), [commit](runner/e2a-c13-report-pin.txt).

Approved committed diff: **14 paths, 971 insertions, 9 deletions**. Current Git status flags11 of those paths, with no logical diff and exact tested source bytes. [Committed blobs](COMMITTED-SOURCE-C13.json), [tested filesystem pins](SOURCE-SNAPSHOT-C13.json), [current byte identities](SIZE-RESTORE-HOLD.json), [product identity](PRODUCT-IDENTITY-C13.json).

Owner Tân,2026-12-18, verbatim: **"Thêm file 14, sửa 2 kỳ vọng (Recommended)"**. Binding Correction13 is 95fa882; the immutable plan blob/hash is pinned in C13-PIN-PROOF.json. No fixture, other assertion, product code or timeout changed in that correction. The fixture, request/unasked ranking and freeze check remain exact. Earlier typecheck and report-pin HOLDs were explicitly released; original logs/HOLDs and reports remain preserved in the archive folders.

## Oracle, RED and performance

The oracle was captured once at main e762c9d0 before product edits,28 complete dispatcher results across zero NPCs, Mansion, Hall bond39 and mixed rosters. All four complete byte comparisons passed targeted and full-unit runs, with no projection and old body/history included. Its current SHA-256 remains010bb061277f8e605b58be59c5a67b2f909a307bbe10a7a092e4956382070834. [Capture proof](BASELINE-PROOF.json), [evidence copy](p7e-e2-main-baseline.json). No fixture/golden regeneration.

RED matched 81 intended failures/105 controls, with no setup failure, unexpected pass or timeout. Targeted GREEN passed 186/186 before and after the typing repair; the latest full4501-test pass includes those cases. [RED classification](RED-R2-CLASSIFICATION.json), [initial GREEN](green-e2a-r1.json), [typing GREEN](green-e2a-typing-r1.json).

| Checkpoint | Revision measured | Cold ms | Warmed median ms | p95 ms | Max ms |
|---|---|---:|---:|---:|---:|
|S1, week 101|main e762c9d0|71.93140|39.04710|80.18230|182.47730|
|S1, week 101|candidate 8b05f7e7|62.10730|30.17630|49.61200|57.61830|
|S12, week 113|main e762c9d0|53.62790|42.90865|65.20630|94.18020|
|S12, week 113|candidate 8b05f7e7|65.96160|40.96250|45.51010|57.54990|

Both candidate warmed medians pass<50 ms. Observed median deltas−8.87080/−1.94615 ms are independent quiet runs, not an optimization claim. Both checkpoints have 100 route-eligible NPCs,32 warmups,200 measured samples and one cold sample; cloning/hashing/validation/artifact writes are outside the timer. Measurement was at 8b05f7e7; product code is byte-identical at 1018fdfb, with only three approved test files differing, and no timing rerun is claimed. [Raw main](main-timing-r2.json), [raw candidate](candidate-timing-r1.json), [all deltas](TIMING-COMPARISON.json), [identity](PRODUCT-IDENTITY-C13.json).

Fresh quiet at 1018fdfb passed first round, samples[2,5,4,0,0], mean 2.2%, max 5%, no listeners, same limits and 12-round configuration: [log](runner/e2a-post-c13-quiet.txt). Owner's earlier approvals remain verbatim: **"Duyệt cả 5 theo A (Recommended)"**, **"Tắt game, chạy lần 3 (Recommended)"**. Spec v0.9 and DETERMINISM.md remain the E2a contract; E2b-only Correction12 does not change E2a.

## Remaining delivery

Head source restored and 14 exact byte checks: **PASS**. Git cleanliness: **HOLD** (11 M status rows; content/staged diff empty). Head dependency/UI and CI=1 regression rebuild after base: **UNRUN**. Final rebuilt head asset identity/measurement: **UNVERIFIED/UNRUN**. Push: **UNRUN**. No PR or merge. The single released index refresh followed the outer guard failure and also failed. No later phase, repair or retry followed the new HOLD.

The assigned worktree is retained at the tested branch/commit; ignored build output is currently the measured base. No storage was deleted or reclaimed. README, STATUS, audit and recursive SHA256SUMS are refreshed at this HOLD. Every file in this folder is covered except the manifest itself.

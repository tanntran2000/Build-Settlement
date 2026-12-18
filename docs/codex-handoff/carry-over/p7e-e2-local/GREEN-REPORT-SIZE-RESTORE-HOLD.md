# P7-E E2a GREEN delivery — HOLD in size-restoration tooling

## 1. Process release needed to finish restoration metadata, head rebuild and push

- **A — Recommended:** release one index/stat-only reconciliation (proposed command: git update-index --refresh) without changing any worktree file bytes; verify all 14 source hashes and Git cleanliness, then finish the head build, CI=1 regression build and existing size measurement. Require rebuilt head assets to match the captured smoke-head assets, toolchain to match base, head gzip<250000 B, and the same head/tree/source bytes before the already-authorized push. Do not rerun the LF/CRLF source materialization or the tests unless a later explicit instruction requires it.
- **B:** retain this HOLD with the measurements and successful test evidence preserved.

No proposed reconciliation, source repair or retry has been attempted. This is a process HOLD within the approved 14 paths; no scope or game-code change is proposed. The latest C13 release says **"Any failure: HOLD with the exact output. No other edit or retry."** My added post-restoration Git-status guard stopped the measurement pipeline. I have preserved the exact error and the observed status/content mismatch for review.

## Current state

Builder **gpt-6.1-sol / xhigh**. Branch feat/p7e-e2a-ntr-week. Head **1018fdfba6c8beb37ebc1d03a5410bc9bf44fd1c**, tree **981cf1f33d2ae9ba404ed39847e19560427469d7**, base **e762c9d0ca3025347f17b38caba02ae9addec0d8**. The tested branch has been restored from the temporary detached base. All **14 source files exactly match their tested filesystem SHA-256 values**, including the frozen oracle **010bb061277f8e605b58be59c5a67b2f909a307bbe10a7a092e4956382070834**.

Git status currently reports 11 modified LF paths. Git diff --stat, --raw, --name-status and the staged diff return no content changes. The original three CRLF source files already match their tested bytes. No source/index repair followed the guard failure. The active HOLD is e2a-size-restore-lf-postcheck. [Diagnostic with every byte hash and status path](SIZE-RESTORE-HOLD.json), [exact outer error](SIZE-RESTORE-OUTER-ERROR.txt), [active HOLD](runner/HOLD.txt).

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

No CRLF materialization, index refresh, head rebuild, final head measurement or push followed. Read-only diagnostics confirmed14/14 byte identities,11 status M rows, no staged/content diff, core.autocrlf=true from the system config and core.filemode=false from the repository. The precise index/stat cause has not been confirmed by a repair attempt.

The logical content and tested bytes are preserved; the Git-status condition and ignored build outputs still need the bounded process release above. No stash/reset/clean, uncommitted-file parking, new worktree or new execution wrapper was used. Source materialization used committed index objects; evidence snapshots were only read for comparison.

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

Head source restored and 14 exact byte checks: **PASS**. Git cleanliness: **HOLD** (11 M status rows; content/staged diff empty). Head dependency/UI and CI=1 regression rebuild after base: **UNRUN**. Final rebuilt head asset identity/measurement: **UNVERIFIED/UNRUN**. Push: **UNRUN**. No PR or merge. No further run, repair or retry followed the outer guard failure.

The assigned worktree is retained at the tested branch/commit; ignored build output is currently the measured base. No storage was deleted or reclaimed. README, STATUS, audit and recursive SHA256SUMS are refreshed at this HOLD. Every file in this folder is covered except the manifest itself.

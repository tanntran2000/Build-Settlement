# P7-E E2a C14 — gates passed; full smoke next

Builder: **gpt-6.1-sol, xhigh**. Tested head: **c193d314f9c03c854d1d1f10d9296b952f863578**. Tree: **274795d22491d62886f135b426f5f7fa67074b8e**. Base: **e762c9d0ca3025347f17b38caba02ae9addec0d8**. Branch: **feat/p7e-e2a-ntr-week**. Scope: 18 approved paths.

Owner Tân, verbatim: **"Sửa cả 5, Astra lần 2 (Recommended)"** and **"Chạy riêng 5 lần (Recommended)"**. The guard-bot timeout HOLD was released for five isolated runs at this unchanged head, then fresh quiet, gates, full CI=1 smoke, size and push if all five passed. No source, test, timeout or threshold changed during this release.

## Five isolated guard-bot runs — PASS

Exact selected case: `seed 1 normal completes without a guard failure and reloads in Planning`. Unchanged timeout: 20,000 ms. Each isolated command executed one complete case, containing baseline and seeded reload; six unrelated cases were intentionally filtered. Both simulator records completed 155 steps and 12 weeks without guard failure. The raw summary's `baselineRuns: 4` describes its configured fixed matrix, not the actual two simulator records executed by each isolated case.

| Run | Case ms | Internal ms | Baseline ms | Reload ms | Command ms | Exit |
|---:|---:|---:|---:|---:|---:|---:|
| 1 | 6423.4592 | 6420.3924 | 3818.4741 | 2598.9159 | 15378 | 0 |
| 2 | 3376.4711 | 3374.9924 | 1771.4116 | 1601.9571 | 7364 | 0 |
| 3 | 4442.8919 | 4440.9838 | 2109.3687 | 2329.2854 | 9772 | 0 |
| 4 | 3951.4470 | 3949.2643 | 2123.1326 | 1824.1916 | 9171 | 0 |
| 5 | 3952.2037 | 3950.3421 | 2076.4738 | 1871.9922 | 8982 | 0 |

[C14-GUARD-ISOLATION-RESULTS.json](C14-GUARD-ISOLATION-RESULTS.json) records UTC start/end, command exits and all raw report paths. The first full gate attempt's 4,527 passes and one guard-bot timeout remain preserved in [GREEN-REPORT-C14-GATE6-HOLD.md](GREEN-REPORT-C14-GATE6-HOLD.md) and `runner/c14-gate6-attempt-1/`.

## Fresh quiet and full gates — PASS

Fresh quiet `e2a-c14-gates-quiet-r2` qualified on round 4/12: samples 3,7,0,1,1; mean 2.4%, maximum 7%; both ports free. Thresholds remained mean <=10%, maximum <=15%, with 300 seconds between rounds. [Quiet log](runner/e2a-c14-gates-quiet-r2.txt).

All seven commands in `gates:e2a-c14-gates-r2` exited 0 at the exact head/tree above: diff check, lint, typecheck, architecture scan, architecture tests, unit tests, build. Typecheck: zero errors/warnings. Architecture scan: zero violations, cycles or errors. Architecture tests: 154/154. Unit tests: **4,528/4,528, 209/209 files**, no failure, skip or timeout. All nine guard simulator records had `failure: null`; seed counts stayed 155/154/133/145. The previously timed-out fixed-1-normal case took **16,821.2578 ms**, below its unchanged 20,000 ms limit. Determinism-1 took 6,750.4398 ms, below 10,000 ms. Build exited 0; the existing large-chunk advisory was not a failure.

[Full gate log](runner/e2a-c14-gates-r2.txt), [command UTC/exits](C14-GATES-RESULTS-R2.json), [guard summary](C14-GUARD-FIXED-SUMMARY-R2.json), [51 ownership timings](C14-MAINT01-TIMINGS-R2.json).

## Already verified at the candidate

Targeted suite: 213/213, including all 27 C14 cases and four full no-route oracle comparisons. The targeted log was taken before the commit with product edits present; the 18 candidate byte pins match the committed C193 source. RED: 13 intended failures, 14 passing controls, no setup failure. The legacy stream pin was also demonstrated by a reverted test-local mutation.

Frozen oracle SHA-256 remains `010bb061277f8e605b58be59c5a67b2f909a307bbe10a7a092e4956382070834`. All 18 source filesystem pins and both empty Git diffs were rechecked after the gates. Committed blob hashes are separately recorded in [COMMITTED-SOURCE-C14.json](COMMITTED-SOURCE-C14.json).

| Checkpoint | Main cold ms | Main median ms | Candidate cold ms | Candidate median ms | Candidate p95 ms | Candidate max ms | Median delta ms |
|---|---:|---:|---:|---:|---:|---:|---:|
| S1 | 71.9314 | 39.0471 | 59.6552 | 32.4031 | 42.2338 | 57.4597 | -6.6440 |
| S12 | 53.6279 | 42.90865 | 43.1846 | 43.8926 | 99.3908 | 180.4199 | +0.98395 |

Both candidate warmed medians are below 50 ms for 100 NPCs on the route. Main and candidate were separate quiet runs using the same harness/checkpoints; no optimisation claim is made. Higher S12 tail values remain reported. [Full timing evidence](C14-TIMING-COMPARISON.json).

## Full smoke, size and push — pending

Before the C14 Playwright rerun, all **138** existing files in `test-results/`, including hidden files, were copied to `pre-smoke-results-c14/test-results/` and hash-verified. [Copy proof](C14-PRE-SMOKE-COPY-PROOF.json).

Next phase: `smoke:e2a-c14-smoke-r1`, full CI=1 smoke. No file edits while this phase is active. If it fails, first copy the new `test-results/` into `delivery/smoke-failure-copy/`, then HOLD without rerun. If it passes, measure initial JS/CSS gzip using the original measurement script and identical toolchain, against captured base **203,470 B**, with a strict head cap below **250,000 B**, then push normally and confirm the remote SHA. Old-head size is not substituted for this head.

Cumulative diff: 18 files, 1,205 insertions, 12 deletions. C14 commit: seven files, 242 insertions, 11 deletions. PR #142 is open; no PR edits or merge are authorised. Exact-head evidence remains local for the Orchestrator to publish on the docs branch before G5. The assigned worktree is retained; reclaimed storage: 0 B.

Tooling note: a read-only evidence inventory first looked for `STATUS.json` under `delivery/` and returned path-not-found; the corrected read used the draft root and passed. It changed no tracked or product file and did not trigger a test rerun. The earlier product-edit quoting fault and its released repair remain in the historical report.

The checksum manifest will be refreshed after this active sequence settles. Historical logs and reports are preserved.

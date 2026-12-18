# P7-E E2a C14 — HOLD: full smoke timeout

## 1. Decision needed before any further test run

**A — Recommended:** Orchestrator reviews the preserved timeout trace and the long wall-time gap, verifies that the machine can remain awake and idle, then explicitly releases one further full smoke attempt at unchanged `c193d314`. No source, test, timeout or threshold change. If smoke passes, finish the authorised exact-head size check and normal push. This report grants no retry.

**B:** Keep HOLD and investigate the timeout/performance separately before deciding another run. Any code, timeout or scope change requires its own approval.

The last owner release authorised five isolated guard-bot runs followed by fresh quiet, gates, full smoke, size and push only if the checks passed. All five isolated cases and all seven gates passed. Full smoke then produced a real timeout. **No smoke rerun, size measurement or push was performed after this failure.** The runner's `HOLD.txt` remains in place.

## Tested source and authority

Builder: **gpt-6.1-sol, xhigh**. Date: 2026-12-18 UTC.

- Head: **c193d314f9c03c854d1d1f10d9296b952f863578**.
- Tree: **274795d22491d62886f135b426f5f7fa67074b8e**.
- Base: **e762c9d0ca3025347f17b38caba02ae9addec0d8**.
- Branch: `feat/p7e-e2a-ntr-week`.
- PR: [#142](https://github.com/tanntran2000/Build-Settlement/pull/142). No PR edit or merge in this release.
- Scope: **18 approved paths**, cumulative **1,205 insertions / 12 deletions**. All 18 filesystem byte pins still match, both Git diffs are empty, and `git status --porcelain=v1` is empty.

Owner Tân, verbatim: **"Sửa cả 5, Astra lần 2 (Recommended)"**, and for the latest release, **"Chạy riêng 5 lần (Recommended)"**. Earlier decisions remain binding: **"Duyệt cả 5 theo A (Recommended)"** and **"Thêm file 14, sửa 2 kỳ vọng (Recommended)"**. C14's scope note and the fixture-only skip-mock release are preserved with their original text. There was no source, test, timeout or threshold edit during this guard-bot isolation release. No new commit was made during it.

Commits in the E2a candidate:

| Commit | Subject |
|---|---|
| 8b05f7e7a2f6326abcee9cfcd0f28d5f2883be7c | feat(simulation): ntr lanes, planning and outcomes |
| 7f3f844a82b210e9cd01e0350bcfd3e74dda4315 | test(simulation): fix e2a test typing |
| 1018fdfba6c8beb37ebc1d03a5410bc9bf44fd1c | test(simulation): pin ntr report rows in intents test |
| c193d314f9c03c854d1d1f10d9296b952f863578 | fix(core): address P7-E E2a Astra round 1 findings |

The C14 commit changes seven files, 242 insertions and 11 deletions. [Source filesystem pins](SOURCE-SNAPSHOT-C14.json), [committed blob hashes and raw blobs](COMMITTED-SOURCE-C14.json), [post-smoke guards and complete diff stat](C14-POST-SMOKE-SOURCE-GUARD.json). Committed blob hashes are distinct from CRLF working-file hashes; both kinds are retained.

## Smoke failure and stop

Phase: `smoke:e2a-c14-smoke-r1`; full `CI=1 npm run test:smoke`; exact head/tree above. Command UTC: **2026-12-18T09:26:11.809Z → 2026-12-18T10:46:45.157Z**. Command exit **1**, phase exit **1**. The pre-smoke regression build passed. Configured suite: **554 tests, one worker**.

The buffered runner output records **14 completed passes and one failed case**, after which this process tree was stopped on the observed timeout. **539 tests were not completed**; this is not a complete smoke result or a smoke PASS. No test was retried. The 375 px version passed in 29.6 seconds in this run.

Failure: **Goods stock accessibility at 1280px**, declared at `tests/e2e/character-life-navigation-accessibility.spec.ts:8:3`, invoked at `:16:5`. The trace contains:

```text
Test timeout of 120000ms exceeded.
Error: locator.evaluate: Test timeout of 120000ms exceeded.
waiting for getByTestId('life-shell')
  .locator(':is(button:not(:disabled),input:not(:disabled),select:not(:disabled),summary,a[href],[tabindex="0"]):visible')
  .nth(35)
locator resolved to visible button aria-label="Select plain-2"
```

Stack: `character-life-navigation.helpers.ts:58:22` (`tabTo`) → `character-life-navigation-accessibility.spec.ts:120:5` (`auditTabOrder`) → `:13:134` (`capture`) → `:16:5`.

The existing test timeout remains **120,000 ms**. The trace's monotonic span is **4,489,192.044 ms**, beginning **09:30:18.168Z**; the runner renders the failed duration as **1.2 h**. During the same period, a requested 45,000 ms monitoring sleep returned after **4,499.4978 seconds**. These are observations of a large time gap; **the root cause has not been established**. No claim is made that either product code or the environment caused the timeout, and no timeout increase is proposed.

At observation, a raw trace confirmed the timeout while Playwright was continuing to another test. I first copied the entire then-current `test-results/` to `smoke-failure-copy/c14-smoke-r1-observed-timeout/test-results/`. I verified that Playwright PID 25592 belonged to runner PID 19948 for this exact smoke phase, then stopped **only that smoke process tree** using `taskkill /PID 25592 /T /F`, as required by the stop-on-failure instruction. The runner captured exit 1 and wrote `runner/HOLD.txt`. The preinstalled failure branch then copied the final stopped `test-results/` to `smoke-failure-copy/c14-smoke-r1/test-results/`. All **431** final copied files match source SHA-256 values. Neither this stop nor either copy is a test rerun.

Before smoke, all **138** prior result files, including hidden files, were separately preserved and hash-verified. No file was edited while the smoke was active; failure copies were created to preserve its outputs. Source hashes, oracle and Git diffs were rechecked after it stopped.

Evidence: [full runner output](runner/e2a-c14-smoke-r1.txt), [exact extracted errors](C14-SMOKE-FAILURE.txt), [structured diagnostic and raw trace path](C14-SMOKE-FAILURE-DIAGNOSTIC.json), [431-file final copy proof](C14-SMOKE-FAILURE-COPY-PROOF.json), [138-file pre-smoke copy proof](C14-PRE-SMOKE-COPY-PROOF.json).

## Five isolated guard-bot runs — all passed

Exact selected case: `seed 1 normal completes without a guard failure and reloads in Planning`, in `packages/simulation/src/__tests__/guard-bot.test.ts`. Unchanged timeout: **20,000 ms**. Each command selected exactly one complete case, with six unrelated tests intentionally filtered. Both actual simulator records per run completed **155 steps / 12 weeks**, with `failure: null`. Raw `baselineRuns: 4` describes the configured fixed matrix, not four executed cases in each isolation.

| Run | Case ms | Internal ms | Baseline ms | Reload ms | Command ms | Exit |
|---:|---:|---:|---:|---:|---:|---:|
| 1 | 6423.4592 | 6420.3924 | 3818.4741 | 2598.9159 | 15378 | 0 |
| 2 | 3376.4711 | 3374.9924 | 1771.4116 | 1601.9571 | 7364 | 0 |
| 3 | 4442.8919 | 4440.9838 | 2109.3687 | 2329.2854 | 9772 | 0 |
| 4 | 3951.4470 | 3949.2643 | 2123.1326 | 1824.1916 | 9171 | 0 |
| 5 | 3952.2037 | 3950.3421 | 2076.4738 | 1871.9922 | 8982 | 0 |

Each run has a unique shared-runner label and output file, with UTC start/end and exit 0 in [C14-GUARD-ISOLATION-RESULTS.json](C14-GUARD-ISOLATION-RESULTS.json). The first gate attempt's 4,527 passes and single guard timeout are preserved in [GREEN-REPORT-C14-GATE6-HOLD.md](GREEN-REPORT-C14-GATE6-HOLD.md) and `runner/c14-gate6-attempt-1/`. Its failure was not overwritten or reported as a pass.

## Fresh quiet and gates 1–7 — all passed

Fresh quiet `e2a-c14-gates-quiet-r2` qualified on round **4/12**, samples **3,7,0,1,1**, mean **2.4%**, maximum **7%**, both ports free. Required limits stayed mean <=10%, maximum <=15%, with 300 seconds between rounds. [Quiet log](runner/e2a-c14-gates-quiet-r2.txt).

All gate commands below ran at exact C193 head/tree and exited 0.

| Gate | Command | Exit | UTC start | UTC end | Seconds |
|---:|---|---:|---|---|---:|
| 1 | `git diff --check origin/main...HEAD` | 0 | 2026-12-18T09:17:40.355Z | 2026-12-18T09:17:40.433Z | 0.078 |
| 2 | `npm run lint` | 0 | 2026-12-18T09:17:40.434Z | 2026-12-18T09:17:55.904Z | 15.47 |
| 3 | `npm run typecheck` | 0 | 2026-12-18T09:17:55.911Z | 2026-12-18T09:18:46.649Z | 50.738 |
| 4 | `npm run check:architecture` | 0 | 2026-12-18T09:18:46.650Z | 2026-12-18T09:18:57.863Z | 11.213 |
| 5 | `npm run test:architecture` | 0 | 2026-12-18T09:18:57.864Z | 2026-12-18T09:19:41.575Z | 43.711 |
| 6 | `npm test` | 0 | 2026-12-18T09:19:41.576Z | 2026-12-18T09:23:38.830Z | 237.254 |
| 7 | `npm run build` | 0 | 2026-12-18T09:23:38.831Z | 2026-12-18T09:24:15.208Z | 36.377 |

Typecheck: zero errors and warnings. Architecture scan: zero violations, cycles or errors. Architecture tests: **154/154**. Unit suite: **4,528/4,528**, **209/209 files**, no failure, skip or timeout, Vitest duration **235.60 s**. All nine fixed guard records had `failure: null`; per-seed step counts stayed **155/154/133/145**. `fixed-1-normal` took **16,821.2578 ms** under 20,000 ms, including baseline **9,467.8114 ms** and reload **7,344.5311 ms**. `determinism-1` took **6,750.4398 ms** under 10,000 ms. All **51** R-038 ownership controls passed. Build exited 0; the existing large-chunk advisory was recorded, with no settings changed.

[Complete gate log](runner/e2a-c14-gates-r2.txt), [UTC/exits and totals](C14-GATES-RESULTS-R2.json), [fixed guard timings and counts](C14-GUARD-FIXED-SUMMARY-R2.json), [51 ownership timings](C14-MAINT01-TIMINGS-R2.json).

## C14 regressions, implementation and no-route proof

C14 adds request gate rechecks on the owned NPC, settles every NPC before planning any NPC, enforces event-specific kind/part pairs with narrow recovery on the decoded save copy, restores the absent-post skip stream, and pins the pre-NTR legacy streams. The approved test-double repair adds `skip` only to its key type and prefix list; the existing fallback and every RED assertion remain unchanged. NPC writes preserve R-038 ownership; source save bytes are not written during recovery (LAW-06).

RED at 1018fdf: **13 intended failures / 14 passing controls**, no setup failure. The legacy stream pin was shown to fail under a reverted test-local mutation. GREEN targeted suite: **213/213**, including all 27 C14 cases and four full no-route oracle comparisons. The targeted log was taken before the commit with candidate edits present; all 18 candidate filesystem pins match the subsequent C193 commit. The exact-head full unit gate above independently passed all tests.

Frozen once-only main oracle: `p7e-e2-main-baseline.json`, **1,642,610 bytes**, SHA-256 **010bb061277f8e605b58be59c5a67b2f909a307bbe10a7a092e4956382070834**. It was captured from e762 before product edits, contains 28 complete checkpoint results across four scenarios, and was never rewritten. All four no-route comparisons pass byte for byte against it. No golden or value pin was regenerated by C14.

[RED classification](C14-RED-CLASSIFICATION.json), [RED report](C14-RED-REPORT.md), [targeted GREEN log](runner/e2a-c14-green-r2.txt), [main legacy samples](c14-legacy-main-samples.json), [candidate byte snapshot](SOURCE-SNAPSHOT-C14-FIXTURE-R2.json).

## Performance — accepted candidate timing remains unchanged

Quiet timing phase qualified with mean **5.8%**, max **11%**. Existing harness, same Planning checkpoints, 100 NPCs on the route, one cold run, 32 warmups and 200 measured samples per checkpoint. Clone, validation, hashing and file IO were outside the timed full END_WEEK dispatch.

| Checkpoint | Source | Cold ms | Warm median ms | p95 ms | Max ms | Median delta vs main ms |
|---|---|---:|---:|---:|---:|---:|
| S1 | Main e762 | 71.9314 | 39.0471 | 80.1823 | 182.4773 | — |
| S1 | Candidate C193 | 59.6552 | 32.4031 | 42.2338 | 57.4597 | -6.6440 |
| S12 | Main e762 | 53.6279 | 42.90865 | 65.2063 | 94.1802 | — |
| S12 | Candidate C193 | 43.1846 | 43.8926 | 99.3908 | 180.4199 | +0.98395 |

Both candidate warmed medians are **below 50 ms**. Main and candidate were separate quiet runs; no optimisation claim is made. Higher candidate S12 tail values remain visible. Oracle SHA was identical before and after timing. [Comparison and method](C14-TIMING-COMPARISON.json), [raw candidate measurements](c14-candidate-timing-r1.json), [timing log](runner/e2a-c14-candidate-timing-r1.txt).

## Size, push and review — not reached

The exact-head first-download measurement and push remain **UNRUN because smoke failed**. The captured actual base e762 is **203,470 B gzip** using the original JS/CSS initial-download algorithm and identical installed toolchain, as documented in [C14-SIZE-BASE-IDENTITY.json](C14-SIZE-BASE-IDENTITY.json). No old-head head-size value or approximate Vite table was substituted for a new exact-head measurement. The binding cap remains **strictly below 250,000 B**; the old +300 B growth stop remains withdrawn.

No push, force push, PR edit or merge was performed in this release. No Git stash, reset, checkout, refresh or clean was used. The source stays at C193. The runner HOLD marker is retained. Astra round 2 and G5 readiness are not claimed. Exact-head evidence is local for the Orchestrator to publish on the docs branch under AGENTS.md §6 before G5; no evidence commit was added outside the source allowlist.

## Complete diff stat

```text
 packages/core/src/index.ts                         |   1 +
 packages/core/src/interaction/types.ts             |   1 +
 packages/core/src/ntr/invariants.ts                |   8 +-
 packages/core/src/ntr/rules.ts                     |  65 +++++
 .../persistence/src/__tests__/upgrade-v17.test.ts  |   2 +-
 packages/persistence/src/character-life-save.ts    |  18 +-
 .../__tests__/fixtures/p7e-e2-main-baseline.json   | 272 ++++++++++++++++++++
 .../src/__tests__/fixtures/p7e-e2-path-diff.ts     | 204 +++++++++++++++
 .../src/__tests__/mansion-command.test.ts          |  20 +-
 .../simulation/src/__tests__/npc-intents.test.ts   |   2 +-
 .../src/__tests__/npc-interaction-simple.test.ts   |  19 +-
 .../src/__tests__/npc-interaction-week.test.ts     |   2 +-
 .../simulation/src/__tests__/npc-ntr-c14.test.ts   | 194 +++++++++++++++
 .../simulation/src/__tests__/npc-ntr-week.test.ts  | 276 +++++++++++++++++++++
 packages/simulation/src/household-week.ts          |   3 +-
 packages/simulation/src/mansion-command.ts         |   2 +
 packages/simulation/src/npc-interaction-week.ts    |   7 +-
 packages/simulation/src/npc-ntr-week.ts            | 121 +++++++++
 18 files changed, 1205 insertions(+), 12 deletions(-)
```

## Tooling history and retained environment

A read-only inventory initially looked for `STATUS.json` under `delivery/` and returned path-not-found. The corrected read used the draft root and passed; it changed no tracked/product file and caused no test rerun. Earlier released quoting, fixture and environment failures remain preserved in the historical reports, including the first C14 targeted result 212/213 and the successful approved two-line test-double repair. The 45-second monitoring wait's unexpected 4,499.4978-second elapsed time is recorded in the smoke diagnostic rather than treated as a passing test measurement.

All current text evidence is UTF-8. README, current status, report and SHA256SUMS are refreshed together after this HOLD; historical raw logs and artifacts remain intact. The assigned worktree is retained because it contains the unpushed tested candidate and evidence. **Storage reclaimed: 0 B.**

# P7-E E2a C14 — GREEN, pushed

**Local verification completed and the tested head was pushed normally.** The remote branch `feat/p7e-e2a-ntr-week` equals **c193d314f9c03c854d1d1f10d9296b952f863578**. PR [#142](https://github.com/tanntran2000/Build-Settlement/pull/142) is linked to this T3 thread. No PR edit or merge was performed. Cloud CI and Astra round 2 are not claimed as passed by this Builder report.

The latest Orchestrator release proved that Windows entered sleep with reason **Button or Lid**, causing the first smoke attempt's ~74.8-minute gap. One fresh quiet phase and one full CI=1 smoke at the unchanged head were released. Quiet qualified; the full rerun passed **554/554**, with no failure, skip or retry. The interrupted 1280 px case passed in **26.4 seconds** under its unchanged 120,000 ms timeout. The previously passing gates 1–7 were **not rerun**.

Exact-head first-download size is **206,399 B gzip**, against actual base e762 **203,470 B**: **+2,929 B**, below the exclusive **250,000 B** cap. The original measurement algorithm, installed manifests, Node, zlib and lockfile match the base capture. The normal push and remote SHA check both exited 0. All 18 source byte pins and the frozen oracle still match; both Git diffs and the worktree status are empty. No source, test, timeout or threshold change occurred in this release.

No further Builder decision is pending. The failed attempt, later sleep diagnosis, fresh quiet, successful rerun, size and push are preserved below and in their raw logs. Historical HOLD reports remain historical; no active runner HOLD marker remains.
## Tested source and authority

Builder: **gpt-6.1-sol, xhigh**. Date: 2026-12-18 UTC.

- Head: **c193d314f9c03c854d1d1f10d9296b952f863578**.
- Tree: **274795d22491d62886f135b426f5f7fa67074b8e**.
- Base: **e762c9d0ca3025347f17b38caba02ae9addec0d8**.
- Branch: `feat/p7e-e2a-ntr-week`.
- PR: [#142](https://github.com/tanntran2000/Build-Settlement/pull/142). No PR edit or merge in this release.
- Scope: **18 approved paths**, cumulative **1,205 insertions / 12 deletions**. All 18 filesystem byte pins still match, both Git diffs are empty, and `git status --porcelain=v1` is empty.

Owner Tân, verbatim: **"Sửa cả 5, Astra lần 2 (Recommended)"**, and for the guard-bot isolation release, **"Chạy riêng 5 lần (Recommended)"**. Earlier decisions remain binding: **"Duyệt cả 5 theo A (Recommended)"** and **"Thêm file 14, sửa 2 kỳ vọng (Recommended)"**. C14's scope note and the fixture-only skip-mock release are preserved with their original text. There was no source, test, timeout or threshold edit during the guard-bot isolation release or this latest smoke release. No new commit was made during either release.

Commits in the E2a candidate:

| Commit | Subject |
|---|---|
| 8b05f7e7a2f6326abcee9cfcd0f28d5f2883be7c | feat(simulation): ntr lanes, planning and outcomes |
| 7f3f844a82b210e9cd01e0350bcfd3e74dda4315 | test(simulation): fix e2a test typing |
| 1018fdfba6c8beb37ebc1d03a5410bc9bf44fd1c | test(simulation): pin ntr report rows in intents test |
| c193d314f9c03c854d1d1f10d9296b952f863578 | fix(core): address P7-E E2a Astra round 1 findings |

Binding: Corrections 1–14, including the C14 scope note; spec v0.9 and DETERMINISM.md. The active runner configuration contains the exact 18 approved paths. Budget authority is the prior owner decision, verbatim: **"Nâng giới hạn"**, **"250 KB"**, then **"chạy tiếp"**; no new budget decision was made here.

The C14 commit changes seven files, 242 insertions and 11 deletions. [Source filesystem pins](SOURCE-SNAPSHOT-C14.json), [committed blob hashes and raw blobs](COMMITTED-SOURCE-C14.json), [final source, scope, diff stat and remote proof](C14-FINAL-SOURCE-AND-PUSH.json). Committed blob hashes are distinct from CRLF working-file hashes; both kinds are retained.

## Both smoke attempts and the verified sleep diagnosis

Both attempts used exact head **c193d314f9c03c854d1d1f10d9296b952f863578**, tree **274795d22491d62886f135b426f5f7fa67074b8e**, unchanged tests/timeouts, full `CI=1 npm run test:smoke`, and the shared runner. Each smoke command includes its existing regression-build pretest; gates 1–7 were not rerun for the latest release.

| Attempt | Command UTC start | Command UTC end | Exit | Result |
|---|---|---|---:|---|
| `e2a-c14-smoke-r1` | 2026-12-18T09:26:11.809Z | 2026-12-18T10:46:45.157Z | 1 | 14 completed passes, one timeout, 539 incomplete; stopped after preserving artifacts |
| `e2a-c14-smoke-r2` | 2026-12-18T11:14:25.198Z | 2026-12-18T12:07:45.068Z | 0 | **554/554 passed**, one worker, zero failures/skips/retries; command **3,199.870 s** |

The first failure was **Goods stock accessibility at 1280px**, declared at `tests/e2e/character-life-navigation-accessibility.spec.ts:8:3`. The raw trace records `Test timeout of 120000ms exceeded`, at `character-life-navigation.helpers.ts:58:22` (`tabTo`) → accessibility spec `:120:5` (`auditTabOrder`) → `:13:134` (`capture`) → `:16:5`. It was waiting for visible focusable `.nth(35)`, resolved to the `Select plain-2` button. The trace span was **4,489,192.044 ms**, beginning **09:30:18.168Z**. A requested 45-second monitoring sleep also returned after **4,499.4978 seconds**.

The Orchestrator then inspected the Windows System log and proved the cause: **"The system is entering sleep. Sleep Reason: Button or Lid"**, logged at **2026-12-18 16:30:28 local**, with resume at **17:44:58–17:45:01 local**. This corresponds to the roughly 74.8-minute trace gap. The release classified it as an **environment fault, not a product or test fault**. Event times and the diagnosis were supplied by the Orchestrator; the Builder did not independently re-query the Windows log. [Release text](../release-c14-smoke-r2.md), [structured diagnosis and attribution](C14-SMOKE-SLEEP-DIAGNOSIS.json).

The historical first diagnostic accurately said the cause was unproven at the time. It is preserved unchanged and is superseded on that point by the later verified sleep diagnosis. No timeout, assertion or source edit was used to obtain the successful rerun.

After observing the first timeout, I copied the then-current `test-results/` first to `smoke-failure-copy/c14-smoke-r1-observed-timeout/test-results/`, verified this smoke's Playwright process ancestry, and stopped only its process tree. The runner captured exit 1 and wrote HOLD; the failure branch copied the final stopped results to `smoke-failure-copy/c14-smoke-r1/test-results/`. All **431** final copied files match their source SHA-256 values. The failed log and released marker were later archived, hash-verified, in `runner/c14-smoke-attempt-1/` before removing that explicitly released marker.

Before the second Playwright run, all **431** prior result files were copied again to `pre-smoke-results-c14-r2/test-results/` and hash-verified. Before the first attempt, all **138** older result files had likewise been copied and verified. The successful second run produced **138** files, all copied to `smoke-pass-copy-c14-r2/test-results/` and hash-verified. Hidden files are included. Its `.last-run.json` says `passed` with an empty failed-test list. No source or evidence file was edited while smoke was active; failure copies preserved outputs when the first timeout was observed.

The previously interrupted **1280 px** case passed in **26.4 s**; the **375 px** case passed in **32.3 s**. Both retain their existing timeouts. The successful smoke also reported the 100-NPC acquisition checkpoint: save **380,843 B**, IndexedDB row JSON **396,569 B**, 105 rows, 100 NPCs; its round trip passed. No earlier incomplete smoke was represented as a complete pass.

The fresh smoke quiet phase `e2a-c14-smoke-quiet-r2` ran **10:52:59.268Z → 11:13:46.468Z**, qualifying on **round 5/12** with samples **8,0,0,0,0**, mean **1.6%**, maximum **8%**, both ports free. Limits stayed mean <=10%, max <=15%, 300 seconds between rounds. [Quiet log](runner/e2a-c14-smoke-quiet-r2.txt).

Evidence: [successful full smoke log](runner/e2a-c14-smoke-r2.txt), [successful totals/UTC](C14-SMOKE-RESULTS-R2.json), [passing copy proof](C14-SMOKE-PASS-COPY-PROOF-R2.json), [pre-rerun copy proof](C14-PRE-SMOKE-R2-COPY-PROOF.json), [first log and released marker](runner/c14-smoke-attempt-1/), [original diagnostic](C14-SMOKE-FAILURE-DIAGNOSTIC.json), [first final copy proof](C14-SMOKE-FAILURE-COPY-PROOF.json), [post-rerun source guard](C14-POST-SMOKE-R2-SOURCE-GUARD.json).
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

These gates passed earlier at this exact C193 head/tree. The latest smoke release explicitly retained those results and did not rerun any gate.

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

## Exact-head size, normal push and review handoff

Size phase: `run:e2a-c14-size-head-r1`; original script `C:/Users/Admin/.t3/local-drafts/maint-01/delivery/measure-first-download.cjs`, SHA-256 **8412df7dc7683baf9972125b6be9987d40dd2b3924f440c939311dd295202de5**. It sums `gzipSync` bytes of initial module scripts, modulepreloads and stylesheet JS/CSS from the built HTML, matching the existing first-download test algorithm. The measured head files came from the exact-head regression build in the passing full smoke. The actual captured e762 base build was reused; no source checkout, parking, stash, reset, refresh or clean was needed.

| Revision | Initial JS gzip B | Initial CSS gzip B | Total gzip B | Delta vs e762 B |
|---|---:|---:|---:|---:|
| e762c9d0 base | 197,605 | 5,865 | **203,470** | — |
| c193d314 head | 200,534 | 5,865 | **206,399** | **+2,929** |

The head is **43,601 B below 250,000 B** and satisfies the strict `<250,000` cap. The old +300 B growth stop remains withdrawn. No old-head size or rounded Vite table was substituted. The installed toolchain is identical: Node **v24.19.0**, zlib **1.3.2.1-motley-3246f1b**, Vite **6.4.6**, Svelte **5.59.2**, vite-plugin-svelte **5.1.1**, TypeScript **5.9.3**; installed manifest hashes and package-lock SHA **ab9403e419e3aa5193e7ed720e02d5499212ed270fba92a5b09aa3d412972046** match the base capture exactly. Raw initial HTML, JS/CSS and gzip artifacts are retained in `size-e2a-c14-head-c193-assets/`.

Measurement command UTC **12:08:28.812Z → 12:08:28.945Z**, exit **0**. [Comparison](C14-SIZE-COMPARISON.json), [raw head measurement](c14-first-download-head.json), [base measurement](first-download-base.json), [measurement log](runner/e2a-c14-size-head-r1.txt), [base/toolchain provenance](C14-SIZE-BASE-IDENTITY.json).

Push phase `push:e2a-c14-push-r1` verified the seven passing gate exits and one passing full smoke exit at exact tested head/tree, then ran:

| Command | UTC start | UTC end | Exit |
|---|---|---|---:|
| `git push -u origin feat/p7e-e2a-ntr-week` | 12:08:53.954Z | 12:08:58.067Z | 0 |
| `git ls-remote --heads origin feat/p7e-e2a-ntr-week` | 12:08:58.068Z | 12:09:00.549Z | 0 |

The remote advanced normally from 1018fdf to **c193d314f9c03c854d1d1f10d9296b952f863578**, and the remote ref equals that SHA. No force push. PR [#142](https://github.com/tanntran2000/Build-Settlement/pull/142) was linked as the next tool call; T3 confirmed `alreadyLinked: true`. No PR edit, new PR or merge. [Push log](runner/e2a-c14-push-r1.txt), [final remote/source/scope proof](C14-FINAL-SOURCE-AND-PUSH.json).

Builder local verification and delivery are complete. Cloud CI and Astra round 2 are for the Orchestrator to confirm; no review or G5 readiness is claimed here. Exact-head evidence remains in this delivery folder for publication on the WP docs branch under AGENTS.md §6 before G5. No evidence commit was added outside the 18-path source allowlist.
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

A read-only inventory initially looked for `STATUS.json` under `delivery/` and returned path-not-found. The corrected read used the draft root and passed; it changed no tracked/product file and caused no test rerun. Earlier released quoting, fixture and environment failures remain preserved in historical reports, including the first C14 targeted result 212/213 and the successful approved two-line test-double repair. The first full gate's single guard-bot timeout was released for five isolated runs, all passed, then the required full gate rerun passed. The first smoke's long time gap was subsequently proven to be Windows Button or Lid sleep; both attempts and the explicit release remain visible.

The latest release made **zero source, test, timeout or threshold edits**, **zero new commits**, and **zero gate reruns**. All 18 source filesystem pins, both empty Git diffs, empty status and the frozen oracle were verified again after smoke and push. No active runner HOLD marker remains. Historical HOLD files are retained in their attempt archives. There are no skipped acceptance gates or substituted old-head measurements.

Current report, README, status, final audit and recursive SHA256SUMS are refreshed together. Text evidence is UTF-8; current canonical documents and the manifest use LF with a single EOF newline. Every file recursively except SHA256SUMS itself is covered, including hidden artifacts. The assigned worktree is retained for review of the pushed candidate; no source parking or cleanup was performed. **Storage reclaimed: 0 B.**

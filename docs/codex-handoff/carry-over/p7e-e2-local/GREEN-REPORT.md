# P7-E E2a C15 — HOLD: candidate timing

## 1. Decision for Orchestrator / owner

**A (Recommended):** review the preserved timing and environment evidence before deciding whether to release one fresh quiet check and one timing attempt at the unchanged committed head. Keep code, tests, timeouts, thresholds and the 21-path allowlist fixed. No retry is currently authorized or running.

**B:** retain this HOLD and define a separate performance investigation or revised work package before any code change. No optimisation has been attempted.

The binding C15 release says: **“Any test/gate failure: HOLD with exact output.”** The candidate's S12 warmed median is **60.10515 ms**, exceeding the required **strictly less than 50 ms**. This is a failed budget assertion, not a setup failure or timeout. The preceding quiet phase passed; the cause of the later slowdown is unproven. A queued message does not release this HOLD.

Owner Tân, verbatim: **"Sửa cả 2, Astra lần 3 (Recommended)"**. Binding Correction 15: plan commit `d9960503d697a8cd6059e6f0e590a5681f0afd61`, [local plan](../binding-plan-c15.md), SHA-256 `c05a83e9e96f622775e7edd7507882223f3a395d5fc5f660bf4b0e1ec6a104a2`.

## 2. Exact state

Builder: **gpt-6.1-sol / xhigh**. Branch `feat/p7e-e2a-ntr-week`.

- Local head: `8975226fd3f960b596375a576acec263fcd46045`.
- Tree: `f837c758c9c4b284ebe63e7e1d438ab4d3a4336f`.
- Base: `e762c9d0ca3025347f17b38caba02ae9addec0d8`.
- New commit: `fix(core): cover remaining NTR gate and save paths`, seven files, **127 insertions / 26 deletions** against C193.
- Cumulative E2a diff: **21 files, 1,314 insertions / 20 deletions**, all within the approved 21 paths.
- Remote ref still `c193d314f9c03c854d1d1f10d9296b952f863578`, confirmed by `git ls-remote origin refs/heads/feat/p7e-e2a-ntr-week`, exit 0. No C15 push was attempted.
- `git status --porcelain` is empty. Working and cached `git diff --quiet` both exit 0; both full diffs are empty.
- All 21 filesystem byte pins and all 21 committed blob hashes match [the tested candidate and committed source](C15-COMMITTED-SOURCE.json), reverified after timing in [the final audit](FINAL-AUDIT-C15-TIMING-HOLD.json).
- Both RED test files remain byte-identical to their RED snapshots. The out-of-scope read-only helper `packages/core/src/__tests__/helpers/npcs.ts` is unchanged.

The runner's [HOLD.txt](runner/HOLD.txt) remains active. No command is running. The worktree is retained; storage reclaimed: **0 B**. No PR edit, merge, force push, source parking, timeout change or threshold change occurred.

## 3. C15 Step 0, RED and implementation

[C15.3 Step 0](C15-STEP0.md) was accepted: no uncovered production route beyond C15.1 and C15.2. The earlier file-lookup tooling HOLD was explicitly released; the correct helper was then read without editing it. The earlier HOLD and its release are retained in `C15-HOLD.md`, `C15-TOOLING-HOLD.json`, `release-c15-lookup.md` and `runner/c15-lookup-hold/`.

RED `red:e2a-c15-contracts-r1` ran at unchanged C193 with no product edits: **183 tests, two intended failures and 181 passing controls**, no unexpected pass, setup failure, skip or timeout. Test exit 1 as required; runner RED phase exit 0. UTC `2026-12-18T12:48:02.974Z` → `12:48:09.977Z`, **7.003 s**.

| Regression | Exact RED failure | Own duration |
|---|---|---:|
| C15.1 dispatcher force closes route | `result.success` false versus true, `npc-ntr-c14.test.ts:84:92` | 31.3305 ms |
| C15.2 stored harassment hand plan | `StoreRecordError` versus undefined, `session-records.test.ts:159:109` | 40.9550 ms |

The compatible mouth-plan control, malformed `caught: 4` rejection control and all existing cases passed. Evidence: [raw RED](c15-red-r1.json), [classification](C15-RED-CLASSIFICATION.json), [full runner log](runner/e2a-c15-contracts-r1.txt).

Implemented C15.1 with one shared `clearNtrPlanOutsideRoute` helper in core rules. C14 household cleanup and `answerRefusal` both reuse it; the latter runs before final validation on already-owned NPC copies. Implemented C15.2 by extracting C14's narrow recovery into `recoverV18NtrPlans`, reused by JSON decoding and stored-slot decoding. Stored current NPC rows are captured as detached plain data before recovery. Complete strict validation precedes clearing only `planned` and `choice`; no body act is created, and every other malformed shape remains rejected. No duplicated recovery logic was added.

Seven C15 paths changed: `packages/core/src/ntr/rules.ts`, `packages/simulation/src/household-week.ts`, `packages/simulation/src/npc-interaction-command.ts`, `packages/persistence/src/character-life-save.ts`, `packages/persistence/src/session-records.ts`, `packages/simulation/src/__tests__/npc-ntr-c14.test.ts`, and `packages/persistence/src/__tests__/session-records.test.ts`. BOM and line endings were preserved. No fixture, golden, value pin, dependency, assertion, timeout or threshold was changed after RED.

## 4. Targeted GREEN and oracle proof

`run:e2a-c15-green-r1`: **369 / 369 passed across seven files**, exit 0, no failure or skip. UTC `2026-12-18T12:50:58.186Z` → `12:53:32.140Z`, **153.954 s**. The seven files were `npc-ntr-week`, `npc-interaction-week`, `npc-interaction-simple`, `mansion-command`, `upgrade-v17`, `npc-ntr-c14`, and `session-records` tests.

This targeted run used the uncommitted C15 candidate while Git HEAD was C193. Its 21 filesystem byte pins match the subsequently committed `8975226` candidate. The commit preceded timing because the accepted harness requires a clean committed candidate, explicitly released by the Orchestrator. Evidence: [raw GREEN](c15-green-r1.json), [summary](C15-TARGETED-GREEN.json), [full log](runner/e2a-c15-green-r1.txt), [commit log](runner/e2a-c15-review-fixes.txt), [tested head](runner/tested-head.json), [committed blobs](C15-COMMITTED-SOURCE.json).

Every no-route baseline comparison passed. The once-captured oracle remained byte-identical before and after timing and at final audit:

`010bb061277f8e605b58be59c5a67b2f909a307bbe10a7a092e4956382070834`

The oracle was not rewritten or regenerated. [C15-RED-GREEN-REPORT.md](C15-RED-GREEN-REPORT.md) preserves the detailed test record.

## 5. Quiet and failed candidate timing

`quiet:e2a-c15-timing-quiet-r1` ran from `2026-12-18T12:55:26.304Z` to `13:05:55.053Z`. Same configured 12 rounds, 300 s interval, mean CPU ≤10%, maximum ≤15%, ports 4173/4174 free.

| Round | Samples | Mean | Maximum | Result |
|---|---|---:|---:|---|
| 1 | 4, 2, 33, 62, 0 | 20.2% | 62% | Busy |
| 2 | 1, 19, 2, 0, 3 | 5.0% | 19% | Busy |
| 3 | 1, 2, 3, 5, 15 | 5.2% | 15% | PASS |

No listeners on either port in all three rounds. [Full quiet log](runner/e2a-c15-timing-quiet-r1.txt). This qualifies the required pre-run check; it does not prove that the machine stayed quiet throughout the later measurement.

Timing phase `run:e2a-c15-candidate-timing-r1`, exact head `8975226`, UTC `2026-12-18T13:08:09.332Z` → `13:08:47.300Z`, **37.968 s**. Harness sampling UTC `13:08:12.414Z` → `13:08:47.170Z`. Same Node `v24.19.0`, checkpoints, 32 warm-ups and 200 measured samples per checkpoint, one cold sample, complete `END_WEEK` dispatch. Clone, validation, output hashing and logging remain outside the timer. Both checkpoints have 100 NPCs, all 100 on the route; S1 is week 101 with zero bonds and S12 is week 113 with 249 bonds.

| Checkpoint / source | Cold ms | Warm median ms | p95 ms | Maximum ms | Median result |
|---|---:|---:|---:|---:|---|
| S1 pinned main | 71.9314 | 39.04710 | 80.1823 | 182.4773 | PASS |
| S1 C15 | 59.5393 | 32.63450 | 80.2944 | 140.9793 | PASS |
| S12 pinned main | 53.6279 | 42.90865 | 65.2063 | 94.1802 | PASS |
| S12 C15 | 64.8091 | **60.10515** | 131.9410 | 264.3411 | **FAIL ≥50 ms** |

Observed candidate-minus-main median deltas: S1 **−6.41260 ms**, S12 **+17.19650 ms**. These are independent quiet-qualified runs; no cause or optimisation claim is inferred. Main's accepted measurement was reused from `main-timing-r2.json`; it was not rerun.

The selected timing case ran **34,881.3953 ms**, below its unchanged 600,000 ms timeout. Vitest reports one selected failure and 18 cases filtered by `--testNamePattern=across60`. This is not an unexpected suite skip or a setup failure. Test exit **1**, runner phase exit **1**. Exact failing assertion: `packages/simulation/src/__tests__/npc-interaction-simple.test.ts:396:202`, expected `report.met` true, actual false. No retry or code change followed.

Command, through the shared runner only:

```text
P7E_E2_MEASURE_CANDIDATE=C:/Users/Admin/.t3/local-drafts/p7e-e2/delivery/c15-candidate-timing-r1.json
P7E_E2_EXPECT_HEAD=8975226fd3f960b596375a576acec263fcd46045
node C:/Users/Admin/.t3/local-drafts/_shared/haven-run.cjs C:/Users/Admin/.t3/local-drafts/p7e-e2/p7e-e2-run.json run:e2a-c15-candidate-timing-r1 -- npm test -- packages/simulation/src/__tests__/npc-interaction-simple.test.ts --testNamePattern=across60 --reporter=json --outputFile=C:/Users/Admin/.t3/local-drafts/p7e-e2/delivery/c15-candidate-timing-test-r1.json
```

Both temporary measurement environment variables were removed in `finally`. Raw evidence: [all measured samples and diagnostics](c15-candidate-timing-r1.json), [test failure and stack](c15-candidate-timing-test-r1.json), [full stdout/stderr, UTC and exit](runner/e2a-c15-candidate-timing-r1.txt), [exact runner HOLD](C15-TIMING-FAILURE.txt), [machine-readable main comparison](C15-TIMING-COMPARISON.json). The once-written S1/S12 checkpoint input artifacts are retained alongside the raw timing report.

## 6. Remaining verification — stopped at HOLD

| Required phase at C15 head | State |
|---|---|
| Gate 1: `git diff --check origin/main...HEAD` | Not run |
| Gate 2: `npm run lint` | Not run |
| Gate 3: `npm run typecheck` | Not run |
| Gate 4: `npm run check:architecture` | Not run |
| Gate 5: `npm run test:architecture` | Not run |
| Gate 6: `npm test`, including A1 fixed set | Not run |
| Gate 7: `npm run build` | Not run |
| Full `CI=1 npm run test:smoke` | Not run |
| First-download gzip size against e762c9d0, <250,000 B | Not measured at C15 head |
| Normal push and remote equality to C15 head | Not attempted; remote remains C193 |

Earlier passing gates, 554/554 smoke, size and push at C193 are historical evidence only, preserved in [GREEN-REPORT-C14-PUSHED.md](GREEN-REPORT-C14-PUSHED.md); they are not asserted for this new head. No Playwright run followed the C15 timing HOLD, so no Playwright artifacts were overwritten. Astra round 3 and CI at the new head remain pending.

[Final audit](FINAL-AUDIT-C15-TIMING-HOLD.json) records the source checks, Git outputs, diff stat, remote SHA and all pending phases. [STATUS.json](../STATUS.json), [README.md](../README.md) and [SHA256SUMS.txt](../SHA256SUMS.txt) are refreshed for this HOLD. No further execution without explicit release.

# P7-E E2a GREEN delivery — HOLD at gate 3 typecheck

## 1. Current HOLD; no repair or retry authorized

Owner Tân, 2026-12-18, verbatim: **"Tắt game, chạy lần 3 (Recommended)"**. The Orchestrator released exactly one third quiet attempt, then the already-approved validation sequence if quiet qualified. It also required: **"Any other failure: HOLD with the exact output."**

Quiet attempt 3 passed immediately. Gates 1 and 2 passed. **Gate 3 failed with command exit 2; the shared runner stopped and wrote a new HOLD.txt.** The Builder made no source/test/config/timeout change, repair or retry. Gates 4–7, full smoke, first-download size and push have not run. No new commit, PR or merge occurred.

The head remains **8b05f7e7a2f6326abcee9cfcd0f28d5f2883be7c**, tree **b284df2ea75a8944c7e7f9aa94e07ed605bf427e**. The worktree is clean, all 13 passing GREEN source files remain byte-identical, and the frozen oracle SHA-256 remains 010bb061277f8e605b58be59c5a67b2f909a307bbe10a7a092e4956382070834.

## Exact-head validation result

| Item | Exit/result | UTC start–end | Totals or detail |
|---|---|---|---|
| Quiet attempt 3 | 0 / PASS |04:41:18.565–04:41:25.885|Round 1: samples [0,9,3,6,0], mean 3.6%, max 9%, no listeners|
| Gate 1: git diff --check origin/main...HEAD |0|04:41:35.073–04:41:35.146|No diff-check diagnostics|
| Gate 2: npm run lint |0|04:41:35.146–04:41:59.418|No lint diagnostics; max-warnings=0|
| Gate 3: npm run typecheck |2 / HOLD|04:41:59.424–04:42:17.764|60 TS6059 diagnostics; 1 TS2339 diagnostic|
| Gate 4: npm run check:architecture |UNRUN|—|Runner stopped at gate 3|
| Gate 5: npm run test:architecture |UNRUN|—|Runner stopped at gate 3|
| Gate 6: npm test, including A1 fixed set |UNRUN|—|No full-unit total for this head|
| Gate 7: npm run build |UNRUN|—|Runner stopped at gate 3|
| Full CI=1 smoke |UNRUN|—|No E2a Playwright run|
| First-download, e762c9d0 vs head, cap 250000 B |UNRUN|—|No size numbers or delta claimed|
| Push to origin feat/p7e-e2a-ntr-week |UNRUN|—|No push attempted|

The gates phase ran 04:41:34.886–04:42:17.772Z, 42.886 seconds, phase exit 1. The typecheck script completed core's check, entered simulation's check and failed there. Persistence/content/UI checks later in that chained command were not reached.

## Compiler output and diagnostics

The complete, untruncated command, stdout, stderr, exit codes, UTC times, head and tree are preserved in [the full gates log](runner/e2a-gates-r1.txt). [GATES-RESULTS.json](GATES-RESULTS.json) lists every diagnostic with source file:line:column and its raw log line. The reported categories are:

- **60 × TS6059:** core source files are outside simulation's rootDir. The compiler's import-chain explanations are retained in full in the log.
- **1 × TS2339:** packages/simulation/src/__tests__/fixtures/p7e-e2-path-diff.ts:71:43, Property 'error' does not exist on type 'never'.

These are compiler findings. No root-cause repair, import change, assertion change or configuration change was attempted under this release.

The exact first and final compiler diagnostic lines follow; the full log contains all 61 and every import-chain explanation:

```text
packages/core/src/bonds/invariants.ts(3,29): error TS6059: File 'C:/Users/Admin/.t3/worktrees/Build-Settlement/qa-g6-closeout-01/packages/core/src/world/npc-life.ts' is not under 'rootDir' 'C:/Users/Admin/.t3/worktrees/Build-Settlement/qa-g6-closeout-01/packages/simulation/src'. 'rootDir' is expected to contain all source files.
packages/simulation/src/__tests__/fixtures/p7e-e2-path-diff.ts(71,43): error TS2339: Property 'error' does not exist on type 'never'.
```

The exact runner failure is:

```text
HOLD: AssertionError [ERR_ASSERTION]: Command failed: npm run typecheck

2 !== 0

    at run (C:\Users\Admin\.t3\local-drafts\_shared\haven-run.cjs:48:10)
    at Object.<anonymous> (C:\Users\Admin\.t3\local-drafts\_shared\haven-run.cjs:111:87)
    at Module._compile (node:internal/modules/cjs/loader:1872:14)
    at Object..js (node:internal/modules/cjs/loader:2003:10)
    at Module.load (node:internal/modules/cjs/loader:1594:32)
    at Module._load (node:internal/modules/cjs/loader:1396:12)
    at wrapModuleLoad (node:internal/modules/cjs/loader:255:19)
    at Module.executeUserEntryPoint [as runMain] (node:internal/modules/run_main:154:5)
    at node:internal/main/run_main_module:33:47
UTC: 2026-12-18T04:42:17.772Z
```

## Quiet release and preserved history

Before attempt 3, the second quiet log and active HOLD were copied to runner/attempt-2/ and both hashes verified. Attempt 1 remains preserved in runner/attempt-1/. Neither failed quiet log was overwritten. The owner-approved third phase kept the same 12-round maximum, five samples per round, 300-second interval, mean≤10%/max≤15% criteria and free-port requirement. Its first round qualified and the phase completed in 7.320 seconds.

[Quiet attempt 3 log](runner/e2a-gates-quiet-r3.txt), [attempt 3 data and owner quote](QUIET-RESULTS-R3.json), [archived attempt 2 log](runner/attempt-2/e2a-gates-quiet-r2.txt), [archived attempt 2 HOLD](runner/attempt-2/HOLD.txt), [attempt 2 samples](QUIET-RESULTS-R2.json), [archived attempt 1 log](runner/attempt-1/e2a-gates-quiet.txt), [archived attempt 1 HOLD](runner/attempt-1/HOLD.txt), [first samples](QUIET-RESULTS.json), [current gate HOLD](runner/HOLD.txt).

Earlier RED, targeted GREEN, timing, source and no-route proof remain unchanged. This continuation stopped at the first failed gate; no unit test, smoke, size build, push or source edit followed the HOLD.

## Completed implementation and prior evidence

Builder model: gpt-6.1-sol, reasoning effort xhigh. Branch feat/p7e-e2a-ntr-week. Head **8b05f7e7a2f6326abcee9cfcd0f28d5f2883be7c**, tree **b284df2ea75a8944c7e7f9aa94e07ed605bf427e**, base **e762c9d0ca3025347f17b38caba02ae9addec0d8**. Exactly 13 changed paths, 971 insertions and 8 deletions; worktree clean. Commit: `feat(simulation): ntr lanes, planning and outcomes`.

Binding plan C11, spec v0.9 and DETERMINISM.md remain unchanged. Owner Tân's approved Step 0 decisions: "Duyệt cả 5 theo A (Recommended)". The latest Orchestrator release approved the two exact fixture setup lines, followed conditionally by full GREEN, validation and push if RED matched. RED did match exactly.

## Completed evidence

- [RED-R2-FIXTURE-PROOF.json](RED-R2-FIXTURE-PROOF.json): exactly the two approved Farm-worker setup lines were added; all other test bytes unchanged before RED.
- `red:e2a-contracts-r2`: **81 intended failures and 105 passing controls**, no setup failures, mismatches, skips or timeouts. [Raw result](red-e2a-contracts-r2.json), [every case's declared/actual assertion](RED-R2-CLASSIFICATION.json), [runner log](runner/e2a-contracts-r2.txt).
- `run:e2a-green-r1`: **186/186 passed** in the same five files. The complete 100-NPC replay case took 181903.6941 ms under its unchanged 600000 ms deadline. [Raw GREEN](green-e2a-r1.json), [runner log](runner/e2a-green-r1.txt), [precommit proof](GREEN-PRECOMMIT-PROOF.json).
- `commit:e2a-state`: **8b05f7e7**, exactly 13 paths, clean. [Commit log](runner/e2a-state.txt), [committed blob hashes](COMMITTED-SOURCE.json), [committed source bytes](committed-source/), [precommit source snapshot](green-source-snapshot/).
- Candidate quiet passed round 2 (mean 2.4%, max 6%, no smoke-port listeners). [Quiet log](runner/e2a-candidate-quiet.txt).
- Candidate timing passed on its first attempt at the committed head. All 100 NPCs met the route gate at both checkpoints. Same 32 warm-ups,200 measured samples and cold sample as accepted main. [Raw samples](candidate-timing-r1.json), [test JSON](candidate-timing-test-r1.json), [runner log](runner/e2a-candidate-timing-r1.txt), [all main/candidate deltas](TIMING-COMPARISON.json).

## Timing at 100 route-eligible NPCs

| Checkpoint | Revision | Cold ms | Warmed median ms | p95 ms | Max ms |
|---|---|---:|---:|---:|---:|
| S1, week 101 | main |71.93140|39.04710|80.18230|182.47730|
| S1, week 101 | candidate |62.10730|30.17630|49.61200|57.61830|
| S12, week 113 | main |53.62790|42.90865|65.20630|94.18020|
| S12, week 113 | candidate |65.96160|40.96250|45.51010|57.54990|

Both candidate medians meet the approved quiet warmed median **<50 ms** criterion. Median deltas vs main are **−8.87080 ms** and **−1.94615 ms**. These are observed independent-run values; no performance optimization was made. Raw cold/p95/max and every sample are retained. Node v24.19.0; the shared harness excludes cloning, hashing, validation and artifact writes from the timer and checks identical full result hashes across samples. Candidate inputs and the oracle hashes are in the raw measurement JSON and companion input artifacts.

## No-route oracle and implementation

The oracle was captured once at main before product edits and remains byte-identical: SHA-256 `010bb061277f8e605b58be59c5a67b2f909a307bbe10a7a092e4956382070834`. Its committed blob hash is verified. All four complete no-route comparisons pass in GREEN: zero NPCs, Mansion, Hall bond39 and mixed roster;28 complete dispatcher results include old body/history and no field is projected away. [Original proof](BASELINE-PROOF.json), [oracle evidence copy](p7e-e2-main-baseline.json).

E2a implements tiers/gate/chances, class- and venue-weighted regulars, fixed draw positions, weekly settling and resolution, next-week planning/warnings, exact act/how body writes and encounter experience/counters. It runs after bonds/arcs/secrets and before lock clearing. A successful Mansion move clears planned/choice immediately; a failed move changes nothing. Correction 10's two positive/negative save cases pass. E2b style, gossip, confrontation and post-absence/distracted work behavior remain in the approved later split. No new schema bump, catalog field or balance number.

The caller owns each detached NPC before NTR writes. No full-session clone was added. Body, experience, counter, Sharing and regular maps are detached before their relevant writes. Direct and public-dispatch nested ownership regressions pass.

## Remaining exact-head validation

Gate results and pending steps are listed in the current HOLD table above. Gates 4–7, full smoke, exact base/head first-download size and push remain unrun.

Exact base/head first-download measurement remains pending. The Vite build embeds the Git SHA, so archived E1 artifacts do not establish exact e762c9d0 bytes. No size build or commit selection occurred in this continuation.

No PR has been opened and no merge will be performed. No timeout or RED assertion has been loosened. No source change followed the passing GREEN commit or candidate timing. Current progress/continuation details are in [BUILDER-STATE.md](BUILDER-STATE.md) and [the execution ledger](EXECUTION-LEDGER.md). This report and README are refreshed at the mandatory quiet HOLD; the recursive checksum manifest covers the final delivery files. No further run or source edit followed HOLD.

## Commit, diff stat and run timings

```text
 packages/core/src/index.ts                         |   1 +
 packages/core/src/interaction/types.ts             |   1 +
 packages/core/src/ntr/rules.ts                     |  58 +++++
 .../persistence/src/__tests__/upgrade-v17.test.ts  |   2 +-
 .../__tests__/fixtures/p7e-e2-main-baseline.json   | 272 ++++++++++++++++++++
 .../src/__tests__/fixtures/p7e-e2-path-diff.ts     | 205 +++++++++++++++
 .../src/__tests__/mansion-command.test.ts          |  20 +-
 .../src/__tests__/npc-interaction-simple.test.ts   |  19 +-
 .../src/__tests__/npc-interaction-week.test.ts     |   2 +-
 .../simulation/src/__tests__/npc-ntr-week.test.ts  | 276 +++++++++++++++++++++
 packages/simulation/src/mansion-command.ts         |   2 +
 packages/simulation/src/npc-interaction-week.ts    |   7 +-
 packages/simulation/src/npc-ntr-week.ts            | 114 +++++++++
 13 files changed, 971 insertions(+), 8 deletions(-)
```

| Shared-runner phase | UTC start | UTC end | Elapsed seconds | Command exit / phase exit |
|---|---|---|---:|---|
| e2a-contracts-r2 | 02:09:21.846 | 02:09:36.614 | 14.768 | 1 / 0 |
| e2a-green-r1 | 02:18:12.436 | 02:21:33.233 | 200.797 | 0 / 0 |
| e2a-state | 02:23:49.680 | 02:23:50.394 | 0.714 | 0,0 / 0 |
| e2a-candidate-quiet | 02:24:22.991 | 02:29:43.534 | 320.543 | 0,0 / 0 |
| e2a-candidate-timing-r1 | 02:30:06.082 | 02:30:35.125 | 29.043 | 0 / 0 |
| e2a-gates-quiet | 02:31:47.769 | 03:28:46.522 | 3418.753 | 0,0,0,0,0,0,0,0,0,0,0,0 / 1 |
| e2a-gates-quiet-r2 | 03:34:12.779 | 04:31:10.638 | 3417.859 | 0 (12 sampling commands) / 1 |
| e2a-gates-quiet-r3 | 04:41:18.565 | 04:41:25.885 | 7.320 | 0 / 0 |
| e2a-gates-r1 | 04:41:34.886 | 04:42:17.772 | 42.886 | 0,0,2 / 1 |

All times above are UTC on 2026-12-18. The RED command's exit 1 is the declared expected failure; its runner phase passed only after the81/105 semantic audit. Quiet attempts 1 and 2 failed the limits check; owner-approved attempt 3 passed. The gates phase then stopped at typecheck, command exit 2. Full gates 1–7 and smoke have not completed; current partial gate results are recorded above.

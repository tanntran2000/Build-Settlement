# Mansion R3 · Astra 6.2 independent review, round 2

**FAIL — one P2 in the Character Life Planning forecast.** F1, F2 and F4 close. The original F3 example passes. With Curfew active, increasing opening stress from 45 to 46 makes the displayed Security target rise by nine while the actual target falls by one. This is the single open finding, counted once under F3. Counts are P0 0, P1 0, P2 1, P3 0.

Reviewed 2026-11-29 in `qa-g6-closeout-01`. The first Git command confirmed HEAD `eda80e703862a8b38eb4936526c9ba82ef7c52bf`, tree `1adada14a1fa96ba494246f04c7297db99fce6db`, and parent `a47773e4ca7f01e3e61f3f33512e227d4e281361`. The branch and its local remote-tracking ref agree. The R3 base is `ac47c9cb9957e37a8e0cb2466b54fbf79a8c57fb`. The binding plan hashes to `5f49d8c4be3aa5434ff63b6714fe2cca4a7d2f2ac7b51b1246207a4bf4526900`. Tân approved the fixes with “Duyệt sửa cả 4” and accepted the performance result with “Chấp nhận, đi tiếp”. [Binding plan](../binding-plan-9533d96.md) · [Round 1](astra-round1.md)

## Finding-by-finding closure

| Round 1 | Status at eda80e7 | Exact-head evidence |
|---|---|---|
| F1 · P2 · Lifelong acceptance in the Suite | Closed | The Suite Concubine expires, renews with 20 weeks, receives a lifelong notice at 19, and accepts while roleless. The input save bytes are preserved. The dispatcher returns the complete expected next state with the same bed, lifelong status, cleared notice and contract, and one revision increment. Export/import reproduces it. Both fresh-entry dispatches and assignment of Guard in the Suite return the exact `SUITE_ROLE_ONLY` errors. See `mansion-intimate-roles.test.ts:254`. |
| F2 · P2 · Duplicate Wife deaths | Closed | Repeated the original W6 probe in memory using `life-5-weeks.json`. The real reader and writer each accepted one custom death and rejected two distinct deaths. The dispatch tests also round-tripped a single imported Wife death, checked the exact `INVALID_SAVE_STATE` response in both directions for a duplicate, and preserved the exact sold/released identities in ledger order. See `mansion-intimate-roles.test.ts:294` and `:312`. |
| F3 · P2 · Planning Order targets | Original example fixed. Finding remains open | On the round-one seed-42 control, Planning and End Week agree on Security / Crime / Authority of 10 / 0 / 40 at stress 40 and 0 / 0 / 30 at stress 100 after grace. Stress 100 with grace active and the city-only rows retain 10 / 0 / 40. The new zero-penalty branch changes the direction of the displayed Security movement on an enacted-law save. See the reproduction below. |
| F4 · P3 · Five dispatch boundaries | Closed | All five cases reach the Character Life dispatcher and assert exact values or complete expected objects. Each recorded mutation fails the assertion for its own case. The six inputs include both sides of the 79/80 boundary. |

## P2 · Planning shows Security improving when the stress penalty starts

`packages/ui/src/society-view.ts:159` returns the original city when the penalty rounds to zero. The fallback at `packages/ui/src/society-view.ts:181` calls `orderFacts` with its default empty law terms. As soon as the penalty reaches one, line 167 runs the weekly calculation, which includes Curfew. A player looking at the Information dialog sees the law's ten points appear at the same moment that stress costs one point. The dialog renders those rows at `packages/ui/src/CharacterLifeShell.svelte:176`.

I reproduced this at seed 42, W1, with `graceEndsWeek = 1`. Starting with the funded `town()` fixture and sufficient building materials, I dispatched BUILD Town Hall on service-1, SET_WORKERS to one, and ENACT_LAW Curfew with the Free pay lobby. For each opening stress, I exported and reimported the state, called the view with its real Mansion authority argument, and dispatched END_WEEK on that same imported state. All four closes succeeded. The comparison probe exited 0. For the parent column I loaded the round-one view from its Git blob on the same inputs.

| Opening stress | Parent Planning Security | Fix Planning Security | End Week Security target |
|---:|---:|---:|---:|
| 40 | 10 | 10 | 20 |
| 45 | 10 | 10 | 20 |
| 46 | 10 | 19 | 19 |
| 100 | 10 | 10 | 10 |

The zero-penalty underestimate predates this commit. The upward jump from 10 to 19 across adjacent stress values is introduced by the fix. The seed-42 test at `packages/ui/src/__tests__/mansion-order-forecast.test.ts:12` has no active law, so both calculations happen to agree at zero. Closure requires the Character Life forecast to use consistent weekly target inputs on both sides of zero. A regression case can assert 20 → 19 against dispatch on this save while retaining the approved seed-42 and city-only controls.

## F4 mutation evidence

| Case and test line | Mutation | Failure recorded |
|---|---|---|
| Unfunded staffed Tavern · `mansion-needs-week.test.ts:126` | Treat two assigned workers as operation despite unpaid upkeep | Closing stress 19, expected 20 |
| Funded Tavern plus affection 79/80 · `mansion-needs-week.test.ts:153` | Lower the qualifying affection by one | At 79, closing stress 10, expected 11 |
| Count closing intimate roles · `mansion-needs-week.test.ts:167` | Set the qualifying count to one instead of incrementing it | After the pending departure, closing stress 39, expected 37 |
| Safe Money threshold · `mansion-needs-week.test.ts:195` | Give the robbery check opening Security | Missing pending robbery for 1,250 milli excess |
| Second fatal close · `mansion-intimate-roles.test.ts:324` | Force a second save after the Wife is gone | Second assassination returned saved, expected killed |

The builder ran the probes against the proposed fix before commit. I inspected the runner and the five assertion diffs, verified one intended failure and exit 1 per mutation, and matched all five restored-source hashes against the reviewed worktree. The unfunded Tavern evidence uses the successful test selection on retry. The original command-line quoting attempt selected no case. The independent unmutated runs below are at the final head. [Mutation runner](../delivery/fix-r1/probe-f4-mutations.py) · [Mutation log index](../delivery/fix-r1/README.md)

## Scope, protected bytes and execution evidence

- **Scope and expectations.** The parent-to-head diff is eight paths, +296/−9. Correction 16.1 covers `mansion/invariants.ts` and the Suite test. Item 2 covers `trial/acquisition-replay.ts` and both codec tests. Item 3 covers `TileManagement.svelte`, `society-view.ts`, the new forecast unit file and the browser spec additions. Item 4 covers the new cases in `mansion-needs-week.test.ts` and `mansion-intimate-roles.test.ts`. All eight fit the R3 allowlist, Step 0 §13 and correction 16. **Zero existing expectations changed.** The existing tests remain byte prefixes after accounting for the two added fixture imports. The delivered test diff matches Git byte for byte. The additions introduce no partial matcher, weakened assertion, skip or timeout. The diff whitespace check exited 0.
- **Persistence and golden.** Rehashed all 121 protected persistence blobs. All matched. The paths carrying the twelve approved correction 11 substitutions are byte-identical to their reviewed parent versions. Both correction 13 file hashes match, including the golden SHA-256 `2c3283692ee64aa66910c6687050f24e6fa5dc7c9b7e30b1f33069f83d42fbf1`. The catalog, golden generator, full comparison, timeout settings and Hospital mutation guard retain their round-one bytes. [Step 0 inventory](../STEP0-byte-inventory.json)
- **Simulation and UI.** The runtime diff is confined to Suite occupancy validation, the once-per-week death check in the existing departure loop, and the Planning view. The dispatch calculations for needs and Order, report 1A, role effects and admission 2A/4A, Wife intervention 5A and English copy retain their reviewed implementation. The simulation still owns the clock and seeded draws. The view calculates from a city copy and commands use the original session. The codec and command tests exercise atomic refusal and save integrity. I found no further LAW-02/03/04 regression.
- **Calibration.** Replayed `runMansionCalibration()` in memory. All 18 cells and 720 weekly rows reproduced the accepted JSON bytes, SHA-256 `40859627bb07771471c31e65e0cd11a57c6b60581629b08aedc0d5dd309f8cc0`, zero misses, exit 0. [Accepted calibration](../delivery/correction-12/calibration-retune-2.json)
- **Correction 17.** Offline recomputation from the archived paired and isolated samples agreed with the reported results, exit 0. The fix adds its death check inside the existing departure traversal. The new weekly projection runs in the Information view. I found no discrepancy or avoidable work added to the End Week command. R-026 remains open under the owner's accepted terms. [Raw-data verifier](../delivery/fix-r1/perf/verify-raw.mjs)
- **Builder evidence.** The raw log identifies the reviewed head and tree, shows gates 1–7 in order with UTC times and exit 0 for each, and records 154 architecture passes, 3,614 unit passes in 169 files, and 459/459 smoke passes with CI=1 and one worker, exit 0. All 53 SHA-256 entries match the files and cover the directory except the manifest itself. Manifest SHA-256 is `156f1c7a48dad821d480b4ef28431b40a6c03dfb2aa71f518e6dcdb6faec2a1e`. [Builder gate log](../delivery/fix-r1/exact-head-gates-first.txt) · [Manifest](../delivery/fix-r1/SHA256SUMS.txt)

I independently ran `node node_modules/vitest/vitest.mjs run --no-cache <file>` once per file. The three runs passed 42 tests in total. Full gate and smoke totals above are attributed to the builder. The browser evidence was inspected offline.

| Exact-head Vitest file | Passed | Exit |
|---|---:|---:|
| `packages/simulation/src/__tests__/mansion-intimate-roles.test.ts` | 23/23 | 0 |
| `packages/simulation/src/__tests__/mansion-needs-week.test.ts` | 16/16 | 0 |
| `packages/ui/src/__tests__/mansion-order-forecast.test.ts` | 3/3 | 0 |

VERDICT: FAIL

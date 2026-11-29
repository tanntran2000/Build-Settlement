# Mansion R3 · Astra 6.2 independent review, round 3

**PASS.** The round-2 P2 is closed. With Curfew in force, raising opening stress from 45 to 46 changes the Security target from 20 to 19 in both Character Life Planning and End Week.

Reviewer: Astra 6.2, 2026-11-29. The first Git check in `qa-g6-closeout-01` confirmed head `238712456afa98c4cb9aff5925f264162e59ca58`, tree `2809ad0ecab5d01de194ce1ee618cc97c5558f07`, and parent `eda80e703862a8b38eb4936526c9ba82ef7c52bf`. The local `origin/feat/mansion-needs` ref matches. The binding plan’s SHA-256 is `16132239ca2133a2a22c23c49ca7865be548ece2acb28633fb21fcb308bbc7d1`. Tân chose “Sửa theo A”. [Correction 18](../binding-plan-90b9d6b.md) · [Round 2 review](astra-round2.md)

## Closure

| Finding | Status | Evidence |
|---|---|---|
| F1 · Suite lifelong acceptance | Closed | The validator, dispatcher and full-flow test retain their round-2 Git blobs. The previous pass covers renewal, roleless acceptance in the same bed, portable round trip and exact fresh-entry refusals. |
| F2 · Duplicate Wife deaths | Closed | The reader, writer, replay and tests retain the reviewed bytes. Round 2 exercised both codecs with one and two deaths and verified the sold/released identities in ledger order. |
| F3 · Planning Order forecast | Closed | All four requested Curfew states match dispatch. The new test independently fails at stress 40 and 45 on the parent implementation and passes at the reviewed head. |
| F4 · Five dispatch boundaries | Closed | The dispatch tests and production code retain the round-2 blobs. The recorded mutation results still apply to the unfunded Tavern, affection 79/80, closing role count, safe-Money threshold and second fatal close. |

## Forecast and controls

I reran the Curfew probe from the worktree with Node. It built and staffed Town Hall, enacted Curfew through the Free pay lobby, and exported and imported each seed-42 state. Planning received the live Mansion authority argument. Each End Week was dispatched on the same imported state and preserved its portable bytes, exit 0. Targets are Security / Crime / Authority. [Probe source](../delivery/fix-r2/probe-curfew.mjs)

| Opening stress | Character Life Planning | Character Life End Week |
|---:|---:|---:|
| 40 | 20 / 0 / 50 | 20 / 0 / 50 |
| 45 | 20 / 0 / 50 | 20 / 0 / 50 |
| 46 | 19 / 0 / 49 | 19 / 0 / 49 |
| 100 | 10 / 0 / 40 | 10 / 0 / 40 |

I extended the same probe in memory to every integer stress from 0 through 100 at opening week 1 with grace ending at week 1 or week 2. All **202/202** closes matched the forecast and an independently calculated target triple. Grace suppressed the offset when it ended at week 2. The original portable bytes matched after every close, exit 0.

The focused tests also confirmed the seed-42 no-law targets of **10 / 0 / 40** at stress 40 and **0 / 0 / 30** at stress 100 after grace. Stress 100 during grace and the no-law city-only controls retained **10 / 0 / 40**.

On the Curfew city, city-only Planning returned **10 / 0 / 50** and city-only End Week returned **20 / 0 / 50** throughout the sweep. The parent probe records the same values. At the R3 base `ac47c9c`, city-only `orderRows` already called `orderFacts` without funded law terms. This existing discrepancy belongs in the playtest risk register under correction 18 item 3. [Parent probe](../delivery/fix-r2/curfew-probe-base.txt)

## Regression proof and scope

| Independent single-file Vitest run | Result | Exit |
|---|---|---:|
| Head · `node node_modules/vitest/vitest.mjs run --no-cache packages/ui/src/__tests__/mansion-order-forecast.test.ts` | 7 passed | 0 |
| Same test file and fixtures with the parent view loaded from Git in memory, cache disabled | 2 failed, 5 passed. At stress 40 and 45, dispatch produced Security 20. The Planning row produced 10. | 1 |

The parent run loaded the unmodified `HEAD^:packages/ui/src/society-view.ts` blob once through Vitest’s module loader. This reconstructs the parent production code while preserving the new tests. Both failures were at `packages/ui/src/__tests__/mansion-order-forecast.test.ts:64`, the complete displayed-row assertion. The Builder’s pre-fix RED log records the same two cases. Lines 37–41 pin the four literal target triples. Lines 57–68 assert the active law, original serialized save, law in force, full dispatch targets and complete displayed rows with strict equality. [Archived RED log](../delivery/fix-r2/F3-curfew-RED.txt)

The parent-to-head diff is +36/−1 in the test and +0/−1 in the view. Existing test bodies retain their bytes. The diff introduces no partial matcher, weakened assertion, skip or timeout. The sole production deletion removes the zero-penalty early return in `packages/ui/src/society-view.ts:158`. Lines 159–169 project the week on a cloned city at zero and positive penalties. The Information window invokes this path at `packages/ui/src/TileManagement.svelte:271`. The dispatcher at `packages/simulation/src/character-life-command.ts:61` uses the same wage-adjusted opening, item context, levy cost, Mansion terms and opening-stress inputs. Both paths call the weekly calculation that resolves funded laws. Both changed paths fit the R3 allowlist and correction 18 items 1–2. The diff whitespace check exited 0. [Test diff](../delivery/fix-r2/correction-18-test-additions.diff)

## Protected behavior and evidence

- The core, simulation and persistence subtree hashes each match their round-2 counterparts. This covers End Week, needs and Order math, report data, roles, Wife intervention, the golden generator, full comparison, timeouts and Hospital mutation guard. The two-file diff preserves Steward and UI copy. The view uses the existing seeded calculation on a copy, and the byte-preservation checks cover the original session. The round-2 LAW-02/03/04 conclusions stand.
- All **121** protected persistence blobs matched their inventory SHA-256 values. Every path carrying the **12** correction 11 substitutions matches the reviewed parent blob. The golden and Suite-copy file matched their correction 13 SHA-256 values. The calibration runner, catalog and simulation inputs retain their round-2 bytes. The accepted 18-cell, 720-row calibration artifact hashes to `40859627bb07771471c31e65e0cd11a57c6b60581629b08aedc0d5dd309f8cc0`, the hash independently reproduced in round 2. R-026 retains its correction 17 disposition. [Byte inventory](../STEP0-byte-inventory.json) · [Calibration artifact](../delivery/correction-12/calibration-retune-2.json)
- The Builder’s raw log names the reviewed head and tree. Gates 1–7 ran in order, each with UTC timestamps and exit 0. The log, summary and README agree on **154 architecture tests**, **3,618 unit tests in 169 files**, and **459/459 smoke tests** with `CI=1` and one worker, exit 0. These totals are from the Builder’s run. [Gate log](../delivery/fix-r2/exact-head-gates-first.txt) · [Summary](../delivery/fix-r2/exact-head-gate-summary.json)
- All **14/14** manifest entries matched their files and cover the delivery directory except for the manifest itself. The delivered test diff matches Git byte for byte. The manifest SHA-256 is `1f67f925ded382ce26e534667643dedd075cfd136f72024f665c6bae0ee6dcba`. [SHA256SUMS](../delivery/fix-r2/SHA256SUMS.txt)

## New findings

P0 **0** · P1 **0** · P2 **0** · P3 **0**.

VERDICT: PASS

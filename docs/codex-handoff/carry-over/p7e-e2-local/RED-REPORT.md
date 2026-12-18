# E2a baseline + RED — four fixture setup failures, HOLD

## 1. Process release needed

**A — Recommended:** release only the four regular-creation fixture setups in `packages/simulation/src/__tests__/npc-ntr-week.test.ts`. In the familiar-face and successor setup blocks, set the inherited `field-1` Farm workers from **2 → 0** before calling `step`. Keep the Maker-only population, all assertions, oracle, product code, measurement harness, deadlines, thresholds and 13-path allowlist unchanged. Then rerun the same five RED files once with a new label, `red:e2a-contracts-r2`. Any remaining setup failure, unexpected pass or timeout is a HOLD.

**B:** keep this HOLD and review the fixtures before another run.

The original RED brief requires: **Any unexpected pass or setup failure is a HOLD.** This release authorized repairs only in the measurement helper and its caller. The four failed fixtures are in the new NTR test file, so changing them now needs a further explicit process release.

[FIXTURE-SETUP-PROPOSAL.md](FIXTURE-SETUP-PROPOSAL.md) contains the exact unapplied one-line insertion in each of two setup blocks and the source-backed reason. This proposal has not been applied. The shared runner HOLD is in place. The released measurement harness has not needed a second repair; its single retry passed.

## Outcome at the exact main head

Builder: **gpt-6.1-sol**, reasoning effort **xhigh**. Branch **`feat/p7e-e2a-ntr-week`**. HEAD/base **`e762c9d0ca3025347f17b38caba02ae9addec0d8`**, tree **`3a986f020969da8e5793260ae29d3a55758a3dbc`**. Product code remains main's code. Seven test/fixture paths remain uncommitted, all inside the approved 13.

**Main timing PASS:** both checkpoints retained 100 NPCs and 100 route-eligible residents; warmed medians **39.04710 ms** and **42.90865 ms**, below the unchanged **50 ms** criterion. The once-captured oracle stayed byte-identical before repair, after repair, before/after measurement, and after RED.

**RED semantic verdict HOLD:** **186 cases**, **77 intended target failures**, **4 setup failures**, **105 passing controls**. No unexpected pass, skipped/pending/todo case, timeout, unhandled suite-load error or RED retry. The aggregate npm exit was **1**, as expected for RED; the shared runner's phase exit was **0** because it checks non-zero. The four setup failures still violate the binding RED contract, so I created the semantic [runner/HOLD.txt](runner/HOLD.txt) and stopped. No source/test edit or test rerun followed that HOLD.

| Selected file | Intended target failures | Setup failures | Passing controls |
|---|---:|---:|---:|
| `persistence/src/__tests__/upgrade-v17.test.ts` | 0 | 0 | 38 |
| `simulation/src/__tests__/mansion-command.test.ts` | 1 | 0 | 13 |
| `simulation/src/__tests__/npc-interaction-simple.test.ts` | 1 | 0 | 18 |
| `simulation/src/__tests__/npc-interaction-week.test.ts` | 1 | 0 | 32 |
| `simulation/src/__tests__/npc-ntr-week.test.ts` | 74 | 4 | 4 |
| **Total** | **77** | **4** | **105** |

The four no-route comparisons and both Correction 10 cases all passed. The other 99 controls passed. The 81 intended feature-failure cases did all fail, but four failed before their target; they are not counted as successful RED evidence.

Raw [RED JSON](red-e2a-contracts-r1.json), [runner log](runner/e2a-contracts-r1.txt), [classified JSON](RED-RESULTS.json) and [classified table](RED-RESULTS.md) are preserved. The appendix in this report includes every one of the 186 actual cases with expected/actual status, assertion line and measured duration.

## Four setup failures and before → after proposal

All four expected a missing `runNtrStep` assertion at **npc-ntr-week.test.ts:44**. They actually fail the complete valid Planning fixture guard at **:39**:

| Case | Expected | Actual assertion | Duration ms |
|---|---|---|---:|
| `E2A_REGULAR familiar-face edge 0.299999 creates true` | intended target failure at :44 | invalid input fixture at :39, call :160 | 16.4978 |
| `E2A_REGULAR familiar-face edge 0.3 creates false` | intended target failure at :44 | invalid input fixture at :39, call :160 | 15.7668 |
| `E2A_REGULAR with 1 existing men adds a successor without reusing a name` | intended target failure at :44 | invalid input fixture at :39, call :249 | 20.6848 |
| `E2A_REGULAR with 2 existing men adds a successor without reusing a name` | intended target failure at :44 | invalid input fixture at :39, call :249 | 19.5501 |

These are defects in my new fixtures. Their two setup blocks at **:154–163** and **:245–251** set Free and all Bound counts to zero and Maker common to 100. The inherited city still has **two Farm Basic workers**. `core/src/trial/society-map.ts:22–23` classifies Farm as Basic; `core/src/trial/state.ts:75` requires:

```ts
assigned.basic <= Math.floor(c.free / 10) + Math.floor(bound / 10)
```

Thus **2 <= 0 is false**. The Processor's two Maker workers fit its 10-worker capacity. The proposed fixture-only change is **Farm workers 2 → 0**, yielding **0 <= 0**, while leaving the population weights and every NTR expected value unchanged. No product validator is changed or bypassed. The exact valid-input guard stays.

The actual failure message in all four cases is `AssertionError: Complete valid Planning fixture before the NTR step: expected false to be true`. The complete stacks are in the raw JSON. No repair was made after observing them.

## Binding and scope

- Owner Tân, 2026-12-18, verbatim: **"Duyệt cả 5 theo A (Recommended)"**.
- `binding-plan-c11.md`, SHA-256 **`1c3707b38916c672c32b57e7aa4cc5b98e7aca9fd5777efbf3a5028c32a97305`**, matching the plan at `08dce55` on `docs/p7-npc-design`.
- `binding-spec-v0.9.md`, SHA-256 **`41587bdb4fe722339035f7acf488858dcb3b150f46aac957d2d133b96b98cd27`**. Step 0 `DETERMINISM.md` remains binding.
- The Orchestrator explicitly released option A of the first measurement HOLD: repair only the measurement helper/caller, preserve oracle bytes, new quiet check, one timing retry, then prepared RED on successful in-budget timing. [MEASUREMENT-R2-RELEASE.md](MEASUREMENT-R2-RELEASE.md) records it.
- Only `fixtures/p7e-e2-path-diff.ts` and the measurement branch of `npc-interaction-simple.test.ts` changed since that release. [Repair proof](MEASUREMENT-R2-REPAIR-PROOF.json) verifies that the capture/comparison prefix and existing 600000 ms deadline stayed unchanged. The other prepared tests remained fixed for the RED run.
- [p7e-e2-run.json](../p7e-e2-run.json) still has exactly 13 approved paths, the assigned worktree, same base and branch. It and the shared runner were not changed in this release.
- No product edit, old fixture/golden regeneration, new timeout, threshold change, stash/reset/clean, commit, push, PR or merge.

## Execution, UTC and exit codes

| Phase | UTC start → end, 2026-12-18 | Command duration | Exit / outcome |
|---|---|---:|---|
| Original branch creation | 00:38:04.308Z → 00:38:04.484Z | 0.176 s | 0 |
| Once-only main capture | 00:43:26.262Z → 00:43:32.922Z | 6.660 s | 0; capture case 728.6948 ms |
| First timing attempt, archived HOLD | 01:30:49.395Z → 01:31:20.000Z | 30.605 s | 1; missing diagnostic, explicitly released |
| New `quiet:e2a-main-quiet-r2` | 01:41:28.059Z → 01:57:04.112Z | 15 min 36.053 s | 0; round 4 qualified |
| `run:e2a-main-timing-r2` | 01:57:34.133Z → 01:58:09.725Z | 35.592 s | 0; selected case 30,964.7071 ms |
| `red:e2a-contracts-r1` | 01:58:55.942Z → 01:59:14.072Z | 18.130 s | npm 1; runner phase 0; semantic HOLD |

All test, timing, quiet-check and branch-creation execution used `_shared/haven-run.cjs`. No benchmark or RED test ran concurrently with quiet. After busy round one I asked the owner to keep the laptop free of heavy apps; the owner confirmed it was idle. Qualifying round four had samples **2, 13, 5, 6, 10**, mean **7.2%**, max **13%**, no listeners on ports 4173/4174. All rounds remain in [the quiet log](runner/e2a-main-quiet-r2.txt).

No timing retry beyond the single released retry was run. RED was run once. Test-level UTC starts are not provided by Vitest; [RED-RESULTS.json](RED-RESULTS.json) includes each suite's UTC window, the enclosing command UTC window, per-case duration and actual assertion source. No per-case UTC time was invented.

## Pinned-main End Week measurement

Pinned source: main HEAD/tree above. **Node v24.19.0**. Two Hall homes of 50, affection/attraction 80 at S1, old body/history included, zero-valued NTR lanes. The gate eligibility is present on main; the E2 NTR behavior is not implemented yet.

The timer encloses only the full `executeCharacterLifeCommand(input, END_WEEK)` call. Input clone, validation, command preparation, input-artifact writes, logging and complete-result hashing are outside it. Each checkpoint has one cold dispatch, **32 warm-ups**, **200 measured samples**, and an identical full-result hash on every sample. Median uses the average of sorted positions 99/100, p95 uses `floor(0.95*n)`, max uses position 199. S1 cold precedes any full End Week advance; S12 cold means the first dispatch at the advanced checkpoint, in the already-warmed process.

| Checkpoint | Week | NPCs / on route | Existing bonds | Cold ms | Warmed median ms | p95 ms | Max ms | Median <50 ms |
|---|---:|---:|---:|---:|---:|---:|---:|---|
| S1 | 101 | 100 / 100 | 0 | 71.93140 | 39.04710 | 80.18230 | 182.47730 | PASS |
| S12 | 113 | 100 / 100 | 249 | 53.62790 | 42.90865 | 65.20630 | 94.18020 | PASS |

The p95/max/cold numbers are reported in full; the approved budget criterion is the quiet warmed median. The normal 100-NPC/60-week RED replay failed at its declared next-plan assertion at **npc-interaction-simple.test.ts:440** after the active setup succeeded. The active 60-week replay and its retained old variant still need to run through in GREEN; the timing mode is a separate 12-advance/checkpoint measurement, not proof that those complete replays already passed.

[main-timing-r2.json](main-timing-r2.json) retains all raw warm-up and measured durations, preparation commands, exact source and before/after oracle hashes. [S1 input](main-timing-r2.json.S1-input.json), [S12 input](main-timing-r2.json.S12-input.json), [test JSON](main-timing-test-r2.json), [runner log](runner/e2a-main-timing-r2.txt) are included.

Complete-result hashes:

```text
S1  0b958eb3eab22c97cb31fdc1dbd285eb6fee6b49bdd1d5ced7167e9d4a70ad84
S12 493e043a4dd8b762633978fa49fa8b6760a8b9be086ee867f6846f21a2fa3a48
```

The repaired preparation trace answers robberies through real commands at weeks **106, 108, 109 and 113**. The week-113 answer removes a blocker immediately before the final snapshot. The old helper did not resolve a prompt after its last `NEXT_WEEK`. The old run's missing error/checkpoint remains a limitation; no unrecorded old error code is asserted. The repaired harness now retains checkpoint, stage, index, error code, failed raw result/command, exact failed input and partial samples on any failure. No second repair was needed.

## Once-only oracle and passing no-route controls

The repository `fixtures/p7e-e2-main-baseline.json` was captured **once** at `e762c9d0` before product edits: **1,642,610 bytes**, SHA-256 **`010bb061277f8e605b58be59c5a67b2f909a307bbe10a7a092e4956382070834`**. Capture asserts exact main HEAD/tree and test-only dirty status, refuses an existing oracle and uses `flag: 'wx'`. It has never been regenerated or rewritten.

There are **28 complete real dispatcher command results** across three week cycles per scenario, including necessary prompt answers. Old body/history data stays in the comparison. Every comparison checks the complete stored input, complete serialized result, and input immutability; no field is removed.

| Control | Complete command results | Expected | Actual | Test duration ms |
|---|---:|---|---|---:|
| No NPCs | 8 | pass exact main bytes | PASS | 400.1768 |
| Mansion roster | 7 | pass exact main bytes | PASS | 249.5744 |
| Hall bond 39 | 7 | pass exact main bytes | PASS | 180.3777 |
| Mixed roster | 6 | pass exact main bytes | PASS | 187.9193 |

[BASELINE-PROOF.json](BASELINE-PROOF.json), [capture source](baseline-capture-helper.ts), [byte copy](p7e-e2-main-baseline.json), [capture test JSON](baseline-capture.json) preserve the once-only proof. The measurement repair did not change any capture/comparison function. The successful measurement reports the same oracle SHA before and after; the final evidence audit checks it again after RED.

## Correction 10 and other changed tests

Correction 10 was the first repository edit and remains restricted to **upgrade-v17.test.ts:278**:

```text
before: expect(encode(state, 18)).toBe(invalid);
after:  ntr.letGo = false; expect(persistence.deserializeCharacterLifeSave(encode(state, 18))).toStrictEqual({ success: true, state });
```

Line 279 still checks the exact invalid result. [C10-FIRST-EDIT.json](C10-FIRST-EDIT.json) preserves the byte hashes and line-ending check.

| Case | Expected | Actual | Duration ms |
|---|---|---|---:|
| pending choice, false letGo positive + true letGo negative | pass | PASS | 44.9626 |
| pending confrontation, false letGo positive + true letGo negative | pass | PASS | 36.7676 |

The changed W002 full report fails exactly at **npc-interaction-week.test.ts:38**, because main omits the two expected NTR warnings. The Mansion case fails exactly at **mansion-command.test.ts:169**, requiring successful entry after the exact failed-entry atomicity control has passed. The public End Week due-plan case fails at **npc-ntr-week.test.ts:229**. Missing rule/step cases fail at **:24** or **:44** after their applicable setup checks. The four invalid fixtures are separately identified above, not included in that target-match claim.

## Current status and diff

```text
 M packages/persistence/src/__tests__/upgrade-v17.test.ts
 M packages/simulation/src/__tests__/mansion-command.test.ts
 M packages/simulation/src/__tests__/npc-interaction-simple.test.ts
 M packages/simulation/src/__tests__/npc-interaction-week.test.ts
?? packages/simulation/src/__tests__/fixtures/p7e-e2-main-baseline.json
?? packages/simulation/src/__tests__/fixtures/p7e-e2-path-diff.ts
?? packages/simulation/src/__tests__/npc-ntr-week.test.ts
```

```text
 .../persistence/src/__tests__/upgrade-v17.test.ts    |  2 +-
 .../simulation/src/__tests__/mansion-command.test.ts | 20 +++++++++++++++++++-
 .../src/__tests__/npc-interaction-simple.test.ts     | 16 +++++++++++++---
 .../src/__tests__/npc-interaction-week.test.ts       |  2 +-
 4 files changed, 34 insertions(+), 6 deletions(-)
```

The stat excludes the three untracked new files above. [WORKTREE-STATUS-R2.txt](WORKTREE-STATUS-R2.txt) and [TRACKED-DIFF-R2.txt](TRACKED-DIFF-R2.txt) preserve the raw reads with UTC. [red-source-snapshot-r2/](red-source-snapshot-r2/) is the byte-exact current six-TypeScript-source snapshot; the oracle copy is separate. These are explicitly uncommitted filesystem evidence. The committed source pin remains the main HEAD/tree. The earlier snapshots and first failed measurement report are retained under `red-source-snapshot/` and `pre-measurement-r2/`.

The assigned worktree is retained with all seven test/fixture changes for review and an explicitly released continuation. No worktree was created or removed, no storage was reclaimed. GREEN, commit, gates, smoke, push, PR and merge remain outside this turn. The current HOLD is for the four RED setup failures; it is not a performance-budget failure.

The [final evidence audit](FINAL-AUDIT-R2.json) verifies raw statistics, prompt-free inputs, the unchanged oracle and runner configuration, the exact source snapshots and all 186 case classifications. One inline evidence-writer quoting error occurred before any write and was corrected once; it caused no source edit or test rerun.

## Appendix — every actual case, expected vs actual, assertion and duration

The following table is generated from the saved Vitest JSON and checked against the declared target lines. It includes every selected test, not only the failures.

## packages/persistence/src/__tests__/upgrade-v17.test.ts

| Test | Expected | Actual | Classification | Expected line | Failing assertion | Duration ms |
|---|---|---|---|---|---|---|
| U001 exports the historical version constant | passed | passed | PASS CONTROL | existing control | N/A — passed | 5.2913 |
| U002 adds only ntr and body and the ruleset while preserving exact old bytes | passed | passed | PASS CONTROL | existing control | N/A — passed | 111.9421 |
| U003 upgrades City World and NPC World without crossing formats | passed | passed | PASS CONTROL | existing control | N/A — passed | 70.3286 |
| U004 chains occupied v14 input all the way to v18 | passed | passed | PASS CONTROL | existing control | N/A — passed | 66.3129 |
| U004 chains occupied v15 input all the way to v18 | passed | passed | PASS CONTROL | existing control | N/A — passed | 48.0018 |
| U004 chains occupied v16 input all the way to v18 | passed | passed | PASS CONTROL | existing control | N/A — passed | 36.6057 |
| U005 loads portable v17 and detaches stored rows without rewriting historical input | passed | passed | PASS CONTROL | existing control | N/A — passed | 138.1854 |
| U006 requires and validates original v17 bonds with the exact row error | passed | passed | PASS CONTROL | existing control | N/A — passed | 237.4086 |
| U007 migrates empty counters and preserves them through both persistence paths | passed | passed | PASS CONTROL | existing control | N/A — passed | 107.5386 |
| U007 migrates positive outsider counters and preserves them through both persistence paths | passed | passed | PASS CONTROL | existing control | N/A — passed | 92.7008 |
| U007 migrates existing withPlayer counters and preserves them through both persistence paths | passed | passed | PASS CONTROL | existing control | N/A — passed | 78.8434 |
| U007 migrates large counters and preserves them through both persistence paths | passed | passed | PASS CONTROL | existing control | N/A — passed | 79.2410 |
| U007 migrates alias fallback counters and preserves them through both persistence paths | passed | passed | PASS CONTROL | existing control | N/A — passed | 91.4607 |
| U007 migrates precedence counters and preserves them through both persistence paths | passed | passed | PASS CONTROL | existing control | N/A — passed | 87.1239 |
| U007 migrates present zero counters and preserves them through both persistence paths | passed | passed | PASS CONTROL | existing control | N/A — passed | 85.0677 |
| U007 migrates present zero keeps outsider counters and preserves them through both persistence paths | passed | passed | PASS CONTROL | existing control | N/A — passed | 76.9881 |
| U007 migrates both partners with precedence counters and preserves them through both persistence paths | passed | passed | PASS CONTROL | existing control | N/A — passed | 66.7220 |
| U007 migrates alias and outsider counters and preserves them through both persistence paths | passed | passed | PASS CONTROL | existing control | N/A — passed | 57.1217 |
| U007 migrates zero-only counters counters and preserves them through both persistence paths | passed | passed | PASS CONTROL | existing control | N/A — passed | 50.8499 |
| U007 migrates aggregate counters only counters and preserves them through both persistence paths | passed | passed | PASS CONTROL | existing control | N/A — passed | 81.0952 |
| U007 migrates maximum outsider counters and preserves them through both persistence paths | passed | passed | PASS CONTROL | existing control | N/A — passed | 68.3390 |
| U007 migrates maximum Player counters and preserves them through both persistence paths | passed | passed | PASS CONTROL | existing control | N/A — passed | 60.2035 |
| U008 refuses missing field without changing the old data | passed | passed | PASS CONTROL | existing control | N/A — passed | 18.0368 |
| U008 refuses extra old field without changing the old data | passed | passed | PASS CONTROL | existing control | N/A — passed | 21.4048 |
| U008 refuses wrong saved week without changing the old data | passed | passed | PASS CONTROL | existing control | N/A — passed | 21.6218 |
| U008 refuses wrong supplied week without changing the old data | passed | passed | PASS CONTROL | existing control | N/A — passed | 18.9038 |
| U008 refuses accessor without changing the old data | passed | passed | PASS CONTROL | existing control | N/A — passed | 17.3621 |
| U009 keeps v13 refused and current missing body unrepairable | passed | passed | PASS CONTROL | existing control | N/A — passed | 786.8624 |
| U009 keeps v13 refused and current broken sum unrepairable | passed | passed | PASS CONTROL | existing control | N/A — passed | 42.3851 |
| U009 keeps v13 refused and current missing how unrepairable | passed | passed | PASS CONTROL | existing control | N/A — passed | 52.8644 |
| U010 owns new records independently even when old NPC counters share an object | passed | passed | PASS CONTROL | existing control | N/A — passed | 31.8397 |
| U011 round trips 100 full NPC records within the unchanged 1 MiB cap | passed | passed | PASS CONTROL | existing control | N/A — passed | 2387.4700 |
| C9F1 rejects a v14 checkpoint containing a v18-only Brothel without changing its source | passed | passed | PASS CONTROL | existing control | N/A — passed | 56.7885 |
| C9F1 rejects a v15 checkpoint containing a v18-only Brothel without changing its source | passed | passed | PASS CONTROL | existing control | N/A — passed | 47.6189 |
| C9F1 rejects a v16 checkpoint containing a v18-only Brothel without changing its source | passed | passed | PASS CONTROL | existing control | N/A — passed | 27.0853 |
| C9F1 rejects a v17 checkpoint containing a v18-only Brothel without changing its source | passed | passed | PASS CONTROL | existing control | N/A — passed | 21.5001 |
| C9F3 rejects letGo with a pending choice through the save validator | passed | passed | PASS CONTROL | 278 | N/A — passed | 44.9626 |
| C9F3 rejects letGo with a pending confrontation through the save validator | passed | passed | PASS CONTROL | 278 | N/A — passed | 36.7676 |

## packages/simulation/src/__tests__/mansion-command.test.ts

| Test | Expected | Actual | Classification | Expected line | Failing assertion | Duration ms |
|---|---|---|---|---|---|---|
| unlocks Guard Quarters with Mansion level 2 and charges all three resources | passed | passed | PASS CONTROL | existing control | N/A — passed | 82.2302 |
| refuses when there is no gold | passed | passed | PASS CONTROL | existing control | N/A — passed | 36.5675 |
| refuses when there is no wood | passed | passed | PASS CONTROL | existing control | N/A — passed | 30.5388 |
| refuses when there is no iron | passed | passed | PASS CONTROL | existing control | N/A — passed | 27.1208 |
| refuses a third Bedroom at Mansion level 1 | passed | passed | PASS CONTROL | existing control | N/A — passed | 34.1117 |
| upgrades a Bedroom, charges level costs, and refuses level 4 | passed | passed | PASS CONTROL | existing control | N/A — passed | 49.4059 |
| requires a room on Mansion entry, clears the post, and clears the household fields on exit | passed | passed | PASS CONTROL | existing control | N/A — passed | 186.6172 |
| counts the moving NPC once when keeping a full room and refuses another occupant | passed | passed | PASS CONTROL | existing control | N/A — passed | 165.8020 |
| refuses a Hall resident entering a full Mansion with an unused Bedroom | passed | passed | PASS CONTROL | existing control | N/A — passed | 60.1673 |
| transfers one of 100 residents and refuses commands against a 101-NPC roster | passed | passed | PASS CONTROL | existing control | N/A — passed | 741.7014 |
| recruits into the first available furnished Mansion bed and keeps the existing payload | passed | passed | PASS CONTROL | existing control | N/A — passed | 55.0556 |
| processes a loaded died departure when resolving the week | passed | passed | PASS CONTROL | existing control | N/A — passed | 64.4610 |
| admits a loaded Concubine entering the Master Suite through either move command | passed | passed | PASS CONTROL | existing control | N/A — passed | 114.1604 |
| E2A_MANSION a failed entry is atomic and a successful entry clears the pending plan and choice | failed | failed | INTENDED TARGET FAILURE | 169 | mansion-command.test.ts:169 | 78.9598 |

## packages/simulation/src/__tests__/npc-interaction-simple.test.ts

| Test | Expected | Actual | Classification | Expected line | Failing assertion | Duration ms |
|---|---|---|---|---|---|---|
| Talk spends one point and changes exactly familiarity3 trust2 | passed | passed | PASS CONTROL | existing control | N/A — passed | 267.4649 |
| Gift consumes exactly the selected single storage item at each shipped rarity | passed | passed | PASS CONTROL | existing control | N/A — passed | 479.6517 |
| Praise meets recognition and applies respect3 mind-2 | passed | passed | PASS CONTROL | existing control | N/A — passed | 52.6561 |
| Discipline changes fear5 resentment4 obedience3 mind2 | passed | passed | PASS CONTROL | existing control | N/A — passed | 53.2856 |
| clamps every affected stat at both legal endpoints | passed | passed | PASS CONTROL | existing control | N/A — passed | 406.4114 |
| scales greedy Talk and Gift at strength0 50 100 | passed | passed | PASS CONTROL | existing control | N/A — passed | 289.7693 |
| scales tenderness and proud with one final truncation | passed | passed | PASS CONTROL | existing control | N/A — passed | 308.9486 |
| Order rest suppresses post once and applies rest5 plus scaled extra15 at End Week | passed | passed | PASS CONTROL | existing control | N/A — passed | 637.4749 |
| a sixth action fails without changing any serialized byte | passed | passed | PASS CONTROL | existing control | N/A — passed | 106.1414 |
| Player Training Yard join spends one point and leaving refunds none | passed | passed | PASS CONTROL | existing control | N/A — passed | 307.8265 |
| a valid imported full log cannot refill through clear rejoin or reload | passed | passed | PASS CONTROL | existing control | N/A — passed | 132.9686 |
| reports exact NPC actions and omits interactions on an empty or training-only week | passed | passed | PASS CONTROL | existing control | N/A — passed | 115.7591 |
| records one safe history increment and one recent line per completed action | passed | passed | PASS CONTROL | existing control | N/A — passed | 154.3383 |
| refuses stale revision and invalid payload atomically | passed | passed | PASS CONTROL | existing control | N/A — passed | 391.6692 |
| preserves deterministic complete End Week for 100 NPCs across60 weeks | failed | failed | INTENDED TARGET FAILURE | 440 | npc-interaction-simple.test.ts:440 | 3462.3501 |
| ANSWER_NOTICE on an imported request follows C2 choice rules atomically | passed | passed | PASS CONTROL | existing control | N/A — passed | 157.8816 |
| AstraP1: Order rest recovers an exhausted posted NPC exactly once | passed | passed | PASS CONTROL | existing control | N/A — passed | 66.4815 |
| AstraP2: Talk truncates imported fractional familiarity to an integer | passed | passed | PASS CONTROL | existing control | N/A — passed | 20.0278 |
| control: an empty week already omits the interactions property entirely | passed | passed | PASS CONTROL | existing control | N/A — passed | 18.0911 |

## packages/simulation/src/__tests__/npc-interaction-week.test.ts

| Test | Expected | Actual | Classification | Expected line | Failing assertion | Duration ms |
|---|---|---|---|---|---|---|
| Seek Player can ask below the old Arousal and affection edges | passed | passed | PASS CONTROL | existing control | N/A — passed | 809.9207 |
| request cap uses descending Seek Player score then ordinal id | failed | failed | INTENDED TARGET FAILURE | 38 | npc-interaction-week.test.ts:38 | 120.9756 |
| another notice prevents a new request | passed | passed | PASS CONTROL | existing control | N/A — passed | 88.2328 |
| request acceptance is no-roll Intimacy with one point | passed | passed | PASS CONTROL | existing control | N/A — passed | 725.0164 |
| decline and expiry scale impatient toward zero | passed | passed | PASS CONTROL | existing control | N/A — passed | 205.8778 |
| term end replaces request without an expiry penalty | passed | passed | PASS CONTROL | existing control | N/A — passed | 98.7604 |
| lifelong offer takes priority over an open request | passed | passed | PASS CONTROL | existing control | N/A — passed | 68.8407 |
| jealousy uses eligibility halving cap and decay exactly | passed | passed | PASS CONTROL | existing control | N/A — passed | 422.5655 |
| jealous scaling follows the approved base-cap order | passed | passed | PASS CONTROL | existing control | N/A — passed | 306.6145 |
| attention outcomes and departed history have explicit meaning | passed | passed | PASS CONTROL | existing control | N/A — passed | 330.6076 |
| neglect resets only for completed attention | passed | passed | PASS CONTROL | existing control | N/A — passed | 768.4003 |
| End Week accepts pending before attention and report reset | passed | passed | PASS CONTROL | existing control | N/A — passed | 55.3021 |
| an orphan or departing pending target never blocks End Week | passed | passed | PASS CONTROL | existing control | N/A — passed | 114.5643 |
| lazy work uses shipped scaled values before rounding | passed | passed | PASS CONTROL | existing control | N/A — passed | 51.1561 |
| renewing a servant resets exactly the forced term counter | passed | passed | PASS CONTROL | existing control | N/A — passed | 141.5506 |
| forced renewal threshold is one versus two at term end | passed | passed | PASS CONTROL | existing control | N/A — passed | 98.0887 |
| lazy exhaustion reaches the household stress-hit term gate | passed | passed | PASS CONTROL | existing control | N/A — passed | 29.3365 |
| term end removes training before Mansion reads a request holder | passed | passed | PASS CONTROL | existing control | N/A — passed | 110.1262 |
| forced departure reaches closing Mansion roster and equipment | passed | passed | PASS CONTROL | existing control | N/A — passed | 38.4486 |
| departure filtering precedes request and neglect processing | passed | passed | PASS CONTROL | existing control | N/A — passed | 33.1510 |
| rest recovery does not replay household updates | passed | passed | PASS CONTROL | existing control | N/A — passed | 64.8348 |
| ordered rest recovers once and merges report ids | passed | passed | PASS CONTROL | existing control | N/A — passed | 73.9489 |
| Order rest then unassign retains relief and clears the flag | passed | passed | PASS CONTROL | existing control | N/A — passed | 52.5907 |
| rest recovery feeds the later Bedroom Stress effect | passed | passed | PASS CONTROL | existing control | N/A — passed | 63.2393 |
| request expiry precedes Mansion light-role eighty check | passed | passed | PASS CONTROL | existing control | N/A — passed | 41.1535 |
| intent selection precedes Bedroom affection gain | passed | passed | PASS CONTROL | existing control | N/A — passed | 55.3275 |
| neglect overflow refuses the whole week atomically | passed | passed | PASS CONTROL | existing control | N/A — passed | 30.4997 |
| an unanswered lifelong offer can yield a request after cooldown stamp | passed | passed | PASS CONTROL | existing control | N/A — passed | 21.4025 |
| an expired eligible request can reissue in the same week | passed | passed | PASS CONTROL | existing control | N/A — passed | 24.6395 |
| request notices preserve active Mansion roles and trainees | passed | passed | PASS CONTROL | existing control | N/A — passed | 37.2479 |
| lock clearing precedes next Planning and logs reserve training | passed | passed | PASS CONTROL | existing control | N/A — passed | 88.0931 |
| interaction reports omit only all-empty and freeze exact arrays | passed | passed | PASS CONTROL | existing control | N/A — passed | 117.6048 |
| complete C2 command replays preserve bytes and reports | passed | passed | PASS CONTROL | existing control | N/A — passed | 733.4793 |

## packages/simulation/src/__tests__/npc-ntr-week.test.ts

| Test | Expected | Actual | Classification | Expected line | Failing assertion | Duration ms |
|---|---|---|---|---|---|---|
| E2A_BASELINE zero gives complete main result bytes | passed | passed | PASS CONTROL | 86 | N/A — passed | 400.1768 |
| E2A_BASELINE mansion gives complete main result bytes | passed | passed | PASS CONTROL | 86 | N/A — passed | 249.5744 |
| E2A_BASELINE hall-39 gives complete main result bytes | passed | passed | PASS CONTROL | 86 | N/A — passed | 180.3777 |
| E2A_BASELINE mixed gives complete main result bytes | passed | passed | PASS CONTROL | 86 | N/A — passed | 187.9193 |
| E2A_TIER Live 0 is pure | failed | failed | INTENDED TARGET FAILURE | 24 | npc-ntr-week.test.ts:24 | 27.2325 |
| E2A_TIER Live 24 is pure | failed | failed | INTENDED TARGET FAILURE | 24 | npc-ntr-week.test.ts:24 | 2.5496 |
| E2A_TIER Live 25 is curious | failed | failed | INTENDED TARGET FAILURE | 24 | npc-ntr-week.test.ts:24 | 2.4678 |
| E2A_TIER Live 49 is curious | failed | failed | INTENDED TARGET FAILURE | 24 | npc-ntr-week.test.ts:24 | 1.8826 |
| E2A_TIER Live 50 is willing | failed | failed | INTENDED TARGET FAILURE | 24 | npc-ntr-week.test.ts:24 | 3.4232 |
| E2A_TIER Live 74 is willing | failed | failed | INTENDED TARGET FAILURE | 24 | npc-ntr-week.test.ts:24 | 3.7387 |
| E2A_TIER Live 75 is corrupted | failed | failed | INTENDED TARGET FAILURE | 24 | npc-ntr-week.test.ts:24 | 1.5791 |
| E2A_TIER Live 100 is corrupted | failed | failed | INTENDED TARGET FAILURE | 24 | npc-ntr-week.test.ts:24 | 1.6127 |
| E2A_LEVEL uses the highest lane and ordinal lane order for ties | failed | failed | INTENDED TARGET FAILURE | 24 | npc-ntr-week.test.ts:24 | 32.9909 |
| E2A_GATE Hall bond 39/39 gives false | failed | failed | INTENDED TARGET FAILURE | 24 | npc-ntr-week.test.ts:24 | 16.9640 |
| E2A_GATE Hall bond 39/40 gives false | failed | failed | INTENDED TARGET FAILURE | 24 | npc-ntr-week.test.ts:24 | 12.2274 |
| E2A_GATE Hall bond 40/40 gives true | failed | failed | INTENDED TARGET FAILURE | 24 | npc-ntr-week.test.ts:24 | 8.9239 |
| E2A_GATE Hall bond 40/41 gives true | failed | failed | INTENDED TARGET FAILURE | 24 | npc-ntr-week.test.ts:24 | 12.0464 |
| E2A_GATE Mansion closes even at bond 100 | failed | failed | INTENDED TARGET FAILURE | 24 | npc-ntr-week.test.ts:24 | 10.8599 |
| E2A_CHANCE tier Live 0 uses exact arithmetic and cap | failed | failed | INTENDED TARGET FAILURE | 24 | npc-ntr-week.test.ts:24 | 10.0687 |
| E2A_CHANCE tier Live 25 uses exact arithmetic and cap | failed | failed | INTENDED TARGET FAILURE | 24 | npc-ntr-week.test.ts:24 | 10.6560 |
| E2A_CHANCE tier Live 75 uses exact arithmetic and cap | failed | failed | INTENDED TARGET FAILURE | 24 | npc-ntr-week.test.ts:24 | 10.1705 |
| E2A_CLOSED gate settles only Live and leaves full legacy body and report bytes | failed | failed | INTENDED TARGET FAILURE | 44 | npc-ntr-week.test.ts:44 | 21.6090 |
| E2A_CLOSED expired bond cancels the pending plan and choice without a gain | failed | failed | INTENDED TARGET FAILURE | 44 | npc-ntr-week.test.ts:44 | 16.5498 |
| E2A_SETTLE no event settles every lane by two without lowering Core | failed | failed | INTENDED TARGET FAILURE | 44 | npc-ntr-week.test.ts:44 | 16.0228 |
| E2A_PLAN chance edge 0.099999 plans true | failed | failed | INTENDED TARGET FAILURE | 44 | npc-ntr-week.test.ts:44 | 17.9041 |
| E2A_PLAN chance edge 0.1 plans false | failed | failed | INTENDED TARGET FAILURE | 44 | npc-ntr-week.test.ts:44 | 19.4661 |
| E2A_PLAN Pure reserves five draws and picks harassment part at 0 | failed | failed | INTENDED TARGET FAILURE | 44 | npc-ntr-week.test.ts:44 | 14.7307 |
| E2A_PLAN Pure reserves five draws and picks harassment part at 0.25 | failed | failed | INTENDED TARGET FAILURE | 44 | npc-ntr-week.test.ts:44 | 13.9143 |
| E2A_PLAN Pure reserves five draws and picks harassment part at 0.5 | failed | failed | INTENDED TARGET FAILURE | 44 | npc-ntr-week.test.ts:44 | 13.9463 |
| E2A_PLAN Pure reserves five draws and picks harassment part at 0.75 | failed | failed | INTENDED TARGET FAILURE | 44 | npc-ntr-week.test.ts:44 | 21.5016 |
| E2A_PLAN Live 25 kind edge 0.499999 is encounter | failed | failed | INTENDED TARGET FAILURE | 44 | npc-ntr-week.test.ts:44 | 16.7661 |
| E2A_PLAN Live 25 kind edge 0.5 is harassment | failed | failed | INTENDED TARGET FAILURE | 44 | npc-ntr-week.test.ts:44 | 23.6861 |
| E2A_PLAN Live 50 kind edge 0.699999 is encounter | failed | failed | INTENDED TARGET FAILURE | 44 | npc-ntr-week.test.ts:44 | 23.2284 |
| E2A_PLAN Live 50 kind edge 0.7 is harassment | failed | failed | INTENDED TARGET FAILURE | 44 | npc-ntr-week.test.ts:44 | 13.7204 |
| E2A_PLAN Live 75 kind edge 0.849999 is encounter | failed | failed | INTENDED TARGET FAILURE | 44 | npc-ntr-week.test.ts:44 | 13.8779 |
| E2A_PLAN Live 75 kind edge 0.85 is harassment | failed | failed | INTENDED TARGET FAILURE | 44 | npc-ntr-week.test.ts:44 | 20.7428 |
| E2A_PLAN Live plus ten lane weighting at 0 selects strangers | failed | failed | INTENDED TARGET FAILURE | 44 | npc-ntr-week.test.ts:44 | 24.0443 |
| E2A_PLAN Live plus ten lane weighting at 0.08333333333333333 selects r1 | failed | failed | INTENDED TARGET FAILURE | 44 | npc-ntr-week.test.ts:44 | 29.6179 |
| E2A_PLAN Live plus ten lane weighting at 0.4166666666666667 selects r2 | failed | failed | INTENDED TARGET FAILURE | 44 | npc-ntr-week.test.ts:44 | 21.8755 |
| E2A_PLAN Live plus ten lane weighting at 0.999999 selects r2 | failed | failed | INTENDED TARGET FAILURE | 44 | npc-ntr-week.test.ts:44 | 31.7279 |
| E2A_PLAN preserves a future event and choice without early resolution or duplicate warning | failed | failed | INTENDED TARGET FAILURE | 44 | npc-ntr-week.test.ts:44 | 27.3426 |
| E2A_WARNING uses the actual post name, never a selected regular name | failed | failed | INTENDED TARGET FAILURE | 44 | npc-ntr-week.test.ts:44 | 26.2880 |
| E2A_REGULAR familiar-face edge 0.299999 creates true | failed | failed | SETUP FAILURE - HOLD | 44 | npc-ntr-week.test.ts:39 | 16.4978 |
| E2A_REGULAR familiar-face edge 0.3 creates false | failed | failed | SETUP FAILURE - HOLD | 44 | npc-ntr-week.test.ts:39 | 15.7668 |
| E2A_REGULAR caps named men at three without replacing their records or history | failed | failed | INTENDED TARGET FAILURE | 44 | npc-ntr-week.test.ts:44 | 16.2400 |
| E2A_HARASS mouth writes kissing once with the cheating sum | failed | failed | INTENDED TARGET FAILURE | 44 | npc-ntr-week.test.ts:44 | 23.6833 |
| E2A_HARASS breast writes groped once with the cheating sum | failed | failed | INTENDED TARGET FAILURE | 44 | npc-ntr-week.test.ts:44 | 25.9595 |
| E2A_HARASS vagina writes groped once with the cheating sum | failed | failed | INTENDED TARGET FAILURE | 44 | npc-ntr-week.test.ts:44 | 19.1504 |
| E2A_HARASS ass writes groped once with the cheating sum | failed | failed | INTENDED TARGET FAILURE | 44 | npc-ntr-week.test.ts:44 | 24.4298 |
| E2A_HARASS bond 80 neglected 3 gains Live 4 | failed | failed | INTENDED TARGET FAILURE | 44 | npc-ntr-week.test.ts:44 | 17.6259 |
| E2A_HARASS bond 80 neglected 4 gains Live 6 | failed | failed | INTENDED TARGET FAILURE | 44 | npc-ntr-week.test.ts:44 | 19.6207 |
| E2A_HARASS bond 60 neglected 5 gains Live 4 | failed | failed | INTENDED TARGET FAILURE | 44 | npc-ntr-week.test.ts:44 | 19.9568 |
| E2A_HARASS bond 60 neglected 6 gains Live 6 | failed | failed | INTENDED TARGET FAILURE | 44 | npc-ntr-week.test.ts:44 | 17.6455 |
| E2A_HARASS bond 40 neglected 9 gains Live 4 | failed | failed | INTENDED TARGET FAILURE | 44 | npc-ntr-week.test.ts:44 | 16.2231 |
| E2A_HARASS bond 40 neglected 10 gains Live 6 | failed | failed | INTENDED TARGET FAILURE | 44 | npc-ntr-week.test.ts:44 | 16.1347 |
| E2A_HARASS clamps stats and lane values and does not add Pure stress at Curious | failed | failed | INTENDED TARGET FAILURE | 44 | npc-ntr-week.test.ts:44 | 21.1351 |
| E2A_ENCOUNTER hand writes handjob and exact Leave outcomes | failed | failed | INTENDED TARGET FAILURE | 44 | npc-ntr-week.test.ts:44 | 25.9683 |
| E2A_ENCOUNTER mouth writes oral and exact Leave outcomes | failed | failed | INTENDED TARGET FAILURE | 44 | npc-ntr-week.test.ts:44 | 25.8220 |
| E2A_ENCOUNTER breast writes breastPlay and exact Leave outcomes | failed | failed | INTENDED TARGET FAILURE | 44 | npc-ntr-week.test.ts:44 | 34.6550 |
| E2A_ENCOUNTER vagina writes sex and exact Leave outcomes | failed | failed | INTENDED TARGET FAILURE | 44 | npc-ntr-week.test.ts:44 | 40.2284 |
| E2A_ENCOUNTER ass writes anal and exact Leave outcomes | failed | failed | INTENDED TARGET FAILURE | 44 | npc-ntr-week.test.ts:44 | 33.6378 |
| E2A_EXTRA mouth oral swallow edge 0.299999 creates true | failed | failed | INTENDED TARGET FAILURE | 44 | npc-ntr-week.test.ts:44 | 35.1530 |
| E2A_EXTRA mouth oral swallow edge 0.3 creates false | failed | failed | INTENDED TARGET FAILURE | 44 | npc-ntr-week.test.ts:44 | 30.2394 |
| E2A_EXTRA vagina sex creampie edge 0.299999 creates true | failed | failed | INTENDED TARGET FAILURE | 44 | npc-ntr-week.test.ts:44 | 33.2029 |
| E2A_EXTRA vagina sex creampie edge 0.3 creates false | failed | failed | INTENDED TARGET FAILURE | 44 | npc-ntr-week.test.ts:44 | 23.4620 |
| E2A_DARK four encounters cap city corruption gain at three per week | failed | failed | INTENDED TARGET FAILURE | 44 | npc-ntr-week.test.ts:44 | 33.3902 |
| E2A_SHARED approved harassment raises Sharing and the shared body bucket | failed | failed | INTENDED TARGET FAILURE | 44 | npc-ntr-week.test.ts:44 | 29.6287 |
| E2A_SHARED approved encounter raises Sharing and the shared body bucket | failed | failed | INTENDED TARGET FAILURE | 44 | npc-ntr-week.test.ts:44 | 26.9338 |
| E2A_DETERMINISM reload and reversed roster storage preserve complete state and ordinal warnings | failed | failed | INTENDED TARGET FAILURE | 44 | npc-ntr-week.test.ts:44 | 90.0817 |
| E2A_STREAMS NTR cannot move existing seeded random cursors | failed | failed | INTENDED TARGET FAILURE | 44 | npc-ntr-week.test.ts:44 | 29.9418 |
| E2A_PUBLIC End Week resolves a due plan and preserves the input with independently owned nested records | failed | failed | INTENDED TARGET FAILURE | 229 | npc-ntr-week.test.ts:229 | 59.6281 |
| E2A_REGULAR post uses Slum weights multiplied by city class population | failed | failed | INTENDED TARGET FAILURE | 44 | npc-ntr-week.test.ts:44 | 30.4080 |
| E2A_REGULAR with 1 existing men adds a successor without reusing a name | failed | failed | SETUP FAILURE - HOLD | 44 | npc-ntr-week.test.ts:39 | 20.6848 |
| E2A_REGULAR with 2 existing men adds a successor without reusing a name | failed | failed | SETUP FAILURE - HOLD | 44 | npc-ntr-week.test.ts:39 | 19.5501 |
| E2A_PLAN produces one next-week plan per NPC and ordinal warnings without reordering storage | failed | failed | INTENDED TARGET FAILURE | 44 | npc-ntr-week.test.ts:44 | 27.1424 |
| E2A_VENUE Brothel built false draw 0 selects tavern | failed | failed | INTENDED TARGET FAILURE | 44 | npc-ntr-week.test.ts:44 | 22.5581 |
| E2A_VENUE Brothel built false draw 0.499999 selects tavern | failed | failed | INTENDED TARGET FAILURE | 44 | npc-ntr-week.test.ts:44 | 23.8263 |
| E2A_VENUE Brothel built false draw 0.5 selects slum | failed | failed | INTENDED TARGET FAILURE | 44 | npc-ntr-week.test.ts:44 | 24.0775 |
| E2A_VENUE Brothel built true draw 0 selects tavern | failed | failed | INTENDED TARGET FAILURE | 44 | npc-ntr-week.test.ts:44 | 22.8667 |
| E2A_VENUE Brothel built true draw 0.3333333333333333 selects brothel | failed | failed | INTENDED TARGET FAILURE | 44 | npc-ntr-week.test.ts:44 | 21.7564 |
| E2A_VENUE Brothel built true draw 0.6666666666666666 selects slum | failed | failed | INTENDED TARGET FAILURE | 44 | npc-ntr-week.test.ts:44 | 24.1604 |
| E2A_RELOAD a real seeded next-week plan repeats after a codec reload | failed | failed | INTENDED TARGET FAILURE | 44 | npc-ntr-week.test.ts:44 | 48.5467 |

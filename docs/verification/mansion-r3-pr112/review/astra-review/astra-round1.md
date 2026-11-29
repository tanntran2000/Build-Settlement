# Mansion R3 independent review, round 1

**FAIL.** Three P2 defects affect a household command, portable save validation and the Planning forecast. One P3 finding concerns the regression suite. Counts are P0 0, P1 0, P2 3, P3 1.

Reviewed by Astra 6.2 on 2026-11-29. The first Git check confirmed `HEAD` and `origin/feat/mansion-needs` at `a47773e4ca7f01e3e61f3f33512e227d4e281361`, tree `dffc95743124881560bb4133089cd6cb5143d4f0`. The base is `ac47c9cb9957e37a8e0cb2466b54fbf79a8c57fb`, tree `1b9a6b1a892f188400379539a1806c31b90dc0d7`. The six commits in order are `f4fb514`, `1dbe2f9`, `0a1b254`, `d205bdf`, `5c517bd`, `a47773e`. The diff covers 43 files, +997/−158.

## Findings

### F1 · P2 · A renewed Suite resident cannot accept her lifelong offer

`packages/core/src/mansion/invariants.ts:69` permits a roleless Suite incumbent only while her status is `servant`. The ordinary lifelong acceptance changes that status and preserves her bed and role. Validation then rejects the entire command. A player can encounter this by following the renewal flow in correction 11, decision 2A.

**Command evidence.** Starting with a Suite Concubine, one week of contract, and 100 affection and obedience, End Week and Next Week produced a W3 renewal notice with zero weeks left and a null role. Renew gave her a 20-week contract. The next close produced a W4 lifelong notice in the same bed, with 19 weeks left. Portable export and import succeeded at that point. `ANSWER_NOTICE` with `choice: 'accept'` returned `EXECUTION_ERROR`. The read-only probe exited 0 after confirming the refusal. The transition is at `packages/simulation/src/household-week.ts:121`. Acceptance should succeed atomically and produce a portable checkpoint while fresh Suite entry still requires an active intimate role.

### F2 · P2 · The portable codec accepts two Wife deaths in one week

`packages/core/src/trial/acquisition-replay.ts:136` applies the imported-identity fallback independently to each departure. Two different absent identities can both satisfy it. Only one Wife can hold the role and only one fatal assassination can occur on the close that creates this week's ledger. The accepted history therefore cannot arise from the death-save command path.

**Codec evidence.** In memory, starting from the W6 `life-5-weeks.json` fixture with an empty roster and acquisition ledger, the probe set the acquisition week to 6 and supplied two distinct custom `died` entries. Both `deserializeCharacterLifeSave` and the subsequent `serializeCharacterLifeSave` succeeded, exit 0. The correction 11 decision 5A exception needs a ledger-level limit on rollover deaths. Preserve the demonstrated single imported Wife round trip and the existing sold/released proof.

### F3 · P2 · Planning displays the wrong Security and Authority targets after grace

`packages/ui/src/society-view.ts:154` calculates the displayed targets without opening stress. `packages/ui/src/CharacterLifeShell.svelte:176` renders those targets next to the live Order values. The dispatcher offsets Security and Authority at `packages/simulation/src/order-week.ts:40` and `:56`. This gives the player a misleading prediction precisely when the penalty takes effect.

**Matched-state evidence.** A read-only Node probe created a seed-42 Character Life session, set `graceEndsWeek = 1`, and compared the values supplied to the Planning view with the resulting End Week report. Only the opening stress changed between runs. Both commands succeeded and the probe exited 0.

| Opening stress | Planning targets, Security / Crime / Authority | End Week targets, same order |
|---:|---|---|
| 40 | 10 / 0 / 40 | 10 / 0 / 40 |
| 100 | 10 / 0 / 40 | 0 / 0 / 30 |

Use the same closing-week grace condition and target offset in the Character Life forecast. The control at 40 and the city-only forecast should keep their current values.

### F4 · P3 · Several Step 0 boundary cases lack dispatch-level regression tests

At `packages/simulation/src/__tests__/mansion-needs-week.test.ts:113`, the Tavern table covers full staffing, partial staffing and disabled operation. It omits the fully staffed, unfunded case and the combined Tavern plus active-role affection boundary at 79/80. The unit test at `packages/core/src/mansion/__tests__/needs.test.ts:46` supplies the precomputed role count, so it cannot catch an error in deriving that count. The Order tests likewise stop before a stress-driven safe-Money or chase threshold. At `packages/simulation/src/__tests__/mansion-intimate-roles.test.ts:224`, the fatal case ends after validating the first saved close. The wound case at line 244 does not exercise a second fatal result with the Wife gone. Step 0 §14 specifies these cases, and Review Focus 4 explicitly includes the second fatal result. Existing unit, calibration and smoke totals do not establish those particular transitions.

## Acceptance checks

| Area | Evidence at the reviewed head |
|---|---|
| Scope and approved bytes | Compared all paths with the R3 allowlist and Step 0 §13. Rebuilt all twelve correction 11 substitutions on base Git blobs and compared the entire resulting files with HEAD. Independently reproduced the single line-30 correction 13 substitution and hashed the complete golden to `2c3283692ee64aa66910c6687050f24e6fa5dc7c9b7e30b1f33069f83d42fbf1`. These account for all modified pre-existing tests and fixtures. `existing-expectations.diff` matches the Git diff for the correction 11 paths. |
| Protected tests and persistence | All 121 persistence hashes match. All four listed digest spans and 114 protected assertion spans survive. The golden generator, full comparison, timeout settings and Hospital-upkeep mutation guard have identical Git blobs. Reviewed the test additions and substitutions for case removal, partial matchers, skips and new timeouts. No version, migration or dependency change. Git diff whitespace check and the byte checks exited 0. |
| Needs and Order | New Game and v14 upgrade use eight protected closes. Relief applies throughout grace. Afterward, Arousal gains 35 plus the Lust-decile term before relief and clamping. The Lust requirement caps at 10, points are 1/2/3, and the Arousal stress contribution uses the floored proportion of the clamped result with maximum 10. Lust is preserved, including supported imported values. Opening stress 39/40/46/100 maps to 0/0/1/10. Targets receive the offset before drift. At zero the order, crime-event and closing balances have byte comparisons against the city-only control. |
| Downstream Order readers | Crime target sees drifted Security. Theft, tension, satisfaction and Authority follow Crime. Both the prepared crime event used in the funding quote and the ordinary event path read the updated axes for event probability, foil and fatal eligibility. Law promises, crisis, the Authority streak, NPC life and the final report read the subsequent Authority. Safe Money, robbery excess/chance and chase use live Security. Levy uses income and available Gold. Tax and arrivals consume opening Authority at the following close. F3 affects the Planning display. |
| Reports and UI | After `authority`, the transient Mansion report appends stress and arousal before/after, Lust, requirement, points and grace in the approved order. Steward reserves Household upkeep, Mansion and Needs, then fills its four rows in loss → gain → muted order. City-only omits Mansion and Needs. Homes shows live totals and grace. The role picker and Suite refusal use shared rules and English mechanics-only copy. Reviewed the 1280/1600 browser specs, including Tab from Description, keyboard promotion and export confirmation. The NPC validator requires female adults, including age at the current week. |
| Household commands and rooms | Checked source role, four-Concubine cap, single Wife, affection 80 and two expert parts, precedence and refusal atomicity. Promotion clears a servant Wife's wage contract and notice in the same command. Entry checks active intimate status and bed capacity. A pending role frees the cap, while renewal preserves the Suite bed. Staff assignment in the Suite is refused. Sell/release remove the record, Hall moves clear its Mansion assignment, and contract end clears the role. F1 affects the later status change. Paid Dungeon relief accrues once per room per week and its NPC effects apply only to active intimate residents. |
| Wife save and invariants | The Wife intercepts the existing fatal branch without another draw. Wounds, including lethal wounds, follow their existing path. The success path removes the aligned NPC/profile, settles equipment, gives exactly +20 health capped at 100, and reserves the name before offers are drawn. The Captain and crime summary share the death line. The focused `mansion-intimate-roles.test.ts` run passed 19/19, exit 0, including reload equality, health 53 → 73 and 95 → 100. F2 concerns the reader's negative case. Core/simulation stay free of UI imports, UI changes dispatch commands, and costs, clamping and seeded draws preserve the existing LAW-02–04 boundaries. |
| Calibration | Re-ran `runMansionCalibration()` from the target source. The full result, including commands and 720 weekly observations, matched `delivery/correction-12/calibration-retune-2.json`, exit 0. All 18 cells completed. All six Good cells reached Fucktoy at W8 and Concubine at W20, with a W9–40 maximum stress of 3. All six Bad cells had no intimate roles and first reached stress 40 at W12. First unpaid was W9 Normal and W18 Easy. None closed at zero Gold through W40. The recorded 5% levy series met all six targets, reaching 15 Money at W12 Normal and W6 Easy. Final TRIAL amounts use the existing catalog validator. |
| Performance | Recomputed statistics from the existing raw samples, exit 0. Across 16 paired blocks × 24 dispatches per side, Normal median/p95 shifts were +0.7649/+4.8324 ms and Easy +0.4362/+1.3822 ms. The isolated median was 0.0046 ms on each difficulty across 20,000 observations each, within 0.05 ms. The profile records 116 matched clone calls and payload digests, 400 NPC rows and 300 profile rows validated, equal event branches, and zero stress penalty on both fixtures. Inclusive Mansion terms moved +0.0189/+0.0209 ms and the Mansion week +0.0062/+0.0114 ms. The larger Normal p95 shift remains unattributed. Review found no extra full-roster pass on the measured ordinary End Week path. Tân accepted the shift in correction 15, “Chấp nhận, đi tiếp”. R-026 stays open. |
| Builder evidence | Checked the head/tree header, command order, UTC intervals and exits in `delivery/R3.4/exact-head-gates-first.txt`. Gates 1–7 all exited 0. Gate 5 passed 154 architecture tests. Gate 6 passed 3,602 unit tests in 168 files. The log records `CI=1`, one smoke worker and 456 passes in 38.7 minutes, exit 0. Independently hashed all 341 manifest entries and compared coverage with the delivery directory. Each digest matched, the index is LF-only, and it excludes only itself. |

The spec, plan, Step 0 HOLD and byte inventory SHA-256 values matched their binding records. Sources are the reviewed Git objects, the [binding plan](../binding-plan-cce8176.md), the [Step 0 HOLD](../STEP0-HOLD.md), the [byte inventory](../STEP0-byte-inventory.json), the [delivery index](../delivery/README.md) and the [builder's full gate log](../delivery/R3.4/exact-head-gates-first.txt). Full gates and smoke are attributed to the builder. This review used source inspection, read-only probes, a focused Vitest run and the calibration replay. Browser specs and performance samples were examined offline.

## Changed-file ledger

All paths are relative to the verified worktree. Each row covers one path in the base-to-head diff.

| Path | Review result |
|---|---|
| `packages/core/src/data/mansion.json` | Validated TRIAL catalog. Checked the Suite and Dungeon level rows, role relief and final Concubine Arousal relief of 29. |
| `packages/core/src/index.ts` | Public export of the pure needs helper. |
| `packages/core/src/mansion/__tests__/needs.test.ts` | Lust deciles, penalty boundaries, grace, pressure and both clamps. The combined relief case receives an already-computed count. |
| `packages/core/src/mansion/effects.ts` | Opening paid/plain terms, integer fit and leadership, fixed regen and points, Accountant exclusion and room effect accumulation. |
| `packages/core/src/mansion/invariants.ts` | Suite occupancy and effective role caps. F1 applies at the status transition. |
| `packages/core/src/mansion/needs.ts` | Pure calculation of pressure and relief. Preserves Lust and training, floors decile, penalty and Arousal stress terms, and emits the ordered fields. |
| `packages/core/src/mansion/rules.ts` | Promotion precursors, caps, active-role predicate, five-bed admission and shared refusal text. |
| `packages/core/src/trial/acquisition-replay.ts` | Roster and offer proof. F2 identifies an impossible history accepted by the imported-death branch. |
| `packages/core/src/trial/types.ts` | Transient saved outcome and Wife identity on the crime report. |
| `packages/persistence/src/__tests__/fixtures/society-v15/life-5-weeks.json` | Correction 11 fixture. Reconstructed the complete committed bytes from the base projection. |
| `packages/persistence/src/__tests__/fixtures/society-v15/life-laws.json` | Correction 11 fixture. Reconstructed the complete committed bytes from the base projection. |
| `packages/simulation/src/__tests__/character-life-command.test.ts` | Approved two-close full-report and state parity substitution. |
| `packages/simulation/src/__tests__/fixtures/catalog-golden.json` | Correction 13 golden. Verified the complete Git blob by SHA-256 and the unchanged generator and mutation test. |
| `packages/simulation/src/__tests__/mansion-calibration.test.ts` | Synthetic weekly rows exercise role deadlines, stress misses and separate unpaid versus zero metrics. |
| `packages/simulation/src/__tests__/mansion-command.test.ts` | Two approved Suite substitutions. Both movement entry points retain exact expected results. |
| `packages/simulation/src/__tests__/mansion-intimate-roles.test.ts` | Promotion, refusal atomicity, Suite, notice, sale, release, Hall, regen, Dungeon, Wife leadership and portable fatal/wound cases. F1, F2 and F4 identify missing regression coverage. |
| `packages/simulation/src/__tests__/mansion-needs-week.test.ts` | Grace including the v14 upgrade, zero-penalty control, drift and recovery, and Tavern staffing. See F4. |
| `packages/simulation/src/__tests__/mansion-roles.test.ts` | Two approved substitutions for Wife assignment and the unknown-role diagnostic. |
| `packages/simulation/src/__tests__/mansion-week.test.ts` | Approved complete weekly Mansion oracle for paid and unpaid weeks. |
| `packages/simulation/src/__tests__/npc-acquisition.test.ts` | Approved complete acquisition report expectation for an early paid close. |
| `packages/simulation/src/__tests__/npc-life-week.test.ts` | Approved no-NPC next-state and report equality. |
| `packages/simulation/src/character-life-command.ts` | Uses opening stress, detaches the Wife and aligned profile, settles gear, refreshes closing terms on roster changes and writes the departure before returning. |
| `packages/simulation/src/crime-week.ts` | The existing successful fatal roll selects the save or the ordinary fall. Wounds keep their existing path and draws. |
| `packages/simulation/src/mansion-command.ts` | SET_ROLE validates before writing to the clone and atomically converts a servant Wife to lifelong. |
| `packages/simulation/src/mansion-week.ts` | Applies funded room terms, counts closing active roles, updates Player needs and appends the transient report. |
| `packages/simulation/src/npc-acquisition.ts` | Inserts the departure in the new acquisition week before selecting names, including the no-source case. |
| `packages/simulation/src/order-week.ts` | Applies both offsets at their targets. Crime sees drifted Security and Authority uses the resulting Security and Crime. |
| `packages/simulation/src/tile-trial-week.ts` | Threads the funded Tavern receipt, stress penalty and Wife identity through the existing weekly sequence. |
| `packages/ui/src/CharacterLifeCharacters.svelte` | Widens the dispatch callback to all Mansion roles. State comes from the successful command. |
| `packages/ui/src/CharacterLifeCity.svelte` | Passes the Player to the Mansion view and mounts the Needs panel in Homes. |
| `packages/ui/src/NeedsPanel.svelte` | Displays live Stress, Lust, Arousal, points, requirement and remaining grace in English. |
| `packages/ui/src/RolePicker.svelte` | Uses shared effective role and refusal data, native select, label, disabled options and command callback. |
| `packages/ui/src/TileManagement.svelte` | Passes the current Player down to the City view. |
| `packages/ui/src/__tests__/mansion-needs-view.test.ts` | Checks the whole crowded four-row Steward list and the city-only control. |
| `packages/ui/src/__tests__/mansion-roles-view.test.ts` | Approved full picker-option list with the promotion options and refusal copy. |
| `packages/ui/src/__tests__/mansion-view.test.ts` | Only the approved Suite refusal on line 30 changed. |
| `packages/ui/src/items-view.ts` | Planning health line includes one regen per active Mansion Concubine. |
| `packages/ui/src/mansion-view.ts` | Computes active-role points and shared Lust requirement, and supplies promotion and Suite reasons. |
| `packages/ui/src/report-letters.ts` | Reserves Household upkeep, Mansion and Needs within four rows. Preserves loss, gain, muted selection and renders the Wife outcome. |
| `packages/ui/src/society-view.ts` | Shares the exact Wife-save text with the Captain. F3 concerns the Order forecast in this file. |
| `scripts/mansion-calibration.ts` | Drives seeded routes through commands and scores each weekly close and the levy pace. |
| `tests/e2e/character-life-navigation.helpers.ts` | Approved anchored parser for the visible Needs row. Keeps the pre-existing complete report equality. |
| `tests/e2e/mansion-needs.spec.ts` | At both viewport widths, verifies live needs and grace, disabled Wife copy, Tab from Description and keyboard promotions confirmed by export. |

VERDICT: FAIL

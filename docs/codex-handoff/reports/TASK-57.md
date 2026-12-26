# TASK-57 · Independent G4 re-review · PR #166 · Lipstick L2 fix-1

| Record | Value |
|---|---|
| Commit inspected detached, matching refs/pull/166/head | `bfaeeb0358a9911fb5a748533f72b24ea6144e18` |
| Tree | `dcb70ba5747ff58b506ff67d57416a405cb0e496` |
| Whole PR base | `7348716313c78b38fae2b462c83c3c0544944c2e` |
| TASK-56 head | `69040c5f698a060c97bb921d1b51b13f57aceda3` |
| Mailbox read | `14f784f435e868a714c05fbc9e42f063d451e1a4` |
| Run | 2026-12-26 UTC · GPT-6 Codex Cloud · T3 Claude on TUF resumed the TASK-56 thread · protocol v1.6 |
| Basis | TASK-56 review, fix-1 brief and delivery, approved L2 plan and spec at 279473fc (“Duyệt file và test L2”) |

## Results

| Check | Independent result at this head |
|---|---|
| P2 Lychee | Resolved. All nine dispatcher cases passed with reloads. At starting closeness 98, 99 and 100, results for zero / one / two wearers were 97 / 98 / 98, 98 / 99 / 99 and 99 / 100 / 100. |
| P3 imports | Resolved. The final core graph has exactly the nine cyclic modules on main. Neither new command code nor the lipstick rules add a cycle. |
| Gag parity | All eight focused controls passed. Checked 62 NPC wearables individually through live validation and save/reload. Every one agreed with isGagged. |
| Scope | Three commits b7842a94, ad02178f, bfaeeb03. Only lipstick-colours.test.ts, npc-bonds-week.ts and lipstick/rules.ts changed, +43 / −6. No existing assertion or tuning number changed. Whole PR 34 files, +991 / −32. Both git diff --check comparisons exited 0. |
| Focused execution | Six files, 129 cases passed in two Node runs, both exit 0. Colours 47, prints 14, blocking 23, lifecycle 4, scenes 37, guard 4. Prepared play completed 8 weeks and 116 steps with 12 Apply, 1 Bath and 1 Answer accepted. |
| Whole PR | Rechecked the TASK-56 review against the unchanged remainder and examined other weekly stat limits. No outstanding findings or additional P1/P2 defects found. |

## Verification details

**Bonds.** At `packages/simulation/src/npc-bonds-week.ts:99-107`, an existing bond now takes one clamp over starting closeness, drift and at most one bonus. New pairs receive only the bonus on top of starting closeness. Rivalry, pairing thresholds, events and random calls are untouched by fix-1. A separate runBondStep probe passed 1,525 cases, exit 0. It covered starting values 0–100, drift −1/+2/+3, first meetings, zero to two wearers, a gag and expired lipstick. Without a bonus the expression reduces to main's drift.

**Imports.** I read each revision from Git, removed type-only imports including the inline PopulationCohort type in weekly.ts, parsed runtime module dependencies with Node and checked reachability back to each source. Exit 0.

| Revision | Core modules | Runtime edges | Cyclic modules | Lipstick rules cyclic |
|---|---:|---:|---:|---|
| main | 85 | 312 | 9 | Absent |
| TASK-56 | 86 | 320 | 10 | Yes |
| TASK-57 | 86 | 319 | 9 | No |

The nine members are condition/{gear,outfit,rules}, interaction/rules, mansion/rules, trial/{items,recipes} and world/{npc-generator,npc-household}. Membership matches main exactly. The original L2 changes to condition/rules and interaction/rules remain. None of the nine changed during fix-1.

**Equipment.** `packages/core/src/lipstick/rules.ts:11-15` checks the owner's own key before reading mouth. Missing or inherited owner rows are ignored, including constructor. The sole mouth definition is mouth-gag. `packages/core/src/trial/items.ts:167-179` validates ownership, slot and definition. A custom prototype supplying an inherited mouth on an otherwise own equipment row would produce different helper answers, but the record check at `packages/core/src/domain/canonical-state.ts:21-34` excludes it. I confirmed both live validation and serialization reject that example. No saveable mismatch found.

**Weekly limits.** A separate runBodyStep probe passed 216 last-week comparisons, exit 0, covering Peach, Grape and Blackberry at 0, 1, 2, 98, 99 and 100, Mind 39/40/60, covered and uncovered, with and without a gag. The lipstick deltas apply to the settled outfit result. Grape suppresses downward drift. Long wear and Grape both raise Lust, just as an Encounter and Lychee both raise Live, so the intermediate upper clamp cannot discard an offsetting decrease.

I also reproduced zero Stress with Peach when Berserker expires. Both the control and Peach finish at 15. Peach acts at the zero floor during the closed week, then the potion charges 15 on expiry at `packages/simulation/src/npc-body-week.ts:119-135`. I treated those as distinct steps under L2 Decision 4 and the existing P6C End Week order (Decision 8 and C3), unlike the simultaneous terms of bond drift. The later Mansion effects likewise remain a separate settlement step. No change recommended.

## Limits

Vitest was unavailable and no dependencies were installed. I executed the six test files in memory with Node 24.22.3 TypeScript transformation, module resolution, Node assertion equivalents, an eager import for the Vite glob and the scene switch enabled only for scenes and guard. This checks the test bodies without verifying Vitest timing or bundling. The 6,155-unit result, timing and sameness measurements are TUF delivery evidence. I did not repeat the full gates, smoke or 500-seed bot, or certify CI. This verdict covers G4 only.

VERDICT: PASS

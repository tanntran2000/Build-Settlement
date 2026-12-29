# TASK-67 · Independent G4 review · PR #170 · P7-F F1

| Review metadata | Value |
|---|---|
| Inspected detached head | `9661b2f926af03709de13b7f0c6d66394d07bd20` |
| Tree | `35b3bc74ad157d0fde13cc5a1b5f8322ab7db118` |
| Base | `73ec00aa3d04655fdc469fd3f9075d0fc82344fc` |
| Mailbox read | `d5f217785c8fa3933db119e0500acff85ed1cca9` |
| Plan and spec | `d8fd3643040e6fe490c5c04b655bb9df7b31b02e`, F1 clarifications first |
| UTC date, model, launch | 2026-12-29 · GPT-6 Codex Cloud · T3 Claude on TUF, protocol v1.6 |

| Check | Independent evidence |
|---|---|
| Scope and test edits | Six commits, 164 files. `git diff --check 73ec00aa HEAD` exited 0. Compared with Step 0 §2, HOLD releases and browser brief. Five exact full-post messages, remaining resident, second Farm option and v14 projection agree. Only changed literal SHA-256 pin found in tests was the approved SOCIETY_TRIAL update. No dependency or CI changes. Test gaps below. |
| Leads and places | Seed 42, two Farm assignments, third refused. Unassign and release promoted the helper immediately. Replacement and depleted three-person Mine cleared all flags. Renewal departure alone emitted a new lead in these probes. Traced sale, Mansion moves, wife removal and husband return through roster settlement. Promotion uses raw skill then ascending ID. UI and command share freePostPlaces. |
| Bonuses and attendance | Traced all 16 catalog mappings, output, best Market, order targets, lead traits and craft steps. All eight rival graphs for technical 100/80/60 returned 14, 11, 13, 10, 13, 11, 13, 10. Parts clamp before the final division. Opening workedAt reaches the bond step, and the precomputed neighbour flags reach Stress. OutsideCity.svelte:26 still displays the first matching resident as allowed until F2. |
| Sameness and atomicity | Compared serialized command results with base after projecting out postLead and garrison and restoring ruleset 22. Seeds 1–40, 30 End Week / Next Week cycles each, initial Farm, Barracks and Watch House posts. 1,200 weeks matched including reports. POST_OCCUPIED, ALREADY_LEAD, STALE_COMMAND, NO_CITY_POST and UNKNOWN_NPC left input bytes unchanged. No added random stream or UI state mutation found. |
| Saves | All nine life checkpoints per version 14–23 agreed between file and records, 90 total. Helper before lead loaded. Both paths rejected v22 with either own field and v23 with zero leads, two leads, excess members or a Farm garrison. Two additional regressions below. |
| Garrison | With 8 workers, 3 soldiers and [1,1,1,0], severe raid draws 0 and 0.85 left 5 workers, 3 soldiers and [0,1,1,0]. Reducing free population to 30 and releasing workers left one soldier and no recruits. Both cities validated. Traced worker reduction, close, replace, upgrade and unpaid upkeep. |

## Findings

### P2 · Previously recoverable v22 saves fail in both formats

`packages/persistence/src/upgrade-v22.ts:39-44`, `packages/persistence/src/session-records.ts:232-233`, `packages/persistence/src/character-life-save.ts:68-78`

On main, create a seed-42 week-one Character Life session with NPC_TEST_KEYS via withNpcs. Set the first NPC's ntr.strayed to true and ntr.planned to `{week:1,kind:'harassment',laneId:'strangers',venue:'tavern',part:'hand',absent:false}`. Use the v22 file envelope and sessionToRecords. Main loads both and clears the recoverable plan. This head returns INCOMPATIBLE_SAVE for the file and rejects characters:npc_w1_guild_0 for records. The v22 branches bypass recoverV18NtrPlans and validate the historical part directly. This regression concerns the existing narrow recovery rule for a recognized part used with the wrong event kind.

Apply the same recovery to detached v22 inputs before strict validation in both paths. Preserve validation of every other field before clearing the plan and choice. Test both formats, a second malformed field, and unchanged source bytes.

### P2 · A single bad Mansion room identifies an innocent NPC

`packages/persistence/src/session-records.ts:257-258`, `packages/core/src/world/npc.ts:111-112`

Use the same three-NPC start, seedFixtureMansionBeds, and MOVE_NPC_HOME for npc_w1_guild_1 to estate-1, room-3. Round-trip the valid rows, then change only that NPC's stored household.room to room-999. Main reports characters:npc_w1_guild_1. This head reports characters:npc_w1_guild_0. The full roster check unconditionally blames the first sorted row. This violates check 6 even though loading fails safely.

Return the offending ID from Mansion validation or validate individual room references against a shared room index. Keep occupancy, lead and capacity checks on the complete roster. Assert the exact StoreRecordError.ref for a bad non-first row.

### P2 · The material test cannot catch duplicate team rolls

`packages/simulation/src/__tests__/post-teams.test.ts:103-118`

The fixture uses field-1, a Farm. The catalog has zero Farm materials, so tile-trial-week.ts:179-180 skips the draw. Both arrays stay empty even if the implementation enumerates each member separately. The steel path also requires a Mine. The existing exhaustion test assigns one NPC per site.

Use a level-two Mine with three workers at the post and a deterministic nonempty control. In a seed-1 week-one probe with ore-1, one and three posted NPCs each produced one iron row. Pin that row and a downstream draw, and verify that iterating members breaks the test. Also exercise the production neighbour path through End Week. Lines 151–153 exercise the fallback without context.neighbours, so dropping same-post flags from buildPostWork would escape that assertion.

### P3 · Record validation rebuilds city indexes per NPC

`packages/persistence/src/session-records.ts:230-233`, `packages/core/src/world/npc.ts:68-76,99-105`

Loading N current NPC rows invokes validNpcList on N singleton arrays and again on the roster. Each call filters all tiles for slots and maps all buildings. The v22 branch upgrades each growing prefix. Main already repeated prefix validation and home lookups. F1 retains repeated scans and adds the building map per row despite clarifications 8 and 10. The weekly team builder itself uses indexed lookups.

Prepare one city index for row checks and reuse it for the complete roster. Validate historical row shape without repeatedly upgrading the entire prefix. Count index builds on a 100-row load and retain helper-before-lead coverage.

## Limits

Node 24.22.3 source probes used in-memory TypeScript stripping, type-only import cleanup and workspace resolution. Completed comparison and focused probes exited 0, including the probes that printed the discrepancies above. No project dependencies were installed in the checkout, so I did not run Vitest, typecheck, lint, build or browser tests. Full smoke was excluded. I did not independently repeat the long guard-bot run, TUF timing, size or balance measurements, inspect CI or instrument every RNG call. The sameness comparison used one starting layout and the ordinary weekly commands. Other lifecycle paths were reviewed in source where no probe is listed. No merge or PR action.

VERDICT: FAIL

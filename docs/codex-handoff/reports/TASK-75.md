# TASK-75 · Independent G4 re-review of PR #172 · P7-G G1 fix-2

**FAIL.** Both TASK-74 findings are closed. Two other cases remain. A damaged bond can pass both loaders and block a paid return. In ordinary play, a pending refusal can turn three camp commands into internal validation errors.

I verified both the fetched PR ref and feat/camp-rules at `9b7267f297325fab4073f472a0743692857173a5`, tree `1ce2a0b7034395db0cbb03b3d5833787963646df`. This verdict covers the whole PR against main `1c407ef5fab1cb376277cdc62371ad4fa2e4dcab` (173 files, +2,367/−379). I used protocol v1.6, TASK-75, the TASK-74 response and fix-2 brief at mailbox `98b8d9ee026962a1b474bed832cb81c4a251cff3`, and the plan through clarification 10 and spec v0.3 at `0f2484b0700460bb31bcb3a89e112f0b7aa397a5`. The owner released the hold with “Cho sửa lượt 3 G1”. No merge or code changes.

## Findings

The following independent Node probes used the reviewed sources bundled in memory with esbuild. Start with createCharacterLifeSession, DEFAULT_PLAYER_DRAFT with currentName Camp Keeper, withNpcs and NPC_TEST_KEYS as in camp-fix2.test.ts. Give the settlement 1,000,000 each of gold, food, wood and iron, and the Player 80,000 milli. Use current revisions and week 1. A, B and C are the first three guild NPCs in order. Both issues are in the G1 paths already present before fix-2. Main has no camp.

### P1 · A conflicting carried bond loads and makes End Week fail

`packages/core/src/camp/invariants.ts:82-86` checks the bonds of each captive in isolation. `packages/core/src/character/validate.ts:119-124,138-141` and `packages/persistence/src/session-records.ts:292-310` check resident bonds separately. On return, `packages/simulation/src/camp-move.ts:75-81` combines them. Only then does `packages/core/src/bonds/invariants.ts:51` see the conflict.

1. Seed 42. Set two bonds A–B and B–C, each with closeness 90, rivalry 0 and since 1. Only B–C has lovers true. Call takeNpc on A, then send CAMP_ANSWER with kind ransom. Save. The unchanged control completes END_WEEK.
2. In the serialized file change only `state.camp.held[0].bonds[0].lovers` from false to true. The resident B now has two partners across the two lists.
3. File import, live validation and reversed stored-record reconstruction all accept this state. END_WEEK returns EXECUTION_ERROR after either load. Directly returning A confirms that the combined bond list fails isNpcBondList. The ransom is already paid and the answer cannot be replaced.

I found no ordinary weekly step that creates this conflict. runBondStep reserves the degree and lover of a resident whose partner is held. This is a damaged-save failure. Validate resident and carried bonds together across all current and held IDs before accepting the session or store. Check duplicate pairs, degree and lover exclusivity. Retain the existing treatment of bonds to departed endpoints. Add the single-field corruption and its successful control through both loaders.

### P2 · An open refusal causes EXECUTION_ERROR for guard, word and scout

`packages/simulation/src/camp-command.ts:42-51` appends an action while a refusal is pending. `packages/core/src/interaction/invariants.ts:45-46` requires that refusal to be the final log entry. Main already has this log invariant. Other actions check for a pending refusal first, for example `packages/simulation/src/npc-interaction-command.ts:174`.

1. Seed 6. Set field-1 workers to zero, build a tavern at service-1 and staff it to buildingWorkerCap('tavern', 1). Take A with takeNpc. Send NPC_ACTION date to B. The date is refused, leaving four AP and a pending refusal. This state passes live, file and record validation.
2. From that state try word and scout independently. Both return EXECUTION_ERROR. Ransom, which does not append an AP entry, succeeds. ANSWER_REFUSAL with choice accept followed by word also succeeds.
3. In the same town with A still home, give A an unguarded week-1 plan and leader Aldric, week 1. With B's date refusal pending, CAMP_GUARD for A returns the same error.

The original session is preserved. Return REFUSAL_OPEN before appending any AP-costing camp action while a refusal is pending. Keep zero-AP answers available. Test all three commands before and after resolving the refusal.

## Requested rechecks

- **TASK-74 P1 closed.** Replayed the original seed 16047 warning, capture, streets outing, introduction, robbery payment, ransom, reload and End Week. The new acquaintance is Delyn Cedarvale with nameSalt 1. Delyn Rosecombe returns, held count is zero and the next Planning save reloads. The seed 15173 tests cover joined and non-joined captives and reject duplicate names. Meeting generation and both wander checks now include all captives. Scene checks remain resident-only.
- **TASK-74 P2 closed.** Guard, word and scout reject a log from another week, including a guard left in the log after an actual RELEASE_NPC cleared the plan. Current-week entries survive file and record reconstruction. End Week advances the log to week 2 in Report and the next Planning state validates. A mismatched empty log with no camp action retains the prior allowance. The store applies the proof only to current, v23 and v22 records. A captive met this week retains the required outing evidence.
- **Master Suite closed.** I ran 18 return cases covering all eight roles and an expired contract with no role, each joined and non-joined, including room upgrades. Reserved residents kept their rooms and roles. Joined women lost their roles and never received a Suite bed. Moving a required single bed returned BED_IN_USE. After joining, that bed could move and the NPC returned to room-4 instead. The reservation tests also exercise sale of an occupied bed and reassignment of a capped role. The Suite is a fixed starter room. The available commands build and upgrade rooms and move or sell furniture. They do not move or sell the Suite itself.
- **Leader boundary closed.** The direct NTR_BOUNDARY tests return UNKNOWN_LANE for the leader. The G2 confrontation decision is outside this review.
- **Other paths.** Market draws and the cap count everyone held. Recruitment, room moves, furniture and role limits reserve places only for those who have not joined. The bond tests cover degree and exclusivity during ordinary weeks. I found no further reachable return conflict in these paths.
- **Validation order.** Twelve malformed inputs including null or sparse held rows, missing lanes, broken profiles and action logs, throwing accessors and a throwing array proxy were refused by both session validators, save serialization and dispatch without an escaping exception. The structurally valid but conflicting bonds above need a separate cross-list check.

## Execution and scope

- At test-only commit 51e4a527, `vitest run camp-fix2 --maxWorkers=1` exited 1 with 14 failed and 2 passed as expected.
- At 9b7267f2, `vitest run camp- mansion- wander-visit session-records --maxWorkers=1` exited 0 with 645/645 across 37 files. `vitest run packages/persistence/src/__tests__/upgrade- --maxWorkers=1` exited 0 with 252/252 across nine files. I did not rerun full smoke, the full unit suite or deep bot trials.
- `npm run build` exited 0 with Vite's chunk size warning. Entry JS and CSS measured 242,729 and 5,859 bytes gzipped, totaling 248,588 B below the brief's 249,000 B limit.
- Both base and fix-2 `git diff --check` runs exited 0. Four commits after fc744c53 change the six specified product files and add only camp-fix2.test.ts (+98/−14). No tuning, text, existing test, expectation, lockfile or CI change in fix-2.

VERDICT: FAIL

# TASK-76 · Independent G4 re-review of PR #172 · P7-G G1 fix-3

| Review detail | Verified value |
| --- | --- |
| UTC date, model, launch | 2026-12-30 · GPT-6 Codex Cloud · T3 Claude on TUF |
| PR ref and feat/camp-rules | 741ece32a33613302c2be2ae1fc986f88bbe946e |
| Tree | 0a9a2fbab34ab9ccadc6a22c0c07e017da35e46d |
| Base main | 1c407ef5fab1cb376277cdc62371ad4fa2e4dcab · 174 files, +2,423/−379 |
| Mailbox head read | 633063ffca200ac21946bcbba006821d2e7697dd · protocol v1.6, TASK-76, TASK-75 response and fix-3 brief |
| Design | 80306865be2fab67fe18050d43464dab4afb8f2a · plan through clarification 11 and spec v0.3 |
| Owner release | “Cho sửa lượt 4 G1” |

| Check | Result |
| --- | --- |
| TASK-75 P1 · carried bonds | Closed. The second lover fails file import with INVALID_SAVE_STATE and reversed records with world:bonds. The control returns both bonds after ransom. |
| TASK-75 P2 · pending refusal | Closed. A seed 6 tavern date refusal blocks guard, word and scout even at zero AP. NO_THREAT and SCOUTED still take precedence. Accepting the refusal permits all three with AP available. Ransom succeeds with the refusal open. |
| Whole PR | FAIL. Three additional accepted save states cause EXECUTION_ERROR. All involve G1 paths present before fix-3. I found no ordinary play sequence generating these inputs. |
| Fix-3 scope | Four commits since 9b7267f2, four product files and one new test file, +61/−5. No tuning, new copy, existing test, approved expectation, lockfile or CI change. |

## Findings

These independent probes used the TypeScript sources bundled with esbuild, current revisions and the public command dispatcher. For the first two cases start with createCharacterLifeSession at seed 42, DEFAULT_PLAYER_DRAFT with currentName Camp Keeper, 1,000,000 each of settlement gold, wood, food and iron, and Player moneyMilli 80,000. Set city.world.week to 12 and player.actions to createPlayerActionLog(12) before applying withNpcs with the three week 1 guild slots 0, 1 and 2 (A, B and C). Each failure reproduced after both JSON save/import and recordsToSession with reversed sessionToRecords output.

### P1 · A captive's lingering doorstep event blocks a paid return

1. Call takeNpc on A and submit CAMP_ANSWER with kind ransom. The control completes END_WEEK with expectedWeek 12.
2. Set only `camp.held[0].npc.ntr.doorstep` to `{"week":11,"laneId":"strangers","colour":null}`. Live validation and both loaders accept it. END_WEEK now returns EXECUTION_ERROR. The ransom has been paid and the answer is locked.

`packages/simulation/src/camp-move.ts:16` clears doorstep on capture. `packages/core/src/camp/invariants.ts:82-90` permits it on import. The check in `packages/core/src/world/npc.ts:134` uses the city week and `packages/core/src/ntr/invariants.ts:42-44` requires exactly the preceding week. The carried value expires as the city advances. Require null on held rows alongside planned and confrontations. Cover the edited checkpoint and unchanged control in both loaders.

### P2 · An unguarded plan can exceed the captive limit

1. Call takeNpc on A and B. With no plan, END_WEEK succeeds.
2. Set `camp.plan` to `{"npcId":"npc_w1_guild_2","week":12,"guarded":false}`. Save and reload. END_WEEK returns EXECUTION_ERROR. Using CAMP_GUARD on C first lets the week complete.

`packages/core/src/camp/invariants.ts:99-105` checks the current count and plan separately. `packages/simulation/src/camp-week.ts:66-71` takes C on this seed (draw 0.201 below 0.75), producing three unjoined captives against a limit of two. The normal planner in `packages/core/src/camp/rules.ts:82-86` suppresses plans with any unjoined captive. Reject impossible full-capacity plans at load and check capacity again before taking the target. Test the unguarded case and a legal warning.

### P2 · Guard, word and scout append to an action log for another week

1. Use the same seed and resources in week 1 with NPC_TEST_KEYS. For guard set leader Aldric, week 1, and an unguarded week 1 plan for A. For word or scout take A instead. Set C's household.notice to request. All three commands succeed on separate controls.
2. Change only player.actions.week to 2, leaving entries empty. All three sessions pass live validation and both loaders. CAMP_GUARD for A and CAMP_ANSWER with word or scout each return EXECUTION_ERROR without mutating the input. Ransom still succeeds.

Clarification 10 permits this mismatch before any camp action when wander evidence is absent. `packages/simulation/src/camp-command.ts:42-52` appends the first camp entry, which immediately violates `packages/core/src/camp/invariants.ts:37-41`. Follow the STALE_COMMAND check in `packages/simulation/src/npc-wander-command.ts:27` for AP actions before writing. Preserve command-specific errors, REFUSAL_OPEN precedence and non-AP answers. Test the first action after import as well as saves already containing a camp entry.

## Additional checks

- A resident with four local bonds and one carried passed both loaders. Adding a sixth failed serialization and record reconstruction. Two captive lovers returned in either order with one bond. Selling either joined partner in a week 12 fixture left no bond on the other's return. Releasing a resident while the partner was held also round-tripped and dropped the orphan on return. I found no reachable false rejection by the combined proof. Carried endpoints remain known even after departure. The weekly bond step reserves degrees and partners.
- Both session validators check the union after isCamp. `packages/persistence/src/session-records.ts:238,322` applies the same proof to current, v22 and v23 records. Older upgrades have no carried list. The focused run included upgrade tests.
- With matching weeks, guard, word, scout, ransom and a four-guard attack succeeded separately with a scene, household notice, confrontation, robbery, street meeting or crisis card open. An unavailable force still returned NO_SOLDIERS with a refusal pending. I found no further conflict in equipment, lane identities, reserved beds and roles, contracts or letters. The time-sensitive doorstep field is covered above.
- Test-only 5c9278a8 reproduced 5 failures and 2 passes in camp-fix3. At the reviewed head, `vitest run camp- npc-bonds session-records packages/persistence/src/__tests__/upgrade- --maxWorkers=1` passed 766/766 in 33 files. Both diff whitespace checks passed. `npm run build` passed with Vite's chunk warning. Gzipped entry JS and CSS totaled 248,700 B (242,841 + 5,859), below 249,000 B.

## Limits

This was a focused re-review. I did not rerun the full unit suite, browser smoke, deep bot runs or TUF timing. The brief defers long runs. I tested departure and sale directly and found no separate G1 captive-death transition to exercise. The three failures use constructed checkpoints accepted by the reviewed validators. No product code changed and no merge was performed.

VERDICT: FAIL

# TASK-74 · PR #172 · P7-G G1 independent G4 re-review

**FAIL.** A new acquaintance can take a captive's name. After an accepted ransom, this can block End Week even after reloading. I also found that camp actions can use proof from a different week.

I reviewed the whole PR at `fc744c533bfefcaa715a2669cca589fd3aad9e52`, tree `4510a28d32504396a0e9315f8331828112c02166`, against `main` `1c407ef5fab1cb376277cdc62371ad4fa2e4dcab` (170 files, +2,275/−371). The fetched branch and PR ref both matched. I used the prior review at a4d0f556, the answer and both briefs in mailbox `55db39e167ac5ef8cf0f3694179a0660600d14b4`, and the plan including points 8–9 and spec v0.3 at `a7a931f7b9febe082f208c5c31d9980cc5e81b59`. Review only. No merge.

## P1 · Returning a captive can block End Week after an outing

`packages/simulation/src/npc-wander-command.ts:91-96` reserves resident, acquaintance and departure names but omits the held roster. `packages/core/src/wander/invariants.ts:67-69,98-101` also misses the collision until `packages/simulation/src/camp-move.ts:74` returns the captive. The resulting session fails validation at `packages/simulation/src/character-life-command.ts:281-283`. Main contains the same outing code but has no temporarily absent camp roster.

**Reproduction at the reviewed head.** I used an in-memory fixture for the warning, as the shipped switch is off. All commands below use current revisions.

1. Create Character Life with seed 16047, DEFAULT_PLAYER_DRAFT and currentName Camp Keeper. Set gold, food, wood and iron to 1,000,000 each and Player Money to 80,000 milli. Set the world and fresh action log to week 9. Obtain the meeting from the first GO_OUT to streets. Keep that row separately.
2. On the pre-outing town set world week and a fresh action log to 17. Use joinNpc with that row, estate-2 and null room. Append the NPC and profile with boughtWeek 16 and 19 weeks left. Set camp.leader to Aldric, week 17, and an unguarded plan for npc_w9_city_0, week 17. The fixture passes live, file and stored-record checks. The actual camp-plan:17 draw is 0.007483 and the take draw is 0.468122.
3. END_WEEK then NEXT_WEEK captures her. In week 18 issue GO_OUT to streets as the first action, then ANSWER_MEETING with introduce. Both npc_w9_city_0 and npc_w18_city_0 now have the name **Delyn Rosecombe**. The new meeting used nameSalt 0.
4. ANSWER_ROBBERY with pay, then CAMP_ANSWER with ransom. The balance drops from 65,313 to 5,313 milli. This state saves and reloads. END_WEEK returns EXECUTION_ERROR both directly and after file reload. The answer is already committed. The same sequence with walk in place of introduce succeeds. Waiting without a ransom also succeeds.

**Fix.** Include every held NPC, joined or otherwise, in meeting name allocation. Validate wander identities and names against the same combined roster before accepting a save. Keep held NPCs out of the list of people available for actions. Cover the above sequence through return and the next save, including an attack win.

## P2 · TASK-73 finding 7 remains open for cross-week action proof

`packages/core/src/camp/invariants.ts:36-39` checks action kind, target and outcome without checking actions.week. Both session guards and `packages/persistence/src/session-records.ts:292` use it. The general wander guard at `packages/core/src/wander/invariants.ts:27-28` permits a different week when there is no wander history. That allowance exists on main. Using an unrelated week's log as camp proof is new.

**Reproduction.** In the seed 42 withNpcs/NPC_TEST_KEYS town, take the first NPC in week 1, set her week-1 event to men, end the week and enter week 2. Send scout normally, then change only player.actions.week from 2 to 1. Live validation, file save/load and reversed record reconstruction all accept the stale entry. Conversely in week 1, change that field to 2 after a real word, scout or guard. All three load and End Week executes the action. No extra AP is claimed in this reproduction. The defect is acceptance of contradictory dates.

**Fix.** Pass the city week to hasCampActionProof. Require a matching log week for paid camp actions in live, file and record validation. Check both directions with a one-field mutation. A legitimate guard entry can remain after releasing its target, so avoid requiring an active plan for every historical guard entry.

## Disposition of TASK-73

| # | Status | Evidence at fc744c53 |
|---|---|---|
| 1 | Closed | Held rows require the leader lane. Null-raiders residents cannot carry it, including through the v23 upgrade. The five fix-1b regressions for age, room, role and training also pass. |
| 2 | Closed | Full and partial overflow retain all pieces on their owner. Sufficient space returns them together. See the workshop probe below. |
| 3 | Closed | Replayed the Academy case with seeds 1 and 4. Loss and win each removed two sent guards, leaving one guard, zero trained and zero recruits. Empty garrison rows are removed. |
| 4 | Closed | Seed 14, four guards, opening Crime 20. The 26% forecast now loses on the original 29.54% draw even as Crime falls to 15. End Week passes opening facts through resolution. |
| 5 | Closed | Renewal and one week left returned NPC_BUSY. Two weeks left accepted the leader and survived save, resolution and next Planning. Saved attacks use the same contract predicate. |
| 6 | Closed | Seed 4, unposted leader starting at Stress 40 finished at 40 versus 31 at rest. The life step applies work once and post and Mansion contributions remain excluded. |
| 7 | Open in part | The original missing entries and invalid camp dates are rejected. The cross-week case above remains. Ransom payment proof is excluded under point 9. A post-payment balance cannot establish the prior balance and I found no independent receipt in the existing state. |
| 8 | Closed | Commands and saves require joined membership for each sale ID. Mixed lists fail atomically. The new name collision concerns return, independent of sale eligibility. |

## Additional checks

- In the seed 42 town I combined a queued smithy ring upgrade, mixed ready material and item output, 50 inventory items, 20 stored items and equipped rare-weapon 73. I checked live state, file round-trip and reversed records through capture, a held week, paid return and a second capture. EQUIP_ITEM and UNEQUIP_ITEM both refused the absent owner with ITEM_UNKNOWN. A second return retained 73. In a separate joined sale with one slot freed, 73 returned to inventory. The full-storage sale test also passed.
- A guarded release correctly leaves nextPlanWeek 10 in week 1. quietUntil 17 at week 1 and one mistreatment at week 2 after capture in week 1 validated. The announced event advanced to week 2. I found no false rejection at those boundaries. The outing failure arises when the missing name reservation creates an invalid roster.
- Commit 7d1af185 changed only package-lock.json, blob `96a8645cac142070902b6d9d833a9dd75b6f81d5`. npm ls exited 0 with minimatch 11.0.25, @isaacs/nonrecursive-glob-match 1.1.13 and brace-expansion 5.1.6. The fix commits leave the lockfile, tuning, texts and CI unchanged. Existing tests gained only the fixture lane and the approved 20 s bot timeout. No assertion was relaxed.
- I ran the original test-only commits in isolated checkouts. `vitest run camp-fix1 --maxWorkers=1` at 5f08285f returned 1 with 27 failed and 4 passed. At c83cd9ca it returned 1 with 5 failed and 31 passed. These reproduce the 32 expected failures.
- At fc744c53, `vitest run camp- --maxWorkers=1` exited 0 with 174/174 tests across 16 files. `git diff --check 1c407ef5` and `npm run build` exited 0. Vite warned about chunk size. Entry JS and CSS measured 242,612 + 5,859 = 248,471 bytes gzipped, below both the brief's 249,000 and the plan's 250,000. I did not rerun full smoke, the full unit suite or the deep bot trials. The independent probes above exercised cases outside the focused suite.

VERDICT: FAIL

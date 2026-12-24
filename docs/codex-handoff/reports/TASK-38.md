# TASK-38 · G4 re-review of PR #160 · P6-C C1 fix-2

| Review | Evidence |
|---|---|
| Inspected detached head | `6250e5155c6e822dec4c1ad733cd4b60fa58f44b` |
| Tree | `c9975d0874be9349ab0720d5241069e3dddad7e5` |
| Parent / main | `dc59bc2e7ab82c5f52279f54d91aefca8d9a5d75` / `e83a1512ce24fe08d85aaab5c0a4754d6d46a748` |
| Mailbox read and rechecked | `231a41867634e85f2853a6405ca81357a0d1fb5c` |
| Reviewer | GPT-6 Codex Cloud · 2026-12-24 UTC · T3 Claude on TUF, resumed TASK-37 thread, protocol v1.6 |
| Basis | Plan 435c6ba8 Correction 2, reviews/TASK-37.md and fix-2 release. Six product files including the two approved by Tân (“Duyệt thêm 2 file”), four additive test files, +80 / −9. Tree matches release. |

| Check | Independent result |
|---|---|
| 1 · Character Life | TASK-37 P1 fixed on this path. After a file round trip, all seven nonempty combinations and the control succeeded through END_WEEK and NEXT_WEEK. Separate probes with all three effects passed for sale, release, renewal departure and an actual stray. Departures remove the NPC before settlement. All remaining NPCs go through runBodyStep. Future deadlines survive, loveGain clears, dose history stays. Fresh null/zero values remain unchanged and no random draw was added. The separate NPC-world path fails below. |
| 2 · Old saves | 72 checks across v14–19, each using life-5-weeks via file, injected legacy local storage and detached records. Ten stored pieces loaded on all paths. Adding mouth-gag, adding steel or increasing storage to eleven each failed on all paths. Source JSON and rows unchanged. C1_P07 also covers equipped, ready outputs and pending condom. NEW_ITEMS equals the 33-ID catalog difference exactly. No old definition changed. No collision found with old recipe IDs, generated npc_w IDs, player, tile IDs, goal keys or other item-state text. Free-form names live outside that subtree. |
| 3 · Shelf | All 16 purchase subsets for each of 100 weekly draws at seed 42 passed (1,600 checks). C1_S07 rejects four epics and free common offers. The code enforces nondecreasing rarity, tier caps and exact prices, including duplicate commons. Correction 2 does not require replaying the seed at load. |
| 4 · Gear | With nextItemId 2, roster and detached records accepted 1 and refused 2 and 3. No city or missing society failed closed for positive gear IDs. Old upgrades require the five old condition fields and initialize empty gear before roster validation. Matching the worn piece belongs to C2. |
| 5 · Hospital | Tried each catalog ID separately in each list, also including the candidate in always for the Hospital check. Both accepted exactly lust-potion, love-potion, berserker-potion and mindbreak-potion. |
| 6 · Current ownership | The hand-edited item sale does not block. No unedited acquisition path or additional sale harm beyond editing Money found. Correction 1 still defers recipes and fix-2 adds no source. |
| 7 · Records | No bypass found. At session-records.ts:190–195 a successful non-workshop list has already passed isItemsState. Workshop lists always reach the final check. Failed non-workshop lists reset and replay in sorted order, retaining first-row errors and the empty-list check. |
| Execution | Focused Vitest run exit 0, 512/512 across 15 files covering condition data, gear, adult items, upgrades v14–19, item/session records, rebuild order, body week, household and acquisition. Independent Node probes above ran against the detached sources. |

## P2 · NPC-world End Week returns an invalid roster and blocks Next Week

`packages/simulation/src/world-npc.ts:66–71`, `packages/simulation/src/world-npc-apply.ts:14–20`, `packages/simulation/src/npc-body-week.ts:87–90`

The exported executeWorldNpcCityCommand validates the incoming roster, advances the city and returns cloned NPCs. Only the Character Life caller continues into the new expiry step. The standalone command reports success with an invalid result, violating the week bounds in condition/invariants.ts:18–21. This is reproducible through the NPC-world load helper. I found no ordinary fresh-game source for these effects in C1.

1. Use acquisition-fixture town(42), populate one estate-2 resident, align player.actions.week and drawDrugShelf(42, 2) to week 2. Set her pheromoneUntil to 2. Alternatively set berserkUntil to 2 or doses.love to 2 with loveGain 1.
2. Take {city, outside, npcs, bonds}, JSON round-trip it, then call prepareNpcWorldSessionLoad with createNpcWorldSession(42).value as live and its revision. The load succeeds.
3. Call executeWorldNpcCityCommand with END_WEEK, expectedWeek 2 and the loaded revision. It returns success at week 3. isWorldNpcList(next.npcs, next.city) is false. NEXT_WEEK using the returned revision fails with INVALID_STATE. All seven nonempty combinations failed identically. With no effects both commands succeeded.

Apply the same deadline and gain cleanup to the detached result of a successful standalone END_WEEK before returning it. Keep the shared lower-level apply function from clearing loveGain before Character Life can settle it in C3. Add a public command regression covering load → End Week → valid roster → Next Week, including a future deadline. The standalone wrapper is outside the current C1 file list.

## Limits

I traced the standalone exported API and tested the load helper directly. I did not establish a browser UI route to that API. Local storage was simulated. I ran focused tests, no full smoke or 500-seed bot. The 100-NPC 14-piece performance follow-up remains assigned to C2 under Correction 2. No product edits or merge.

VERDICT: FAIL

# TASK-78 · Independent G4 review of PR #174 · P7-G G2

| Review | Evidence |
| --- | --- |
| UTC date, model, launch | 2026-12-31 · GPT-6 Codex Cloud · T3 Claude on TUF |
| PR ref and feat/camp-home | 7302a6bfda0e8daedf03180fbb77ea9ba195b479 |
| Tree | dc554a46179bfc3777c6930dcaed9a4b7407bc6e |
| Base main | e7391919c1433bbe0f2f6e55b4f3d56c31b1d022 · 5 commits, 51 files, +1,196/−62 |
| Mailbox read and rechecked | 56db8db301d2fd5b5030979cd860105ccf68d9f8 · descendant of e17048d1 · protocol v1.6 |
| Authority | dffaa8dc1f00fc432561e6e6f596c110a3a8c959 · plan including G1/G2 clarifications, spec v0.4, Step 0 packet and Tester review · “Duyệt file và test G2” |

| Task checks | Result |
| --- | --- |
| 1, 10 · switch, draws, scope | Switch false. No new crime draw without dangerous NPCs. Ordinary bot selection stays separate. File comparison against Step 0 found only the two documented correction exceptions. No dependency or CI diff. Delivery gzip blobs total 243,374 + 5,441 = 248,815 B. |
| 2, 3 · recovery and patients | Reviewed agreed actions, request, weekly cap, Force, Discipline, Haunted, surgery, reserved posts, work and Money. Hospital feedback and validation fail below. |
| 4–6 · calls, betrayal, leader and order | Reviewed call timing, first-week exclusions, raid and robbery calculations, away forces, card priority, quiet terms and replacement. Capture can still resolve an obsolete kidnap plan. |
| 7, 8 · saves and content | Legal test fixtures round-tripped before the failures. Invalid combinations also round-tripped. No change to adult NPC generation. Direct calls avoid the encounter engine, but two paths below violate the content boundary. |
| 9 · room | Reviewed deferred imports, visibility, retained area, retry path and camp-room.spec.ts assertions for focus, navigation and failed loads. |
| Independent checks | npm test -- camp --reporter=dot · exit 0 · 25 files, 285 tests passed in 13.72 s. git diff --check against base · exit 0. Additional in-memory Node/TypeScript probes used the PR homeFixture and real dispatcher, validators and persistence. |

## Findings in gameplay

These sequences use prepared camp states, as in G2 tests. They require no edited save once the camp is active. Fresh games with the switch off do not generate these states.

### P1 · Capturing the leader can prevent End Week

`packages/simulation/src/camp-week.ts:56,67–74`, `packages/simulation/src/camp-leader.ts:6`, `packages/core/src/camp/invariants.ts:104–105`

The step caches the old plan before resolving the attack. Capture clears camp.plan, but the cached plan still takes its target. The result has both a captured leader and a new captive, which the new validator rejects. **New regression.** Main executes the stale plan too but accepts the result and advances.

Reproduced with homeFixture(80), seed 42, advanceCamp to week 33. Set the returned NPC's hold to 80, scouting to 3, take the first other NPC and mark her joined at 100. Set this week's unguarded plan on the returned Hall resident. One joined member and no captive still allow a plan. Send 8 guards, 0 soldiers, no NPC and no sales. Spend the five points on Talk, Praise and Discipline on the target and Talk twice on the first other resident. The state saves and reloads. Guard now refuses NO_ACTION_POINTS. END_WEEK returns EXECUTION_ERROR on head. The same sequence advances on main. The attack rolls 0.40087 and 0.26150 against 68% and 34%, then the stale take rolls 0.46996. The isolated step reports both capture and kidnapping. Guarding while points remain avoids the failure.

Read camp.plan after resolveCampAnswer. Test a guaranteed capture with a due successful take and zero remaining AP through END_WEEK, reload and ANSWER_LEADER. Assert no captive, event or obsolete warning survives.

### P1 · Date can select the leader for a sexual scene

`packages/simulation/src/npc-lipstick-command.ts:38–54`, `packages/core/src/ntr/body.ts:27–30`

**Also reproduced on main.** The ordinary planner excludes the leader but awayLane weights every lane. An agreed Date can select him as a sexual partner. addBody rejects the partner with “Invalid body history key.” The dispatcher rolls back with EXECUTION_ERROR. No scene or body entry was persisted.

Use homeFixture(80), a staffed level 1 Tavern at service-2, affection 65, attraction 100, resentment and stress 0, leader Live 60 and lastTier willing. AdvanceCamp to week 5 at seed 42. The save round-trips and there is no call. Use Date as action 0. The scene draws 0.16466 and 0.48075 select the away scene and leader. Filter the leader before calculating weights, indexing and fallback. Keep the body and scene guards. Test both a free and jailed leader with the same draws.

### P1 · Follow describes a planning meeting as harassment

`packages/simulation/src/camp-call.ts:37`, `packages/ui/src/npc-ntr-view.ts:63–70`

**New Follow path.** With a week 2 call on the returned resident, ANSWER_CALL follow produces a confrontation that npcNtrView renders as “a man · Harassment · Week 2”. This is the actual projected text even though the meeting is only talk and plans. The packet uses harassment as an internal card kind. Exposing that label implies more than the approved meeting. The view also offers Allow and includes the leader in the boundaries grid despite UNKNOWN_LANE.

Use a neutral leader-specific meeting label, omit his boundary row and Allow, and derive Plead availability from the leader exception after Let her go. Test the projected text and controls alongside the existing private-state assertions. This concerns the existing projection, independent of the future G3 panel.

### P2 · Closing the Hospital silently discharges its patient

`packages/simulation/src/character-life-command.ts:294`, `packages/simulation/src/camp-home.ts:15`

**New.** Admit the returned resident at a staffed level 1 service-2 Hospital, then SET_ENABLED false. The command immediately clears patient without passing a line collector. END_WEEK succeeds with no camp report. The correction test directly changes workers and calls runCampHomeWeek, bypassing the command that loses the message. Preserve the named discharge in command feedback or carry it into the next letter. Test actual closure, replacement and worker reduction through the dispatcher.

### P2 · Two Hospitals can promise the same Herbs and contradict each other in the letter

`packages/simulation/src/camp-home.ts:31,57–60`, `packages/simulation/src/workshop-operation.ts:104–105`

**New.** In homeFixture, use two fully staffed level 1 Hospitals at service-1 and service-2, two returned residents at hold 80, and 1,000 milli-Herbs total. Admit one at service-2 and the other at service-1. Both succeed and reload. End Week reports “Nobody was treated.” immediately followed by a named successful treatment. Admission checks the whole stock separately for each building. Operation consumes it in tile order.

Use the shared supply order as in npc-care-command.ts:62–64 for admission. Scope idle feedback to the affected building or patient when other beds operate. Test both initially scarce Herbs and a shortage after admission, including the exact debit.

## Edited saves only

### P1 · A leader confrontation can load as an encounter

`packages/core/src/ntr/invariants.ts:58–62`, `packages/ui/src/npc-ntr-view.ts:65`

Follow a call, change only the resulting card kind to encounter, then serialize and deserialize. Both succeed and the projection says “a man · Encounter · Week 2”. This implies a prohibited encounter. Main already accepts generic leader cards, but G2 creates the Follow card and newly allows leader cards after Let her go. Reject encounter cards for this lane in all relationship states. Verify failed import preserves the original stored text.

### P2 · Leader status and resident lanes can disagree

`packages/core/src/camp/home.ts:27–34`, `packages/core/src/camp/invariants.ts:101–105`

Independently remove the leader from a returned fixture, remove the free leader's lane, restore a Live 70/Core 5 leader lane after Execute, or add a leader confrontation after Jail. All four serialized and loaded. A missing lane suppresses calls and a dead man's lane can still drive tiers. Main also lacks these cross-checks. G2 now relies on them during execution and succession. Require a leader for returned records, a leader lane exactly while not executed, and no leader confrontations during capture or quiet terms. Preserve legal jailed and ransomed lanes.

### P2 · An admitted patient can lead an attack through a save

`packages/core/src/camp/invariants.ts:126`, `packages/core/src/camp/home.ts:34–38`

Admit the returned NPC, take another NPC, then set camp.answer to an attack with one guard, zero soldiers, the patient's id and an empty sale list. Serialization, reload and End Week all succeeded. Both command orders prohibit this combination. Main has the same validator omission but lacks G2 admission and treatment. Reject a patient matching the outgoing attack leader in the shared save/live checks and test both orderings plus damaged import.

## Limits

The switch stayed off. I used prepared states and deterministic probes, without playing a fresh campaign through G3. I did not rerun the full unit suite, browser specs, performance trials or build. The 7,004 tests and 783 smoke cases are Tester evidence. Full smoke was excluded by the task. I inspected delivered gzip sizes and test assertions without running a mutation campaign. I tested corrupt combinations in memory, without overwriting any stored game. No merge or PR action.

VERDICT: FAIL

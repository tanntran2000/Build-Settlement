# TASK-60 · Independent G4 review of PR #168 · P7-H H1

| Review record | Value |
|---|---|
| Inspected head | `6db86a58f17e957ee232d9e853ecbe010f449081` |
| Tree | `df4d40580a624aec6b2b21b228924ae202e73fd1` |
| Base | `b8a2b5a38ed1a0c9625798bfe205a02992ff04a3` |
| Mailbox read | `f3d765075244f28c3ab182a5b67e436522401033`, refreshed to `53807431c4f51e02f00cbc93947995e1e3df3326` with unchanged task and protocol |
| Binding plan and spec | `f709b5a783518deceef2708db1cab1b76ba18523`, including both sets of clarifications |
| UTC / model / launch | 2026-12-27 · GPT-6 Codex · T3 Claude on TUF, protocol v1.6 |
| Decision | FAIL. An imported save can block End Week. Four commands can return EXECUTION_ERROR on accepted input. |

| Check | Independent evidence at the inspected tree |
|---|---|
| Commands | All three point spenders returned REFUSAL_OPEN with one point left and NO_ACTION_POINTS with none, byte-identical in all six probes. The errors below also preserved the input. |
| Week | An open meeting cleared. Ignoring one card applied Back off once, 55 → 45 Affection, 100 → 85 Suspicion, away through week 5 after closing week 1. The household settles before interactions, which run wander before clearing prints and the log. See findings 1 and 5. |
| Roster | Seed 1, successful Persuade, release, and a Willing r1 contract return through End Week and Next Week passed live, portable and detached checks. Repeated the 99 → 100 → 99 round trips. At 100 with a spare bed got NPC_CAP. Reviewed death proof and the other renewal branches in source. |
| Guards | All 22 paired cases from wander/__tests__/limits.ts passed at both boundaries across live guard, Import and detached rows. Combinations below escape these tests. |
| Upgrades | All 72 Character Life fixtures from v14 through v21 imported. All ten v21 conversions matched the exact intended delta, including nine detached rebuilds. The v20 wrong-part plus invalid absent case was rejected without input changes. |
| Determinism | Compared 600 acquisitionNpc outputs against base, seeds 0–49, week 1, three sources × four slots. All identical. Ten seeds × five End Week / Next Week pairs matched base byte-for-byte after removing wander and restoring the version. Reviewed outing, family, consent, print, persuasion and join salts. |
| Data and readers | Current H1 copy matches the corrected stay-away wording. City uses Guild value and its own label. Attention uses an explicit positive list. Wander actions are excluded from household report actions. Letters rendering belongs to H2. See finding 6. |
| Scope | Nine commits, 40 product files, 55 existing test/support files matching the packet's 47 plus eight named additions, 11 new test/support files and ten new fixtures. No unapproved weakening identified in the existing test changes. git diff --check exited 0. |

## Findings

Reproductions use the PR's acquisition-fixture.ts town(9) and command helper, with woman() from wander-fixture.ts as the sole known row unless specified. Start each independently in week 1. The helper supplies expectedRevision. For findings 1–4 the live guard, JSON Import and sessionToRecords → recordsToSession accepted the edited state. These wander transitions are new to this PR.

### 1 · P1 · An imported off-limits row can block End Week

`packages/simulation/src/npc-wander-week.ts:19-30`, `packages/core/src/wander/invariants.ts:41-44`, `packages/core/src/interaction/invariants.ts:30-36`

Set awayUntil to 4 and suspicion to 100. Insert one done visit for her at seq 0. Serialize and deserialize, then END_WEEK with expectedWeek 1. I reproduced EXECUTION_ERROR after that round trip. The entry suppresses the quiet-week decrease, the code opens a card while awayUntil is still 4, and the final guard forbids that combination. She cannot be visited or answered to repair it.

Reject conflicting visit/persuade history for a blocked row at the shared session boundary and in detached reconstruction. Prevent opening a card while the restriction survives into the next week. Also validate city keys and the two-action maximum in the log. A visit to `not-a-city-id` and three visits to one woman both passed all three readers. Preserve legitimate logs after joining and departure.

### 2 · P2 · Introduce can invalidate husband uniqueness

`packages/core/src/wander/invariants.ts:45-50`, `packages/simulation/src/npc-wander-command.ts:151-154`

Keep the known row and add a meeting from another woman() with id `npc_w1_city_1` and Affection 15. Both husbands are Aldric. ANSWER_MEETING introduce returns EXECUTION_ERROR because only known rows participate in the uniqueness check until the push. Include the meeting in the same husband-name set and test the transition after both load paths.

### 3 · P2 · Pay and an agreed visit can exceed accepted counter bounds

`packages/core/src/wander/invariants.ts:41-53`, `packages/simulation/src/npc-wander-command.ts:54-59,127,163-165`

* Set card true, suspicion 100 and moneyMilli 15000. With payments 0 and week met 1, ANSWER_HUSBAND pay increments payments to 1 against an upper bound of 0. Result was EXECUTION_ERROR.
* Separately set Affection 100 and intimacy to `{hand:2}` with an empty log. VISIT intimacy hand agrees for this seed, then the third act fails validation with EXECUTION_ERROR.

Check capacity before spending or rolling. Account for current-week visits when checking the lifetime total and disallow a payable card with no remaining payment capacity, or give a specific preflight refusal where the approved standalone boundary must remain valid. Keep the existing numeric limits. Add combined-state tests alongside the isolated boundary cases.

### 4 · P2 · The next outing can reuse an occupied identity

`packages/simulation/src/npc-wander-command.ts:87-95,141-144`, `packages/core/src/wander/invariants.ts:30-41`

Use woman() unchanged, with an empty log. GO_OUT streets rolls a meeting at seed 9. Sequence 0 generates the already known `npc_w1_city_0`. Changing nameSalt frees the name but leaves the duplicate id, so the command returns EXECUTION_ERROR. Verify ownership of current-week outing slots against the log, including present and departed city NPCs, or reject an occupied next slot explicitly before rolling. Preserve the specified sequence and salt.

A second route uses a v21 town(9) with actions.week 2 and city week 1. Both main and this upgrade accept that mismatch. GO_OUT streets now fails because the meeting must match both weeks. Enforce a single open week at the complete session boundary and test legacy inputs. The loose clock check predates H1.

### 5 · P2 · Two husband cards can open together under TASK-60 check 2

`packages/simulation/src/npc-wander-week.ts:7-23`

Give two women distinct slots 0 and 1 and husbands Aldric and Bram, both at 98 Suspicion. Talk once to each and close week 1. I observed two husband lines and two true card flags. The loop limits cards per woman. TASK-60 says one card at most in a week, while clarification 6 processes each woman independently. If the limit is global, select the first eligible id and specify how to preserve the second trigger. If it is per woman, record that interpretation and pin this two-woman case. Findings 1–4 independently require a fix.

### 6 · P3 · The outing bonus cap bypasses the catalog

`packages/core/src/wander/invariants.ts:23`, `packages/simulation/src/npc-wander-command.ts:146`, `packages/core/src/wander/__tests__/catalog.test.ts:8-23`

The approved 60 is hard-coded twice. The test compares validated JSON with itself and mutates leaves to NaN. Changing a valid value such as emptyStress from −5 to −4 passes that catalog comparison. Add a validated cap to npc-wander.json, use it in both places and pin the approved numbers independently. Exercise a miss at the cap.

### 7 · P3 · v21 references can carry reserved city ids

`packages/persistence/src/upgrade-v21.ts:10-24`

On a v21 town(9), add a done talk at seq 0 with npcId `npc_w1_city_0`, or a player print with that from id, name Alice, peach, cheek, untilWeek 1. Both Import and detached reconstruction accepted each. Main also accepts these opaque references. The new migration rejects the new action kinds, city source and city departures, but leaves these references intact despite TASK-60 check 5. Check reserved city keys in identity-bearing legacy references before conversion, keeping legitimate old departed references valid.

## Delivery evidence and limits

The refreshed mailbox includes the Builder's delivery. Its guard.json reports 500 games, 44,888 completed weeks, 160 fallen, zero violations. Its pace-careful.json reports 200 joins, median 14 weeks and 19 points versus 23 and 28. Both deviations exceed H1.5's 30% referral threshold. Carry forward delivery/owner-question.md on gift policy during persuasion waits before changing tuning. These are Builder measurements.

## Limits

I used Node 24.22.3 in-memory TypeScript loading with workspace import resolution and type-only import elision. Completed probes exited 0, including those printing the reproduced command failures. No dependencies were installed. Vitest was unavailable in the detached checkout. I did not rerun the suite, full smoke, the 500-seed bot, TUF benchmarks, full sameness run or CI. I did not exercise every death or scene permutation or mutation-test every new assertion. The invalid combinations above were prepared inputs. I did not establish a normal-play path to the edited-save failures. No code changes or merge.

VERDICT: FAIL

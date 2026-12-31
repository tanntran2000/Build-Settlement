# TASK-79 · Independent G4 re-review of PR #174 · P7-G G2 fix-1

| Review | Evidence |
| --- | --- |
| Date, model, launch | 2026-12-31 UTC · GPT-6 Codex Cloud · T3 Claude on TUF, resumed TASK-78 |
| PR ref and feat/camp-home | 8b6494043fb988815bfc6645bf9ebe1829a91fc8 |
| Tree | 4999de4d0eb09265e55d73308b0d5d708161b3d6 |
| Main and merge base | e7391919c1433bbe0f2f6e55b4f3d56c31b1d022 · total 55 files, +1,378/−77 |
| Mailbox | f2fc1ab535a8e02c360eed1ad450d799dba1f72f · protocol v1.6, TASK-79, answer to TASK-78, fix-1 brief and test patch |
| Binding design | f6ead8a86dfb1a8b51622014fe6e803be764e10f · spec v0.4 and plan through G2 point 11 · “Duyệt sửa G2 và đặt mốc” |

| TASK-78 finding | Result at this head |
| --- | --- |
| 1. Capture during warning | Closed. Replayed seed 42, week 33, eight guards, zero AP. No stale take. Reloaded before End Week and in the next Planning phase, then answered all three ways in separate runs. |
| 2. Date selects leader | Closed. The filter precedes weighting and fallback. Seed 42 week 5 now selects strangers. Free and jailed cases pass. |
| 3. Follow view | Closed. I saw “Halvard · Meeting · Week 2”, no Peek result, no leader boundary, and only enabled Plead before and after Let her go. Both commands succeeded and reloaded. No new content violation found. |
| 4. Silent discharge | **Open in part.** Closing, reducing workers, replacing or upgrading the Hospital produced history and one letter line after reload with the resident still present. Two same-week closures deduplicated correctly. The line can still disappear in ordinary play below. |
| 5. Shared Herbs | Closed. Admission and surgery share an ordered allocation. Both the shortage at admission and later shortage with one successful treatment pass. |
| 6. Edited encounter | Closed. A leader encounter fails validation, including after Let her go. |
| 7. Leader and lanes | Closed for the reported combinations. After capture at week 34, execute and jail gave fresh lanes at 50 and 46. Ransom retained Halvard at 42. Planning saves loaded through expiry and after taking and returning the resident again. |
| 8. Patient leading attack | Closed. Both command orders reject the conflict. The validator also checks training, worn-out time, scenes and refusals. One different edited combination remains below. |

| Independent verification | Result |
| --- | --- |
| npm test -- camp --reporter=dot | Exit 0 · 300 tests in 27 files, both new suites included |
| npm test -- npc-ntr lipstick npc-interaction guard-bot --reporter=dot | Exit 0 · 953 tests in 28 files (overlap with camp run) |
| Ordinary guard bot vs main | Exit 0 · seed 79, six weeks each on normal and easy. All 75 commands and per-step state hashes matched on each difficulty. |
| Scope from 7302a6bf | c0f220f3 test patch matches the supplied stable patch ID ad4f73e616aa8cd10635a15f81975e4e0c8d01af. 8b649404 changes exactly eight authorized product files and the two approved strings. No balance, dependency or CI edits. git diff --check exited 0. |
| Whole PR | Reviewed the previous diff with the fixes applied. The switch remains false. No new off-state draw or simulation difference found. The owner's ordinary-play bar applies even with the switch off in this build. |

## Blocking findings in ordinary play

The probes used the checked-in homeFixture(80), real commands and Planning save/load. The fixtures supply states reachable with the camp active. None of the failing command sequences requires editing a save. Main lacks G2 admission and discharge.

### P2 · Admission after an answered scene returns EXECUTION_ERROR

`packages/simulation/src/camp-home.ts:29,46`, `packages/core/src/camp/home.ts:40–43`, `packages/core/src/lipstick/rules.ts:33` (sceneOpen)

With seed 42, advanceCamp to week 37. Put a staffed level 1 Tavern at service-1 and Hospital at service-2. Use affection 65, attraction 100, resentment and stress 0, hold 80, leader Live 60 and lastTier willing. Reload. Date as action 0 opens an ordinary strangers scene. ANSWER_SCENE silent succeeds. Reload and ADMIT_NPC at service-2. The result is EXECUTION_ERROR. The original state stays identical and can end its week. I also reproduced this in week 5 with silent, ask and follow.

sceneOpen only blocks unanswered scenes. The save check rejects any scene record targeting the patient, including the answered record kept until End Week. Align the two predicates. If only open scenes block admission, test answer === null in the patient check. Otherwise return a specific busy reason before cloning. Test each answer, admission, reload and End Week.

### P2 · The discharge letter loses residents taken or released before delivery

`packages/simulation/src/camp-week.ts:75,87`, `packages/simulation/src/camp-home.ts:49–53`, `packages/simulation/src/npc-acquisition.ts:147–153`

Use the same fixture with a staffed Hospital at service-2. At week 33, seed 42, hold 80 and a due unguarded plan on the returned Hall resident, admit her, disable the Hospital, save and reload, then end the week. Her held record retains the week 33 discharge. The letter contains only the kidnapping and forecast. In a separate run, release her after closure, reload and end the week. There is no camp letter. The release removes the only copy of the history.

The letter scans only the final household. Collect closing-week discharges before roster changes and include held records. For departures during Planning, preserve the pending notification through reload in an approved durable record. If that requires a schema decision, seek it explicitly. Test capture and release separately, including no repeat a week later.

### P2 · Later post changes can evict an undelivered discharge

`packages/core/src/world/npc-life.ts:89–92`, `packages/simulation/src/character-life-command.ts:176–177`, `packages/simulation/src/camp-home.ts:50–52`

Admit, disable service-2 and reload. Alternate ASSIGN_NPC to field-1 and UNASSIGN_NPC ten times on the same resident. All twenty commands succeed without AP. Reload and end the week. The 20-entry history has evicted the discharge and the letter is absent. A history already full before closure worked in the control run.

Protect the current week's discharge until delivery alongside the existing book entry. Evict the oldest unprotected entry and keep the cap. Test both protected entries together and a reload before delivery.

## Edited saves only · nonblocking under point 11

### P3 · A nonworking attack leader loads

`packages/core/src/camp/home.ts:31–32`, `packages/simulation/src/camp-command.ts:41`

Take another resident, send one guard with the returned resident leading, then set her life.working to false. Save, reload and End Week all succeed. Selecting her in that state would refuse NPC_BUSY. Main also lacks this load check. Include the working flag in attack eligibility on load. I found no ordinary command that switches it off while the attack is pending.

### P3 · Resetting inside permits a second paid action

`packages/core/src/camp/home.ts:36`, `packages/simulation/src/camp-call.ts:22`

In week 2 use KEEP_INSIDE, clear only raiders.inside, then reload. She is dangerous again and KEEP_INSIDE succeeds twice in the same action log. Check the reverse implication for a resident with a current-week completed campInside entry and reject duplicates. This command is new in G2.

### P3 · Lowering healed bypasses the weekly cap

`packages/core/src/camp/home.ts:46–49`

At hold 80 with a Tavern, affection, trust and attraction 100, stress and resentment 0, use Talk twice. Reset healed to zero and reload. An agreed Date and Talk leave hold 74, six points lower in one week. The check only enforces an upper bound. For a positive remaining hold, validate the capped sum of agreed logged reductions, accounting for any legitimate partial treatments. This treatment is new in G2.

## Limits

I used targeted Vitest runs and in-memory TypeScript probes. The quiet-period loop used advanceCamp with reloads, not full city simulation. I did not replay every campaign or command permutation. I used the supplied RED evidence and did not rerun the earlier head. The 7,019-unit total and 249,051 B download are Tester figures. I did not rerun the build or full smoke. No loss of an original save was observed. No code or PR action.

VERDICT: FAIL

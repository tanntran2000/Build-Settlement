# P7-F F1: fix-1 after TASK-67 (first review FAIL)

- PR #170, same Builder thread (`mcp:aa5e5145-d642-490e-8c11-b01a386da4a8`), same worktree, branch `feat/work-slots-rules`, from head `9661b2f926af03709de13b7f0c6d66394d07bd20`.
- Report: `docs/codex-handoff/reports/TASK-67.md` at `301ef68b`. The Orchestrator confirmed all four findings; findings 1 and 2 were run on `main` and on this head.
- Approval: in-scope fix after a first review FAIL, under the owner's standing approval ("Sau này nếu như ko có gì nghiêm trọng cần tôi duyệt thì bạn cứ triển khai với tác vụ kia. Kêu với tác vụ kia cũng vậy").
- Measurements at `9661b2f9` no longer count. Stop the ones this thread started; run them again at the new head.

## Files

Product: `packages/persistence/src/{upgrade-v22,session-records,character-life-save}.ts`, `packages/core/src/world/npc.ts`, `packages/core/src/index.ts` (an export only, if needed). Tests: only test files that this PR added. An existing test, another file, a rule, a number or a text is a HOLD.

## 1. v22 saves that `main` can load (P2)

A v22 NPC whose plan has a known part of the wrong event kind (`{week, kind:'harassment', laneId:'strangers', venue:'tavern', part:'hand', absent:false}`, `strayed: true`) loads on `main` with the plan and the choice cleared. Here the file gives `INCOMPATIBLE_SAVE` and the records are refused.

- Use the existing `recoverV18NtrPlans` on the detached copy in both v22 paths. Do not write a second recovery.
- Every other field is still checked before the plan is cleared. A second bad field is refused as before.
- The source text and the source rows stay unchanged.
- v14 to v21 keep the behaviour of `main`.

## 2. The refusal names the bad row (P2)

In the current path the full roster check always names the first NPC. `main` names the first row, in the order of the records, that makes the list bad.

- Cases that must name the bad row: `household.room` = `room-999` on a later NPC; two NPCs with one name (the later row); a home with too many residents; two NPCs with one room that takes one; too many NPCs in one building (the first row over the limit).
- A helper's row before her lead's row still loads. For a building with no lead or two leads, name one NPC of that building.
- The roster check comes before the acquisition proof, as on `main`: a bad row is never reported as `city:city`.
- A valid roster is checked once as a whole. Looking for the bad row may cost more, but only when the save is refused.
- Assert the exact `StoreRecordError.ref` in each case, with the bad row not first.

## 3. A test that can catch double rolls (P2)

`post-teams.test.ts:103-118` uses a Farm, which gives no materials, so both lists are always empty.

- Use a level 2 Mine with three NPCs and a seed that gives material (the reviewer: seed 1, week 1, `ore-1`, one iron row). Pin that row, and pin a later draw of the same stream, against the same Mine with one NPC.
- One test sends friends and rivals of the same post through End Week itself, not through `runNpcLifeWeek` with a hand-made context, so that dropping the same-post flags in `buildPostWork` fails it.
- Show for both that they fail when the point is broken (a temporary local change, output in the packet, then restored).

## 4. One index per load (P3)

Loading N rows builds the slot list and the building map N times, and the v22 path upgrades each growing prefix again.

- Build the city's index once and use it for each row check and for the whole roster.
- v22: check each row alone, then the whole roster once, through the same steps as the current path. The refusals name the same rows as in point 2.
- A test counts the index builds, or the reads of `city.tiles`, for 100 rows: the count does not grow with the number of NPCs.

## Order

1. RED: the new tests of points 1, 2 and 4 fail for their stated reason. One commit `test(...)`.
2. GREEN: one commit `fix(persistence): ...`.
3. Gates 1-7, then push. Send the new head at once; the Tester starts there.
4. At that head: full `CI=1` smoke, guard bot 500 seeds, sameness, balance, first download, End Week timing (timing alone).
5. Packet to `carry-over/p7f-f1-local/delivery/`, scanned as before. AGENTS §4: two failed rounds on one point is a HOLD, to `hold-4/`.

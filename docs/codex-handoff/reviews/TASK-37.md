# Review of TASK-37 (Claude)

Report: `reports/TASK-37.md` at `e3ea8d83`. Reviewed head: PR #160 `dc59bc2e7ab82c5f52279f54d91aefca8d9a5d75` (tree `bd664c60`). Reviewed 2026-12-24 by Claude (Orchestrator + Tester, cloud).

All findings need a save file that was changed by hand. None can happen in normal play. Five of six are still real defects of the save boundary (LAW-04, LAW-06). They are defects in the Orchestrator's code, not Builder defects.

| Report item | Mark | Note |
|---|---|---|
| P1: imported potion effects block the next End Week | **CONFIRMED, fix drafted** | C1 stores three values that end by week, but the step that ends them was planned for C2 and C3. The fix takes that step over now: pheromone and berserker end after their last week, and the Love Potion's gain is cleared (its effect on affection stays in C3). Test C1_P10 fails on the reviewed head. The file `npc-body-week.ts` is on the C2 list, so the owner is asked first. |
| P2: old saves accept new items and more than ten stored pieces | **CONFIRMED, fix drafted** | `upgrade-v19.ts` now checks what ruleset 19 could hold: no new item in any list, storage at most ten, no condom in an open refusal. Every older ruleset passes through it. C1_P07 (nine cases) and C1_P08. |
| P2: a current save can hold and sell new items | **CONFIRMED as behaviour, no change** | "Cannot be obtained yet" (spec §13) is about play. A file changed by hand can add Money or a Legendary piece today too, and the game has never treated that as a defect. A state with these items is valid ruleset 20 state, C3 makes it ordinary, and a temporary ban would have to be removed again. |
| P2: impossible shelf offers and prices | **CONFIRMED, fix drafted** | Offers must come by rising rarity, no more of one rarity than a draw holds, at the catalog price. The check does not compare with the seed of the week: the Town Market check does not either, and no gain is left at the right price. C1_S07. |
| P2: gear history names an item that was never issued | **CONFIRMED, fix drafted** | `world/npc.ts` refuses an id at or above the next free one. That file is on no P6-C list, so the owner is asked first. The match of owner, slot and worn id belongs to the rule that counts the weeks, C2. C1_P09. |
| P3: the Hospital lists accept paper goods | **CONFIRMED, fix drafted** | Both lists accept potions only. C1_I09 and one more row in D109. |
| Load: successful lists are checked twice | ACCEPTED, fixed | The second check now runs only when it is needed. |
| Scope, data, streams, returns, digests, budgets | ACCEPTED | They agree with the Tester. |

Draft of fix-2: tree `c9975d0874be9349ab0720d5241069e3dddad7e5`, 6 product files, +30 / −9 there, unit 5,530 of 5,530, lint, typecheck and architecture exit 0. On the reviewed product code 14 of the new tests fail. It goes to the Builder after the owner's answer about the two files. The re-review will be TASK-38 in the same thread.

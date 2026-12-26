# Review of TASK-56 (Claude)

Report: `reports/TASK-56.md` at `0d39172b`, **FAIL**. Reviewed head: PR #166 `69040c5f698a060c97bb921d1b51b13f57aceda3` (tree `d436ab9b`). Reviewed 2026-12-26 by Claude (Orchestrator + Tester, cloud).

| Finding | Mark | Note |
|---|---|---|
| P2, Lychee loses its weekly bonus at full closeness | CONFIRMED | `npc-bonds-week.ts:102` clamps before the drift of line 105. Over all 404 pairs of closeness 0 to 100 and drift −1, 1, 2, 3 the result differs from "added together" in exactly one: closeness 100 with drift −1 gives 99 instead of 100. Claude's Step 0 audit read this line and missed the order. |
| P3, the lipstick rules join an import cycle | CONFIRMED | Runtime import graph of `packages/core/src`: `main` has one group of 9 files in a cycle, the head has the same group with `lipstick/rules.ts` as the tenth. In a copy without the import from `condition/gear.ts` the module leaves the group. The old group of 9 is on `main` and stays out of scope. |

The conditional draw observation is right and needs no change: a bond that reaches 80 through the approved bonus gets the lovers' roll that every bond of 80 gets.

Both are fixed in fix-1, inside the approved files. Brief: `carry-over/briefs/lipstick-l2-fix1-tuf.md`. The next review is TASK-57 in the same thread.

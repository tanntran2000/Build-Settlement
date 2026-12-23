# Review of TASK-29 (Claude)

Report: `reports/TASK-29.md` at `a8c2e3e4`. Reviewed head: PR #157 `05352b2b1365ad6ae1a0426a5416c96447a9879c` (tree `8ca5866e`). Reviewed 2026-12-23 by Claude (Orchestrator + Tester, cloud).

| Report item | Mark | Note |
|---|---|---|
| P2: a common work set accepts a secondary skill | **CONFIRMED, fix-1** | Reproduced with two failing D3_I03 cases, on a new and on an old common set. The validator now refuses it. No shipped item has one, so no game value changes. |
| P3: the balance cohort is not a live town | **CONFIRMED, fix-1 (comment)** | 20 NPCs share `field-1`. The check only asks whether an NPC has a post, so the numbers stand, as the report says. The test now says that it models separate workers. The bound, seeds and rates are unchanged. |
| P3: the historical item check misses unrelated edits | **CONFIRMED, fix-1** | The four restyled rare items are now pinned as whole records. Compared with `main` `9b821f2b`: name, rarity, slot and price are the old ones. |
| P3: Equipment hides the weekly cost of a missing piece | **CONFIRMED, moved to D5** | D5 rebuilds this display (badges on the sheet header, basic set beside the slots). Recorded as an input for D5: show the weekly change beside the missing pieces. |
| The three lewd tiers have the same effect | CONFIRMED, as approved | Decision 9 gives all three exposure 3, comfort 0, beauty 0, at 15,000 / 45,000 / 120,000. The approved values stay. Raised with the owner as a question for a later PR. |
| Catalog, posts, 640 exposure and 288 scent cases, 48 actions, saves, draws, Step 0 table | ACCEPTED | They agree with the plan and extend the released tests. |
| D3.4 at Corruption 0 / 50 / 100: 3.36 / 4.27 / 5.10 points | ACCEPTED | Same values as Claude's run. A new game starts at 50. |

Verdict on the report: accurate. FAIL stands until fix-1 is reviewed. This is failure 1 on the validator issue.

# Review of TASK-54 (Claude)

Report: `reports/TASK-54.md` at `4e3eab05`, **FAIL**. Reviewed head: PR #165 `66b0f15760b4c7b9213cdfcb8b28f4cacf1d97a7` (tree `0aa7bc31`). Reviewed 2026-12-25 by Claude (Orchestrator + Tester, cloud).

| Finding | Mark | Note |
|---|---|---|
| P2, prints and lipstick can last longer than their maximum | CONFIRMED | Run through Import at week 7: prints until W+1, W+2 and W+500, and Strawberry and Cherry until W+4 and W+500 are all accepted. Claude had seen the missing upper limit in the Step 0 audit and let it pass, because perfume has none either. That was wrong: a limit that follows from Decision 4 belongs in the validator. |
| P3, detached rows accept an expired print of the Lord | CONFIRMED | By reading: `session-records.ts:220` judges the player by the week of the action log, line 265 repeats only the scene check with the week of the city. |
| P3, the golden test can write its own expected file | CONFIRMED | Only with `GENERATE_LIPSTICK_GOLDEN=1`. The line goes away. |
| P3, `isV20PlayerCharacter` promises fields a v20 player does not have | CONFIRMED | Type only. |

All four are fixed in fix-1, inside the approved files. Brief: `carry-over/briefs/lipstick-l1-fix1-tuf.md`. The next review is TASK-55 in the same thread.

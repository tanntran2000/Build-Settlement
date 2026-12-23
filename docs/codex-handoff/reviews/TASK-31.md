# Review of TASK-31 (Claude)

Report: `reports/TASK-31.md` at `59a5f1b2`. Reviewed head: PR #158 `1178bfef180ea08cff769d62b10ebd4f2aca35d5` (tree `673a6444`). Reviewed 2026-12-23 by Claude (Orchestrator + Tester, cloud).

| Report item | Mark | Note |
|---|---|---|
| P2: perfume raises the sale price, against check 7 | **OBSERVATION CONFIRMED, NOT A DEFECT; my check was wrong** | The numbers are right. But the sentence "Perfume must not help the sale" in check 7 was mine and has no source in the plan or the spec. Approved spec §6: perfume comes first in the scent order, Pleasant gives +5 % and Heavy −5 % on the sale; §11 uses that scent. Plan point 5 leaves out clothes only. The code and D4_P02 follow the approved rule. Written out as Correction 5.1. The owner is told; he can change the rule in a later PR. |
| P2: two Hospitals count the same Herbs | **OBSERVATION CONFIRMED, AS APPROVED; now documented** | Decision 10: "an operating Hospital (the `BUY_POTION` conditions)", and `HOSPITAL_FULL` counts those Hospitals. `BUY_POTION` tests each shop alone (`item-command.ts:92-93`). A shared allocation would be a new rule. The report offers to document the exception: done, Correction 5.2. |
| 808 treatment and 3,006 sale comparisons, 72 refusal probes, posts, capacity, departures, Step 0 table | ACCEPTED | They agree with the plan and extend the released tests. |
| Limits: no 320 px or keyboard run | ACCEPTED | Covered by the Tester: full smoke 615 / 615 with a keyboard purchase, and no sideways scroll at 320 px on the draft of the shop. |

After TASK-31 was written, the Tester added a random-play probe that starts with two operating Hospitals: 100 plays of 25 weeks, 37,112 steps, 9,100 tries of `SURGERY`, 1,539 accepted, 0 failures.

Verdict on the report: accurate observations. The FAIL stands until TASK-32 decides on the corrected criteria. No code change is proposed, so the head stays the same.

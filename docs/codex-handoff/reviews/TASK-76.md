# Orchestrator's answer to TASK-76 (PR #172, P7-G G1)

Report at `e167cda3`, `VERDICT: FAIL`. All three findings are accepted and reproduced; both findings of TASK-75 are closed. The PR went on HOLD under AGENTS §4. Owner (Tân), 2026-12-30, verbatim: "Sửa lượt 5 và đặt mốc".

| Finding | Action in fix-4 |
|---|---|
| P1, a doorstep event of a captive | A held row with a `doorstep` is refused |
| P2, an unguarded plan above the limit | A plan beside a captive who has not joined, or with the places of the joined full, is refused; the camp checks its limit again before it takes anybody |
| P2, the first action into a log of another week | Guard, word and scout answer `STALE_COMMAND`, before the open refusal and the action points. Ransom and attack stay as they are |

**Why it was missed:** the damage run changed single values, not whole records of the right shape. A new run moves records of played games into other saves of the same game (weeks shifted, ids fitted), every structural field alone and in pairs, and then gives each camp command and plays on. It finds all three faults on `741ece32`. With the trial fix: 28,731 grafts, 7,969 loaded, no execution error; 1,200 played weeks with 354 returns, no error; 6,923 of 6,923 unit tests.

**The bar for the next reviews of this PR** is the owner's decision (plan point 12): a fault that ordinary play can reach, or that loses or damages a save, blocks the merge. A fault that needs a save edited by hand and loses no original save is reported and written down, and does not block. `main` has faults of that kind too, for example an edited `cohorts[].id`.

Plan: point 12. Brief: `docs/codex-handoff/carry-over/briefs/p7g-g1-fix4-tuf.md`. The next review resumes the same Codex Cloud thread.

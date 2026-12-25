# Review of TASK-49 (Claude)

Report: `reports/TASK-49.md` at `c2087675`, **FAIL**. Reviewed head: PR #164 `9bdf30d2d7facc684d7d331793ac87e53e635bd9` (tree `a02bd4b8`). Reviewed 2026-12-25 by Claude (Orchestrator + Tester, cloud). Each finding was run on `main` and on the head.

| Finding | Mark | Note |
|---|---|---|
| P1, a city command can return an invalid outside world | CONFIRMED | Head: success with an invalid world; `main`: `EXECUTION_ERROR`. Only through `executeWorldNpcCityCommand`, which no product code calls. Fixed at the root: plan Correction 1, points 1 to 3. |
| P1, returned NPC data can still belong to the caller | CONFIRMED | Same list in input and result on END_WEEK and SET_WORKERS. Fixed by point 1. |
| P2, splitting shared records changes End Week | CONFIRMED as a difference, KEPT by the owner | `main` refuses the state, but plays it after a JSON round trip; the head gives the round-trip result in both cases. 183 states made by the game held no shared record. The owner was told and approved (Correction 1, point 4). S_F03 pins it. |

The plan's list of differences was incomplete; Correction 1, point 5, replaces it.

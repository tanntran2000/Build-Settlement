# Review of TASK-50 (Claude)

Report: `reports/TASK-50.md` at `23840f20`, **FAIL**. Reviewed head: PR #164 `2c8cf904d7e96c606678fc0d3246a022aa095c6c` (tree `95ac4f56`). Reviewed 2026-12-25 by Claude (Orchestrator + Tester, cloud). Each finding was run on `main` and on the head.

| Finding | Mark | Note |
|---|---|---|
| P1, End Week pays one wage and keeps another contract | CONFIRMED | Head: success; `main`: `EXECUTION_ERROR`. |
| P2, the clone at the direct entry hides the specific refusals | CONFIRMED | Four commands, as in the table of the report. |

Both belong to the subject of TASK-49, so work stopped under AGENTS §4. The owner decided: "Sửa tận gốc PR 164". Plan Correction 2: the fast copy leaves the entry, `world-npc-apply.ts` and `world-npc.ts` go back to `main`, and `copyData` sees only data that `structuredClone` has made. The suggested snapshot at the start of a command was not needed for this. The cause was the design of Correction 1, which patched the copy instead of moving it.

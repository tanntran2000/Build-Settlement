# Review of TASK-36 (Claude)

Report: `reports/TASK-36.md` at `9810fd51`. Reviewed head: PR #159 `e3d017a3af5f5d190a5c6d30b8f68bcbe6dc3351` (tree `f7d81886`). Reviewed 2026-12-23 by Claude (Orchestrator + Tester, cloud).

| Report item | Mark | Note |
|---|---|---|
| TASK-35 P2 and P3 | CLOSED | The report repeated both sequences and nine more places of the focus. |
| P3: one Escape closes the Actions tooltip and the card together | **CONFIRMED, not blocking, for a later UI pass** | Both contracts hold: the tooltip closes and the card closes. Nothing is lost. A rule of "one layer for each press" would need a sentence in the plan first. |
| P3: slow care buttons with 100 NPCs | OPEN, later task | Plan Correction 8.5. |

Verdict on the report: **PASS** accepted. No code change follows.

# Review of TASK-35 (Claude)

Report: `reports/TASK-35.md` at `96b2e608`. Reviewed head: PR #159 `dc11363fbbfd994d4691e1bed2bd714276c48a5b` (tree `7e6b294b`). Reviewed 2026-12-23 by Claude (Orchestrator + Tester, cloud).

| Report item | Mark | Note |
|---|---|---|
| P2: Escape misses the card when the focus is on the Body tab | **CONFIRMED, fixed in fix-2** | The new test D5_E13 fails on the reviewed head. Escape is now heard on the whole page while a card shows, except when a dialog is open or the map is not on screen. One dismissal path. The focus goes back to the dot only when it was inside the card; otherwise it stays where it was, because moving it would take the reader away from the tab in use. |
| P3: the marked-leg assertion accepts another build | **CONFIRMED, fixed in fix-2** | D5_T07 now expects the exact seeded text for slim, average and heavy-set. |
| Clothes, marks, notice, image assertions | ACCEPTED | All TASK-34 findings but the slow buttons are closed. |
| P3 on the slow care buttons | OPEN, not blocking | The report agrees with the later task. |

Anti-loop count (AGENTS.md §4): the Escape finding is a new one on the preview of the map. If a further round finds the preview still wrong, the work goes to HOLD and to the owner.

# Review of TASK-58 (Claude)

Report: `reports/TASK-58.md` at `3847c3c1`, **FAIL**. Reviewed head: PR #167 `3dd4d932be587a9350dd87376faae9441db5a6b4` (tree `f5fb882b`). Reviewed 2026-12-26 by Claude (Orchestrator + Tester, cloud), by tracing the code; the reproductions were not run again.

| Finding | Mark | Note |
|---|---|---|
| P2 · 1, an allowed Date names a man the Player has not discovered | CONFIRMED | `npc-lipstick-command.ts:56` writes `regulars.find(...).name` without looking at `ntr.discovered`. Every other place that writes a man's name checks it first (`npc-ntr-week.ts:133`, `npc-ntr-view.ts:14`). It comes from L2 (merged), where the switch hid it. Claude's audit and the L2 review missed it. |
| P2 · 2, Let her go opens a dialog that cannot confirm | CONFIRMED | `npcNtrView` has no scene reason, while `npc-ntr-command.ts:28` refuses the whole command group. `confirmLetGo` leaves the dialog open on a refusal, and the message stands behind it. |
| P2 · 3, other controls look usable while the scene blocks them | CONFIRMED | Secret answers, Release, Sell, Assign and Unassign, Unequip, Equip, the basic set, Move, Move to room, Mansion training and role, the renewal and lifelong notices. The command refuses safely and the message is right, but only after the press. For a pending refusal most of these controls behave the same on `main`; that stays out of scope. |

`REPLACE` of the building where she works has the same gap and joins the fix.

The complete fix touches one rule file and several UI files outside the plan's list, and changes one test of this PR (L3_E06 presses Move and reads the refusal afterwards). The owner is asked before the brief goes out. The next review runs in the same thread.

# Review of TASK-33 (Claude)

Report: `reports/TASK-33.md` at `f8bcce5c`. Reviewed head: PR #158 `ab648d3953e1cbbcf6b997746324ae85041751c6` (tree `9b4c46b3`). Reviewed 2026-12-23 by Claude (Orchestrator + Tester, cloud).

| Report item | Mark | Note |
|---|---|---|
| Shared Herbs, 35 combinations | CONFIRMED | Agrees with the Tester's random play: 120 plays, 3,000 weeks compared with the week report, 3,135 refusals for lack of Herbs, no difference. The table also covers a large first Hospital that is passed over at 1000 and 1999 Herbs. |
| Boundary with low Gold | ACCEPTED, no change | With 1 Gold, a level 2 Hospital refuses (`NO_SHOP`, it cannot pay its week) and the level 1 Hospital operates. Taxes at End Week can then fund the first one. The planning rule looks at the stock at that moment, as for the potion shop. Nothing is lost or free. |
| Purchases, refusal order, scope | CONFIRMED | Two paths; `BUY_CARE` and `BUY_POTION` unchanged. |

The Builder's own review notes that the seven new cases have no row for a level 2 Hospital before a level 1 Hospital at 1000 to 1999 Herbs. The code is right there (table above and random play). The row goes into the D5 test file.

Verdict on the report: accurate. **PASS**, no open finding.

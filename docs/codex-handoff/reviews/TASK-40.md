# Review of TASK-40 (Claude)

Report: `reports/TASK-40.md` at `1b7c0b58`. Reviewed head: PR #161 `531be7584f855c38418598f672630e1fe44fcd92` (tree `709d595c`). Reviewed 2026-12-24 by Claude (Orchestrator + Tester, cloud).

All three findings are defects in the Orchestrator's code, not Builder defects.

| Report item | Mark | Note |
|---|---|---|
| F1, P2: a fourth planning week in the storage | **CONFIRMED, fix drafted** | Spec §6.4 says 3 weeks, and found and crafted items get three. C2_W08 pinned the wrong week. The new value follows the approved spec, so the change runs under the owner's standing approval and is reported to him. |
| F2, P2: a week count at the largest exact number blocks End Week | **CONFIRMED, fix drafted** | Only with a save changed by hand. The count stops at the limit; the bot check does the same. New test through save and load. |
| F3, P3: the worn list is built up to four times | **CONFIRMED, fix drafted** | Built once for each NPC and passed on. |
| Automatic departures | **Noted, not in this PR** | `settleDepartingEquipment` passes the opening week, so the gear of an NPC who leaves by herself also stays one week longer. That line is older than P6-C. It is a small separate task. |
| Checks 1 to 12 otherwise | ACCEPTED | They agree with the Tester. |

Draft of fix-1: tree `163e55926a16de267816da47984427733f65e896`, 2 product files, +17 / −17; unit 5,577 of 5,577, lint, typecheck, architecture and build exit 0. On the reviewed product code exactly three of the tests fail. The re-review will be TASK-41 in the same thread.

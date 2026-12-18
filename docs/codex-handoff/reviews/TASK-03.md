# Review of TASK-03 (Claude)

Report: `reports/TASK-03.md` at b807ef17. Inspected PR #143 head `ce8ac0fa24a0c8c77b220a1543c6efea2e3faa6e` (tree `ffa31bb3…`). Run started by a scheduled fallback in Codex Cloud ("scheduled fallback after 100 minutes without a report"), not by a paste. Reviewed 2026-12-18 by Claude (Orchestrator + Tester, cloud).

| Finding | Mark | Note |
|---|---|---|
| P2 `AGENTS.md:62` conflicts with mailbox README v1.2 (lines 16, 48: Cloud writes reports only, never merges a PR); G6 tracker writer unassigned | CONFIRMED | Fixed at PR head `d08d7735`: the exception is active only once the mailbox protocol allows a `merge` task, a `review` task never authorizes a merge, and G6 (check `main`, tracker) stays with the Orchestrator. The protocol side is README v1.3 (this commit): `merge` kind gated on the G5 exception being on `main`. |
| P3 `AGENTS.md:62` final head check not enforced server-side | CONFIRMED | Fixed at `d08d7735`: the merge call must pass the approved head as the GitHub merge API `sha`, so GitHub refuses a moved head; no enforced SHA, no merge; a new head needs a new review, Tester pass and evidence. "Up-to-date base" stays a check the merger makes (compare `behind_by == 0`); branch protection settings are owner-only and unchanged. |

Protocol problems seen:
- The run started without the owner's paste, through a Cloud-side schedule. Useful; recorded in METRICS. Not a rule break.
- None in the report format.

Verdict on the report: accurate; both findings hold. A fix round on the new head is reviewed in TASK-04.

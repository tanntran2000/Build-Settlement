# Review of TASK-61 (Claude)

Report: `reports/TASK-61.md` at `3a5c8005`, **FAIL**. Reviewed head: PR #168 `3ffe95ff7a89430a49a8ae37afc4b997b6af9800` (tree `3a1edcac`). Reviewed 2026-12-27 by Claude (Orchestrator + Tester, cloud), with a wider fuzz (`carry-over/briefs/p7h-h1-fuzz-2.test.ts.txt`: logs of other weeks, drawn commands of every kind, End Week after each success).

| Finding | Mark | Note |
|---|---|---|
| P2 · 1, an outing or a visit with a log of another week | CONFIRMED | Point 23 was Claude's decision and wrong: it promised a refusal that no code gave. |
| P2 · 2, End Week with such a log | CONFIRMED | Same cause. |

The fix goes to the cause, not to the settlement: a save with a mismatched log and any wandering state is refused, since no older save can have it, and the five commands refuse before a roll (plan, point 23). So End Week never sees that state. In a trial 41,467 commands on 3,608 accepted saves gave no failure in the five commands or End Week; 5,262 unit tests passed without a change to a test.

The same fuzz met one case outside this PR: `NPC_ACTION` Date or Intimacy with an NPC who wears lipstick, when the log's week is later than the city's. `main` has it too (29 of 30 seeds each, `b8a2b5a3`); it is on the list of later fixes.

The subject failed twice, so AGENTS §4 applied; the owner approved this fix on 2026-12-27, verbatim: "Ok làm đi". The next review runs in the same thread.

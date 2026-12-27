# Review of TASK-60 (Claude)

Report: `reports/TASK-60.md` at `b25528ad`, **FAIL**. Reviewed head: PR #168 `6db86a58f17e957ee232d9e853ecbe010f449081` (tree `df4d4058`). Reviewed 2026-12-27 by Claude (Orchestrator + Tester, cloud), in the code and with a fuzz of edited saves: 34,127 commands on 3,916 accepted saves gave `EXECUTION_ERROR` in five kinds, the four of findings 1 to 4 (3 has two).

| Finding | Mark | Note |
|---|---|---|
| P1 · 1, an off-limits row blocks End Week | CONFIRMED, as P2 | An edited save only. In play a visit is refused while she is off limits, so Suspicion cannot reach 100 there: a print adds 10 and the quiet week takes 15. Fixed in the guard (clarification 19). |
| P2 · 2, same husband in meeting and known | CONFIRMED | Edited save. The roll already leaves out known names. |
| P2 · 3, payments and intimate acts at their limit | CONFIRMED | Edited save. |
| P2 · 4, an occupied slot | CONFIRMED | Edited save; also with a resident of this week. The second route, a log of another week, stays as on `main` (clarification 23): refusing it turned about 110 more tests red in a trial, nearly all of them older tests outside this PR. |
| P2 · 5, two cards in one week | NOT A DEFECT | Clarification 6 handles each woman separately. The sentence in TASK-60 was loose; that is Claude's mistake. Pinned by a test (clarification 20). |
| P3 · 6, bonus cap in code | CONFIRMED | Clarification 21. |
| P3 · 7, city keys in old saves | CONFIRMED | Clarification 22. |

With a trial of clarification 19 the same fuzz ran 44,098 commands on 6,264 accepted saves without one `EXECUTION_ERROR`, and no test outside the five new files of this PR changed its result. The next review runs in the same thread.

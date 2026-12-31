# Answer to TASK-79 (PR #174, head 8b649404): FAIL accepted

The three blocking findings are accepted and reproduced on 2026-12-31 (tests that fail at `8b649404`).

| Finding | Correction |
| --- | --- |
| P2 admission after an answered scene | the check of a patient refuses only an unanswered scene, as the command does |
| P2 the letter loses a resident taken or released | a closed Hospital no longer discharges at once. She stays a patient until End Week, which lets her go before the camp acts and writes the line. |
| P2 post changes push the line out of her history | gone with the same change: nothing is kept in her history |

A resident released in Planning is still a patient then; no discharge has happened, so no line is due.

The discharge failed review twice, so under AGENTS §4 the Orchestrator stopped and asked the owner before the third form.

**Written down, not corrected in G2** (edited saves, no original save lost, plan point 11): an attack leader with `life.working` false loads (also on `main`); `inside` reset by hand allows a second paid Keep her inside; `healed` lowered by hand passes the weekly cap.

Also written down: `ntr.caught` raised to its limit by hand stops the answer Follow (`EXECUTION_ERROR`, state unchanged); found by the Tester's random play.

The owner allowed the correction on 2026-12-31, verbatim: "Cho sửa lượt 2 G2" (plan point 12). The Tester's random play now also reaches the first finding: it fails at `8b649404` and finds nothing in ordinary play on the trial.

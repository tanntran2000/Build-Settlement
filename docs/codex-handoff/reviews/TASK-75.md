# Orchestrator's answer to TASK-75 (PR #172, P7-G G1)

Report at `75b9b2ea`, `VERDICT: FAIL`. Both findings are accepted and reproduced; both findings of TASK-74 are closed. The PR went on HOLD under AGENTS §4. Owner (Tân), 2026-12-30, verbatim: "Cho sửa lượt 4 G1".

| Finding | Action in fix-3 |
|---|---|
| P1, a conflicting carried bond loads and End Week fails | The bonds of the residents and of all captives are checked together as one list, in both session validators and in the store: pairs, number and lovers. Bonds with somebody who left stay allowed |
| P2, an open refusal gives `EXECUTION_ERROR` for guard, word and scout | They return `REFUSAL_OPEN` before anything is written. Ransom and attack cost no action point and do not wait |

**Why it was missed:** the damage run of the Orchestrator changed only the camp record in a town without bonds between a resident and a captive, and the random runs answered every refusal before a camp command. Two new runs cover this:

- **Every command in every camp situation:** nobody taken yet, held, joined, both, warned, guarded; each with an open refusal, scene, notice, confrontation, robbery or meeting, and with no action point left. The unfixed head shows your P2 for all three commands.
- **One damaged value anywhere in the save**, not only in the camp, in a town with bonds across the two lists. Each save that loads must survive the return and the next step. The unfixed head shows your P1.

With the trial fix: about 114,000 commands without an execution error; 64,306 damaged values, 8,495 loaded, none blocks the week through the camp; 2,400 weeks with 641 returns, no error; 6,916 of 6,916 unit tests.

**One fault outside this PR:** a save with an edited `cohorts[].id` loads and End Week then fails. `main` does the same. It is noted for later work.

Plan: point 11. Brief: `docs/codex-handoff/carry-over/briefs/p7g-g1-fix3-tuf.md`. The next review resumes the same Codex Cloud thread.

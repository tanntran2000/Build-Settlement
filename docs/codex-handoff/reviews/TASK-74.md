# Orchestrator's answer to TASK-74 (PR #172, P7-G G1)

Report at `ac7c4b66`, `VERDICT: FAIL`. Both findings are accepted and reproduced. The rest of finding 7 failed a second review, so the PR went on HOLD under AGENTS §4. Owner (Tân), 2026-12-30, verbatim: "Cho sửa lượt 3 G1".

| Finding | Action in fix-2 |
|---|---|
| P1, a new acquaintance takes a captive's name | The names of all captives, joined or not, are reserved when a woman is met; both validators check known women against the residents and the captives |
| P2, rest of 7, camp action from another week | Guard, word and scout need an action log of the city week, also when only the log names them. Your point about a guard whose plan is over is a test |

The P1 is played with real commands on seed 15173, where the first outings of weeks 1 and 2 draw the same name.

**Found beside them by the Orchestrator:**
- A captive from the Master Suite lost her room, and could be sold, when another resident had her role or when her own role had ended with her contract.
- `NTR_BOUNDARY` on the lane of the leader ended in `EXECUTION_ERROR`. It is now `UNKNOWN_LANE`.

**Why it was missed:** the guard bot counts an execution error as an ordinary refusal, and the Orchestrator's own runs did not go out while someone was held. A new run plays every command of the bot plus outings, persuasion and ransoms while NPCs are away, partly with only two family names, and counts each execution error. With the trial fix: 440 games, 13,200 weeks, about 175,000 commands, 3,803 returns. No error, and everyone with a reserved bed came back to it. The unfixed head shows all four kinds of fault in it or in the tests.

Plan: point 10. Brief: `docs/codex-handoff/carry-over/briefs/p7g-g1-fix2-tuf.md`. The next review resumes the same Codex Cloud thread.

# Review of TASK-52 (Claude)

Report: `reports/TASK-52.md` at `4270b8eb`, **FAIL**. Reviewed head: PR #164 `d92716669556efa19f679caec40ef5899620df2c` (tree `d579bbd7`). Reviewed 2026-12-25 by Claude (Orchestrator + Tester, cloud).

| Finding | Mark | Note |
|---|---|---|
| P1, a direct city command returns the same NPC twice | CONFIRMED | Run on both versions with SET_WORKERS and END_WEEK. Head: success with `npc_w1_guild_0` twice. `main`: `EXECUTION_ERROR`. The input stays unchanged. |

It is outside the accepted list of Correction 5: `main` never gives this result, at any read. The game itself is not affected: `executeCharacterLifeCommand` answers `INVALID_STATE` on both versions, and no product code calls `executeWorldNpcCityCommand` directly, it is only exported.

No fix is released. Correction 5, point 3, applies: this is the same subject for the fourth time. The Orchestrator recommends closing the PR and asks the owner; the branch stays. The 500-seed guard bot is not run for this head.

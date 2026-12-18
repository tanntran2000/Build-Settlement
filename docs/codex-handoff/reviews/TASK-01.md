# Review of TASK-01 (Claude)

Report: `reports/TASK-01.md` at da9fd35. Run started by Tân (chat paste, before protocol v1). Inspected commit `c193d314f9c03c854d1d1f10d9296b952f863578`. Reviewed 2026-12-18 by Claude (cloud session, Orchestrator + Tester) against C15 commit `8975226fd3f960b596375a576acec263fcd46045` (tree `f837c758c9c4b284ebe63e7e1d438ab4d3…`, backup branch `wip/p7e-e2a-c15-8975226`).

| Finding | Mark | Note |
|---|---|---|
| P2 C15.1 `ANSWER_REFUSAL` successful force leaves a closed-route plan (`npc-interaction-command.ts:146,160` at c193d31) | CONFIRMED | Same issue as Astra round 2 and Builder C15 Step 0. At 8975226 `answerRefusal` calls `clearNtrPlanOutsideRoute` before validation; test `C15_F1` in `npc-ntr-c14.test.ts` covers it. The fix is reviewed in TASK-03, not here. |
| P2 C15.2 Continue rejects stored v18 rows (`session-records.ts:196` at c193d31) | CONFIRMED | Same issue as Astra round 2. At 8975226 `recordsToSession` runs `recoverV18NtrPlans` on a `captureSaveData` copy of each NPC before the list check. The fix is reviewed in TASK-03. |
| P3 direct callers reject raw v18 (`packages/ui/src/character-life-session.ts:51`, `packages/ui/src/world-npc-session.ts:14`) | CONFIRMED (head behaviour); not player-facing | Probe at 8975226 with an on-route Hall plan whose harassment part is `hand`: `prepareCharacterLifeLoad` and `prepareNpcWorldSessionLoad` both reject the raw object; a valid plan (`mouth`) loads. The same plan through a real save file: `deserializeCharacterLifeSave` succeeds, clears `planned` and `choice`, and `prepareCharacterLifeLoad` then succeeds. The only product caller, `loadWorldSession` in `TileManagement.svelte:212–214`, is reached with decoder results (lines 251, 272). The report's claim that the base accepted the raw object was not re-run here. Decision left to the TASK-03 review; it goes to Tân only if it needs scope. |

Independent run (informational, not §6 evidence): Claude cloud container, 8975226 detached, `npx vitest run npc-ntr session-records character-life-session world-npc-session npc-interaction-consent household-week` → 10 files, 578 passed, exit 0, 2026-12-18T13:27:32Z (TASK-01 counted 574 with the same filters at c193d31). The P3 probe was a throwaway test file, deleted after the run; nothing was committed to code branches.

Protocol problems seen:
- The task was given through chat and the report was also posted to T3 (pre-v1). Fixed by v1.
- The report header lacks the mailbox head read and how the run was started (pre-v1 format). v1 report format covers both.
- `hall-39` fixtures sit one point under the route gate (bond 39 < 40), so a probe must raise affection/attraction before placing a plan, or every plan fails validation for an unrelated reason. Worth saying in TASK-03 so probes are not misread.

Verdict on the report: accurate and useful; all three findings hold.

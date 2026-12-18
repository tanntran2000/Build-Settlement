# Review of TASK-05 (Claude)

Report: `reports/TASK-05.md` at bfb864a5. Inspected PR #142 head `8975226fd3f960b596375a576acec263fcd46045` (tree `f837c758c9c4b284ebe63e7e1d438ab4d3a4336f`). Run started by a Codex Cloud scheduled fallback ("after 240 minutes without a report"), not by a paste. Cloud took the newest open task (TASK-05) ahead of TASK-04, as the protocol says. Reviewed 2026-12-18 by Claude (Orchestrator + Tester, cloud).

| Report item | Mark | Note |
|---|---|---|
| Head and tree | CONFIRMED | `git rev-parse 8975226^{tree}` = `f837c758…`. |
| C15.1 (A delta) | CONFIRMED | `npc-interaction-command.ts` re-finds the target on the cloned session and calls `clearNtrPlanOutsideRoute` before the live-session check; the helper in `core/src/ntr/rules.ts` clears `planned` and `choice` when the NPC is off route. |
| C15.2 (B delta) | CONFIRMED | `session-records.ts` captures a plain-data copy (`captureSaveData`) before `recoverV18NtrPlans`, so the store row is never mutated. |
| C15.3 (sweep) | CONFIRMED | `git diff --name-only c193d314 8975226` lists exactly five production files: `core/src/ntr/rules.ts`, `persistence/src/character-life-save.ts`, `persistence/src/session-records.ts`, `simulation/src/household-week.ts`, `simulation/src/npc-interaction-command.ts`. |
| Scope (21 paths) | CONFIRMED | `git diff --name-only e762c9d0 8975226` counts 21 paths. |
| C14 regression, determinism | ACCEPTED | Consistent with the Tester pass: gates 1–7 exit 0 at 8975226 (4,532 unit, 154 architecture), CI 50348077409 smoke 554/554, TUF smoke 554/554 and oracle hash unchanged. |
| P3 carried forward (direct callers in `character-life-session.ts:51`, `world-npc-session.ts:14`) | CONFIRMED, nonblocking | Same as TASK-01 P3: these functions are reached in product only through decoder results; no player-facing bypass. Recorded for a future UI scope; no change in PR #142. |

Protocol problems seen:
- The Cloud schedule fired after 240 minutes, not ~100. Recorded in METRICS.
- None in the report format.

Verdict on the report: accurate. VERDICT PASS stands for G4 of PR #142 at 8975226. PR #142 still needs dot or Tân for G5 (PR #143 is not on `main`).

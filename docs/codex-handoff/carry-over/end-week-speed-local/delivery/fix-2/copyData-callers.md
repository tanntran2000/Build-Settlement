# copyData caller audit

Head: 5d60c358b847333ffe2fbc00851ba5b1e6974f41
Tree: bd36d552a4ab4ccf2e0977bda6fe51d5f605638c
Verdict: PASS; no production path passes outside data to copyData.

- packages/simulation/src/npc-life-week.ts:18 — runNpcLifeWeek(npc.life): executeCharacterLifeCommand:151 receives result.next.npcs after applyWorldNpcCityCommand:18 structuredClone of each NPC in the same END_WEEK command.
- packages/simulation/src/society-week.ts:183 — resolveSocietyWeek(i.society): runTileTrialWeek:109 receives next created by structuredClone(state) at tile-trial-apply.ts:28, passed to the weekly step at :108 in the same END_WEEK command.
- packages/simulation/src/society-week.ts:121 — resolveTraining(before): resolveSocietyWeek:194 passes its owned plain society derived from the same structuredClone city snapshot.
- packages/simulation/src/society-week.ts:133 — resolveDebt(before): resolveSocietyWeek:195 passes training.society derived from that same structuredClone city snapshot.

The two recursive calls in canonical-state.ts:65/74 inherit their caller snapshot. Direct test callers are enumerated in copyData-callers.json and the complete grep log.

UI weekly projections also use fresh structuredClone city snapshots in the same projection invocation: mansion-projection.ts:14; society-view.ts:126→127 and :171→172. These are existing read-only forecasts, not additional command entries; no UI source changed.

Scope: all tracked non-doc files, supplemented by current source inspection of every direct caller and every production weekly-step caller. No reliance on stale graph absence.

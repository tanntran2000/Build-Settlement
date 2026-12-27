# Existing expectations left red

Full run: 6,260 tests; 6,254 passed, 6 failed, 0 skipped/pending; exit 1. All 260 files ran with 4 workers. No assertion, timeout or threshold changed for these tests.

| Existing file | Exact test | Failures | Confirmation requested |
|---|---|---:|---|
| packages/persistence/src/__tests__/upgrade-v15.test.ts | upgrades each v15 fixture to v17 with only version and appended interaction fields | 1 | Append wander to the exact Player key list |
| packages/persistence/src/__tests__/upgrade-v16.test.ts | upgrades a v16 life save with only the approved v17 paths | 1 | Append wander to the exact Player key list |
| packages/simulation/src/__tests__/guard-bot-self.test.ts | real executor seed 1 normal survives four weeks and replays exactly | 1 | 62 command types → 67, appending the five wander commands |
| packages/simulation/src/__tests__/guard-bot.test.ts | guard bot fixed set tries all 62 command types across the six fixed baselines | 1 | 62 command types → 67, appending the five wander commands |
| packages/core/src/bonds/__tests__/npc-bonds-state.test.ts | appends empty bonds and the zero road to new games | 1 | Append wander to the exact Player key list |
| packages/core/src/interaction/__tests__/npc-interaction-data.test.ts | new game appends the Player road and generated NPC intent arc and secret | 1 | Append wander to the exact Player key list |

The first unrestricted parallel run also failed the new probability test and the existing inspector production-build test under heavy load (unit-summary-default.json). The complete 4-worker run resolved both with their original 120 s / 60 s limits; no test was excluded. An earlier diagnostic run had a body-balance failure under load as well; it also passed in the final full run.

The four key-list and two command-list expectations are deliberately unchanged, as instructed. Recommendation: owner confirms these six expectation updates together with the existing-file inventory, the single extra product file and the trial choices.

# Difference to trial 5281a6d1

Points 12–18: strict state boundaries and meeting starts; real v20 recovery validation; v21 city-departure refusal; through-week text; five small command handlers and a used open-week parameter; approved key/command/browser pins; more tests and cheaper fixtures; twenty H2 text lines deferred. No product file outside the approved list.

| File changed from the approved trial | Added | Removed |
|---|---:|---:|
| packages/core/src/__tests__/helpers/npcs.ts | 1 | 0 |
| packages/core/src/bonds/__tests__/npc-bonds-state.test.ts | 1 | 1 |
| packages/core/src/data/npc-wander-text.json | 22 | 27 |
| packages/core/src/interaction/__tests__/npc-interaction-data.test.ts | 1 | 1 |
| packages/core/src/wander/__tests__/invariants.test.ts | 7 | 0 |
| packages/core/src/wander/__tests__/limits.ts | 43 | 0 |
| packages/core/src/wander/invariants.ts | 17 | 3 |
| packages/persistence/src/__tests__/upgrade-v15.test.ts | 1 | 1 |
| packages/persistence/src/__tests__/upgrade-v16.test.ts | 1 | 1 |
| packages/persistence/src/__tests__/upgrade-v21.test.ts | 29 | 0 |
| packages/persistence/src/upgrade-v20.ts | 1 | 1 |
| packages/persistence/src/upgrade-v21.ts | 2 | 0 |
| packages/simulation/src/__tests__/guard-bot-self.test.ts | 2 | 2 |
| packages/simulation/src/__tests__/guard-bot.test.ts | 2 | 2 |
| packages/simulation/src/__tests__/wander-guard.test.ts | 43 | 2 |
| packages/simulation/src/__tests__/wander-husband.test.ts | 18 | 6 |
| packages/simulation/src/__tests__/wander-join.test.ts | 51 | 3 |
| packages/simulation/src/__tests__/wander-visits.test.ts | 40 | 1 |
| packages/simulation/src/index.ts | 1 | 1 |
| packages/simulation/src/npc-wander-command.ts | 194 | 113 |
| packages/simulation/src/npc-wander-week.ts | 22 | 14 |
| tests/e2e/mansion-rooms.spec.ts | 7 | 7 |
| tests/e2e/society.spec.ts | 1 | 1 |
| tests/e2e/tile-save.spec.ts | 1 | 1 |
| tests/e2e/world-session.spec.ts | 1 | 1 |

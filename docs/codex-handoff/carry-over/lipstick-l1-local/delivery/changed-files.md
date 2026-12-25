# Final files against the approved plan

Base 49a294090c3bef92bfc2778b3f812ea4ab4c9601; head 66b0f15760b4c7b9213cdfcb8b28f4cacf1d97a7; tree 0aa7bc3110ef9f65646b4f3c6932ec9c939ccb07.

111 changed files: 37 product, 61 tests/helpers and 13 JSON fixtures.

## Product

| File | Authority / reason |
|---|---|
| `packages/core/src/character/session.ts` | Original L1 file allowlist. |
| `packages/core/src/character/types.ts` | Original L1 file allowlist. |
| `packages/core/src/character/validate.ts` | Original L1 file allowlist. |
| `packages/core/src/condition/catalog.ts` | Condition 1 extension. Default condition appends the three L1 fields. |
| `packages/core/src/condition/invariants.ts` | Original L1 file allowlist. |
| `packages/core/src/condition/rules.ts` | Original L1 file allowlist. |
| `packages/core/src/condition/types.ts` | Original L1 file allowlist. |
| `packages/core/src/data/items.json` | Original L1 file allowlist. |
| `packages/core/src/data/npc-condition.json` | Original L1 file allowlist. |
| `packages/core/src/data/npc-lipstick.json` | Original L1 file allowlist. |
| `packages/core/src/data/tuning.json` | Condition 1 extension. Advance the current ruleset to 21. |
| `packages/core/src/data/validate.ts` | Original L1 file allowlist. |
| `packages/core/src/index.ts` | Original L1 file allowlist. |
| `packages/core/src/interaction/invariants.ts` | Original L1 file allowlist. |
| `packages/core/src/interaction/rules.ts` | Original L1 file allowlist. |
| `packages/core/src/interaction/types.ts` | Original L1 file allowlist. |
| `packages/core/src/lipstick/catalog.ts` | Original L1 file allowlist. |
| `packages/core/src/lipstick/invariants.ts` | Original L1 file allowlist. |
| `packages/core/src/lipstick/types.ts` | Original L1 file allowlist. |
| `packages/core/src/ntr/body.ts` | Original L1 file allowlist. |
| `packages/core/src/ntr/invariants.ts` | Original L1 file allowlist. |
| `packages/core/src/ntr/types.ts` | Original L1 file allowlist. |
| `packages/core/src/trial/society.ts` | Original L1 file allowlist. |
| `packages/core/src/world/npc-generator.ts` | Original L1 file allowlist. |
| `packages/persistence/src/character-life-save.ts` | Original L1 file allowlist. |
| `packages/persistence/src/index.ts` | Original L1 file allowlist. |
| `packages/persistence/src/session-records.ts` | Original L1 file allowlist. |
| `packages/persistence/src/upgrade-v15.ts` | Condition 1 extension. Keep historical player shapes closed while migration chains forward. |
| `packages/persistence/src/upgrade-v16.ts` | Condition 1 extension. Keep historical player shapes closed while migration chains forward. |
| `packages/persistence/src/upgrade-v17.ts` | Condition 1 extension. Keep historical NTR shapes closed while migration chains forward. |
| `packages/persistence/src/upgrade-v19.ts` | Original L1 file allowlist. |
| `packages/persistence/src/upgrade-v20.ts` | Original L1 file allowlist. |
| `packages/persistence/src/world-session-save.ts` | Original L1 file allowlist. |
| `packages/ui/src/character-life-session.ts` | Original L1 file allowlist. |
| `packages/ui/src/report-labels.ts` | Condition 1 extension. Approved labels: bathe = Bathe; sceneFollow = Follow. |
| `packages/ui/src/world-npc-session.ts` | Original L1 file allowlist. |
| `packages/ui/src/world-session.ts` | Original L1 file allowlist. |

## Existing tests and helpers

57 of the 63 approved existing files changed. Every changed existing test/helper is in the approved packet.

| File | Scope |
|---|---|
| `packages/core/src/__tests__/catalog-data.test.ts` | Ruleset, appended keys, fixture/pin or historical projection only; strict assertions retained. |
| `packages/core/src/bonds/__tests__/npc-bonds-state.test.ts` | Ruleset, appended keys, fixture/pin or historical projection only; strict assertions retained. |
| `packages/core/src/character/__tests__/validate.test.ts` | Ruleset, appended keys, fixture/pin or historical projection only; strict assertions retained. |
| `packages/core/src/condition/__tests__/npc-condition-data.test.ts` | Ruleset, appended keys, fixture/pin or historical projection only; strict assertions retained. |
| `packages/core/src/condition/__tests__/npc-condition-state.test.ts` | Ruleset, appended keys, fixture/pin or historical projection only; strict assertions retained. |
| `packages/core/src/interaction/__tests__/npc-interaction-data.test.ts` | Ruleset, appended keys, fixture/pin or historical projection only; strict assertions retained. |
| `packages/core/src/mansion/__tests__/shape.test.ts` | Ruleset, appended keys, fixture/pin or historical projection only; strict assertions retained. |
| `packages/core/src/ntr/__tests__/npc-ntr-state.test.ts` | Ruleset, appended keys, fixture/pin or historical projection only; strict assertions retained. |
| `packages/core/src/trial/__tests__/crime.test.ts` | Ruleset, appended keys, fixture/pin or historical projection only; strict assertions retained. |
| `packages/core/src/trial/__tests__/crisis.test.ts` | Ruleset, appended keys, fixture/pin or historical projection only; strict assertions retained. |
| `packages/core/src/trial/__tests__/items.test.ts` | Ruleset, appended keys, fixture/pin or historical projection only; strict assertions retained. |
| `packages/core/src/trial/__tests__/law.test.ts` | Ruleset, appended keys, fixture/pin or historical projection only; strict assertions retained. |
| `packages/core/src/trial/__tests__/order.test.ts` | Ruleset, appended keys, fixture/pin or historical projection only; strict assertions retained. |
| `packages/core/src/trial/__tests__/outside.test.ts` | Ruleset, appended keys, fixture/pin or historical projection only; strict assertions retained. |
| `packages/core/src/trial/__tests__/society-p7b.test.ts` | Ruleset, appended keys, fixture/pin or historical projection only; strict assertions retained. |
| `packages/core/src/trial/__tests__/society.test.ts` | Ruleset, appended keys, fixture/pin or historical projection only; strict assertions retained. |
| `packages/core/src/world/__tests__/npc-figure.test.ts` | Ruleset, appended keys, fixture/pin or historical projection only; strict assertions retained. |
| `packages/core/src/world/__tests__/npc-generator.test.ts` | Ruleset, appended keys, fixture/pin or historical projection only; strict assertions retained. |
| `packages/core/src/world/__tests__/session.test.ts` | Ruleset, appended keys, fixture/pin or historical projection only; strict assertions retained. |
| `packages/persistence/src/__tests__/character-life-save.test.ts` | Ruleset, appended keys, fixture/pin or historical projection only; strict assertions retained. |
| `packages/persistence/src/__tests__/item-records.test.ts` | Ruleset, appended keys, fixture/pin or historical projection only; strict assertions retained. |
| `packages/persistence/src/__tests__/items-rebuild-order.test.ts` | Ruleset, appended keys, fixture/pin or historical projection only; strict assertions retained. |
| `packages/persistence/src/__tests__/npc-life-records.test.ts` | Ruleset, appended keys, fixture/pin or historical projection only; strict assertions retained. |
| `packages/persistence/src/__tests__/session-records.test.ts` | Ruleset, appended keys, fixture/pin or historical projection only; strict assertions retained. |
| `packages/persistence/src/__tests__/society-new-game-fixture.test.ts` | Ruleset, appended keys, fixture/pin or historical projection only; strict assertions retained. |
| `packages/persistence/src/__tests__/society-v9-fixture.test.ts` | Ruleset, appended keys, fixture/pin or historical projection only; strict assertions retained. |
| `packages/persistence/src/__tests__/upgrade-v14.test.ts` | Ruleset, appended keys, fixture/pin or historical projection only; strict assertions retained. |
| `packages/persistence/src/__tests__/upgrade-v15.test.ts` | Ruleset, appended keys, fixture/pin or historical projection only; strict assertions retained. |
| `packages/persistence/src/__tests__/upgrade-v16.test.ts` | Ruleset, appended keys, fixture/pin or historical projection only; strict assertions retained. |
| `packages/persistence/src/__tests__/upgrade-v17.test.ts` | Ruleset, appended keys, fixture/pin or historical projection only; strict assertions retained. |
| `packages/persistence/src/__tests__/upgrade-v18.test.ts` | Ruleset, appended keys, fixture/pin or historical projection only; strict assertions retained. |
| `packages/persistence/src/__tests__/upgrade-v19.test.ts` | Ruleset, appended keys, fixture/pin or historical projection only; strict assertions retained. |
| `packages/simulation/src/__tests__/catalog-golden.test.ts` | Ruleset, appended keys, fixture/pin or historical projection only; strict assertions retained. |
| `packages/simulation/src/__tests__/craft-week-replay.test.ts` | Ruleset, appended keys, fixture/pin or historical projection only; strict assertions retained. |
| `packages/simulation/src/__tests__/crisis-fixtures.test.ts` | Ruleset, appended keys, fixture/pin or historical projection only; strict assertions retained. |
| `packages/simulation/src/__tests__/household-week.test.ts` | Ruleset, appended keys, fixture/pin or historical projection only; strict assertions retained. |
| `packages/simulation/src/__tests__/law-fixture.test.ts` | Ruleset, appended keys, fixture/pin or historical projection only; strict assertions retained. |
| `packages/simulation/src/__tests__/npc-bonds-imports.test.ts` | Ruleset, appended keys, fixture/pin or historical projection only; strict assertions retained. |
| `packages/simulation/src/__tests__/npc-homes.test.ts` | Ruleset, appended keys, fixture/pin or historical projection only; strict assertions retained. |
| `packages/simulation/src/__tests__/npc-interaction-imports.test.ts` | Ruleset, appended keys, fixture/pin or historical projection only; strict assertions retained. |
| `packages/simulation/src/__tests__/npc-interaction-simple.test.ts` | Ruleset, appended keys, fixture/pin or historical projection only; strict assertions retained. |
| `packages/simulation/src/__tests__/npc-interaction-week.test.ts` | Ruleset, appended keys, fixture/pin or historical projection only; strict assertions retained. |
| `packages/simulation/src/__tests__/npc-ntr-imports.test.ts` | Ruleset, appended keys, fixture/pin or historical projection only; strict assertions retained. |
| `packages/simulation/src/__tests__/smithy-data.test.ts` | Ruleset, appended keys, fixture/pin or historical projection only; strict assertions retained. |
| `packages/ui/src/__tests__/npc-interaction-forecast.test.ts` | Ruleset, appended keys, fixture/pin or historical projection only; strict assertions retained. |
| `packages/ui/src/__tests__/v14-load.test.ts` | Ruleset, appended keys, fixture/pin or historical projection only; strict assertions retained. |
| `packages/ui/src/__tests__/v16-load.test.ts` | Ruleset, appended keys, fixture/pin or historical projection only; strict assertions retained. |
| `packages/ui/src/__tests__/v17-load.test.ts` | Ruleset, appended keys, fixture/pin or historical projection only; strict assertions retained. |
| `packages/ui/src/__tests__/v18-load.test.ts` | Ruleset, appended keys, fixture/pin or historical projection only; strict assertions retained. |
| `packages/ui/src/__tests__/world-session.test.ts` | Ruleset, appended keys, fixture/pin or historical projection only; strict assertions retained. |
| `packages/core/src/__tests__/helpers/npcs.ts` | Ruleset, appended keys, fixture/pin or historical projection only; strict assertions retained. |
| `packages/simulation/src/__tests__/guard-bot/properties.ts` | Ruleset, appended keys, fixture/pin or historical projection only; strict assertions retained. |
| `packages/simulation/src/__tests__/fixtures/p7e-e2-path-diff.ts` | Ruleset, appended keys, fixture/pin or historical projection only; strict assertions retained. |
| `tests/e2e/mansion-rooms.spec.ts` | Read-only adaptation; not executed on TUF. |
| `tests/e2e/society.spec.ts` | Read-only adaptation; not executed on TUF. |
| `tests/e2e/tile-save.spec.ts` | Read-only adaptation; not executed on TUF. |
| `tests/e2e/world-session.spec.ts` | Read-only adaptation; not executed on TUF. |

Approved existing files requiring no edit on this base:

- `packages/simulation/src/__tests__/guard-bot-fixes.test.ts`
- `packages/simulation/src/__tests__/guard-bot-self.test.ts`
- `packages/simulation/src/__tests__/guard-bot.test.ts`
- `packages/simulation/src/__tests__/npc-ntr-command.test.ts`
- `packages/simulation/src/__tests__/npc-ntr-hooks.test.ts`
- `packages/simulation/src/__tests__/npc-ntr-week.test.ts`

## New tests and fixtures

- `packages/core/src/lipstick/__tests__/catalog.test.ts`
- `packages/core/src/lipstick/__tests__/fixtures/occupied-v20.json`
- `packages/core/src/lipstick/__tests__/invariants.test.ts`
- `packages/persistence/src/__tests__/fixtures/society-v21/life-5-weeks.json`
- `packages/persistence/src/__tests__/fixtures/society-v21/life-crime-death.json`
- `packages/persistence/src/__tests__/fixtures/society-v21/life-crime-raid.json`
- `packages/persistence/src/__tests__/fixtures/society-v21/life-crime-robbery.json`
- `packages/persistence/src/__tests__/fixtures/society-v21/life-crime-wound.json`
- `packages/persistence/src/__tests__/fixtures/society-v21/life-demand-card.json`
- `packages/persistence/src/__tests__/fixtures/society-v21/life-laws.json`
- `packages/persistence/src/__tests__/fixtures/society-v21/life-new-game.json`
- `packages/persistence/src/__tests__/fixtures/society-v21/life-rebellion-last-week.json`
- `packages/persistence/src/__tests__/fixtures/society-v21/new-game.json`
- `packages/persistence/src/__tests__/upgrade-v20.test.ts`
- `packages/simulation/src/__tests__/baseline.test.ts`
- `packages/simulation/src/__tests__/fixtures/base-v20.json`
- `packages/simulation/src/__tests__/fixtures/catalog-golden.json`

Outside-allowlist files: []. BOM delta: []. EOF delta: []. Rewritten v1–v20 saves: [].

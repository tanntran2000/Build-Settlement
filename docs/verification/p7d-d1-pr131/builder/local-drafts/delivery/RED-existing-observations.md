
# Existing-file RED observations

Every failing case below is preserved as observed. Passing cases in the same file are controls of unchanged behavior. No post-run assertion or fixture repair was performed. Complete outputs are the named runner logs.

## packages/persistence/src/__tests__/character-life-save.test.ts

Runner `red-ex-character-life-save`: 21 controls passed / 2 failed; child 1, runner 0.

| Failing case | Observed first error | Location |
|---|---|---|
| round-trips a valid session as detached data in its own format | AssertionError: expected { …(3) } to deeply equal { …(3) } | packages/persistence/src/__tests__/character-life-save.test.ts:20:52 |
| keeps the generic incompatible message for a v3 envelope with the wrong format | AssertionError: expected 'tile-society-16' to be 'tile-society-17' // Object.is equality | packages/persistence/src/__tests__/character-life-save.test.ts:94:30 |

## packages/ui/src/__tests__/character-life-session.test.ts

Runner `red-ex-character-life-session`: 63 controls passed / 0 failed; child 0, runner 0.

Full passing control file. No first failure.

## packages/simulation/src/__tests__/character-life-command.test.ts

Runner `red-ex-clc`: 36 controls passed / 0 failed; child 0, runner 0.

Full passing control file. No first failure.

## packages/simulation/src/__tests__/craft-week.test.ts

Runner `red-ex-craft-week`: 79 controls passed / 3 failed; child 1, runner 0.

| Failing case | Observed first error | Location |
|---|---|---|
| preserves all no-order reports and item states for sixty weeks at seed 0 | See complete log | See complete log |
| preserves all no-order reports and item states for sixty weeks at seed 42 | See complete log | See complete log |
| preserves all no-order reports and item states for sixty weeks at seed 20261028 | AssertionError: expected 'tile-society-16' to be 'tile-society-17' // Object.is equality | packages/simulation/src/__tests__/craft-week.test.ts:40:35 |

## packages/core/src/trial/__tests__/crime.test.ts

Runner `red-ex-crime`: 25 controls passed / 1 failed; child 1, runner 0.

| Failing case | Observed first error | Location |
|---|---|---|
| starts v6 with neutral standing and no fall cause | AssertionError: expected [ 'tile-society-16', 50, null ] to deeply equal [ 'tile-society-17', 50, null ] | packages/core/src/trial/__tests__/crime.test.ts:7:151 |

## packages/core/src/trial/__tests__/crisis.test.ts

Runner `red-ex-crisis`: 16 controls passed / 1 failed; child 1, runner 0.

| Failing case | Observed first error | Location |
|---|---|---|
| starts v4 calm with no card | AssertionError: expected 'tile-society-16' to be 'tile-society-17' // Object.is equality | packages/core/src/trial/__tests__/crisis.test.ts:6:22 |

## packages/simulation/src/__tests__/end-week-checks.test.ts

Runner `red-ex-end-week-checks`: 14 controls passed / 1 failed; child 1, runner 0.

| Failing case | Observed first error | Location |
|---|---|---|
| the NPC handler reads an NPC command revision as often as main | Error: {"code":"INVALID_STATE","message":"World session is invalid; nothing was changed."} | packages/simulation/src/__tests__/end-week-checks.test.ts:180:30 |

## packages/ui/src/__tests__/npc-interaction-forecast.test.ts

Runner `red-ex-forecast`: 0 controls passed / 1 failed; child 1, runner 0.

| Failing case | Observed first error | Location |
|---|---|---|
| ordered rest forecasts use the same paid-wage opening as End Week | AssertionError: Valid v17 hand-authored fixture must import through the real codec: expected false to be true // Object.is equality | packages/ui/src/__tests__/npc-interaction-forecast.test.ts:59:97 |

## packages/simulation/src/__tests__/household-week.test.ts

Runner `red-ex-household-week`: 8 controls passed / 8 failed; child 1, runner 0.

| Failing case | Observed first error | Location |
|---|---|---|
| at 1 → 0, unpaid 2 and stress hits 0 determine renewal | See complete log | See complete log |
| at 1 → 0, unpaid 3 and stress hits 0 determine renewal | See complete log | See complete log |
| at 1 → 0, unpaid 0 and stress hits 2 determine renewal | See complete log | See complete log |
| at 1 → 0, unpaid 0 and stress hits 3 determine renewal | AssertionError: expected 'tile-society-16' to be 'tile-society-17' // Object.is equality | packages/simulation/src/__tests__/household-week.test.ts:31:50 |
| renews 20 weeks at wage 1000 rounded up to 2000, clears notice and counters | See complete log | See complete log |
| renews 20 weeks at wage 2000 rounded up to 3000, clears notice and counters | AssertionError: expected 'tile-society-16' to be 'tile-society-17' // Object.is equality | packages/simulation/src/__tests__/household-week.test.ts:31:50 |
| accepts lifelong with no wage or term and declines with a current-week cooldown | AssertionError: expected 'tile-society-16' to be 'tile-society-17' // Object.is equality | packages/simulation/src/__tests__/household-week.test.ts:31:50 |
| reports notice refusals atomically and uses B3 released for an explicit let-go | AssertionError: expected 'tile-society-16' to be 'tile-society-17' // Object.is equality | packages/simulation/src/__tests__/household-week.test.ts:31:50 |

## packages/simulation/src/__tests__/npc-interaction-imports.test.ts

Runner `red-ex-imports`: 2 controls passed / 3 failed; child 1, runner 0.

| Failing case | Observed first error | Location |
|---|---|---|
| chains v14 Mansion conversion into v15 interaction conversion for portable and detached saves | AssertionError: life-5-weeks.json: expected 'tile-society-16' to be 'tile-society-17' // Object.is equality | packages/simulation/src/__tests__/npc-interaction-imports.test.ts:120:57 |
| refuses forged v15 fields and invalid current logs without repairing or refilling | AssertionError: expected { success: false, error: { …(2) } } to strictly equal { success: false, error: { …(2) } } | packages/simulation/src/__tests__/npc-interaction-imports.test.ts:161:61 |
| round-trips 100 NPCs with full histories and interaction state within one MiB | AssertionError: Generated full-history NPC has interaction: expected { weeksNeglected: +0, …(4) } to strictly equal { weeksNeglected: +0, …(5) } | packages/simulation/src/__tests__/npc-interaction-imports.test.ts:193:101 |

## packages/core/src/interaction/__tests__/npc-interaction-data.test.ts

Runner `red-ex-interaction-data`: 3 controls passed / 2 failed; child 1, runner 0.

| Failing case | Observed first error | Location |
|---|---|---|
| new game appends the Player road and generated NPC intent arc and secret | AssertionError: expected [ 'character', 'profile', …(3) ] to strictly equal [ 'character', 'profile', …(4) ] | packages/core/src/interaction/__tests__/npc-interaction-data.test.ts:152:42 |
| validates contiguous five-entry logs and matching pending refusal | AssertionError: expected false to be true // Object.is equality | packages/core/src/interaction/__tests__/npc-interaction-data.test.ts:183:42 |

## packages/persistence/src/__tests__/items-rebuild-order.test.ts

Runner `red-ex-items-rebuild-order`: 1 controls passed / 8 failed; child 1, runner 0.

| Failing case | Observed first error | Location |
|---|---|---|
| refuses byte-changing equipment slot order while its canonical counterpart round-trips exactly | See complete log | See complete log |
| refuses byte-changing equipment character order while its canonical counterpart round-trips exactly | See complete log | See complete log |
| refuses byte-changing inventory instance key order while its canonical counterpart round-trips exactly | See complete log | See complete log |
| refuses byte-changing consumable instance key order while its canonical counterpart round-trips exactly | See complete log | See complete log |
| refuses byte-changing stored instance key order while its canonical counterpart round-trips exactly | See complete log | See complete log |
| refuses byte-changing equipped instance key order while its canonical counterpart round-trips exactly | See complete log | See complete log |
| refuses byte-changing storage wrapper key order while its canonical counterpart round-trips exactly | See complete log | See complete log |
| refuses byte-changing item-state key order while its canonical counterpart round-trips exactly | AssertionError: expected { success: false, error: { …(2) } } to match object { success: false, …(1) } | packages/persistence/src/__tests__/items-rebuild-order.test.ts:60:52 |

## packages/core/src/trial/__tests__/items.test.ts

Runner `red-ex-items`: 16 controls passed / 1 failed; child 1, runner 0.

| Failing case | Observed first error | Location |
|---|---|---|
| starts society v9 with a deterministic 4/2/2 market and an empty inventory | AssertionError: expected 'tile-society-16' to be 'tile-society-17' // Object.is equality | packages/core/src/trial/__tests__/items.test.ts:9:50 |

## packages/core/src/trial/__tests__/law.test.ts

Runner `red-ex-law`: 22 controls passed / 1 failed; child 1, runner 0.

| Failing case | Observed first error | Location |
|---|---|---|
| initializes v6 laws and refuses v5 | AssertionError: expected 'tile-society-16' to be 'tile-society-17' // Object.is equality | packages/core/src/trial/__tests__/law.test.ts:12:29 |

## packages/simulation/src/__tests__/mansion-needs-week.test.ts

Runner `red-ex-mansion-needs-week`: 15 controls passed / 1 failed; child 1, runner 0.

| Failing case | Observed first error | Location |
|---|---|---|
| preserves Order, crime draws and Gold bytes at zero penalty and threads opening stress into the targets | Error: World session is invalid; nothing was changed. | packages/simulation/src/__tests__/mansion-needs-week.test.ts:48:32 |

## tests/e2e/mansion-rooms.spec.ts

Runner `red-ex-mansion-rooms`: 12 controls passed / 4 failed; child 1, runner 0.

| Failing case | Observed first error | Location |
|---|---|---|
| tests\e2e\mansion-rooms.spec.ts:63:1 › imports a real v14 file at the title and opens the existing Report from the Throne Room | Error: expect(received).toBe(expected) // Object.is equality | tests/e2e/mansion-rooms.spec.ts:74:60 |
| tests\e2e\mansion-rooms.spec.ts:119:1 › continues a v14 IndexedDB slot with NPCs, workshop rows and an existing migration marker | Error: expect(received).toBe(expected) // Object.is equality | tests/e2e/mansion-rooms.spec.ts:170:42 |
| tests\e2e\mansion-rooms.spec.ts:178:1 › successfully imports a v14 checkpoint in game without writing the local slot | Error: expect(received).toBe(expected) // Object.is equality | tests/e2e/mansion-rooms.spec.ts:192:42 |
| tests\e2e\mansion-rooms.spec.ts:308:3 › R3-01 preserves intact v14 inserted between IndexedDB reads | Error: expect(received).toBe(expected) // Object.is equality | tests/e2e/mansion-rooms.spec.ts:348:76 |

## packages/simulation/src/__tests__/npc-acquisition.test.ts

Runner `red-ex-npc-acquisition`: 8 controls passed / 1 failed; child 1, runner 0.

| Failing case | Observed first error | Location |
|---|---|---|
| P7-B weekly acquisition > keeps an empty no-market report byte-identical to the city week plus Mansion and purse | AssertionError: expected false to be true // Object.is equality | packages/simulation/src/__tests__/npc-acquisition.test.ts:113:30 |

## packages/core/src/world/__tests__/npc-generator.test.ts

Runner `red-ex-npc-generator`: 48 controls passed / 4 failed; child 1, runner 0.

| Failing case | Observed first error | Location |
|---|---|---|
| seeded NPC generation > pins seed 0 week 1 from guild slot 0 | See complete log | See complete log |
| seeded NPC generation > pins seed 42 week 3 from auction-house slot 2 | See complete log | See complete log |
| seeded NPC generation > pins seed 2026 week 4 from slave-market slot lot | See complete log | See complete log |
| seeded NPC generation > pins seed 2026 week 1 from auction-house slot lot | AssertionError: expected { weeksNeglected: +0, …(4) } to strictly equal { weeksNeglected: +0, …(5) } | packages/core/src/world/__tests__/npc-generator.test.ts:60:39 |

## packages/simulation/src/__tests__/npc-homes.test.ts

Runner `red-ex-npc-homes`: 9 controls passed / 1 failed; child 1, runner 0.

| Failing case | Observed first error | Location |
|---|---|---|
| NPC homes and v16 saves > starts New Game with no NPCs or profiles, 120 Gold, and both fixed L1 homes | AssertionError: expected [ Array(2) ] to strictly equal [ Array(2) ] | packages/simulation/src/__tests__/npc-homes.test.ts:118:91 |

## packages/persistence/src/__tests__/npc-life-records.test.ts

Runner `red-ex-npc-life-records`: 10 controls passed / 2 failed; child 1, runner 0.

| Failing case | Observed first error | Location |
|---|---|---|
| matches v16 and v17 checkpoint filenames and round-trips every current life checkpoint byte-identically | AssertionError: expected 'tile-society-16' to be 'tile-society-17' // Object.is equality | packages/persistence/src/__tests__/npc-life-records.test.ts:70:51 |
| round-trips exhausted life, levels and full history without resetting state in the current checkpoint | AssertionError: expected 'tile-society-16' to be 'tile-society-17' // Object.is equality | packages/persistence/src/__tests__/npc-life-records.test.ts:81:41 |

## packages/simulation/src/__tests__/npc-life-week.test.ts

Runner `red-ex-npc-life-week`: 42 controls passed / 1 failed; child 1, runner 0.

| Failing case | Observed first error | Location |
|---|---|---|
| item context and Character Life integration > keeps every no-NPC result byte-identical to the delegated path plus Mansion and purse | AssertionError: expected false to be true // Object.is equality | packages/simulation/src/__tests__/npc-life-week.test.ts:228:25 |

## packages/core/src/world/__tests__/npc-life.test.ts

Runner `red-ex-npc-life`: 57 controls passed / 1 failed; child 1, runner 0.

| Failing case | Observed first error | Location |
|---|---|---|
| seeded life and ages > initializes generated live NPC records with interaction last and isolates nested state | AssertionError: expected [ 'character', 'traits', …(4) ] to deeply equal [ 'character', 'traits', …(7) ] | packages/core/src/world/__tests__/npc-life.test.ts:94:32 |

## packages/core/src/trial/__tests__/order.test.ts

Runner `red-ex-order`: 61 controls passed / 1 failed; child 1, runner 0.

| Failing case | Observed first error | Location |
|---|---|---|
| creates isolated v3 order and three research topics | AssertionError: expected 'tile-society-16' to be 'tile-society-17' // Object.is equality | packages/core/src/trial/__tests__/order.test.ts:33:31 |

## packages/core/src/trial/__tests__/outside.test.ts

Runner `red-ex-outside`: 31 controls passed / 1 failed; child 1, runner 0.

| Failing case | Observed first error | Location |
|---|---|---|
| creates isolated society v3 outside state, full deposits and zero stocks | AssertionError: expected 'tile-society-16' to be 'tile-society-17' // Object.is equality | packages/core/src/trial/__tests__/outside.test.ts:21:22 |

## packages/persistence/src/__tests__/session-records.test.ts

Runner `red-ex-session-records`: 125 controls passed / 9 failed; child 1, runner 0.

| Failing case | Observed first error | Location |
|---|---|---|
| round trips fixture society-v16/life-5-weeks.json | See complete log | See complete log |
| round trips fixture society-v16/life-crime-death.json | See complete log | See complete log |
| round trips fixture society-v16/life-crime-raid.json | See complete log | See complete log |
| round trips fixture society-v16/life-crime-robbery.json | See complete log | See complete log |
| round trips fixture society-v16/life-crime-wound.json | See complete log | See complete log |
| round trips fixture society-v16/life-demand-card.json | See complete log | See complete log |
| round trips fixture society-v16/life-laws.json | See complete log | See complete log |
| round trips fixture society-v16/life-new-game.json | See complete log | See complete log |
| round trips fixture society-v16/life-rebellion-last-week.json | AssertionError: expected true to be false // Object.is equality | packages/persistence/src/__tests__/session-records.test.ts:17:32 |

## packages/core/src/world/__tests__/session.test.ts

Runner `red-ex-session`: 23 controls passed / 2 failed; child 1, runner 0.

| Failing case | Observed first error | Location |
|---|---|---|
| matches all 90 scenario tiles for seed 0 | See complete log | See complete log |
| matches all 90 scenario tiles for seed 4294967295 | AssertionError: expected 'tile-society-16' to be 'tile-society-17' // Object.is equality | packages/core/src/world/__tests__/session.test.ts:32:48 |

## packages/core/src/mansion/__tests__/shape.test.ts

Runner `red-ex-shape`: 10 controls passed / 11 failed; child 1, runner 0.

| Failing case | Observed first error | Location |
|---|---|---|
| starts v16 with two empty rooms and eight weeks of grace | AssertionError: expected 'tile-society-16' to be 'tile-society-17' // Object.is equality | packages/core/src/mansion/__tests__/shape.test.ts:14:41 |
| keeps bed capacity independent of furnishing slots and round-trips exact bytes | AssertionError: expected 'tile-society-16' to be 'tile-society-17' // Object.is equality | packages/core/src/mansion/__tests__/shape.test.ts:27:41 |
| rejects hall-with-room in v16 | See complete log | See complete log |
| rejects estate-without-room in v16 | See complete log | See complete log |
| rejects unknown-room in v16 | See complete log | See complete log |
| rejects too-many-residents in v16 | See complete log | See complete log |
| rejects too-many-beds in v16 | See complete log | See complete log |
| rejects too-many-furnishings in v16 | See complete log | See complete log |
| rejects two-wives in v16 | See complete log | See complete log |
| rejects needs-out-of-range in v16 | AssertionError: expected 'tile-society-16' to be 'tile-society-17' // Object.is equality | packages/core/src/mansion/__tests__/shape.test.ts:27:41 |
| rejects five Concubines in a valid Maids’ Quarters placement | AssertionError: expected 'tile-society-16' to be 'tile-society-17' // Object.is equality | packages/core/src/mansion/__tests__/shape.test.ts:65:41 |

## packages/simulation/src/__tests__/npc-interaction-simple.test.ts

Runner `red-ex-simple`: 14 controls passed / 5 failed; child 1, runner 0.

| Failing case | Observed first error | Location |
|---|---|---|
| a valid imported full log cannot refill through clear rejoin or reload | AssertionError: Valid v17 hand-authored fixture must import through the real codec: expected false to be true // Object.is equality | packages/simulation/src/__tests__/npc-interaction-simple.test.ts:73:97 |
| refuses stale revision and invalid payload atomically | AssertionError: Valid v17 hand-authored fixture must import through the real codec: expected false to be true // Object.is equality | packages/simulation/src/__tests__/npc-interaction-simple.test.ts:73:97 |
| ANSWER_NOTICE on an imported request follows C2 choice rules atomically | AssertionError: Valid v17 hand-authored fixture must import through the real codec: expected false to be true // Object.is equality | packages/simulation/src/__tests__/npc-interaction-simple.test.ts:73:97 |
| AstraP1: Order rest recovers an exhausted posted NPC exactly once | AssertionError: Valid v17 hand-authored fixture must import through the real codec: expected false to be true // Object.is equality | packages/simulation/src/__tests__/npc-interaction-simple.test.ts:73:97 |
| AstraP2: Talk truncates imported fractional familiarity to an integer | AssertionError: Valid v17 hand-authored fixture must import through the real codec: expected false to be true // Object.is equality | packages/simulation/src/__tests__/npc-interaction-simple.test.ts:73:97 |

## packages/simulation/src/__tests__/smithy-data.test.ts

Runner `red-ex-smithy-data`: 6 controls passed / 1 failed; child 1, runner 0.

| Failing case | Observed first error | Location |
|---|---|---|
| starts ruleset 09 with the exact active Specialist Smithy staffed by Makers | AssertionError: expected 'tile-society-16' to be 'tile-society-17' // Object.is equality | packages/simulation/src/__tests__/smithy-data.test.ts:22:51 |

## tests/e2e/society.spec.ts

Runner `red-ex-society-e2e`: 12 controls passed / 7 failed; child 1, runner 0.

| Failing case | Observed first error | Location |
|---|---|---|
| tests\e2e\society.spec.ts:15:2 › one society New Game at / | Error: expect(received).toBe(expected) // Object.is equality | tests/e2e/society.spec.ts:17:76 |
| tests\e2e\society.spec.ts:15:2 › one society New Game at /?mode=weekly | Error: expect(received).toBe(expected) // Object.is equality | tests/e2e/society.spec.ts:17:76 |
| tests\e2e\society.spec.ts:15:2 › one society New Game at /?mode=tiles | Error: expect(received).toBe(expected) // Object.is equality | tests/e2e/society.spec.ts:17:76 |
| tests\e2e\society.spec.ts:15:2 › one society New Game at /?mode=population | Error: expect(received).toBe(expected) // Object.is equality | tests/e2e/society.spec.ts:17:76 |
| tests\e2e\society.spec.ts:15:2 › one society New Game at /?mode=world | Error: expect(received).toBe(expected) // Object.is equality | tests/e2e/society.spec.ts:17:76 |
| tests\e2e\society.spec.ts:15:2 › one society New Game at /?mode=world-npc | Error: expect(received).toBe(expected) // Object.is equality | tests/e2e/society.spec.ts:17:76 |
| tests\e2e\society.spec.ts:15:2 › one society New Game at /?mode=world-life | Error: expect(received).toBe(expected) // Object.is equality | tests/e2e/society.spec.ts:17:76 |

## packages/persistence/src/__tests__/society-new-game-fixture.test.ts

Runner `red-ex-society-new-game`: 9 controls passed / 1 failed; child 1, runner 0.

| Failing case | Observed first error | Location |
|---|---|---|
| pins the society new-game tile save bytes | AssertionError: expected '{"format":"haven.tile-trial.save","sc…' to be '{"format":"haven.tile-trial.save","sc…' // Object.is equality | packages/persistence/src/__tests__/society-new-game-fixture.test.ts:15:23 |

## packages/core/src/trial/__tests__/society-p7b.test.ts

Runner `red-ex-society-p7b`: 12 controls passed / 2 failed; child 1, runner 0.

| Failing case | Observed first error | Location |
|---|---|---|
| uses the v16 ruleset and refuses the v10 checkpoint unchanged | See complete log | See complete log |
| uses the v16 ruleset and refuses the v11 checkpoint unchanged | AssertionError: expected [ Array(2) ] to strictly equal [ Array(2) ] | packages/core/src/trial/__tests__/society-p7b.test.ts:92:75 |

## packages/persistence/src/__tests__/society-v9-fixture.test.ts

Runner `red-ex-society-v9`: 10 controls passed / 1 failed; child 1, runner 0.

| Failing case | Observed first error | Location |
|---|---|---|
| uses ruleset 17 for current factories | AssertionError: expected 'tile-society-16' to be 'tile-society-17' // Object.is equality | packages/persistence/src/__tests__/society-v9-fixture.test.ts:7:75 |

## packages/core/src/trial/__tests__/society.test.ts

Runner `red-ex-society`: 18 controls passed / 1 failed; child 1, runner 0.

| Failing case | Observed first error | Location |
|---|---|---|
| creates the spec section 3 new game | AssertionError: expected { rulesetId: 'tile-society-16', …(21) } to deeply equal { rulesetId: 'tile-society-17', …(21) } | packages/core/src/trial/__tests__/society.test.ts:7:21 |

## tests/e2e/tile-save.spec.ts

Runner `red-ex-tile-save`: 5 controls passed / 1 failed; child 1, runner 0.

| Failing case | Observed first error | Location |
|---|---|---|
| tests\e2e\tile-save.spec.ts:8:1 › exports a real file, restores a multiweek plan and resumes the same economics | Error: expect(received).toEqual(expected) // deep equality | tests/e2e/tile-save.spec.ts:12:216 |

## packages/persistence/src/__tests__/upgrade-v14.test.ts

Runner `red-ex-upgrade-v14`: 5 controls passed / 10 failed; child 1, runner 0.

| Failing case | Observed first error | Location |
|---|---|---|
| loads life-5-weeks.json as v17 with grace from its saved week | See complete log | See complete log |
| loads life-crime-death.json as v17 with grace from its saved week | See complete log | See complete log |
| loads life-crime-raid.json as v17 with grace from its saved week | See complete log | See complete log |
| loads life-crime-robbery.json as v17 with grace from its saved week | See complete log | See complete log |
| loads life-crime-wound.json as v17 with grace from its saved week | See complete log | See complete log |
| loads life-demand-card.json as v17 with grace from its saved week | See complete log | See complete log |
| loads life-laws.json as v17 with grace from its saved week | See complete log | See complete log |
| loads life-new-game.json as v17 with grace from its saved week | See complete log | See complete log |
| loads life-rebellion-last-week.json as v17 with grace from its saved week | AssertionError: expected 'tile-society-16' to be 'tile-society-17' // Object.is equality | packages/persistence/src/__tests__/upgrade-v14.test.ts:18:48 |
| converts the city-only fixture through its city reader | AssertionError: expected 'tile-society-16' to be 'tile-society-17' // Object.is equality | packages/persistence/src/__tests__/upgrade-v14.test.ts:29:36 |

## packages/persistence/src/__tests__/upgrade-v15.test.ts

Runner `red-ex-upgrade-v15`: 2 controls passed / 2 failed; child 1, runner 0.

| Failing case | Observed first error | Location |
|---|---|---|
| upgrades each v15 fixture to v17 with only version and appended interaction fields | AssertionError: life-5-weeks.json: expected 'tile-society-16' to be 'tile-society-17' // Object.is equality | packages/persistence/src/__tests__/upgrade-v15.test.ts:57:57 |
| preserves a trained Player and reserves exactly one point when upgrading v15 | AssertionError: expected { …(5) } to strictly equal { …(6) } | packages/persistence/src/__tests__/upgrade-v15.test.ts:86:18 |

## packages/ui/src/__tests__/v14-load.test.ts

Runner `red-ex-v14-load`: 11 controls passed / 4 failed; child 1, runner 0.

| Failing case | Observed first error | Location |
|---|---|---|
| prepares decoded World and NPC World v14 states with their own shapes | AssertionError: expected 'tile-society-16' to be 'tile-society-17' // Object.is equality | packages/ui/src/__tests__/v14-load.test.ts:21:75 |
| loads v14 legacy without writes until the next successful save | See complete log | See complete log |
| loads v14 rows without writes until the next successful save | See complete log | See complete log |
| loads v14 detached rows without writes until the next successful save | AssertionError: expected 'tile-society-16' to be 'tile-society-17' // Object.is equality | packages/ui/src/__tests__/v14-load.test.ts:65:27 |

## packages/core/src/character/__tests__/validate.test.ts

Runner `red-ex-validate`: 19 controls passed / 88 failed; child 1, runner 0.

| Failing case | Observed first error | Location |
|---|---|---|
| isCharacterProfile > accepts a valid profile for each generated NPC | Error: Generated NPC fixture is invalid. | packages/core/src/__tests__/helpers/npcs.ts:72:21 |
| isPlayerCharacter > accepts a valid player | AssertionError: expected false to be true // Object.is equality | packages/core/src/character/__tests__/validate.test.ts:119:76 |
| isPlayerCharacter > rejects player occupation "governor" and age 17 | AssertionError: expected false to be true // Object.is equality | packages/core/src/character/__tests__/validate.test.ts:128:89 |
| isCharacterLifeSessionState > accepts a valid life session | Error: Generated NPC fixture is invalid. | packages/core/src/__tests__/helpers/npcs.ts:72:21 |
| isCharacterLifeSessionState > rejects session with profiles reordered, missing, extra, or extra top-level key | Error: Generated NPC fixture is invalid. | packages/core/src/__tests__/helpers/npcs.ts:72:21 |
| isCharacterLifeSessionState > rejects session with an NPC aged 17 | Error: Generated NPC fixture is invalid. | packages/core/src/__tests__/helpers/npcs.ts:72:21 |
| isCharacterLifeSessionState > rejects an NPC with the player id and an invalid player or base | Error: Generated NPC fixture is invalid. | packages/core/src/__tests__/helpers/npcs.ts:72:21 |
| live Character Life validation > live phases preserve strict saves | Error: Generated NPC fixture is invalid. | packages/core/src/__tests__/helpers/npcs.ts:72:21 |
| live Character Life validation > planning > rejects missing session key in both guards | See complete log | See complete log |
| live Character Life validation > planning > rejects extra session key in both guards | See complete log | See complete log |
| live Character Life validation > planning > rejects null city in both guards | See complete log | See complete log |
| live Character Life validation > planning > rejects invalid city phase in both guards | See complete log | See complete log |
| live Character Life validation > planning > rejects negative outside seed in both guards | See complete log | See complete log |
| live Character Life validation > planning > rejects unknown outside owner in both guards | See complete log | See complete log |
| live Character Life validation > planning > rejects unsupported generator in both guards | See complete log | See complete log |
| live Character Life validation > planning > rejects missing outside tiles in both guards | See complete log | See complete log |
| live Character Life validation > planning > rejects duplicate posts in both guards | See complete log | See complete log |
| live Character Life validation > planning > rejects locked post in both guards | See complete log | See complete log |
| live Character Life validation > planning > rejects invalid Player in both guards | See complete log | See complete log |
| live Character Life validation > planning > rejects NPC age 17 in both guards | See complete log | See complete log |
| live Character Life validation > planning > rejects NPC age 91 in both guards | See complete log | See complete log |
| live Character Life validation > planning > rejects Player id on NPC in both guards | See complete log | See complete log |
| live Character Life validation > planning > rejects mismatched profile in both guards | See complete log | See complete log |
| live Character Life validation > planning > rejects reordered profiles in both guards | See complete log | See complete log |
| live Character Life validation > planning > rejects missing profile in both guards | See complete log | See complete log |
| live Character Life validation > planning > rejects extra profile in both guards | See complete log | See complete log |
| live Character Life validation > planning > rejects sparse profiles in both guards | See complete log | See complete log |
| live Character Life validation > planning > rejects invalid profile axis in both guards | See complete log | See complete log |
| live Character Life validation > planning > rejects sparse city tiles in both guards | See complete log | See complete log |
| live Character Life validation > report > rejects missing session key in both guards | See complete log | See complete log |
| live Character Life validation > report > rejects extra session key in both guards | See complete log | See complete log |
| live Character Life validation > report > rejects null city in both guards | See complete log | See complete log |
| live Character Life validation > report > rejects invalid city phase in both guards | See complete log | See complete log |
| live Character Life validation > report > rejects negative outside seed in both guards | See complete log | See complete log |
| live Character Life validation > report > rejects unknown outside owner in both guards | See complete log | See complete log |
| live Character Life validation > report > rejects unsupported generator in both guards | See complete log | See complete log |
| live Character Life validation > report > rejects missing outside tiles in both guards | See complete log | See complete log |
| live Character Life validation > report > rejects duplicate posts in both guards | See complete log | See complete log |
| live Character Life validation > report > rejects locked post in both guards | See complete log | See complete log |
| live Character Life validation > report > rejects invalid Player in both guards | See complete log | See complete log |
| live Character Life validation > report > rejects NPC age 17 in both guards | See complete log | See complete log |
| live Character Life validation > report > rejects NPC age 91 in both guards | See complete log | See complete log |
| live Character Life validation > report > rejects Player id on NPC in both guards | See complete log | See complete log |
| live Character Life validation > report > rejects mismatched profile in both guards | See complete log | See complete log |
| live Character Life validation > report > rejects reordered profiles in both guards | See complete log | See complete log |
| live Character Life validation > report > rejects missing profile in both guards | See complete log | See complete log |
| live Character Life validation > report > rejects extra profile in both guards | See complete log | See complete log |
| live Character Life validation > report > rejects sparse profiles in both guards | See complete log | See complete log |
| live Character Life validation > report > rejects invalid profile axis in both guards | See complete log | See complete log |
| live Character Life validation > report > rejects sparse city tiles in both guards | Error: Generated NPC fixture is invalid. | packages/core/src/__tests__/helpers/npcs.ts:72:21 |
| live Character Life validation > planning > rejects city accessor without invoking it | See complete log | See complete log |
| live Character Life validation > planning > rejects outside accessor without invoking it | See complete log | See complete log |
| live Character Life validation > planning > rejects npcs accessor without invoking it | See complete log | See complete log |
| live Character Life validation > planning > rejects bonds accessor without invoking it | See complete log | See complete log |
| live Character Life validation > planning > rejects player accessor without invoking it | See complete log | See complete log |
| live Character Life validation > planning > rejects profiles accessor without invoking it | See complete log | See complete log |
| live Character Life validation > planning > rejects city tiles accessor without invoking it | See complete log | See complete log |
| live Character Life validation > planning > rejects NPC array entry accessor without invoking it | See complete log | See complete log |
| live Character Life validation > planning > rejects profile array entry accessor without invoking it | See complete log | See complete log |
| live Character Life validation > planning > rejects outside tile entry accessor without invoking it | See complete log | See complete log |
| live Character Life validation > report > rejects city accessor without invoking it | See complete log | See complete log |
| live Character Life validation > report > rejects outside accessor without invoking it | See complete log | See complete log |
| live Character Life validation > report > rejects npcs accessor without invoking it | See complete log | See complete log |
| live Character Life validation > report > rejects bonds accessor without invoking it | See complete log | See complete log |
| live Character Life validation > report > rejects player accessor without invoking it | See complete log | See complete log |
| live Character Life validation > report > rejects profiles accessor without invoking it | See complete log | See complete log |
| live Character Life validation > report > rejects city tiles accessor without invoking it | See complete log | See complete log |
| live Character Life validation > report > rejects NPC array entry accessor without invoking it | See complete log | See complete log |
| live Character Life validation > report > rejects profile array entry accessor without invoking it | See complete log | See complete log |
| live Character Life validation > report > rejects outside tile entry accessor without invoking it | Error: Generated NPC fixture is invalid. | packages/core/src/__tests__/helpers/npcs.ts:72:21 |
| live Character Life validation > planning > rejects inherited fields, symbols, hidden keys and class instances on session | See complete log | See complete log |
| live Character Life validation > planning > rejects inherited fields, symbols, hidden keys and class instances on city | See complete log | See complete log |
| live Character Life validation > planning > rejects inherited fields, symbols, hidden keys and class instances on Player | See complete log | See complete log |
| live Character Life validation > planning > rejects inherited fields, symbols, hidden keys and class instances on NPC profile | See complete log | See complete log |
| live Character Life validation > report > rejects inherited fields, symbols, hidden keys and class instances on session | See complete log | See complete log |
| live Character Life validation > report > rejects inherited fields, symbols, hidden keys and class instances on city | See complete log | See complete log |
| live Character Life validation > report > rejects inherited fields, symbols, hidden keys and class instances on Player | See complete log | See complete log |
| live Character Life validation > report > rejects inherited fields, symbols, hidden keys and class instances on NPC profile | Error: Generated NPC fixture is invalid. | packages/core/src/__tests__/helpers/npcs.ts:72:21 |
| live Character Life validation > planning > accepts null-prototype data and adult age endpoints | See complete log | See complete log |
| live Character Life validation > report > accepts null-prototype data and adult age endpoints | Error: Generated NPC fixture is invalid. | packages/core/src/__tests__/helpers/npcs.ts:72:21 |
| live Character Life validation > planning > live tile index accessors never run | See complete log | See complete log |
| live Character Life validation > report > live tile index accessors never run | Error: Generated NPC fixture is invalid. | packages/core/src/__tests__/helpers/npcs.ts:72:21 |
| live Character Life validation > planning > live map validates changed id while saves stay pinned | See complete log | See complete log |
| live Character Life validation > planning > live map validates changed terrain while saves stay pinned | See complete log | See complete log |
| live Character Life validation > planning > live map validates changed length while saves stay pinned | See complete log | See complete log |
| live Character Life validation > report > live map validates changed id while saves stay pinned | See complete log | See complete log |
| live Character Life validation > report > live map validates changed terrain while saves stay pinned | See complete log | See complete log |
| live Character Life validation > report > live map validates changed length while saves stay pinned | Error: Generated NPC fixture is invalid. | packages/core/src/__tests__/helpers/npcs.ts:72:21 |

## tests/e2e/world-session.spec.ts

Runner `red-ex-world-session-e2e`: 9 controls passed / 1 failed; child 1, runner 0.

| Failing case | Observed first error | Location |
|---|---|---|
| tests\e2e\world-session.spec.ts:22:1 › U7: fresh seeds differ but summary and rendered metadata reveal no hidden world data | Error: expect(received).toBe(expected) // Object.is equality | tests/e2e/world-session.spec.ts:23:675 |

## packages/ui/src/__tests__/world-session.test.ts

Runner `red-ex-world-session-ui`: 17 controls passed / 1 failed; child 1, runner 0.

| Failing case | Observed first error | Location |
|---|---|---|
| T-4: keeps preparing a valid decoded checkpoint at the byte cap even when canonical encoding expands | AssertionError: expected false to be true // Object.is equality | packages/ui/src/__tests__/world-session.test.ts:99:81 |

<!-- EVIDENCE-END -->

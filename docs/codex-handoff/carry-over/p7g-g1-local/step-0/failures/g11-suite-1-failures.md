| File | Test |
|---|---|
| packages/core/src/__tests__/catalog-data.test.ts | 'SOCIETY_TRIAL' keeps its approved canonical JSON hash |
| packages/core/src/__tests__/shipped-data.test.ts | shipped data checks > covers every exported data validator exactly once |
| packages/persistence/src/__tests__/character-life-save.test.ts | round-trips a valid session as detached data in its own format |
| packages/persistence/src/__tests__/character-life-save.test.ts | keeps the generic incompatible message for a v3 envelope with the wrong format |
| packages/persistence/src/__tests__/item-records.test.ts | loads every v17 Character Life fixture as current and round-trips exact bytes |
| packages/persistence/src/__tests__/items-rebuild-order.test.ts | refuses byte-changing equipment slot order while its canonical counterpart round-trips exactly |
| packages/persistence/src/__tests__/items-rebuild-order.test.ts | refuses byte-changing equipment character order while its canonical counterpart round-trips exactly |
| packages/persistence/src/__tests__/items-rebuild-order.test.ts | refuses byte-changing inventory instance key order while its canonical counterpart round-trips exactly |
| packages/persistence/src/__tests__/items-rebuild-order.test.ts | refuses byte-changing consumable instance key order while its canonical counterpart round-trips exactly |
| packages/persistence/src/__tests__/items-rebuild-order.test.ts | refuses byte-changing stored instance key order while its canonical counterpart round-trips exactly |
| packages/persistence/src/__tests__/items-rebuild-order.test.ts | refuses byte-changing equipped instance key order while its canonical counterpart round-trips exactly |
| packages/persistence/src/__tests__/items-rebuild-order.test.ts | refuses byte-changing storage wrapper key order while its canonical counterpart round-trips exactly |
| packages/persistence/src/__tests__/items-rebuild-order.test.ts | refuses byte-changing item-state key order while its canonical counterpart round-trips exactly |
| packages/persistence/src/__tests__/npc-life-records.test.ts | matches v16 and v17 checkpoint filenames and round-trips every current life checkpoint byte-identically |
| packages/persistence/src/__tests__/npc-life-records.test.ts | round-trips exhausted life, levels and full history without resetting state in the current checkpoint |
| packages/persistence/src/__tests__/session-records.test.ts | round trips fixture society-v23/life-5-weeks.json |
| packages/persistence/src/__tests__/session-records.test.ts | round trips fixture society-v23/life-crime-death.json |
| packages/persistence/src/__tests__/session-records.test.ts | round trips fixture society-v23/life-crime-raid.json |
| packages/persistence/src/__tests__/session-records.test.ts | round trips fixture society-v23/life-crime-robbery.json |
| packages/persistence/src/__tests__/session-records.test.ts | round trips fixture society-v23/life-crime-wound.json |
| packages/persistence/src/__tests__/session-records.test.ts | round trips fixture society-v23/life-demand-card.json |
| packages/persistence/src/__tests__/session-records.test.ts | round trips fixture society-v23/life-laws.json |
| packages/persistence/src/__tests__/session-records.test.ts | round trips fixture society-v23/life-new-game.json |
| packages/persistence/src/__tests__/session-records.test.ts | round trips fixture society-v23/life-rebellion-last-week.json |
| packages/persistence/src/__tests__/session-records.test.ts | rebuilds v12 detached rows with household NPCs and refuses the checkpoint without altering rows |
| packages/persistence/src/__tests__/society-new-game-fixture.test.ts | pins the society new-game tile save bytes |
| packages/persistence/src/__tests__/society-new-game-fixture.test.ts | pins the society new-game Character Life save bytes |
| packages/persistence/src/__tests__/society-new-game-fixture.test.ts | round-trips the pinned v16 Character Life checkpoint |
| packages/persistence/src/__tests__/society-new-game-fixture.test.ts | refuses edited v16 high without changing the checkpoint |
| packages/persistence/src/__tests__/society-new-game-fixture.test.ts | refuses edited v16 negative without changing the checkpoint |
| packages/persistence/src/__tests__/society-new-game-fixture.test.ts | refuses edited v16 fractional without changing the checkpoint |
| packages/persistence/src/__tests__/society-new-game-fixture.test.ts | refuses edited v16 missing score without changing the checkpoint |
| packages/persistence/src/__tests__/society-new-game-fixture.test.ts | refuses edited v16 extra score without changing the checkpoint |
| packages/persistence/src/__tests__/society-new-game-fixture.test.ts | refuses edited v16 missing research without changing the checkpoint |
| packages/persistence/src/__tests__/society-new-game-fixture.test.ts | refuses edited v16 unknown completed without changing the checkpoint |
| packages/persistence/src/__tests__/society-v9-fixture.test.ts | uses ruleset 17 for current factories |
| packages/persistence/src/__tests__/upgrade-v14.test.ts | loads life-5-weeks.json as v17 with grace from its saved week |
| packages/persistence/src/__tests__/upgrade-v14.test.ts | loads life-crime-death.json as v17 with grace from its saved week |
| packages/persistence/src/__tests__/upgrade-v14.test.ts | loads life-crime-raid.json as v17 with grace from its saved week |
| packages/persistence/src/__tests__/upgrade-v14.test.ts | loads life-crime-robbery.json as v17 with grace from its saved week |
| packages/persistence/src/__tests__/upgrade-v14.test.ts | loads life-crime-wound.json as v17 with grace from its saved week |
| packages/persistence/src/__tests__/upgrade-v14.test.ts | loads life-demand-card.json as v17 with grace from its saved week |
| packages/persistence/src/__tests__/upgrade-v14.test.ts | loads life-laws.json as v17 with grace from its saved week |
| packages/persistence/src/__tests__/upgrade-v14.test.ts | loads life-new-game.json as v17 with grace from its saved week |
| packages/persistence/src/__tests__/upgrade-v14.test.ts | loads life-rebellion-last-week.json as v17 with grace from its saved week |
| packages/persistence/src/__tests__/upgrade-v14.test.ts | converts the city-only fixture through its city reader |
| packages/persistence/src/__tests__/upgrade-v14.test.ts | places 1-level Mansion residents in order across 3 beds |
| packages/persistence/src/__tests__/upgrade-v14.test.ts | places 3-level Mansion residents in order across 30 beds |
| packages/persistence/src/__tests__/upgrade-v14.test.ts | keeps older and failed v14 files incompatible and categorizes damage in current files |
| packages/persistence/src/__tests__/upgrade-v15.test.ts | upgrades each v15 fixture to v17 with only version and appended interaction fields |
| packages/persistence/src/__tests__/upgrade-v15.test.ts | preserves a trained Player and reserves exactly one point when upgrading v15 |
| packages/persistence/src/__tests__/upgrade-v16.test.ts | upgrades a v16 life save with only the approved v17 paths |
| packages/persistence/src/__tests__/upgrade-v16.test.ts | upgrades v16 City World and NPC World without crossing formats |
| packages/persistence/src/__tests__/upgrade-v16.test.ts | carries v14 and v15 owned NPCs through the complete v17 chain |
| packages/persistence/src/__tests__/upgrade-v16.test.ts | accepts supported portable v16 and keeps v13 refused |
| packages/persistence/src/__tests__/upgrade-v16.test.ts | round trips current bond records and preserves historical rows |
| packages/persistence/src/__tests__/upgrade-v16.test.ts | dates every migrated secret from the saved week rather than the live log |
| packages/persistence/src/__tests__/upgrade-v17.test.ts | U002 adds only ntr and body and the ruleset while preserving exact old bytes |
| packages/persistence/src/__tests__/upgrade-v17.test.ts | U003 upgrades City World and NPC World without crossing formats |
| packages/persistence/src/__tests__/upgrade-v17.test.ts | U004 chains occupied v14 input all the way to v18 |
| packages/persistence/src/__tests__/upgrade-v17.test.ts | U004 chains occupied v15 input all the way to v18 |
| packages/persistence/src/__tests__/upgrade-v17.test.ts | U004 chains occupied v16 input all the way to v18 |
| packages/persistence/src/__tests__/upgrade-v17.test.ts | U005 loads portable v17 and detaches stored rows without rewriting historical input |
| packages/persistence/src/__tests__/upgrade-v17.test.ts | U006 requires and validates original v17 bonds with the exact row error |
| packages/persistence/src/__tests__/upgrade-v17.test.ts | U007 migrates empty counters and preserves them through both persistence paths |
| packages/persistence/src/__tests__/upgrade-v17.test.ts | U007 migrates positive outsider counters and preserves them through both persistence paths |
| packages/persistence/src/__tests__/upgrade-v17.test.ts | U007 migrates existing withPlayer counters and preserves them through both persistence paths |
| packages/persistence/src/__tests__/upgrade-v17.test.ts | U007 migrates large counters and preserves them through both persistence paths |
| packages/persistence/src/__tests__/upgrade-v17.test.ts | U007 migrates alias fallback counters and preserves them through both persistence paths |
| packages/persistence/src/__tests__/upgrade-v17.test.ts | U007 migrates precedence counters and preserves them through both persistence paths |
| packages/persistence/src/__tests__/upgrade-v17.test.ts | U007 migrates present zero counters and preserves them through both persistence paths |
| packages/persistence/src/__tests__/upgrade-v17.test.ts | U007 migrates present zero keeps outsider counters and preserves them through both persistence paths |
| packages/persistence/src/__tests__/upgrade-v17.test.ts | U007 migrates both partners with precedence counters and preserves them through both persistence paths |
| packages/persistence/src/__tests__/upgrade-v17.test.ts | U007 migrates alias and outsider counters and preserves them through both persistence paths |
| packages/persistence/src/__tests__/upgrade-v17.test.ts | U007 migrates zero-only counters counters and preserves them through both persistence paths |
| packages/persistence/src/__tests__/upgrade-v17.test.ts | U007 migrates aggregate counters only counters and preserves them through both persistence paths |
| packages/persistence/src/__tests__/upgrade-v17.test.ts | U007 migrates maximum outsider counters and preserves them through both persistence paths |
| packages/persistence/src/__tests__/upgrade-v17.test.ts | U007 migrates maximum Player counters and preserves them through both persistence paths |
| packages/persistence/src/__tests__/upgrade-v17.test.ts | U009 keeps v13 refused and current missing body unrepairable |
| packages/persistence/src/__tests__/upgrade-v17.test.ts | U009 keeps v13 refused and current broken sum unrepairable |
| packages/persistence/src/__tests__/upgrade-v17.test.ts | U009 keeps v13 refused and current missing how unrepairable |
| packages/persistence/src/__tests__/upgrade-v17.test.ts | U010 owns new records independently even when old NPC counters share an object |
| packages/persistence/src/__tests__/upgrade-v17.test.ts | U011 round trips 100 full NPC records within the unchanged 1 MiB cap |
| packages/persistence/src/__tests__/upgrade-v17.test.ts | C9F1 rejects a v14 checkpoint containing a v18-only Brothel without changing its source |
| packages/persistence/src/__tests__/upgrade-v17.test.ts | C9F1 rejects a v15 checkpoint containing a v18-only Brothel without changing its source |
| packages/persistence/src/__tests__/upgrade-v17.test.ts | C9F1 rejects a v16 checkpoint containing a v18-only Brothel without changing its source |
| packages/persistence/src/__tests__/upgrade-v17.test.ts | C9F1 rejects a v17 checkpoint containing a v18-only Brothel without changing its source |
| packages/persistence/src/__tests__/upgrade-v17.test.ts | C9F3 rejects letGo with a pending choice through the save validator |
| packages/persistence/src/__tests__/upgrade-v17.test.ts | C9F3 rejects letGo with a pending confrontation through the save validator |
| packages/persistence/src/__tests__/upgrade-v18.test.ts | D301 upgrades all ten frozen v18 saves with exactly the version paths and the shelf |
| packages/persistence/src/__tests__/upgrade-v18.test.ts | D302 appends only fresh condition and false strayed to owned NPCs through every format |
| packages/persistence/src/__tests__/upgrade-v18.test.ts | D303 reaches v19 from all frozen and occupied v14 saves |
| packages/persistence/src/__tests__/upgrade-v18.test.ts | D303 reaches v19 from all frozen and occupied v15 saves |
| packages/persistence/src/__tests__/upgrade-v18.test.ts | D303 reaches v19 from all frozen and occupied v16 saves |
| packages/persistence/src/__tests__/upgrade-v18.test.ts | D303 reaches v19 from all frozen and occupied v17 saves |
| packages/persistence/src/__tests__/upgrade-v18.test.ts | D304 refuses corrupt portable v18 and keeps original text, descriptors and stored rows |
| packages/persistence/src/__tests__/upgrade-v18.test.ts | D305 preserves midweek refusal, planned encounter and raised auction, then replays real commands |
| packages/persistence/src/__tests__/upgrade-v19.test.ts | C1_P01 upgrades all ten frozen v19 saves to the frozen v20 saves, adding only the shelf |
| packages/persistence/src/__tests__/upgrade-v19.test.ts | C1_P02 adds exactly the new fields for owned NPCs through every format and leaves the source alone |
| packages/persistence/src/__tests__/upgrade-v19.test.ts | C1_P09 refuses a current save whose gear record names an item that was never issued |
| packages/persistence/src/__tests__/upgrade-v19.test.ts | C1_P10 ends the week for a loaded save whose potion effects run out |
| packages/persistence/src/__tests__/upgrade-v20.test.ts | L1.2 upgrades v20 atomically, deterministically and only by the approved fields |
| packages/persistence/src/__tests__/upgrade-v20.test.ts | L1.2 upgrades ten frozen v20 saves and the chain from v14 without rewriting fixtures |
| packages/persistence/src/__tests__/upgrade-v20.test.ts | L1.2 builds the four crime fixtures through production commands and preserves their v20 twins |
| packages/persistence/src/__tests__/upgrade-v20.test.ts | TASK-54 'lord-print' 'cherry' 'last valid' week through 'Import' |
| packages/persistence/src/__tests__/upgrade-v20.test.ts | TASK-54 'lord-print' 'peach' 'last valid' week through 'Import' |
| packages/persistence/src/__tests__/upgrade-v20.test.ts | TASK-54 'npc-print' 'cherry' 'last valid' week through 'Import' |
| packages/persistence/src/__tests__/upgrade-v20.test.ts | TASK-54 'npc-print' 'peach' 'last valid' week through 'Import' |
| packages/persistence/src/__tests__/upgrade-v20.test.ts | TASK-54 'lipstick' 'cherry' 'last valid' week through 'Import' |
| packages/persistence/src/__tests__/upgrade-v20.test.ts | TASK-54 'lipstick' 'strawberry' 'last valid' week through 'Import' |
| packages/persistence/src/__tests__/upgrade-v21.test.ts | upgrades ten v21 saves without changing anything but ruleset and empty wander |
| packages/persistence/src/__tests__/upgrade-v21.test.ts | refuses known with log week offset -1 in every reader |
| packages/persistence/src/__tests__/upgrade-v21.test.ts | refuses known with log week offset 1 in every reader |
| packages/persistence/src/__tests__/upgrade-v21.test.ts | refuses meeting with log week offset -1 in every reader |
| packages/persistence/src/__tests__/upgrade-v21.test.ts | refuses meeting with log week offset 1 in every reader |
| packages/persistence/src/__tests__/upgrade-v21.test.ts | refuses goOut with log week offset -1 in every reader |
| packages/persistence/src/__tests__/upgrade-v21.test.ts | refuses goOut with log week offset 1 in every reader |
| packages/persistence/src/__tests__/upgrade-v21.test.ts | refuses visit with log week offset -1 in every reader |
| packages/persistence/src/__tests__/upgrade-v21.test.ts | refuses visit with log week offset 1 in every reader |
| packages/persistence/src/__tests__/upgrade-v21.test.ts | refuses persuade with log week offset -1 in every reader |
| packages/persistence/src/__tests__/upgrade-v21.test.ts | refuses persuade with log week offset 1 in every reader |
| packages/persistence/src/__tests__/upgrade-v21.test.ts | loads legacy log offset -1, talk=false, v21=false without rewriting its source |
| packages/persistence/src/__tests__/upgrade-v21.test.ts | loads legacy log offset -1, talk=false, v21=true without rewriting its source |
| packages/persistence/src/__tests__/upgrade-v21.test.ts | loads legacy log offset -1, talk=true, v21=false without rewriting its source |
| packages/persistence/src/__tests__/upgrade-v21.test.ts | loads legacy log offset -1, talk=true, v21=true without rewriting its source |
| packages/persistence/src/__tests__/upgrade-v21.test.ts | loads legacy log offset 1, talk=false, v21=false without rewriting its source |
| packages/persistence/src/__tests__/upgrade-v21.test.ts | loads legacy log offset 1, talk=false, v21=true without rewriting its source |
| packages/persistence/src/__tests__/upgrade-v21.test.ts | loads legacy log offset 1, talk=true, v21=false without rewriting its source |
| packages/persistence/src/__tests__/upgrade-v21.test.ts | loads legacy log offset 1, talk=true, v21=true without rewriting its source |
| packages/persistence/src/__tests__/upgrade-v22.test.ts | upgrades every frozen v22 life checkpoint, preserving every old field and source byte |
| packages/persistence/src/__tests__/upgrade-v22.test.ts | promotes each old posted NPC, adds no trained people, and appends keys |
| packages/persistence/src/__tests__/upgrade-v22.test.ts | recovers a v22 wrong-kind known part through file without changing source |
| packages/persistence/src/__tests__/upgrade-v22.test.ts | recovers a v22 wrong-kind known part through records without changing source |
| packages/persistence/src/__tests__/upgrade-v22.test.ts | does not recover a second malformed field through records |
| packages/persistence/src/__tests__/upgrade-v22.test.ts | room refusal names the first bad later row in current |
| packages/persistence/src/__tests__/upgrade-v22.test.ts | name refusal names the first bad later row in current |
| packages/persistence/src/__tests__/upgrade-v22.test.ts | bed refusal names the first bad later row in current |
| packages/persistence/src/__tests__/upgrade-v22.test.ts | post refusal names the first bad later row in current |
| packages/persistence/src/__tests__/upgrade-v22.test.ts | room refusal names the first bad later row in v22 |
| packages/persistence/src/__tests__/upgrade-v22.test.ts | name refusal names the first bad later row in v22 |
| packages/persistence/src/__tests__/upgrade-v22.test.ts | bed refusal names the first bad later row in v22 |
| packages/persistence/src/__tests__/upgrade-v22.test.ts | post refusal names the first bad later row in v22 |
| packages/persistence/src/__tests__/upgrade-v22.test.ts | home refusal names the first bad later row in v22 |
| packages/persistence/src/__tests__/upgrade-v22.test.ts | builds one shared city index for 100 v22 NPC rows |
| packages/persistence/src/__tests__/upgrade-v22.test.ts | names the affected later team when it has 0 leads |
| packages/persistence/src/__tests__/upgrade-v22.test.ts | names the affected later team when it has 2 leads |
| packages/persistence/src/__tests__/upgrade-v22.test.ts | loads a helper row before her lead and attributes duplicate names in record order |
| packages/persistence/src/__tests__/upgrade-v22.test.ts | keeps refusing a v21 wrong-kind known part through file |
| packages/persistence/src/__tests__/upgrade-v22.test.ts | keeps refusing a v21 wrong-kind known part through records |
| packages/persistence/src/__tests__/upgrade-v22.test.ts | names an earlier roster fault before a later health fault in current |
| packages/persistence/src/__tests__/upgrade-v22.test.ts | names an earlier roster fault before a later order fault in current |
| packages/persistence/src/__tests__/upgrade-v22.test.ts | names an earlier roster fault before a later player fault in current |
| packages/persistence/src/__tests__/upgrade-v22.test.ts | names an earlier roster fault before a later no player fault in current |
| packages/persistence/src/__tests__/upgrade-v22.test.ts | names an earlier roster fault before a later health fault in v22 |
| packages/persistence/src/__tests__/upgrade-v22.test.ts | names an earlier roster fault before a later order fault in v22 |
| packages/persistence/src/__tests__/upgrade-v22.test.ts | names an earlier roster fault before a later player fault in v22 |
| packages/persistence/src/__tests__/upgrade-v22.test.ts | names an earlier roster fault before a later no player fault in v22 |
| packages/simulation/src/__tests__/baseline.test.ts | L1 preserves all old fields of 500 generated NPC keys |
| packages/simulation/src/__tests__/catalog-golden.test.ts | keeps seed 0 byte-identical through 60 weeks of catalog commands |
| packages/simulation/src/__tests__/catalog-golden.test.ts | keeps seed 42 byte-identical through 60 weeks of catalog commands |
| packages/simulation/src/__tests__/catalog-golden.test.ts | keeps seed 20261028 byte-identical through 60 weeks of catalog commands |
| packages/simulation/src/__tests__/character-life-command.test.ts | full-session parity through two week cycles |
| packages/simulation/src/__tests__/character-life-command.test.ts | supported rejection parity and first-match taxonomy > 'BUILD' preserves fields/revision/phase ordering |
| packages/simulation/src/__tests__/character-life-command.test.ts | supported rejection parity and first-match taxonomy > 'REPLACE' preserves fields/revision/phase ordering |
| packages/simulation/src/__tests__/character-life-command.test.ts | supported rejection parity and first-match taxonomy > 'UPGRADE' preserves fields/revision/phase ordering |
| packages/simulation/src/__tests__/character-life-command.test.ts | supported rejection parity and first-match taxonomy > 'SET_WORKERS' preserves fields/revision/phase ordering |
| packages/simulation/src/__tests__/character-life-command.test.ts | supported rejection parity and first-match taxonomy > 'SET_ENABLED' preserves fields/revision/phase ordering |
| packages/simulation/src/__tests__/character-life-command.test.ts | supported rejection parity and first-match taxonomy > 'END_WEEK' preserves fields/revision/phase ordering |
| packages/simulation/src/__tests__/character-life-command.test.ts | supported rejection parity and first-match taxonomy > 'NEXT_WEEK' preserves fields/revision/phase ordering |
| packages/simulation/src/__tests__/character-life-command.test.ts | supported rejection parity and first-match taxonomy > 'ASSIGN_NPC' preserves fields/revision/phase ordering |
| packages/simulation/src/__tests__/character-life-command.test.ts | supported rejection parity and first-match taxonomy > 'UNASSIGN_NPC' preserves fields/revision/phase ordering |
| packages/simulation/src/__tests__/character-life-command.test.ts | supported rejection parity and first-match taxonomy > pins gameplay rejection codes on valid affordable or isolated fixtures |
| packages/simulation/src/__tests__/character-life-command.test.ts | own data and prototype taxonomy precedes session and revision > accepts null-prototype command data with identical complete results |
| packages/simulation/src/__tests__/craft-week-replay.test.ts | preserves all no-order reports and item states for sixty weeks at seed 0 |
| packages/simulation/src/__tests__/craft-week-replay.test.ts | preserves all no-order reports and item states for sixty weeks at seed 42 |
| packages/simulation/src/__tests__/craft-week-replay.test.ts | preserves all no-order reports and item states for sixty weeks at seed 20261028 |
| packages/simulation/src/__tests__/crisis-fixtures.test.ts | pins production-generated life-5-weeks bytes |
| packages/simulation/src/__tests__/crisis-fixtures.test.ts | pins production-generated life-demand-card bytes |
| packages/simulation/src/__tests__/crisis-fixtures.test.ts | pins production-generated life-rebellion-last-week bytes |
| packages/simulation/src/__tests__/end-week-checks.test.ts | End Week makes no extra copy |
| packages/simulation/src/__tests__/household-week.test.ts | at 1 → 0, unpaid 2 and stress hits 0 determine renewal |
| packages/simulation/src/__tests__/household-week.test.ts | at 1 → 0, unpaid 3 and stress hits 0 determine renewal |
| packages/simulation/src/__tests__/household-week.test.ts | at 1 → 0, unpaid 0 and stress hits 2 determine renewal |
| packages/simulation/src/__tests__/household-week.test.ts | at 1 → 0, unpaid 0 and stress hits 3 determine renewal |
| packages/simulation/src/__tests__/household-week.test.ts | renews 20 weeks at wage 1000 rounded up to 2000, clears notice and counters |
| packages/simulation/src/__tests__/household-week.test.ts | renews 20 weeks at wage 2000 rounded up to 3000, clears notice and counters |
| packages/simulation/src/__tests__/household-week.test.ts | accepts lifelong with no wage or term and declines with a current-week cooldown |
| packages/simulation/src/__tests__/household-week.test.ts | reports notice refusals atomically and uses B3 released for an explicit let-go |
| packages/simulation/src/__tests__/law-fixture.test.ts | pins the production-command Week 4 laws checkpoint and round-trips it |
| packages/simulation/src/__tests__/npc-bonds-imports.test.ts | imports a complete v17 bond session through the real codec |
| packages/simulation/src/__tests__/npc-bonds-imports.test.ts | preserves bonds through existing city and NPC commands |
| packages/simulation/src/__tests__/npc-bonds-imports.test.ts | preserves interaction report bytes while only adding state fields |
| packages/simulation/src/__tests__/npc-homes.test.ts | NPC homes and v16 saves > starts New Game with no NPCs or profiles, 120 Gold, and both fixed L1 homes |
| packages/simulation/src/__tests__/npc-interaction-imports.test.ts | chains v14 Mansion conversion into v15 interaction conversion for portable and detached saves |
| packages/simulation/src/__tests__/npc-interaction-imports.test.ts | refuses forged v15 fields and invalid current logs without repairing or refilling |
| packages/simulation/src/__tests__/npc-interaction-simple.test.ts | a valid imported full log cannot refill through clear rejoin or reload |
| packages/simulation/src/__tests__/npc-interaction-simple.test.ts | refuses stale revision and invalid payload atomically |
| packages/simulation/src/__tests__/npc-interaction-simple.test.ts | ANSWER_NOTICE on an imported request follows C2 choice rules atomically |
| packages/simulation/src/__tests__/npc-interaction-simple.test.ts | AstraP1: Order rest recovers an exhausted posted NPC exactly once |
| packages/simulation/src/__tests__/npc-interaction-simple.test.ts | AstraP2: Talk truncates imported fractional familiarity to an integer |
| packages/simulation/src/__tests__/npc-life-week.test.ts | item context and Character Life integration > keeps every no-NPC result byte-identical to the delegated path plus Mansion and purse |
| packages/simulation/src/__tests__/npc-ntr-week.test.ts | E2A_BASELINE zero gives complete main result bytes |
| packages/simulation/src/__tests__/npc-ntr-week.test.ts | E2A_BASELINE mansion gives complete main result bytes |
| packages/simulation/src/__tests__/npc-ntr-week.test.ts | E2A_BASELINE hall-39 gives complete main result bytes |
| packages/simulation/src/__tests__/npc-ntr-week.test.ts | E2A_BASELINE mixed gives complete main result bytes |
| packages/simulation/src/__tests__/smithy-data.test.ts | starts ruleset 09 with the exact active Specialist Smithy staffed by Makers |
| packages/simulation/src/__tests__/wander-visits.test.ts | refuses all five commands unchanged from a loaded legacy log offset -1, talk=false, v21=false |
| packages/simulation/src/__tests__/wander-visits.test.ts | refuses all five commands unchanged from a loaded legacy log offset -1, talk=false, v21=true |
| packages/simulation/src/__tests__/wander-visits.test.ts | refuses all five commands unchanged from a loaded legacy log offset -1, talk=true, v21=false |
| packages/simulation/src/__tests__/wander-visits.test.ts | refuses all five commands unchanged from a loaded legacy log offset -1, talk=true, v21=true |
| packages/simulation/src/__tests__/wander-visits.test.ts | refuses all five commands unchanged from a loaded legacy log offset 1, talk=false, v21=false |
| packages/simulation/src/__tests__/wander-visits.test.ts | refuses all five commands unchanged from a loaded legacy log offset 1, talk=false, v21=true |
| packages/simulation/src/__tests__/wander-visits.test.ts | refuses all five commands unchanged from a loaded legacy log offset 1, talk=true, v21=false |
| packages/simulation/src/__tests__/wander-visits.test.ts | refuses all five commands unchanged from a loaded legacy log offset 1, talk=true, v21=true |
| packages/simulation/src/__tests__/wander-visits.test.ts | prioritizes the stale log over points in all five availability paths |
| packages/simulation/src/__tests__/wander-visits.test.ts | prioritizes the stale log over refusal in all five availability paths |
| packages/simulation/src/__tests__/wander-visits.test.ts | preserves the wrong-revision answer for GO_OUT |
| packages/simulation/src/__tests__/wander-visits.test.ts | preserves the wrong-revision answer for ANSWER_MEETING |
| packages/simulation/src/__tests__/wander-visits.test.ts | repairs log offset -1 via End Week/Next Week, talk=false, v21=false, then allows GO_OUT |
| packages/simulation/src/__tests__/wander-visits.test.ts | repairs log offset -1 via End Week/Next Week, talk=false, v21=true, then allows GO_OUT |
| packages/simulation/src/__tests__/wander-visits.test.ts | repairs log offset -1 via End Week/Next Week, talk=true, v21=false, then allows GO_OUT |
| packages/simulation/src/__tests__/wander-visits.test.ts | repairs log offset -1 via End Week/Next Week, talk=true, v21=true, then allows GO_OUT |
| packages/simulation/src/__tests__/wander-visits.test.ts | repairs log offset 1 via End Week/Next Week, talk=false, v21=false, then allows GO_OUT |
| packages/simulation/src/__tests__/wander-visits.test.ts | repairs log offset 1 via End Week/Next Week, talk=false, v21=true, then allows GO_OUT |
| packages/simulation/src/__tests__/wander-visits.test.ts | repairs log offset 1 via End Week/Next Week, talk=true, v21=false, then allows GO_OUT |
| packages/simulation/src/__tests__/wander-visits.test.ts | repairs log offset 1 via End Week/Next Week, talk=true, v21=true, then allows GO_OUT |
| packages/ui/src/__tests__/character-life-session.test.ts | loads live and pinned v15 cities into a detached complete Life session without conversion or grants |
| packages/ui/src/__tests__/character-life-session.test.ts | prepare rebases revision and carries player/profiles; live unchanged |
| packages/ui/src/__tests__/character-life-session.test.ts | prepare rejects original get; nothing changes |
| packages/ui/src/__tests__/character-life-session.test.ts | fix2 F1: pending migration keeps saved B when legacy A is readable |
| packages/ui/src/__tests__/character-life-session.test.ts | fix2 F1: pending migration keeps saved B when legacy A is still blocked |
| packages/ui/src/__tests__/npc-interaction-forecast.test.ts | ordered rest forecasts use the same paid-wage opening as End Week |
| packages/ui/src/__tests__/v14-load.test.ts | prepares decoded World and NPC World v14 states with their own shapes |
| packages/ui/src/__tests__/v14-load.test.ts | loads v14 legacy without writes until the next successful save |
| packages/ui/src/__tests__/v14-load.test.ts | loads v14 rows without writes until the next successful save |
| packages/ui/src/__tests__/v14-load.test.ts | loads v14 detached rows without writes until the next successful save |
| packages/ui/src/__tests__/v16-load.test.ts | prepares occupied v14 v15 and v16 life loads at the saved week |
| packages/ui/src/__tests__/v16-load.test.ts | prepares occupied v16 NPC World and plain World with exact shapes |
| packages/ui/src/__tests__/v16-load.test.ts | reads supported historical local rows and backups without rewriting them |
| packages/ui/src/__tests__/v16-load.test.ts | rejects damaged v17 loads and preserves the previous checkpoint |
| packages/ui/src/__tests__/v17-load.test.ts | L001 prepares a v17 life load with complete values and exact ordered bytes |
| packages/ui/src/__tests__/v17-load.test.ts | L002 prepares a v17 NPC World load while preserving bonds and body counts |
| packages/ui/src/__tests__/v17-load.test.ts | L003 prepares v17 plain World without adding NPC or Player keys |
| packages/ui/src/__tests__/v17-load.test.ts | L004 upgrades v17 rows without rewriting either stored copy or migration marker |
| packages/ui/src/__tests__/v17-load.test.ts | L004 upgrades v17 legacy without rewriting either stored copy or migration marker |
| packages/ui/src/__tests__/v18-load.test.ts | D307 direct life loader accepts v18 and preserves ordered source |
| packages/ui/src/__tests__/v18-load.test.ts | D307 direct world loader accepts v18 and preserves ordered source |
| packages/ui/src/__tests__/v18-load.test.ts | D307 direct npc-world loader accepts v18 and preserves ordered source |
| packages/ui/src/__tests__/v18-load.test.ts | D308 reads detached v18 item and bonds rows without writing a slot or marker |
| packages/ui/src/__tests__/v18-load.test.ts | D309 preserves valid legacy v18 text and both version-list branches |
| packages/ui/src/__tests__/v18-load.test.ts | D309 preserves invalid legacy v18 text and both version-list branches |
| packages/ui/src/__tests__/v18-load.test.ts | D309 preserves current outer legacy v18 text and both version-list branches |
| packages/ui/src/__tests__/v18-load.test.ts | D309 preserves missing outer legacy v18 text and both version-list branches |
| packages/ui/src/__tests__/v18-load.test.ts | D310 revision conflict and corrupt current condition preserve live state and stored bytes |
| packages/ui/src/__tests__/v18-load.test.ts | C1_U01 every loader and the local slot accept v19, keep its bytes and show no Casual notice |
| packages/ui/src/__tests__/world-session.test.ts | T-4: keeps preparing a valid decoded checkpoint at the byte cap even when canonical encoding expands |
| packages/core/src/bonds/__tests__/npc-bonds-state.test.ts | appends empty bonds and the zero road to new games |
| packages/core/src/bonds/__tests__/npc-bonds-state.test.ts | preserves all v16 generator fields for fifty seeds and three sources |
| packages/core/src/character/__tests__/session.test.ts | createCharacterLifeSession > createCharacterLifeSession(0, valid) equals createNpcWorldSession(0) plus player and empty profiles, passes isCharacterLifeSessionState |
| packages/core/src/character/__tests__/validate.test.ts | isCharacterProfile > accepts a valid profile for each generated NPC |
| packages/core/src/character/__tests__/validate.test.ts | isCharacterLifeSessionState > accepts a valid life session |
| packages/core/src/character/__tests__/validate.test.ts | isCharacterLifeSessionState > rejects session with profiles reordered, missing, extra, or extra top-level key |
| packages/core/src/character/__tests__/validate.test.ts | isCharacterLifeSessionState > rejects session with an NPC aged 17 |
| packages/core/src/character/__tests__/validate.test.ts | isCharacterLifeSessionState > rejects an NPC with the player id and an invalid player or base |
| packages/core/src/character/__tests__/validate.test.ts | live Character Life validation > live phases preserve strict saves |
| packages/core/src/character/__tests__/validate.test.ts | live Character Life validation > planning > rejects missing session key in both guards |
| packages/core/src/character/__tests__/validate.test.ts | live Character Life validation > planning > rejects extra session key in both guards |
| packages/core/src/character/__tests__/validate.test.ts | live Character Life validation > planning > rejects null city in both guards |
| packages/core/src/character/__tests__/validate.test.ts | live Character Life validation > planning > rejects invalid city phase in both guards |
| packages/core/src/character/__tests__/validate.test.ts | live Character Life validation > planning > rejects negative outside seed in both guards |
| packages/core/src/character/__tests__/validate.test.ts | live Character Life validation > planning > rejects unknown outside owner in both guards |
| packages/core/src/character/__tests__/validate.test.ts | live Character Life validation > planning > rejects unsupported generator in both guards |
| packages/core/src/character/__tests__/validate.test.ts | live Character Life validation > planning > rejects missing outside tiles in both guards |
| packages/core/src/character/__tests__/validate.test.ts | live Character Life validation > planning > rejects duplicate posts in both guards |
| packages/core/src/character/__tests__/validate.test.ts | live Character Life validation > planning > rejects locked post in both guards |
| packages/core/src/character/__tests__/validate.test.ts | live Character Life validation > planning > rejects invalid Player in both guards |
| packages/core/src/character/__tests__/validate.test.ts | live Character Life validation > planning > rejects NPC age 17 in both guards |
| packages/core/src/character/__tests__/validate.test.ts | live Character Life validation > planning > rejects NPC age 91 in both guards |
| packages/core/src/character/__tests__/validate.test.ts | live Character Life validation > planning > rejects Player id on NPC in both guards |
| packages/core/src/character/__tests__/validate.test.ts | live Character Life validation > planning > rejects mismatched profile in both guards |
| packages/core/src/character/__tests__/validate.test.ts | live Character Life validation > planning > rejects reordered profiles in both guards |
| packages/core/src/character/__tests__/validate.test.ts | live Character Life validation > planning > rejects missing profile in both guards |
| packages/core/src/character/__tests__/validate.test.ts | live Character Life validation > planning > rejects extra profile in both guards |
| packages/core/src/character/__tests__/validate.test.ts | live Character Life validation > planning > rejects sparse profiles in both guards |
| packages/core/src/character/__tests__/validate.test.ts | live Character Life validation > planning > rejects invalid profile axis in both guards |
| packages/core/src/character/__tests__/validate.test.ts | live Character Life validation > planning > rejects sparse city tiles in both guards |
| packages/core/src/character/__tests__/validate.test.ts | live Character Life validation > report > rejects missing session key in both guards |
| packages/core/src/character/__tests__/validate.test.ts | live Character Life validation > report > rejects extra session key in both guards |
| packages/core/src/character/__tests__/validate.test.ts | live Character Life validation > report > rejects null city in both guards |
| packages/core/src/character/__tests__/validate.test.ts | live Character Life validation > report > rejects invalid city phase in both guards |
| packages/core/src/character/__tests__/validate.test.ts | live Character Life validation > report > rejects negative outside seed in both guards |
| packages/core/src/character/__tests__/validate.test.ts | live Character Life validation > report > rejects unknown outside owner in both guards |
| packages/core/src/character/__tests__/validate.test.ts | live Character Life validation > report > rejects unsupported generator in both guards |
| packages/core/src/character/__tests__/validate.test.ts | live Character Life validation > report > rejects missing outside tiles in both guards |
| packages/core/src/character/__tests__/validate.test.ts | live Character Life validation > report > rejects duplicate posts in both guards |
| packages/core/src/character/__tests__/validate.test.ts | live Character Life validation > report > rejects locked post in both guards |
| packages/core/src/character/__tests__/validate.test.ts | live Character Life validation > report > rejects invalid Player in both guards |
| packages/core/src/character/__tests__/validate.test.ts | live Character Life validation > report > rejects NPC age 17 in both guards |
| packages/core/src/character/__tests__/validate.test.ts | live Character Life validation > report > rejects NPC age 91 in both guards |
| packages/core/src/character/__tests__/validate.test.ts | live Character Life validation > report > rejects Player id on NPC in both guards |
| packages/core/src/character/__tests__/validate.test.ts | live Character Life validation > report > rejects mismatched profile in both guards |
| packages/core/src/character/__tests__/validate.test.ts | live Character Life validation > report > rejects reordered profiles in both guards |
| packages/core/src/character/__tests__/validate.test.ts | live Character Life validation > report > rejects missing profile in both guards |
| packages/core/src/character/__tests__/validate.test.ts | live Character Life validation > report > rejects extra profile in both guards |
| packages/core/src/character/__tests__/validate.test.ts | live Character Life validation > report > rejects sparse profiles in both guards |
| packages/core/src/character/__tests__/validate.test.ts | live Character Life validation > report > rejects invalid profile axis in both guards |
| packages/core/src/character/__tests__/validate.test.ts | live Character Life validation > report > rejects sparse city tiles in both guards |
| packages/core/src/character/__tests__/validate.test.ts | live Character Life validation > planning > rejects city accessor without invoking it |
| packages/core/src/character/__tests__/validate.test.ts | live Character Life validation > planning > rejects outside accessor without invoking it |
| packages/core/src/character/__tests__/validate.test.ts | live Character Life validation > planning > rejects npcs accessor without invoking it |
| packages/core/src/character/__tests__/validate.test.ts | live Character Life validation > planning > rejects bonds accessor without invoking it |
| packages/core/src/character/__tests__/validate.test.ts | live Character Life validation > planning > rejects player accessor without invoking it |
| packages/core/src/character/__tests__/validate.test.ts | live Character Life validation > planning > rejects profiles accessor without invoking it |
| packages/core/src/character/__tests__/validate.test.ts | live Character Life validation > planning > rejects city tiles accessor without invoking it |
| packages/core/src/character/__tests__/validate.test.ts | live Character Life validation > planning > rejects NPC array entry accessor without invoking it |
| packages/core/src/character/__tests__/validate.test.ts | live Character Life validation > planning > rejects profile array entry accessor without invoking it |
| packages/core/src/character/__tests__/validate.test.ts | live Character Life validation > planning > rejects outside tile entry accessor without invoking it |
| packages/core/src/character/__tests__/validate.test.ts | live Character Life validation > report > rejects city accessor without invoking it |
| packages/core/src/character/__tests__/validate.test.ts | live Character Life validation > report > rejects outside accessor without invoking it |
| packages/core/src/character/__tests__/validate.test.ts | live Character Life validation > report > rejects npcs accessor without invoking it |
| packages/core/src/character/__tests__/validate.test.ts | live Character Life validation > report > rejects bonds accessor without invoking it |
| packages/core/src/character/__tests__/validate.test.ts | live Character Life validation > report > rejects player accessor without invoking it |
| packages/core/src/character/__tests__/validate.test.ts | live Character Life validation > report > rejects profiles accessor without invoking it |
| packages/core/src/character/__tests__/validate.test.ts | live Character Life validation > report > rejects city tiles accessor without invoking it |
| packages/core/src/character/__tests__/validate.test.ts | live Character Life validation > report > rejects NPC array entry accessor without invoking it |
| packages/core/src/character/__tests__/validate.test.ts | live Character Life validation > report > rejects profile array entry accessor without invoking it |
| packages/core/src/character/__tests__/validate.test.ts | live Character Life validation > report > rejects outside tile entry accessor without invoking it |
| packages/core/src/character/__tests__/validate.test.ts | live Character Life validation > planning > rejects inherited fields, symbols, hidden keys and class instances on session |
| packages/core/src/character/__tests__/validate.test.ts | live Character Life validation > planning > rejects inherited fields, symbols, hidden keys and class instances on city |
| packages/core/src/character/__tests__/validate.test.ts | live Character Life validation > planning > rejects inherited fields, symbols, hidden keys and class instances on Player |
| packages/core/src/character/__tests__/validate.test.ts | live Character Life validation > planning > rejects inherited fields, symbols, hidden keys and class instances on NPC profile |
| packages/core/src/character/__tests__/validate.test.ts | live Character Life validation > report > rejects inherited fields, symbols, hidden keys and class instances on session |
| packages/core/src/character/__tests__/validate.test.ts | live Character Life validation > report > rejects inherited fields, symbols, hidden keys and class instances on city |
| packages/core/src/character/__tests__/validate.test.ts | live Character Life validation > report > rejects inherited fields, symbols, hidden keys and class instances on Player |
| packages/core/src/character/__tests__/validate.test.ts | live Character Life validation > report > rejects inherited fields, symbols, hidden keys and class instances on NPC profile |
| packages/core/src/character/__tests__/validate.test.ts | live Character Life validation > planning > accepts null-prototype data and adult age endpoints |
| packages/core/src/character/__tests__/validate.test.ts | live Character Life validation > report > accepts null-prototype data and adult age endpoints |
| packages/core/src/character/__tests__/validate.test.ts | live Character Life validation > planning > live tile index accessors never run |
| packages/core/src/character/__tests__/validate.test.ts | live Character Life validation > report > live tile index accessors never run |
| packages/core/src/character/__tests__/validate.test.ts | live Character Life validation > planning > live map validates changed id while saves stay pinned |
| packages/core/src/character/__tests__/validate.test.ts | live Character Life validation > planning > live map validates changed terrain while saves stay pinned |
| packages/core/src/character/__tests__/validate.test.ts | live Character Life validation > planning > live map validates changed length while saves stay pinned |
| packages/core/src/character/__tests__/validate.test.ts | live Character Life validation > report > live map validates changed id while saves stay pinned |
| packages/core/src/character/__tests__/validate.test.ts | live Character Life validation > report > live map validates changed terrain while saves stay pinned |
| packages/core/src/character/__tests__/validate.test.ts | live Character Life validation > report > live map validates changed length while saves stay pinned |
| packages/core/src/condition/__tests__/npc-condition-state.test.ts | D206 preserves main fields, wages, values and rivals for all 700 acquisition keys |
| packages/core/src/condition/__tests__/npc-condition-state.test.ts | D208 requires condition and strayed through complete sessions and record rebuilds |
| packages/core/src/interaction/__tests__/npc-interaction-data.test.ts | new game appends the Player road and generated NPC intent arc and secret |
| packages/core/src/mansion/__tests__/shape.test.ts | starts v16 with two empty rooms and eight weeks of grace |
| packages/core/src/mansion/__tests__/shape.test.ts | keeps bed capacity independent of furnishing slots and round-trips exact bytes |
| packages/core/src/mansion/__tests__/shape.test.ts | rejects hall-with-room in v16 |
| packages/core/src/mansion/__tests__/shape.test.ts | rejects estate-without-room in v16 |
| packages/core/src/mansion/__tests__/shape.test.ts | rejects unknown-room in v16 |
| packages/core/src/mansion/__tests__/shape.test.ts | rejects too-many-residents in v16 |
| packages/core/src/mansion/__tests__/shape.test.ts | rejects too-many-beds in v16 |
| packages/core/src/mansion/__tests__/shape.test.ts | rejects too-many-furnishings in v16 |
| packages/core/src/mansion/__tests__/shape.test.ts | rejects two-wives in v16 |
| packages/core/src/mansion/__tests__/shape.test.ts | rejects needs-out-of-range in v16 |
| packages/core/src/mansion/__tests__/shape.test.ts | rejects five Concubines in a valid Maids’ Quarters placement |
| packages/core/src/ntr/__tests__/npc-ntr-state.test.ts | S002 preserves all main generator fields for fifty seeds and three sources |
| packages/core/src/trial/__tests__/crime.test.ts | starts v6 with neutral standing and no fall cause |
| packages/core/src/trial/__tests__/crisis.test.ts | starts v4 calm with no card |
| packages/core/src/trial/__tests__/items.test.ts | starts society v9 with a deterministic 4/2/2 market and an empty inventory |
| packages/core/src/trial/__tests__/law.test.ts | initializes v6 laws and refuses v5 |
| packages/core/src/trial/__tests__/order.test.ts | creates isolated v3 order and three research topics |
| packages/core/src/trial/__tests__/outside.test.ts | creates isolated society v3 outside state, full deposits and zero stocks |
| packages/core/src/trial/__tests__/society-p7b.test.ts | uses the v16 ruleset and refuses the v10 checkpoint unchanged |
| packages/core/src/trial/__tests__/society-p7b.test.ts | uses the v16 ruleset and refuses the v11 checkpoint unchanged |
| packages/core/src/trial/__tests__/society.test.ts | creates the spec section 3 new game |
| packages/core/src/world/__tests__/npc-figure.test.ts | generated figures > D1C04 changes nothing but height, weight and measurements for guild |
| packages/core/src/world/__tests__/npc-figure.test.ts | generated figures > D1C04 changes nothing but height, weight and measurements for auction-house |
| packages/core/src/world/__tests__/npc-figure.test.ts | generated figures > D1C04 changes nothing but height, weight and measurements for slave-market |
| packages/core/src/world/__tests__/npc-generator.test.ts | seeded NPC generation > pins seed 0 week 1 from guild slot 0 |
| packages/core/src/world/__tests__/npc-generator.test.ts | seeded NPC generation > pins seed 42 week 3 from auction-house slot 2 |
| packages/core/src/world/__tests__/npc-generator.test.ts | seeded NPC generation > pins seed 2026 week 4 from slave-market slot lot |
| packages/core/src/world/__tests__/npc-generator.test.ts | seeded NPC generation > pins seed 2026 week 1 from auction-house slot lot |
| packages/core/src/world/__tests__/npc-life.test.ts | seeded life and ages > initializes generated live NPC records with interaction last and isolates nested state |
| packages/core/src/world/__tests__/session.test.ts | matches all 90 scenario tiles for seed 0 |
| packages/core/src/world/__tests__/session.test.ts | matches all 90 scenario tiles for seed 4294967295 |

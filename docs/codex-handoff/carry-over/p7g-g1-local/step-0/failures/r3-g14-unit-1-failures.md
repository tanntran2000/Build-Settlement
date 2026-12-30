| File | Test |
|---|---|
| packages/persistence/src/__tests__/item-records.test.ts | loads every v17 Character Life fixture as current and round-trips exact bytes |
| packages/persistence/src/__tests__/npc-life-records.test.ts | matches v16 and v17 checkpoint filenames and round-trips every current life checkpoint byte-identically |
| packages/persistence/src/__tests__/society-new-game-fixture.test.ts | pins the society new-game tile save bytes |
| packages/persistence/src/__tests__/society-new-game-fixture.test.ts | pins the society new-game Character Life save bytes |
| packages/persistence/src/__tests__/society-new-game-fixture.test.ts | round-trips the pinned v16 Character Life checkpoint |
| packages/persistence/src/__tests__/upgrade-v19.test.ts | C1_P01 upgrades all ten frozen v19 saves to the frozen v20 saves, adding only the shelf |
| packages/persistence/src/__tests__/upgrade-v20.test.ts | L1.2 builds the four crime fixtures through production commands and preserves their v20 twins |
| packages/simulation/src/__tests__/crisis-fixtures.test.ts | pins production-generated life-5-weeks bytes |
| packages/simulation/src/__tests__/crisis-fixtures.test.ts | pins production-generated life-demand-card bytes |
| packages/simulation/src/__tests__/crisis-fixtures.test.ts | pins production-generated life-rebellion-last-week bytes |
| packages/simulation/src/__tests__/law-fixture.test.ts | pins the production-command Week 4 laws checkpoint and round-trips it |

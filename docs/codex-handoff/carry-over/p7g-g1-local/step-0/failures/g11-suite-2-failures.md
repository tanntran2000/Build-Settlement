| File | Test |
|---|---|
| packages/core/src/__tests__/catalog-data.test.ts | 'SOCIETY_TRIAL' keeps its approved canonical JSON hash |
| packages/persistence/src/__tests__/session-records.test.ts | round trips fixture society-v23/life-5-weeks.json |
| packages/persistence/src/__tests__/session-records.test.ts | round trips fixture society-v23/life-crime-death.json |
| packages/persistence/src/__tests__/session-records.test.ts | round trips fixture society-v23/life-crime-raid.json |
| packages/persistence/src/__tests__/session-records.test.ts | round trips fixture society-v23/life-crime-robbery.json |
| packages/persistence/src/__tests__/session-records.test.ts | round trips fixture society-v23/life-crime-wound.json |
| packages/persistence/src/__tests__/session-records.test.ts | round trips fixture society-v23/life-demand-card.json |
| packages/persistence/src/__tests__/session-records.test.ts | round trips fixture society-v23/life-laws.json |
| packages/persistence/src/__tests__/session-records.test.ts | round trips fixture society-v23/life-new-game.json |
| packages/persistence/src/__tests__/session-records.test.ts | round trips fixture society-v23/life-rebellion-last-week.json |
| packages/persistence/src/__tests__/session-records.test.ts | round trips fixture society-v24/life-5-weeks.json |
| packages/persistence/src/__tests__/session-records.test.ts | round trips fixture society-v24/life-crime-death.json |
| packages/persistence/src/__tests__/session-records.test.ts | round trips fixture society-v24/life-crime-raid.json |
| packages/persistence/src/__tests__/session-records.test.ts | round trips fixture society-v24/life-crime-robbery.json |
| packages/persistence/src/__tests__/session-records.test.ts | round trips fixture society-v24/life-crime-wound.json |
| packages/persistence/src/__tests__/session-records.test.ts | round trips fixture society-v24/life-demand-card.json |
| packages/persistence/src/__tests__/session-records.test.ts | round trips fixture society-v24/life-laws.json |
| packages/persistence/src/__tests__/session-records.test.ts | round trips fixture society-v24/life-new-game.json |
| packages/persistence/src/__tests__/session-records.test.ts | round trips fixture society-v24/life-rebellion-last-week.json |
| packages/persistence/src/__tests__/session-records.test.ts | rebuilds v12 detached rows with household NPCs and refuses the checkpoint without altering rows |
| packages/persistence/src/__tests__/upgrade-v17.test.ts | U009 keeps v13 refused and current missing body unrepairable |
| packages/persistence/src/__tests__/upgrade-v17.test.ts | U009 keeps v13 refused and current broken sum unrepairable |
| packages/persistence/src/__tests__/upgrade-v17.test.ts | U009 keeps v13 refused and current missing how unrepairable |
| packages/persistence/src/__tests__/upgrade-v17.test.ts | C9F3 rejects letGo with a pending choice through the save validator |
| packages/persistence/src/__tests__/upgrade-v17.test.ts | C9F3 rejects letGo with a pending confrontation through the save validator |
| packages/persistence/src/__tests__/upgrade-v18.test.ts | D301 upgrades all ten frozen v18 saves with exactly the version paths and the shelf |
| packages/persistence/src/__tests__/upgrade-v18.test.ts | D304 refuses corrupt portable v18 and keeps original text, descriptors and stored rows |
| packages/persistence/src/__tests__/upgrade-v19.test.ts | C1_P01 upgrades all ten frozen v19 saves to the frozen v20 saves, adding only the shelf |
| packages/persistence/src/__tests__/upgrade-v19.test.ts | C1_P09 refuses a current save whose gear record names an item that was never issued |
| packages/persistence/src/__tests__/upgrade-v19.test.ts | C1_P10 ends the week for a loaded save whose potion effects run out |
| packages/persistence/src/__tests__/upgrade-v20.test.ts | TASK-54 'lord-print' 'cherry' 'last valid' week through 'Import' |
| packages/persistence/src/__tests__/upgrade-v20.test.ts | TASK-54 'lord-print' 'peach' 'last valid' week through 'Import' |
| packages/persistence/src/__tests__/upgrade-v20.test.ts | TASK-54 'npc-print' 'cherry' 'last valid' week through 'Import' |
| packages/persistence/src/__tests__/upgrade-v20.test.ts | TASK-54 'npc-print' 'peach' 'last valid' week through 'Import' |
| packages/persistence/src/__tests__/upgrade-v20.test.ts | TASK-54 'lipstick' 'cherry' 'last valid' week through 'Import' |
| packages/persistence/src/__tests__/upgrade-v20.test.ts | TASK-54 'lipstick' 'strawberry' 'last valid' week through 'Import' |
| packages/persistence/src/__tests__/upgrade-v22.test.ts | promotes each old posted NPC, adds no trained people, and appends keys |
| packages/simulation/src/__tests__/catalog-golden.test.ts | keeps seed 0 byte-identical through 60 weeks of catalog commands |
| packages/simulation/src/__tests__/catalog-golden.test.ts | keeps seed 42 byte-identical through 60 weeks of catalog commands |
| packages/simulation/src/__tests__/catalog-golden.test.ts | keeps seed 20261028 byte-identical through 60 weeks of catalog commands |
| packages/simulation/src/__tests__/character-life-command.test.ts | full-session parity through two week cycles |
| packages/simulation/src/__tests__/npc-bonds-imports.test.ts | imports a complete v17 bond session through the real codec |
| packages/simulation/src/__tests__/npc-bonds-imports.test.ts | preserves bonds through existing city and NPC commands |
| packages/simulation/src/__tests__/npc-bonds-imports.test.ts | preserves interaction report bytes while only adding state fields |
| packages/simulation/src/__tests__/npc-interaction-imports.test.ts | refuses forged v15 fields and invalid current logs without repairing or refilling |
| packages/simulation/src/__tests__/npc-life-week.test.ts | item context and Character Life integration > keeps every no-NPC result byte-identical to the delegated path plus Mansion and purse |
| packages/ui/src/__tests__/character-life-session.test.ts | fix2 F1: pending migration keeps saved B when legacy A is readable |
| packages/ui/src/__tests__/character-life-session.test.ts | fix2 F1: pending migration keeps saved B when legacy A is still blocked |
| packages/ui/src/__tests__/v18-load.test.ts | D307 direct life loader accepts v18 and preserves ordered source |
| packages/ui/src/__tests__/v18-load.test.ts | D310 revision conflict and corrupt current condition preserve live state and stored bytes |
| packages/core/src/character/__tests__/session.test.ts | createCharacterLifeSession > createCharacterLifeSession(0, valid) equals createNpcWorldSession(0) plus player and empty profiles, passes isCharacterLifeSessionState |

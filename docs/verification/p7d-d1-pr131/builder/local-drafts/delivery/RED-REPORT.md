# P7-D D1 — RED report and HOLD

Builder: **gpt-6.1-sol, xhigh**. Date: 2026-12-12. Status: **HOLD for Claude's independent base dry-run; GREEN has not started**.

Base and tested HEAD: `c0061fe55cccb49171a696103fa358d15d30fe69`; tree `5eff3390c73319153171d5cdcb286860e9c56944`; branch `feat/p7d-d1-bonds-state`. Product code remains at this base. No commit, push, PR or merge was made.

## Authority and inventory corrections

Binding plan: `binding-plan-ae2e89a.md`, SHA-256 `207b95862e2c4697d374fdf73102759a35d6d627266bdfc7b59ed04b5abc2a3d`; spec: `binding-spec-4881a19.md`, SHA-256 `93b6d4264f8ea4e98588826926e2f0a47d0a6db7eb99f36327448f53a065ecdf`. Step 0 §§1–12, its JSON inventory and EXPECTED-npc-bonds.json are the RED contract. Correction 1 records owner approval: “Duyệt cả 5 theo A (Recommended)”.

The owner approved four narrow corrections during RED:

1. “Use run: for passing checks (Recommended)”: the two fully passing edited control files and typecheck use `run:`. A `red:` phase expects child exit 1 and returns runner exit 0 when that expectation holds.
2. “Defer those fixture/hash edits to GREEN (Recommended)”: society-v17 fixture-root replacements and the not-yet-computed SOCIETY_TRIAL hash are deferred. No society-v17 fixture or golden was generated. The four existing files whose only changes would be those deferred edits remain byte-identical: core catalog-data.test.ts; persistence item-records.test.ts; simulation crisis-fixtures.test.ts and law-fixture.test.ts. Current fixture roots in the other edited files also remain society-v16 until GREEN; historical source fixtures remain historical thereafter.
3. “Approve the 49→101 pin correction (Recommended)”: the previously omitted `upgrade-v15.test.ts` empty-save growth expectation changes from 49 to 101 bytes (11 bytes for bonds plus 41 for road). This is an inventory correction, not a measured GREEN size result.
4. “Preserve the historical input shape (Recommended)”: `v14-load.test.ts` adds bonds only to the migrated live argument and expected output. The genuine historical loaded argument retains `city`, `outside`, `npcs`; injecting a v17 key there would invalidate the migration fixture.

## Outcome

All **40 new blocks fail through explicit AssertionError checks at the predicted missing-feature boundary**. There are no unexplained import, compile or timeout failures in the new files. Typecheck passes across the workspace: 0 errors, 0 warnings. The existing edited files and their controls are reported separately below; some existing shape fixtures are rejected by the base implementation before reaching later assertions, and those actual errors are retained in the evidence.

The final expanded status contains exactly **47 source paths: six new files and 41 modified existing test files**. No production path is modified. The full existing-test diff is in [RED-existing-test-diff.md](RED-existing-test-diff.md); the report tables and SHA-256 list below identify every file. Runner logs in `delivery/runner/` contain commands, UTC start/end, base HEAD/tree and complete output.

The generator baseline is copied byte-identically from Claude's frozen base: `259bacf455ae0ea82bff710f40edcf9381826d380e59c7680e78e84e60672ebe`, 357,757 bytes, compact JSON with no trailing newline. It was not regenerated.


## New blocks: prediction versus observation

All rows below are RED on the unmodified product base. “Same validator assertion” in the D rows refers to D003's explicit required-export assertion. The source location after the first failure is the assertion or shared required-export helper, not an import failure.

### packages/core/src/bonds/__tests__/npc-bonds-data.test.ts

| ID | Exact test name | Predicted first failure (§12) | Observed first failure line and location | Match |
|---|---|---|---|---|
| D001 | ships the complete npc-bonds trial data | 'Shipped npc-bonds.json exists': false versus true | AssertionError: Shipped npc-bonds.json exists: expected false to be true // Object.is equality — packages/core/src/bonds/__tests__/npc-bonds-data.test.ts:100:61 | yes |
| D002 | exports every pinned NPC_BONDS value as frozen detached data | 'Missing core export NPC_BONDS': undefined | AssertionError: Missing core export NPC_BONDS: expected undefined to be defined — packages/core/src/bonds/__tests__/npc-bonds-data.test.ts:106:51 | yes |
| D003 | validates the complete shipped bonds catalog | 'Missing core export validateNpcBonds': undefined versus function | AssertionError: Missing core export validateNpcBonds: expected 'undefined' to be 'function' // Object.is equality — packages/core/src/bonds/__tests__/npc-bonds-data.test.ts:69:64 | yes |
| D004 | rejects an unknown intent factor with its exact path | same required validator assertion | AssertionError: Missing core export validateNpcBonds: expected 'undefined' to be 'function' // Object.is equality — packages/core/src/bonds/__tests__/npc-bonds-data.test.ts:69:64 | yes |
| D005 | requires at least three weights for every intent | same required validator assertion | AssertionError: Missing core export validateNpcBonds: expected 'undefined' to be 'function' // Object.is equality — packages/core/src/bonds/__tests__/npc-bonds-data.test.ts:69:64 | yes |
| D006 | requires a plain label for every known factor | same required validator assertion | AssertionError: Missing core export validateNpcBonds: expected 'undefined' to be 'function' // Object.is equality — packages/core/src/bonds/__tests__/npc-bonds-data.test.ts:69:64 | yes |
| D007 | requires exactly five arc gates | same required validator assertion | AssertionError: Missing core export validateNpcBonds: expected 'undefined' to be 'function' // Object.is equality — packages/core/src/bonds/__tests__/npc-bonds-data.test.ts:69:64 | yes |
| D008 | keeps the light and dark road thresholds apart | same required validator assertion | AssertionError: Missing core export validateNpcBonds: expected 'undefined' to be 'function' // Object.is equality — packages/core/src/bonds/__tests__/npc-bonds-data.test.ts:69:64 | yes |
| D009 | bounds the secret share to an integer percent | same required validator assertion | AssertionError: Missing core export validateNpcBonds: expected 'undefined' to be 'function' // Object.is equality — packages/core/src/bonds/__tests__/npc-bonds-data.test.ts:69:64 | yes |
| D010 | requires the four secret types in their seeded order | same required validator assertion | AssertionError: Missing core export validateNpcBonds: expected 'undefined' to be 'function' // Object.is equality — packages/core/src/bonds/__tests__/npc-bonds-data.test.ts:69:64 | yes |
| D011 | rejects an unknown secret answer key | same required validator assertion | AssertionError: Missing core export validateNpcBonds: expected 'undefined' to be 'function' // Object.is equality — packages/core/src/bonds/__tests__/npc-bonds-data.test.ts:69:64 | yes |
| D012 | checks venue building and hobby ids against shipped catalogs | same required validator assertion | AssertionError: Missing core export validateNpcBonds: expected 'undefined' to be 'function' // Object.is equality — packages/core/src/bonds/__tests__/npc-bonds-data.test.ts:69:64 | yes |
| D013 | keeps seekMan disabled | same required validator assertion | AssertionError: Missing core export validateNpcBonds: expected 'undefined' to be 'function' // Object.is equality — packages/core/src/bonds/__tests__/npc-bonds-data.test.ts:69:64 | yes |
| D014 | rejects malformed catalog data without invoking getters | same required validator assertion | AssertionError: Missing core export validateNpcBonds: expected 'undefined' to be 'function' // Object.is equality — packages/core/src/bonds/__tests__/npc-bonds-data.test.ts:69:64 | yes |
| D015 | detects a changed bonds value and a wrong diagnostic path | same required validator assertion | AssertionError: Missing core export validateNpcBonds: expected 'undefined' to be 'function' // Object.is equality — packages/core/src/bonds/__tests__/npc-bonds-data.test.ts:69:64 | yes |

### packages/core/src/bonds/__tests__/npc-bonds-state.test.ts

| ID | Exact test name | Predicted first failure (§12) | Observed first failure line and location | Match |
|---|---|---|---|---|
| S001 | appends empty bonds and the zero road to new games | bonds undefined versus [] | AssertionError: expected undefined to strictly equal [] — packages/core/src/bonds/__tests__/npc-bonds-state.test.ts:49:39 | yes |
| S002 | preserves all v16 generator fields for fifty seeds and three sources | six-key NPC list versus nine-key expected | AssertionError: expected [ 'character', 'traits', …(4) ] to strictly equal [ 'character', 'traits', …(7) ] — packages/core/src/bonds/__tests__/npc-bonds-state.test.ts:66:35 | yes |
| S003 | selects deterministic secrets on an isolated identity salt | 'Missing core export secretFor': undefined versus function | AssertionError: Missing core export secretFor: expected 'undefined' to be 'function' // Object.is equality — packages/core/src/bonds/__tests__/npc-bonds-state.test.ts:16:55 | yes |
| S004 | validates intent ids hobbies factors and closed data | 'Missing core export isNpcIntent' | AssertionError: Missing core export isNpcIntent: expected 'undefined' to be 'function' // Object.is equality — packages/core/src/bonds/__tests__/npc-bonds-state.test.ts:16:55 | yes |
| S005 | validates all six arc stages and road consistency | 'Missing core export isNpcArc' | AssertionError: Missing core export isNpcArc: expected 'undefined' to be 'function' // Object.is equality — packages/core/src/bonds/__tests__/npc-bonds-state.test.ts:16:55 | yes |
| S006 | allows an answer only on a revealed known secret | 'Missing core export isNpcSecret' | AssertionError: Missing core export isNpcSecret: expected 'undefined' to be 'function' // Object.is equality — packages/core/src/bonds/__tests__/npc-bonds-state.test.ts:16:55 | yes |
| S007 | validates canonical owned bond pairs and integer stats | 'Missing core export isNpcBondList' | AssertionError: Missing core export isNpcBondList: expected 'undefined' to be 'function' // Object.is equality — packages/core/src/bonds/__tests__/npc-bonds-state.test.ts:16:55 | yes |
| S008 | rejects a sixth bond and a second lover for one NPC | 'Missing core export isNpcBondList' | AssertionError: Missing core export isNpcBondList: expected 'undefined' to be 'function' // Object.is equality — packages/core/src/bonds/__tests__/npc-bonds-state.test.ts:16:55 | yes |
| S009 | validates road counts selected road and capped tier exactly | 'Missing core export isLordRoad' | AssertionError: Missing core export isLordRoad: expected 'undefined' to be 'function' // Object.is equality — packages/core/src/bonds/__tests__/npc-bonds-state.test.ts:16:55 | yes |
| S010 | checks saved week bounds in planning and live session validators | positive isCharacterLifeSessionState assertion false versus true | AssertionError: expected false to be true // Object.is equality — packages/core/src/bonds/__tests__/npc-bonds-state.test.ts:164:50 | yes |
| S011 | requires every v17 field without repairing current saves | positive state validation false versus true | AssertionError: expected false to be true // Object.is equality — packages/core/src/bonds/__tests__/npc-bonds-state.test.ts:181:50 | yes |

### packages/persistence/src/__tests__/upgrade-v16.test.ts

| ID | Exact test name | Predicted first failure (§12) | Observed first failure line and location | Match |
|---|---|---|---|---|
| U001 | upgrades a v16 life save with only the approved v17 paths | 'Missing persistence export upgradeV16Session' | AssertionError: Missing persistence export upgradeV16Session: expected 'undefined' to be 'function' // Object.is equality — packages/persistence/src/__tests__/upgrade-v16.test.ts:13:62 | yes |
| U002 | upgrades v16 City World and NPC World without crossing formats | 'Missing persistence export upgradeV16City' | AssertionError: Missing persistence export upgradeV16City: expected 'undefined' to be 'function' // Object.is equality — packages/persistence/src/__tests__/upgrade-v16.test.ts:13:62 | yes |
| U003 | carries v14 and v15 owned NPCs through the complete v17 chain | actual ruleset16 versus17 | AssertionError: expected 'tile-society-16' to be 'tile-society-17' // Object.is equality — packages/persistence/src/__tests__/upgrade-v16.test.ts:99:43 | yes |
| U004 | accepts supported portable v16 and keeps v13 refused | actual ruleset16 versus17 | AssertionError: expected 'tile-society-16' to be 'tile-society-17' // Object.is equality — packages/persistence/src/__tests__/upgrade-v16.test.ts:118:49 | yes |
| U005 | round trips current bond records and preserves historical rows | missing upgradeV16Session export | AssertionError: Missing persistence export upgradeV16Session: expected 'undefined' to be 'function' // Object.is equality — packages/persistence/src/__tests__/upgrade-v16.test.ts:13:62 | yes |
| U006 | rejects forged or malformed historical shapes atomically | missing upgradeV16Session export | AssertionError: Missing persistence export upgradeV16Session: expected 'undefined' to be 'function' // Object.is equality — packages/persistence/src/__tests__/upgrade-v16.test.ts:13:62 | yes |
| U007 | dates every migrated secret from the saved week rather than the live log | missing upgradeV16Session export | AssertionError: Missing persistence export upgradeV16Session: expected 'undefined' to be 'function' // Object.is equality — packages/persistence/src/__tests__/upgrade-v16.test.ts:13:62 | yes |

### packages/simulation/src/__tests__/npc-bonds-imports.test.ts

| ID | Exact test name | Predicted first failure (§12) | Observed first failure line and location | Match |
|---|---|---|---|---|
| I001 | imports a complete v17 bond session through the real codec | valid v17 import success false versus true | AssertionError: Valid v17 bond fixture imports through the real codec: expected false to be true // Object.is equality — packages/simulation/src/__tests__/npc-bonds-imports.test.ts:27:84 | yes |
| I002 | preserves bonds through existing city and NPC commands | valid v17 import assertion false versus true | AssertionError: Valid v17 bond fixture imports through the real codec: expected false to be true // Object.is equality — packages/simulation/src/__tests__/npc-bonds-imports.test.ts:27:84 | yes |
| I003 | preserves interaction report bytes while only adding state fields | valid v17 import assertion false versus true | AssertionError: Valid v17 bond fixture imports through the real codec: expected false to be true // Object.is equality — packages/simulation/src/__tests__/npc-bonds-imports.test.ts:27:84 | yes |

### packages/ui/src/__tests__/v16-load.test.ts

| ID | Exact test name | Predicted first failure (§12) | Observed first failure line and location | Match |
|---|---|---|---|---|
| L001 | prepares occupied v14 v15 and v16 life loads at the saved week | prepared ruleset16 versus17 | AssertionError: expected 'tile-society-16' to be 'tile-society-17' // Object.is equality — packages/ui/src/__tests__/v16-load.test.ts:60:49 | yes |
| L002 | prepares occupied v16 NPC World and plain World with exact shapes | prepared ruleset16 versus17 | AssertionError: expected 'tile-society-16' to be 'tile-society-17' // Object.is equality — packages/ui/src/__tests__/v16-load.test.ts:72:44 | yes |
| L003 | reads supported historical local rows and backups without rewriting them | returned ruleset16 versus17 | AssertionError: expected 'tile-society-16' to be 'tile-society-17' // Object.is equality — packages/ui/src/__tests__/v16-load.test.ts:87:50 | yes |
| L004 | rejects damaged v17 loads and preserves the previous checkpoint | positive current v17 load assertion false versus true | AssertionError: Valid v17 load prepares before negative mutations: expected false to be true // Object.is equality — packages/ui/src/__tests__/v16-load.test.ts:96:81 | yes |


## Edited existing files: results and after-hashes

The exact before → after diff for **each of the 41 files** is [RED-existing-test-diff.md](RED-existing-test-diff.md). Every individual failing case, first error and source location is listed in [RED-existing-observations.md](RED-existing-observations.md); the named runner logs are the full raw evidence. SHA-256 values below are actual working-file bytes after the approved edits. No test was changed after its RED run.

Every passing case in a mixed file is a **control of existing behavior** reached before or independently of the new expectations. Two complete files are controls: character-life-command and character-life-session. Their reasons are stated explicitly below.

| File | Runner phase | Pass (controls) | Fail | After SHA-256 | Observed first failure / control reason |
|---|---|---:|---:|---|---|
| packages/persistence/src/__tests__/character-life-save.test.ts | red-ex-character-life-save | 21 | 2 | `f439d5f616c04efc28a3254fc69c007f3e06cf52d978f71068a1cb5d8e564412` | AssertionError: expected { …(3) } to deeply equal { …(3) } — packages/persistence/src/__tests__/character-life-save.test.ts:20:52 |
| packages/ui/src/__tests__/character-life-session.test.ts | red-ex-character-life-session | 63 | 0 | `f57e9880aba783d53649ff01316a7e0b9e5abb0842e374dc1d6fdcf4d6f596c9` | Full control: the wrong-format input remains refused; adding the projected optional bonds value does not change this negative-path result. |
| packages/simulation/src/__tests__/character-life-command.test.ts | red-ex-clc | 36 | 0 | `bb771cdc0623cab1b27697a7b5ded599f4416541b6c2bd969a371666003b5001` | Full control: routing/error behavior is unchanged on base. Existing spy argument matching tolerates the absent new bonds property (undefined); no new v17 state is required to reach these assertions. |
| packages/simulation/src/__tests__/craft-week.test.ts | red-ex-craft-week | 79 | 3 | `48c2c4480510e07e8d4479107ec7e212812060956929a811c43242c34045e437` | See complete log — See complete log |
| packages/core/src/trial/__tests__/crime.test.ts | red-ex-crime | 25 | 1 | `5e3e613e2f7e1dc9d12b5bafe993e77a262e9ef479106627248186037f94cdf2` | AssertionError: expected [ 'tile-society-16', 50, null ] to deeply equal [ 'tile-society-17', 50, null ] — packages/core/src/trial/__tests__/crime.test.ts:7:151 |
| packages/core/src/trial/__tests__/crisis.test.ts | red-ex-crisis | 16 | 1 | `e47df591e2fe78e472490d9d1f0710ad67d98cacd7ef31d80ed42358c4e83db4` | AssertionError: expected 'tile-society-16' to be 'tile-society-17' // Object.is equality — packages/core/src/trial/__tests__/crisis.test.ts:6:22 |
| packages/simulation/src/__tests__/end-week-checks.test.ts | red-ex-end-week-checks | 14 | 1 | `6b5519c3c7aba4d6b489830be44dcc6266d6f98f804113df9a56fe90937f095a` | Error: {"code":"INVALID_STATE","message":"World session is invalid; nothing was changed."} — packages/simulation/src/__tests__/end-week-checks.test.ts:180:30 |
| packages/ui/src/__tests__/npc-interaction-forecast.test.ts | red-ex-forecast | 0 | 1 | `32a41fbb64f979be35ad317f5efb3ca74d7b513814e40221d8553632ef08d982` | AssertionError: Valid v17 hand-authored fixture must import through the real codec: expected false to be true // Object.is equality — packages/ui/src/__tests__/npc-interaction-forecast.test.ts:59:97 |
| packages/simulation/src/__tests__/household-week.test.ts | red-ex-household-week | 8 | 8 | `df52a93dd1cd6e80197832e576d8a61c1b0371a18be8973b92352606a9950b11` | See complete log — See complete log |
| packages/simulation/src/__tests__/npc-interaction-imports.test.ts | red-ex-imports | 2 | 3 | `38be29b265588eb6a1aef4642d6c89debc09b6f08f89312b2e7700b61d410231` | AssertionError: life-5-weeks.json: expected 'tile-society-16' to be 'tile-society-17' // Object.is equality — packages/simulation/src/__tests__/npc-interaction-imports.test.ts:120:57 |
| packages/core/src/interaction/__tests__/npc-interaction-data.test.ts | red-ex-interaction-data | 3 | 2 | `338e87966754cf576a80cbdadcc338584e797ef20c3439a84d2e45c4a97a208f` | AssertionError: expected [ 'character', 'profile', …(3) ] to strictly equal [ 'character', 'profile', …(4) ] — packages/core/src/interaction/__tests__/npc-interaction-data.test.ts:152:42 |
| packages/persistence/src/__tests__/items-rebuild-order.test.ts | red-ex-items-rebuild-order | 1 | 8 | `0d2d50d4ba540a9abc80bc663d3464352bdfb4a14d05bff575b79de09e53746f` | See complete log — See complete log |
| packages/core/src/trial/__tests__/items.test.ts | red-ex-items | 16 | 1 | `22d2071de2f927b500856e8a9c6c79d891e4a2bd129f3e03d21087181ccfd452` | AssertionError: expected 'tile-society-16' to be 'tile-society-17' // Object.is equality — packages/core/src/trial/__tests__/items.test.ts:9:50 |
| packages/core/src/trial/__tests__/law.test.ts | red-ex-law | 22 | 1 | `fa6dfb60fb590238a97a2bf3224e77ecd30db16e3b6aaaa7d3494ffd8bfabfc3` | AssertionError: expected 'tile-society-16' to be 'tile-society-17' // Object.is equality — packages/core/src/trial/__tests__/law.test.ts:12:29 |
| packages/simulation/src/__tests__/mansion-needs-week.test.ts | red-ex-mansion-needs-week | 15 | 1 | `3204b30e9f5ece14bfc9acd6d6b259c6c0246ce5b91ab048937684749604827c` | Error: World session is invalid; nothing was changed. — packages/simulation/src/__tests__/mansion-needs-week.test.ts:48:32 |
| tests/e2e/mansion-rooms.spec.ts | red-ex-mansion-rooms | 12 | 4 | `4d618722a67fea83e3fd9a8633bb59b8ef13b31bf3d1b6e381a9d8676aff9c6a` | Error: expect(received).toBe(expected) // Object.is equality — tests/e2e/mansion-rooms.spec.ts:74:60 |
| packages/simulation/src/__tests__/npc-acquisition.test.ts | red-ex-npc-acquisition | 8 | 1 | `2fe996fe56adf1cdd04a14151aac2db2702c71e898f77e1adadf9e921ce810ec` | AssertionError: expected false to be true // Object.is equality — packages/simulation/src/__tests__/npc-acquisition.test.ts:113:30 |
| packages/core/src/world/__tests__/npc-generator.test.ts | red-ex-npc-generator | 48 | 4 | `22dbec857041777aa10b91b2547222ae40f8c17807d5762fd4037356b964bdfe` | See complete log — See complete log |
| packages/simulation/src/__tests__/npc-homes.test.ts | red-ex-npc-homes | 9 | 1 | `368f25781bcf43f5cacac8593b019fd5107be73cd43e044f81686ab285127718` | AssertionError: expected [ Array(2) ] to strictly equal [ Array(2) ] — packages/simulation/src/__tests__/npc-homes.test.ts:118:91 |
| packages/persistence/src/__tests__/npc-life-records.test.ts | red-ex-npc-life-records | 10 | 2 | `900b36a7ddc534cf6a9262f3cd1ce27e170bb365139cba28fe5269573c4ce482` | AssertionError: expected 'tile-society-16' to be 'tile-society-17' // Object.is equality — packages/persistence/src/__tests__/npc-life-records.test.ts:70:51 |
| packages/simulation/src/__tests__/npc-life-week.test.ts | red-ex-npc-life-week | 42 | 1 | `67c372ab7cba4fb4c2d337e6b1bb7558bae66b3dae4333232f50f844cdf0efcd` | AssertionError: expected false to be true // Object.is equality — packages/simulation/src/__tests__/npc-life-week.test.ts:228:25 |
| packages/core/src/world/__tests__/npc-life.test.ts | red-ex-npc-life | 57 | 1 | `c7708fc51af856f4bbd370edb96eb3ecee0c19d6d21d662fab6a44b96eeed5fa` | AssertionError: expected [ 'character', 'traits', …(4) ] to deeply equal [ 'character', 'traits', …(7) ] — packages/core/src/world/__tests__/npc-life.test.ts:94:32 |
| packages/core/src/trial/__tests__/order.test.ts | red-ex-order | 61 | 1 | `ffea66b56c1ad7a33f5404145290785f3af2e6ed476d17f970522474b7b652fc` | AssertionError: expected 'tile-society-16' to be 'tile-society-17' // Object.is equality — packages/core/src/trial/__tests__/order.test.ts:33:31 |
| packages/core/src/trial/__tests__/outside.test.ts | red-ex-outside | 31 | 1 | `06175d1467b992df2384db719ac1a12226f74ed931a11e4b7bb33eefbf4be44b` | AssertionError: expected 'tile-society-16' to be 'tile-society-17' // Object.is equality — packages/core/src/trial/__tests__/outside.test.ts:21:22 |
| packages/persistence/src/__tests__/session-records.test.ts | red-ex-session-records | 125 | 9 | `cbacace6c5519d7416d7ad0f29ffbe94efd97458e569e70d8970bf3167e92aad` | See complete log — See complete log |
| packages/core/src/world/__tests__/session.test.ts | red-ex-session | 23 | 2 | `3403ef3d43f312a36a027edd0658436005d6c6721e9651f44ff09e6a9102f37b` | See complete log — See complete log |
| packages/core/src/mansion/__tests__/shape.test.ts | red-ex-shape | 10 | 11 | `965b3779ffb84b9edcb4a13dfc129994a09d0e045222fd186e1ff7f3d199fdaf` | AssertionError: expected 'tile-society-16' to be 'tile-society-17' // Object.is equality — packages/core/src/mansion/__tests__/shape.test.ts:14:41 |
| packages/simulation/src/__tests__/npc-interaction-simple.test.ts | red-ex-simple | 14 | 5 | `651e31075d69c9e324aac82332234e7c54cf3e2491d2a24f307303fc3a3f1370` | AssertionError: Valid v17 hand-authored fixture must import through the real codec: expected false to be true // Object.is equality — packages/simulation/src/__tests__/npc-interaction-simple.test.ts:73:97 |
| packages/simulation/src/__tests__/smithy-data.test.ts | red-ex-smithy-data | 6 | 1 | `47920703f4d70a14aa585f883059d38d414a95a7a859c6523c8370b9b55a81c2` | AssertionError: expected 'tile-society-16' to be 'tile-society-17' // Object.is equality — packages/simulation/src/__tests__/smithy-data.test.ts:22:51 |
| tests/e2e/society.spec.ts | red-ex-society-e2e | 12 | 7 | `bd411883ebc89543c8c3390979120b32e127c89d14b1425a93c444175559363d` | Error: expect(received).toBe(expected) // Object.is equality — tests/e2e/society.spec.ts:17:76 |
| packages/persistence/src/__tests__/society-new-game-fixture.test.ts | red-ex-society-new-game | 9 | 1 | `9d92d70dc69f969477920267a7bd1eb0465c744ef1f47ffacaff84a8d9a3de43` | AssertionError: expected '{"format":"haven.tile-trial.save","sc…' to be '{"format":"haven.tile-trial.save","sc…' // Object.is equality — packages/persistence/src/__tests__/society-new-game-fixture.test.ts:15:23 |
| packages/core/src/trial/__tests__/society-p7b.test.ts | red-ex-society-p7b | 12 | 2 | `f591f5c5a50186bb1eb6e0a69335bbe4d5cf74951a0f11bee271d041b4f6d9f2` | See complete log — See complete log |
| packages/persistence/src/__tests__/society-v9-fixture.test.ts | red-ex-society-v9 | 10 | 1 | `2981118183112172c0be17026b388108cf6e9b31a7571bd26f6ed86f71798a08` | AssertionError: expected 'tile-society-16' to be 'tile-society-17' // Object.is equality — packages/persistence/src/__tests__/society-v9-fixture.test.ts:7:75 |
| packages/core/src/trial/__tests__/society.test.ts | red-ex-society | 18 | 1 | `c1ccff0ef491cfdb94a900d4caab833a9120cedb4b934e1e1ef5bcbc13363f4b` | AssertionError: expected { rulesetId: 'tile-society-16', …(21) } to deeply equal { rulesetId: 'tile-society-17', …(21) } — packages/core/src/trial/__tests__/society.test.ts:7:21 |
| tests/e2e/tile-save.spec.ts | red-ex-tile-save | 5 | 1 | `066fdfaa4e6b13ee0d0e99548042032f6969842baff30b6a9d4ce93768b63bc3` | Error: expect(received).toEqual(expected) // deep equality — tests/e2e/tile-save.spec.ts:12:216 |
| packages/persistence/src/__tests__/upgrade-v14.test.ts | red-ex-upgrade-v14 | 5 | 10 | `7585b792c8a10761151eb6a523961c2c30a136b61b28c09755694831002e7d2e` | See complete log — See complete log |
| packages/persistence/src/__tests__/upgrade-v15.test.ts | red-ex-upgrade-v15 | 2 | 2 | `e0e308983302148ff43a2f9a239d00888d17185d65b68e91017b4428968e80c5` | AssertionError: life-5-weeks.json: expected 'tile-society-16' to be 'tile-society-17' // Object.is equality — packages/persistence/src/__tests__/upgrade-v15.test.ts:57:57 |
| packages/ui/src/__tests__/v14-load.test.ts | red-ex-v14-load | 11 | 4 | `863b8b043d45c1fcc519c914d85cdf9098c6a920ceb7baae5dd5e7087ffb7bb8` | AssertionError: expected 'tile-society-16' to be 'tile-society-17' // Object.is equality — packages/ui/src/__tests__/v14-load.test.ts:21:75 |
| packages/core/src/character/__tests__/validate.test.ts | red-ex-validate | 19 | 88 | `f61d0be4c70490033020f96f2a48e8d870daf3d28fa51b6cbe37bc78649c6c62` | Error: Generated NPC fixture is invalid. — packages/core/src/__tests__/helpers/npcs.ts:72:21 |
| tests/e2e/world-session.spec.ts | red-ex-world-session-e2e | 9 | 1 | `90eb2c4872b09bd2a3f2b8dbf66fbd8eceebfe6d414122fce18eb9d2fe9c04d1` | Error: expect(received).toBe(expected) // Object.is equality — tests/e2e/world-session.spec.ts:23:675 |
| packages/ui/src/__tests__/world-session.test.ts | red-ex-world-session-ui | 17 | 1 | `6669d99635ec4415eef504da787f32dfdf35188711ace373741a341bb9e140e5` | AssertionError: expected false to be true // Object.is equality — packages/ui/src/__tests__/world-session.test.ts:99:81 |

Existing edited files: **906 controls passed / 196 failed** across 41 files. This comprises 37 unit files (**868 / 183**) and four browser files (**38 / 13**). Adding the 40 new RED blocks gives selected unit runs **868 passed / 223 failed**, and all selected test runs **906 passed / 236 failed**. These are RED observations, not a whole-suite acceptance result.

The four browser runs have only exact ruleset comparisons as their failures: mansion-rooms 12/4, society 12/7, tile-save 5/1, world-session 9/1. No browser timeout or fixture-load error occurred.

Existing setup rejections are reported as actual errors, including `Generated NPC fixture is invalid`, `INVALID_STATE`, and `World session invalid`. They are not relabeled as AssertionErrors. The 40 new D/S/U/I/L blocks all reach their explicit assertions.

## SHA-256 of every written source file

The frozen generator baseline plus five new test files are untracked; the other 41 files are modified existing tests. Values come from `runner/red-evidence-hashes.txt`; full status from `runner/red-evidence-status-full.txt`.

| File | SHA-256 |
|---|---|
| packages/core/src/character/__tests__/validate.test.ts | `f61d0be4c70490033020f96f2a48e8d870daf3d28fa51b6cbe37bc78649c6c62` |
| packages/core/src/interaction/__tests__/npc-interaction-data.test.ts | `338e87966754cf576a80cbdadcc338584e797ef20c3439a84d2e45c4a97a208f` |
| packages/core/src/mansion/__tests__/shape.test.ts | `965b3779ffb84b9edcb4a13dfc129994a09d0e045222fd186e1ff7f3d199fdaf` |
| packages/core/src/trial/__tests__/crime.test.ts | `5e3e613e2f7e1dc9d12b5bafe993e77a262e9ef479106627248186037f94cdf2` |
| packages/core/src/trial/__tests__/crisis.test.ts | `e47df591e2fe78e472490d9d1f0710ad67d98cacd7ef31d80ed42358c4e83db4` |
| packages/core/src/trial/__tests__/items.test.ts | `22d2071de2f927b500856e8a9c6c79d891e4a2bd129f3e03d21087181ccfd452` |
| packages/core/src/trial/__tests__/law.test.ts | `fa6dfb60fb590238a97a2bf3224e77ecd30db16e3b6aaaa7d3494ffd8bfabfc3` |
| packages/core/src/trial/__tests__/order.test.ts | `ffea66b56c1ad7a33f5404145290785f3af2e6ed476d17f970522474b7b652fc` |
| packages/core/src/trial/__tests__/outside.test.ts | `06175d1467b992df2384db719ac1a12226f74ed931a11e4b7bb33eefbf4be44b` |
| packages/core/src/trial/__tests__/society-p7b.test.ts | `f591f5c5a50186bb1eb6e0a69335bbe4d5cf74951a0f11bee271d041b4f6d9f2` |
| packages/core/src/trial/__tests__/society.test.ts | `c1ccff0ef491cfdb94a900d4caab833a9120cedb4b934e1e1ef5bcbc13363f4b` |
| packages/core/src/world/__tests__/npc-generator.test.ts | `22dbec857041777aa10b91b2547222ae40f8c17807d5762fd4037356b964bdfe` |
| packages/core/src/world/__tests__/npc-life.test.ts | `c7708fc51af856f4bbd370edb96eb3ecee0c19d6d21d662fab6a44b96eeed5fa` |
| packages/core/src/world/__tests__/session.test.ts | `3403ef3d43f312a36a027edd0658436005d6c6721e9651f44ff09e6a9102f37b` |
| packages/persistence/src/__tests__/character-life-save.test.ts | `f439d5f616c04efc28a3254fc69c007f3e06cf52d978f71068a1cb5d8e564412` |
| packages/persistence/src/__tests__/items-rebuild-order.test.ts | `0d2d50d4ba540a9abc80bc663d3464352bdfb4a14d05bff575b79de09e53746f` |
| packages/persistence/src/__tests__/npc-life-records.test.ts | `900b36a7ddc534cf6a9262f3cd1ce27e170bb365139cba28fe5269573c4ce482` |
| packages/persistence/src/__tests__/session-records.test.ts | `cbacace6c5519d7416d7ad0f29ffbe94efd97458e569e70d8970bf3167e92aad` |
| packages/persistence/src/__tests__/society-new-game-fixture.test.ts | `9d92d70dc69f969477920267a7bd1eb0465c744ef1f47ffacaff84a8d9a3de43` |
| packages/persistence/src/__tests__/society-v9-fixture.test.ts | `2981118183112172c0be17026b388108cf6e9b31a7571bd26f6ed86f71798a08` |
| packages/persistence/src/__tests__/upgrade-v14.test.ts | `7585b792c8a10761151eb6a523961c2c30a136b61b28c09755694831002e7d2e` |
| packages/persistence/src/__tests__/upgrade-v15.test.ts | `e0e308983302148ff43a2f9a239d00888d17185d65b68e91017b4428968e80c5` |
| packages/simulation/src/__tests__/character-life-command.test.ts | `bb771cdc0623cab1b27697a7b5ded599f4416541b6c2bd969a371666003b5001` |
| packages/simulation/src/__tests__/craft-week.test.ts | `48c2c4480510e07e8d4479107ec7e212812060956929a811c43242c34045e437` |
| packages/simulation/src/__tests__/end-week-checks.test.ts | `6b5519c3c7aba4d6b489830be44dcc6266d6f98f804113df9a56fe90937f095a` |
| packages/simulation/src/__tests__/household-week.test.ts | `df52a93dd1cd6e80197832e576d8a61c1b0371a18be8973b92352606a9950b11` |
| packages/simulation/src/__tests__/mansion-needs-week.test.ts | `3204b30e9f5ece14bfc9acd6d6b259c6c0246ce5b91ab048937684749604827c` |
| packages/simulation/src/__tests__/npc-acquisition.test.ts | `2fe996fe56adf1cdd04a14151aac2db2702c71e898f77e1adadf9e921ce810ec` |
| packages/simulation/src/__tests__/npc-homes.test.ts | `368f25781bcf43f5cacac8593b019fd5107be73cd43e044f81686ab285127718` |
| packages/simulation/src/__tests__/npc-interaction-imports.test.ts | `38be29b265588eb6a1aef4642d6c89debc09b6f08f89312b2e7700b61d410231` |
| packages/simulation/src/__tests__/npc-interaction-simple.test.ts | `651e31075d69c9e324aac82332234e7c54cf3e2491d2a24f307303fc3a3f1370` |
| packages/simulation/src/__tests__/npc-life-week.test.ts | `67c372ab7cba4fb4c2d337e6b1bb7558bae66b3dae4333232f50f844cdf0efcd` |
| packages/simulation/src/__tests__/smithy-data.test.ts | `47920703f4d70a14aa585f883059d38d414a95a7a859c6523c8370b9b55a81c2` |
| packages/ui/src/__tests__/character-life-session.test.ts | `f57e9880aba783d53649ff01316a7e0b9e5abb0842e374dc1d6fdcf4d6f596c9` |
| packages/ui/src/__tests__/npc-interaction-forecast.test.ts | `32a41fbb64f979be35ad317f5efb3ca74d7b513814e40221d8553632ef08d982` |
| packages/ui/src/__tests__/v14-load.test.ts | `863b8b043d45c1fcc519c914d85cdf9098c6a920ceb7baae5dd5e7087ffb7bb8` |
| packages/ui/src/__tests__/world-session.test.ts | `6669d99635ec4415eef504da787f32dfdf35188711ace373741a341bb9e140e5` |
| tests/e2e/mansion-rooms.spec.ts | `4d618722a67fea83e3fd9a8633bb59b8ef13b31bf3d1b6e381a9d8676aff9c6a` |
| tests/e2e/society.spec.ts | `bd411883ebc89543c8c3390979120b32e127c89d14b1425a93c444175559363d` |
| tests/e2e/tile-save.spec.ts | `066fdfaa4e6b13ee0d0e99548042032f6969842baff30b6a9d4ce93768b63bc3` |
| tests/e2e/world-session.spec.ts | `90eb2c4872b09bd2a3f2b8dbf66fbd8eceebfe6d414122fce18eb9d2fe9c04d1` |
| packages/core/src/bonds/__tests__/fixtures/generator-v16.json | `259bacf455ae0ea82bff710f40edcf9381826d380e59c7680e78e84e60672ebe` |
| packages/core/src/bonds/__tests__/npc-bonds-data.test.ts | `a0f4819530fd91c2e97048f9dc97cf1836b331209feaac227ce01bdece8695fb` |
| packages/core/src/bonds/__tests__/npc-bonds-state.test.ts | `cb060f3232642234a5e25b2028047e143e00e497b2bef64e7a42899c72c91133` |
| packages/persistence/src/__tests__/upgrade-v16.test.ts | `7bae6fed9a5c4c4f56eee6dbc7c88f7af07c6d6b4601d60ccd89b61c278ca0c0` |
| packages/simulation/src/__tests__/npc-bonds-imports.test.ts | `9bc9b6147ad487aff6c9ebe36e8515c9fa21a361fc925ceb1ed938b00a5fe4bb` |
| packages/ui/src/__tests__/v16-load.test.ts | `31ce2af8ac9d23c3beb5f19dc01115eb4a69aedaba2b75f31f48516e901542e8` |

## Runner phases and exit codes

All **106 recorded phases returned runner exit 0**. A child exit 1 is required for each expected RED phase; all ordinary phases return child exit 0. The runner did not create a HOLD.txt. Each table row links its raw log, which retains the exact command and UTC timestamps. No label was reused.

| Phase | Child exit | Runner exit | Result | Duration (s) |
|---|---:|---:|---|---:|
| [run:fetch](runner/fetch.txt) | 0 | 0 | PASS | 1.895 |
| [run:status](runner/status.txt) | 0 | 0 | PASS | 0.083 |
| [run:switch](runner/switch.txt) | 0 | 0 | PASS | 0.233 |
| [run:ci](runner/ci.txt) | 0 | 0 | PASS | 19.755 |
| [run:baseline-dir](runner/baseline-dir.txt) | 0 | 0 | PASS | 0.824 |
| [run:baseline-copy](runner/baseline-copy.txt) | 0 | 0 | PASS | 0.812 |
| [run:baseline-hash](runner/baseline-hash.txt) | 0 | 0 | PASS | 1.642 |
| [run:edit-ex-crime](runner/edit-ex-crime.txt) | 0 | 0 | PASS | 1.988 |
| [run:edit-ex-shape-mansion](runner/edit-ex-shape-mansion.txt) | 0 | 0 | PASS | 2.017 |
| [run:edit-ex-crisis-core](runner/edit-ex-crisis-core.txt) | 0 | 0 | PASS | 2.578 |
| [run:edit-ex-items-core](runner/edit-ex-items-core.txt) | 0 | 0 | PASS | 1.906 |
| [run:edit-ex-law-core](runner/edit-ex-law-core.txt) | 0 | 0 | PASS | 2.273 |
| [run:edit-ex-order-core](runner/edit-ex-order-core.txt) | 0 | 0 | PASS | 1.519 |
| [run:edit-ex-outside-core](runner/edit-ex-outside-core.txt) | 0 | 0 | PASS | 2.818 |
| [run:edit-ex-society-p7b-core](runner/edit-ex-society-p7b-core.txt) | 0 | 0 | PASS | 1.982 |
| [run:edit-ex-society-core](runner/edit-ex-society-core.txt) | 0 | 0 | PASS | 2.941 |
| [run:edit-ex-session-core](runner/edit-ex-session-core.txt) | 0 | 0 | PASS | 2.743 |
| [run:edit-ex-character-life-save](runner/edit-ex-character-life-save.txt) | 0 | 0 | PASS | 0.816 |
| [run:edit-ex-items-rebuild-order](runner/edit-ex-items-rebuild-order.txt) | 0 | 0 | PASS | 2.161 |
| [run:edit-ex-craft-week](runner/edit-ex-craft-week.txt) | 0 | 0 | PASS | 3.189 |
| [run:edit-ex-household-week](runner/edit-ex-household-week.txt) | 0 | 0 | PASS | 2.609 |
| [run:edit-ex-npc-homes](runner/edit-ex-npc-homes.txt) | 0 | 0 | PASS | 3.165 |
| [run:edit-ex-smithy-data](runner/edit-ex-smithy-data.txt) | 0 | 0 | PASS | 1.930 |
| [run:edit-ex-world-session-ui](runner/edit-ex-world-session-ui.txt) | 0 | 0 | PASS | 2.162 |
| [run:edit-ex-society-e2e](runner/edit-ex-society-e2e.txt) | 0 | 0 | PASS | 2.331 |
| [run:edit-ex-tile-save](runner/edit-ex-tile-save.txt) | 0 | 0 | PASS | 2.545 |
| [run:edit-ex-world-session-e2e](runner/edit-ex-world-session-e2e.txt) | 0 | 0 | PASS | 1.754 |
| [run:edit-ex-society-v9](runner/edit-ex-society-v9.txt) | 0 | 0 | PASS | 1.139 |
| [run:edit-ex-validate](runner/edit-ex-validate.txt) | 0 | 0 | PASS | 2.316 |
| [run:edit-ex-interaction-data](runner/edit-ex-interaction-data.txt) | 0 | 0 | PASS | 2.548 |
| [run:edit-ex-npc-life](runner/edit-ex-npc-life.txt) | 0 | 0 | PASS | 0.974 |
| [run:edit-ex-npc-generator](runner/edit-ex-npc-generator.txt) | 0 | 0 | PASS | 0.797 |
| [run:edit-ex-clc](runner/edit-ex-clc.txt) | 0 | 0 | PASS | 0.905 |
| [run:edit-ex-end-week-checks](runner/edit-ex-end-week-checks.txt) | 0 | 0 | PASS | 1.094 |
| [run:edit-ex-mansion-needs-week](runner/edit-ex-mansion-needs-week.txt) | 0 | 0 | PASS | 1.183 |
| [run:edit-ex-npc-acquisition](runner/edit-ex-npc-acquisition.txt) | 0 | 0 | PASS | 1.166 |
| [run:edit-ex-npc-life-week](runner/edit-ex-npc-life-week.txt) | 0 | 0 | PASS | 0.934 |
| [run:edit-ex-upgrade-v14](runner/edit-ex-upgrade-v14.txt) | 0 | 0 | PASS | 0.938 |
| [run:edit-ex-npc-life-records](runner/edit-ex-npc-life-records.txt) | 0 | 0 | PASS | 1.154 |
| [run:edit-ex-society-new-game](runner/edit-ex-society-new-game.txt) | 0 | 0 | PASS | 0.846 |
| [run:edit-ex-session-records](runner/edit-ex-session-records.txt) | 0 | 0 | PASS | 0.989 |
| [run:edit-ex-upgrade-v15-1](runner/edit-ex-upgrade-v15-1.txt) | 0 | 0 | PASS | 0.514 |
| [run:edit-ex-upgrade-v15-2](runner/edit-ex-upgrade-v15-2.txt) | 0 | 0 | PASS | 1.541 |
| [run:edit-ex-simple](runner/edit-ex-simple.txt) | 0 | 0 | PASS | 0.525 |
| [run:edit-ex-forecast](runner/edit-ex-forecast.txt) | 0 | 0 | PASS | 0.971 |
| [run:edit-ex-character-life-session](runner/edit-ex-character-life-session.txt) | 0 | 0 | PASS | 1.399 |
| [run:edit-ex-imports-1](runner/edit-ex-imports-1.txt) | 0 | 0 | PASS | 0.825 |
| [run:edit-ex-imports-2](runner/edit-ex-imports-2.txt) | 0 | 0 | PASS | 0.427 |
| [run:edit-ex-imports-3](runner/edit-ex-imports-3.txt) | 0 | 0 | PASS | 1.511 |
| [run:edit-ex-upgrade-v15-size](runner/edit-ex-upgrade-v15-size.txt) | 0 | 0 | PASS | 1.232 |
| [run:edit-ex-v14-load](runner/edit-ex-v14-load.txt) | 0 | 0 | PASS | 0.730 |
| [run:edit-ex-mansion-rooms](runner/edit-ex-mansion-rooms.txt) | 0 | 0 | PASS | 0.816 |
| [run:pre-red-status](runner/pre-red-status.txt) | 0 | 0 | PASS | 0.093 |
| [red:red-data](runner/red-data.txt) | 1 | 0 | expected RED | 4.953 |
| [red:red-state](runner/red-state.txt) | 1 | 0 | expected RED | 4.813 |
| [red:red-upgrade](runner/red-upgrade.txt) | 1 | 0 | expected RED | 5.085 |
| [red:red-imports](runner/red-imports.txt) | 1 | 0 | expected RED | 5.548 |
| [red:red-ui](runner/red-ui.txt) | 1 | 0 | expected RED | 4.774 |
| [red:red-ex-validate](runner/red-ex-validate.txt) | 1 | 0 | expected RED | 5.040 |
| [red:red-ex-interaction-data](runner/red-ex-interaction-data.txt) | 1 | 0 | expected RED | 7.195 |
| [red:red-ex-shape](runner/red-ex-shape.txt) | 1 | 0 | expected RED | 8.528 |
| [red:red-ex-crime](runner/red-ex-crime.txt) | 1 | 0 | expected RED | 7.335 |
| [red:red-ex-crisis](runner/red-ex-crisis.txt) | 1 | 0 | expected RED | 7.237 |
| [red:red-ex-items](runner/red-ex-items.txt) | 1 | 0 | expected RED | 7.559 |
| [red:red-ex-law](runner/red-ex-law.txt) | 1 | 0 | expected RED | 4.845 |
| [red:red-ex-order](runner/red-ex-order.txt) | 1 | 0 | expected RED | 8.254 |
| [red:red-ex-outside](runner/red-ex-outside.txt) | 1 | 0 | expected RED | 8.573 |
| [red:red-ex-society-p7b](runner/red-ex-society-p7b.txt) | 1 | 0 | expected RED | 8.993 |
| [red:red-ex-society](runner/red-ex-society.txt) | 1 | 0 | expected RED | 8.109 |
| [red:red-ex-npc-generator](runner/red-ex-npc-generator.txt) | 1 | 0 | expected RED | 8.731 |
| [red:red-ex-npc-life](runner/red-ex-npc-life.txt) | 1 | 0 | expected RED | 10.162 |
| [red:red-ex-session](runner/red-ex-session.txt) | 1 | 0 | expected RED | 7.299 |
| [red:red-ex-character-life-save](runner/red-ex-character-life-save.txt) | 1 | 0 | expected RED | 5.585 |
| [red:red-ex-items-rebuild-order](runner/red-ex-items-rebuild-order.txt) | 1 | 0 | expected RED | 9.521 |
| [red:red-ex-npc-life-records](runner/red-ex-npc-life-records.txt) | 1 | 0 | expected RED | 9.275 |
| [red:red-ex-session-records](runner/red-ex-session-records.txt) | 1 | 0 | expected RED | 11.329 |
| [red:red-ex-society-new-game](runner/red-ex-society-new-game.txt) | 1 | 0 | expected RED | 9.517 |
| [red:red-ex-society-v9](runner/red-ex-society-v9.txt) | 1 | 0 | expected RED | 7.876 |
| [red:red-ex-upgrade-v14](runner/red-ex-upgrade-v14.txt) | 1 | 0 | expected RED | 8.983 |
| [red:red-ex-upgrade-v15](runner/red-ex-upgrade-v15.txt) | 1 | 0 | expected RED | 9.996 |
| [run:red-ex-clc](runner/red-ex-clc.txt) | 0 | 0 | control PASS | 9.567 |
| [red:red-ex-craft-week](runner/red-ex-craft-week.txt) | 1 | 0 | expected RED | 6.320 |
| [red:red-ex-end-week-checks](runner/red-ex-end-week-checks.txt) | 1 | 0 | expected RED | 10.192 |
| [red:red-ex-household-week](runner/red-ex-household-week.txt) | 1 | 0 | expected RED | 9.467 |
| [red:red-ex-mansion-needs-week](runner/red-ex-mansion-needs-week.txt) | 1 | 0 | expected RED | 9.694 |
| [red:red-ex-npc-acquisition](runner/red-ex-npc-acquisition.txt) | 1 | 0 | expected RED | 11.048 |
| [red:red-ex-npc-homes](runner/red-ex-npc-homes.txt) | 1 | 0 | expected RED | 10.820 |
| [red:red-ex-imports](runner/red-ex-imports.txt) | 1 | 0 | expected RED | 7.563 |
| [red:red-ex-simple](runner/red-ex-simple.txt) | 1 | 0 | expected RED | 60.046 |
| [red:red-ex-npc-life-week](runner/red-ex-npc-life-week.txt) | 1 | 0 | expected RED | 10.015 |
| [red:red-ex-smithy-data](runner/red-ex-smithy-data.txt) | 1 | 0 | expected RED | 9.689 |
| [run:red-ex-character-life-session](runner/red-ex-character-life-session.txt) | 0 | 0 | control PASS | 9.046 |
| [red:red-ex-forecast](runner/red-ex-forecast.txt) | 1 | 0 | expected RED | 8.894 |
| [red:red-ex-v14-load](runner/red-ex-v14-load.txt) | 1 | 0 | expected RED | 8.447 |
| [red:red-ex-world-session-ui](runner/red-ex-world-session-ui.txt) | 1 | 0 | expected RED | 8.059 |
| [run:red-base-build](runner/red-base-build.txt) | 0 | 0 | PASS | 36.308 |
| [red:red-ex-mansion-rooms](runner/red-ex-mansion-rooms.txt) | 1 | 0 | expected RED | 74.663 |
| [red:red-ex-society-e2e](runner/red-ex-society-e2e.txt) | 1 | 0 | expected RED | 63.796 |
| [red:red-ex-tile-save](runner/red-ex-tile-save.txt) | 1 | 0 | expected RED | 60.491 |
| [red:red-ex-world-session-e2e](runner/red-ex-world-session-e2e.txt) | 1 | 0 | expected RED | 87.666 |
| [run:red-typecheck](runner/red-typecheck.txt) | 0 | 0 | typecheck PASS | 43.893 |
| [run:red-status](runner/red-status.txt) | 0 | 0 | PASS | 0.095 |
| [run:red-evidence-diff](runner/red-evidence-diff.txt) | 0 | 0 | PASS | 0.251 |
| [run:red-evidence-status-full](runner/red-evidence-status-full.txt) | 0 | 0 | PASS | 0.096 |
| [run:red-evidence-hashes](runner/red-evidence-hashes.txt) | 0 | 0 | PASS | 3.900 |
| [run:red-evidence-log-list](runner/red-evidence-log-list.txt) | 0 | 0 | PASS | 0.303 |

`run:red-base-build` was added before the existing browser version pins so Playwright exercises fresh base production output. It succeeds; ignored build output does not alter the source status. The only build warning is the existing chunk-size advisory. No fixture or golden was generated.

## Byte scope, deferred work and retry record

Every existing source edit retained its original line endings and UTF-8 BOM state. The 45 edit-phase logs preserve the before/after CR-byte counts and BOM flags; none reports a CR-count change. The generator copy is compact JSON without a newline. New test files are LF with no BOM. The existing session-records.test.ts BOM and 132 CR bytes were preserved. Git's autocrlf warnings in the diff phase are not evidence of normalization; actual byte counts are in the edit logs.

| Edit phase | Recorded byte check |
|---|---|
| edit-ex-character-life-save | CR before=96; CR after=96; BOM=False |
| edit-ex-character-life-session | CR before=346; CR after=346; BOM=False |
| edit-ex-clc | CR before=400; CR after=400; BOM=False |
| edit-ex-craft-week | CR before=204; CR after=204; BOM=False |
| edit-ex-crime | CR before=13; CR after=13; BOM=False |
| edit-ex-crisis-core | CR before=38; CR after=38; BOM=False |
| edit-ex-end-week-checks | CR before=183; CR after=183; BOM=False |
| edit-ex-forecast | CR before=0; CR after=0; BOM=False |
| edit-ex-household-week | CR before=186; CR after=186; BOM=False |
| edit-ex-imports-1 | CR before=0; CR after=0; BOM=False |
| edit-ex-imports-2 | CR before=0; CR after=0; BOM=False |
| edit-ex-imports-3 | CR before=0; CR after=0; BOM=False |
| edit-ex-interaction-data | CR before=0; CR after=0; BOM=False |
| edit-ex-items-core | CR before=54; CR after=54; BOM=False |
| edit-ex-items-rebuild-order | CR before=84; CR after=84; BOM=False |
| edit-ex-law-core | CR before=125; CR after=125; BOM=False |
| edit-ex-mansion-needs-week | CR before=210; CR after=210; BOM=False |
| edit-ex-mansion-rooms | CR before=0; CR after=0; BOM=False |
| edit-ex-npc-acquisition | CR before=170; CR after=170; BOM=False |
| edit-ex-npc-generator | CR before=0; CR after=0; BOM=False |
| edit-ex-npc-homes | CR before=236; CR after=236; BOM=False |
| edit-ex-npc-life-records | CR before=94; CR after=94; BOM=False |
| edit-ex-npc-life-week | CR before=251; CR after=251; BOM=False |
| edit-ex-npc-life | CR before=0; CR after=0; BOM=False |
| edit-ex-order-core | CR before=67; CR after=67; BOM=False |
| edit-ex-outside-core | CR before=131; CR after=131; BOM=False |
| edit-ex-session-core | CR before=88; CR after=88; BOM=False |
| edit-ex-session-records | CR before=132; CR after=132; BOM=True |
| edit-ex-shape-mansion | CR before=0; CR after=0; BOM=False |
| edit-ex-simple | CR before=0; CR after=0; BOM=False |
| edit-ex-smithy-data | CR before=53; CR after=53; BOM=False |
| edit-ex-society-core | CR before=109; CR after=109; BOM=False |
| edit-ex-society-e2e | CR before=85; CR after=85; BOM=False |
| edit-ex-society-new-game | CR before=52; CR after=52; BOM=False |
| edit-ex-society-p7b-core | CR before=120; CR after=120; BOM=False |
| edit-ex-society-v9 | CR before=29; CR after=29; BOM=False |
| edit-ex-tile-save | CR before=37; CR after=37; BOM=False |
| edit-ex-upgrade-v14 | CR before=0; CR after=0; BOM=False |
| edit-ex-upgrade-v15-1 | CR before=0; CR after=0; BOM=False |
| edit-ex-upgrade-v15-2 | CR before=0; CR after=0; BOM=False |
| edit-ex-upgrade-v15-size | CR before=0; CR after=0; BOM=False |
| edit-ex-v14-load | CR before=0; CR after=0; BOM=False |
| edit-ex-validate | CR before=357; CR after=357; BOM=False |
| edit-ex-world-session-e2e | CR before=47; CR after=47; BOM=False |
| edit-ex-world-session-ui | CR before=105; CR after=105; BOM=False |

The historical v14 argument in UI v14-load remains a three-key snapshot; only the live argument and current expected key list include bonds. The exact change and the approved 49→101 byte pin are included in the full diff. No historical fixture, golden digest, generator hash literal or production ruleset literal was changed in this RED turn.

One own tool error occurred while recovering the last browser output after context compaction: `write_stdin` for expired session 21935 returned `Unknown process id 21935`. No file changed. The single different-method retry checked that `red-ex-society-e2e.txt` exists, then read it with a literal Get-Content call. That log confirms expected child 1 / runner 0, 12 passed / 7 failed. No test was re-run and no further recovery error occurred.

D015's diagnostic/value mutation probe is present, but the missing validateNpcBonds export stops that block before the nested probe on base. Execution of that probe remains for GREEN evidence; this report does not claim it has passed.

The four entirely deferred test files remain unchanged, and society-v17 path replacements in other edited tests remain deferred with the SOCIETY_TRIAL hash. Golden and society-v17 generation belong to GREEN. No product edit, commit, push, PR or merge occurred. This packet is now **HOLD for Claude's independent dry-run and RED acceptance**.

<!-- RED-REPORT-END -->

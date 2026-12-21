# E4b r1 — every failure classified

Base a098d4d962e27c52c590fdae30a208ff6441e96b. Unit14 and browser40 failures below are intentional RED. Zero unexpected failures or unexpected passes. Raw diagnostics remain in unit.json/browser.json and the two classification JSON files. Playwright calls the40 ordinary failing tests “unexpected” because expectedStatus remains passed; this is distinct from this release classification. No test.fail, skip, retry, assertion or timeout weakening was used.

## Unit

| Case | Classification | Failure location | Diagnostic |
|---|---|---|---|
| E4b Body history projection E4B_B01 projects five catalog parts, independent tiers and recorded totals | E4B target | npc-ntr-view.test.ts:227:67 | AssertionError: E4B_TARGET: npcBodyView export is required: expected 'undefined' to be 'function' // Object.is equality |
| E4b Body history projection E4B_B02 how preserves all three buckets and their exact act sums | E4B target | npc-ntr-view.test.ts:227:67 | AssertionError: E4B_TARGET: npcBodyView export is required: expected 'undefined' to be 'function' // Object.is equality |
| E4b Body history projection E4B_B03 masks regular partners until discovered and keeps stable partner order | E4B target | npc-ntr-view.test.ts:227:67 | AssertionError: E4B_TARGET: npcBodyView export is required: expected 'undefined' to be 'function' // Object.is equality |
| E4b Body history projection E4B_B04 Earlier is first only where recorded, configured empty rows stay | E4B target | npc-ntr-view.test.ts:227:67 | AssertionError: E4B_TARGET: npcBodyView export is required: expected 'undefined' to be 'function' // Object.is equality |
| E4b Body history projection E4B_B05 an empty body has zero how counts and catalog act rows without partners | E4B target | npc-ntr-view.test.ts:227:67 | AssertionError: E4B_TARGET: npcBodyView export is required: expected 'undefined' to be 'function' // Object.is equality |
| E4b Body history projection E4B_B06 frozen aliased input stays independent from output mutations | E4B target | npc-ntr-view.test.ts:227:67 | AssertionError: E4B_TARGET: npcBodyView export is required: expected 'undefined' to be 'function' // Object.is equality |
| E4b Body history projection E4B_B07 unknown NPC and empty roster return null without fabricating records | E4B target | npc-ntr-view.test.ts:227:67 | AssertionError: E4B_TARGET: npcBodyView export is required: expected 'undefined' to be 'function' // Object.is equality |
| E4b report and date venue projections E4B_R01 groups all emitted NTR lines by NPC including unknown ids in stable order | E4B target | npc-ntr-view.test.ts:316:42 | AssertionError: expected [] to strictly equal [ …(2) ] |
| E4b report and date venue projections E4B_R02 NTR follows the existing categories and precedes the closing intent | E4B target | npc-ntr-view.test.ts:325:42 | AssertionError: expected [ { npcId: 'npc_w1_guild_0', …(2) } ] to strictly equal [ { npcId: 'npc_w1_guild_0', …(2) } ] |
| E4b report and date venue projections E4B_V01 unavailable Brothel uses its own guard even with an operating Tavern | E4B target | npc-ntr-view.test.ts:335:38 | AssertionError: expected { action: 'date', enabled: true, …(3) } to match object { enabled: false, …(1) } |
| E4b report and date venue projections E4B_V02 built Brothel enabled=true works with zero workers and no Tavern | E4B target | npc-ntr-view.test.ts:340:38 | AssertionError: expected { Object (action, enabled, ...) } to match object { enabled: true, reason: null } |
| E4b report and date venue projections E4B_V02 built Brothel enabled=false works with zero workers and no Tavern | E4B target | npc-ntr-view.test.ts:340:38 | AssertionError: expected { Object (action, enabled, ...) } to match object { enabled: true, reason: null } |
| NPC sheet projection projects actual starting past as names and counts in approved order | intended changed pin | npc-sheet-view.test.ts:63:50 | AssertionError: expected { label: 'Starting past', …(1) } to strictly equal { label: 'Starting past', …(1) } |
| E4b History counter filtering E4B_HISTORY removes every catalog part counter without dropping unrelated history or mutating storage | E4B target | npc-sheet-view.test.ts:147:34 | AssertionError: expected [ …(2) ] to strictly equal [ …(2) ] |

## Browser

| Case | Classification | Failure location | Diagnostic |
|---|---|---|---|
| npc-actions.spec.ts > NPC actions at 1280px > shows jealousy bands and exact weeks without attention at 1280px | intended changed pin | npc-actions.spec.ts:119:688 | Error: expect(locator).toHaveText(expected) failed |
| npc-actions.spec.ts > NPC actions at 1600px > shows jealousy bands and exact weeks without attention at 1600px | intended changed pin | npc-actions.spec.ts:119:688 | Error: expect(locator).toHaveText(expected) failed |
| npc-bonds.spec.ts > NPC bonds at 1280px > shows the stored intent and next arc gate without changing the sheet tabs at 1280px | intended changed pin | npc-bonds.spec.ts:131:105 | Error: expect(locator).toHaveText(expected) failed |
| npc-bonds.spec.ts > NPC bonds at 1280px > groups new arc band and secret events with the closing intents at 1280px | intended changed pin | npc-bonds.spec.ts:210:229 | Error: expect(locator).toHaveText(expected) failed |
| npc-bonds.spec.ts > NPC bonds at 1280px > keeps every secret choice visible with measured keyboard contrast at 1280px | E4B target | npc-ntr.helpers.ts:166:66 | Error: E4B_TARGET: Body history tab is available |
| npc-bonds.spec.ts > NPC bonds at 1600px > shows the stored intent and next arc gate without changing the sheet tabs at 1600px | intended changed pin | npc-bonds.spec.ts:131:105 | Error: expect(locator).toHaveText(expected) failed |
| npc-bonds.spec.ts > NPC bonds at 1600px > groups new arc band and secret events with the closing intents at 1600px | intended changed pin | npc-bonds.spec.ts:210:229 | Error: expect(locator).toHaveText(expected) failed |
| npc-bonds.spec.ts > NPC bonds at 1600px > keeps every secret choice visible with measured keyboard contrast at 1600px | E4B target | npc-ntr.helpers.ts:166:66 | Error: E4B_TARGET: Body history tab is available |
| npc-ntr.spec.ts > E4B_REFLOW Body grid details and Date at 320px | E4B target | npc-ntr.helpers.ts:166:66 | Error: E4B_TARGET: Body history tab is available |
| npc-ntr.spec.ts > E4B_REFLOW Body grid details and Date at 375px | E4B target | npc-ntr.helpers.ts:166:66 | Error: E4B_TARGET: Body history tab is available |
| npc-ntr.spec.ts > E4a NTR at 1280px > E4A_E01 cards have labels, Core marks and a complete keyboard path | intended changed pin | npc-ntr.spec.ts:10:51 | Error: expect(locator).toHaveText(expected) failed |
| npc-ntr.spec.ts > E4a NTR at 1600px > E4A_E01 cards have labels, Core marks and a complete keyboard path | intended changed pin | npc-ntr.spec.ts:10:51 | Error: expect(locator).toHaveText(expected) failed |
| npc-ntr.spec.ts > E4b Body history and Date at 1280px > E4B_E01 keyboard opens all five cards and returns focus to their grid buttons | E4B target | npc-ntr.helpers.ts:166:66 | Error: E4B_TARGET: Body history tab is available |
| npc-ntr.spec.ts > E4b Body history and Date at 1280px > E4B_E02 details show exact how counts, Earlier, acts and disclosed partners | E4B target | npc-ntr.helpers.ts:166:66 | Error: E4B_TARGET: Body history tab is available |
| npc-ntr.spec.ts > E4b Body history and Date at 1280px > E4B_E03 previous next and edge controls preserve detail focus without changing records | E4B target | npc-ntr.helpers.ts:166:66 | Error: E4B_TARGET: Body history tab is available |
| npc-ntr.spec.ts > E4b Body history and Date at 1280px > E4B_E04 empty body has finite zero bars and no recorded partners | E4B target | npc-ntr.helpers.ts:166:66 | Error: E4B_TARGET: Body history tab is available |
| npc-ntr.spec.ts > E4b Body history and Date at 1280px > E4B_E05 History removes per-part counters while preserving general past and recent20 | E4B target | npc-ntr.spec.ts:209:135 | Error: E4B_TARGET: Body history tab is available |
| npc-ntr.spec.ts > E4b Body history and Date at 1280px > E4B_E06 missing Brothel is explained and selection stays presentation-only | E4B target | npc-ntr.spec.ts:225:72 | Error: E4B_TARGET: Date venue picker is available |
| npc-ntr.spec.ts > E4b Body history and Date at 1280px > E4B_E07 real Brothel Date dispatch preserves full parity and omits Tavern hobby bonus | E4B target | npc-ntr.helpers.ts:217:70 | Error: E4B_TARGET: Date venue picker is available |
| npc-ntr.spec.ts > E4b Body history and Date at 1280px > E4B_E08 built Brothel enabled=true with zero workers needs no Tavern | E4B target | npc-ntr.helpers.ts:217:70 | Error: E4B_TARGET: Date venue picker is available |
| npc-ntr.spec.ts > E4b Body history and Date at 1280px > E4B_E08 built Brothel enabled=false with zero workers needs no Tavern | E4B target | npc-ntr.helpers.ts:217:70 | Error: E4B_TARGET: Date venue picker is available |
| npc-ntr.spec.ts > E4b Body history and Date at 1280px > E4B_E09 paid Brothel refusal survives export import and its existing answer path | E4B target | npc-ntr.helpers.ts:217:70 | Error: E4B_TARGET: Date venue picker is available |
| npc-ntr.spec.ts > E4b Body history and Date at 1280px > E4B_E10 actual emitted NTR lines appear under their NPC before closing intent | E4B target | npc-ntr.spec.ts:263:131 | Error: E4B_TARGET: emitted event is grouped under its NPC |
| npc-ntr.spec.ts > E4b Body history and Date at 1600px > E4B_E01 keyboard opens all five cards and returns focus to their grid buttons | E4B target | npc-ntr.helpers.ts:166:66 | Error: E4B_TARGET: Body history tab is available |
| npc-ntr.spec.ts > E4b Body history and Date at 1600px > E4B_E02 details show exact how counts, Earlier, acts and disclosed partners | E4B target | npc-ntr.helpers.ts:166:66 | Error: E4B_TARGET: Body history tab is available |
| npc-ntr.spec.ts > E4b Body history and Date at 1600px > E4B_E03 previous next and edge controls preserve detail focus without changing records | E4B target | npc-ntr.helpers.ts:166:66 | Error: E4B_TARGET: Body history tab is available |
| npc-ntr.spec.ts > E4b Body history and Date at 1600px > E4B_E04 empty body has finite zero bars and no recorded partners | E4B target | npc-ntr.helpers.ts:166:66 | Error: E4B_TARGET: Body history tab is available |
| npc-ntr.spec.ts > E4b Body history and Date at 1600px > E4B_E05 History removes per-part counters while preserving general past and recent20 | E4B target | npc-ntr.spec.ts:209:135 | Error: E4B_TARGET: Body history tab is available |
| npc-ntr.spec.ts > E4b Body history and Date at 1600px > E4B_E06 missing Brothel is explained and selection stays presentation-only | E4B target | npc-ntr.spec.ts:225:72 | Error: E4B_TARGET: Date venue picker is available |
| npc-ntr.spec.ts > E4b Body history and Date at 1600px > E4B_E07 real Brothel Date dispatch preserves full parity and omits Tavern hobby bonus | E4B target | npc-ntr.helpers.ts:217:70 | Error: E4B_TARGET: Date venue picker is available |
| npc-ntr.spec.ts > E4b Body history and Date at 1600px > E4B_E08 built Brothel enabled=true with zero workers needs no Tavern | E4B target | npc-ntr.helpers.ts:217:70 | Error: E4B_TARGET: Date venue picker is available |
| npc-ntr.spec.ts > E4b Body history and Date at 1600px > E4B_E08 built Brothel enabled=false with zero workers needs no Tavern | E4B target | npc-ntr.helpers.ts:217:70 | Error: E4B_TARGET: Date venue picker is available |
| npc-ntr.spec.ts > E4b Body history and Date at 1600px > E4B_E09 paid Brothel refusal survives export import and its existing answer path | E4B target | npc-ntr.helpers.ts:217:70 | Error: E4B_TARGET: Date venue picker is available |
| npc-ntr.spec.ts > E4b Body history and Date at 1600px > E4B_E10 actual emitted NTR lines appear under their NPC before closing intent | E4B target | npc-ntr.spec.ts:263:131 | Error: E4B_TARGET: emitted event is grouped under its NPC |
| npc-sheet.spec.ts > NPC sheet at 1280px > NPC sheet has one tab stop and linked keyboard panels | intended changed pin | npc-sheet.spec.ts:219:50 | Error: expect(locator).toHaveText(expected) failed |
| npc-sheet.spec.ts > NPC sheet at 1600px > NPC sheet has one tab stop and linked keyboard panels | intended changed pin | npc-sheet.spec.ts:219:50 | Error: expect(locator).toHaveText(expected) failed |
| npc-sheet.spec.ts > NPC sheet accessibility at 1280px > NPC sheet measured accessibility at 1280px | intended changed pin | npc-sheet.spec.ts:345:37 | Error: expect(locator).toBeFocused() failed |
| npc-sheet.spec.ts > NPC sheet accessibility at 1600px > NPC sheet measured accessibility at 1600px | intended changed pin | npc-sheet.spec.ts:345:37 | Error: expect(locator).toBeFocused() failed |
| npc-sheet.spec.ts > NPC sheet reflow at 320px > NPC sheet and NPC life report reflow at 320px | intended changed pin | npc-sheet.spec.ts:390:37 | Error: expect(locator).toBeFocused() failed |
| npc-sheet.spec.ts > NPC sheet reflow at 375px > NPC sheet and NPC life report reflow at 375px | intended changed pin | npc-sheet.spec.ts:390:37 | Error: expect(locator).toBeFocused() failed |

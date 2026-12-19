# E2b.1 setup + RED — HOLD

**37 intended failures / 160 passing controls; 197 total. Baseline 168/168 passed.** No unexpected pass, setup failure, skip or failure outside the two approved test files.

Builder **gpt-6.1-sol / xhigh**. Owner Tân: **"Duyệt cả 5 theo A"**. Brief 66d4b46; plan Correction 16 at 9e870f8b, blob dae6040d5c7e7caa23465c446dda290a9df64e28, SHA-256 838fbca88d9333d8add01eb2b9b406ee092697e8daab1e5b20475b8c352d01e1. Spec v0.10 unchanged.

HEAD/base **d1265edd102df4185ddf4a36d9517952ca05f367**, tree **f837c758c9c4b284ebe63e7e1d438ab4d3a4336f**, branch **feat/p7e-e2b1-long-contact**. Worktree: C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p7e-e2b1. No product edit, commit, push, build, server, full gates or timing measurement.

## Runs and times

| Phase | UTC start | UTC end | Command exit | Runner exit |
|---|---|---|---:|---:|
| e2b1-install | 2026-12-19T01:33:00.232Z | 2026-12-19T01:33:05.951Z | 0 | 0 |
| e2b1-baseline | 2026-12-19T01:34:07.742Z | 2026-12-19T01:34:11.858Z | 0 | 0 |
| e2b1-long-contact-r1 | 2026-12-19T01:37:44.655Z | 2026-12-19T01:37:49.131Z | 1 | 0 |
| e2b1-long-contact-evidence | 2026-12-19T01:39:03.153Z | 2026-12-19T01:39:07.844Z | 1 | 0 |

One unchanged-code verbose RED capture was necessary because JSON abbreviated actual values; it reproduced 37/160 and preserves full Expected/Received diffs in runner/e2b1-long-contact-evidence.txt. Vitest exit 1 is expected; red: runner exit 0. No test/product changed between captures.

## Test design and preserved controls

Chance edges are paired into one full-output assertion: the below-threshold success already works under old 30%, but its boundary refusal must fail. The former two zero-Live rows become one exact regular/lane/body-history pair. Nine new pairs cover own-post zero, Live 4/40/100 with/without post, unrounded Live1 and a Tavern event with a post but no post bonus.

Unrelated malformed-data cases now clone current raw JSON through currentData(), keeping every exact existing error expectation. This prevents the new EXPECTED shape from masking untouched controls with the old validator’s unknown-field error. D001-D003 retain the full independently specified new catalog literal. New long-contact malformed cases use that new literal. Old flat-percent malformed rows are replaced by the new percent/divisor/post-map cases.

The renamed unposted-Hall histogram keeps its assertion unchanged and passes. The combined five-post histogram catches the four new staff distributions while keeping Drug Store’s Slum control. The active-stream test passes exact face/class/name draw 1/2/3 checks and fails only at the new rejection outcome. No assertion, timeout, threshold or oracle was weakened.

## Every intended failure: expected vs actual

All cases fail in assertion code, not fixture construction. New malformed catalog rows reach exactError’s exact message comparison; old code rejects familiarFace before the intended leaf rule. Full evidence: red.json, RED-RESULTS.json and the verbose runner log.

| Test | Expected | Actual on unchanged E2a | Failing assertion / case |
|---|---|---|---|
| E2B1_REGULAR unposted Live 0 uses the paired 0.099999/0.1 edge with exact history | Draws .099999/.1 produce [r1 Aldric, none], preserving exact lane/body history | Both create r1 Aldric (Makers); second event is rerouted instead of Strangers | packages/simulation/src/__tests__/npc-ntr-week.test.ts:166:18 |
| C16_CONTACT own post zero reads Live before gain with paired exact edges | Paired lower/exact edge gives [one regular, none], exact pre-gain lane/body and own-post class | Both create Makers regulars with old Slum weights; expected Free then none | packages/simulation/src/__tests__/npc-ntr-week.test.ts:314:18 |
| C16_CONTACT unposted Live 4 reads Live before gain with paired exact edges | Paired lower/exact edge gives [one regular, none], exact pre-gain lane/body and own-post class | Both create a regular under flat 30%; exact-edge branch should be Strangers | packages/simulation/src/__tests__/npc-ntr-week.test.ts:314:18 |
| C16_CONTACT unposted Live 40 reads Live before gain with paired exact edges | Paired lower/exact edge gives [one regular, none], exact pre-gain lane/body and own-post class | Both create a regular under flat 30%; exact-edge branch should be Strangers | packages/simulation/src/__tests__/npc-ntr-week.test.ts:314:18 |
| C16_CONTACT unposted Live 100 reads Live before gain with paired exact edges | Paired lower/exact edge gives [one regular, none], exact pre-gain lane/body and own-post class | Both give no regular under flat 30%; first regular is missing | packages/simulation/src/__tests__/npc-ntr-week.test.ts:314:18 |
| C16_CONTACT own post Live 4 reads Live before gain with paired exact edges | Paired lower/exact edge gives [one regular, none], exact pre-gain lane/body and own-post class | Both create Makers regulars with old Slum weights; expected Free then none | packages/simulation/src/__tests__/npc-ntr-week.test.ts:314:18 |
| C16_CONTACT own post Live 40 reads Live before gain with paired exact edges | Paired lower/exact edge gives [one regular, none], exact pre-gain lane/body and own-post class | Both give no regular under flat 30%; first regular is missing | packages/simulation/src/__tests__/npc-ntr-week.test.ts:314:18 |
| C16_CONTACT own post Live 100 reads Live before gain with paired exact edges | Paired lower/exact edge gives [one regular, none], exact pre-gain lane/body and own-post class | Both give no regular under flat 30%; first regular is missing | packages/simulation/src/__tests__/npc-ntr-week.test.ts:314:18 |
| C16_CONTACT quarter-percent stays unrounded reads Live before gain with paired exact edges | Paired lower/exact edge gives [one regular, none], exact pre-gain lane/body and own-post class | Both create a regular under flat 30%; exact-edge branch should be Strangers | packages/simulation/src/__tests__/npc-ntr-week.test.ts:314:18 |
| C16_CONTACT a real post gives no Tavern bonus reads Live before gain with paired exact edges | Paired lower/exact edge gives [one regular, none], exact pre-gain lane/body and own-post class | Both create a regular under flat 30%; exact-edge branch should be Strangers | packages/simulation/src/__tests__/npc-ntr-week.test.ts:314:18 |
| C16_POST_CLASSES uses basic, Makers, Merchants, Luminaries and Drug Store histograms | 29 samples: Farm Free5/Bound24; Workshop Makers29; Town Hall Merchants29; Hospital Luminaries29; Drug Store Slum | All five use {free:1,makers:6,luminaries:3,merchants:4,bound:15} | packages/simulation/src/__tests__/npc-ntr-week.test.ts:334:18 |
| C16_REGULAR_STREAM keeps face/class/name draws 1/2/3 when the new face threshold rejects | Face .2 rejects; Strangers Live4/Core1/body Strangers; draws [.2,.25,.75] | Draw/factory assertions pass; old threshold creates r1 Pell (Makers), lane/body rerouted | packages/simulation/src/__tests__/npc-ntr-week.test.ts:353:74 |
| D001 exports the complete approved catalog including all five Peek views | Full familiarFace {10,4,15,60} and exact 16-row postClassWeights | Legacy familiarFacePercent=30; both new fields absent | packages/core/src/ntr/__tests__/npc-ntr-data.test.ts:471:40 |
| D002 validates the real JSON data to the complete approved value | Full familiarFace {10,4,15,60} and exact 16-row postClassWeights | Legacy familiarFacePercent=30; both new fields absent | packages/core/src/ntr/__tests__/npc-ntr-data.test.ts:479:25 |
| D003 freezes the exported catalog and nested Peek data | Full familiarFace {10,4,15,60} and exact 16-row postClassWeights | Legacy familiarFacePercent=30; both new fields absent | packages/core/src/ntr/__tests__/npc-ntr-data.test.ts:483:17 |
| C16_DATA_PERCENT rejects familiarFace.basePercent = -1 at its exact path | npc-ntr.json#regulars.familiarFace.basePercent: expected integer in [0, 100] | npc-ntr.json#regulars.familiarFace: unexpected field | packages/core/src/ntr/__tests__/npc-ntr-data.test.ts:468:36 / packages/core/src/ntr/__tests__/npc-ntr-data.test.ts:559:5 |
| C16_DATA_PERCENT rejects familiarFace.basePercent = 101 at its exact path | npc-ntr.json#regulars.familiarFace.basePercent: expected integer in [0, 100] | npc-ntr.json#regulars.familiarFace: unexpected field | packages/core/src/ntr/__tests__/npc-ntr-data.test.ts:468:36 / packages/core/src/ntr/__tests__/npc-ntr-data.test.ts:559:5 |
| C16_DATA_PERCENT rejects familiarFace.basePercent = 0.5 at its exact path | npc-ntr.json#regulars.familiarFace.basePercent: expected integer in [0, 100] | npc-ntr.json#regulars.familiarFace: unexpected field | packages/core/src/ntr/__tests__/npc-ntr-data.test.ts:468:36 / packages/core/src/ntr/__tests__/npc-ntr-data.test.ts:559:5 |
| C16_DATA_PERCENT rejects familiarFace.postBonusPercent = -1 at its exact path | npc-ntr.json#regulars.familiarFace.postBonusPercent: expected integer in [0, 100] | npc-ntr.json#regulars.familiarFace: unexpected field | packages/core/src/ntr/__tests__/npc-ntr-data.test.ts:468:36 / packages/core/src/ntr/__tests__/npc-ntr-data.test.ts:559:5 |
| C16_DATA_PERCENT rejects familiarFace.postBonusPercent = 101 at its exact path | npc-ntr.json#regulars.familiarFace.postBonusPercent: expected integer in [0, 100] | npc-ntr.json#regulars.familiarFace: unexpected field | packages/core/src/ntr/__tests__/npc-ntr-data.test.ts:468:36 / packages/core/src/ntr/__tests__/npc-ntr-data.test.ts:559:5 |
| C16_DATA_PERCENT rejects familiarFace.postBonusPercent = 0.5 at its exact path | npc-ntr.json#regulars.familiarFace.postBonusPercent: expected integer in [0, 100] | npc-ntr.json#regulars.familiarFace: unexpected field | packages/core/src/ntr/__tests__/npc-ntr-data.test.ts:468:36 / packages/core/src/ntr/__tests__/npc-ntr-data.test.ts:559:5 |
| C16_DATA_PERCENT rejects familiarFace.capPercent = -1 at its exact path | npc-ntr.json#regulars.familiarFace.capPercent: expected integer in [0, 100] | npc-ntr.json#regulars.familiarFace: unexpected field | packages/core/src/ntr/__tests__/npc-ntr-data.test.ts:468:36 / packages/core/src/ntr/__tests__/npc-ntr-data.test.ts:559:5 |
| C16_DATA_PERCENT rejects familiarFace.capPercent = 101 at its exact path | npc-ntr.json#regulars.familiarFace.capPercent: expected integer in [0, 100] | npc-ntr.json#regulars.familiarFace: unexpected field | packages/core/src/ntr/__tests__/npc-ntr-data.test.ts:468:36 / packages/core/src/ntr/__tests__/npc-ntr-data.test.ts:559:5 |
| C16_DATA_PERCENT rejects familiarFace.capPercent = 0.5 at its exact path | npc-ntr.json#regulars.familiarFace.capPercent: expected integer in [0, 100] | npc-ntr.json#regulars.familiarFace: unexpected field | packages/core/src/ntr/__tests__/npc-ntr-data.test.ts:468:36 / packages/core/src/ntr/__tests__/npc-ntr-data.test.ts:559:5 |
| C16_DATA_DIVISOR rejects 0 with the exact 1-100 rule | npc-ntr.json#regulars.familiarFace.liveDivisor: expected integer in [1, 100] | npc-ntr.json#regulars.familiarFace: unexpected field | packages/core/src/ntr/__tests__/npc-ntr-data.test.ts:468:36 / packages/core/src/ntr/__tests__/npc-ntr-data.test.ts:565:3 |
| C16_DATA_DIVISOR rejects -1 with the exact 1-100 rule | npc-ntr.json#regulars.familiarFace.liveDivisor: expected integer in [1, 100] | npc-ntr.json#regulars.familiarFace: unexpected field | packages/core/src/ntr/__tests__/npc-ntr-data.test.ts:468:36 / packages/core/src/ntr/__tests__/npc-ntr-data.test.ts:565:3 |
| C16_DATA_DIVISOR rejects 101 with the exact 1-100 rule | npc-ntr.json#regulars.familiarFace.liveDivisor: expected integer in [1, 100] | npc-ntr.json#regulars.familiarFace: unexpected field | packages/core/src/ntr/__tests__/npc-ntr-data.test.ts:468:36 / packages/core/src/ntr/__tests__/npc-ntr-data.test.ts:565:3 |
| C16_DATA_DIVISOR rejects 0.5 with the exact 1-100 rule | npc-ntr.json#regulars.familiarFace.liveDivisor: expected integer in [1, 100] | npc-ntr.json#regulars.familiarFace: unexpected field | packages/core/src/ntr/__tests__/npc-ntr-data.test.ts:468:36 / packages/core/src/ntr/__tests__/npc-ntr-data.test.ts:565:3 |
| C16_DATA_DIVISOR accepts the valid boundary 1 | Exact accepted catalog with divisor 1; no error | actual undefined; CatalogError: npc-ntr.json#regulars.familiarFace: unexpected field | packages/core/src/ntr/__tests__/npc-ntr-data.test.ts:572:29 |
| C16_DATA_DIVISOR accepts the valid boundary 100 | Exact accepted catalog with divisor 100; no error | actual undefined; CatalogError: npc-ntr.json#regulars.familiarFace: unexpected field | packages/core/src/ntr/__tests__/npc-ntr-data.test.ts:572:29 |
| C16_DATA_POST rejects missing post with its exact CatalogError | npc-ntr.json#regulars.postClassWeights.farm: expected object | npc-ntr.json#regulars.familiarFace: unexpected field | packages/core/src/ntr/__tests__/npc-ntr-data.test.ts:468:36 / packages/core/src/ntr/__tests__/npc-ntr-data.test.ts:586:3 |
| C16_DATA_POST rejects extra post with its exact CatalogError | npc-ntr.json#regulars.postClassWeights.unknown: unexpected field | npc-ntr.json#regulars.familiarFace: unexpected field | packages/core/src/ntr/__tests__/npc-ntr-data.test.ts:468:36 / packages/core/src/ntr/__tests__/npc-ntr-data.test.ts:586:3 |
| C16_DATA_POST rejects unknown class with its exact CatalogError | npc-ntr.json#regulars.postClassWeights.farm.unknown: unexpected field | npc-ntr.json#regulars.familiarFace: unexpected field | packages/core/src/ntr/__tests__/npc-ntr-data.test.ts:468:36 / packages/core/src/ntr/__tests__/npc-ntr-data.test.ts:586:3 |
| C16_DATA_POST rejects negative weight with its exact CatalogError | npc-ntr.json#regulars.postClassWeights.farm.free: expected integer >= 0 | npc-ntr.json#regulars.familiarFace: unexpected field | packages/core/src/ntr/__tests__/npc-ntr-data.test.ts:468:36 / packages/core/src/ntr/__tests__/npc-ntr-data.test.ts:586:3 |
| C16_DATA_POST rejects fractional weight with its exact CatalogError | npc-ntr.json#regulars.postClassWeights.farm.free: expected integer >= 0 | npc-ntr.json#regulars.familiarFace: unexpected field | packages/core/src/ntr/__tests__/npc-ntr-data.test.ts:468:36 / packages/core/src/ntr/__tests__/npc-ntr-data.test.ts:586:3 |
| C16_DATA_POST rejects zero-sum row with its exact CatalogError | npc-ntr.json#regulars.postClassWeights.farm: expected positive row sum | npc-ntr.json#regulars.familiarFace: unexpected field | packages/core/src/ntr/__tests__/npc-ntr-data.test.ts:468:36 / packages/core/src/ntr/__tests__/npc-ntr-data.test.ts:586:3 |
| C16_DATA_POST rejects obsolete flat field with its exact CatalogError | npc-ntr.json#regulars.familiarFacePercent: unexpected field | npc-ntr.json#regulars.familiarFace: unexpected field | packages/core/src/ntr/__tests__/npc-ntr-data.test.ts:468:36 / packages/core/src/ntr/__tests__/npc-ntr-data.test.ts:586:3 |

## All 160 passing controls

Includes four full no-route oracle scenarios (8/7/7/6 stored results), all four 30% extra-act rows, existing no-event stream/generator pins, caps/settling/body/outcome controls and the unchanged unposted-Hall histogram.

| Test | File | Result |
|---|---|---|
| E2A_BASELINE zero gives complete main result bytes | packages/simulation/src/__tests__/npc-ntr-week.test.ts | passed |
| E2A_BASELINE mansion gives complete main result bytes | packages/simulation/src/__tests__/npc-ntr-week.test.ts | passed |
| E2A_BASELINE hall-39 gives complete main result bytes | packages/simulation/src/__tests__/npc-ntr-week.test.ts | passed |
| E2A_BASELINE mixed gives complete main result bytes | packages/simulation/src/__tests__/npc-ntr-week.test.ts | passed |
| E2A_TIER Live 0 is pure | packages/simulation/src/__tests__/npc-ntr-week.test.ts | passed |
| E2A_TIER Live 24 is pure | packages/simulation/src/__tests__/npc-ntr-week.test.ts | passed |
| E2A_TIER Live 25 is curious | packages/simulation/src/__tests__/npc-ntr-week.test.ts | passed |
| E2A_TIER Live 49 is curious | packages/simulation/src/__tests__/npc-ntr-week.test.ts | passed |
| E2A_TIER Live 50 is willing | packages/simulation/src/__tests__/npc-ntr-week.test.ts | passed |
| E2A_TIER Live 74 is willing | packages/simulation/src/__tests__/npc-ntr-week.test.ts | passed |
| E2A_TIER Live 75 is corrupted | packages/simulation/src/__tests__/npc-ntr-week.test.ts | passed |
| E2A_TIER Live 100 is corrupted | packages/simulation/src/__tests__/npc-ntr-week.test.ts | passed |
| E2A_LEVEL uses the highest lane and ordinal lane order for ties | packages/simulation/src/__tests__/npc-ntr-week.test.ts | passed |
| E2A_GATE Hall bond 39/39 gives false | packages/simulation/src/__tests__/npc-ntr-week.test.ts | passed |
| E2A_GATE Hall bond 39/40 gives false | packages/simulation/src/__tests__/npc-ntr-week.test.ts | passed |
| E2A_GATE Hall bond 40/40 gives true | packages/simulation/src/__tests__/npc-ntr-week.test.ts | passed |
| E2A_GATE Hall bond 40/41 gives true | packages/simulation/src/__tests__/npc-ntr-week.test.ts | passed |
| E2A_GATE Mansion closes even at bond 100 | packages/simulation/src/__tests__/npc-ntr-week.test.ts | passed |
| E2A_CHANCE tier Live 0 uses exact arithmetic and cap | packages/simulation/src/__tests__/npc-ntr-week.test.ts | passed |
| E2A_CHANCE tier Live 25 uses exact arithmetic and cap | packages/simulation/src/__tests__/npc-ntr-week.test.ts | passed |
| E2A_CHANCE tier Live 75 uses exact arithmetic and cap | packages/simulation/src/__tests__/npc-ntr-week.test.ts | passed |
| E2A_CLOSED gate settles only Live and leaves full legacy body and report bytes | packages/simulation/src/__tests__/npc-ntr-week.test.ts | passed |
| E2A_CLOSED expired bond cancels the pending plan and choice without a gain | packages/simulation/src/__tests__/npc-ntr-week.test.ts | passed |
| E2A_SETTLE no event settles every lane by two without lowering Core | packages/simulation/src/__tests__/npc-ntr-week.test.ts | passed |
| E2A_PLAN chance edge 0.099999 plans true | packages/simulation/src/__tests__/npc-ntr-week.test.ts | passed |
| E2A_PLAN chance edge 0.1 plans false | packages/simulation/src/__tests__/npc-ntr-week.test.ts | passed |
| E2A_PLAN Pure reserves five draws and picks harassment part at 0 | packages/simulation/src/__tests__/npc-ntr-week.test.ts | passed |
| E2A_PLAN Pure reserves five draws and picks harassment part at 0.25 | packages/simulation/src/__tests__/npc-ntr-week.test.ts | passed |
| E2A_PLAN Pure reserves five draws and picks harassment part at 0.5 | packages/simulation/src/__tests__/npc-ntr-week.test.ts | passed |
| E2A_PLAN Pure reserves five draws and picks harassment part at 0.75 | packages/simulation/src/__tests__/npc-ntr-week.test.ts | passed |
| E2A_PLAN Live 25 kind edge 0.499999 is encounter | packages/simulation/src/__tests__/npc-ntr-week.test.ts | passed |
| E2A_PLAN Live 25 kind edge 0.5 is harassment | packages/simulation/src/__tests__/npc-ntr-week.test.ts | passed |
| E2A_PLAN Live 50 kind edge 0.699999 is encounter | packages/simulation/src/__tests__/npc-ntr-week.test.ts | passed |
| E2A_PLAN Live 50 kind edge 0.7 is harassment | packages/simulation/src/__tests__/npc-ntr-week.test.ts | passed |
| E2A_PLAN Live 75 kind edge 0.849999 is encounter | packages/simulation/src/__tests__/npc-ntr-week.test.ts | passed |
| E2A_PLAN Live 75 kind edge 0.85 is harassment | packages/simulation/src/__tests__/npc-ntr-week.test.ts | passed |
| E2A_PLAN Live plus ten lane weighting at 0 selects strangers | packages/simulation/src/__tests__/npc-ntr-week.test.ts | passed |
| E2A_PLAN Live plus ten lane weighting at 0.08333333333333333 selects r1 | packages/simulation/src/__tests__/npc-ntr-week.test.ts | passed |
| E2A_PLAN Live plus ten lane weighting at 0.4166666666666667 selects r2 | packages/simulation/src/__tests__/npc-ntr-week.test.ts | passed |
| E2A_PLAN Live plus ten lane weighting at 0.999999 selects r2 | packages/simulation/src/__tests__/npc-ntr-week.test.ts | passed |
| E2A_PLAN preserves a future event and choice without early resolution or duplicate warning | packages/simulation/src/__tests__/npc-ntr-week.test.ts | passed |
| E2A_WARNING uses the actual post name, never a selected regular name | packages/simulation/src/__tests__/npc-ntr-week.test.ts | passed |
| E2A_REGULAR caps named men at three without replacing their records or history | packages/simulation/src/__tests__/npc-ntr-week.test.ts | passed |
| E2A_HARASS mouth writes kissing once with the cheating sum | packages/simulation/src/__tests__/npc-ntr-week.test.ts | passed |
| E2A_HARASS breast writes groped once with the cheating sum | packages/simulation/src/__tests__/npc-ntr-week.test.ts | passed |
| E2A_HARASS vagina writes groped once with the cheating sum | packages/simulation/src/__tests__/npc-ntr-week.test.ts | passed |
| E2A_HARASS ass writes groped once with the cheating sum | packages/simulation/src/__tests__/npc-ntr-week.test.ts | passed |
| E2A_HARASS bond 80 neglected 3 gains Live 4 | packages/simulation/src/__tests__/npc-ntr-week.test.ts | passed |
| E2A_HARASS bond 80 neglected 4 gains Live 6 | packages/simulation/src/__tests__/npc-ntr-week.test.ts | passed |
| E2A_HARASS bond 60 neglected 5 gains Live 4 | packages/simulation/src/__tests__/npc-ntr-week.test.ts | passed |
| E2A_HARASS bond 60 neglected 6 gains Live 6 | packages/simulation/src/__tests__/npc-ntr-week.test.ts | passed |
| E2A_HARASS bond 40 neglected 9 gains Live 4 | packages/simulation/src/__tests__/npc-ntr-week.test.ts | passed |
| E2A_HARASS bond 40 neglected 10 gains Live 6 | packages/simulation/src/__tests__/npc-ntr-week.test.ts | passed |
| E2A_HARASS clamps stats and lane values and does not add Pure stress at Curious | packages/simulation/src/__tests__/npc-ntr-week.test.ts | passed |
| E2A_ENCOUNTER hand writes handjob and exact Leave outcomes | packages/simulation/src/__tests__/npc-ntr-week.test.ts | passed |
| E2A_ENCOUNTER mouth writes oral and exact Leave outcomes | packages/simulation/src/__tests__/npc-ntr-week.test.ts | passed |
| E2A_ENCOUNTER breast writes breastPlay and exact Leave outcomes | packages/simulation/src/__tests__/npc-ntr-week.test.ts | passed |
| E2A_ENCOUNTER vagina writes sex and exact Leave outcomes | packages/simulation/src/__tests__/npc-ntr-week.test.ts | passed |
| E2A_ENCOUNTER ass writes anal and exact Leave outcomes | packages/simulation/src/__tests__/npc-ntr-week.test.ts | passed |
| E2A_EXTRA mouth oral swallow edge 0.299999 creates true | packages/simulation/src/__tests__/npc-ntr-week.test.ts | passed |
| E2A_EXTRA mouth oral swallow edge 0.3 creates false | packages/simulation/src/__tests__/npc-ntr-week.test.ts | passed |
| E2A_EXTRA vagina sex creampie edge 0.299999 creates true | packages/simulation/src/__tests__/npc-ntr-week.test.ts | passed |
| E2A_EXTRA vagina sex creampie edge 0.3 creates false | packages/simulation/src/__tests__/npc-ntr-week.test.ts | passed |
| E2A_DARK four encounters cap city corruption gain at three per week | packages/simulation/src/__tests__/npc-ntr-week.test.ts | passed |
| E2A_SHARED approved harassment raises Sharing and the shared body bucket | packages/simulation/src/__tests__/npc-ntr-week.test.ts | passed |
| E2A_SHARED approved encounter raises Sharing and the shared body bucket | packages/simulation/src/__tests__/npc-ntr-week.test.ts | passed |
| E2A_DETERMINISM reload and reversed roster storage preserve complete state and ordinal warnings | packages/simulation/src/__tests__/npc-ntr-week.test.ts | passed |
| E2A_STREAMS NTR cannot move existing seeded random cursors | packages/simulation/src/__tests__/npc-ntr-week.test.ts | passed |
| E2A_PUBLIC End Week resolves a due plan and preserves the input with independently owned nested records | packages/simulation/src/__tests__/npc-ntr-week.test.ts | passed |
| E2A_REGULAR unposted Hall fallback uses Slum weights multiplied by city class population | packages/simulation/src/__tests__/npc-ntr-week.test.ts | passed |
| E2A_REGULAR with 1 existing men adds a successor without reusing a name | packages/simulation/src/__tests__/npc-ntr-week.test.ts | passed |
| E2A_REGULAR with 2 existing men adds a successor without reusing a name | packages/simulation/src/__tests__/npc-ntr-week.test.ts | passed |
| E2A_PLAN produces one next-week plan per NPC and ordinal warnings without reordering storage | packages/simulation/src/__tests__/npc-ntr-week.test.ts | passed |
| E2A_VENUE Brothel built false draw 0 selects tavern | packages/simulation/src/__tests__/npc-ntr-week.test.ts | passed |
| E2A_VENUE Brothel built false draw 0.499999 selects tavern | packages/simulation/src/__tests__/npc-ntr-week.test.ts | passed |
| E2A_VENUE Brothel built false draw 0.5 selects slum | packages/simulation/src/__tests__/npc-ntr-week.test.ts | passed |
| E2A_VENUE Brothel built true draw 0 selects tavern | packages/simulation/src/__tests__/npc-ntr-week.test.ts | passed |
| E2A_VENUE Brothel built true draw 0.3333333333333333 selects brothel | packages/simulation/src/__tests__/npc-ntr-week.test.ts | passed |
| E2A_VENUE Brothel built true draw 0.6666666666666666 selects slum | packages/simulation/src/__tests__/npc-ntr-week.test.ts | passed |
| E2A_RELOAD a real seeded next-week plan repeats after a codec reload | packages/simulation/src/__tests__/npc-ntr-week.test.ts | passed |
| D004 rejects tiers not ascending with the exact CatalogError | packages/core/src/ntr/__tests__/npc-ntr-data.test.ts | passed |
| D004 rejects reversed clamp with the exact CatalogError | packages/core/src/ntr/__tests__/npc-ntr-data.test.ts | passed |
| D004 rejects unknown venue with the exact CatalogError | packages/core/src/ntr/__tests__/npc-ntr-data.test.ts | passed |
| D004 rejects unknown class with the exact CatalogError | packages/core/src/ntr/__tests__/npc-ntr-data.test.ts | passed |
| D004 rejects too few names with the exact CatalogError | packages/core/src/ntr/__tests__/npc-ntr-data.test.ts | passed |
| D004 rejects duplicate name with the exact CatalogError | packages/core/src/ntr/__tests__/npc-ntr-data.test.ts | passed |
| D004 rejects unknown body part with the exact CatalogError | packages/core/src/ntr/__tests__/npc-ntr-data.test.ts | passed |
| D004 rejects missing act label with the exact CatalogError | packages/core/src/ntr/__tests__/npc-ntr-data.test.ts | passed |
| D004 rejects wrong intimacy act with the exact CatalogError | packages/core/src/ntr/__tests__/npc-ntr-data.test.ts | passed |
| D004 rejects empty pleas with the exact CatalogError | packages/core/src/ntr/__tests__/npc-ntr-data.test.ts | passed |
| D004 rejects pleas not descending with the exact CatalogError | packages/core/src/ntr/__tests__/npc-ntr-data.test.ts | passed |
| D004 rejects warning without name with the exact CatalogError | packages/core/src/ntr/__tests__/npc-ntr-data.test.ts | passed |
| D004 rejects peeked without spot with the exact CatalogError | packages/core/src/ntr/__tests__/npc-ntr-data.test.ts | passed |
| D004 rejects caught without name with the exact CatalogError | packages/core/src/ntr/__tests__/npc-ntr-data.test.ts | passed |
| D004 rejects legacy root arousal with the exact CatalogError | packages/core/src/ntr/__tests__/npc-ntr-data.test.ts | passed |
| D004 rejects unknown spot cover with the exact CatalogError | packages/core/src/ntr/__tests__/npc-ntr-data.test.ts | passed |
| D004 rejects view label missing with the exact CatalogError | packages/core/src/ntr/__tests__/npc-ntr-data.test.ts | passed |
| D004 rejects view shadow without spot with the exact CatalogError | packages/core/src/ntr/__tests__/npc-ntr-data.test.ts | passed |
| D004 rejects view both without name with the exact CatalogError | packages/core/src/ntr/__tests__/npc-ntr-data.test.ts | passed |
| D004 rejects view both without man with the exact CatalogError | packages/core/src/ntr/__tests__/npc-ntr-data.test.ts | passed |
| D005 rejects percent coreSharePercent = -1 | packages/core/src/ntr/__tests__/npc-ntr-data.test.ts | passed |
| D005 rejects percent coreSharePercent = 101 | packages/core/src/ntr/__tests__/npc-ntr-data.test.ts | passed |
| D005 rejects percent coreSharePercent = 0.5 | packages/core/src/ntr/__tests__/npc-ntr-data.test.ts | passed |
| D005 rejects percent plan.tierPercent.pure = -1 | packages/core/src/ntr/__tests__/npc-ntr-data.test.ts | passed |
| D005 rejects percent plan.tierPercent.pure = 101 | packages/core/src/ntr/__tests__/npc-ntr-data.test.ts | passed |
| D005 rejects percent plan.tierPercent.pure = 0.5 | packages/core/src/ntr/__tests__/npc-ntr-data.test.ts | passed |
| D005 rejects percent plan.capPercent = -1 | packages/core/src/ntr/__tests__/npc-ntr-data.test.ts | passed |
| D005 rejects percent plan.capPercent = 101 | packages/core/src/ntr/__tests__/npc-ntr-data.test.ts | passed |
| D005 rejects percent plan.capPercent = 0.5 | packages/core/src/ntr/__tests__/npc-ntr-data.test.ts | passed |
| D005 rejects percent plan.encounterPercent.corrupted = -1 | packages/core/src/ntr/__tests__/npc-ntr-data.test.ts | passed |
| D005 rejects percent plan.encounterPercent.corrupted = 101 | packages/core/src/ntr/__tests__/npc-ntr-data.test.ts | passed |
| D005 rejects percent plan.encounterPercent.corrupted = 0.5 | packages/core/src/ntr/__tests__/npc-ntr-data.test.ts | passed |
| D005 rejects percent intervene.basePercent = -1 | packages/core/src/ntr/__tests__/npc-ntr-data.test.ts | passed |
| D005 rejects percent intervene.basePercent = 101 | packages/core/src/ntr/__tests__/npc-ntr-data.test.ts | passed |
| D005 rejects percent intervene.basePercent = 0.5 | packages/core/src/ntr/__tests__/npc-ntr-data.test.ts | passed |
| D005 rejects percent tierBehaviour.corrupted.refusePercent = -1 | packages/core/src/ntr/__tests__/npc-ntr-data.test.ts | passed |
| D005 rejects percent tierBehaviour.corrupted.refusePercent = 101 | packages/core/src/ntr/__tests__/npc-ntr-data.test.ts | passed |
| D005 rejects percent tierBehaviour.corrupted.refusePercent = 0.5 | packages/core/src/ntr/__tests__/npc-ntr-data.test.ts | passed |
| D005 rejects percent tierBehaviour.corrupted.skipPercent = -1 | packages/core/src/ntr/__tests__/npc-ntr-data.test.ts | passed |
| D005 rejects percent tierBehaviour.corrupted.skipPercent = 101 | packages/core/src/ntr/__tests__/npc-ntr-data.test.ts | passed |
| D005 rejects percent tierBehaviour.corrupted.skipPercent = 0.5 | packages/core/src/ntr/__tests__/npc-ntr-data.test.ts | passed |
| D005 rejects percent letGo.skipPercent = -1 | packages/core/src/ntr/__tests__/npc-ntr-data.test.ts | passed |
| D005 rejects percent letGo.skipPercent = 101 | packages/core/src/ntr/__tests__/npc-ntr-data.test.ts | passed |
| D005 rejects percent letGo.skipPercent = 0.5 | packages/core/src/ntr/__tests__/npc-ntr-data.test.ts | passed |
| D005 rejects percent letGo.distractedBonusPercent = -1 | packages/core/src/ntr/__tests__/npc-ntr-data.test.ts | passed |
| D005 rejects percent letGo.distractedBonusPercent = 101 | packages/core/src/ntr/__tests__/npc-ntr-data.test.ts | passed |
| D005 rejects percent letGo.distractedBonusPercent = 0.5 | packages/core/src/ntr/__tests__/npc-ntr-data.test.ts | passed |
| D005 rejects percent style.coverPercent = -1 | packages/core/src/ntr/__tests__/npc-ntr-data.test.ts | passed |
| D005 rejects percent style.coverPercent = 101 | packages/core/src/ntr/__tests__/npc-ntr-data.test.ts | passed |
| D005 rejects percent style.coverPercent = 0.5 | packages/core/src/ntr/__tests__/npc-ntr-data.test.ts | passed |
| D005 rejects percent gossip.percent = -1 | packages/core/src/ntr/__tests__/npc-ntr-data.test.ts | passed |
| D005 rejects percent gossip.percent = 101 | packages/core/src/ntr/__tests__/npc-ntr-data.test.ts | passed |
| D005 rejects percent gossip.percent = 0.5 | packages/core/src/ntr/__tests__/npc-ntr-data.test.ts | passed |
| D005 rejects percent peek.caughtPercent = -1 | packages/core/src/ntr/__tests__/npc-ntr-data.test.ts | passed |
| D005 rejects percent peek.caughtPercent = 101 | packages/core/src/ntr/__tests__/npc-ntr-data.test.ts | passed |
| D005 rejects percent peek.caughtPercent = 0.5 | packages/core/src/ntr/__tests__/npc-ntr-data.test.ts | passed |
| D005 rejects percent peek.clearPercent = -1 | packages/core/src/ntr/__tests__/npc-ntr-data.test.ts | passed |
| D005 rejects percent peek.clearPercent = 101 | packages/core/src/ntr/__tests__/npc-ntr-data.test.ts | passed |
| D005 rejects percent peek.clearPercent = 0.5 | packages/core/src/ntr/__tests__/npc-ntr-data.test.ts | passed |
| D005 rejects percent peek.coverPerCatchPercent = -1 | packages/core/src/ntr/__tests__/npc-ntr-data.test.ts | passed |
| D005 rejects percent peek.coverPerCatchPercent = 101 | packages/core/src/ntr/__tests__/npc-ntr-data.test.ts | passed |
| D005 rejects percent peek.coverPerCatchPercent = 0.5 | packages/core/src/ntr/__tests__/npc-ntr-data.test.ts | passed |
| D006 requires the post Peek spot | packages/core/src/ntr/__tests__/npc-ntr-data.test.ts | passed |
| D006 requires the tavern Peek spot | packages/core/src/ntr/__tests__/npc-ntr-data.test.ts | passed |
| D006 requires the brothel Peek spot | packages/core/src/ntr/__tests__/npc-ntr-data.test.ts | passed |
| D006 requires the slum Peek spot | packages/core/src/ntr/__tests__/npc-ntr-data.test.ts | passed |
| D007 rejects a clear spotCover at post | packages/core/src/ntr/__tests__/npc-ntr-data.test.ts | passed |
| D007 rejects a clear spotCover at tavern | packages/core/src/ntr/__tests__/npc-ntr-data.test.ts | passed |
| D007 rejects a clear spotCover at brothel | packages/core/src/ntr/__tests__/npc-ntr-data.test.ts | passed |
| D007 rejects a clear spotCover at slum | packages/core/src/ntr/__tests__/npc-ntr-data.test.ts | passed |
| D008 requires at least one clear view | packages/core/src/ntr/__tests__/npc-ntr-data.test.ts | passed |
| D009 validates the complete shadow view fields | packages/core/src/ntr/__tests__/npc-ntr-data.test.ts | passed |
| D009 validates the complete blur view fields | packages/core/src/ntr/__tests__/npc-ntr-data.test.ts | passed |
| D009 validates the complete both view fields | packages/core/src/ntr/__tests__/npc-ntr-data.test.ts | passed |
| D009 validates the complete him view fields | packages/core/src/ntr/__tests__/npc-ntr-data.test.ts | passed |
| D009 validates the complete her view fields | packages/core/src/ntr/__tests__/npc-ntr-data.test.ts | passed |
| C9F4 rejects inherited toString as the post Peek cover with the exact error | packages/core/src/ntr/__tests__/npc-ntr-data.test.ts | passed |
| C9F4 rejects inherited toString as the tavern Peek cover with the exact error | packages/core/src/ntr/__tests__/npc-ntr-data.test.ts | passed |
| C9F4 rejects inherited toString as the brothel Peek cover with the exact error | packages/core/src/ntr/__tests__/npc-ntr-data.test.ts | passed |
| C9F4 rejects inherited toString as the slum Peek cover with the exact error | packages/core/src/ntr/__tests__/npc-ntr-data.test.ts | passed |

## Git/source identity

Only the two approved test paths are modified. All five production blobs match HEAD after Git clean filters. Test files remain CRLF/no BOM/no blank EOF. Oracle ae891b43371614e912e3f4bac7454bff5266feb3, 1642610 B, SHA-256 010bb061277f8e605b58be59c5a67b2f909a307bbe10a7a092e4956382070834 is unchanged and never recaptured. npm ci did not change the lockfile.

~~~text
git status --porcelain=v1 --untracked-files=all
 M packages/core/src/ntr/__tests__/npc-ntr-data.test.ts
 M packages/simulation/src/__tests__/npc-ntr-week.test.ts

git diff --stat
 .../core/src/ntr/__tests__/npc-ntr-data.test.ts    | 177 +++++++++++++++++++--
 .../simulation/src/__tests__/npc-ntr-week.test.ts  | 108 +++++++++++--
 2 files changed, 262 insertions(+), 23 deletions(-)

git diff --check
exit 0; no output
~~~

## Paperwork and retained environments

The old p7e-e2b STEP0-HOLD housekeeping placeholder and README are refreshed. Its real LF manifest is generated after all writes. No cleanup was repeated: prior observed reclaimed bytes 130101248; five dangling npm junctions remain untouched; reclaimed this turn 0 B.

Retain this E2b.1 worktree and its uncommitted RED tests for review/next release. Root clone and unrelated city worktree remain unchanged. Native handoff cannot enforce the explicit worktree path and detaches the session, so the authorized git worktree command used the exact brief path/base. No delegate/new thread.

**HOLD. Next action: inspect this table and independently review RED before releasing GREEN.**

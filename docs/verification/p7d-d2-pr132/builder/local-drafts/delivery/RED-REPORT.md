# P7-D D2 RED report — HOLD for Claude's dry-run

Date: 2026-12-13. Builder: gpt-6.1-sol, xhigh reasoning effort.

Owner, verbatim: “Duyệt cả 9 theo A (Recommended)”. Correction 17 releases Step 0 and binds the B026 clarification: RELEASE_NPC covers slave, servant and lifelong; the ANSWER_NOTICE renewal-release path covers servants only. No slave renewal fixture was created.

Result: 12 owning files ran independently, with **219 passed / 77 failed** (296 collected tests). The 57 new contract blocks comprise 55 failures and two passing controls. Of those 55 failures, 54 reach the predicted assertion; **B001 does not**. All 22 failures in edited existing tests reach the expected changed-value boundary. Typecheck passes with zero errors and zero warnings. No product file was edited; no GREEN, commit, push, PR or merge was attempted.

## 1. HOLD and mismatch

B001 predicts an explicit `typeof bondBand` assertion. Instead the partial `vi.mock('@haven/core', …)` proxy rejects `Reflect.get(core, 'bondBand')` before that assertion. Observed first line:

```text
Error: [vitest] No "bondBand" export is defined on the "@haven/core" mock. Did you forget to return it from "vi.mock"?
```

Location: `packages/simulation/src/__tests__/npc-bonds-week.test.ts:18:84`. This is a test-harness defect, not evidence of the predicted assertion. The file is preserved unchanged after its run. No rerun or correction was made. Claude must review this mismatch before GREEN; the remaining RED results are recorded without treating B001 as accepted.

## 2. Exact base, scope and binding inputs

Worktree: `C:/Users/Admin/.t3/worktrees/Build-Settlement/qa-g6-closeout-01`.

- HEAD/base: `e74dc8f7f7536ffe18bacd183664d4e6b359028c`.
- Tree: `eb22728923ca732157586b8293f89ea8c009100a`.
- Branch: `feat/p7d-d2-intents-bonds`.
- Runner: `C:/Users/Admin/.t3/local-drafts/_shared/haven-run.cjs`, SHA-256 `e6bbf3954d698480fd44ca10549f310d6f2f1ef71ccafd539f7176792b5df4f9`.
- Config: `delivery/runner/p7d-d2-run.json`, SHA-256 `41892eccac1a1362204fca85c2ee1aaab9e8fac3e1f8c77eee771d13c5d0df66` (24 allowlist paths).
- Binding plan: `binding-plan-6e8bfcc.md`, SHA-256 `e7f824ae57797a41826571ea43e2479791bba2d017eb01de37ab73a09a910712`; Correction 17 read fully.
- Spec: `binding-spec-4881a19.md`, SHA-256 `93b6d4264f8ea4e98588826926e2f0a47d0a6db7eb99f36327448f53a065ecdf`.
- Step 0: `STEP0-HOLD.md`, SHA-256 `fdb7d923b71a7d5295701f750e7178cfcf9461733b10f8fb615349e2fd7d5c14`.
- Inventory: `STEP0-byte-inventory.json`, SHA-256 `d675d2a436cc9fcccf4e79c69ff2544624053b5efeb870cc745c490c8e8583b6`.

Hashes were checked before setup. Final prescribed `red-status` lists exactly ten modified existing tests and the two untracked new tests. No runner HOLD was raised. All RED phases exited nonzero in the child and zero in the runner; passing control files and typecheck used `run:`.

## 3. Per-file totals

All paths below are repository-relative. Logs are under `delivery/runner/<label>.txt`.

| File | Phase | Passed | Failed | Child exit | Runner exit | Vitest duration |
| --- | --- | ---: | ---: | ---: | ---: | --- |
| simulation/src/__tests__/npc-intents.test.ts | red-intents | 0 | 22 | 1 | 0 | 3.47 s |
| simulation/src/__tests__/npc-bonds-week.test.ts | red-bonds | 2 | 32 | 1 | 0 | 2.71 s |
| core/src/interaction/__tests__/npc-interaction-data.test.ts | red-ex-data | 2 | 4 | 1 | 0 | 1.38 s |
| simulation/src/__tests__/npc-interaction-week.test.ts | red-ex-week | 25 | 8 | 1 | 0 | 4.80 s |
| simulation/src/__tests__/npc-interaction-simple.test.ts | red-ex-simple | 16 | 3 | 1 | 0 | 43.93 s |
| simulation/src/__tests__/npc-interaction-consent.test.ts | red-ex-consent | 45 | 1 | 1 | 0 | 7.82 s |
| simulation/src/__tests__/mansion-training.test.ts | red-ex-training | 18 | 1 | 1 | 0 | 2.56 s |
| simulation/src/__tests__/npc-life-week.test.ts | red-ex-life | 39 | 4 | 1 | 0 | 3.67 s |
| simulation/src/__tests__/end-week-checks.test.ts | red-ex-end-week | 14 | 1 | 1 | 0 | 2.15 s |
| simulation/src/__tests__/npc-bonds-imports.test.ts | red-ex-imports | 2 | 1 | 1 | 0 | 2.67 s |
| simulation/src/__tests__/character-life-command.test.ts | run-ex-clc | 36 | 0 | 0 | 0 | 4.48 s |
| simulation/src/__tests__/society-stock-integrity.test.ts | run-ex-stock | 20 | 0 | 0 | 0 | 2.04 s |
| **Total** | | **219** | **77** | | | |

The long existing 100-NPC × 60-week two-replay test passed. Its setup, commands, assertions and 600000 ms timeout were retained; E21 adds only the approved bond invariants.

## 4. New contract blocks — predicted versus observed

In these tables, a filename denotes its owning file under `packages/`. `N` = `simulation/src/__tests__/npc-intents.test.ts`; `B` = `simulation/src/__tests__/npc-bonds-week.test.ts`; `D` = `core/src/interaction/__tests__/npc-interaction-data.test.ts`. Locations are current checkout line:column. Complete diagnostic output is retained in the corresponding runner log.

Exact repeated first-line keys (including their assertion class):

- **MF**: `AssertionError: Missing core export intentFactors: expected 'undefined' to be 'function' // Object.is equality`.
- **MS**: `AssertionError: Missing core export intentScores: expected 'undefined' to be 'function' // Object.is equality`.
- **MI**: `AssertionError: Missing simulation export runIntentStep: expected 'undefined' to be 'function' // Object.is equality`.
- **MB**: `AssertionError: Missing simulation export runBondStep: expected 'undefined' to be 'function' // Object.is equality`.
- **MD**: `AssertionError: Missing simulation export dropNpcBonds: expected 'undefined' to be 'function' // Object.is equality`.

| File | ID | Exact test name | Predicted first failure on base | Observed first failure line / location | Match |
| --- | --- | --- | --- | --- | --- |
| N | N001 | reads all integer intent factors without mutating the imported session | MF | MF; 15:57, caller 50 | Yes |
| N | N002 | scores each eligible intent with the shipped weights and three ordered labels | MS | MS; 15:57, caller 59 | Yes |
| N | N003 | truncates each signed contribution before summing | MS | MS; 15:57, caller 65 | Yes |
| N | N004 | restores integer factor reads from a valid fractional import without rewriting it | MF | MF; 15:57, caller 68 | Yes |
| N | N005 | forces Rest for a not working NPC even when Seek Player scores higher | MI | MI; 15:57, caller 72 | Yes |
| N | N006 | keeps a consent locked NPC out of Seek Player and never selects Seek man | MI | MI; 15:57, caller 76 | Yes |
| N | N007 | decays drives once before scoring with floors and integer writes | Old drives [5,15,4,6], expected [0,5,0,1] | `AssertionError: expected [ 5, 15, 4, 6 ] to strictly equal [ +0, 5, +0, 1 ]`; 80:616 | Yes |
| N | N008 | expires a request before sadness easing and before the intent outcome | Sadness 0 instead of 5 | `AssertionError: expected +0 to be 5 // Object.is equality`; 83:237 | Yes |
| N | N009 | stamps request decline and adds ten sadness without spending a point | Sadness 0 instead of 10 | `AssertionError: expected +0 to be 10 // Object.is equality`; 86:345 | Yes |
| N | N010 | counts a refusal only this week and next week | MF | MF; 15:57, caller 90 | Yes |
| N | N011 | uses only an enabled fully staffed matching hobby venue | MF | MF; 15:57, caller 94 | Yes |
| N | N012 | stores the venue hobby or the parity hobby with exactly three labels | MI | MI; 15:57, caller 99 | Yes |
| N | N013 | applies fixed Rest relief and clamps the bottom | MI | MI; 15:57, caller 102 | Yes |
| N | N014 | applies Hobby relief and joy with one final integer write | MI | MI; 15:57, caller 105 | Yes |
| N | N015 | socialises for recognition without resetting neglect | MI | MI; 15:57, caller 108 | Yes |
| N | N016 | seeks only an existing lonely lover and halves Arousal | MI | MI; 15:57, caller 111 | Yes |
| N | N017 | ranks Seek Player requests by score then id with an exact unasked remainder | MI | MI; 15:57, caller 118 | Yes |
| N | N018 | keeps renewal and lifelong notices out of requests and unasked | MI | MI; 15:57, caller 122 | Yes |
| N | N019 | does not create a request from the old thresholds alone | Old threshold logic creates request instead of null | `AssertionError: expected 'request' to be null // Object.is equality`; 125:209 | Yes |
| N | N020 | resumes work after intent relief and merges one recovered event | Stress 84 instead of 76 | `AssertionError: expected 84 to be 76 // Object.is equality`; 129:25 | Yes |
| N | N021 | resolves an imported locked pending refusal before late lock clearing | Null intent instead of Rest record at week 3 | `AssertionError: expected null to strictly equal { id: 'rest', week: 3, …(2) }`; 135:33 | Yes |
| N | N022 | keeps ties reloads and unrelated random streams deterministic | MI | MI; 15:57, caller 139 | Yes |
| D | D001 | rejects removed request thresholds with exact diagnostic paths | Old validator accepts removed key; no CatalogError | `AssertionError: expected undefined to be an instance of CatalogError`; 56:17, caller 201:5 | Yes |

The unchanged explicit diagnostic probe remains exact. D001 additionally checks both removed keys, exact CatalogError name/message, and mutation probes for wrong diagnostic path and retained threshold. On base its first rejection assertion fails before those later probes; no claim is made that later assertions executed.

| File | ID | Exact test name | Predicted first failure on base | Observed first failure line / location | Match |
| --- | --- | --- | --- | --- | --- |
| B | B001 | returns exact bond bands at every threshold and combined state | `AssertionError: Missing core export bondBand: expected 'undefined' to be 'function'` | Vitest missing-mock-export Error quoted in §1; 18:84, before explicit assertion | **No — test harness** |
| B | B002 | creates one canonical first meeting bond at ten without same tick drift | MB | MB; 18:153 | Yes |
| B | B003 | meets across homes only through the same current Hobby and hobby | MB | MB; 18:153 | Yes |
| B | B004 | meets Socialise neighbours at their shared home | MB | MB; 18:153 | Yes |
| B | B005 | limits a full twenty person Hall to one new bond per NPC using its seeded shuffle | MB | MB; 18:153 | Yes |
| B | B006 | never adds a sixth bond and de duplicates overlapping meeting groups | MB | MB; 18:153 | Yes |
| B | B007 | drifts existing closeness by met shared hobby and absence | MB | MB; 18:153 | Yes |
| B | B008 | uses both jealousy fifty and affection sixty for rivalry | MB | MB; 18:153 | Yes |
| B | B009 | uses Mind gap thirty nine and forty for rivalry | MB | MB; 18:153 | Yes |
| B | B010 | adds simultaneous rivalry causes and otherwise decays once | MB | MB; 18:153 | Yes |
| B | B011 | removes only zero closeness zero rivalry edges after drift | MB | MB; 18:153 | Yes |
| B | B012 | starts lovers at post drift closeness eighty but not seventy nine | MB | MB; 18:153 | Yes |
| B | B013 | requires neglect three on both endpoints for lovers | MB | MB; 18:153 | Yes |
| B | B014 | uses the exact ten percent lovers salt and skips ineligible draws | MB | MB; 18:153 | Yes |
| B | B015 | preserves one lover per NPC when several close candidates qualify | MB | MB; 18:153 | Yes |
| B | B016 | ends lovers below sixty and preserves the edge at sixty | MB | MB; 18:153 | Yes |
| B | B017 | pulls Mind only at post drift closeness sixty | MB | MB; 18:153 | Yes |
| B | B018 | aggregates Mind pulls from the start values rather than updated neighbours | MB | MB; 18:153 | Yes |
| B | B019 | uses last weeks same home friendship and rivalry in work Stress | Full life comparison differs at Stress 14 versus 12 | `AssertionError: expected { mind: 50, lust: +0, …(10) } to strictly equal { mind: 50, lust: +0, …(10) }`; diff Stress 14/12; 92:455 | Yes |
| B | B020 | rounds work Stress only after Authority lazy and home terms | Stress 16 instead of 13 | `AssertionError: expected 16 to be 13 // Object.is equality`; 96:639 | Yes |
| B | B021 | applies a newly crossed friendship to the following weeks work only | First complete week Stress 44 instead of 40 | `AssertionError: expected 44 to be 40 // Object.is equality`; 99:168 | Yes |
| B | B022 | adds rival jealousy before cap halving and trait scaling | Jealousy 22 instead of 24 | `AssertionError: expected 22 to be 24 // Object.is equality`; 102:709 | Yes |
| B | B023 | uses old rivalry for jealousy before crossing the next band | Jealousy 59 instead of 61 | `AssertionError: expected 59 to be 61 // Object.is equality`; 105:358 | Yes |
| B | B024 | drops only incident bonds idempotently without modifying another NPC record | MD | MD; 18:153 | Yes |
| B | B025 | sells an imported slave with a lover and leaves a valid next save | Sale cannot publish a dangling bond, success false instead of true | `AssertionError: expected false to be true // Object.is equality`; 112:414 | Yes |
| B | B026 | releases bonded NPCs through both public release paths | Release cannot publish a dangling bond, success false instead of true | `AssertionError: expected false to be true // Object.is equality`; 115:503 | Yes |
| B | B027 | drops bonds on each term refusal before the surviving intent step | End Week cannot publish a dangling bond, success false | `AssertionError: expected false to be true // Object.is equality`; 119:586 | Yes |
| B | B028 | drops a servants lover edge when an unanswered renewal removes her | End Week cannot publish a dangling bond, success false | `AssertionError: expected false to be true // Object.is equality`; 123:255 | Yes |
| B | B029 | drops a sacrificing Wifes bonds before stored home effects | End Week cannot publish a dangling bond, success false | `AssertionError: expected false to be true // Object.is equality`; 128:278 | Yes |
| B | B030 | keeps refused departure commands byte identical including bonds | **Control: passes**, refusal must not remove any edge | Passed, no first failure; serialized input bytes and bonds unchanged | Yes — control |
| B | B031 | reports each newly crossed bond threshold exactly once and freezes all optional rows | MB | MB; 18:153 | Yes |
| B | B032 | omits empty new report fields and rejects malformed imported bonds atomically | **Control: passes**, D1 invariants and empty output already exist | Passed, no first failure; rejected import leaves original bytes unchanged | Yes — control |
| B | B033 | repeats complete weekly intent and bond reports after codec reload and roster reordering | MB | MB; 18:153 | Yes |
| B | B034 | recovers once when later Mansion relief reaches the resume boundary | Stress 88 instead of 80 | `AssertionError: expected 88 to be 80 // Object.is equality`; 154:447 | Yes |

B026 imports each RELEASE_NPC status through the real codec, then tests the servant-only ANSWER_NOTICE release path. All such assertions remain present, but base execution stops at the first failed RELEASE_NPC success assertion. B025–B029 likewise report only their first executed failure, not a claim that later branches passed.

## 5. Existing expectation inventory E01–E21

Each edit below follows Step 0 §10.2 and its JSON. Full exact unified diffs follow in §10. After-hashes are per owning file in §7. Names are changed only where the contract explicitly renames them. Existing assertion kinds, including legacy partial assertions, are retained as prescribed; new checks use exact equality or explicit invariant booleans. No timeout, retry, skip or only was added.

| ID | Owning file / current line | Before → after | Observed first boundary / control |
| --- | --- | --- | --- |
| E01 | npc-interaction-data.test.ts:24,196 | requests `{arousalMin:80,affectionMin:40,perWeek:3,refuseAffection:-3,expireAffection:-3}` → `{perWeek:3,refuseAffection:-3,expireAffection:-3}`; append D001 | Three existing catalog tests fail on extra shipped threshold keys at 69:18,82:28,146:18; D001 fails at 56:17. Matches. |
| E02 | npc-interaction-week.test.ts:34–35 (W001) | Rename to `Seek Player can ask below the old Arousal and affection edges`; `[[79,39,false],[79,40,false],[80,39,false],[80,40,true]]` → `[[79,39,true],[79,40,true],[80,39,true],[80,40,true]]` | 35:332, null versus request. Matches. |
| E03 | npc-interaction-week.test.ts:37–38 (W002) | Rename to `request cap uses descending Seek Player score then ordinal id`; `notes([],[ids[1],ids[4],ids[2]])` → `{...notes([],[ids[1],ids[4],ids[2]]),unasked:[ids[3],ids[0],ids[5]]}` | 38:236, missing unasked. Matches. |
| E04 | npc-interaction-week.test.ts:48 (W005) | Decline oracle adds `lastRefusedWeek=s.city.world.week`, sadness20 (was null/10) | 48:481, old decline retains null/10. Matches. |
| E05 | npc-interaction-week.test.ts:106 (W021) | `[99,11,75,true]` → `[99,11,67,true]` | 106:410,75 versus67. Matches. |
| E06 | npc-interaction-week.test.ts:109 (W022) | `[80,true,false,1]` → `[72,true,false,1]`; isolated `[85,false,[]]` → `[77,true,[npc(t).character.id]]` | 109:288,80 versus72. Matches; later isolated assertion not reached. |
| E07 | npc-interaction-week.test.ts:112 (W023) | `[30,false,null,5]` → `[26,false,null,5]` | 112:335,30 versus26. Matches. |
| E08 | npc-interaction-week.test.ts:115 (W024) | `[73,true,51,1,false]` → `[65,true,51,1,false]` | 115:535,73 versus65. Matches. |
| E09 | npc-interaction-week.test.ts:120–121 (W026) | Rename `expiry eligibility is checked before Bedroom affection gain` → `intent selection precedes Bedroom affection gain`; notice null → request; `notes([],[],[id])` → `notes([],[id],[id])`; second affection41 →38 | 121:422, null versus request. Matches; later assertions retained. |
| E10 | npc-interaction-simple.test.ts:252,268 | Rest tuples `[[0,30],[50,27],[100,23]]` → `[[0,26],[50,23],[100,19]]`; next week34 →26 | 264:124,30 versus26. Matches. |
| E11 | npc-interaction-simple.test.ts:475–476 | Decline oracle adds `lastRefusedWeek=state.city.world.week` and sadness20 (was null/10) | 479:22, null/10 versus week2/20. Matches. |
| E12 | npc-interaction-simple.test.ts:486 | `[[100,80],[85,65]]` → `[[100,72],[85,57]]` | 493:29,80 versus72. Matches. |
| E13 | npc-interaction-consent.test.ts:256 (C035) | `[84,false,'field-1']` → `[76,true,'field-1']` | 256:340,84/false versus76/true. Matches. C03342 and C03753/Uncertain unchanged. |
| E14 | mansion-training.test.ts:57,62 | Stress45 →41; next49 →41 | 57:38,45 versus41. Matches. |
| E15 | npc-life-week.test.ts:170,181 | Authority tuples `[[70,4],[100,2]]` → `[[70,0],[100,0]]`; disabled-post Stress100 →92 | Authority variants both fail at175:40 (4/2 versus0); disabled case181:33 (100 versus92). Matches. |
| E16 | npc-life-week.test.ts:192–195 | `[[90,false],[85,false],[80,true]]` → `[[82,false],[69,true],[56,true]]`; recovered condition working → stress===69; add exact npcLife-property presence check | 193:53,90 versus82. Matches; later iterations retained. |
| E17 | end-week-checks.test.ts:158 | `[45,45]` → `[41,41]`; structuredClone15 pin untouched | 158:78, old45/45 versus41/41. Matches. Clone-count control passes. |
| E18 | npc-bonds-imports.test.ts:66 (I002) | Before END_WEEK expected edges gain `2+Number(endpoints share a hobby)` in closeness; all other fields retained | 68:41, closeness10 versus12. Matches. |
| E19 | character-life-command.test.ts:11,52,62 | Import/run existing runInteractionWeek on detached legacy oracle; remove manual neglect increment; conditionally append interactions report | **Control**,36/36 pass: the new layer is isolated in the oracle, preserving complete dispatcher/result equality. |
| E20 | society-stock-integrity.test.ts:7,135–139 | Replace manual new-layer neglect override with detached expected session, explicit week/phase/arousal/contract and runInteractionWeek; full NPC equality retained | **Control**,20/20 pass: stock arithmetic and whole-NPC result unchanged under the isolated new-layer oracle. BOM retained. |
| E21 | npc-interaction-simple.test.ts:444–446 | Add `isNpcBondList(...)===true`, total≤250 and per-endpoint newly-met edges≤1 | **Control**, existing 100×60 two-replay block passes. No new bond is required before D2. Setup/commands/replay bytes and600000ms retained. |

All remaining existing source blocks are controls listed in §9, with collected totals in §3. Their reason is preservation of the existing P7-A/P7-B/P7-C/D1 command, codec, stock, report or invariant contract. A source `it.each` template can represent several collected controls; templates are not added to the collected test count.

## 6. Runner phases and exits

Invocation prefix for every command phase:

```text
node C:/Users/Admin/.t3/local-drafts/_shared/haven-run.cjs C:/Users/Admin/.t3/local-drafts/p7d-prD2/delivery/runner/p7d-d2-run.json
```

Every log records HEAD, tree, branch, command, full output, UTC start/end and child exit. The table's runner exits are the actual outer process exits. Read-only literal file reads and file-edit tool operations are not child command phases. Labels were used once each.

| Kind:label | Command / purpose | Child exit | Runner exit | Result |
| --- | --- | ---: | ---: | --- |
| run:fetch | git fetch origin | 0 | 0 | Complete |
| run:status | git status --porcelain | 0 | 0 | Empty at detached base |
| run:switch | git switch -c feat/p7d-d2-intents-bonds e74dc8f7f7536ffe18bacd183664d4e6b359028c | 0 | 0 | Branch created |
| run:ci | npm ci | 0 | 0 | Complete |
| run:edit-end-week | Exact E17 byte-preserving replacement | 0 | 0 | Applied |
| run:edit-week-a | Exact E02–E04 replacements | 0 | 0 | Applied |
| run:edit-week-b | Exact E05–E08 replacements | 0 | 0 | Applied |
| run:edit-week-c | Exact E09 replacement | 0 | 0 | Applied |
| run:edit-training | Exact E14 replacements | 0 | 0 | Applied |
| run:edit-consent | Exact E13 replacement | 0 | 0 | Applied |
| run:edit-simple | Exact E10–E12/E21 replacements | 0 | 0 | Applied |
| run:edit-life | Exact E15–E16 replacements | 0 | 0 | Applied |
| run:edit-bond-imports | Exact E18 replacement | 0 | 0 | Applied |
| run:edit-clc-a | E19 import and new-layer oracle | 0 | 0 | Applied |
| run:edit-clc-b | E19 conditional report field | 0 | 0 | Applied |
| run:edit-stock | Exact E20 replacement, BOM preserved | 0 | 0 | Applied |
| run:pre-red-diff | git diff --stat | 0 | 0 | Ten tracked test files,58 insertions/31 deletions |
| run:pre-red-scope | git status --porcelain --untracked-files=all | 0 | 0 | Approved12 paths only |
| red:red-intents | npx vitest run packages/simulation/src/__tests__/npc-intents.test.ts | 1 | 0 |0 pass/22 predicted assertion failures |
| red:red-bonds | npx vitest run packages/simulation/src/__tests__/npc-bonds-week.test.ts | 1 | 0 |2 controls/32 fail; B001 mismatch |
| red:red-ex-data | npx vitest run packages/core/src/interaction/__tests__/npc-interaction-data.test.ts | 1 | 0 |2 controls/4 predicted failures |
| red:red-ex-week | npx vitest run packages/simulation/src/__tests__/npc-interaction-week.test.ts | 1 | 0 |25 controls/8 predicted failures |
| red:red-ex-simple | npx vitest run packages/simulation/src/__tests__/npc-interaction-simple.test.ts | 1 | 0 |16 controls/3 predicted failures |
| red:red-ex-consent | npx vitest run packages/simulation/src/__tests__/npc-interaction-consent.test.ts | 1 | 0 |45 controls/1 predicted failure |
| red:red-ex-training | npx vitest run packages/simulation/src/__tests__/mansion-training.test.ts | 1 | 0 |18 controls/1 predicted failure |
| red:red-ex-life | npx vitest run packages/simulation/src/__tests__/npc-life-week.test.ts | 1 | 0 |39 controls/4 predicted failures |
| red:red-ex-end-week | npx vitest run packages/simulation/src/__tests__/end-week-checks.test.ts | 1 | 0 |14 controls/1 predicted failure |
| red:red-ex-imports | npx vitest run packages/simulation/src/__tests__/npc-bonds-imports.test.ts | 1 | 0 |2 controls/1 predicted failure |
| run:run-ex-clc | npx vitest run packages/simulation/src/__tests__/character-life-command.test.ts | 0 | 0 |36 controls pass |
| run:run-ex-stock | npx vitest run packages/simulation/src/__tests__/society-stock-integrity.test.ts | 0 | 0 |20 controls pass |
| run:red-typecheck | npm run typecheck | 0 | 0 |Zero errors; svelte-check zero errors/warnings |
| run:red-status | git status --porcelain | 0 | 0 |Exactly ten modified tests and two new tests |
| run:red-byte-inventory | Read-only raw SHA-256/CR/BOM/final-newline audit | 0 | 0 |All12 files recorded |
| run:red-diff-evidence | git diff --no-color --unified=3 | 0 | 0 |Full exact existing-test diff saved |
| run:red-report-diff | Append the exact logged diff to this evidence packet | 0 | 0 |33706 diff characters appended; no repository file changed |
| run:red-evidence-check | Read-only packet/UTF-8/source-hash audit | 0 | 0 |57 contract rows; all12 source hashes unchanged; CR0/no BOM; quote and final newlines verified |

The `red:` runner accepts a nonzero child exit; it does not prove that every failure matches the contract. §1 and §4 preserve the B001 mismatch despite runner exit0. No labels were reused and no failing runner phase was retried. No own-tool retry was needed in this RED turn.

## 7. SHA-256 and byte preservation

These are raw checkout bytes, not Git-normalized blob hashes. Paths begin with `packages/`. A preserved CRLF file has one CR per existing/new line; adding an approved line changes the CR count without changing the newline convention. The stock file's existing UTF-8 BOM remains `EF BB BF`. Every other file remains BOM-free. Each file ends in exactly its normal final newline, with no EOF blank line.

| File | Bytes | SHA-256 after writing | CR before → after | BOM |
| --- | ---: | --- | --- | --- |
| core/src/interaction/__tests__/npc-interaction-data.test.ts |14069|7722b102711c02c4951ffe2fa05a2a8fa2c79ba150edfe8f3053077f3b2d24e7|0 →0|None |
| simulation/src/__tests__/character-life-command.test.ts |25983|46d5eb5545123e5d205855f71a2ecade942e513c1f64e2f1778e23e53c90bec8|400 →401|None |
| simulation/src/__tests__/end-week-checks.test.ts |9730|46cddc7e7fab383747b8b2e6a8fd8ddd320c85a42b7d7e4b7b56f9d288997638|183 →183|None |
| simulation/src/__tests__/mansion-training.test.ts |10254|4792024666aedcef35481ed1bb200f6339541bfb552aa2570985aac84489d6d2|142 →142|None |
| simulation/src/__tests__/npc-bonds-imports.test.ts |6611|03943850020fcb626a546c9d351c184b32e26ba83aebf015ae1a511dd0b4b72b|0 →0|None |
| simulation/src/__tests__/npc-interaction-consent.test.ts |45101|f64a5c257a200a282cfa6c771f4fd048397ac9d1e445200d6d4dae84e78e306e|0 →0|None |
| simulation/src/__tests__/npc-interaction-simple.test.ts |36720|c76d78d86a4752406a8827fcade472dcc9d70c6ee23353e643331b6e529bd7af|0 →0|None |
| simulation/src/__tests__/npc-interaction-week.test.ts |30662|a3e23e53ca5a5ec76433ff52ddfc280933925e54d52643bb5d7a2297d5a6025d|0 →0|None |
| simulation/src/__tests__/npc-life-week.test.ts |17488|24902f9532f8a7b3c2161155b087697ff7ab1fc65b1cf6984d4f389ac2a5d968|251 →252|None |
| simulation/src/__tests__/society-stock-integrity.test.ts |13993|f6eac136736902089a9121c66694d214af164d8f366e1a8445c03ed3b93acc3a|0 →0|EF BB BF preserved |
| simulation/src/__tests__/npc-intents.test.ts (new) |21381|b2c6aeb852c596bab2b4fcc1a7360046a951b9087380458170d5787c132a3ec5|new →0|None |
| simulation/src/__tests__/npc-bonds-week.test.ts (new) |33118|4f463ef318aa709c6e4d3c53e0eff55b1f2c47ddf259c93b63dbb5a72b911f99|new →0|None |

The byte audit is in `runner/red-byte-inventory.txt`. Existing files that required raw-byte replacements were written by one inline, runner-logged PowerShell operation per small edit group, without a saved script or child `-Command` quoting. The operation checked exact occurrence counts before writing and logged byte/hash metadata. File-edit tools created the new LF tests and appended D001. No runner, config, wrapper or other script was created, copied or edited.

## 8. Existing failure names and first observations

All rows below match the approved E01–E21 boundary; `AssertionError` is the observed error class. Full first-line text and diffs are in the per-file log.

| File | Exact test name | Observed first failure / line |
| --- | --- | --- |
| npc-interaction-data | pins every shipped NPC_INTERACTION value and freezes nested data | Object strict equality, extra arousalMin80/affectionMin40;69:18 |
| npc-interaction-data | reports exact diagnostics for malformed interaction catalog fields | Object strict equality, same extra keys;82:28 |
| npc-interaction-data | mutation probe catches a wrong diagnostic path and a changed shipped numeric value | Object strict equality, same extra keys;146:18 |
| npc-interaction-week | Seek Player can ask below the old Arousal and affection edges | Null instead of request;35:332 |
| npc-interaction-week | request cap uses descending Seek Player score then ordinal id | Missing unasked array in complete report;38:236 |
| npc-interaction-week | decline and expiry scale impatient toward zero | Null lastRefusedWeek and sadness10 versus week2/20;48:481 |
| npc-interaction-week | rest recovery does not replay household updates | Stress75 versus67;106:410 |
| npc-interaction-week | ordered rest recovers once and merges report ids | Stress80 versus72;109:288 |
| npc-interaction-week | Order rest then unassign retains relief and clears the flag | Stress30 versus26;112:335 |
| npc-interaction-week | rest recovery feeds the later Bedroom Stress effect | Stress73 versus65;115:535 |
| npc-interaction-week | intent selection precedes Bedroom affection gain | Null versus request;121:422 |
| npc-interaction-simple | Order rest suppresses post once and applies rest5 plus scaled extra15 at End Week | Stress30 versus26;264:124 |
| npc-interaction-simple | ANSWER_NOTICE on an imported request follows C2 choice rules atomically | Complete state differs in sadness and lastRefusedWeek;479:22 |
| npc-interaction-simple | AstraP1: Order rest recovers an exhausted posted NPC exactly once | Stress80 versus72;493:29 |
| npc-interaction-consent | Date preserves the existing posted recovery rule | [84,false,field-1] versus [76,true,field-1];256:340 |
| mansion-training | suppresses a Hall post context for one closing week then resumes the saved post | Stress45 versus41;57:38 |
| npc-life-week | uses post-tile Authority after starting at 70 | Stress4 versus0;175:40 |
| npc-life-week | uses post-tile Authority after starting at 100 | Stress2 versus0;175:40 |
| npc-life-week | updates a disabled assigned post and preserves NPC health | Stress100 versus92;181:33 |
| npc-life-week | reloads a v12 NPC at false/95, rests only after clearing the post, and resumes at80 | Stress90 versus82;193:53 |
| end-week-checks | two NPCs sharing one life record each get one weekly update | [45,45] versus [41,41];158:78 |
| npc-bonds-imports | preserves bonds through existing city and NPC commands | Closeness10 versus12;68:41 |

D001 is separately recorded in §4 and accounts for the fourth failure in the core file. Existing source control names follow; all were collected and passed on base, rather than inferred as passing from an unexecuted later assertion.

## 9. Passing existing blocks — controls and reasons

Each listed source block/template passed in its owning-file run. Parameterized templates account for the larger collected test totals in §3. Controls retain the existing assertions; only the explicitly catalogued E19/E20 expected new-layer delegation and E21 extra bond invariant checks were changed. B030/B032, the two new controls, are described in §4.

### packages/core/src/interaction/__tests__/npc-interaction-data.test.ts

Reason for all controls in this file: Existing creation/key order and action-log validation remain valid with D1 state.

- **CONTROL — passed:** new game appends the Player road and generated NPC intent arc and secret
- **CONTROL — passed:** validates contiguous five-entry logs and matching pending refusal

### packages/simulation/src/__tests__/npc-interaction-week.test.ts

Reason for all controls in this file: Existing refusal, household ordering, jealousy, attention, training, omission and replay contracts remain valid at base outside the eight revised boundaries.

- **CONTROL — passed:** another notice prevents a new request
- **CONTROL — passed:** request acceptance is no-roll Intimacy with one point
- **CONTROL — passed:** term end replaces request without an expiry penalty
- **CONTROL — passed:** lifelong offer takes priority over an open request
- **CONTROL — passed:** jealousy uses eligibility halving cap and decay exactly
- **CONTROL — passed:** jealous scaling follows the approved base-cap order
- **CONTROL — passed:** attention outcomes and departed history have explicit meaning
- **CONTROL — passed:** neglect resets only for completed attention
- **CONTROL — passed:** End Week accepts pending before attention and report reset
- **CONTROL — passed:** an orphan or departing pending target never blocks End Week
- **CONTROL — passed:** lazy work uses shipped scaled values before rounding
- **CONTROL — passed:** renewing a servant resets exactly the forced term counter
- **CONTROL — passed:** forced renewal threshold is one versus two at term end
- **CONTROL — passed:** lazy exhaustion reaches the household stress-hit term gate
- **CONTROL — passed:** term end removes training before Mansion reads a request holder
- **CONTROL — passed:** forced departure reaches closing Mansion roster and equipment
- **CONTROL — passed:** departure filtering precedes request and neglect processing
- **CONTROL — passed:** request expiry precedes Mansion light-role eighty check
- **CONTROL — passed:** neglect overflow refuses the whole week atomically
- **CONTROL — passed:** an unanswered lifelong offer can yield a request after cooldown stamp
- **CONTROL — passed:** an expired eligible request can reissue in the same week
- **CONTROL — passed:** request notices preserve active Mansion roles and trainees
- **CONTROL — passed:** lock clearing precedes next Planning and logs reserve training
- **CONTROL — passed:** interaction reports omit only all-empty and freeze exact arrays
- **CONTROL — passed:** complete C2 command replays preserve bytes and reports

### packages/simulation/src/__tests__/npc-interaction-simple.test.ts

Reason for all controls in this file: Simple action effects, spending, atomic refusals, logs and deterministic replay remain valid; E21 adds invariant controls without requiring a new bond.

- **CONTROL — passed:** Talk spends one point and changes exactly familiarity3 trust2
- **CONTROL — passed:** Gift consumes exactly the selected single storage item at each shipped rarity
- **CONTROL — passed:** Praise meets recognition and applies respect3 mind-2
- **CONTROL — passed:** Discipline changes fear5 resentment4 obedience3 mind2
- **CONTROL — passed:** clamps every affected stat at both legal endpoints
- **CONTROL — passed:** scales greedy Talk and Gift at strength0 50 100
- **CONTROL — passed:** scales tenderness and proud with one final truncation
- **CONTROL — passed:** a sixth action fails without changing any serialized byte
- **CONTROL — passed:** Player Training Yard join spends one point and leaving refunds none
- **CONTROL — passed:** a valid imported full log cannot refill through clear rejoin or reload
- **CONTROL — passed:** reports exact NPC actions and omits interactions on an empty or training-only week
- **CONTROL — passed:** records one safe history increment and one recent line per completed action
- **CONTROL — passed:** refuses stale revision and invalid payload atomically
- **CONTROL — passed:** preserves deterministic complete End Week for 100 NPCs across60 weeks
- **CONTROL — passed:** AstraP2: Talk truncates imported fractional familiarity to an integer
- **CONTROL — passed:** control: an empty week already omits the interactions property entirely

### packages/simulation/src/__tests__/npc-interaction-consent.test.ts

Reason for all controls in this file: Consent/force math, command guards, history, random streams and atomicity retain their base contract; only C035 changes a weekly result.

- **CONTROL — passed:** consent clamps and all four band edges are exact
- **CONTROL — passed:** status and action terms use the shipped values
- **CONTROL — passed:** factors sort absolute terms stably and omit zero terms
- **CONTROL — passed:** keyed rolls and experience do not advance existing streams
- **CONTROL — passed:** force clamps bands and ignores Mind
- **CONTROL — passed:** formula fractions are retained until final chance rounding
- **CONTROL — passed:** privacy and novelty scale and use only last week
- **CONTROL — passed:** Intimacy requires a valid selected part atomically
- **CONTROL — passed:** Date requires an enabled fully staffed Tavern
- **CONTROL — passed:** consent commands preserve revision phase and lock refusals
- **CONTROL — passed:** Date applies exact Music and roleplay effects
- **CONTROL — passed:** completed consent actions clamp every written stat
- **CONTROL — passed:** refusal spends one point and writes only pending state
- **CONTROL — passed:** every selected part gains seeded experience and correct Mind
- **CONTROL — passed:** Accept preserves the spent point and gains exact integer trust
- **CONTROL — passed:** completed history uses one line and safe exact counters
- **CONTROL — passed:** open refusal blocks all point spending NPC actions
- **CONTROL — passed:** open refusal blocks Player joining but permits free clearing
- **CONTROL — passed:** pending NPC cannot change training
- **CONTROL — passed:** notice guards distinguish target mutation from point spending
- **CONTROL — passed:** pending slave cannot be sold or released
- **CONTROL — passed:** acquisition of other NPCs does not consume the pending point
- **CONTROL — passed:** an orphan refusal blocks buying the matching Guild offer atomically
- **CONTROL — passed:** an orphan refusal blocks a matching winning auction bid atomically
- **CONTROL — passed:** pending target cannot assign unassign or move home
- **CONTROL — passed:** invalid refusal answers and lifelong force are exact
- **CONTROL — passed:** locked orphan and odd-part pending imports remain safe
- **CONTROL — passed:** reload between refusal and answer preserves exact force result
- **CONTROL — passed:** replacing the pending NPC post is refused atomically
- **CONTROL — passed:** role normalization cannot mutate a pending NPC indirectly
- **CONTROL — passed:** pending Mansion room movement is refused
- **CONTROL — passed:** pending NPC equipment cannot be changed
- **CONTROL — passed:** unrelated city furniture item and purse commands stay available
- **CONTROL — passed:** answering a paid Date does not recheck a changed Tavern
- **CONTROL — passed:** Date affection feeds the next P7-A halving decision
- **CONTROL — passed:** force costs precede the lifelong notice check
- **CONTROL — passed:** Intimacy Player Arousal is Mansion opening input
- **CONTROL — passed:** next consent reads the jealousy written this week
- **CONTROL — passed:** forced Date applies action then exact servant costs
- **CONTROL — passed:** forced Intimacy applies every cost and scaled resentment
- **CONTROL — passed:** failed force locks without completing any action
- **CONTROL — passed:** a locked NPC still accepts the five simple actions
- **CONTROL — passed:** imported fractional force stats become clamped integers
- **CONTROL — passed:** observation advertises refusal only while pending in Planning
- **CONTROL — passed:** reuses checked action and notice fields through the public command boundary

### packages/simulation/src/__tests__/mansion-training.test.ts

Reason for all controls in this file: Capacity, gains, import validity, unpaid upkeep, clearing and departure training contracts remain unchanged.

- **CONTROL — passed:** limits Yard level%i to2/4/6 including Player and permits skill replacement at capacity
- **CONTROL — passed:** grows %s permanently for Mansion/Player across weeks and reports actual capped gain
- **CONTROL — passed:** keeps Mansion/Player training but grants no gain while Mansion upkeep is unpaid
- **CONTROL — passed:** retains legacy Academy payload and refuses mixed/extra/unknown Mansion payload atomically
- **CONTROL — passed:** refuses an over-limit codec import (Player included=%s) and preserves original
- **CONTROL — passed:** refuses training without a Yard through the real portable reader
- **CONTROL — passed:** masks imported positive-weeks pending renewal for eligibility/count and clears it before Renew
- **CONTROL — passed:** clears training on home moves and contract end while preserving the renewal room
- **CONTROL — passed:** departure control excludes %s trainee from roster, capacity and subsequent report

### packages/simulation/src/__tests__/npc-life-week.test.ts

Reason for all controls in this file: Direct P7-A stress, arousal, birthday, history, post context, atomicity and deterministic weekly-step contracts are unchanged; only complete Character Life results revised by E15/E16 fail.

- **CONTROL — passed:** stress %i posted %s becomes %i
- **CONTROL — passed:** Authority %i and affection %i add %i
- **CONTROL — passed:** exhausts at 100 once and keeps the post assigned
- **CONTROL — passed:** exhausted stress %i posted %s ends at %i working %s
- **CONTROL — passed:** does not turn a still-posted exhausted NPC into a resting NPC
- **CONTROL — passed:** lust %i at arousal %i becomes %i
- **CONTROL — passed:** birthday boundary week %i is %s
- **CONTROL — passed:** age %i becomes %i with title %s
- **CONTROL — passed:** retains the newest 20 events while counters keep counting
- **CONTROL — passed:** keeps NPC order and exhaustion before birthday history on the same tick
- **CONTROL — passed:** does not mutate frozen inputs or unrelated character/life fields and draws no random value
- **CONTROL — passed:** refuses history counter overflow without modifying the input
- **CONTROL — passed:** excludes exhausted post skills and worn traits, preserving Player context and the assigned post
- **CONTROL — passed:** records real assignment, unassignment and replacement clears, but no no-op or rejected history
- **CONTROL — passed:** trims actual post history after 21 commands and retains the event counters
- **CONTROL — passed:** birthdays use the new clock, are frozen, and do not repeat after save/load
- **CONTROL — passed:** omits npcLife on an ordinary week even while Arousal moves
- **CONTROL — passed:** keeps every no-NPC result byte-identical to the delegated path plus Mansion and purse
- **CONTROL — passed:** history overflow preserves the complete original command input
- **CONTROL — passed:** advances 100 adult NPCs deterministically across 60 weekly steps

### packages/simulation/src/__tests__/end-week-checks.test.ts

Reason for all controls in this file: Validation ordering, all-or-nothing commands, unchanged input and the original structuredClone count15 are controls.

- **CONTROL — passed:** END_WEEK runs one full input check, the Tile Trial result check and one full output check
- **CONTROL — passed:** BUILD keeps the Tile Trial result check
- **CONTROL — passed:** SET_WORKERS over capacity still fails with INVALID_PLAN and changes nothing
- **CONTROL — passed:** exported city commands still reject a broken session
- **CONTROL — passed:** a session without goodsStock fails as on main
- **CONTROL — passed:** a fallen city returns CITY_FALLEN first
- **CONTROL — passed:** End Week makes no extra copy
- **CONTROL — passed:** the input session is unchanged after END_WEEK (week mismatch: %s)
- **CONTROL — passed:** runNpcLifeWeek still leaves its input unchanged
- **CONTROL — passed:** an NPC command on a reordered Planning map fails with INVALID_STATE as on main
- **CONTROL — passed:** an END_WEEK whose result breaks the city fails with INVALID_PLAN as on main
- **CONTROL — passed:** %s reads an NPC command revision as often as main

### packages/simulation/src/__tests__/npc-bonds-imports.test.ts

Reason for all controls in this file: D1 codec acceptance and preserved interaction report bytes remain controls; only I002 now expects a D2 bond drift.

- **CONTROL — passed:** imports a complete v17 bond session through the real codec
- **CONTROL — passed:** preserves interaction report bytes while only adding state fields

### packages/simulation/src/__tests__/character-life-command.test.ts

Reason for all controls in this file: All36 collected cases pass. E19 delegates only the new weekly layer in a detached legacy oracle while retaining complete result equality and original command/error precedence.

- **CONTROL — passed:** full-session parity through two week cycles
- **CONTROL — passed:** $type preserves fields/revision/phase ordering
- **CONTROL — passed:** pins gameplay rejection codes on valid affordable or isolated fixtures
- **CONTROL — passed:** rejects malformed raw descriptors without invoking getters or changing inputs
- **CONTROL — passed:** %s wins over session, revision and Report
- **CONTROL — passed:** rejects invalid %s before supported command fields/revision
- **CONTROL — passed:** accepts null-prototype command data with identical complete results
- **CONTROL — passed:** rejects failed raw inspection without touching the session
- **CONTROL — passed:** hostile live tile indices preserve both phases: %s
- **CONTROL — passed:** $type detaches nested mutable session data
- **CONTROL — passed:** preserves the frozen delegated report contract
- **CONTROL — passed:** revalidates invalid successful output from %s
- **CONTROL — passed:** preserves the original when cloning Player fails after successful delegation
- **CONTROL — passed:** live Report never becomes a save

### packages/simulation/src/__tests__/society-stock-integrity.test.ts

Reason for all controls in this file: All20 collected cases pass. E20 isolates the new weekly layer while preserving stock, resources, ordering and whole-NPC equality; original BOM retained.

- **CONTROL — passed:** preserves five default weeks, population, normal upkeep and no hidden grants
- **CONTROL — passed:** consumes reserves without production for five weeks and reports the sixth-week Food shortage
- **CONTROL — passed:** produces and carries stock without a %s Market; no production revenue
- **CONTROL — passed:** distributes stock %i at population %i with %s limit
- **CONTROL — passed:** keeps production independent of demand and capacity, bounded by Wood and whole workers
- **CONTROL — passed:** retains the no-production/no-revenue convention for zero demand
- **CONTROL — passed:** rejects stock overflow atomically
- **CONTROL — passed:** does not grant stored stock sustainable target or useful-work bonuses
- **CONTROL — passed:** projects detached stock flow without assigning manager buffs
- **CONTROL — passed:** upgrades and replaces at full cost without refunds while preserving placement rules
- **CONTROL — passed:** pausing releases workers and disallows assignment until resumed
- **CONTROL — passed:** reports unfunded buildings without negative stocks and recovers by pausing
- **CONTROL — passed:** Market upgrades do not change demand or double multiply revenue
- **CONTROL — passed:** extracts before Goods processing and charges each input once regardless of tile order

## 10. Exact diff of every edited existing test

Source: `runner/red-diff-evidence.txt`, command `git diff --no-color --unified=3`, child0/runner0. This includes all ten tracked test files; the two new tests are provided as complete untracked files with hashes in §7. Git's autocrlf warnings are recorded in the log and did not modify file bytes.

```diff
diff --git a/packages/core/src/interaction/__tests__/npc-interaction-data.test.ts b/packages/core/src/interaction/__tests__/npc-interaction-data.test.ts
index 8c5e2db1..ff9a02c2 100644
--- a/packages/core/src/interaction/__tests__/npc-interaction-data.test.ts
+++ b/packages/core/src/interaction/__tests__/npc-interaction-data.test.ts
@@ -21,7 +21,7 @@ const EXPECTED = {
   },
   consent: { base: 0, clamp: [5, 95], status: { slave: 0, servant: 5, lifelong: 10 }, action: { date: 0, intimacy: -15 }, bands: { likely: 70, uncertain: 40 }, acceptRefusalTrust: 2 },
   force: { base: 10, clamp: [5, 90], success: { fear: 5, resentment: 8, trust: -5, mind: 5, servantAffection: -5 }, failure: { resentment: 12, trust: -8, obedience: -5 }, renewalRefusedAt: 2 },
-  requests: { arousalMin: 80, affectionMin: 40, perWeek: 3, refuseAffection: -3, expireAffection: -3 },
+  requests: { perWeek: 3, refuseAffection: -3, expireAffection: -3 },
   jealousy: { affectionMin: 60, perAction: 2, weeklyCap: 10, decay: 5 },
   traits: {
     privacy: { mansionIntimacy: 10, hallIntimacy: -10, tavernDate: -10 }, tenderness: { kindMultiplier: 1.5, resentmentMultiplier: 2 },
@@ -191,3 +191,22 @@ it('validates contiguous five-entry logs and matching pending refusal', () => {
     for (const value of [-1, 0.5, NaN]) expect(interaction({ ...EMPTY_INTERACTION, lastActionWeek: { [action]: value } })).toBe(false);
   }
 });
+
+it('rejects removed request thresholds with exact diagnostic paths', () => { // D001
+  const validate = required<Validate>('validateNpcInteraction');
+  for (const [key, value] of [['arousalMin', 80], ['affectionMin', 40]] as const) {
+    const input = structuredClone(shipped());
+    Reflect.set(input.requests, key, value);
+    const message = `npc-interaction.json#requests: unexpected key ${key}`;
+    exactError(() => validate(input), message);
+    let caught: unknown;
+    try { validate(input); } catch (error) { caught = error; }
+    expect(caught).toBeInstanceOf(CatalogError);
+    const diagnostic = { name: (caught as Error).name, message: (caught as Error).message };
+    expect(diagnostic).toStrictEqual({ name: 'CatalogError', message });
+    expect(() => expect({ ...diagnostic, message: 'npc-interaction.json#actions: unexpected key ' + key })
+      .toStrictEqual({ name: 'CatalogError', message })).toThrowError();
+    const removedAccepted = { ...EXPECTED.requests, [key]: value };
+    expect(() => expect(removedAccepted).toStrictEqual(EXPECTED.requests)).toThrowError();
+  }
+});
diff --git a/packages/simulation/src/__tests__/character-life-command.test.ts b/packages/simulation/src/__tests__/character-life-command.test.ts
index d6e958ad..8e644183 100644
--- a/packages/simulation/src/__tests__/character-life-command.test.ts
+++ b/packages/simulation/src/__tests__/character-life-command.test.ts
@@ -8,6 +8,7 @@ import { afterEach,describe,expect,it,vi } from 'vitest';
 import { executeCharacterLifeCommand,type CharacterLifeActionType,type CharacterLifeCommandResult } from '../character-life-command.js';
 import * as delegates from '../world-npc.js';
 import * as applies from '../world-npc-apply.js';
+import { runInteractionWeek } from '../npc-interaction-week.js';
 
 function life(seed = 0): CharacterLifeSessionState {
   const r = createCharacterLifeSession(seed, { ...structuredClone(DEFAULT_PLAYER_DRAFT), currentName: 'Ana' });
@@ -48,9 +49,9 @@ function legacy(s: CharacterLifeSessionState, raw: Record<string, unknown>): Cha
       expect(npc.household.notice).toBeNull();
       expect(npc.household.contract!.weeksLeft).toBeGreaterThan(1);
       npc.household.contract!.weeksLeft--;
-      npc.interaction.weeksNeglected++;
     }
   }
+  const interactionReport = raw.type === 'END_WEEK' ? runInteractionWeek(next, { week: next.city.world.week, seed: next.city.world.worldMetadata.worldSeed }).report : undefined;
   if (r.report) {
     // These cases start with Guild recruits and no enabled market next week.
     const recruited = s.city.society!.acquisition.week === r.report.week;
@@ -58,7 +59,7 @@ function legacy(s: CharacterLifeSessionState, raw: Record<string, unknown>): Cha
     const household = { ...emptyHouseholdReport(), bought: recruited ? s.npcs.map(npc => npc.character.name) : [], wagesPaidMilli };
     const stress = { before: s.player.character.emotions.stress, after: s.player.character.emotions.stress - 1 };
     next.player.character.emotions.stress = stress.after;
-    return { ...r, next, report: { ...r.report, before: { ...r.report.before, gold: beforeGold }, household, mansion: { comfortSupply: 0, comfortNeed: 0, upkeepMilli: 2000, upkeepPaid: true, authority: 0, stress: stress, arousal: { before: 0, after: 0 }, lust: 0, lustRequirement: 1, lustPoints: 0, graceActive: true, training: [] }, purse: { levyPercent: 0, levyDueMilli: 0, levyPaidMilli: 0, donationsMilli: 0, donationGoldMilli: 0, moneyAfterMilli: 0 } } };
+    return { ...r, next, report: { ...r.report, before: { ...r.report.before, gold: beforeGold }, household, mansion: { comfortSupply: 0, comfortNeed: 0, upkeepMilli: 2000, upkeepPaid: true, authority: 0, stress: stress, arousal: { before: 0, after: 0 }, lust: 0, lustRequirement: 1, lustPoints: 0, graceActive: true, training: [] }, purse: { levyPercent: 0, levyDueMilli: 0, levyPaidMilli: 0, donationsMilli: 0, donationGoldMilli: 0, moneyAfterMilli: 0 }, ...(interactionReport ? { interactions: interactionReport } : {}) } };
   }
   return { ...r, next };
 }
diff --git a/packages/simulation/src/__tests__/end-week-checks.test.ts b/packages/simulation/src/__tests__/end-week-checks.test.ts
index 920799fa..caafa6e7 100644
--- a/packages/simulation/src/__tests__/end-week-checks.test.ts
+++ b/packages/simulation/src/__tests__/end-week-checks.test.ts
@@ -155,7 +155,7 @@ it('two NPCs sharing one life record each get one weekly update', () => {
   state.npcs[1].life = state.npcs[0].life;
   const result = executeCharacterLifeCommand(state, { type: 'END_WEEK', expectedRevision: state.city.revision, expectedWeek: state.city.world.week });
   if (!result.success) throw Error(JSON.stringify(result.error));
-  expect([result.next.npcs[0].life.stress, result.next.npcs[1].life.stress]).toEqual([45, 45]);
+  expect([result.next.npcs[0].life.stress, result.next.npcs[1].life.stress]).toEqual([41, 41]);
   expect(state.npcs[0].life.stress).toBe(50);
 });
 
diff --git a/packages/simulation/src/__tests__/mansion-training.test.ts b/packages/simulation/src/__tests__/mansion-training.test.ts
index 55902c02..74e5ab72 100644
--- a/packages/simulation/src/__tests__/mansion-training.test.ts
+++ b/packages/simulation/src/__tests__/mansion-training.test.ts
@@ -54,12 +54,12 @@ it('suppresses a Hall post context for one closing week then resumes the saved p
   const r=end(s);
   expect(r.next.npcs[0].postTileId).toBe('field-1');expect(r.next.npcs[0].household.training).toBeNull();
   expect(r.next.npcs[0].character.skills.management).toBe(81);
-  expect(r.next.npcs[0].life.stress).toBe(45);
+  expect(r.next.npcs[0].life.stress).toBe(41);
   expect(r.report!.mansion!.training).toStrictEqual([{id,skill:'management',gain:1}]);
   expect(buildItemWeekContext(r.next).postSkills['field-1'].management).toBe(81);
   const next=end(succeeded(r.next,'NEXT_WEEK').next);
   expect(next.next.npcs[0].character.skills.management).toBe(81);
-  expect(next.next.npcs[0].life.stress).toBe(49);
+  expect(next.next.npcs[0].life.stress).toBe(41);
 });
 it('keeps Mansion/Player training but grants no gain while Mansion upkeep is unpaid',()=>{
   let s=setup(1);const id=s.npcs[0].character.id;
diff --git a/packages/simulation/src/__tests__/npc-bonds-imports.test.ts b/packages/simulation/src/__tests__/npc-bonds-imports.test.ts
index 8f6e6dd3..cd886dc5 100644
--- a/packages/simulation/src/__tests__/npc-bonds-imports.test.ts
+++ b/packages/simulation/src/__tests__/npc-bonds-imports.test.ts
@@ -63,6 +63,7 @@ it('preserves bonds through existing city and NPC commands', () => { // I002
     ['NPC_ACTION', { npcId, action: 'talk' }], ['ASSIGN_NPC', { npcId, tileId: 'field-1' }], ['UNASSIGN_NPC', { npcId }],
     ['END_WEEK', { expectedWeek: state.city.world.week }], ['NEXT_WEEK', {}],
   ] as [string, Record<string, unknown>][]) {
+    if (type === 'END_WEEK') bonds = bonds.map((bond: Bond) => ({ ...bond, closeness: bond.closeness + 2 + Number(state.npcs[0].life.hobbies.some(h => state.npcs[1].life.hobbies.includes(h))) }));
     state = act(state, type, fields).next;
     expect(Reflect.get(state, 'bonds')).toStrictEqual(bonds);
     expect(Reflect.get(state.player, 'road')).toStrictEqual({ light: 0, dark: 0, trait: null });
diff --git a/packages/simulation/src/__tests__/npc-interaction-consent.test.ts b/packages/simulation/src/__tests__/npc-interaction-consent.test.ts
index 9232cbe6..d432f762 100644
--- a/packages/simulation/src/__tests__/npc-interaction-consent.test.ts
+++ b/packages/simulation/src/__tests__/npc-interaction-consent.test.ts
@@ -253,7 +253,7 @@ it('force costs precede the lifelong notice check',()=>{ // C034
   const f=fixture(1,seedFor(2,0,'force',52,true));npc(f).character.relationshipToPlayer.affection=70;npc(f).household.obedience=50;Object.assign(npc(f).life,{lust:0,arousal:0});const forced=ok(pending(f),'ANSWER_REFUSAL',{choice:'force'}).next;expect(npc(forced).character.relationshipToPlayer.affection).toBe(70);expect(npc(end(forced).next).household.notice).toBe(null);
 });
 it('Date preserves the existing posted recovery rule',()=>{ // C035
-  const s=winDate();npc(s).postTileId='field-1';Object.assign(npc(s).life,{stress:90,working:false});s.city.society!.order.authority=0;const a=act(imported(s),'date');expect([npc(a).life.stress,npc(a).life.working]).toStrictEqual([80,false]);const r=end(a);expect([npc(r.next).life.stress,npc(r.next).life.working,npc(r.next).postTileId]).toStrictEqual([84,false,'field-1']);
+  const s=winDate();npc(s).postTileId='field-1';Object.assign(npc(s).life,{stress:90,working:false});s.city.society!.order.authority=0;const a=act(imported(s),'date');expect([npc(a).life.stress,npc(a).life.working]).toStrictEqual([80,false]);const r=end(a);expect([npc(r.next).life.stress,npc(r.next).life.working,npc(r.next).postTileId]).toStrictEqual([76,true,'field-1']);
 });
 it('Intimacy Player Arousal is Mansion opening input',()=>{ // C036
   const s=fixture(1,seedFor(2,0,'consent',95,true));s.player.needs.graceEndsWeek=1;const a=act(imported(s),'intimacy',{part:'hand'});expect(a.player.needs.arousal).toBe(45);expect(end(a).report!.mansion!.arousal).toStrictEqual({before:45,after:80});
diff --git a/packages/simulation/src/__tests__/npc-interaction-simple.test.ts b/packages/simulation/src/__tests__/npc-interaction-simple.test.ts
index 71bff529..1545d931 100644
--- a/packages/simulation/src/__tests__/npc-interaction-simple.test.ts
+++ b/packages/simulation/src/__tests__/npc-interaction-simple.test.ts
@@ -249,7 +249,7 @@ it('scales tenderness and proud with one final truncation', () => {
 });
 
 it('Order rest suppresses post once and applies rest5 plus scaled extra15 at End Week', () => {
-  for (const [strength, stress] of [[0, 30], [50, 27], [100, 23]]) {
+  for (const [strength, stress] of [[0, 26], [50, 23], [100, 19]]) {
     let state = fixture(); const npcId = state.npcs[0].character.id;
     state.npcs[0].household.will.flaw = { id: 'lazy', strength };
     state = ok(state, 'ASSIGN_NPC', { npcId, tileId: 'field-1' }).next;
@@ -265,7 +265,7 @@ it('Order rest suppresses post once and applies rest5 plus scaled extra15 at End
     expect(closed.next.player.actions).toStrictEqual({ week: state.city.world.week + 1, entries: [], pending: null });
     expect(points(closed.next)).toBe(5);
     expect(core.buildItemWeekContext(closed.next).postSkills['field-1']).toStrictEqual(closed.next.npcs[0].character.skills);
-    if (strength === 0) expect(end(ok(closed.next, 'NEXT_WEEK').next).next.npcs[0].life.stress).toBe(34);
+    if (strength === 0) expect(end(ok(closed.next, 'NEXT_WEEK').next).next.npcs[0].life.stress).toBe(26);
   }
   const unposted = fixture(); refuse(unposted, 'NPC_ACTION', { npcId: unposted.npcs[0].character.id, action: 'orderRest' }, 'NO_CITY_POST');
   const mansion = ok(unposted, 'MOVE_NPC_HOME', { npcId: unposted.npcs[0].character.id, homeTileId: 'estate-1', roomId: 'room-3' }).next;
@@ -441,6 +441,9 @@ it('preserves deterministic complete End Week for 100 NPCs across60 weeks', () =
       state = act(state, 'orderRest', { npcId: posted });
       expect(points(state)).toBe(0);
       const closed = end(state); expect(closed.next.npcs).toHaveLength(100);
+      expect(core.isNpcBondList(closed.next.bonds, closed.next.npcs)).toBe(true);
+      expect(closed.next.bonds.length <= 250).toBe(true);
+      for (const npc of closed.next.npcs) expect(closed.next.bonds.filter(b => b.since === closed.next.city.world.week && (b.a === npc.character.id || b.b === npc.character.id)).length <= 1).toBe(true);
       expect(closed.next.player.actions).toStrictEqual({ week: state.city.world.week + 1, entries: [{ seq: 0, action: 'training', npcId: null, outcome: 'done' }], pending: null });
       reports.push(closed.report!); state = ok(closed.next, 'NEXT_WEEK').next;
     }
@@ -469,6 +472,8 @@ it('ANSWER_NOTICE on an imported request follows C2 choice rules atomically', ()
     const declined = ok(state, 'ANSWER_NOTICE', { npcId, choice: 'decline' }).next;
     const expected = structuredClone(state);
     expected.npcs[0].character.relationshipToPlayer.affection = 47;
+    expected.npcs[0].interaction.lastRefusedWeek = state.city.world.week;
+    expected.npcs[0].character.emotions.sadness = 20;
     expected.npcs[0].household.notice = null;
     expected.city.revision += 1;
     expect(declined).toStrictEqual(expected);
@@ -478,7 +483,7 @@ it('ANSWER_NOTICE on an imported request follows C2 choice rules atomically', ()
 });
 
 it('AstraP1: Order rest recovers an exhausted posted NPC exactly once', () => {
-  for (const [stress, expectedStress] of [[100, 80], [85, 65]]) {
+  for (const [stress, expectedStress] of [[100, 72], [85, 57]]) {
     let state = fixture();
     const npcId = state.npcs[0].character.id;
     state = ok(state, 'ASSIGN_NPC', { npcId, tileId: 'field-1' }).next;
diff --git a/packages/simulation/src/__tests__/npc-interaction-week.test.ts b/packages/simulation/src/__tests__/npc-interaction-week.test.ts
index 51298a78..f0dc1847 100644
--- a/packages/simulation/src/__tests__/npc-interaction-week.test.ts
+++ b/packages/simulation/src/__tests__/npc-interaction-week.test.ts
@@ -31,11 +31,11 @@ const act=(s:S,action:string,fields:Record<string,unknown>={})=>ok(s,'NPC_ACTION
 function yard(s=fixture()){return ok(s,'BUILD_ROOM',{typeId:'training-yard'}).next;}
 function staffedTavern(s:S){return ok(ok(s,'BUILD',{tileId:'service-1',typeId:'tavern'}).next,'SET_WORKERS',{tileId:'service-1',workers:2}).next;}
 const notes=(actions:core.InteractionReport['actions']=[],requests:string[]=[],expired:string[]=[])=>({actions,requests,expired});
-it('requests use exact Arousal and affection edges for all statuses',()=>{ // W001
-  for(const status of ['servant','slave','lifelong'] as const)for(const [arousal,affection,yes] of [[79,39,false],[79,40,false],[80,39,false],[80,40,true]] as const){const s=fixture(1,status);npc(s).life.arousal=arousal;npc(s).character.relationshipToPlayer.affection=affection;const r=step(s);expect(npc(r.session).household.notice).toBe(yes?'request':null);expect(r.report?.requests??[]).toStrictEqual(yes?[npc(s).character.id]:[]);}
+it('Seek Player can ask below the old Arousal and affection edges',()=>{ // W001
+  for(const status of ['servant','slave','lifelong'] as const)for(const [arousal,affection,yes] of [[79,39,true],[79,40,true],[80,39,true],[80,40,true]] as const){const s=fixture(1,status);npc(s).life.arousal=arousal;npc(s).character.relationshipToPlayer.affection=affection;const r=step(s);expect(npc(r.session).household.notice).toBe(yes?'request':null);expect(r.report?.requests??[]).toStrictEqual(yes?[npc(s).character.id]:[]);}
 });
-it('request cap uses descending Arousal then ordinal id',()=>{ // W002
-  const s=fixture(6),ids=s.npcs.map(n=>n.character.id);[80,100,90,90,99,79].forEach((arousal,i)=>npc(s,i).life.arousal=arousal);s.npcs.reverse();s.profiles.reverse();const order=s.npcs.map(n=>n.character.id),r=step(s);expect(r.report).toStrictEqual(notes([],[ids[1],ids[4],ids[2]]));expect(r.session.npcs.map(n=>n.character.id)).toStrictEqual(order);expect(r.session.npcs.filter(n=>n.household.notice==='request').map(n=>n.character.id).sort()).toStrictEqual([ids[1],ids[2],ids[4]].sort());
+it('request cap uses descending Seek Player score then ordinal id',()=>{ // W002
+  const s=fixture(6),ids=s.npcs.map(n=>n.character.id);[80,100,90,90,99,79].forEach((arousal,i)=>npc(s,i).life.arousal=arousal);s.npcs.reverse();s.profiles.reverse();const order=s.npcs.map(n=>n.character.id),r=step(s);expect(r.report).toStrictEqual({...notes([],[ids[1],ids[4],ids[2]]),unasked:[ids[3],ids[0],ids[5]]});expect(r.session.npcs.map(n=>n.character.id)).toStrictEqual(order);expect(r.session.npcs.filter(n=>n.household.notice==='request').map(n=>n.character.id).sort()).toStrictEqual([ids[1],ids[2],ids[4]].sort());
 });
 it('another notice prevents a new request',()=>{ // W003
   for(const notice of ['renewal','lifelong'] as const){const s=fixture();npc(s).household.notice=notice;npc(s).life.arousal=100;npc(s).character.relationshipToPlayer.affection=100;const r=step(s);expect(npc(r.session).household.notice).toBe(notice);expect(r.report).toBeUndefined();}
@@ -45,7 +45,7 @@ it('request acceptance is no-roll Intimacy with one point',()=>{ // W004
     deny(input,'ANSWER_NOTICE',{npcId:npc(s).character.id,choice:'accept'},'BAD_PART');const locked=structuredClone(s);npc(locked).interaction.consentLocked=true;deny(imported(locked),'ANSWER_NOTICE',{npcId:npc(s).character.id,choice:'accept',part:'ass'},'NPC_LOCKED');const full=structuredClone(s);for(let i=0;i<5;i++)entry(full,0);deny(imported(full),'ANSWER_NOTICE',{npcId:npc(s).character.id,choice:'accept',part:'ass'},'NO_ACTION_POINTS');const p=pending(structuredClone(s));deny(p,'ANSWER_NOTICE',{npcId:npc(s).character.id,choice:'accept',part:'ass'},'REFUSAL_OPEN');for(const choice of ['renew','release'])deny(input,'ANSWER_NOTICE',{npcId:npc(s).character.id,choice},'WRONG_NOTICE');}
 });
 it('decline and expiry scale impatient toward zero',()=>{ // W005
-  for(const [strength,affection] of [[0,47],[50,46],[100,44]]){const s=fixture();npc(s).household.notice='request';npc(s).household.will.flaw={id:'impatient',strength};const e=structuredClone(s);e.city.revision++;npc(e).household.notice=null;npc(e).character.relationshipToPlayer.affection=affection;expect(ok(imported(s),'ANSWER_NOTICE',{npcId:npc(s).character.id,choice:'decline'}).next).toStrictEqual(e);const r=step(s);expect(npc(r.session).character.relationshipToPlayer.affection).toBe(affection);expect(r.report).toStrictEqual(notes([],[],[npc(s).character.id]));expect(npc(r.session).household.notice).toBe(null);}
+  for(const [strength,affection] of [[0,47],[50,46],[100,44]]){const s=fixture();npc(s).household.notice='request';npc(s).household.will.flaw={id:'impatient',strength};const e=structuredClone(s);e.city.revision++;npc(e).household.notice=null;npc(e).character.relationshipToPlayer.affection=affection;npc(e).interaction.lastRefusedWeek=s.city.world.week;npc(e).character.emotions.sadness=20;expect(ok(imported(s),'ANSWER_NOTICE',{npcId:npc(s).character.id,choice:'decline'}).next).toStrictEqual(e);const r=step(s);expect(npc(r.session).character.relationshipToPlayer.affection).toBe(affection);expect(r.report).toStrictEqual(notes([],[],[npc(s).character.id]));expect(npc(r.session).household.notice).toBe(null);}
 });
 it('term end replaces request without an expiry penalty',()=>{ // W006
   const s=fixture();npc(s).household.notice='request';npc(s).household.contract!.weeksLeft=1;const r=end(s);expect([npc(r.next).household.notice,npc(r.next).character.relationshipToPlayer.affection,npc(r.next).household.contract!.weeksLeft]).toStrictEqual(['renewal',50,0]);expect(r.report!.household!.notices).toStrictEqual([npc(s).character.name]);expect(r.report!.household!.left).toStrictEqual([]);expect(Object.hasOwn(r.report!,'interactions')).toBe(false);
@@ -103,22 +103,22 @@ it('departure filtering precedes request and neglect processing',()=>{ // W020
   const s=fixture(2);for(const n of s.npcs)n.character.relationshipToPlayer.affection=60;npc(s).life.arousal=100;npc(s).household.contract!.weeksLeft=1;npc(s).interaction.forcedThisTerm=2;npc(s,1).life.arousal=80;npc(s,1).character.emotions.jealousy=20;entry(s,0);const r=end(s);expect(r.next.npcs.map(n=>n.character.id)).toStrictEqual([npc(s,1).character.id]);expect(r.report!.interactions).toStrictEqual(notes([{npcId:npc(s).character.id,action:'talk',outcome:'done'}],[npc(s,1).character.id]));expect([npc(r.next).character.emotions.jealousy,npc(r.next).interaction.weeksNeglected]).toStrictEqual([22,1]);
 });
 it('rest recovery does not replay household updates',()=>{ // W021
-  const s=fixture();npc(s).postTileId='field-1';Object.assign(npc(s).life,{stress:95,working:false});npc(s).household.obedience=10;let p=act(imported(s),'orderRest');p=ok(p,'MOVE_NPC_HOME',{npcId:npc(p).character.id,homeTileId:'estate-1',roomId:'room-3'}).next;const r=end(p);expect([npc(r.next).household.contract!.weeksLeft,npc(r.next).household.obedience,npc(r.next).life.stress,npc(r.next).life.working]).toStrictEqual([99,11,75,true]);
+  const s=fixture();npc(s).postTileId='field-1';Object.assign(npc(s).life,{stress:95,working:false});npc(s).household.obedience=10;let p=act(imported(s),'orderRest');p=ok(p,'MOVE_NPC_HOME',{npcId:npc(p).character.id,homeTileId:'estate-1',roomId:'room-3'}).next;const r=end(p);expect([npc(r.next).household.contract!.weeksLeft,npc(r.next).household.obedience,npc(r.next).life.stress,npc(r.next).life.working]).toStrictEqual([99,11,67,true]);
 });
 it('ordered rest recovers once and merges report ids',()=>{ // W022
-  const s=fixture();npc(s).postTileId='field-1';Object.assign(npc(s).life,{stress:100,working:false});const p=act(imported(s),'orderRest'),r=end(p);expect([npc(r.next).life.stress,npc(r.next).life.working,npc(r.next).interaction.orderedRest,npc(r.next).life.history.counters.recovered]).toStrictEqual([80,true,false,1]);expect(npc(r.next).life.history.recent.filter(e=>e.kind==='recovered')).toStrictEqual([{week:s.city.world.week+1,kind:'recovered'}]);expect(r.report!.npcLife).toStrictEqual({exhausted:[],recovered:[npc(s).character.id],birthdays:[]});const t=fixture();npc(t).postTileId='field-1';Object.assign(npc(t).life,{stress:100,working:false});npc(t).interaction.orderedRest=true;const isolated=step(t);expect([npc(isolated.session).life.stress,npc(isolated.session).life.working,isolated.recovered]).toStrictEqual([85,false,[]]);
+  const s=fixture();npc(s).postTileId='field-1';Object.assign(npc(s).life,{stress:100,working:false});const p=act(imported(s),'orderRest'),r=end(p);expect([npc(r.next).life.stress,npc(r.next).life.working,npc(r.next).interaction.orderedRest,npc(r.next).life.history.counters.recovered]).toStrictEqual([72,true,false,1]);expect(npc(r.next).life.history.recent.filter(e=>e.kind==='recovered')).toStrictEqual([{week:s.city.world.week+1,kind:'recovered'}]);expect(r.report!.npcLife).toStrictEqual({exhausted:[],recovered:[npc(s).character.id],birthdays:[]});const t=fixture();npc(t).postTileId='field-1';Object.assign(npc(t).life,{stress:100,working:false});npc(t).interaction.orderedRest=true;const isolated=step(t);expect([npc(isolated.session).life.stress,npc(isolated.session).life.working,isolated.recovered]).toStrictEqual([77,true,[npc(t).character.id]]);
 });
 it('Order rest then unassign retains relief and clears the flag',()=>{ // W023
-  const s=fixture();npc(s).postTileId='field-1';const p=act(imported(s),'orderRest');expect(core.actionPointsLeft(p)).toBe(4);const moved=ok(p,'UNASSIGN_NPC',{npcId:npc(p).character.id}).next;const r=end(moved);expect([npc(r.next).life.stress,npc(r.next).interaction.orderedRest,npc(r.next).postTileId,core.actionPointsLeft(r.next)]).toStrictEqual([30,false,null,5]);expect(npc(r.next).life.history).toStrictEqual({counters:{'player.orderRest':1,'post-cleared':1},recent:[{week:s.city.world.week,kind:'You ordered her to rest.'},{week:s.city.world.week,kind:'post-cleared'}]});
+  const s=fixture();npc(s).postTileId='field-1';const p=act(imported(s),'orderRest');expect(core.actionPointsLeft(p)).toBe(4);const moved=ok(p,'UNASSIGN_NPC',{npcId:npc(p).character.id}).next;const r=end(moved);expect([npc(r.next).life.stress,npc(r.next).interaction.orderedRest,npc(r.next).postTileId,core.actionPointsLeft(r.next)]).toStrictEqual([26,false,null,5]);expect(npc(r.next).life.history).toStrictEqual({counters:{'player.orderRest':1,'post-cleared':1},recent:[{week:s.city.world.week,kind:'You ordered her to rest.'},{week:s.city.world.week,kind:'post-cleared'}]});
 });
 it('rest recovery feeds the later Bedroom Stress effect',()=>{ // W024
-  let s=ok(fixture(),'BUILD_ROOM',{typeId:'bedroom'}).next;const room=s.city.society!.mansion.rooms.at(-1)!;room.level=3;npc(s).postTileId='field-1';Object.assign(npc(s).life,{stress:95,working:false});s=act(imported(s),'orderRest');s=ok(s,'MOVE_NPC_HOME',{npcId:npc(s).character.id,homeTileId:'estate-1',roomId:room.id}).next;const r=end(s);expect([npc(r.next).life.stress,npc(r.next).life.working,npc(r.next).character.relationshipToPlayer.affection,npc(r.next).life.history.counters.recovered,npc(r.next).interaction.orderedRest]).toStrictEqual([73,true,51,1,false]);expect(r.report!.npcLife!.recovered).toStrictEqual([npc(s).character.id]);
+  let s=ok(fixture(),'BUILD_ROOM',{typeId:'bedroom'}).next;const room=s.city.society!.mansion.rooms.at(-1)!;room.level=3;npc(s).postTileId='field-1';Object.assign(npc(s).life,{stress:95,working:false});s=act(imported(s),'orderRest');s=ok(s,'MOVE_NPC_HOME',{npcId:npc(s).character.id,homeTileId:'estate-1',roomId:room.id}).next;const r=end(s);expect([npc(r.next).life.stress,npc(r.next).life.working,npc(r.next).character.relationshipToPlayer.affection,npc(r.next).life.history.counters.recovered,npc(r.next).interaction.orderedRest]).toStrictEqual([65,true,51,1,false]);expect(r.report!.npcLife!.recovered).toStrictEqual([npc(s).character.id]);
 });
 it('request expiry precedes Mansion light-role eighty check',()=>{ // W025
   const s=staffedTavern(mansion(fixture()));npc(s).household.role='concubine';npc(s).household.obedience=0;npc(s).character.relationshipToPlayer.affection=80;npc(s).household.notice='request';const r=end(s);expect(npc(r.next).character.relationshipToPlayer.affection).toBe(77);expect(r.report!.mansion).toStrictEqual({comfortSupply:0,comfortNeed:1,upkeepMilli:9000,upkeepPaid:true,authority:1,stress:{before:20,after:11},arousal:{before:0,after:0},lust:0,lustRequirement:1,lustPoints:2,graceActive:true,training:[]});expect(r.report!.interactions!.expired).toStrictEqual([npc(s).character.id]);
 });
-it('expiry eligibility is checked before Bedroom affection gain',()=>{ // W026
-  let s=ok(fixture(),'BUILD_ROOM',{typeId:'bedroom'}).next;const room=s.city.society!.mansion.rooms.at(-1)!;room.level=3;mansion(s);npc(s).household.room=room.id;npc(s).household.notice='request';npc(s).household.obedience=0;npc(s).character.relationshipToPlayer.affection=42;npc(s).life.arousal=90;const r=end(s);expect(npc(r.next).character.relationshipToPlayer.affection).toBe(40);expect(npc(r.next).household.notice).toBe(null);expect(r.report!.interactions).toStrictEqual(notes([],[],[npc(s).character.id]));const next=end(ok(r.next,'NEXT_WEEK').next);expect(npc(next.next).household.notice).toBe('request');expect(npc(next.next).character.relationshipToPlayer.affection).toBe(41);
+it('intent selection precedes Bedroom affection gain',()=>{ // W026
+  let s=ok(fixture(),'BUILD_ROOM',{typeId:'bedroom'}).next;const room=s.city.society!.mansion.rooms.at(-1)!;room.level=3;mansion(s);npc(s).household.room=room.id;npc(s).household.notice='request';npc(s).household.obedience=0;npc(s).character.relationshipToPlayer.affection=42;npc(s).life.arousal=90;const r=end(s);expect(npc(r.next).character.relationshipToPlayer.affection).toBe(40);expect(npc(r.next).household.notice).toBe('request');expect(r.report!.interactions).toStrictEqual(notes([],[npc(s).character.id],[npc(s).character.id]));const next=end(ok(r.next,'NEXT_WEEK').next);expect(npc(next.next).household.notice).toBe('request');expect(npc(next.next).character.relationshipToPlayer.affection).toBe(38);
 });
 it('neglect overflow refuses the whole week atomically',()=>{ // W027
   const s=fixture();npc(s).interaction.weeksNeglected=Number.MAX_SAFE_INTEGER;deny(imported(s),'END_WEEK',{expectedWeek:s.city.world.week},'EXECUTION_ERROR');
diff --git a/packages/simulation/src/__tests__/npc-life-week.test.ts b/packages/simulation/src/__tests__/npc-life-week.test.ts
index cafca2b3..4dfdc75b 100644
--- a/packages/simulation/src/__tests__/npc-life-week.test.ts
+++ b/packages/simulation/src/__tests__/npc-life-week.test.ts
@@ -167,7 +167,7 @@ describe('item context and Character Life integration', () => {
     expect(s.npcs[0].life.history.recent[0].kind).toBe('post-cleared');
     expect(s.npcs[0].life.history.recent.at(-1)?.kind).toBe('post-assigned');
   });
-  it.each([[70, 4], [100, 2]])('uses post-tile Authority after starting at %i', (authority, want) => {
+  it.each([[70, 0], [100, 0]])('uses post-tile Authority after starting at %i', (authority, want) => {
     const s = session(); s.city.society!.order.authority = authority; s.npcs[0].postTileId = 'field-1';
     s.npcs[0].character.relationshipToPlayer.affection = 70;
     const r = end(s);
@@ -178,7 +178,7 @@ describe('item context and Character Life integration', () => {
     let s = session(); s.npcs[0].postTileId = 'field-1'; s.npcs[0].life.stress = 96;
     s = action(s, 'SET_ENABLED', { tileId: 'field-1', enabled: false }).next;
     const health = s.npcs.map(n => n.character.health), r = end(s);
-    expect(r.next.npcs[0].life).toMatchObject({ stress: 100, working: false }); expect(r.next.npcs[0].postTileId).toBe('field-1');
+    expect(r.next.npcs[0].life).toMatchObject({ stress: 92, working: false }); expect(r.next.npcs[0].postTileId).toBe('field-1');
     expect(r.next.npcs.map(n => n.character.health)).toEqual(health);
     expect(r.report).toMatchObject({ npcLife: { exhausted: ['npc_w1_guild_0'], recovered: [], birthdays: [] } });
   });
@@ -189,9 +189,10 @@ describe('item context and Character Life integration', () => {
     expect(loaded.state.npcs[0].life).toMatchObject({ stress: 95, working: false });
     expect(buildItemWeekContext(loaded.state).postSkills).toEqual({});
     s = action(loaded.state, 'UNASSIGN_NPC', { npcId: 'npc_w1_guild_0' }).next;
-    for (const [stress, working] of [[90, false], [85, false], [80, true]] as const) {
+    for (const [stress, working] of [[82, false], [69, true], [56, true]] as const) {
       const r = end(s); expect(r.next.npcs[0].life).toMatchObject({ stress, working });
-      expect(r.report).toMatchObject(working ? { npcLife: { exhausted: [], recovered: ['npc_w1_guild_0'], birthdays: [] } } : {});
+      expect(r.report).toMatchObject(stress === 69 ? { npcLife: { exhausted: [], recovered: ['npc_w1_guild_0'], birthdays: [] } } : {});
+      expect(Object.hasOwn(r.report!, 'npcLife')).toBe(stress === 69);
       s = action(r.next, 'NEXT_WEEK').next;
     }
     s = action(s, 'ASSIGN_NPC', { npcId: 'npc_w1_guild_0', tileId: 'field-1' }).next;
diff --git a/packages/simulation/src/__tests__/society-stock-integrity.test.ts b/packages/simulation/src/__tests__/society-stock-integrity.test.ts
index 0e9d992a..b3c97ea8 100644
--- a/packages/simulation/src/__tests__/society-stock-integrity.test.ts
+++ b/packages/simulation/src/__tests__/society-stock-integrity.test.ts
@@ -4,6 +4,7 @@ import { createCharacterLifeSession, createSocietyState, DEFAULT_PLAYER_DRAFT, G
 import { executeTileTrialCommand } from '../tile-trial.js';
 import { executeCharacterLifeCommand } from '../character-life-command.js';
 import { observeCharacterLife } from '../character-life-observation.js';
+import { runInteractionWeek } from '../npc-interaction-week.js';
 import { resolveTrialImmigration, type ImmigrationFacts } from '../tile-trial-immigration.js';
 
 // Keep the original balance inputs for exact-budget stock arithmetic, Gold revenue floors, and the immigration liquidity branch.
@@ -131,12 +132,11 @@ describe('retained society Goods stock flow', () => {
     expect(observation.settlement.goodsStock).toEqual({ rulesetId: GOODS_STOCK_RULESET, amountMilli: 8550 });
     expect(observation.lastReport!.goodsStock).not.toBe(next.report!.goodsStock);
     expect(s.npcs.map(npc => npc.life.arousal)).toEqual([0, 0, 0]);
-    expect(next.next.npcs).toEqual(s.npcs.map(npc => ({
-      ...npc,
-      life: { ...npc.life, arousal: Math.floor(npc.life.lust / P7A_TRIAL.arousalDivisor) },
-      household: { ...npc.household, contract: { ...npc.household.contract!, weeksLeft: 19 } },
-      interaction: { ...npc.interaction, weeksNeglected: npc.interaction.weeksNeglected + 1 },
-    })));
+    const expected = structuredClone(s);
+    expected.city.world.week++; expected.city.phase = 'report';
+    for (const npc of expected.npcs) { npc.life.arousal = Math.floor(npc.life.lust / P7A_TRIAL.arousalDivisor); npc.household.contract!.weeksLeft = 19; }
+    runInteractionWeek(expected, { week: expected.city.world.week, seed: s.city.world.worldMetadata.worldSeed });
+    expect(next.next.npcs).toEqual(expected.npcs);
   });
 });
 
```

## 11. Final scope and handoff

`run:red-status` records ten modified existing tests plus two untracked new tests, all within the approved24-path allowlist. HEAD and tree remain the accepted D2 base. Ruleset, production data/code, historical fixtures, generator output, golden, UI and e2e files were not edited. No test file was changed after its owning run.

No GREEN implementation or later gate was started. This packet is **HOLD for Claude's independent dry-run**, including the explicitly unmatched B001 mock-export failure. The Builder has not fixed that mismatch or interpreted the runner's expected nonzero result as acceptance of its diagnostic.

The final read-only evidence audit confirmed all12 source hashes still match the bytes tested,57 new contract rows are present, no report anchor remains, and the report is valid UTF-8 with LF/no BOM and the Vietnamese owner quote intact. Its log precedes only this evidence-table/verification note; no source test changed afterwards.

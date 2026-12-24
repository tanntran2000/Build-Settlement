# TASK-43 · Independent G4 re-review · PR #162 · P6-C C3 fix-1

| Record | Value |
|---|---|
| Inspected detached head | `81539a039b4e46feca0d186ae8ed136cd3dabd7c` |
| Tree | `bf41881160fa034bc040d7e4b232e91a252015ec` |
| Base | `560dc75337c1ee9612b3f0593b41c92fa31bdf20` |
| Mailbox read | `efef703078c018722d79caa613cbed89e2758f25` · protocol v1.6 |
| Run | 2026-12-24 UTC · GPT-6 Codex Cloud · T3 Claude on TUF · review only |
| Basis | TASK-42 at `7ecd23e3`, Claude's review, fix-1 release, P6-C spec and plan through Correction 6 at `b9a9f92d6288e3ce044dbd75e4965e95713c6951` |

## Results

| Check | Independent result |
|---|---|
| Scope | Two commits from `3557d60a`. Test tree `891919873cd83dace44430c7b9a304f915597170`. Ten product files +85/−52 and two test files +52/−1. The extra paths match “Duyệt thêm 3 file”. Existing assertions and limits unchanged. |
| F1 · Love | Fixed. Settlement copies affected records before wages, post skills, route and absence, and returns the original opening session without a gain. The later household reference to the original roster reads opening Stress. Life, household, interactions, bonds and mansion effects operate on settled NPCs. C3_F01 matched the control report. A wrong-week close after dosing returned WEEK_MISMATCH, retained affection 60 and preserved the serialized input byte for byte. |
| F2 · Keys | Both previous examples now fail validation as required. No difference for ordinary records with dense string key lists. A different proxy still distinguishes the second walks (R2). |
| F3 · Commands | The original getter and changing property-read cases are fixed. The public dispatcher still samples descriptors before taking the snapshot (R1). |
| F4 · Arithmetic | Fixed for the tested boundaries. Seven valid command shapes × normal, maximum item id counter and maximum revision gave 21 matching preview/dispatch results. Included material, shelf, Berserker, perfume, ointment, surgery and care purchase. The duration checks and writes now use identical parenthesized offsets. |
| F5 · Missing id | Fixed. Explicit undefined gives NO_CONDOM for an action or accepted request and INVALID_COMMAND on decline. Omission remains optional. |
| F6 · History | All four writers call addRecent. The original eviction and pheromone regression passes. Retention lasts too long and can suppress a new entry (R3). |
| F7 · Persistence | Fixed. Seed 1, week 2, pending id 1 survived save/load after sale, destruction and reservation in make-magic-condom. Omission loaded. Setting the reference to nextItemId failed serialization. The shared profile check covers both live and saved sessions. |
| Whole PR | Rechecked the integrated command paths and the shop, recipe, effect, interaction and persistence cases in the focused suite. No additional blocking issue identified outside the findings below. |

`git diff --check origin/main HEAD` exited 0. `npm test -- packages/core/src/domain/__tests__/canonical-state.test.ts packages/simulation/src/__tests__/npc-gift-command.test.ts` exited 0, 164/164 in 30.40 s. Additional Node probes bundled the detached sources in memory and used the clinic setup with independent command sequences. The key comparison used the actual main and head functions.

## Findings

### P2 · R1 · The dispatcher can purchase a different item than the button displays

`packages/simulation/src/character-life-command.ts:36–39,52–58`, `packages/simulation/src/npc-gift-command.ts:102–104`, `packages/simulation/src/npc-care-command.ts:82–88,98–100`.

C3_F03 calls the gift handler directly. Public dispatch first calls Object.keys, hasWeeklyKeys and a type descriptor lookup on the original command. The handler then snapshots it. A descriptor trap can supply different values across these reads even though the ordinary get trap never runs.

Reproduced with the enabled slum-1 clinic and a fresh command from the same factory for each call. Wrap a valid BUY_DRUG for water in a Proxy. In getOwnPropertyDescriptor, return the real descriptor except on the second and later defId reads, when its value becomes mindbreak-potion. At 1,000 milli the button returned null and dispatch returned NOT_ENOUGH_MONEY. At 100,000 milli dispatch purchased the potion instead of water. This needs an in-process proxy. A stable JSON command cannot change this way.

Snapshot the command once at the public boundary before key validation and routing. Pass that snapshot to a shared validator and executor. Exercise the public dispatcher in the regression. Also check that the care helper's separate type argument matches the snapshot. With BUY_CARE as the argument and BUY_DRUG plus ointment-1 in the payload, preview returned null while dispatch returned ITEM_UNKNOWN.

### P2 · R2 · The second key count still changes acceptance for proxies

`packages/core/src/domain/canonical-state.ts:38–44`. For a stable plain record the first loop already requires every own key to be an enumerable string. Object.keys and Reflect.ownKeys then have equal lengths. Both modes matched main across 3,360 combinations including null prototypes, accessors, hidden keys, symbols, repeated names and reordered keys.

For a changing proxy, use a target with a configurable enumerable a and a configurable symbol property. Return ["a"] from the first ownKeys call and ["a", symbol] thereafter. With expected ["a"], main returned false and fix-1 returned true. Object.keys filters the new symbol. Restore Reflect.ownKeys for the second count and keep the ordered comparison separate. Include this case alongside C3_F02 and remeasure on the reference hosts.

Separately, for a plain {a:1} with a sparse expected array Array(1), main returned true and fix-1 false. The former every skips holes, while for-of visits undefined. This is outside the dense key lists used by the reviewed callers. Retain every for literal helper parity.

### P3 · R3 · Last week's book displaces this week's events

`packages/core/src/world/npc-life.ts:87–90`, `packages/simulation/src/npc-life-week.ts:13`, `packages/simulation/src/npc-gift-command.ts:99`. The week − 1 exception protects a prior book even during ordinary planning after settlement. It also treats every line starting with “Read the ” as protected.

Read the Lust Book in week 2, close, advance to week 3, read nothing and alternate ASSIGN_NPC at slum-1 and UNASSIGN_NPC ten times. After reload the 20 rows began with the week-2 book and post-cleared. The first week-3 post-assigned had already been evicted. In a separately constructed loadable history with 20 current-week book lines, assigning a post discarded the newly appended event itself.

Pass the actual unsettled book week separately from the displayed event week. Protect at most one matching book row during planning and through the closing events before settleLust. Otherwise evict the oldest row. Choose the victim among existing rows so the incoming event always survives. Test next-week planning, the all-book input and the current birthday case together.

## Limits

No full smoke or 500-seed run per task. I did not repeat the full unit suite, build, lint, typecheck, CI or timing runs. TASK-43 assigns the timing gate to TUF and the cloud Tester. This review makes no timing finding. I made no product changes or PR actions.

VERDICT: FAIL

# A1 bug list — Correction 4 attempt 2: three reach targets remain, HOLD

## 1. Owner decision — second reach miss, no third attempt

**HOLD for the owner.** Attempt 2 still accepted none of BUILD_DEEP_SHAFT, PLACE_CRAFT_ORDER or CANCEL_CRAFT_ORDER. This is the second failed reach attempt for each under Correction 4 item 3. No third attempt, product fix or further A1 execution follows this packet.

Options: **Recommended — retain the HOLD and review the unmet prerequisite evidence before deciding the remaining A1 scope.** Alternatively, defer A1 with these three coverage gaps explicitly unresolved. Passing guard checks do not waive the approved reach target. Any further implementation needs a new owner direction; this report does not propose or begin another attempt.

Claude released the preceding reach HOLD because deep-50b was only attempt 1. The preceding packet below is historical; its call to the owner has now been superseded by this final attempt's actual second miss.

Standing owner decision, Tân, 2026-12-15, verbatim: “Dạy bot 5 cách, chạy lại (Recommended)”. Binding [plan at 962b323, Correction 4](C:/Users/Admin/.t3/local-drafts/a1-guard-bot/binding-plan-962b323.md), SHA-256 `49ca1aa1aa4e459cf2fab49d78a49906485e512637e51692e178e50f1f3f497b`.

## Attempt 2 result and provenance

Model **gpt-6.1-sol**, effort **xhigh**, date **2026-12-15**. Base `2878e4d486afef1f4e3367dc7b40839ae58ce6e6`; starting head `77b51d9ffe96c9e2fd4e8c9e30e443dbce0ade65`, tree `9610d8452da5982bfeab0a2cdf86c56a99a58b1e`.

All required commands passed. Following the brief's “If all passed: commit:a1-4” condition, the three bot/test paths were committed with the missed reach goal explicitly disclosed in the body: **`9482eab2ef11143f7b21b4cc06a7dc10af5fe341`**, tree **`d3ce0b9060eb71b48f13cbdc30edbd4c1607436b`**. The runner confirmed a clean assigned worktree afterward. This commit records the attempt; it does not claim reach completion.

Self-tests **17 passed / 0 failed**; typecheck and lint pass; fixed-12/13/14 **7 passed / 0 failed each**. Deep-50c: **1 Vitest test passed**, **100 GuardRuns**, seeds **1000–1049 × normal/easy**, **111,308 played commands**, **47,832 accepted**, **48/48 supported types tried**, **45/48 accepted**, **zero guard failures**, **zero failure ReplayFiles**. Sixty-nine runs completed 104 End Weeks; 31 ended normally after a city fall. There is no game-failure root cause, affected seed or replay to list from this sample.

Deep mode checks P1/P2/P3/P6 on its steps. P4/P5 repeat and Planning reload comparisons passed in the fixed set; this packet does not claim independent deep P4/P5 comparisons. Refusal counts describe the played executor call once and exclude the unfrozen mutation probe.

## Three targets — deep-50b before versus deep-50c after

Both samples cover the same 50 seeds, two difficulties and 104-week limit. Generator changes alter the trajectories and command counts; these are not equal-length tapes.

| Type | Before tried | Before accepted | After tried | After accepted | Result |
|---|---:|---:|---:|---:|---|
| BUILD_DEEP_SHAFT | 981 | 0 | 1,081 | 0 | Second miss — HOLD |
| PLACE_CRAFT_ORDER | 1,081 | 0 | 1,056 | 0 | Second miss — HOLD |
| CANCEL_CRAFT_ORDER | 1,043 | 0 | 1,035 | 0 | Second miss — HOLD |

Raw evidence: [deep-50b summary](C:/Users/Admin/.t3/local-drafts/a1-guard-bot/delivery/deep-50b/summary.json), [deep-50c summary](C:/Users/Admin/.t3/local-drafts/a1-guard-bot/delivery/deep-50c/summary.json), [deep-50c full runner log](C:/Users/Admin/.t3/local-drafts/a1-guard-bot/delivery/runner/deep-50c.txt).

## Attempt 2 refusal evidence

Counts include required malformed, stale-revision and Report-phase shares. A zero means the code was not observed for that type in that sample, not that it is impossible.

| Type | Code | Before count | After count |
|---|---|---:|---:|
| BUILD_DEEP_SHAFT | INVALID_COMMAND | 29 | 36 |
| BUILD_DEEP_SHAFT | STALE_COMMAND | 130 | 143 |
| BUILD_DEEP_SHAFT | RESEARCH_REQUIRED | 700 | 829 |
| BUILD_DEEP_SHAFT | INSUFFICIENT_RESOURCES | 72 | 44 |
| BUILD_DEEP_SHAFT | NOT_A_MINE | 43 | 22 |
| BUILD_DEEP_SHAFT | FORBIDDEN | 7 | 7 |
| PLACE_CRAFT_ORDER | NO_WORKSHOP | 775 | 3 |
| PLACE_CRAFT_ORDER | MISSING_INPUT | 131 | 0 |
| PLACE_CRAFT_ORDER | STALE_COMMAND | 101 | 101 |
| PLACE_CRAFT_ORDER | FORBIDDEN | 74 | 89 |
| PLACE_CRAFT_ORDER | RECIPE_UNKNOWN | 0 | 862 |
| PLACE_CRAFT_ORDER | CITY_FALLEN | 0 | 1 |
| CANCEL_CRAFT_ORDER | FORBIDDEN | 54 | 60 |
| CANCEL_CRAFT_ORDER | ORDER_UNKNOWN | 941 | 939 |
| CANCEL_CRAFT_ORDER | STALE_COMMAND | 48 | 36 |

For each of the three types, the before and after refusal sums exactly equal tried minus accepted. All nine diagnostic types were also reconciled against the deep-50c coverage counters.

| Type | After code | Count | First seed / difficulty / step | Exact first message |
|---|---|---:|---|---|
| BUILD_DEEP_SHAFT | RESEARCH_REQUIRED | 829 | 1000 / normal / 95 | Complete Deep Mining first. |
| BUILD_DEEP_SHAFT | STALE_COMMAND | 143 | 1000 / easy / 108 | The plan changed. Refresh the action before retrying. |
| BUILD_DEEP_SHAFT | INVALID_COMMAND | 36 | 1001 / normal / 571 | Unknown command or fields. |
| BUILD_DEEP_SHAFT | INSUFFICIENT_RESOURCES | 44 | 1003 / easy / 459 | Not enough resources for a Deep Shaft. |
| BUILD_DEEP_SHAFT | NOT_A_MINE | 22 | 1003 / easy / 738 | Choose an Iron Mine or Quarry. |
| BUILD_DEEP_SHAFT | FORBIDDEN | 7 | 1004 / easy / 823 | Read the report, then choose Plan next week. |
| PLACE_CRAFT_ORDER | STALE_COMMAND | 101 | 1000 / normal / 21 | STALE_COMMAND |
| PLACE_CRAFT_ORDER | RECIPE_UNKNOWN | 862 | 1000 / normal / 234 | RECIPE_UNKNOWN |
| PLACE_CRAFT_ORDER | FORBIDDEN | 89 | 1000 / normal / 538 | FORBIDDEN |
| PLACE_CRAFT_ORDER | NO_WORKSHOP | 3 | 1041 / easy / 307 | NO_WORKSHOP |
| PLACE_CRAFT_ORDER | CITY_FALLEN | 1 | 1041 / easy / 1055 | The city has fallen. Start a New Game. |
| CANCEL_CRAFT_ORDER | ORDER_UNKNOWN | 939 | 1000 / normal / 89 | ORDER_UNKNOWN |
| CANCEL_CRAFT_ORDER | STALE_COMMAND | 36 | 1000 / normal / 404 | STALE_COMMAND |
| CANCEL_CRAFT_ORDER | FORBIDDEN | 60 | 1001 / normal / 1099 | FORBIDDEN |

The three NO_WORKSHOP events all have the bot-side detail **`unknown-tile: 3`**; every other recorded workshop-detail category has count zero. The candidate used the explicit `missing-workshop` fallback when no compatible target was selected. This establishes why those three selected targets failed, without claiming that no workshop existed anywhere in every run. No valid craft placement succeeded, so cancellation had no placed order to select.

## Workshop diagnosis and changes actually made

At base `2878e4d`, [item-command.ts:49](C:/Users/Admin/.t3/worktrees/Build-Settlement/qa-g6-closeout-01/packages/simulation/src/item-command.ts:49) rejects an unknown recipe before workshop lookup. [Line 52](C:/Users/Admin/.t3/worktrees/Build-Settlement/qa-g6-closeout-01/packages/simulation/src/item-command.ts:52) returns NO_WORKSHOP when the selected building is absent, disabled, or incompatible with the recipe. **There is no staffing check in this placement gate.** Held materials and item inputs are checked at lines 56 and 60; queue and purse fee checks are at lines 65–66. [Line 75](C:/Users/Admin/.t3/worktrees/Build-Settlement/qa-g6-closeout-01/packages/simulation/src/item-command.ts:75) refuses cancellation when the selected workshop/order does not exist. These product bytes are unchanged by A1 except the previously approved core exports elsewhere.

The old bot fallback selected a compatible kind without requiring it to be enabled and otherwise fell back to the first city tile, initially `field-1` with a farm. That creates disabled-building or wrong-kind selected-workshop refusals. Deep-50b's 775 NO_WORKSHOP events did not capture the actual selected-tile category, so their exact split cannot be reconstructed from those aggregate records. Staffing cannot explain that code from the placement handler. This diagnosis distinguishes source paths from measured subcategory counts.

G03b makes [SET_RESEARCH prefer Deep Mining while incomplete](C:/Users/Admin/.t3/worktrees/Build-Settlement/qa-g6-closeout-01/packages/simulation/src/__tests__/guard-bot/commands.ts:375), removing the old affordability-conditioned diversion to other topics. The [pure shaft price check](C:/Users/Admin/.t3/worktrees/Build-Settlement/qa-g6-closeout-01/packages/simulation/src/__tests__/guard-bot/commands.ts:135) checks discounted Gold, Wood and Stone before offering a valid shaft candidate, in addition to completed research, accessible mine/quarry, positive deposit and no existing shaft. The full cost gate was already present in attempt 1; it was factored and preserved, not newly repaired. Required invalid fallback commands remain and may still report insufficient resources. The remaining 829 RESEARCH_REQUIRED refusals show that preferring research alone did not achieve the complete prerequisite chain in these trajectories. The captured aggregates do not prove which missing operating library, payment or progression prerequisite prevented every completion.

G04b adds [heldRecipeChoices](C:/Users/Admin/.t3/worktrees/Build-Settlement/qa-g6-closeout-01/packages/simulation/src/__tests__/guard-bot/commands.ts:165), checking every material count and held nonmaterial input. [workshopFocus](C:/Users/Admin/.t3/worktrees/Build-Settlement/qa-g6-closeout-01/packages/simulation/src/__tests__/guard-bot/commands.ts:176) feeds real BUILD / SET_ENABLED / SET_WORKERS preferences, with enabled compatible workshops and full staffing preferred. The [placement generator](C:/Users/Admin/.t3/worktrees/Build-Settlement/qa-g6-closeout-01/packages/simulation/src/__tests__/guard-bot/commands.ts:218) selects a legal candidate first, then an input-ready real recipe and its compatible enabled/disabled building. When no input-ready recipe exists, it keeps an explicit invalid `missing-recipe` fallback instead of naming a real recipe with absent inputs. This explains RECIPE_UNKNOWN 862 and MISSING_INPUT 0; it does not establish successful material acquisition or crafting. The remaining NO_WORKSHOP 3 selected `missing-workshop`, as recorded by the [pure refusal diagnostic](C:/Users/Admin/.t3/worktrees/Build-Settlement/qa-g6-closeout-01/packages/simulation/src/__tests__/guard-bot/run.ts:48).

Malformed/invalid shares, frozen self-test, real executor, save schema and game rules remain unchanged. No bot helper calls game RNG, writes game state, constructs a synthetic state, or manufactures an NPC. No further prerequisite-generator change is made or proposed for execution under this final-attempt brief.

## Attempt 2 game failures and scope limits

**No game failures found:** zero P1/P2/P3/P6 failures in deep-50c, zero failure ReplayFiles, zero seeds with a recorded guard failure. The fixed comparisons found zero P4/P5 failures. There is no game root fix, rule/value change or save-format change to propose. The three unaccepted types remain coverage gaps, so passing properties cannot demonstrate their successful execution paths. This report neither fixes product code nor treats ordinary refusals as defects.

## Attempt 2 timings

| Phase | Vitest tests seconds | Vitest total seconds | Runner wall seconds | Result |
|---|---:|---:|---:|---|
| fixed-12 | 13.07 | 14.76 | 17.150 | 7 passed / 0 failed |
| fixed-13 | 13.10 | 14.81 | 17.185 | 7 passed / 0 failed |
| fixed-14 | 13.36 | 15.10 | 17.438 | 7 passed / 0 failed |
| Median | 13.10 | 14.81 | 17.185 | Within 30-second budget |
| deep-50c | 1,532.67 | 1,534.41 | 1,536.831 | 1 passed / 0 failed; 100 GuardRuns |

Each fixed test retains at least four times its maximum measured duration, rounded up to ten seconds. Baseline timeouts remain 20 seconds; determinism, coverage and committed-replay checks remain 10 seconds. No timeout literal changed, so conditional fixed-15 was unnecessary and did not run. The four baselines each completed 12 weeks; all four seeded Planning reloads and the seed-1-normal repeat passed. No eligible extra open event occurred in the fixed trajectories.

Deep UTC: **2026-12-15T03:49:35.608Z → 2026-12-15T04:15:12.439Z**. Internal loop **1,532,657.655 ms**; runner wall **25 min 36.831 s**. A linear 10× wall estimate for 500 seeds with both difficulties is **15,368.310 seconds = 4 h 16 min 8.310 s**. This is an extrapolation, not measured evidence for the 500-seed task. Correction 4 item 5 retains ten separate 50-seed chunks under the existing one-hour timeout for the later A1.4 task; none ran in this attempt.

## Attempt 2 deep coverage — complete table

| Type | Tried | Accepted |
|---|---:|---:|
| BUILD | 5783 | 688 |
| REPLACE | 2948 | 730 |
| UPGRADE | 3070 | 306 |
| NPC_ACTION | 1261 | 306 |
| ANSWER_REFUSAL | 977 | 40 |
| ANSWER_SECRET | 1086 | 12 |
| SET_WORKERS | 2910 | 2462 |
| SET_ENABLED | 3011 | 2587 |
| END_WEEK | 9454 | 9005 |
| NEXT_WEEK | 9969 | 8905 |
| ENACT_LAW | 1100 | 86 |
| REPEAL_LAW | 1177 | 75 |
| CHOOSE_CARD_OPTION | 1225 | 165 |
| ASSIGN_NPC | 1189 | 157 |
| UNASSIGN_NPC | 1318 | 347 |
| MOVE_NPC_HOME | 1203 | 250 |
| ANSWER_NOTICE | 1012 | 2 |
| EXTEND_WALL | 1049 | 1 |
| SET_TRAINING | 3022 | 1781 |
| CLEAR | 1029 | 16 |
| SET_RESEARCH | 3037 | 2416 |
| BUILD_DEEP_SHAFT | 1081 | 0 |
| BUY_ITEM | 1761 | 155 |
| SELL_ITEM | 2778 | 433 |
| SELL_MATERIAL | 1270 | 16 |
| DESTROY_ITEM | 2759 | 2259 |
| EQUIP_ITEM | 2831 | 1274 |
| UNEQUIP_ITEM | 1772 | 1016 |
| USE_CONSUMABLE | 1166 | 181 |
| BUY_POTION | 1411 | 235 |
| CLAIM_STORED_ITEM | 1133 | 51 |
| PLACE_CRAFT_ORDER | 1056 | 0 |
| CANCEL_CRAFT_ORDER | 1035 | 0 |
| BUY_NPC | 1775 | 340 |
| BID_NPC | 2019 | 139 |
| WITHDRAW_BID | 1990 | 1286 |
| SELL_NPC | 1103 | 48 |
| RELEASE_NPC | 1264 | 314 |
| SET_LEVY | 3142 | 2707 |
| DONATE_MONEY | 2711 | 2154 |
| ANSWER_ROBBERY | 1018 | 56 |
| BUILD_ROOM | 2978 | 524 |
| UPGRADE_ROOM | 2838 | 464 |
| MOVE_TO_ROOM | 1171 | 184 |
| SET_ROLE | 1093 | 144 |
| BUY_FURNITURE | 2902 | 1244 |
| MOVE_FURNITURE | 1953 | 1135 |
| SELL_FURNITURE | 1891 | 1136 |
| MALFORMED | 4577 | 0 |

Only the three held supported types remain unaccepted; MALFORMED is the deliberate invalid bucket. Summary SHA-256 from bytes: **`232aff830d532e0fdf76d38d4ae93c6a500036196fd42726443b38a24ec7cd26`**, 44,727 bytes. [GREEN-REPORT.md](C:/Users/Admin/.t3/local-drafts/a1-guard-bot/delivery/GREEN-REPORT.md) records all phase exits, commit/tree and implementation byte hashes. Historical packets below are retained without overwriting their evidence or released HOLD records.

## Released attempt 1 packet — historical

### Historical title: Correction 4, six reach targets accepted, three held

## 1. Correction 4 HOLD and owner decision

**HOLD after deep-50b. Guard checks passed; the nine-type reach target is only 6/9.** BUILD_DEEP_SHAFT, PLACE_CRAFT_ORDER and CANCEL_CRAFT_ORDER remain unaccepted. Per Correction 4 item 3 and this brief's Step 6, return these misses to the owner; no further attempt or game edit follows this report.

**Recommended:** review the captured refusal gates and approve a separate, scoped bot prerequisite-planning correction before another attempt. The alternative is to defer further A1 work. This report does not waive the remaining reach target or treat ordinary refusals as game defects.

Owner Tân, 2026-12-15, verbatim: “Dạy bot 5 cách, chạy lại (Recommended)”. Binding [plan at 962b323, Correction 4](C:/Users/Admin/.t3/local-drafts/a1-guard-bot/binding-plan-962b323.md), verified SHA-256 `49ca1aa1aa4e459cf2fab49d78a49906485e512637e51692e178e50f1f3f497b`.

All requested test/check commands exited zero. Under the brief's passing-checks commit condition, the bot implementation and diagnostics were committed with all three outstanding targets disclosed in the body. This commit records progress; it does not assert that all nine targets were reached.

## Correction 4 result and provenance

Model **gpt-6.1-sol**; effort **xhigh**; date **2026-12-15**.
Base `2878e4d486afef1f4e3367dc7b40839ae58ce6e6`.
Starting head `ee22dcbc4e8149b2d156e9cdb3a793c2d24f5b65`.
New commit **`77b51d9ffe96c9e2fd4e8c9e30e443dbce0ade65`**.
New tree **`9610d8452da5982bfeab0a2cdf86c56a99a58b1e`**.
Branch `feat/a1-guard-bot`; runner confirmed three bot/test paths committed and a clean assigned worktree afterward.

Self-tests **17/17**; workspace typecheck and lint **pass**; fixed-8/9/10/11 **7/7 each**. Deep-50b: **100 runs**, seeds **1000–1049 × normal/easy**, **111,750 played commands**, **48,300 accepted**, **zero guard failures**, **zero failure ReplayFiles**. Sixty-five runs completed 104 End Weeks; 35 stopped normally after a fallen city. All 48 command types were tried and 45 were accepted at least once. The only unaccepted supported types are the three held targets above.

The deep loop checks P1/P2/P3/P6; P4/P5 repeat/reload comparisons passed in the fixed set. Deep mode does not add independent P4/P5 comparison runs. Played-command refusal diagnostics count each refusal once and exclude its unfrozen mutation probe. For every one of the nine targets, the sum of captured refusal-code counts exactly equals tried minus accepted.

## Nine targets: deep-50 before versus deep-50b after

Both samples use the same 50 seeds, both difficulties and 104-week limit. Counts differ because the generator changes the trajectories; they are not equal-length command tapes.

| Type | Before tried | Before accepted | After tried | After accepted | Reach result |
|---|---:|---:|---:|---:|---|
| ENACT_LAW | 1,101 | 0 | 1,219 | 178 | Reached |
| REPEAL_LAW | 1,165 | 0 | 1,171 | 163 | Reached |
| EXTEND_WALL | 1,209 | 0 | 1,009 | 3 | Reached |
| CLEAR | 1,106 | 0 | 1,075 | 52 | Reached |
| BUILD_DEEP_SHAFT | 1,154 | 0 | 981 | 0 | HOLD |
| PLACE_CRAFT_ORDER | 1,331 | 0 | 1,081 | 0 | HOLD |
| CANCEL_CRAFT_ORDER | 1,178 | 0 | 1,043 | 0 | HOLD |
| MOVE_TO_ROOM | 1,163 | 0 | 1,199 | 197 | Reached |
| SET_ROLE | 1,100 | 0 | 1,128 | 178 | Reached |

Raw comparison inputs: [deep-50 summary](C:/Users/Admin/.t3/local-drafts/a1-guard-bot/delivery/deep-50/summary.json), [deep-50b summary with refusal codes](C:/Users/Admin/.t3/local-drafts/a1-guard-bot/delivery/deep-50b/summary.json). The full command coverage table is also printed in [deep-50b.txt](C:/Users/Admin/.t3/local-drafts/a1-guard-bot/delivery/runner/deep-50b.txt).

## Exact refusal reasons for the three held types

These are actual codes/messages from the played executor calls, not predicted reasons. Steps are one-based command indices. The recorded run limit of 104 weeks is not the game week at that step. Invalid shape/revision and Report-phase cases remain in the counts as required; they are not new game bugs.

| Type | Refusal code | Count | First seed / difficulty / step | Exact first message |
|---|---|---:|---|---|
| BUILD_DEEP_SHAFT | INVALID_COMMAND | 29 | 1000 / normal / 150 | Unknown command or fields. |
| BUILD_DEEP_SHAFT | STALE_COMMAND | 130 | 1000 / normal / 368 | The plan changed. Refresh the action before retrying. |
| BUILD_DEEP_SHAFT | RESEARCH_REQUIRED | 700 | 1000 / normal / 374 | Complete Deep Mining first. |
| BUILD_DEEP_SHAFT | INSUFFICIENT_RESOURCES | 72 | 1000 / normal / 418 | Not enough resources for a Deep Shaft. |
| BUILD_DEEP_SHAFT | NOT_A_MINE | 43 | 1000 / normal / 731 | Choose an Iron Mine or Quarry. |
| BUILD_DEEP_SHAFT | FORBIDDEN | 7 | 1004 / normal / 763 | Read the report, then choose Plan next week. |
| PLACE_CRAFT_ORDER | NO_WORKSHOP | 775 | 1000 / normal / 78 | NO_WORKSHOP |
| PLACE_CRAFT_ORDER | MISSING_INPUT | 131 | 1000 / normal / 479 | MISSING_INPUT |
| PLACE_CRAFT_ORDER | STALE_COMMAND | 101 | 1000 / normal / 861 | STALE_COMMAND |
| PLACE_CRAFT_ORDER | FORBIDDEN | 74 | 1001 / easy / 783 | FORBIDDEN |
| CANCEL_CRAFT_ORDER | FORBIDDEN | 54 | 1000 / normal / 100 | FORBIDDEN |
| CANCEL_CRAFT_ORDER | ORDER_UNKNOWN | 941 | 1000 / normal / 362 | ORDER_UNKNOWN |
| CANCEL_CRAFT_ORDER | STALE_COMMAND | 48 | 1000 / normal / 384 | STALE_COMMAND |

**BUILD_DEEP_SHAFT:** base [tile-trial-apply.ts:133](C:/Users/Admin/.t3/worktrees/Build-Settlement/qa-g6-closeout-01/packages/simulation/src/tile-trial-apply.ts:133) refuses incomplete research. Lines 134–137 check the mine/deposit/shaft, and lines 140–141 check Gold/Wood/Stone. Thus the 72 resource refusals did reach a completed-research, valid mine/deposit branch, but could not fund its cost. The counter does not retain individual resource balances, so it cannot prove which resource was missing. The complete shaft eligibility query is present at [commands.ts:134](C:/Users/Admin/.t3/worktrees/Build-Settlement/qa-g6-closeout-01/packages/simulation/src/__tests__/guard-bot/commands.ts:134). No shaft was accepted; availability at steps where this type was not selected was not retained. Further bot planning could examine and preserve the joint prerequisites through real commands, without altering the game's research, deposits or prices.

**PLACE_CRAFT_ORDER:** base [item-command.ts:52](C:/Users/Admin/.t3/worktrees/Build-Settlement/qa-g6-closeout-01/packages/simulation/src/item-command.ts:52) checks the selected enabled compatible workshop; lines 56 and 60 check material/held-item inputs. The selected commands hit NO_WORKSHOP 775 times and MISSING_INPUT 131 times. These codes identify the rejection gate, not a claim that every workshop or every recipe was unavailable globally. The new [craft candidate query](C:/Users/Admin/.t3/worktrees/Build-Settlement/qa-g6-closeout-01/packages/simulation/src/__tests__/guard-bot/commands.ts:162) selects a legal combination only when its workshop, inputs, fee and queue space already coexist. A further scoped bot correction would have to establish that combination through real acquisition/construction commands. No game crafting rule or price change is indicated by these normal refusals.

**CANCEL_CRAFT_ORDER:** base [item-command.ts:75](C:/Users/Admin/.t3/worktrees/Build-Settlement/qa-g6-closeout-01/packages/simulation/src/item-command.ts:75) requires an existing order/index. No order was ever successfully placed in either deep sample, and fresh games start with empty queues. ORDER_UNKNOWN 941 times is therefore a dependent reach miss. No independent cancellation-handler fix is proposed; first reaching a real placed order remains the prerequisite.

All referenced product lines are unchanged at base `2878e4d`. Bot source links refer to commit `77b51d9f`. The normal refusals are not failures of P1–P6. No second implementation or third reach attempt was made after this result.

## Game failure list

| Distinct root cause | Property / failing step | Seeds hit | Failure ReplayFile | Smallest product fix / files | Rule, value or save-format change |
|---|---|---:|---|---|---|
| None observed | None | 0 / 50 | None; replayFiles is empty | None proposed | None |

There is no observed game failure to fix under Decision 10. The three remaining bot reach misses return to owner review under Correction 4 item 3. No product file changed in this turn; the two standing core exports from Correction 2 remain the only product change versus the original base.

## Correction 4 timings

| Phase | Vitest tests | Vitest total | Runner wall | Test result / child exit / runner exit |
|---|---:|---:|---:|---|
| run:reach-self | 1.67 s | 3.47 s | 6.056 s | 17 passed / 0 / 0 |
| run:reach-typecheck | — | — | 38.265 s | All workspaces pass; Svelte 0 errors, 0 warnings / 0 / 0 |
| run:reach-lint | — | — | 17.042 s | Pass / 0 / 0 |
| run:fixed-8 | 13.92 s | 15.61 s | 18.010 s | 7 passed / 0 / 0 |
| run:fixed-9 | 12.89 s | 14.55 s | 16.860 s | 7 passed / 0 / 0 |
| run:fixed-10 | 12.91 s | 14.59 s | 17.020 s | 7 passed / 0 / 0 |
| Median of three | **12.91 s** | **14.59 s** | **17.020 s** | **Within 30 s** |
| run:fixed-11, final limits | 12.86 s | 14.52 s | 16.882 s | 7 passed / 0 / 0 |
| run:deep-50b | 1,219.94 s | 1,221.68 s | **1,224.038 s** | 1 passed (100 GuardRuns) / 0 / 0 |
| commit:a1-3 | — | — | 0.590 s | Git add 0; git commit 0; runner 0 |

Deep UTC: 2026-12-15T03:06:35.718Z → 2026-12-15T03:26:59.756Z. Wall time **20 min 24.038 s**. Internal loop time **1,219,929.4715 ms**. The full deep environment was `GUARD_BOT_SEEDS=50`, `GUARD_BOT_WEEKS=104`, `GUARD_BOT_OUT=C:/Users/Admin/.t3/local-drafts/a1-guard-bot/delivery/deep-50b`; first seed 1000 is confirmed by the summary.

Fixed samples retain four 12-week baselines, four seeded Planning reloads and one seed 1 normal P4 repeat. No eligible open card/robbery/refusal appeared in these short trajectories, so the permitted extra reload was not added. The all-48-tried assertion passed in all four fixed executions. Exact command coverage and refusal counters are equal across fixed-8/9/10/11, excluding timing fields.

Final fixed limits use four times each maximum per-test time in fixed-8/9/10, rounded up to ten seconds. The four baseline tests are 20 s each; P4, coverage and committed replays are 10 s each. Fixed-2-easy was reduced from 30 s to 20 s to match that measured rule, followed by fixed-11. The one-hour deep limit was not changed, per Correction 4 item 5; no 500-seed chunk was launched.

Raw logs and code-byte inventory are linked in [GREEN-REPORT.md](C:/Users/Admin/.t3/local-drafts/a1-guard-bot/delivery/GREEN-REPORT.md). No runner failure or retry occurred. The normal bug-list/reach HOLD is recorded here; no new runner HOLD.txt was written.

## Released Correction 3 packet — historical

Everything below preserves the prior bug-list HOLD, released by Correction 4. Its then-pending G01–G05 proposals were implemented in this turn. Its old deep-timeout concern is superseded by Correction 4 item 5: ten 50-seed chunks for A1.4, with the one-hour limit unchanged. Old status and byte hashes below are historical, not the latest result.

### Historical Correction 3 HOLD and review decisions

**HOLD at Task A1.2's bug-list review (plan Step 4; this brief's Step 5), Decision 10. No game bug was found.** The timing HOLD was explicitly released by owner Tân, 2026-12-15: “Thu nhỏ bộ cố định (Recommended)”, recorded in [Correction 3](C:/Users/Admin/.t3/local-drafts/a1-guard-bot/binding-plan-cd002a4.md). Its verified SHA-256 is `54c10d31ab54dc67c0015d0d4ba8a81fdd020abcd045e17010229f51364c3dbd`.

Recommend reviewing the generator proposals below before authorizing any generator edit. They change test exploration only; none is implemented. The alternative is to retain the measured generator and carry its nine acceptance gaps explicitly into review. A1.4, its 500-seed run, full gates, push and review have not started.

The deep test's unchanged 3,600-second timeout also needs a decision before A1.4: this 50-seed sample implies 5,960 seconds for the plan's four-times-measured rule, while the requested 500-seed workload is estimated at over four hours. The current limit was retained because this brief explicitly required the deep block unchanged. Recommend setting the later deep-test limit from the approved workload and measured pilot before launching A1.4; do not claim the current one-hour limit covers that workload.

### Historical Correction 3 result and provenance

Model: gpt-6.1-sol; effort: xhigh. Date: 2026-12-15.
Base: `2878e4d486afef1f4e3367dc7b40839ae58ce6e6`.
A1.1: `d1068e418fa9718883eba9bf99c16e29a634b0f6` (unchanged).
A1.2: **`ee22dcbc4e8149b2d156e9cdb3a793c2d24f5b65`**, tree **`2f9d2fec7acc019ade506fcb4a398385a6ca3d05`**.
Branch: `feat/a1-guard-bot`; assigned worktree retained, clean after the runner commit.

All requested executions passed. Fixed phases fixed-4 through fixed-7 each passed 7/7. Deep mode passed its test and completed 100 runs across seeds 1000–1049, normal/easy, up to 104 weeks: **124,596 played commands, 55,746 accepted, zero guard failures, zero failure ReplayFiles**. Ninety-two runs completed 104 End Weeks; eight ended normally after a city fall. These are normal stops, not bugs: 1021 easy at week 51; 1027 easy 46; 1032 normal 51; 1033 normal 100; 1035 easy 97; 1038 easy 52; 1039 easy 85; 1045 easy 59. The generated post-fall probe was refused without a reported property failure.

P1/P2/P3/P6 were checked during the deep run. P4/P5 evidence comes from the fixed-set repeat/reload comparisons; the unchanged deep block does not add independent P4/P5 comparison runs. All executed comparisons passed.

### Confirmed game root causes

| Root cause | Property / failing step | Seeds hit | Replay path | Smallest root fix / files | Rule, value or save-format change |
|---|---|---:|---|---|---|
| None observed | None | 0 of 50 deep seeds; 0 of 2 fixed seeds | None; replayFiles is empty | None proposed | None |

There is no game-bug fix allowlist to approve from this sample. Acceptance gaps below are reported separately from property failures and do not establish a game defect.

### Historical Correction 3 timings and extrapolation

| Phase | Vitest tests | Vitest total | Runner wall | Tests / exit |
|---|---:|---:|---:|---|
| run:fixed-4 | 17.01 s | 18.87 s | 21.535 s | 7 passed / 0 |
| run:fixed-5 | 19.05 s | 20.98 s | 23.367 s | 7 passed / 0 |
| run:fixed-6 | 17.38 s | 19.39 s | 21.712 s | 7 passed / 0 |
| Median of required three | **17.38 s** | **19.39 s** | **21.712 s** | **Within 30 s** |
| run:fixed-7, final timeouts | 17.00 s | 19.17 s | 21.697 s | 7 passed / 0 |
| run:deep-50 | 1,489.83 s | 1,491.84 s | **1,494.293 s** | 1 passed / 0 |

Deep phase UTC: 2026-12-15T02:17:06.486Z → 2026-12-15T02:42:00.779Z. Runner wall: **24 min 54.293 s**. A linear 10× extrapolation to 500 seeds × both difficulties × 104 weeks is **14,942.930 s = 4 h 9 min 2.930 s**. This is an estimate from this machine/workload, not a 500-seed result. The bot's internal deep-loop measurement was 1,489,817.6257 ms.

Fixed checkpoints: seeded reloads at seed 1 normal step 95, seed 1 easy 84, seed 2 normal/easy 26; the sole extra reload is the first eligible open event, seed 2 easy robbery step 106. Each sample has four baselines, five reloads and one seed 1 normal P4 repeat. All baselines completed 12 weeks. All 48 types were tried; fixed coverage counts are identical in fixed-4/5/6/7.

Raw evidence: [deep summary](C:/Users/Admin/.t3/local-drafts/a1-guard-bot/delivery/deep-50/summary.json), [deep runner log](C:/Users/Admin/.t3/local-drafts/a1-guard-bot/delivery/runner/deep-50.txt), [final fixed summary](C:/Users/Admin/.t3/local-drafts/a1-guard-bot/delivery/fixed-7/summary.json), [GREEN report](C:/Users/Admin/.t3/local-drafts/a1-guard-bot/delivery/GREEN-REPORT.md).

### Historical Correction 3 acceptance gaps and proposals

Nine of 48 supported types were never accepted in the deep run; 39 were accepted. Every supported type was tried at least once. Counts describe 100 runs / 50 distinct seeds. Exact seeds on which each type was tried are not retained; no game-property failure hit any seed.

Game file:line references below are unchanged at base `2878e4d`. Generator references are in the new A1.1 file at `d1068e4`, not at the base. No proposed change below changes a game rule, value, content or save format. Proposed generator changes require a correction and fresh checks; none was made in this turn.

Source aliases: TA = `packages/simulation/src/tile-trial-apply.ts`; IC = `packages/simulation/src/item-command.ts`; MC = `packages/simulation/src/mansion-command.ts`; WN = `packages/simulation/src/world-npc.ts`; LAW = `packages/core/src/trial/law.ts`; BOT = `packages/simulation/src/__tests__/guard-bot/commands.ts`. See [base source inventory](C:/Users/Admin/.t3/local-drafts/a1-guard-bot/STEP0-COMMAND-INVENTORY.md) and [current generator](C:/Users/Admin/.t3/worktrees/Build-Settlement/qa-g6-closeout-01/packages/simulation/src/__tests__/guard-bot/commands.ts).

| Type | Tried / accepted | Reason and evidence | Proposed smallest generator change |
|---|---:|---|---|
| ENACT_LAW | 1,101 / 0 | LAW:75–115 requires an operating town hall, available vote/slot/cooldown, valid affordable lobbying and a passing vote. BOT always supplies `lobby: {}`; natural-vote success is not assured. The precise refusal at each attempt was not retained, so a universal VOTE_SHORT or TOWN_HALL_CLOSED diagnosis is not proved. | G01: choose legal law/lobby combinations through the pure `previewLawVote` query when one exists; include its real prerequisites in `ready`, preserving 3/1 type weights and 80/20 plausible/malformed selection. Change BOT only. |
| REPEAL_LAW | 1,165 / 0 | TA:44–50 requires an active law. New games start with none and ENACT_LAW never succeeded in this sample, so no legal active-law target was created. | Reach a real enactment through G01; the existing active-law target selection needs no independent fix. |
| EXTEND_WALL | 1,209 / 0 | TA:88–100 requires the ring-specific enabled, fully staffed building and Gold/Wood/Iron/Stone. BOT's readiness check tests only ring/building presence. Counts do not identify which staffing/resource check refused each attempt. | G02: model the complete wall prerequisites in `ready`; within BUILD and SET_WORKERS field choices, prefer a missing eligible prerequisite building and its full legal staffing when affordable. Keep all setup as real commands, retain invalid attempts and the approved type weights. BOT only. |
| CLEAR | 1,106 / 0 | Core `trial/society.ts:56–71` starts ring 1 cleared and later rings wild/locked. No wall extension succeeded. BOT:178–180 finds no accessible wild plot and falls back to ring-2 `field-3`; TA:119/123–124 rejects a locked/nonwild target. This is a dependent reachability gap. | Reach a real extension through G02. Existing accessible-wild selection can then exercise CLEAR; no state construction or independent CLEAR fix is proposed. |
| BUILD_DEEP_SHAFT | 1,154 / 0 | TA:132–144 requires completed Deep Mining, an ore/rock mine/quarry, remaining deposit, no existing shaft and discounted resources. BOT:183 selects any mine/quarry, while readiness checks only completed research. The exact missing prerequisite per attempt is unknown. | G03: filter candidates by the complete plot/deposit/shaft/cost checks; improve prerequisite field choices for research and construction. No direct resource or research writes. BOT only. |
| PLACE_CRAFT_ORDER | 1,331 / 0 | IC:48–71 requires an enabled compatible workshop, all material/item inputs, fee and queue space. BOT's recipe choice checks workshop kind but not all these prerequisites. Exact refusal codes were not retained. | G04: choose an enabled workshop plus a recipe with present inputs, capacity and affordable fee, including the correct held instance ID; derive readiness from the same pure predicates. Use real acquisition of inputs. BOT only. |
| CANCEL_CRAFT_ORDER | 1,178 / 0 | IC:72–84 requires an existing queued order. New games have no order, and PLACE_CRAFT_ORDER never succeeded, so there was no queue to cancel. | Reach a real order through G04; keep the existing actual-order index selection. No independent cancellation fix is proposed. |
| MOVE_TO_ROOM | 1,163 / 0 | MC:97–104 requires a Mansion resident. BOT:113 and its acquisition fields exclude estate-1 whenever the fixed estate-2 hall exists; MOVE_NPC_HOME therefore never creates a Mansion resident. WN:20–24/35–40 supports a real Mansion admission using roomId. This is a generator reachability defect, not a game refusal defect. | G05: after buying an NPC through the real market, allow a legal MOVE_NPC_HOME candidate to estate-1 with an eligible live room, using pure capacity checks. Then select legal room moves. Preserve acquisition roster proof; never hand-make an NPC. BOT only. |
| SET_ROLE | 1,100 / 0 | MC:77–96 / core `mansion/rules.ts:74–104` requires a Mansion resident and role/contract/capacity constraints. G05's missing admission leaves no eligible resident; random role choice also does not prefilter those constraints. | G05 admission, then choose among roles permitted by pure `mansionRoleRefusal`. BOT only; game rules and contract values unchanged. |

For ENACT_LAW, EXTEND_WALL, BUILD_DEEP_SHAFT and PLACE_CRAFT_ORDER, the table gives verified rejection predicates and observed generator omissions, not a proved per-attempt diagnosis. The unchanged deep block retains aggregate coverage and per-run results, not successful-run command tapes, before-states or refusal codes. A future diagnostic addition could retain refusal-code counts and the first prerequisite summary per unaccepted type, without consuming game RNG. That proposal is not implemented here.

### Historical Correction 3 deep-run coverage table

These are played-command counts from the completed deep summary, not diagnostic refusal reruns. Malformed payloads with a recognized type remain in that type's row; MALFORMED counts unclassifiable command types. All 48 supported types were tried, 39 accepted and nine never accepted.

| Command | Tried | Accepted |
|---|---:|---:|
| BUILD | 6,564 | 541 |
| REPLACE | 3,323 | 445 |
| UPGRADE | 3,290 | 472 |
| NPC_ACTION | 1,478 | 488 |
| ANSWER_REFUSAL | 1,193 | 67 |
| ANSWER_SECRET | 1,223 | 35 |
| SET_WORKERS | 3,310 | 2,501 |
| SET_ENABLED | 3,321 | 2,829 |
| END_WEEK | 10,587 | 10,109 |
| NEXT_WEEK | 11,259 | 10,009 |
| ENACT_LAW | 1,101 | 0 |
| REPEAL_LAW | 1,165 | 0 |
| CHOOSE_CARD_OPTION | 1,258 | 122 |
| ASSIGN_NPC | 1,464 | 372 |
| UNASSIGN_NPC | 1,642 | 574 |
| MOVE_NPC_HOME | 1,577 | 537 |
| ANSWER_NOTICE | 1,176 | 43 |
| EXTEND_WALL | 1,209 | 0 |
| SET_TRAINING | 3,418 | 1,963 |
| CLEAR | 1,106 | 0 |
| SET_RESEARCH | 3,450 | 2,840 |
| BUILD_DEEP_SHAFT | 1,154 | 0 |
| BUY_ITEM | 2,418 | 781 |
| SELL_ITEM | 3,021 | 1,595 |
| SELL_MATERIAL | 1,314 | 80 |
| DESTROY_ITEM | 2,963 | 2,382 |
| EQUIP_ITEM | 3,033 | 1,403 |
| UNEQUIP_ITEM | 1,971 | 1,136 |
| USE_CONSUMABLE | 1,124 | 20 |
| BUY_POTION | 1,160 | 36 |
| CLAIM_STORED_ITEM | 1,216 | 52 |
| PLACE_CRAFT_ORDER | 1,331 | 0 |
| CANCEL_CRAFT_ORDER | 1,178 | 0 |
| BUY_NPC | 1,938 | 614 |
| BID_NPC | 2,042 | 377 |
| WITHDRAW_BID | 1,982 | 1,128 |
| SELL_NPC | 1,248 | 142 |
| RELEASE_NPC | 1,569 | 546 |
| SET_LEVY | 3,393 | 2,876 |
| DONATE_MONEY | 3,207 | 2,679 |
| ANSWER_ROBBERY | 1,292 | 159 |
| BUILD_ROOM | 3,281 | 512 |
| UPGRADE_ROOM | 3,318 | 449 |
| MOVE_TO_ROOM | 1,163 | 0 |
| SET_ROLE | 1,100 | 0 |
| BUY_FURNITURE | 3,120 | 1,697 |
| MOVE_FURNITURE | 2,460 | 1,534 |
| SELL_FURNITURE | 2,447 | 1,601 |
| MALFORMED | 5,039 | 0 |
| Total | 124,596 | 55,746 |

No generator proposal, product change, additional test execution, push, PR, merge or A1.4 work follows this bug-list HOLD. The old timing miss below is preserved as released history.

## Historical first timing HOLD — released by Correction 3

Everything below is the preserved pre-Correction-3 report. Its old pending decision, stop status, uncommitted-file statement and missing-deep statement are historical; the current status, commit and completed deep result above supersede them.

### Historical owner decision: revise the fixed-set size

**Recommended:** keep this HOLD, approve a smaller number of weeks in Decision 7, then measure the revised fixed set three times before the 50-seed deep run. Preserve the eight seed/difficulty combinations, all six properties, Planning reload checks, and the assertion that all 48 types are tried. A replacement week count has not been measured; this report does not claim one will meet the budget.

The other option is to defer A1.2. Raising the 30-second budget, weakening checks, removing a failing seed, or changing game performance is outside the approved plan.

Authority: [binding plan, Task A1.2 Step 2](C:/Users/Admin/.t3/local-drafts/a1-guard-bot/binding-plan-c19cc9e.md:132): “If the median is over 30 s, HOLD with numbers (the plan sets fewer weeks or seeds; never a looser check).” The measured median is **121.89 seconds**, 91.89 seconds above budget and 4.063 times the budget. This explicit gate stops progress before Step 3. No new runner failure or anti-loop failure caused this HOLD.

### Historical result and tested scope

Model: gpt-6.1-sol; effort: xhigh. Date: 2026-12-15.

Base: `2878e4d486afef1f4e3367dc7b40839ae58ce6e6`.
Bot commit: `d1068e418fa9718883eba9bf99c16e29a634b0f6`.
Committed tree: `87c9283bc91aa10320c8ed8d5134ab89f2d1aaf3`.
Branch: `feat/a1-guard-bot`.
Worktree: `C:/Users/Admin/.t3/worktrees/Build-Settlement/qa-g6-closeout-01`.

**No game-property failure was found in the work executed here.** The frozen self-tests passed 17/17. Each of three fixed-set executions passed 12/12. There are zero confirmed root-cause entries, zero failing seeds in the measured fixed set, and zero failure ReplayFiles. No game root fix is proposed, and no rule, value, content or save-format change was made.

This is a partial bug-list delivery: the required 50-seed deep run has not run because the preceding timing gate requires HOLD. Zero observed failures in the fixed set does not establish zero failures in the deep set.

Each fixed execution uses seeds 1–4, normal/easy, 26 weeks; P4 repeats seeds 1 and 2 normal. Recorded samples 2 and 3 each contain 27 successful run records: eight baselines, 17 Planning reload continuations, and two P4 repeats. Every baseline completed 26 weeks; none fell. Baselines played 2,539 commands, with 1,148 accepted; all 27 records together played 8,578 commands. Ordinary refusal diagnostics are additional unfrozen executions of the same commands and are not counted as played steps or coverage.

### Historical three fixed-set timings

| Runner phase | Vitest tests | Vitest total | Runner wall | Tests | Exit |
|---|---:|---:|---:|---|---:|
| run:fixed-1 | 169.16 s | 172.80 s | 179.420 s | 12 passed / 0 failed | 0 |
| run:fixed-2 | 119.85 s | 127.43 s | 131.194 s | 12 passed / 0 failed | 0 |
| run:fixed-3 | 121.89 s | 124.94 s | 129.232 s | 12 passed / 0 failed | 0 |
| Median | **121.89 s** | **127.43 s** | **131.194 s** | 36 passed / 0 failed | — |

Runner wall is phase UTC end minus phase UTC start, including runner overhead. Both tests-only and total-process interpretations exceed the 30-second limit.

The first run's console summary was absent from its retained stdout; its test count and duration remain in [fixed-1.txt](C:/Users/Admin/.t3/local-drafts/a1-guard-bot/delivery/runner/fixed-1.txt). Before sample 2, reporting changed to direct stdout plus an external JSON summary, without changing workload or assertions. Before sample 3, fixed-test timeouts were set from sample 2 at four times measured duration, rounded up to ten seconds; test registration changed to individual cases to allow distinct timeouts. Seeds, weeks, commands, assertions and check counts stayed the same.

Raw evidence: [sample 2 summary](C:/Users/Admin/.t3/local-drafts/a1-guard-bot/delivery/fixed-2/summary.json), [sample 3 summary](C:/Users/Admin/.t3/local-drafts/a1-guard-bot/delivery/fixed-3/summary.json), [sample 2 log](C:/Users/Admin/.t3/local-drafts/a1-guard-bot/delivery/runner/fixed-2.txt), [sample 3 log](C:/Users/Admin/.t3/local-drafts/a1-guard-bot/delivery/runner/fixed-3.txt).

### Historical deep run and extrapolation

`run:deep-50` / `red:deep-50`: **not started**. Seeds tested in deep mode: 0. Deep wall time: N/A. A 500-seed extrapolation: N/A; no measured deep duration exists, and extrapolating a fixed set with additional P4/P5 executions would not measure the requested workload. Deep-mode timeout remains provisional and unmeasured. `commit:a1-2` was not started; the new fixed/deep test file remains uncommitted pending the timing correction.

### Historical reload coverage

All eight baselines received a seeded Planning reload. Additional checkpoints were card: seed 1 normal step 330, seed 1 easy step 315, seed 2 normal step 180; robbery: seed 2 easy step 115, seed 3 easy step 238, seed 4 normal/easy step 235; refusal: seed 2 easy step 320, seed 3 easy step 304. No open notice checkpoint was recorded. No Report reload was attempted. Every executed P4/P5 comparison passed.

### Historical types never accepted: limits and prerequisites

Fourteen types had zero accepted commands in both recorded samples. The table below gives the prerequisite explaining why a trial can be refused, pinned to unchanged game code at base `2878e4d`. The bot retains counts, not each refusal's code or the full before-state, so an exact per-attempt refusal reason is **not established** unless separately stated. These are coverage gaps, not confirmed game defects; no replay or root fix is assigned to them.

All paths below are under `packages/simulation/src/` unless noted. The full base inventory is [STEP0-COMMAND-INVENTORY.md](C:/Users/Admin/.t3/local-drafts/a1-guard-bot/STEP0-COMMAND-INVENTORY.md).

| Type | Prerequisite / explanation of coverage limit at the base |
|---|---|
| ANSWER_SECRET | `npc-secret-command.ts:11–49`: owned NPC with a revealed, unanswered secret; no such successful answer was demonstrated. |
| ENACT_LAW | `tile-trial-apply.ts:30–43`, core `trial/law.ts:70–115`: operating town hall, available vote/slot and a passing vote. The generator sends an empty lobby; this is legal only when the natural vote passes. Exact refusal codes were not captured. |
| REPEAL_LAW | `tile-trial-apply.ts:44–50`: an active law. No ENACT_LAW command succeeded in these baselines. |
| ANSWER_NOTICE | `household-week.ts:106–181`: an existing notice and matching choice. The Planning trace recorded no open notice, so no notice-specific reload was available. |
| EXTEND_WALL | `tile-trial-apply.ts:88–100`: ring prerequisite building enabled and fully staffed, plus city resources. No extension succeeded; the precise missing condition was not recorded. |
| CLEAR | `tile-trial-apply.ts:111–131`: accessible wild outside plot, valid workforce and clearing resources. No wall extension succeeded; the exact plot/refusal history was not retained. |
| BUILD_DEEP_SHAFT | `tile-trial-apply.ts:132–144`: completed Deep Mining, a nonexhausted mine/quarry deposit, no shaft and resources. These conditions were not demonstrated together. |
| USE_CONSUMABLE | `item-command.ts:109–119`: an owned heal potion. Neither potion purchase nor a craft order succeeded in these samples; the exact inventory at each attempt was not retained. |
| BUY_POTION | `item-command.ts:88–93`: enabled hospital/drug-store, personal Money, capacity; a hospital also needs full staffing, Gold upkeep and Herbs. The exact missing condition was not retained. |
| CLAIM_STORED_ITEM | `item-command.ts:100–102`: a stored item and destination capacity. Per-attempt storage contents were not retained. |
| PLACE_CRAFT_ORDER | `item-command.ts:48–71`: compatible enabled workshop, recipe inputs, personal fee and queue space. The exact missing condition was not retained. |
| CANCEL_CRAFT_ORDER | `item-command.ts:72–84`: an existing queued order. No craft order was successfully placed in the baselines. |
| MOVE_TO_ROOM | `mansion-command.ts:97–104`: an existing Mansion resident and eligible room. The generator prefers non-Mansion homes for acquisition and home moves; no resident room move succeeded. |
| SET_ROLE | `mansion-command.ts:77–96`: Mansion resident, valid contract, role capacity and suite constraints. The same resident-coverage limit applies; the precise refusal history was not retained. |

### Historical fixed-set coverage table

Counts are for the eight fixed baselines in one sample, not the sum across repeated measurements or diagnostic/refusal reruns. Samples 2 and 3 have exactly equal tables. Every supported type was tried at least once; 34 of 48 types were accepted at least once. The MALFORMED bucket covers commands whose type cannot be classified; malformed payloads retaining a recognized type contribute to that type's row.

| Command | Tried | Accepted |
|---|---:|---:|
| BUILD | 152 | 21 |
| REPLACE | 95 | 17 |
| UPGRADE | 88 | 24 |
| NPC_ACTION | 43 | 13 |
| ANSWER_REFUSAL | 35 | 2 |
| ANSWER_SECRET | 27 | 0 |
| SET_WORKERS | 73 | 55 |
| SET_ENABLED | 64 | 52 |
| END_WEEK | 217 | 208 |
| NEXT_WEEK | 217 | 200 |
| ENACT_LAW | 24 | 0 |
| REPEAL_LAW | 21 | 0 |
| CHOOSE_CARD_OPTION | 22 | 3 |
| ASSIGN_NPC | 24 | 6 |
| UNASSIGN_NPC | 41 | 11 |
| MOVE_NPC_HOME | 34 | 11 |
| ANSWER_NOTICE | 29 | 0 |
| EXTEND_WALL | 14 | 0 |
| SET_TRAINING | 69 | 40 |
| CLEAR | 29 | 0 |
| SET_RESEARCH | 64 | 60 |
| BUILD_DEEP_SHAFT | 25 | 0 |
| BUY_ITEM | 40 | 11 |
| SELL_ITEM | 47 | 34 |
| SELL_MATERIAL | 31 | 3 |
| DESTROY_ITEM | 43 | 31 |
| EQUIP_ITEM | 40 | 14 |
| UNEQUIP_ITEM | 24 | 9 |
| USE_CONSUMABLE | 29 | 0 |
| BUY_POTION | 27 | 0 |
| CLAIM_STORED_ITEM | 36 | 0 |
| PLACE_CRAFT_ORDER | 35 | 0 |
| CANCEL_CRAFT_ORDER | 36 | 0 |
| BUY_NPC | 39 | 17 |
| BID_NPC | 37 | 16 |
| WITHDRAW_BID | 40 | 19 |
| SELL_NPC | 24 | 5 |
| RELEASE_NPC | 30 | 13 |
| SET_LEVY | 74 | 62 |
| DONATE_MONEY | 65 | 55 |
| ANSWER_ROBBERY | 26 | 6 |
| BUILD_ROOM | 60 | 24 |
| UPGRADE_ROOM | 58 | 15 |
| MOVE_TO_ROOM | 33 | 0 |
| SET_ROLE | 27 | 0 |
| BUY_FURNITURE | 53 | 37 |
| MOVE_FURNITURE | 43 | 26 |
| SELL_FURNITURE | 37 | 28 |
| MALFORMED | 98 | 0 |
| Total | 2,539 | 1,148 |

### Historical preserved state

Task A1.1 is committed locally. Task A1.2 is held before deep execution and commit. No product edit beyond Correction 2's two core exports; no push, PR or merge. The accepted RED self-test remains byte-identical. Prior HOLD 1 and HOLD 2 release records remain unchanged in the runner folder. No active test or smoke run remains. The assigned worktree is retained with the uncommitted fixed/deep test and all local evidence; no storage cleanup was performed.

# Mansion R3.4 Correction 14 attribution

**HOLD, perf fix round 1 of 2.**

Owner Tân, verbatim, “Đo nguyên nhân trước”. Correction 14 plan SHA-256 `657e3b75851bcf5352ea39beb6babbd3d1bce017a152bfedc98a8b6fa70dd841`. [Binding plan](../../../binding-plan-fb57e14.md)

- Base `ac47c9cb9957e37a8e0cb2466b54fbf79a8c57fb`, tree `1b9a6b1a892f188400379539a1806c31b90dc0d7`. Candidate `a47773e4ca7f01e3e61f3f33512e227d4e281361`, tree `dffc95743124881560bb4133089cd6cb5143d4f0`, clean on `feat/mansion-needs`.
- The [unprofiled Correction 13 HOLD](../R3-PERF-HOLD.md) is the acceptance result. Normal exceeded its pooled median, block median and pooled p95 limits. Easy exceeded its pooled median limit. Isolated `runMansionWeek` passed at 0.0046 ms in each difficulty.
- This round recorded attribution at that exact head. Gates 1–7, full smoke and push remain pending the performance decision.

## Attribution decision

The largest profile shifts sit in shared validation and clone stacks. Normal moves `hasWeeklyKeys` self time by -0.6554 ms and `isWorldNpcList` inclusive time by +7.1418 ms. Easy moves those NPC-list inclusive samples by -9.8735 ms. On Easy the `structuredClone` wrapper loses 6.8198 ms of self samples while its shared caller `executeWorldNpcCityCommand` gains 6.3576 ms of self samples and loses 0.2633 ms inclusive. Wrapper visibility and inlining can change which frame carries those samples. The exact same clone payloads, row counts and event branches support interpreting these as shared-path or sampling shifts.

Measured R3 work includes `mansionTerms` at +0.0189 ms Normal and +0.0209 ms Easy inclusive, `runMansionWeek` at +0.0062 and +0.0114 ms inclusive, and `isMansionState` at +0.0461 and -0.0170 ms inclusive. The recorded R3 additions implement role pricing, renewal-aware eligibility, needs or room effects. The roster comparison runs 100 times on each side and the closing rebuild runs zero times. The tiny second penalty calculation is the existing `needsWeek` return value. The work trace and sampled costs do not identify an avoidable R3 change for the paired miss.

The Normal profile had a shorter head p95 (120.4462 → 104.1189 ms) and similar GC overlap (13/20 → 14/20 tail dispatches, mean overlap 3.3849 → 3.0996 ms). The separate allocation estimate rises from 37.55 MB to 37.71 MB per dispatch (+0.44%). The largest allocation sites on both sides are shared NPC Life and descriptor validation. The positive p95 delta from the unprofiled run remains unattributed. Correction 14 item 3/4 therefore returns HOLD at the same code head.

## Method and original artifacts

Each CPU side has 16 alternating AB/BA blocks with a matched A/A control and 24 dispatches per side per block. V8 sampled at a requested 500 µs interval. Each cohort prepared 24 fixture clones before starting the sampler and checked output digests after stopping it. Every profiled dispatch returned the same result digest as its side of the original unprofiled run. The profiler, cohort scheduling, GC observer and retained cohort results can change the timing and allocation lifetime. Use these numbers for attribution. The Correction 8 calculation and input series are preserved in the original HOLD.

Both portable codecs decoded the exact R2 100-NPC v15 save for each difficulty. The environment log records tool and fixture hashes, top processes, CPU, free listeners 4173/4174 and keep-awake for the run. [Environment and exit codes](profile-first-environment.txt) | [Runner](profile-end-week.mjs) | [Normal fixture](../perf/fixtures/normal-full-mansion-v15.json) | [Easy fixture](../perf/fixtures/easy-full-mansion-v15.json) | [CPU samples and raw profile filenames](run-first/dispatch-samples.json) | [CPU profiles and full function table](run-first/profile-summary.json)

## Paired CPU profile

Milliseconds. Self time is sampled at the leaf. Inclusive time includes descendants of each function, so nested rows overlap. Function shifts are ranked by absolute delta. Sampled GC and main-thread CPU are distinct measurements.

| Difficulty | Side | n | Mean wall | Wall median | Wall p95 | Mean sampled GC | Main-thread CPU mean |
|---|---|---:|---:|---:|---:|---:|---:|
| Normal | base | 384 | 83.2627 | 78.6947 | 120.4462 | 1.6861 | 82.0208 |
| Normal | head | 384 | 80.1439 | 76.7400 | 104.1189 | 1.6024 | 78.6120 |
| Normal | aa1 | 384 | 81.5264 | 77.5345 | 106.7926 | 1.5588 | 79.9271 |
| Normal | aa2 | 384 | 80.7912 | 74.6226 | 110.8634 | 1.5631 | 79.0990 |
| Easy | base | 384 | 77.3353 | 75.4975 | 93.3559 | 1.5177 | 75.9219 |
| Easy | head | 384 | 76.1712 | 74.9895 | 86.5493 | 1.5452 | 74.0833 |
| Easy | aa1 | 384 | 77.4061 | 74.9117 | 94.0492 | 1.5616 | 75.3516 |
| Easy | aa2 | 384 | 78.7388 | 75.7352 | 100.9349 | 1.5427 | 76.7370 |

### Normal self time

| Function | Base | Head | Head minus base | A2 minus A1 |
|---|---:|---:|---:|---:|
| `hasWeeklyKeys @ packages/core/src/domain/canonical-state.ts` | 12.3345 | 11.6791 | -0.6554 | -0.4079 |
| `(anonymous in hasWeeklyKeys) @ packages/core/src/domain/canonical-state.ts` | 3.6900 | 3.1148 | -0.5752 | +0.5097 |
| `(anonymous in runNpcLifeWeek) @ packages/simulation/src/npc-life-week.ts` | 0.3008 | 0.7173 | +0.4165 | -0.3102 |
| `outsidePlot @ packages/core/src/trial/outside.ts` | 2.2236 | 1.8148 | -0.4088 | -0.0152 |
| `(anonymous in isDataRecord) @ packages/core/src/domain/canonical-state.ts` | 8.7254 | 8.3502 | -0.3752 | -0.0510 |
| `readDenseArray @ packages/core/src/world/arrays.ts` | 6.3979 | 6.1092 | -0.2887 | -0.2681 |
| `runNpcLifeWeek @ packages/simulation/src/npc-life-week.ts` | 0.0464 | 0.3331 | +0.2867 | -0.0232 |
| `isDataRecord @ packages/core/src/domain/canonical-state.ts` | 12.3385 | 12.0633 | -0.2752 | -0.1767 |

### Normal inclusive time

| Function | Base | Head | Head minus base | A2 minus A1 |
|---|---:|---:|---:|---:|
| `isWorldNpcList @ packages/core/src/world/npc.ts` | 4.0907 | 11.2324 | +7.1418 | +0.0329 |
| `hasWeeklyKeys @ packages/core/src/domain/canonical-state.ts` | 36.5023 | 33.5996 | -2.9026 | +0.2631 |
| `(anonymous in isLiveCharacterLifeSessionState) @ packages/core/src/character/validate.ts` | 7.1558 | 5.0982 | -2.0576 | -0.2222 |
| `hasCharacterLifeProfiles @ packages/core/src/character/validate.ts` | 0.5333 | 2.5736 | +2.0403 | +0.0951 |
| `isLiveCharacterLifeSessionState @ packages/core/src/character/validate.ts` | 49.6672 | 47.7764 | -1.8909 | -0.4627 |
| `validNpcList @ packages/core/src/world/npc.ts` | 42.4542 | 40.5961 | -1.8581 | -0.3527 |
| `(anonymous in hasCharacterLifeProfiles) @ packages/core/src/character/validate.ts` | 0.5093 | 2.0566 | +1.5472 | +0.0964 |
| `isNpcHousehold @ packages/core/src/world/npc-household.ts` | 5.0656 | 3.8394 | -1.2261 | -0.2097 |

### Easy self time

| Function | Base | Head | Head minus base | A2 minus A1 |
|---|---:|---:|---:|---:|
| `structuredClone @ node:internal/worker/js_transferable` | 11.6552 | 4.8354 | -6.8198 | +0.0684 |
| `executeWorldNpcCityCommand @ packages/simulation/src/world-npc.ts` | 0.0357 | 6.3933 | +6.3576 | +0.0051 |
| `createSocietyState @ packages/core/src/trial/society.ts` | 0.1914 | 1.1060 | +0.9146 | +0.0168 |
| `(anonymous in hasWeeklyKeys) @ packages/core/src/domain/canonical-state.ts` | 3.8062 | 3.2995 | -0.5066 | +0.0831 |
| `readDenseArray @ packages/core/src/world/arrays.ts` | 5.9508 | 5.7321 | -0.2188 | +0.0813 |
| `(anonymous in isNpcLife) @ packages/core/src/world/npc-life.ts` | 0.9720 | 0.7890 | -0.1830 | +0.0150 |
| `stat @ packages/core/src/world/npc.ts` | 1.0027 | 0.8279 | -0.1748 | +0.0374 |
| `isDataRecord @ packages/core/src/domain/canonical-state.ts` | 11.4152 | 11.5719 | +0.1568 | +0.1814 |

### Easy inclusive time

| Function | Base | Head | Head minus base | A2 minus A1 |
|---|---:|---:|---:|---:|
| `isWorldNpcList @ packages/core/src/world/npc.ts` | 9.8735 | 0.0000 | -9.8735 | +0.2080 |
| `structuredClone @ node:internal/worker/js_transferable` | 11.8327 | 4.9833 | -6.8495 | +0.0960 |
| `validNpcList @ packages/core/src/world/npc.ts` | 39.7716 | 38.7410 | -1.0306 | +0.7218 |
| `isLiveCharacterLifeSessionState @ packages/core/src/character/validate.ts` | 46.3922 | 45.5665 | -0.8257 | +0.9129 |
| `isNpcLife @ packages/core/src/world/npc-life.ts` | 22.8684 | 22.2497 | -0.6187 | +0.4999 |
| `hasWeeklyKeys @ packages/core/src/domain/canonical-state.ts` | 34.8303 | 34.2655 | -0.5648 | +0.5362 |
| `(anonymous in hasWeeklyKeys) @ packages/core/src/domain/canonical-state.ts` | 3.8062 | 3.2995 | -0.5066 | +0.0831 |
| `(anonymous in isLiveCharacterLifeSessionState) @ packages/core/src/character/validate.ts` | 7.1810 | 6.7478 | -0.4331 | +0.2388 |

## Normal p95 tail

The p95 rows include the top 20 of each 384-dispatch distribution, using the nearest-rank cutoff. GC duration is the overlap between Node performance GC entries and dispatch windows, with the stack profiler's GC totals shown above. The shared base-p95 cutoff gives a second view using one absolute threshold. All times are in milliseconds.

| Side | p95 | p95 tail n | GC overlaps | Mean GC overlap in tail | Mean GC overlap below p95 | Mean tail wall | Mean tail thread CPU | At or above base p95 |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| base | 120.4462 | 20 | 13 | 3.3849 | 1.4362 | 136.8130 | 133.5500 | 20 |
| head | 104.1189 | 20 | 14 | 3.0996 | 1.3606 | 120.2714 | 118.7500 | 7 |
| aa1 | 106.7926 | 20 | 13 | 1.7340 | 1.4043 | 123.5585 | 120.4000 | 11 |
| aa2 | 110.8634 | 20 | 10 | 1.4961 | 1.4434 | 125.2598 | 122.6500 | 9 |

Sampled allocation below comes from a separate Normal pass with the same cohorts, a 32,768-byte sampling interval and objects collected by minor and major GC included. The bytes estimate V8 allocations attributed to dispatch stacks over the full cohort. The CPU-run per-dispatch heap deltas in the raw file are net retained bytes. Heap samples are cohort-level and GC overlap is per dispatch. [Raw GC events](run-first/gc-events.json) | [Individual tail samples, GC kinds, and allocation totals](normal-tail-summary.json) | [Raw heap profile index](allocation-first/dispatch-samples.json) | [Derivation](derive-attribution.mjs)

| Side | Sampled V8 allocation bytes per dispatch | Top sampled allocation sites (bytes per dispatch) |
|---|---:|---|
| base | 37,548,734 | `isNpcLife @ packages/core/src/world/npc-life.ts` 10,267,026, `getOwnPropertyDescriptor @ ` 9,283,000, `hasWeeklyKeys @ packages/core/src/domain/canonical-state.ts` 5,509,319 |
| head | 37,712,656 | `isNpcLife @ packages/core/src/world/npc-life.ts` 10,260,889, `getOwnPropertyDescriptor @ ` 9,268,052, `hasWeeklyKeys @ packages/core/src/domain/canonical-state.ts` 5,448,610 |
| aa1 | 37,589,273 | `isNpcLife @ packages/core/src/world/npc-life.ts` 10,216,091, `getOwnPropertyDescriptor @ ` 9,249,926, `hasWeeklyKeys @ packages/core/src/domain/canonical-state.ts` 5,611,876 |
| aa2 | 37,616,178 | `isNpcLife @ packages/core/src/world/npc-life.ts` 10,229,226, `getOwnPropertyDescriptor @ ` 9,266,436, `hasWeeklyKeys @ packages/core/src/domain/canonical-state.ts` 5,631,401 |

The sampler emitted one unresolvable node reference on base, four on head, five on A1 and four on A2. These entries and byte totals remain in the raw profiles and derivation, with their attribution left unassigned.

## Same-work evidence

The ordered clone trace compared the actual site, array row count, JSON byte length and per-call payload SHA-256 for every in-dispatch structured clone. These are serialized payload sizes. The 100 NPC Life clones are included.

| Difficulty | Clone calls per side | Serialized payload bytes per side | Ordered per-call trace SHA-256 |
|---|---:|---:|---|
| Normal | 116 | 473,794 | `de9ba9590ac07ad0c37d1e31512b5ac05fba480bd71da413f669c5de2f89db20` |
| Easy | 116 | 473,786 | `bfc3bbfb46b26c25bbdae05342af22fffba8f8cb554295e14d22d4fc02e3f4b4` |

| Per dispatch, same for Normal and Easy | Base | Head |
|---|---:|---:|
| Live Character Life validations | 3 | 3 |
| NPC rows validated | 400 | 400 |
| NPC profile rows validated | 300 | 300 |
| Player/profile validations | 3 | 3 |
| Mansion state checks | 14 | 14 |
| Mansion structure checks | 30 | 30 |
| Room row validations | 186 | 186 |
| Mansion occupant rows in cap validation | 120 | 120 |
| NPC Life rows | 100 | 100 |
| Household rows | 100 | 100 |
| Contracts decremented | 100 | 100 |
| Birthdays | 2 | 2 |
| Crime preparation | 1 | 1 |
| Crime resolution | 1 | 1 |
| Crime event | 0 | 0 |
| Robbery draw | 0 | 0 |
| Paid homes | 3 | 3 |
| Opening terms room rows | 9 | 9 |
| Opening terms roster rows | 100 | 100 |
| Role fits priced | 25 | 30 |
| Closing roster role comparisons | 100 | 100 |
| Closing terms rebuilds | 0 | 0 |
| Shared active-role predicate calls | 30 | 180 |
| Intimate rows supplying Lust Points | 0 | 5 |
| Needs updates | 0 | 1 |
| Stress penalty calculator calls | 0 | 2 |

Both fixtures had 75 tiles, 100 NPCs, 30 Mansion residents and nine rooms. Both sides paid identical wages and upkeep, advanced 100 contracts, recorded two birthdays and zero exhausted or recovered NPCs, produced zero crime events, robbery draws, departures, renewal notices, unpaid contracts, acquisition stock/lots, or crisis cards. The precise branch coverage and ordered clone rows retain the underlying counts and per-call SHA-256. [Work summary](work-summary.json) | [Normal work and exact output diff](run-first/normal-work.json) | [Easy work and exact output diff](run-first/easy-work.json) | [Normal base coverage](run-first/normal-base-coverage.json) | [Normal head coverage](run-first/normal-head-coverage.json) | [Easy base coverage](run-first/easy-base-coverage.json) | [Easy head coverage](run-first/easy-head-coverage.json)

## Gameplay differences on both fixtures

- **Needs and stress.** The fixture starts at week 101 with Player stress 20, arousal 0, lust 0 and grace ending at week 9. R3 applies relief and closes with stress 0 and arousal 0. The six new report leaves show stress 20 → 0, arousal 0 → 0, lust 0, requirement 1, 10 Lust Points and grace inactive. One Fucktoy, three Concubines and one Wife supply 1, 6 and 3 points respectively. Tavern and high-affection relief are inactive.
- **Order targets.** The opening penalty is 0. Security target and result are 15 and 25 on both sides. Crime target and result are 0 and 5. Concubine Authority raises the Mansion contribution 7 → 12 and the Authority target and result 47 → 52. No crime-related branch or additional roster work is triggered. The trace shows the two calls to `stressPenalty`, for opening Order and the existing `needsWeek` return.
- **Roles and rooms.** The original nine room rows and one hundred roster rows are still priced once. R3 prices five additional role fits, derives the Wife bonus from the Level-3 Master Suite and applies it to staff terms. Paid Comfort is 42 → 54 at need 30. The paid/plain role formulas also feed fatal mitigation and Treasury protection. The fatal and robbery branches stay inactive in these fixtures. Suite and Dungeon add Player relief. The Dungeon changes obedience, fear and resentment by +2 each on the same five role holders. The existing five Bedroom stress and affection updates remain equal. Three Concubines add +3 to reported regeneration, 1 → 4, and the Player stays capped at 100 HP. The Wife save and death-proof branches are inactive. The renewal-aware role check now runs for 120 already-validated occupant rows and 30 closing-week role reads, in addition to the 30 opening-role reads.
- **Output accounting.** Each fixture has 28 changed leaves: 15 NPC Dungeon fields, one Player stress field, one regeneration field, three Authority leaves, one Comfort leaf, one Mansion Authority leaf and six needs report fields. Paid upkeep remains 3229 milli on Normal and 2635 milli on Easy. [Normal output trace](run-first/normal-work.json) | [Easy output trace](run-first/easy-work.json)


## Evidence limitations

The optional paid/plain term-value dump failed twice in its standalone harness (missing benchmark reference, then missing API binding) and stopped. The gameplay accounting uses the captured reports, exact branch counts and code paths. Quantitative paid/plain fatal and safe-amount intermediates remain unverified.

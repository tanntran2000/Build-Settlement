# D2 allowlist and base pins

All source coordinates are at 2d606fadaad33a3de147bddddb2e682a2e7ff289. Base text excerpts are retained verbatim with line numbers in SOURCE-PINS.json. “After” means proposed expected behavior; no failing test was executed and no new seeded literal/hash is represented as measured.

## Exact plan product allowlist

| Path | Current text / location | Before → after and authority |
|---|---|---|
| packages/core/src/condition/rules.ts | :5 freshCondition; :10 conditionFromBody; :20 wearLevel; :24 meanWear | Construction/read helpers only → applyWearWeek/addMark/harassmentPercent/hornyBand; plan:94–100,182–214. |
| packages/core/src/ntr/rules.ts | :21 `home?.building?.typeId === 'retainers-hall' && bond >= NPC_NTR.gate.bondMin`; :48–57 planNtrEvent | Bond-only Hall gate → Hall&&(bond>=40||strayed); protect affection>80 except selected allowed Encounter lane while consuming five plan draws. Snapshot owner decision4. |
| packages/core/src/world/npc.ts | :90–91 rejects any planned when Mansion or bond<40 | Same Mansion refusal; low bond accepted only with strayed. Runtime and save validator agree; plan Decision7. |
| packages/core/src/interaction/types.ts | :26 last optional report field ntr | Add body? with nullable npcId and harassment/warn/permanent/exposed. D2 never emits exposed; Decision8. |
| packages/simulation/src/npc-body-week.ts | New; no base file | Own body-step sequence and plain rows; no command/screen/data additions. |
| packages/simulation/src/npc-ntr-week.ts | :63 outcome; :78–86 Encounter; :159–160 floor; :166 step; :173 local cityGain; :182 outcome; :200–201 planner | Track actual harassment/Encounter in one tally, add load without extra existing draws, share Corruption cap, non-raising tier floor, support silent outcome inputs. |
| packages/simulation/src/npc-interaction-week.ts | :11 input; :86 NTR; :89–91 empty report/build; :99 freeze ntr | Optional worked, tally→NTR→body→route cleanup; include/freeze body; preserve action reset after it. |
| packages/simulation/src/npc-bonds-week.ts | :25–26 chosen intent/tie; :44 seekPlayer candidate; :48 score/id sort | Keep old selection/draws; merge loyal/asks priority candidates, cap3, skip open notices, deduplicate. |
| packages/simulation/src/npc-interaction-command.ts | :57 existing XP roll; :70 base body; :73–75 reserved/extra draw; :80 forced history | Add2/3 load beside successful actual acts; one independent mark for successful force including Date; no new legacy draw. |
| packages/simulation/src/character-life-command.ts | :99 inline buildItemWeekContext(opening); :153 interaction call | Prepare one opening context/work snapshot, pass worked; never repeat skip RNG or derive work from the closing recovered/rest-cleared NPC. |
| packages/ui/src/report-letters.ts | :287–292 Map<string,…>/add(string,…); :313 ntr rows; :321 sorted groups | Accept body rows, nullable Household id/name; one household harassment group; per-NPC warn/permanent; empty omitted. SoloWeekReport.svelte:159–162 already renders generic groups, so no Svelte edit needed. |

No extra product path is necessary. core/src/index.ts:79 already wildcard-exports condition/rules. All numbers already exist in npc-condition.json and npc-ntr.json; no data, schema, migration, price, item, dependency, command or architecture change is required.

## Test paths in the explicit allowlist

| Path under packages/ unless stated | Why present; base pin / planned change |
|---|---|
| simulation/src/__tests__/npc-body-week.test.ts | New D2.1/D2.2 RED file, including alias/overflow/old-stream tests. |
| simulation/src/__tests__/npc-horny-week.test.ts | New D2.3 RED file; all five owner choices stay visible as released assertions. |
| simulation/src/__tests__/npc-body-balance.test.ts | New D2.4 seeded10/50% wear evidence tests. |
| simulation/src/__tests__/guard-bot/properties.ts | :90 independent validCondition; :144 old bond-only planned predicate; :157 condition oracle. Keep oracle, change gate to permit strayed and add production isNpcCondition check as plan:220 requires. |
| ui/src/__tests__/report-letters.test.ts | Existing file; add body aggregation/grouping/omission/freeze/read-only rows; old rows stay exact. |
| simulation/src/__tests__/npc-interaction-consent.test.ts | :119–137 completed() constructs full expected session; :151 Intimacy; :277/:280 forced Date/Intimacy. Add expected load2/3 and one forced mark only; no unrelated consent/force values change. |
| simulation/src/__tests__/npc-ntr-c14.test.ts | :86–95 C15_F1 full forced-Hand expected state misses new load/mark; add exactly those fields. :214–226 legacy trace stays exact. |
| simulation/src/__tests__/npc-intents.test.ts | :73 N005 empty requests; :125 N019 null notice/empty requests. New horny priority adds request despite Rest intent. Other request order pins are reviewed below. |
| simulation/src/__tests__/npc-interaction-week.test.ts | :44 W004 full request-accept expected session lacks load2; update only load. Add body report omission/freezing cases beside W032:139–140. |
| simulation/src/__tests__/npc-ntr-week.test.ts | Existing NTR scalar/report/body assertions retained; extend with tally/load and no-draw-regression cases. E2A_STREAMS:229–236 and C16_REGULAR_STREAM:348–358 remain exact. |
| simulation/src/__tests__/npc-ntr-hooks.test.ts | :277–295 successful body paths/extras remain exact in old fields; add condition/load/forced-mark assertions, keep existing extra positions1/2. |
| simulation/src/__tests__/npc-ntr-behaviour.test.ts | :87–102 old tier-loss vector remains exact for non-strayed cases. Add strayed below-gate/no-raising-floor and observer timing cases; old visibility/post output/caps not loosened. |
| simulation/src/__tests__/npc-bonds-week.test.ts | Existing direct bond tests remain unchanged; extend alias/weekly read-order checks to include new condition writes and horny priority without changing bond draws. |
| simulation/src/__tests__/npc-interaction-simple.test.ts | :390–470 existing100-NPC replay/timing entry point; unchanged deterministic/median thresholds, extend workload only when released. Old order-rest thresholds remain unchanged. |
| tests/e2e/npc-actions.spec.ts | :115 Arousal90 expired request and :129–134 exact Letters rows are hot pins; preserve old rows, add emitted body rows only where the actual fixture produces them. Add explicit no-report self-relief/history test, using a fixed fixture. |
| tests/e2e/npc-bonds.spec.ts | :73–74 high-affection/Arousal100 request fixture; :200–218 exact closing groups and requests/unasked. Add horny priority/current-vs-closing Arousal proof; do not blindly replace eight headings or warning strings. |
| tests/e2e/npc-ntr.spec.ts | :293–307 History counters/recent20; :342–350 NTR Letters, :365 successful forced Date. Add silent stray history/counter, no warning/card, plain body report rows; preserve existing Body history tab. |
| tests/e2e/npc-ntr.helpers.ts | :28–55 fixture, :146–162 body fixture; add seeded D2 fixture helpers/expected body rows for actual command-based state. Do not change imported save shape or tab labels. |
| tests/e2e/npc-sheet.spec.ts | :49–58 report fixture has opening working post Stress96; :132 exact Stress80/Exhausted import; :184–204 History. Add opening-work/post-exhaustion harassment and History regressions. Imported static Stress80 remains exact. |

These are the 19 test paths accompanying the 11 plan product paths. Some paths need only additional regression assertions, not an existing expected-value change; including them does not authorize changing a currently stable pin. No generated fixture change is anticipated.

## Existing assertion changes and precise controls

| Location and actual current assertion/text | Proposed after / rule |
|---|---|
| npc-intents.test.ts:73 `r.result` = {requests:[],unasked:[]} while Rest/Stress92 remain | {requests:[n.character.id],unasked:[]}; keep Rest and92. Loyal100-Arousal NPC gains a priority request, plan:209–210. This standalone intent test does not run body/self-relief. |
| npc-intents.test.ts:125 notice null and report.requests [] at Arousal80,affection40,workingfalse | notice request and report.requests [id]; Rest intent remains. asks band is not gated by the old winning-intent score. |
| npc-interaction-consent.test.ts:119–137 completed helper returns state with no condition change | Add load old+2 for each actual Intimacy, +1 when existing extra succeeds; if forced, append exactly one mark from new stream. Dates add no load. Reuse the existing extra outcome, not a second draw. Plan:189–190. |
| npc-interaction-consent.test.ts:151,C012 and :277–280,C038/C039 compare whole states through completed() | Preserve XP/stat/history/body expectations; add the same independent load/forced-mark expected fields. Do not derive expected state by calling the product body helper. |
| npc-ntr-c14.test.ts:92–95 expected Hand body append and full result equality | Additionally expected.condition.parts.hand.load old+2 and one mark. Current ntr.planned/choice null and affection35 etc remain exact. Forced mark seeded literal is not measured here; release with exact controlled new-stream fixture or independently calculated expected row. |
| npc-interaction-week.test.ts:44 W004 full `a` toStrictEqual(e) after accepted ass request | Add e.npcs[0].condition.parts.ass.load +=2; no mark for voluntary request; no extra exists for ass. |
| guard-bot/properties.ts:144 `home !== 'retainers-hall' || floor(mean) < bondMin` rejects planned | `home !== 'retainers-hall' || (floor(mean) < bondMin && !ntr.strayed)`; keep all other conditions unchanged; additionally call isNpcCondition without deleting independent validCondition. |
| npc-ntr-week.test.ts:229–236 old salt call array and cursor equality; :348–358 regular3 positions | No changed legacy expected value. Extend traces with *separate* new salt expectations, retain the old trace exactly for the same old event cases. |
| npc-ntr-behaviour.test.ts:102 old loss vector [[80,60],[79,60],[79,60],[78,59],[40,0],[41,59],[0,59],[39,60],[80,60]] | Keep this vector; add strayed below-gate rows proving no affection rise. Existing non-strayed cases never exercised the bug. |
| npc-intents.test.ts:118–119 and interaction-week.test.ts:38 request order [ids1,ids4,ids2], unasked[ids3,ids0,ids5] | Preserve for these fixtures: all horny candidates are asks at affection50; their relative scores already give that order. D2 does not justify changing stable order. Add a mixed-band fixture separately. |
| interaction-week.test.ts:121,133 Mansion high-Arousal requests/roles | Preserve ordinary Mansion seekPlayer requests/role reads. Mansion exemption applies to the *new* horny rule; it does not delete existing normal romance behavior. |
| interaction-week.test.ts:139–140 empty reports and Object.isFrozen arrays | Preserve old inputs' result when body empty; add exact body-only report and row/array freezing tests. |
| npc-interaction-consent.test.ts:261 posted Date expects Stress42 and exact interaction rows | This real End Week now supplies worked. If its fixed harassment seed hits, after is45 (Mind~49) with one Household body row/counter/mark as drawn; if it misses,42/old rows remain exact. Record the actual fixed-seed branch in the Orchestrator's dry run before changing any literal. Do not universally add3. |
| npc-interaction-consent.test.ts:268 recovered posted NPC Stress76 | Keep76: it was not working at opening, so new worked excludes it despite later recovery. |
| npc-bonds-week.test.ts:99 B021 posted NPC two weeks Stress[40,38] | Candidate affected only if opening eligible fixed seed hits one week; after values must include exactly the new body's Stress delta and ensuing legacy intent effects. First derive from independent per-step snapshot, not a blanket+3. Dry run required. Direct life-step B019/B020 are unaffected. |
| tests/e2e/npc-actions.spec.ts:133 exact two NPC listitem arrays | This fixture has no posts and affection60, so old rows remain exact unless a new body threshold is deliberately seeded. The new priority does not replace chosen intent. Add separate harassment Household/warn/permanent fixture to avoid weakening the arrays. |
| tests/e2e/npc-bonds.spec.ts:206–210 count8, headings names, exact prefixes | Current report fixture has no everyday worked posts by default. Keep exact pins if no new body row. A loyal body relief changes persisted arousal/counter but emits no row; do not add a ninth group just for it. |
| tests/e2e/npc-sheet.spec.ts:132 `80 of 100, Exhausted` | Static imported sheet remains80/Exhausted. New End Week case uses opening96 working fixture: life can exhaust before body, but opening worked still allows a hit. Do not use closing working=false to suppress it. |
| tests/e2e/npc-ntr.spec.ts:293–307 existing Body-history/History expectations | Static fixture unchanged. New harassment counters print harassed-mouth etc; self-relief/strayed totals print as history labels; new dated stray entry remains within recent20. Existing per-part body counters remain hidden from History as before. |
| ui/report-letters.ts:287 map/string add and :313 ntr loop | Body npcId null→name Household, never Unknown NPC; named warn/permanent under original NPC name. Render via current generic report groups. reportLetters' other office letters/stamps do not change. |

Conditional pin changes above are explicitly *not released as arbitrary new literals*. Step0 cannot know an unexecuted seeded branch with the evidence strength required by LAW-07. TEST-PLAN gives controlled fixtures and expected values; the Orchestrator's authorized dry run resolves actual existing-seed failures. An unrelated failure remains outside the release.

## Frozen fixtures, hashes, replay and persistence

| Scope / source pin | Classification and reason |
|---|---|
| catalog-golden.test.ts:5 golden loaded; fixtures/make-catalog-golden.ts:51 End Week; p7desc-d1-path-diff.ts:31 checks life fixtures npcs[] | No NPCs in those frozen production goldens. D2 does not change version/catalog values. No regeneration, hash update or path-diff weakening authorized. |
| fixtures/p7e-e2-main-baseline.json; fixtures/p7e-e2-path-diff.ts:98–120 v18Projection and complete main-result byte comparisons | Retain immutable oracle. Upgraded baseline starts fresh/load0, has no outside active posts and only3 weeks from Arousal0. Expected new condition stays fresh in the projected controls; no stray threshold/horny crossing. A failure needs classification, not removal of condition equality or recapture at D2. |
| core generator-v16/v17/v18 snapshots; npc-figure.test.ts and npc-generator.test.ts catalog hashes | Generator/data unchanged in D2; all old figures, name/secret/rivals draws and hashes retained. No extra fixture path in allowlist. |
| simulation/replay-checkpoint.test.ts:100 NPC insertion, :121–122 buy/sell, :201–228 paused/restored checkpoint | Same persistence/revision/roster contracts. Behavioral state can evolve after an intentional End Week; replay-vs-replay equality remains. No fixed cryptographic digest is being replaced by this packet. |
| guard-bot.test.ts:28 committed replay glob; :118–152 deep seed harness | Existing committed regressions remain; old command selection and property/refusal checks remain. Only independent gate plus additional condition checking changes in properties.ts. Deep500 seeds must actually run later. |
| persistence/__tests__/character-life-save.test.ts:48,58–59; session-records.test.ts:111; session-records.ts:34/118 | Report-phase export/invalid session is rejected; saves do not store InteractionReport. Scoped search for lastReport/interactions/InteractionReport in packages/persistence returned no matches (exit1). There is no saved report payload to migrate or rewrite. |
| persistence/__tests__/upgrade-v18.test.ts:129–154 | Pending refusal, planned event, auction lot survive ingress and deterministic command replay. New load/marks appear only when actions subsequently complete. Current source-byte/codec equality remains; no old v18 fixture mutation. |
| persistence/__tests__/upgrade-v18.test.ts:167–183 |100-NPC full body/condition roundtrip and1MiB bound remain. Add coverage through new body tests for nonzero load/strayed and saved plan below bond40; no persistence product change. |
| ui/__tests__/v16-load.test.ts:62,76–93; v17-load.test.ts; v18-load.test.ts:23–74 | Current load shapes, revision and old-save immutability unchanged. They do not apply a weekly effect while loading. D1b's missed load-shape problem must not be repeated: D2 adds report body only, not a save key. |
| UI npc-actions-view/npc-bonds-view/npc-ntr-view tests | Static read-only projection pins remain. Their actual End Week fixtures are candidates for new Arousal/counter/condition values; preserve imported object keys, group rows without body, no-render-random guard and deep-freeze controls. |
| tests/e2e/character-life-navigation.helpers.ts:137 tab list; :490–643 report parser; ledger.spec.ts:84 report projection | No tab/selector rename. Existing parser's ledger/city fields remain; D2 interaction group is already tested through report helper/Letters. The helper is not in the edit allowlist because it does not currently parse interactions into a saved report. Recheck if a future release changes that assumption. |
| scripts/money-calibration.ts:96–104 and p7b-road-balance.ts:74–78 | These run End Week with acquired NPCs and answer notices. Their result counters/averages may change as authorized gameplay evolves; no hard-coded script output replacement is authorized. Rerun as evidence when requested; no script path is needed for D2 implementation. |

## Search coverage and size

SEARCH-EVIDENCE.json preserves successful, non-truncated assertion/golden/hash searches partitioned by core, persistence, simulation, UI, e2e/scripts; a full END_WEEK/runInteractionWeek search; focused e2e/high-Arousal/work/persistence checks; the old random inventory; and negative new-salt/report searches. SOURCE-PINS.json contains exact base snippets and test names. Text matches are candidates, not proof every test fails.

| Category | Estimated changed lines | Basis |
|---|---:|---|
| Product |580–780|New body orchestration ~240–330; condition helpers~80–110; NTR/load/gate~130–180; work/request/report glue~130–160. |
| New tests |1,100–1,500|Body/horny/balance/report tests plus controlled fixture setup. |
| Existing tests/e2e |270–390|Exact expected load/mark updates, guard oracle, trace/read-order and UI History/Letters extensions. |
| Fixtures |0 expected|Old goldens/snapshots immutable; new test fixtures inline. New evidence files are not product fixtures. |
| Total excluding fixtures |1,950–2,670|Recommend split D2a(D2.1–D2.2), D2b(D2.3–D2.4), each from latest approved main. If new evidence pushes either above the threshold, re-estimate before coding. |

No file outside allowlist.json has been approved for edit by this packet. A newly required path is a release clarification; a new gameplay number/scope change belongs to the owner.

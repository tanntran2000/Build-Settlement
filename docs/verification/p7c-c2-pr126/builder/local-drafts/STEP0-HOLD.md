# P7-C C2.0 Step 0 — complete preflight HOLD

## 0. Owner decisions — all options in this section

The source preflight and proposed RED contract are complete. **HOLD before RED.** Recommendations below are not approvals. The contract assumes option A for each pending decision.

**0.1 Scope additions and existing tests.** A — **Recommended:** approve the three product additions in §14 and exact existing-test edits E1–E4 in §13/JSON. B — retain the current allowlist and HOLD those behaviors. Additions cover Mansion/equipment guards and refusal advertising; test edits cover the obsolete request placeholder, neglect oracle and neutral P7-A fixture. No timeout, assertion threshold, digest, data, schema or performance change.

**0.2 Experience stream (name absent from plan).** A — **Recommended:** `npcLifeRandom(seed, 'act:<week>:<seq>:sexExp')`, gain=5+floor(draw×6) using the shipped inclusive5–10 range. Voluntary/forced/request completion at the same week/seq gets the same gain; part selects its recipient. B — consume the second draw from the consent stream instead. A isolates experience from both decision rolls. C004/C014/W004 assume A.

**0.3 Imported pending edge states.** A — **Recommended:** Accept settles the last entry as refusalAccepted, clears pending and grants trust+2 if the target exists. Missing target: no resurrection or trust write. Force on locked/missing/null-part Intimacy fails NPC_LOCKED/UNKNOWN_NPC/BAD_PART atomically. Date ignores an irrelevant saved part. End Week can always auto-Accept these states. B — tighten validators/refuse these imports, requiring a separate persistence review. A keeps the existing v16 contract. C024/C025/W012/W013 assume A.

**0.4 Attention on departed targets.** A — **Recommended:** completed attention earlier this week still counts as attention on another NPC for survivors’ jealousy; retain its report row, never process the departed NPC for weekly effects or requests. B — exclude departed targets’ entries from attention counts too. A follows Decision5’s completed-log definition and Review Focus5’s survivor restriction. Only done/forced accepted requests count as attention, following spec §7. W010/W020 assume A.

**0.5 Jealousy cap versus trait.** A — **Recommended:** base=min(10,2×other attention), then self-attention half and scaled jealous multiplier, then one truncation of the combined delta. Thus five others give10/15/20 at jealous0/50/100. B — cap the final adjusted gain at10. A follows the explicit base formula followed by the separate trait effect. W009 assumes A.

All other choices below are implementation details within the approved plan: stable factor wording/ties, error copy, C1 signed-delta rounding, no weekly random draws and unchanged outer End Week order.

## Identity, releases and limits

Builder **gpt-6.1-sol / xhigh**, 2026-12-09. Worktree `C:/Users/Admin/.t3/worktrees/Build-Settlement/qa-g6-closeout-01`, clean detached HEAD `95b4a544a229e2608cf0c3ddf414f57d860bd068`, tree `9b163c847ceaf14fd832550e6858b7b15d60b3ee`.

Binding plan SHA256 `6a27736427ee681d1119dc15ecf0b113cb22d0f11c707a4efe886960f7ac6add`; spec `385d59625d7e384cc9d880a9beb8618942f79f71d0e4f3f68b3f4e24115e2014`. Both read fully and hashes rechecked; AGENTS.md read. Main CI48094151746 and 3,765unit/185files,474smoke,154architecture are supplied by Claude, not rerun here.

Preserved, untouched records: STEP0-HOLD-1-partial.md SHA256 `e5f818ff2c5847d47a0681fcf041e253e254f557113a1a4d89341271d96c26db`; STEP0-HOLD-2-record.md `6c5b19d5e3f4cab18e2c853d099cf9a5fdbde1461e4c7ba5346dd10662644ec3`.

Owner Tân, verbatim2026-12-09: “Làm tiếp Step 0 (Recommended)” released HOLD1. “Ghi từng phần + 1 lần thử lại (Recommended)” released HOLD2 and permits one differently executed retry only after an own error changed no file. The previous oversized complete-packet command failed before process creation (os206); this released continuation replaces it with bounded section writes. No additional failed attempt or retry occurred during this continuation. HOLD1’s unchecked absent path was not retried. The launcher-lock hash error was resolved by the explicitly permitted reply-file exclusions, not repeated reads.

No product/test edit, installation, build, test, server, branch/worktree change, commit, push, PR, merge or stash. No script/runner written or executed; only plain source reads/git and evidence assembly. Every resumed path was checked before reading. Each evidence-write command is below8KB. Source references are relative to packages/ unless stated; line anchors/current text are at95b4a54. “Byte-identical” is a required future preservation contract, not a claimed test result. This local packet does not replace later exact-head evidence in git. Claude’s RED dry-run includes typecheck and real-codec fixture validation before product implementation.
## 1. Inputs, chance arithmetic and factors

| Input | Current file:line/text | Type/range and use |
| --- | --- | --- |
| affection | core/src/domain/relationship.ts:5 `affection: number`; world/npc.ts:75 `!Number.isInteger(c.relationshipToPlayer.affection)` | integer0–100; +affection for consent, +(affection+trust)/4 for force |
| attraction/trust/resentment | domain/relationship.ts:3,7,13; world/npc.ts:30 `Number.isFinite(v) && v >= 0 && v <= 100` | finite0–100; fractions allowed; consent attraction/2−resentment; force trust/4−resentment/2 |
| shame/jealousy | domain/character.ts:46 CharacterEmotions; world/npc.ts:44 REQUIRED_EMOTIONS | character.emotions fields, finite0–100, fractional allowed; consent−shame−jealousy/2; force−shame/2 |
| Lust/Stress | world/npc-life.ts:13–22,53–56 `stat = (v) => count(v) && v <= 100` | life.lust/stress safe integer0–100; consent+lust/2−stress/2; force−stress/4; not NPC character.emotions.stress |
| obedience | world/npc-household.ts:13,29,49 `stat(raw.obedience)` | household integer0–100; consent/4, force/2 |
| status | npc-household.ts:9,12,53–57 `NpcStatus` | slave/servant/lifelong; consent0/5/10; force only slave/servant |
| traits | npc-household.ts:15,30–31,50 `will` axes `{ id, strength }` | catalog preference/flaw ids, strength integer0–100; not npc.traits work-trait array |
| privacy location | npc-household.ts:11 `home: string`; mansion/rules.ts:7 `MANSION_TILE_ID = 'estate-1'`; world/npc.ts:79–85 legal beds/post | Intimacy Mansion+10/Hall−10; Date Tavern−10 regardless of home; scaled by strength |
| novelty | interaction/types.ts:14; invariants.ts:17–19 `lastActionWeek` | partial seven-action map to nonnegative safe integer; selected action equals current week−1 only |
| excluded | npc-life.ts:14 `mind: number` | Mind never enters force chance. Beauty,Arousal,familiarity,respect,fear,dependency and Player stats are not force inputs |

Current interaction/rules.ts:6–29 exports creation, budget and scaling only; chance/roll helpers are absent.

Consent = clamp(trunc(base+affection+attraction/2+lust/2+obedience/4−Stress/2−resentment−shame−jealousy/2+status+action+privacy+novelty),5,95). Base0, Date0, Intimacy−15, status0/5/10. Scaled flat trait terms truncate toward0 per Decision1; fractional stat terms stay fractional until the final sum truncation. Bands: <40 Unlikely,40–69 Uncertain,≥70 Likely.

Force = clamp(trunc(10+obedience/2+(affection+trust)/4−shame/2−resentment/2−Stress/4),5,90), same bands. Owner: “Mind không ảnh hưởng”.

Factors: signed terms actually used; omit zeros; sort descending absolute magnitude, ties in formula order; return at most3 plain-word labels. Consent order/labels: base chance,affection,attraction,Lust,obedience,Stress,resentment,shame,jealousy,service status,Intimacy,privacy,repeat action. Force: base chance,obedience,relationship,shame,resentment,Stress; relationship is grouped (affection+trust)/4. Clamp is not a factor. C003 pins complete factor arrays, including ties and fewer than3 nonzero terms.

## 2. Streams and non-shifting proof

core/src/world/npc-life.ts:28 `npcLifeRandom(seed: number, salt: string): () => number`; :29–31 hashes salt (initial2166136261,multiplier16777619) and returns a fresh `createSeededRandom((seed ^ hash ^ 0x4e504c31) >>> 0)`. No shared cursor.

Existing salts: npc-generator.ts:90–91 NPC id `npc_w<week>_<source>_<slot>`; :25 `id + ':name:' + attempt`; trial/acquisition.ts:67 `npc_w<week>_<source>_lot:rivals`. Items have independent ITEM_STREAM_SALT/mixSeed (trial/items.ts:49–51), crime its generator, home robbery its home-robbery/home-robbery-chase constants (character/purse.ts:32–35).

C2 exact decision streams: `act:<week>:<seq>:consent`, `act:<week>:<seq>:force`; floor(draw×100), success iff roll<percent. Week is attempt log.week, seq the entry index before append. ANSWER_REFUSAL reuses pending.seq and adds no point/entry. Option0.2A experience stream: `act:<week>:<seq>:sexExp`.

No weekly request/jealousy stream is needed or added: thresholds, counts and sorting are deterministic. input.seed being available does not justify a draw. C004 compares exact independently keyed outputs before/after C2 draws. Different seq means independent keyed generators, not a promise that two integer rolls never collide. C026 verifies complete reload/answer equality. Existing stream source, names and digests remain byte-identical.
## 3. Commands, Tavern, experience, Player needs and pending

simulation/src/npc-interaction-command.ts:8–9 has five simpleActions; :22–25 rejects Date/Intimacy as INVALID_COMMAND and any supplied part as BAD_PART. Extend exact-key checks: itemId for Gift only, valid required part for Intimacy only. Current :26–31 precedence is revision,Planning,pending,target,points. Preserve C1 diagnostic order. A locked consent action fails before roll/append. All preconditions precede published mutation.

character-life-command.ts:16–18,37–40,60–65 has NPC_ACTION routing, no ANSWER_REFUSAL (currently UNSUPPORTED_ACTION). Add the union/router and exact fields type,expectedRevision,choice. Accept/force answer the stored attempt, spend no fresh point and reuse seq/week.

Tavern: tile-trial-apply.ts:91–92 currently tests prerequisite type, enabled and `building.workers === buildingWorkerCap(prerequisite,building.level)`. Date uses this same predicate for Tavern. It does not use the later funded-upkeep predicate for Mansion weekly relief. data/buildings.json Tavern has maxLevel2,maxWorkers2,basic staff,cost Gold4000/Wood3000/Iron0,upkeep500; RED setup supplies resources/population and full cap staffing.

core/src/world/npc-life.ts:12 parts hand,mouth,breast,vagina,ass; its validator caps experience by level. mansion/furniture.ts:145–156 already carries experience: add gain, subtract completed tier cap, promote novice→professional→expert, cap Expert300. Caps100/200/300 are P7A data. C2 uses those semantics on the selected part; furniture keeps its lowest-part selection unchanged.

mansion/types.ts:17 PlayerNeeds is `{ lust, arousal, graceEndsWeek, trainingSkill }`. Intimacy writes player.needs.arousal−25; her life.arousal→0,life.lust+2,need.intimacy=100,Mind part0/0/0/1/2. Date affection+5,Music×2 then scaled roleplay1.5,Stress−10,Mind−1,intimacy100. Correction1 says100 means met.

interaction/invariants.ts:23–40: exact keys,≤5 dense entries,seq=index; pending matches the last refused entry’s seq,npcId,action. character/validate.ts:91–94,136 delegates to that validator and training count. Pending target existence, lock state and semantic part/null compatibility are not checked. Valid imported locked/orphan/odd-part pending states therefore must be handled without tightening the save schema (option0.3).

Refusal changes only revision, spent entry and pending. Accept trust+2,outcome refusalAccepted,pending null; no completed history. Force success applies action first, then fear+5,resentment+8×tenderness,trust−5,Mind+5; servant also affection−5 and forcedThisTerm+1. Failure resentment+12×tenderness,trust−8,obedience−5,consentLocked=true; no action effect, experience, novelty or history. Lifelong cannot be forced.

Every C2 statistic write is clamp(trunc(old+delta)). Preserve C1’s interactionDelta signed-delta semantics (rules.ts:20–29): combine scaled multipliers as integer rational factors, truncate the final delta once, then integer-clamp the write. C1 rest50→45→30/27/23 at lazy0/50/100 remains exact. Impatient50 gives delta−4,affection50→46. Imported jealousy50.5 plus a combined scaled delta1.5→1 ends51, not fractional. Source values are never rewritten simply by loading.

History current npc-interaction-command.ts:13–17: player.<action> counter, data text, newest20 lines. Add withPlayer.<part> for Intimacy and forcedByPlayer for force success. One recent line per completed action: date `You spent time together at the Tavern.`, intimacy `You shared a private moment.` Request logs request/done but completes Intimacy: player.intimacy,withPlayer.<part>,lastActionWeek.intimacy and intimacy text. No player.request/new text map. Counter overflow returns atomic EXECUTION_ERROR. Accept/refusal/failure/jealousy/neglect/expiry add no completed-action line.

## 4. Complete refusal guard surface

Exact shared error: `{success:false,error:{code:'REFUSAL_OPEN',message:'Answer the pending refusal first.'}}` (current npc-interaction-command.ts:28). Preserve each handler’s field/revision/phase precedence. Direct pending-target mutators are refused even for a no-op selection; END_WEEK is auto-Accept exception.

| Current file:line/text | Required guard / permitted case | Existing pins; new test |
| --- | --- | --- |
| npc-interaction-command.ts:28 `state.player.actions.pending` | all C1/consent actions spend a point, globally blocked while pending | simple.test.ts:365–379; C017 control |
| mansion-command.ts:47–54 Player joining | existing join guard; already-held Player skill switch/clear has no new point and is permitted | simple.test.ts:300–327; C018 control |
| mansion-command.ts:45,52 NPC training | pending target blocked including clear; another NPC allowed | mansion-training.test.ts:74,124–138; C019 |
| household-week.ts:102–131 ANSWER_NOTICE | pending target any choice blocked; any request accept blocked for point spend; another NPC’s free answer allowed | household-week.test.ts:145–159 NOTICE_MISSING/NOTICE_CHOICE/STALE; C020 |
| npc-acquisition.ts:119–142 SELL/RELEASE | pending target blocked before removal/gear/Gold; another target allowed | acquisition.test.ts:73–108 STORAGE_FULL,NOT_A_SLAVE,NO_BUILDING; C021 |
| npc-acquisition.ts:144 onward BUY/BID/WITHDRAW | new recruit/lot only, no point/pending-target mutation: ordinary gates continue | acquisition/auction tests; C022 control |
| world-npc.ts:22–55 ASSIGN/UNASSIGN/MOVE_HOME | pending target blocked; optional target context from Character Life (three-key world state has no Player log); default calls unchanged | world-npc.test.ts:61–90,homes.test.ts:188–196; C023 |
| world-npc-apply.ts:17–19 REPLACE clears post | Character Life blocks replacement affecting pending post; no lower-world schema change | world-npc.test.ts:110,character-life-command taxonomy; C027 |
| mansion-command.ts:76–90 SET_ROLE normalizes all roles | block direct target and another target’s successful command if cleanup would change pending target’s expired role | mansion-roles/intimate-roles exact ROLE_CAP,WIFE_GATE,INVALID_COMMAND; C028 |
| mansion-command.ts:20–28,92–97 MOVE_TO_ROOM | block pending target’s home/room/post mutation | mansion-command.test.ts:78–84; C029 |
| item-command.ts:72–113 EQUIP/UNEQUIP | pending NPC’s gear blocked; Player/other NPC gear allowed | item-command/item-effects SLOT_MISMATCH,KIND_MISMATCH; C030 |
| mansion-command.ts:57–75,99–123 rooms/furniture | no direct NPC record/gear mutation or point: ordinary gates including BED_IN_USE continue | mansion command/furniture tests; C031 control |
| other city/society/item/purse commands | no direct target/point: allowed; SET_ENABLED keeps saved post; USE_CONSUMABLE already forbids characterId | character-life-command taxonomy,item-command.ts:8–10,24–26,purse-command.ts:7; C031 control |
| ANSWER_REFUSAL / END_WEEK | stored attempt settlement, no extra point; existing crisis/robbery gates remain | C024–C026,W012–W013 |

Other commands enumerated: BUILD,UPGRADE,SET_WORKERS,SET_ENABLED,CLEAR,SET_RESEARCH,BUILD_DEEP_SHAFT,EXTEND_WALL,laws/cards,society SET_TRAINING target form; item BUY_ITEM,SELL_ITEM,SELL_MATERIAL,DESTROY_ITEM,USE_CONSUMABLE,BUY_POTION,CLAIM_STORED_ITEM,PLACE_CRAFT_ORDER,CANCEL_CRAFT_ORDER; purse SET_LEVY,DONATE_MONEY,ANSWER_ROBBERY. Furniture changes future room effects but not the pending NPC’s current record or force inputs. A disabled Tavern after an already-paid Date refusal does not invalidate the stored attempt; answering does not re-charge/re-check venue (C032).

Do not add normal-path validation passes/clones: end-week-checks.test.ts:42,95–110 pins `[2,1,0,0]` checks and15clones; :177 pins revision reads. These remain unchanged preservation constraints, not a performance refactor.

## 5. End Week order and insertion points

| Current file:line/expression | Order and C2 hook |
| --- | --- |
| character-life-command.ts:71–84 payNpcWages,mansionTerms,buildItemWeekContext(opening) | wages→paid-wage opening stats/context and Mansion receipt→city tick |
| tile-trial-week.ts:18 onward | operations,tax/laws/goods/society/immigration→world.week++/report→order→law promise→crime→crisis→items/storage/crafting→home upkeep→frozen report; no reordering |
| character-life-command.ts:101–118 wifeSaved | remove sacrificed Wife/profiles/equipment and handle Player health before NPC steps |
| :120–125 runNpcLifeWeek | P7-A at new absolute week/closing city Authority; lazy work delta before working transition/history |
| :126–132 runHouseholdWeek,departure settlement | P7-B notices/term gate; add forced counter≥2 and request distinction; keep filtering/gear here |
| :133–140 runInteractionWeek | after household exactly; Decision6 C2 substeps; keep C1 recovery merge |
| :135–138 recovered Set/sort/freezes | id-sorted dedup, same new-world week as P7-A; no double event |
| :141–153 household/market composition | P7-B names; interactions request/expiry ids; freezes |
| :154–157 rosterChanged,closingTerms,runMansionWeek | closing survivors/roles/furniture/training and Player needs; opening city effects/upkeep are not redone |
| :158–166 levy,robbery,drawAcquisition; :172 validation | purse uses closing terms; offers reserve survivor names; final validation |

Current npc-life-week.ts:21–35: work4/halved2 or rest−5→exhaust100/resume≤80→Arousal+floor(Lust/10)→events/birthdays. Current interaction-week.ts:11–29: capture nontraining rows→sorted rest/recovery/flag clear→log reset→omit if no actions. Preserve its C1 recovered return value (plan sketch is older).

C2 substep order across the roster: pending auto-Accept first; all rest/recovery; jealousy from completed log; neglect; expire open requests in id order; select new survivors Arousal-desc/id-asc cap3; clear locks; reset next-week log (training seq0 if held). Never clear/capture log before pending settlement and attention calculation. Attempt history uses log.week; weekly recovery uses next absolute week; report.week stays completed city week.

Existing order/shape pins: npc-life-week.test.ts:168,185–216; household-week.test.ts:35–69,163–186; mansion-needs-week.test.ts:152–197; mansion-training.test.ts:118–138; character-life-command.test.ts:101–140; simple.test.ts:251–280,329–343,470–489; end-week-checks counts; catalog-golden.test.ts:7–9. §6 maps the new paired regressions.
## 6. Cross-step matrix — every relevant later reader

Earlier steps cannot consume a later write. Tests pin that boundary without moving the outer steps. No C2 weekly substep directly converts servant status: lifelong conversion remains Planning ANSWER_NOTICE. Final validation sees all writes.

| C2 writer | Later reader(s) in the same End Week | Exact paired regression |
| --- | --- | --- |
| Planning Date/forced Date affection,Stress | next opening wages may reduce affection; opening item/Mansion context; P7-A halving/Stress transitions; P7-B hits,obedience,lifelong/term gate; Mansion later room and light-role effects | C033 affection65→70,Stress50→40 then posted P7-A+2=42 at closing Authority≥70; C034 Date70→75 opens lifelong, forced Date net70 does not; C035 false/90→Date80→posted84/false preserves existing P7-A semantics |
| Planning Intimacy Player Arousal | Mansion needsWeek reads current player.needs; robbery later does not read Arousal | C03670→45 then grace-ended Mansion before45/after80, not stale70/100 |
| Force servant counter/affection/costs | wages, P7-A affection-halving, P7-B forced term/lifelong thresholds, Mansion affection relief | C034; W016 counters1/2 at term1; W019 closing roster |
| Planning request/renew/lifelong answer household/status | wages skip lifelong; P7-A active post/training; P7-B notice/contract; Mansion active role/training/room; closing purse terms | W015 new term20/counter0; W018 remote training excluded when term ends; existing P7-B/lifelong/roles tests unchanged |
| Lazy work Stress | P7-A working/history; P7-B atStressLimit,obedience−2,stressHits increment,term gate; later rest/Mansion see current Stress | W0144/5/6 and halved2/2/3; W017 posted95 lazy100→100/exhausted,hits2→3 and term departure (base99/no hit/renewal) |
| Forced term departure | profile/gear settlement; survivor-only interaction loops; Mansion closing roles,Comfort,furniture/training,Player relief; robbery closing terms; acquisition names | W019 active Concubine leaves before lustPoints/training; storage9+two equipped cannot fit, she takes both, no partial return; W020 survivor attention policy |
| Request→renewal or lifelong, old lifelong clearing | interactions sees replaced notice before expiry/creation; roleContractEnded/npcTrainingSkill/mansionResidentRole use updated household; furniture closing variants; old lifelong cooldown suppresses reoffer | W006 term1 replaces request no penalty; W007 lifelong75/50 wins no penalty; W018 term-end trainee no gain; W028 old lifelong clears then request may appear |
| Auto-Accept trust/outcome/pending | action report captures refusalAccepted; attention ignores it, so neglect/jealousy; Mansion does not read trust; final reset | W012 trust50.5→52,no attention,accepted report; W013 departed/orphan target cannot block/reset/resurrect |
| Rest Stress/working/flag/history | dispatcher recovered union; later Mansion furniture/room adds to current Stress; no second P7-B pass; city production already used orderedRest opening | W022100→95→80/working one recovery; W023rest→unassign50→45→30; W02495→90→75→Bedroom73/working; W021 household weeks/obedience processed once |
| Jealousy emotion | no later same-End-Week P7-B/Mansion/purse gameplay reader of jealousy; final state/next Planning consent | W008–W010 exact emotion; C037 updated jealousy24 gives next consent53; later Mansion joy/hope/shame writes must not overwrite jealousy |
| weeksNeglected | no later P7-A/P7-B/Mansion gameplay reader today; final state, future profile/P7-E | W011 attention resets/increments; W027 overflow fails whole End Week atomically |
| Expiry affection/notice | new-request eligibility reads penalized affection and cleared notice; Mansion room affection then light-role80; no second household lifelong pass | W005; W02580→77 changes Player stress relief; W02642→39 then Bedroom+1→40 has no new request this week; W02950→47 may reissue at Arousal80 |
| New request notice | lock clear; Mansion active-role/training helpers treat request as active (renewal/term0 inactive); final UI/session | W001–W003 selection; W030 Concubine/trainee remain active; W025 request is not an inactive contract notice |
| consentLocked=false | no later Mansion/purse lock reader; next Planning consent/request acceptance | W004 locked-request rejection; W031 clear/reset |
| Log reset | Mansion reads trainingSkill, not log; next Planning derives5/4 points; report used old entries | W031 next-week reservation, W032 old-log report and freezes |

Source consumers: household-week.ts:62–81; mansion/rules.ts:15–25,64–65; mansion/effects.ts:110,130,162–178,221; mansion/furniture.ts:73–89,96–141 (lookup re-reads current role/training),162–177 writes; mansion-week.ts:20–42,46–64; character-life-command.ts:129–140,154–166; purse-week.ts:24–35. The Mansion terms cache keys depend on current room/role/training, not affection,Stress or jealousy. New/expired request does not end a contract; renewal does. Household role changes/departures already trigger closingTerms recomputation. No stale C2 stat should be captured in a new cache.

Mansion runs after request/jealousy thresholds; a late room affection increase intentionally affects the next week’s eligibility, not an earlier step. Existing Mansion working-recovery behavior outside ordered rest is not expanded by C2.
## 7. Requests and notice priority

core/src/world/npc-household.ts:16 already declares request; :52–57 allows slave/lifelong only null/request, while historical validation excludes request. No validator edit. simulation/src/household-week.ts:110 currently returns WRONG_NOTICE / `Request notices are not available yet.` UI HouseholdNotice.svelte:12,27–28 has choices=[] for request and neutral Request notice / Request responses are not available yet. UI bytes stay unchanged in C2; full controls are C3 (Correction1).

Current household order: existing renewal leaves at:53–56; lifelong clears/stamps cooldown at:58–60; obedience/hits/contracts at:62–68; term-end renewal at:69–77 precedes lifelong gate at:78–81. A request replaced by renewal/lifelong is not expired and loses no affection. Actual unpaid/stress/forced term reasons may still make her leave. Request alone is never the unanswered-renewal leave condition.

C2 creates requests after P7-A Arousal and household notices, after old expiry: survivors of all statuses, Arousal≥80,affection≥40,no notice; top3 Arousal-desc then id-asc. An expired request can reissue that week if affection remains≥40 (W029), with id in both arrays.

ANSWER_NOTICE optional part: request accept requires valid part,free point,unlocked NPC,no pending refusal; no consent roll, request/done entry, shared Intimacy completion. Decline costs no point/history/attention, applies−3×impatient. Renew/release request→WRONG_NOTICE. Part on a non-Intimacy answer→BAD_PART. Existing no-part renewal/lifelong behavior/copy stays.

Change household-week.ts:83 `if (household.notice) report.notices.push(character.name)` to exclude request: HouseholdReport.notices remains renewal/lifelong names; InteractionReport holds request/expiry ids. Prevent an expired request being listed as a new P7-B notice. E1/E2 replace only the C1 placeholder expectations.

## 8. Renewal and forced-term reset

household-week.ts:72 currently tests unpaidWeeks≥3 or stressHits≥3. Add forcedThisTerm≥NPC_INTERACTION.force.renewalRefusedAt (2) beside them, only at term end. One force renews,two leave; existing unanswered renewal still leaves next week. At:120–123 renew is20weeks,wage ceil(old×1.25/1000)×1000,unpaid0,stressHits0; add forcedThisTerm0. New NPCs already start0 (interaction/rules.ts:6–7). Lifelong acceptance ends the contract; it is not a new servant term.

Existing household-week.test.ts pins term1→0,unpaid2/3,hits2/3,wage1000→2000 and2000→3000,lifelong75/50,cooldown10,notice diagnostics and concurrent term ends/crisis. Keep these bytes/values; W015–W019 add the counter gate/reset and late Mansion effects.

## 9. Lazy work and whole numbers

npc-life-week.ts:21–24: halved at Authority≥70 andaffection≥70; work4 orfloor(4/2)=2, then `life.stress + (npcCityPostActive(npc) ? work : -P7A_TRIAL.stressRest)`. Add lazy1.5 scaling to work only: strength0/50/100→4/5/6,halved2/2/3; rest−5 unchanged. Integer-clamp before working/exhaustion tests.

mansion/rules.ts:24–25 checks post!=null,no training,!orderedRest; intentionally not working. Still-posted exhausted NPCs keep existing work-Stress behavior. E4 neutralizes only the P7-A fixture’s flaw strength; all original4/2/100/80 assertions remain. W014/W017 cover shipped lazy values, no substitute tuning.

## 10. Reports and byte pins

interaction/types.ts:16–18 already declares `{actions,requests:string[],expired:string[]}`; trial/types.ts:61 optional interactions. Current interaction-week.ts:26 omits by actions.length only; C2 omits iff all3arrays empty. Keep exact three-key object, log-order actions,priority-order requests,id-order expired. Freeze arrays,action rows,report,outer report. Training remains Mansion-only. Finalize pending before capture; retain historical rows for departed targets without processing them as live NPCs.

Existing pins: simple.test.ts:329–343 full report-minus-interactions/key/freeze assertions,:505–508 omission; npc-acquisition.test.ts:110–117 zero-NPC report bytes; npc-life-week.test.ts:219 onward zero-NPC full result; character-life-command.test.ts legacy and freeze contract; observation.test.ts:43–62,328–368 narrower VisibleReport keys; catalog-golden.test.ts:7–9 complete scenario. VisibleReport still omits interactions until C3; only conditional actionTypes changes. Persistent fixtures contain sessions,not live reports; new report combinations in W032 replace no fixture.

## 11. Save/ruleset

No new field,table,migration,validator,folder or ruleset. C1 v16 already covers all counters/locks/parts/outcomes/notices. trial/society.ts:20 SOCIETY_RULESET=tile-society-16; tuning.json:204 and validate.ts:321,696 remain16. Player five-key validation (character/validate.ts:93–94), interaction last WorldNpc key (world/npc.ts:67–68), upgrade-v14/v15 chain and older refusals remain byte-identical. No society-v17.

Codec imports cover fractional trust/fear/resentment/jealousy, slave request, locked pending, term-end request and missing/odd-part pending. No automatic source-save normalization. Tests import @haven/persistence by package name, never its source across rootDir (Correction2).
## 12. Determinism, size and speed

simple.test.ts:387–452 contains the accepted100NPC×60week two-replay full-command test: first Talk,population/worker-safe setup,exact final serialized bytes and JSON reports,timeout600000. Keep the entire test byte-identical. It runs C2 weekly code; W033 adds a short full C2 replay and C026 refusal/reload determinism without duplicating the slow fixture. imports.test.ts:190 full-history100NPC≤1MiB round trip and timeout60000 also stay unchanged. C2 adds zero fixed saved bytes per NPC; only already-supported values/map entries/notices/log contents change during play.

Claude’s existing tick script `C:/Users/Admin/.t3/local-drafts/p7c-prC1/claude-tester/p7c-c1-tick.mjs`, SHA256 `b8c97faf48df4d87f3a1d5e9755d3bbf7b8556c8077783b1ccfbb0eeeb1d44fa`: :49 fixed normal/easy100NPC hashes,:71 timed tick,:80 statistics,:90 warm30/samples200/cold-first10/chain60,:108 cold samples,:134–135 raw.ndjson+summary.json. Claude owns exact-head timing with this script. No Builder execution,edit,copy,new wrapper or runner. Correction1 item7 requires median/max,cold-first separately,raw samples; tick>50ms→owner HOLD. C1 acceptance is not silently a C2 waiver. No timing unit assertion or new timeout.

## 13. Byte inventory: exact changes and preserved pins

JSON enumerates all tracked tests/e2e specs/fixtures and fixture tooling,core data JSON plus targeted product files, with working-file SHA256 and git blob id. It records exact replacement blocks and predicted after hashes for E1–E4. Every other existing test/fixture/data row is byte-identical; no golden regeneration or test execution. Any later unlisted mismatch is a HOLD/inventory correction, not authority to patch it.

| ID | File:line/current | Exact after / reason |
| --- | --- | --- |
| E1 | simulation/src/__tests__/npc-interaction-simple.test.ts:30 `WRONG_NOTICE: 'Request notices are not available yet.',` | `WRONG_NOTICE: 'Choose Accept or Decline for this request.',` |
| E2 | same:454–467 C1 placeholder test;3statuses×4choices all WRONG_NOTICE | exact block in JSON, name `ANSWER_NOTICE on an imported request follows C2 choice rules atomically`: retain servant/slave/lifelong imports; neutral will,aff50; missing-part accept→BAD_PART unchanged; decline→aff47/notice null/revision+1 exact full next; renew/release→new WRONG_NOTICE unchanged. W004 covers all3 accept-with-part cases |
| E3 | character-life-command.test.ts:50 `npc.household.contract!.weeksLeft--;` in legacy End Week oracle | retain line, append `npc.interaction.weeksNeglected++;`;0→1→2 across2closes. Jealousy defaults0 and Arousal≤8, so no other oracle value changes |
| E4 | npc-life-week.test.ts:26 single-line history-reset loop | retain reset in block, add `npc.household.will.flaw.strength = 0;`. Isolates old P7-A4/2 tests; no assertion change; W014 adds lazy0/50/100 |

Planned product edits: core interaction/rules (chance/roll); simulation interaction-command (Date/Intimacy/answer/shared effects); interaction-week (Decision6); character-life-command (routing/guards/report); household-week (request/counter gate/reset); npc-life-week (lazy); npc-acquisition (sell/release guard); world-npc (optional pending context). Three additions in§14. All are schema-free. New tests are consent.test.ts and week.test.ts (§15).

Golden `simulation/src/__tests__/fixtures/catalog-golden.json`: `49497882e5d14dbe1bd4390570f9609fa8bdfd7db1376a11fd420ea544d1187d`→same. Generator make-catalog-golden.ts:11–13 starts zeroNPCs; its60week command list never recruits. All path-diff tools and catalog-golden-path-diff stay unchanged.

Every current persistence/src/__tests__/fixtures/society-v16 file was read as data; each has zeroNPCs. Before→after same SHA256:

| File | SHA256 |
| --- | --- |
| life-5-weeks.json | 8f8074149eab841bf486e991f855baccf5c0b7a200ef1edf65452a9f5837cdd8 |
| life-crime-death.json | f388d17f27da9847c9b6a2bd5aa36c4b6a8c7baf3093d4dfe54c4f4462c50ec6 |
| life-crime-raid.json | fc230ef32994993a0b319a2e09f027f468ab7c914165ef4f93efceddbb661651 |
| life-crime-robbery.json | b27752fa3830d66c6f2f018982a5c34feb6972168b747746ee6299d2d544ca0d |
| life-crime-wound.json | ec721feab205ec3db29f0d110b09a5aff5106509416a8cd53941a5cea26b6833 |
| life-demand-card.json | 68a38a4c057abda7a9d989c1687ea7c82cb02cdf1bbf173b30db9255995c3a31 |
| life-laws.json | ea85667230ad73f4fb27f5ab2c6d8952f3b8beb1714276948f801dd5f2cce9ce |
| life-new-game.json | eadbceff6bbb6934346aaf9a0b0a49c0c59f8b703883a520425bc73893a59ff8 |
| life-rebellion-last-week.json | 8f213c3789d989efc230ff64d1e12fd54f99a2ad91f7f6c420bc752aa3e033a8 |
| new-game.json | 16ed307cbea5262e12c6f4f4dfb2be974db60f792986f201792556b6830ff860 |

Digest pins unchanged: npc-generator.test.ts:24–27 four sample hashes,:213 catalog; catalog-data.test.ts:142 SOCIETY_TRIAL and:169–171 NPC/P7A; npc-life-records.test.ts:61 historical hash; craft-week.test.ts:24–26 every reports/items/city/priorCity; items-week.test.ts:146–148 three60week report hashes. JSON captures full64hex literals with file:line/before=after. Keep C1’s remove-new-fields normalization. No ruleset literal changes. Existing P7-B/Mansion/UI/architecture/codec/timeout tests stay byte-identical except E1–E4; direct world/Mansion helper and serialization-only tests do not execute C2 week effects.

## 14. Outside PR C2 allowlist

| Additional file for0.1A | Narrow reason |
| --- | --- |
| packages/simulation/src/mansion-command.ts | pending NPC training/move/role and indirect all-roster expired-role cleanup; joining-only Player guard insufficient |
| packages/simulation/src/item-command.ts | pending NPC equipment; local guard preserves item-specific diagnostic ordering |
| packages/simulation/src/character-life-observation.ts | conditional ANSWER_REFUSAL in Planning before ANSWER_NOTICE; existing no-pending arrays unchanged |

E1–E4 existing-test edits need Step0 approval. New tests already allowed. No core index edit (star-export rules at:58),trial/types edit (full report already:61),UI,furniture/effects/needs,persistence,validator,data,fixture,generator,golden,script,runner,config,dependency or lockfile edit. world-npc-apply stays byte-identical; its REPLACE is guarded in Character Life routing.
## 15. Exact RED-first contract for C2.1/C2.2

Files: **C**=`packages/simulation/src/__tests__/npc-interaction-consent.test.ts`; **W**=`packages/simulation/src/__tests__/npc-interaction-week.test.ts`. Each table row is one named it block (internal matrices are loops with exact values). No test/source file is written in Step0. The failure column is a source-based prediction at95b4a54, not an observed run. Claude checks every fixture with current validators/real codec and typecheck; any mismatch is reported, not disguised by a setup error.

### Shared fixture and assertion contract

F(n,seed=42): own-package town/populate helpers, n≤6 Hall residents unless specified; world.week=n+1 and actions.week synchronized. Fund Gold/Food/Wheat/Wood/Iron and society stocks at1,000,000 before setup commands; population/cohorts remain consistent. populate gives Mansion3,legal beds and unique aligned profiles. For every NPC neutral privacy0/impatient0,hobbies reading/cooking,contract100weeks/wage1000/unpaid0/hits0,obedience100,affection50,trust50,attraction100,fear50,resentment0,other relationship fields50; life Mind50/Stress50/working true/Lust40/Arousal90; all parts novice0; history empty,needs intimacy40. Shame/jealousy0; interaction all C1 defaults. Player Arousal70 unless a weekly case sets0,Player Lust0. Legal slave fixtures use real generateNpc(slave-market) and matching profile/enslaved/no contract; lifelong uses Guild/contract null. All stat overrides satisfy validators.

For pure chance tests Z: legal slave/Hall,all formula inputs0,neutral traits,empty novelty; set only stated terms. Rule exports read through namespace Reflect.get and explicit `expect(typeof fn,'Missing core export <name>').toBe('function')`, then typed call; no missing import/compile error. Formula operands are not read from a future implementation to build expected values.

S(week,seq,kind,percent,want): choose the first uint32 seed from0 upward whose **existing** npcLifeRandom keyed first draw gives floor(draw×100)<percent (or≥percent). Use that seed to build town/outside/world consistently before applying overrides. No RNG probe runs in Step0. Assert the independent oracle roll; do not assume distinct seq can never collide. For F voluntary chance95; force72 (10+50+25−12.5 truncated). Pending fixtures import a real v16 log with one refused Date/null or Intimacy/part entry atseq0, rather than call missing consent behavior in their setup.

I(s) direct weekly fixture: serialize/import Planning through real codec first; clone the loaded state,advance city.world.week once,set report phase,then runInteractionWeek with that new week/seed. It intentionally bypasses P7-A for exact threshold tests. Full End Week pair tests use the actual dispatcher; its report-phase state is saved only after NEXT_WEEK. Original saved bytes remain unchanged. Before setup commands: assert success with full failure object if false, so a setup defect is separate from the predicted feature boundary.

Every denied Planning command asserts the **complete** `{success:false,error:{code,message}}` and exact serialize-before=serialize-after,raw state/revision unchanged. Every known next value/report uses toStrictEqual; projected objects include every field named, not partial toMatchObject. Complete action-state oracle clones the original, applies only listed deltas/log/history/revision and compares the full session. Unchanged source saves/other NPCs/parts/items are checked. No string-argument toThrow,stringContaining,message regex/partial assertions.

New exact messages: NO_TAVERN `An operating Tavern is required for a Date.`; NPC_LOCKED `She refuses you until the week ends`; NO_REFUSAL `There is no pending refusal.`; CANNOT_FORCE `Only a Slave or Servant can be forced.`; WRONG_NOTICE `Choose Accept or Decline for this request.`. Existing BAD_PART `Choose a valid part only for Intimacy.`, REFUSAL_OPEN `Answer the pending refusal first.`, NO_ACTION_POINTS `No action points remain this week.`, UNKNOWN_NPC `Select a known NPC.`, STALE_COMMAND `The plan changed. Refresh the action before retrying.`, FORBIDDEN `Read the report, then choose Plan next week.`, EXECUTION_ERROR `The action failed validation; the original session was preserved.` stay exact. Invalid ANSWER_REFUSAL choice/keys uses INVALID_COMMAND `Choose Accept or Force for the pending refusal.`

### C2.1 — consent file

| ID | Exact test name | Inputs and exact assertions | Predicted first failure at base / control |
| --- | --- | --- | --- |
| C001 | consent clamps and all four band edges are exact | Z Date affection0/39/40/69/70/100→percent5/39/40/69/70/95, bands Unlikely/Unlikely/Uncertain/Uncertain/Likely/Likely; factors[] at0,otherwise[affection] | Missing core export consentChance |
| C002 | status and action terms use the shipped values | affection40,other Z: slave/servant/lifelong Date40/45/50,Intimacy25/30/35; status legal in each fixture | Missing core export consentChance |
| C003 | factors sort absolute terms stably and omit zero terms | consent aff40,attraction40,Stress40,resent20,jealousy40→5/Unlikely/[affection,attraction,Stress]; force obed80,aff80,trust80,shame80,resent80,Stress80→5/Unlikely/[obedience,relationship,shame]; Z Date factors[] | Missing core export consentChance |
| C004 | keyed rolls and experience do not advance existing streams | actionRoll for seeds0/42/2026,weeks1/2,seq0/1,both kinds equals floor(existing keyed draw×100); repeat exact; full arrays of generator,auction,item,crime,home outputs before/after identical; experience equals 5+floor(sexExp keyed draw×6) | Missing core export actionRoll |
| C005 | force clamps bands and ignores Mind | Z force low shame/resent/Stress100→5,high obed/aff/trust100→90; obed58/60→39/40; obed100 aff36/40→69/70; full result unchanged Mind0/50/100; canForce statuses true/true/false | Missing core export forceChance |
| C006 | formula fractions are retained until final chance rounding | Z Date aff39,attraction1,Lust1→40; additionally shame0.5→39; force obed1,aff1,trust1.5→11; integer percent | Missing core export consentChance |
| C007 | privacy and novelty scale and use only last week | privacy0/50/100: Intimacy aff60 Mansion45/50/55,Hall45/40/35; Date60/55/50. Separate novelty Date aff60 lastweek60/55/50; missing,currentweek,week−2 all60 | Missing core export consentChance |
| C008 | Intimacy requires a valid selected part atomically | missing/null/unknown part Intimacy→BAD_PART; Date with hand→BAD_PART; five valid ids reach attempt rather than BAD_PART | first missing-part call returns INVALID_COMMAND,expected BAD_PART |
| C009 | Date requires an enabled fully staffed Tavern | absent/disabled/understaffed Tavern→NO_TAVERN; enabled full buildingWorkerCap reaches attempt even if weekly upkeep would later be unfunded | absent Date returns INVALID_COMMAND,expected NO_TAVERN |
| C010 | consent commands preserve revision phase and lock refusals | separate valid payloads: stale→STALE_COMMAND,Report→FORBIDDEN,locked Date/Intimacy→NPC_LOCKED,full5entry log→NO_ACTION_POINTS,unknown target→UNKNOWN_NPC; all byte-identical | stale Date returns INVALID_COMMAND,expected STALE_COMMAND |
| C011 | Date applies exact Music and roleplay effects | F/S-success,full Tavern,noMusic roleplay0/50/100 affection55/56/57; Music60/62/65; each Stress40,Mind49,intimacy100,one done point,novelty current week and player.date1/recent text; full next equals oracle | supported Date success assertion false (INVALID_COMMAND) |
| C012 | completed consent actions clamp every written stat | winning Date aff99/Stress0/Mind0→100/0/0; winning Intimacy Lust99,PlayerArousal10,Mind99,ass→100/0/100; untouched fields/parts exact | Date success assertion false (INVALID_COMMAND) |
| C013 | refusal spends one point and writes only pending state | F/S-refused Date and Intimacy-ass; revision+1,entryseq0/refused,pending exact{seq:0,npcId,action,part:null or ass},points4; all NPC/history/novelty/Player need fields equal input | attempt success assertion false (INVALID_COMMAND) |
| C014 | every selected part gains seeded experience and correct Mind | F/S-success Intimacy eachpart: Arousal0,Lust42,need100,Player45,Mind50/50/50/51/52; chosen novice expg (oracle5–10),others novice0; novice99→professional(g−1),professional199→expert(g−1),expert299→300; novice100→professional(g); exact history/log | Intimacy success assertion false (INVALID_COMMAND) |
| C015 | Accept preserves the spent point and gains exact integer trust | imported pending trust50.5→52,entry refusalAccepted,pending null,revision+1,points4; every other value unchanged; accept again→NO_REFUSAL with bytes unchanged | ANSWER_REFUSAL returns UNSUPPORTED_ACTION,expected success |
| C016 | completed history uses one line and safe exact counters | winning Intimacy-ass counters player.intimacy1,withPlayer.ass1; forced adds forcedByPlayer1,still one text line; 20old lines→newest19+one; MAX_SAFE counter→EXECUTION_ERROR with source bytes unchanged | first Intimacy success assertion false (INVALID_COMMAND) |
| C017 | open refusal blocks all point spending NPC actions | imported pending; Talk,Gift,Praise,Discipline,Order rest on either NPC and valid Gift item all REFUSAL_OPEN; no change | CONTROL already passes for C1 actions; Date/Intimacy guards covered C010/C013 |
| C018 | open refusal blocks Player joining but permits free clearing | valid Training Yard built before pending; Player null→skill REFUSAL_OPEN; imported Player training seq0+pendingseq1,clear→success,no refund,log/pending retained | CONTROL existing joining/free-clear behavior passes |
| C019 | pending NPC cannot change training | legal yard, pending Hall trainee; SET_TRAINING pending target skill/clear→REFUSAL_OPEN; another NPC assignment succeeds with pending retained | first target training returns success,expected REFUSAL_OPEN |
| C020 | notice guards distinguish target mutation from point spending | pending target with imported notice: each valid response→REFUSAL_OPEN; another NPC request accept withpart→REFUSAL_OPEN; another NPC request decline succeeds free and loses3; other renewal succeeds | first pending-target renewal succeeds,expected REFUSAL_OPEN |
| C021 | pending slave cannot be sold or released | enabled slave-market,valid pending slave,storage free; SELL_NPC and RELEASE_NPC→REFUSAL_OPEN; other NPC release succeeds; exact roster/profile/equipment/Gold/source bytes retained on refusal | first SELL succeeds,expected REFUSAL_OPEN |
| C022 | acquisition of other NPCs does not consume the pending point | valid enabled Guild/auction with funded legal bed,pending other NPC; BUY/BID/WITHDRAW same complete result as no-pending control except preserved log; no extra entry | CONTROL current handlers already ignore unrelated pending |
| C023 | pending target cannot assign unassign or move home | independent legal fixtures for ASSIGN,UNASSIGN,MOVE_Hall,MOVE_Mansion(room); each→REFUSAL_OPEN; another NPC move allowed; no source mutation | first ASSIGN succeeds,expected REFUSAL_OPEN |
| C024 | invalid refusal answers and lifelong force are exact | no pending accept/force→NO_REFUSAL; pending lifelong force→CANNOT_FORCE; stale→STALE_COMMAND,Report→FORBIDDEN,bad choice/extra key→specified INVALID_COMMAND; bytes unchanged | no-pending ANSWER_REFUSAL returns UNSUPPORTED_ACTION |
| C025 | locked orphan and odd-part pending imports remain safe | realcodec locked pending: force→NPC_LOCKED,accept trust+2/clears but lock stays; missing target force→UNKNOWN_NPC,accept clears; Intimacy-null force→BAD_PART,accept clears; Date saved hand force resolves as Date | locked force returns UNSUPPORTED_ACTION,expected NPC_LOCKED |
| C026 | reload between refusal and answer preserves exact force result | S-refused Date/Intimacy,independent success/failure force seeds; serialize/load pending; answer force both paths full result/report bytes identical; same seq,one spent point; replay original command same result | initial consent attempt unsupported |
| C027 | replacing the pending NPC post is refused atomically | pending posted NPC,affordable legal REPLACE of that tile→REFUSAL_OPEN; replacing another supported unoccupied tile succeeds and retains pending | first replacement succeeds,expected REFUSAL_OPEN |
| C028 | role normalization cannot mutate a pending NPC indirectly | pending Mansion target SET_ROLE→REFUSAL_OPEN; separate imported pending expired-role NPC plus another eligible role target: would-cleanup command→REFUSAL_OPEN; unrelated valid role command without such cleanup succeeds | direct target role succeeds,expected REFUSAL_OPEN |
| C029 | pending Mansion room movement is refused | two valid rooms/free beds, pending Mansion target MOVE_TO_ROOM→REFUSAL_OPEN; other NPC room move succeeds, log unchanged | target move succeeds,expected REFUSAL_OPEN |
| C030 | pending NPC equipment cannot be changed | valid item/id/slot; EQUIP and UNEQUIP pending target→REFUSAL_OPEN; Player/other NPC same operations succeed; inventory/storage/equipped unchanged on denial | target equip succeeds,expected REFUSAL_OPEN |
| C031 | unrelated city furniture item and purse commands stay available | pending fixture; representative SET_ENABLED,SET_WORKERS,BUILD_ROOM,BUY/MOVE/SELL_FURNITURE,Player equip,DONATE_MONEY and society-training commands produce same complete result as pending-null control except retained log; all valid resources/beds/money supplied | CONTROL already permitted; guards must not become a blanket city lock |
| C032 | answering a paid Date does not recheck a changed Tavern | imported pending Date with valid stored attempt; disable Tavern,then S-force-success answer→forced Date exact effects,no new point | ANSWER_REFUSAL unsupported |
| C033 | Date affection feeds the next P7-A halving decision | posted neutral NPC aff65,obed100,Authority100 (closing remains≥70); winning Date→aff70,Stress40; END_WEEK→Stress42; report/working exact | Date unsupported |
| C034 | force costs precede the lifelong notice check | Hall/obed50,aff70,neutral hobbies,contract100: winning Date→75 then End Week lifelong; forced Date→70 after+5−5,then no lifelong; no request (Arousal0,Lust0 for this case) | Date unsupported |
| C035 | Date preserves the existing posted recovery rule | posted NPC working false,Stress90,neutral lazy,Authority0,aff50; Date→80/false; P7-A still-posted+4→84/false,post retained | Date unsupported |
| C036 | Intimacy Player Arousal is Mansion opening input | Hall/no roles,Player Arousal70,Lust0,graceEndsWeek1; winning Intimacy→45; End Week Mansion arousal exactly{before:45,after:80} with default funded rooms | Intimacy unsupported |
| C037 | next consent reads the jealousy written this week | Hall aff60,obed0,attraction0,Lust0,Stress0,shame/resent0,jealousy20; two completed Talk entries on B; close week→jealousy24; next Date consent53,Uncertain,factors[affection,jealousy,service status] | Missing core export consentChance (assert helper before scenario) |
| C038 | forced Date applies action then exact servant costs | imported pending Date,F/S-force-success; aff50(+5−5),Stress40,Mind54,fear55,resent8,trust45,obed100,counter1,lastAction.date week,entry forced,pending null,points4,player.date1/forcedByPlayer1,one date text; full next oracle | ANSWER_REFUSAL unsupported |
| C039 | forced Intimacy applies every cost and scaled resentment | pending ass,servant: Mind57,aff45,arousal0,Lust42,Player45,fear55,trust45,counter1; tenderness0/50/100 resent8/12/16; same slave has aff50,counter0; chosen expg,three counters,one line | ANSWER_REFUSAL unsupported |
| C040 | failed force locks without completing any action | pending Intimacy,F/S-force-failure; tenderness0/50/100 resentment12/18/24,trust42,obed95,lock true,entry forceFailed,pending null; Mind50,Stress50,arousal90,Lust40,Player70,exp/history/novelty/counter0 unchanged;points4 | ANSWER_REFUSAL unsupported |
| C041 | a locked NPC still accepts the five simple actions | imported locked nonpending NPC: Date/Intimacy→NPC_LOCKED with no point; separate legal Talk/Gift/Praise/Discipline/posted-rest fixtures succeed at cost1; request accept→NPC_LOCKED,decline free permitted | locked Date returns INVALID_COMMAND,expected NPC_LOCKED |
| C042 | imported fractional force stats become clamped integers | pending force with fear50.5,resent50.5,trust50.5→55/58/45 on success; failure resent62,trust42,obed95; endpoint fear99.5/resent99.5/trust2.5→100/100/0,obed2 failure→0; Number.isInteger every write; input bytes exact | ANSWER_REFUSAL unsupported |
| C043 | observation advertises refusal only while pending in Planning | no market/notice F: exact P=[BUILD,REPLACE,UPGRADE,SET_WORKERS,SET_ENABLED,END_WEEK,ASSIGN_NPC,UNASSIGN_NPC,EXTEND_WALL,SET_TRAINING,SET_LEVY,DONATE_MONEY,RELEASE_NPC,NPC_ACTION]; pending→P+ANSWER_REFUSAL; pending+notice→P+ANSWER_REFUSAL+ANSWER_NOTICE; no pending→P;Report→[NEXT_WEEK] | pending action list lacks ANSWER_REFUSAL |

Diagnostic mutation probe (later authorized runner phase, not Step0): after C009 GREEN, temporarily change only NO_TAVERN message to `An operating Tavern is required for a Date. [probe]`; run C009 alone as an expected-failure diagnostic phase. Exact whole-error assertion must fail on that suffix. Restore original bytes/hash immediately,rerun C009 GREEN,record diff/outputs/exit codes. No test assertion is edited; no mutation is committed. Claude must provide the expected-failure phase in the shared runner, not a new runner/config by Builder.

### C2.2 — weekly file

Weekly fixtures set NPC Lust0/Arousal0,Player Arousal0 except stated overrides,neutral will,aff50,obed50,contract100; avoids incidental Arousal,requests or lifelong offers. A/B/C/D/E/F are the actual populated NPC ids in generation order (npc_w1_guild_0 etc). Report arrays assert exact ids, not names/substrings.

| ID | Exact test name | Inputs and exact assertions | Predicted first failure at base / control |
| --- | --- | --- | --- |
| W001 | requests use exact Arousal and affection edges for all statuses | I with79/39,79/40,80/39,80/40→notice null/null/null/request; report requests[]/[]/[]/[id]; servant,slave,lifelong legalimports; no extra saved keys | first positive80/40 remains null |
| W002 | request cap uses descending Arousal then ordinal id | I six eligible ids shuffled in roster,arousal[80,100,90,90,99,79],aff50→requests[B,E,C] (C before D),exact notices only these3; input roster order unchanged | report undefined,expected exact requests |
| W003 | another notice prevents a new request | I arousal100,aff100 with renewal/lifelong notice stays that exact notice,requests/expired empty,report omitted; no forced leave in isolated helper | CONTROL C1 creates no requests and preserves notices |
| W004 | request acceptance is no-roll Intimacy with one point | all3statuses imported request; accept ass→same Intimacy deltas as C014,request/done entryseq0,notice null,points4,player.intimacy/withPlayer.ass1; no actionRoll call,only experience stream; no points/locked/badpart/pending→exact errors and bytes; renew/release WRONG_NOTICE | first valid request accept has extra part→INVALID_COMMAND,expected success |
| W005 | decline and expiry scale impatient toward zero | aff50,impatient0/50/100: decline→47/46/44,notice null,points5,no attention/history; I expiry same values,expired[id],no new request atarousal0; input exact | first decline returns C1 WRONG_NOTICE |
| W006 | term end replaces request without an expiry penalty | real End Week request,term1,aff50,arousal0,neutral,forced0→renewal,aff50,contract0,household.notices[name],interactions omitted,not left | CONTROL existing household overwrite already does this |
| W007 | lifelong offer takes priority over an open request | real End Week request,term100,aff75,obed50,arousal0→lifelong,aff75,not expired,no request; household.notices[name] | CONTROL existing household priority already passes |
| W008 | jealousy uses eligibility halving cap and decay exactly | I aff59/60,jeal20,two other Talk attention→20/24; with self attention→22; no others→15; zero→0; fiveothers→30; imported50.5+half×jealous50 delta1→51 integer | first eligible case20,expected24 |
| W009 | jealous scaling follows the approved base-cap order | I jeal20,aff60,five other attention: jealous0/50/100→30/35/40; twoothers+self→22/23/24; old95+gain20→100; half1×1.5 truncates once; separate≤5entry logs | first case remains20,expected30 |
| W010 | attention outcomes and departed history have explicit meaning | I Aaff60/jeal20,completed Talk on now-departed B→22 per0.4; no B weekly processing/request; refusalAccepted/forceFailed/refused on B→15; training/discipline/rest→15; request done→22 | first A remains20,expected22 |
| W011 | neglect resets only for completed attention | previous3; each talk/gift/date/intimacy/praise done/forced and request done→0; discipline/rest/training/refused/refusalAccepted/forceFailed/noentry→4; unrelated NPC increments; imported valid logs,integer counts | first attention retains3,expected0 |
| W012 | End Week accepts pending before attention and report reset | real pending trust50.5,previous neglect2,Arousal0; close→trust52,neglect3,no completed history; interactions exactly{actions:[{npcId,action:date,outcome:refusalAccepted}],requests:[],expired:[]}; pending null/newweek emptylog | first trust50.5,expected52 |
| W013 | an orphan or departing pending target never blocks End Week | realcodec pending Intimacy-null/orphan; close report outcome refusalAccepted,pending cleared,no resurrection; separate target counter2/term1 departs,accepted row remains,profiles/gear settled | first action outcome refused,expected refusalAccepted |
| W014 | lazy work uses shipped scaled values before rounding | direct runNpcLifeWeek neutral postedStress0 at strengths0/50/100→4/5/6; Authority70+aff70→2/2/3; restStress10→5 allstrengths; false working with assignedpost keeps work rule | strength50 gives4,expected5 |
| W015 | renewing a servant resets exactly the forced term counter | imported renewal/weeks0/forced2,wage1000→20weeks,wage2000,unpaid0,hits0,forced0,notice null; exact full next except revision+1 and listed changes; new recruit counter0 control | renewed forced counter2,expected0 |
| W016 | forced renewal threshold is one versus two at term end | real End Week term1,unpaid0,hits0,arousal0; forced1→renewal/remaining NPC; forced2→no NPC/profile,household.left[name]; source bytes unchanged | forced2 NPC remains,expected[] |
| W017 | lazy exhaustion reaches the household stress-hit term gate | real postedStress95/workingtrue,lazy100,aff50,Authority0,term1,hits2; P7-A→100/exhausted,hit3,obed−2,leaves; report npcLife.exhausted[id],household.left[name]; standalone P7-A+household copy pins stress100,workingfalse,hits3,obed48 | base reports no exhausted id (Stress99); first exact exhausted list fails |
| W018 | term end removes training before Mansion reads a request holder | imported Hall trainee with real Training Yard,term1,request,aff50,arousal0; opening post effect excluded,closing renewal/training null,skill unchanged,report mansion.training[],no expiry penalty; after renewing in fresh fixture gain1/no post effect | CONTROL C1 household term expiry and Mansion training already behave this way |
| W019 | forced departure reaches closing Mansion roster and equipment | Mansion Concubine A+Maid B,termA1/forced2,neutral/aff50; exact survivors/profiles[B],lustPoints0,training[],household.left[Aname]; storage9 ids100–108+worn109/110,next111→both worn taken,storage unchanged; opening city receipt/upkeep not recomputed | survivors still[A,B],expected[B] |
| W020 | departure filtering precedes request and neglect processing | Aforced2/term1,Arousal100,aff60; Bsurvivor aff60/Arousal80,jeal20; old completed Talk on A; close→only B,new request[B],Bjeal22 per0.4,Bneglect1,never A in requests/expired; prior action row retained | first roster has A,expected onlyB |
| W021 | rest recovery does not replay household updates | rest then move into Mansion,starting term100/obed10,neutral,Stress95/workingfalse; close→term99/obed11 exactly once,rest recovery after P7-A; no second household pass on lower Stress | CONTROL existing ordered step sequence already passes |
| W022 | ordered rest recovers once and merges report ids | posted100/false,Order rest→P7-A95 then relief80/true; recovered counter1,recent[{week:nextworldweek,kind:recovered}],npcLife exact recovered[id],no duplicate; Stress>threshold case staysfalse; flagfalse | CONTROL C1 Astra recovery already passes; no new neglect assertion in this control |
| W023 | Order rest then unassign retains relief and clears the flag | neutral Hall50/workingtrue,assign imported post; rest spends1 (points4),UNASSIGN sameweek postnull; End Week Stress30(50−5−15),orderedRestfalse,postnull,points5 nextweek; player.orderRest1 and post-cleared1/recent texts in command order | CONTROL Correction4 behavior already passes at95b4a54 |
| W024 | rest recovery feeds the later Bedroom Stress effect | initial95/false,rest then move to funded Bedroom3; P7-A90,rest75/recovered,room−2→73/true;aff50→51;one recovered event/report,flagfalse | CONTROL existing C1 recovery plus late Mansion room effect passes |
| W025 | request expiry precedes Mansion light-role eighty check | real funded Tavern+Mansion Concubine in default Maids room,aff80/obed0,Arousal0,request; closeaff77; mansion exactly{comfortSupply:0,comfortNeed:1,upkeepMilli:9000,upkeepPaid:true,authority:1,stress:{before:20,after:11},arousal:{before:0,after:0},lust:0,lustRequirement:1,lustPoints:2,graceActive:true,training:[]};expired[id] | first affection80,expected77 (base Player stress10 instead11) |
| W026 | expiry eligibility is checked before Bedroom affection gain | real Mansion Bedroom3,request,aff42/obed0/Arousal90/Lust0,neutral: expiry42→39,new request none,late room+1→40;notice null,requests[],expired[id];next week now eligible→request then room41 | first final affection43,expected40 |
| W027 | neglect overflow refuses the whole week atomically | real imported weeksNeglected MAX_SAFE,zero attention; END_WEEK→complete EXECUTION_ERROR/source saved bytes and revision unchanged | base END_WEEK succeeds,expected failure |
| W028 | an unanswered lifelong offer can yield a request after cooldown stamp | real imported lifelong notice on servant,aff50/obed50,Arousal80/Lust0,term100; household clears and stamps nextworldweek;then request[id],not lifelong,no expiry penalty | notice null,expected request |
| W029 | an expired eligible request can reissue in the same week | I request,aff50/Arousal80→aff47,notice request,report{actions:[],requests:[id],expired:[id]};old source unaffected | first affection50,expected47 |
| W030 | request notices preserve active Mansion roles and trainees | real eligible Concubine aff60 and separate legal trainee aff50/Arousal80; closing creates requests yet role remains active,lustPoints2,training exact gain1,skill+1; term/renewal controls instead remove active training | first new notice null,expected request |
| W031 | lock clearing precedes next Planning and logs reserve training | I imported locktrue: close lockfalse,nextweek emptylog/points5; legal Player training with full oldlog→new{week:next,entries:[{seq:0,action:training,npcId:null,outcome:done}],pending:null},points4; real NEXT_WEEK Intimacy reaches attempt,no NPC_LOCKED | first locktrue,expectedfalse |
| W032 | interaction reports omit only all-empty and freeze exact arrays | I empty/training-only→undefined; request-only exact{actions:[],requests:[A],expired:[]}; expiry-only{actions:[],requests:[],expired:[A]}; two TalkB rows plus expiry/reissueA→full exact actions in seqorder,requests[A],expired[A]; full End Week outer/object/arrays/two rows frozen=true7 | request-only report undefined,expected object |
| W033 | complete C2 command replays preserve bytes and reports | F3 seed42,full Tavern,C request/Arousal80;4weeks:TalkA,IntimacyB-ass(force if refused),acceptC-mouth if request else PraiseC,DateA(accept if refused),IntimacyB-hand if unlocked else PraiseB;resolve any last refusal Accept;END_WEEK/NEXT_WEEK;two fresh replays exact final bytes+JSON reports,4reports,3NPCs;existing100×60 gate unchanged | first IntimacyB success assertion false (INVALID_COMMAND) |

### Fixture precision and prediction clarifications

- C020 first case is pending target **renewal**,weeksLeft0,choice renew: base succeeds; no ambiguous request placeholder first failure. Other response matrices use separate valid states. C028 direct role is maid on an eligible Mansion resident. C027 REPLACE is Farm→Farm on field-1, an existing legal replacement proven by npc-life tests. C030 uses item100/common-ring-npc,nextItemId101; UNEQUIP starts with that ring only in worn storage, never duplicated inventory.
- C022 independent legal market snapshots use BUY_NPC Guild slot0/home estate-2, BID_NPC auction-house/raise5000/home estate-2,WITHDRAW_BID auction-house before a Player win. Compare each with a pending-null copy’s complete result after restoring the original pending log in the expected result; not a partial result match.
- C034 overrides F obedience50 and life Lust0/Arousal0; derive the winning/refusal seeds from its actual closed-form chance (Date70,Stress50,attr100,obed50,status5→112.5→95; force70,trust50,obed50,Stress50→52). C042 force percentages for fractional and endpoint cases are47,10,and5 respectively; use S for those values, not F’s72.
- W022’s above80 case isolates I with Stress100/workingfalse/orderedRest=true→85/false,post retained; the full dispatcher case is100→95→80/true. No valid full End Week resting NPC is claimed to remain above80 after neutral−5−15 from a maximum100.
- W017 reads `report.npcLife?.exhausted ?? []` in its first exact assertion, avoiding an undefined-property exception. Other absent-report tests compare the whole optional report or an explicit empty-array fallback, never throw by reading undefined.
- W019 uses future-expiry storage100–108 and worn109/110 while keeping existing item ids unique; nextItemId111. Item finds have inventory capacity, so no unrelated storage overflow; compare exact existing storage entries and absent worn target.
- Weekly history fixtures avoid birthdays (one-week step from populate’s week n+1 with the chosen NPC birth weeks, assert that condition before dispatch). Neutral training/furniture/Mansion setup uses real data limits and validates through the real codec before the feature assertion. Import-only impossible states remain deliberately valid, not patched validators.

The 76 named blocks above predict **64 feature failures and12 passing controls**: C017,C018,C022,C031; W003,W006,W007,W018,W021,W022,W023,W024. Counts are predictions only. If Claude’s base dry-run, fixture validation or typecheck disagrees, HOLD with exact observed mismatch. Subsequent RED-only brief must use the shared runner and fresh phase labels. No test,probe,gate or timing sample has run during this Step0.

Additional precision: W018’s later gain1 control renews and then explicitly assigns training again; renewal alone does not restore the cleared skill. W022 compares the recovered-filtered recent list, while the full recent list also retains the Order rest action text at the attempt week. C033’s F Arousal90 reaches94 and also creates a request, so its exact InteractionReport is one Date/done row,requests[id],expired[]; this does not alter the Stress42 assertion.

C031 valid representative inputs are independent snapshots: SET_ENABLED field-1 false; SET_WORKERS field-1 0; BUILD_ROOM bedroom; BUY_FURNITURE room-3 armchair; MOVE_FURNITURE armchair room-3→room-1; SELL_FURNITURE room-3 armchair; Player EQUIP id100 rare-shoes-player with nextItemId101; DONATE_MONEY amountMilli1000. Furniture move/sell snapshots contain that one placed armchair; Player purse1,000,000/no robbery. Legacy society-training behavior is covered by existing tests; C031 does not invent a new target id for it. Comparison uses the existing no-pending handler as an exact complete-result oracle with the pending log restored, not merely success/code assertions.

## Final inventory checks and HOLD

The inventory contains **424 tracked files**, **46 full digest literals**, **15 cross-step writer/reader rows** and **76 named RED/control blocks**. Exact proposed existing-test working-file hashes (not files written to the worktree):

| File | Proposed after SHA256 |
| --- | --- |
| npc-interaction-simple.test.ts (E1+E2) | 465f923313c1b7e05148faccc6bb4dbab8498fc692e4b800abb4ad8ea6351b45 |
| character-life-command.test.ts (E3) | 1c0e4ca1a0e5e828f28bb6f46c36737a028afb36369eda8e1a65a55d4adbd580 |
| npc-life-week.test.ts (E4) | 76d33d697f27592a84006e2ab4a82949f2163334166e9ab2507803ccebd4d03d |

These hashes derive from exact before/after text in the JSON while preserving each source file’s current line endings. They are concrete proposals for approval, not a substitute for Claude’s dry-run. No product/test file was written. New tests exist only as this contract until RED is released.

The manifest covers every file in this draft folder except itself and launcher builder-*-reply.txt files, explicitly UNHASHED. Both preserved HOLD copies remain unchanged. UTF-8/LF and manifest coverage are checked after the final write. No source test/build/gate was run. Any later failure outside the predicted RED/control boundaries or an unlisted required change is a HOLD, not permission to weaken an assertion.

**HOLD now for section0 decisions and Claude’s review.** Next authorized work must come in a RED-only brief using the shared runner, with independent dry-run/fixture validation/typecheck before GREEN. No branch, installation, test, commit, push, PR or merge is implied by completion of this preflight.

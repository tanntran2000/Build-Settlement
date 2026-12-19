# E2b before → after, pins and route sweep

All current text below is from `origin/main d1265edd102df4185ddf4a36d9517952ca05f367`, tree `f837c758c9c4b284ebe63e7e1d438ab4d3a4336f`. The appendix reproduces numbered committed lines and exact Git blob IDs. These are proposed changes and static unaffected controls; no test was run and no expectation was changed.

## Exact proposed allowlist

The array in allowlist.json and p7e-e2b-run.json is identical. New `npc-ntr-behaviour.test.ts` is absent at main. The remaining paths exist. The last row is an owner decision, not implicit scope expansion.

| Path | Authority | Reason |
|---|---|---|
| `packages/core/src/trial/items.ts` | C11 E2b | Exclude absent post skills and traits; floor each equipped let-go skill to 70% when working. |
| `packages/simulation/src/workshop-operation.ts` | C11 E2b | Apply the same pure work-week rule to raw-NPC preview input; preserve supplied ItemWeekContext. |
| `packages/simulation/src/__tests__/npc-ntr-behaviour.test.ts` | C11 E2b new | Exact tier, style, Peek, gossip, confrontation, work effects, route and round-trip regressions. |
| `packages/simulation/src/__tests__/guard-bot/properties.ts` | C11 E2b | Independent NTR/body invariants within existing P1; retain P1-P6. |
| `packages/simulation/src/__tests__/guard-bot/types.ts` | C11 E2b | Optional report-only reached-tier diagnostic, no gameplay state or replay version change. |
| `packages/simulation/src/__tests__/guard-bot/run.ts` | C11 E2b | Observe unique NPCs reaching thresholds through work week 40 without RNG draws. |
| `packages/simulation/src/__tests__/guard-bot.test.ts` | C11 E2b | Carry diagnostics into deep records; retain four fixed baselines, 48 commands and deadlines. |
| `packages/simulation/src/__tests__/guard-bot-self.test.ts` | C11 E2b | Invalid-NTR/body and deterministic diagnostic self-tests; retain existing exact errors. |
| `packages/core/src/data/npc-ntr.json` | C12 actual data path | Long-contact TRIAL parameters and all 16 post weight rows; proposed report text additions require decision 3. |
| `packages/core/src/data/validate.ts` | C12 | Closed long-contact schema, positive divisor, post coverage and weight checks; proposed text validation. |
| `packages/core/src/ntr/__tests__/npc-ntr-data.test.ts` | C12 actual test path | Replace full flat-30 catalog pin and malformed-field matrix; pin every proposed new field. |
| `packages/core/src/ntr/rules.ts` | E2a reuse | Style, public rule, long-contact/post class selection and shared post skill/absence adapter. |
| `packages/simulation/src/npc-ntr-week.ts` | E2a reuse | Existing regular draws plus visibility, gossip, cards, tier losses/lines before next planning pass. |
| `packages/simulation/src/npc-interaction-week.ts` | E2a reuse | Willing jealousy scaling in the existing jealousy phase; keep E3 consent/let-go request/arc hooks deferred. |
| `packages/simulation/src/__tests__/npc-ntr-week.test.ts` | E2a reuse | Exact 10% unposted edge, tier-up report pins and named fallback/class regression description. |
| `packages/simulation/src/__tests__/npc-ntr-c14.test.ts` | E2a reuse | C14_F2 full report gains public late-event/card rows; all C14/C15 controls remain exact. |
| `packages/simulation/src/__tests__/npc-interaction-simple.test.ts` | E2a reuse | Keep across60 variants and 600000 ms; pass explicit E2b measurement comparison base/checkpoint options. |
| `packages/simulation/src/__tests__/fixtures/p7e-e2-path-diff.ts` | E2a reuse | Measurement metadata/checkpoint support only; retain oracle constants, hash and once-only capture refusal. |
| `packages/core/src/ntr/catalog.ts` | OWNER DECISION 1 | Typed long-contact and proposed text fields are necessary but neither C12 additions nor an E2a changed path. |

`core/src/index.ts:73` already exports all of ntr/rules. `core/src/interaction/types.ts:26` already declares every required report variant. Neither needs another edit. Mansion/gate/recovery product paths stay out of this E2b union unless a new failing route is collected for the owner. The frozen no-route oracle and all old goldens/fixtures are excluded.

## Every identified changed pin or literal

| Current file:line and text | Before → proposed after |
|---|---|
| `core/src/data/npc-ntr.json:48` `"familiarFacePercent": 30` | Flat 30 → familiarFace {basePercent:10,liveDivisor:4,postBonusPercent:15,capPercent:60}, exact postClassWeights map; owner decision 2 fixes pre-gain timing and null-staff fallback. |
| `core/src/ntr/catalog.ts:12–14` `familiarFacePercent: number` | Flat typed field → typed long-contact object and post map. Owner decision 1. |
| `core/src/data/validate.ts:1512–1513` `familiarFacePercent: stat`, venue class entries positive | Replace flat rule with closed formula shape; divisor 1–100; exact 16 post IDs, nonnegative weights with positive row sums. Venue weights/rules unchanged. |
| `core/src/ntr/__tests__/npc-ntr-data.test.ts:53,351–358` full EXPECTED catalog | Exact flat-30 object → exact approved new object/map/text fields; retain full toStrictEqual of real JSON and export. No projection. |
| Same data test `:393,396–400` `regulars.familiarFacePercent` invalid -1/101/0.5 paths | Replace old path with new base/bonus/cap paths; divisor exact 1–100 errors including 0; add missing/extra post ID, bad class, negative/fractional weight, zero-row and text-token failures. Keep all other percentage/error pins. |
| `simulation/src/npc-ntr-week.ts:31` `face >= NPC_NTR.regulars.familiarFacePercent / 100` | Threshold → approved long-contact result; existing face/class/name draw positions remain 1/2/3. |
| `core/src/ntr/rules.ts:66` `venue === 'post' ? 'slum' : venue` | Real post → its data row; no actual post → old Slum fallback; real venues unchanged. Drug Store row explicit in decision 2. |
| `simulation/src/__tests__/npc-ntr-week.test.ts:154–164` `[[0.299999,true],[0.3,false]]` | Current unposted zero-Live fixture → `[[0.099999,true],[0.1,false]]`; exact regular, lane and body results at :162–164 retain the existing yes/no branches. Add real-own-post 0.249999/0.25 and growing-Live cases separately. |
| Same `:235–244` title `post uses Slum weights...`, histogram {free:1,makers:6,luminaries:3,merchants:4,bound:15} | Fixture has no post. Rename description to unposted Hall fallback; **histogram stays exact**. New actual-post class histograms go in behaviour tests after weight approval. |
| Same `:150–152` exact one-row Farm warning with r1 Live/Core 50 | One warning → **Willing tierUp, then same Farm warning**; r1 settles at Core 50, previous lastTier is pure. No warning text/name weakening. Exact proposal below. |
| Same `:262–270` exact one-row venue warning, Strangers Live/Core 25 | One warning → **Curious tierUp, then same encounter warning**, for each Tavern/Brothel/Slum row. Plan draw/venue/absence pins unchanged. |
| Same `:136–145` exact planned objects at Curious/Willing/Corrupted | Planned kind/lane/part/absent values stay; tier losses and new tier-up rows are asserted in new behaviour coverage. These tests do not pin the complete returned session/report. |
| `simulation/src/__tests__/npc-ntr-c14.test.ts:112` exact early warning only | Append the newly required late NPC public encounter and confrontation **before the same early warning**; exact three-row proposal below. Final Corruption=1 and planning-boundary proof at :109–111 stay. |
| `simulation/src/npc-ntr-week.ts:92–120` returns warnings only | Existing variants gain due-event excuse/event/peeked/caught, one deduplicated confrontation and tierUp before next warnings. lastTier tracks eligible post-settle tier; cap 5 drops oldest. No new report union or save field. |
| `core/src/trial/items.ts:192–194` all active working posted NPCs contribute effective skills and worn traits | Due/event-free absent → no postSkills or postTraits entry. Working letGo → floor(equipped effective skill*70/100) per skill; worn traits stay. Ordinary workers and Player context exact. |
| `simulation/src/workshop-operation.ts:12–18` raw NPC context directly builds effective post maps | Same pure predicate/scaling at state.world.week/worldSeed. Existing ItemWeekContext is already prepared: pass through unchanged, never double-scale. Omitted/empty context unchanged. |
| `simulation/src/npc-interaction-week.ts:44–54` normal jealousy gain/decay | Add Willing positive-gain 50% handling from data; pure pins exact. Do not add E3 consent/refusal/request/arc behavior. |
| `guard-bot/properties.ts:58–67` P1 delegates live/save validity | Add independent lane/ref/body/approval/card checks under existing P1; unchanged invalid-live message and P2–P6 behavior. No new property ID. |
| `guard-bot/types.ts:7–15`, `run.ts:90–92,145–164` | Optional report-only reached-tier diagnostic through work week 40; unique NPC IDs per threshold, target/observedThroughWeek for early fall; zero command/game RNG draws. |
| `guard-bot.test.ts:16–19,53–59,144–150` exact record shape and deep count*2 | Add optional diagnostic to relevant deep records; fixed 12-week runs omit incomplete week-40 result. Deep count*2, failures=[], four fixed baselines and 48 types stay. |
| `guard-bot-self.test.ts:14,121–130,473–509` local property schema and exact P1 failure | P1–P6 schema and current errors stay. Add deterministic diagnostic and invalid NTR/body mutants; never replace negative tests with production-validator mirrors. |
| `fixtures/p7e-e2-path-diff.ts:11–14,97–107,119` oracle source and hash | **No change** to MAIN=e762c9d, TREE=3a986f02, once-only capture or full-byte comparisons/hash. Measurement metadata at :120–124 gains explicit E2b comparison base; owner decision 4. |
| Same `:167–180` normal 100 Hall NPC S1/S12 checkpoint | Keep; add bounded high-behaviour checkpoint after owner decision 4, identical on base and candidate. Exact-head cleanliness, 32/200 samples and median<50 stay. |
| `npc-interaction-simple.test.ts:390–470` across60 and `600000` | Keep both active and old control replays, full bytes/report comparison and all existing pins; only measurement branch/options may change. No new timeout. |

The 30% body extra-act edges at `npc-ntr-week.test.ts:197–201` and `npc-ntr.json:225,229` are **different mechanics** and stay 0.299999/0.3. Whole-repository literal search also found unrelated 0.3 crime branches and SVG numbers; none is changed by long contact. No old flat-30 gameplay pin was inferred from a bare numeral without reading its role.

## Proposed exact report rows

These are expectations to approve/write before product edits, not captured candidate output. Data text comes from main except the explicitly proposed confrontation sentence.

~~~ts
// npc-ntr-week.test.ts:152, before existing warning:
[
  { npcId: npc(s).character.id, line: 'tierUp',
    text: npc(s).character.name + ': "I don\\'t need you to wait up for me."' },
  { npcId: npc(s).character.id, line: 'warning',
    text: 'Someone keeps lingering near ' + npc(s).character.name + ' at the Farm.' },
]

// npc-ntr-week.test.ts:270, before the existing warning for label:
[
  { npcId: npc(s).character.id, line: 'tierUp',
    text: npc(s).character.name + ': "Some of the men here look at me differently now."' },
  { npcId: npc(s).character.id, line: 'warning',
    text: npc(s).character.name + ' seems restless about the ' + label + '.' },
]

// npc-ntr-c14.test.ts:112 (late Mind 100 -> public):
[
  { npcId: late.character.id, line: 'event',
    text: late.character.name + ' spent the night with a stranger at the Slum.' },
  { npcId: late.character.id, line: 'confrontation',
    text: late.character.name + ' has an unanswered confrontation.' },
  { npcId: early.character.id, line: 'warning',
    text: 'Someone keeps lingering near ' + early.character.name + " at the Retainers' Hall." },
]
~~~

The lastTier=Pure fixtures at Live/Core 25 and 50 are legitimate existing saves, so E2b must account for their first observed tier-up. Do not silently set lastTier in test setup just to retain the old report length.

## Protected exact assertions / fixtures / goldens

| Current file:line / current text | Before → after and reason |
|---|---|
| `npc-interaction-week.test.ts:38` complete W002 report, two warning rows; `npc-intents.test.ts:119` complete N017 report and keys ['actions','requests','expired','unasked','ntr'] | Same → same. Empty NTR, no due event and Pure level on this first tick; E2b adds neither tier loss nor visibility rows. C13 pin is explicitly retained. |
| `npc-interaction-week.test.ts:48,51,71,130,139–143` affection 47/50, complete objects, undefined and frozen arrays, complete replay | Same pinned first-week values → same. New tier-loss fixtures use active historical lanes in the new behaviour file. Multiweek replay remains full-state/report equality, never a projection stripping ntr. |
| `npc-bonds-week.test.ts:19,98–105,137–151` neutral zero-relationship setup, exact B031 report/keys/freeze and B033 replay | Same → same; B031 has zero affection/attraction and the isolated runBondStep tests do not invoke NTR. Add integrated high-tier loss/friend-59/60 tests rather than rewriting existing bond effects. |
| `npc-intents.test.ts:129–131` recovered/stress 76,72,26, effective post skills | Same → same; current fixtures have no due absence/letGo state. |
| `npc-life-week.test.ts:140–145` warden trait, exhausted postSkills={}, postTraits={}, Player equality | Same → same; buildItemWeekContext excludes exhausted first. Add absent and working-letGo cases separately. runNpcLifeWeek itself remains out of scope: absence here means lost post bonus, not an invented life.working state. |
| `craft-week.test.ts:186–189` equipped technical >=60/<80, 3 crafted, 3 queued, no workshopsIdle | Same → same for ordinary empty-NTR NPC. New exact absent/distracted craft outcomes require dedicated valid fixtures and both context forms. |
| `item-effects.test.ts:9–12,107–117` supplied contexts, Ledger 5% and shared output rules | Same → same. Supplied ItemWeekContext must not get scaled twice; a working letGo keeps Ledger, an absent NPC contributes neither Ledger nor skill. |
| `end-week-checks.test.ts:96,100,110` 15 + npcs.length, with 3 NPCs | 18 → 18. No new structuredClone in the NTR step; existing owned NPC clone remains. |
| `npc-ntr-week.test.ts:109–119,146–148,218–225` closed-gate full result, future-plan ntr equality, exact no-event salt list | Same → same; gate closure must not add tier-up/visibility, future plan is not resolved early, no-event Pure creates no new stream. |
| `npc-ntr-c14.test.ts:115–142,209–220` 25/35% skip boundaries, no fabricated event, exact legacy trace and 3 planning salts | Same → same. Visibility adds only approved independent ntr streams; old trace filters ntr out and keeps all old values/order. |
| `guard-bot.test.ts:30–36,150,228–244` deadlines, count*2, 4 baselines, 48 types, replay 1/2 | All unchanged. Baselines are regenerated comparison runs, not fixed expected numeric gameplay hashes; new diagnostics never enter save hashes or command selection. |
| `guard-bot-self.test.ts:85,130,401–408,496–509` invalid-live error, replay envelope, command-list and dynamic hashes | All unchanged. Independent new invariants run after the existing invalid-live refusal to retain its exact error. No committed replay is re-captured. |
| `catalog-golden.test.ts:7–13` full actual==golden, seeds 0/42/20261028, 60 crisis/outside and 20000 ms | All unchanged; make-catalog-golden.ts creates an NPC-free session, no acquisition. Old catalog golden/path proofs are protected. |
| `persistence/__tests__/fixtures/society-v18/*.json` (10 files) and old v14–v17 fixtures/default-key lists | All bytes unchanged. Existing NTR shape is reused; no migration, new key, generator draw or ruleset change. |
| `ui/__tests__/npc-interaction-forecast.test.ts:103,109–115` exact maps and projected order/outside/goods | Same → same for empty-NTR ordinary fixtures; raw-post parity receives new core/simulation regressions. |
| `ui/__tests__/report-letters.test.ts` hand-authored reports, `tests/e2e/npc-actions.spec.ts:129–135`, `npc-bonds.spec.ts:200–208` exact displayed lists | Same → same. Current ntr union is not rendered until E4; these are existing first-tick/hand-authored report and intent/arc lines. No UI selector/renderer/test edit is proposed. |
| `tests/e2e/character-life-navigation.helpers.ts:651–652` complete baseReport equality | Same → same. Do not add another stripped field; inspected city navigation fixtures do not carry active NTR outcomes. |
| `tests/e2e/first-download.spec.ts:8,49` 250000 and under 250000 B gzip | Same → same, C6/C7 override old 200000 wording. Later candidate reports its delta against d1265edd; no Step 0 build. |
| `fixtures/p7e-e2-main-baseline.json` blob ae891b43, hash 010bb061… | Same bytes and 4-scenario/28-result oracle → same; absent from editable allowlist. |

## Route sweep: writers and commands

All rows are current-main source reads, re-pinned from the earlier C15 sweep. Every direct NTR writer currently lives in ntr-week, the two shared clearing callers, or initialization; E2b adds behavior inside the proposed paths only.

| Route / current location | Fields relevant to E2b | Existing acceptance / before → after |
|---|---|---|
| END_WEEK `character-life-command.ts:82–85,117–148,198`; `npc-interaction-week.ts:77–80` | all behavior fields | Detached NPC roster; household/bond/arc/secret then NTR, final live validation. Before warning-only step → full behavior in existing order. No additional gate route. |
| Shared skip `core/ntr/rules.ts:27–32`; planner `npc-ntr-week.ts:115` | planned.kind/week/absent, letGo, lanes | Existing pure current-work-week predicate. Before planner-only mirror → also both post entry points. No event-free persistent key. |
| `ASSIGN_NPC/UNASSIGN_NPC`, `world-npc.ts:48–56` | postTileId (class/style context; no saved event-post ID) | Unique valid city slots, Hall only; existing commands own next state and keep ntr fields. Resolve post-class inputs from current actual post, as no old-post save key exists. |
| `MOVE_NPC_HOME`, `world-npc.ts:36–46`; `MOVE_TO_ROOM`, `mansion-command.ts:20–30,100–107` | home, post, planned/choice | Successful Mansion helper already clears plan/choice and post; failed moves publish nothing. Hall-to-Hall stays eligible. Discovered/cards/lastTier stay valid history; no new clearing requested. |
| `BUILD/REPLACE/UPGRADE/SET_ENABLED`, `world-npc-apply.ts:13–19` | home/post building, current post class | Occupied-home replacement blocked, invalid/replaced posts cleared on the owned roster; fixed estate protected. Upgrade retains building type. No extra E2b route edit found. |
| `ANSWER_NOTICE` request decline, `household-week.ts:139–152` | affection -> gate -> plan/choice | Already calls shared gate cleanup before final validation; ntr behavior fields are retained. Request accept/renew/lifelong change current normal fields, not discovered/cards/style keys. |
| `ANSWER_REFUSAL` force, `npc-interaction-command.ts:139–152` | affection/Mind -> gate/style | C15 already calls shared clearing on the detached NPC after -5 servant affection. Accept/failure settle normal fields; imported Peek remains independent of P7-C pending refusal. |
| `NPC_ACTION` date/gift/intimacy/praise/discipline, `npc-interaction-command.ts:34–73,176–227` | affection, respect, Mind; existing will is read | Current effects stay; style is recomputed from current Mind/preference/flaw/caught, not saved or cached. No production command directly rewrites an existing attraction/preference/flaw ID. E3 alone adds consent/refusal NTR effects. |
| `ANSWER_SECRET`, `npc-secret-command.ts:24–43` | generic relationship writer | Current data's gate-stat change is positive debtor affection +5, so no additional gate closure; no direct NTR write. |
| BUY_NPC / BID_NPC, `npc-acquisition.ts:105–113,150–181`; generator | new NPC plus its ntr/body/default style inputs | New own emptyNtr/body, no inherited plan/card; no new generator draw or default key. |
| SELL_NPC / RELEASE_NPC / notice release, `npc-acquisition.ts:126–145` | remove entire NPC/profile/bonds | No surviving card/event owner or report from removed NPC; no refund of previously spent point. Confirm with new behavior tests, no product path addition. |
| END_WEEK wages/request expiry/departures, `household-week.ts:34–40,54–87`; interaction `:60–65` | affection/home/roster -> gate | Precede NTR; existing gate clear runs before validation. E2b tier loss must clamp to the mean-bond gate and never create this rollback itself. |
| Mansion/training/item/furniture effects | Mind/skill/emotions or post-active status | New post helper reads current training, orderedRest and working filters; equipped skills are scaled only after existing effectiveSkills. E3 letGo request/arc/neglect hooks stay deferred. |
| New behaviour inside `npc-ntr-week.ts` | discovered, confrontation list<=5, lastTier, lastView/caught | Existing strict validators accept unique existing lane IDs, existing tier/view keys, short unique card IDs with week<=closing week, and boolean absence. A non-identifying view may create a card without discovered lane; do not strengthen the validator against that valid case. |
| Remaining law/crisis/levy/donation/robbery/craft/research/NEXT_WEEK commands | no direct listed NTR write | Existing all-or-nothing validation remains; no new command type or fallback cleanup. Any later uncovered route is collected as a new owner decision, not silently allowlisted. |

No uncovered production save route requiring a new E2b edit was found in the bounded current-main sweep. That is a static finding, not a guarantee of future gate results. The outstanding catalog/type/text/weight decisions are explicitly listed, not hidden in this negative claim.

## Every v18 load ingress and downstream helper

| Entry / current file:line | Recovery / E2b acceptance |
|---|---|
| JSON decoder `persistence/character-life-save.ts:50–74` | JSON.parse owns copy; recoverV18NtrPlans at :73 runs before strict full validator. Existing narrow incompatible-part-only repair stays; no recovery is added for malformed E2b fields. |
| Stored-record loader `persistence/session-records.ts:191–207` | Each current NPC captured at :197, shared recovery at :199 before isWorldNpcList. Existing C15 fix covers IndexedDB and memory slots; source store records unchanged. |
| Title file import `ui/CharacterLifeApp.svelte:50–57`; in-game import `TileManagement.svelte:235–251` | Both call JSON decoder first. New valid discovery/cards/lastTier/absence/style inputs use existing shape; no UI raw bypass. |
| Continue/cache and local slot `character-life-session.ts:80–97`; app `:20–25,45–48`; TileManagement `:262–272` | readLocalCharacterLife -> recordsToSession; cache is populated from that result. Both stores share the record boundary. |
| Legacy localStorage `character-life-session.ts:102–123` | Current v18 JSON goes through decoder at :108; migrated record write/read goes through the same loader. Historical chains initialize existing empty keys. |
| `prepareCharacterLifeLoad:43–55` -> `prepareNpcWorldSessionLoad:9–18` -> `prepareWorldSessionLoad:8–15` | Strict downstream captured snapshots; production caller at TileManagement:214 receives recovered state. Not independent raw persistence decoders. |
| Base world/tile JSON and LOAD_TRIAL | No NPC roster in those strict formats; Character Life directly refuses LOAD_TRIAL. No E2b field to recover. |
| v14–v17 upgrades and serializers | Upgrades add the already-defined v18 defaults; serializers validate a detached export. Neither becomes an E2b shape migration or new v18 raw ingress. |
| Direct test/e2e state injection | Uses existing decoder/records helpers or explicitly validated fixture state; not an extra production ingress. Add codec/record round-trips of max cards, identified/unidentified views, tier history and absent events in the new behavior test. |

Validator pins: `ntr/invariants.ts:24–28` closed key order, caught<=3, lastView own catalog key, lastTier existing tier; :43–46 planned exact six keys/valid kind-part/current-or-next week/boolean absent; :49–57 unique discovered and existing lane references, cards<=5, unique <=64-character card ID and week<=current; letGo requires choice=null/cards=[] at :52. `world/npc.ts:79,88–89,97` composes ntr/body, route gate and post checks. Existing body sum/positive-safe-count rules remain. Every proposed writer stays within these rules.

## Search method and coverage limit

Codebase-memory list_projects/index_status/check_index_coverage were read first. Its only relevant index is `haven-retained-city`, generation 2026-10-28T04:50:01Z, on the separate old goods-stock worktree. New NTR paths are missing; tests/e2e scopes have exclusions. It is not evidence about d1265edd. No reindex or worktree was created. All material claims use git-show/grep fallback at the named base.

The untruncated bounded whole-packages/e2e search found **962 matching lines across the paths listed below** for:
`familiarFacePercent|familiar.face|postSkills|postTraits|distracted|confrontations|lastTier|ntr\\.discovered|report.*toStrictEqual|expect\\([^;]*report|Object\\.keys\\([^;]*report|hash|[Bb]aseline`.
JSON was separately inspected as structured baseline/catalog/fixture data; it was excluded from this display to avoid megabyte serialized lines. A broader initial display exceeded the tool output limit and is **not** used for completeness counts. Every changed-pin conclusion above uses the full source file or exact committed line, not a clipped search line.

~~~text
matches=962
packages/core/src/__tests__/catalog-data.test.ts : 26
packages/core/src/__tests__/recipes-catalog.test.ts : 4
packages/core/src/bonds/__tests__/npc-bonds-state.test.ts : 2
packages/core/src/character/__tests__/validate.test.ts : 2
packages/core/src/data/validate.ts : 3
packages/core/src/mansion/__tests__/needs.test.ts : 1
packages/core/src/ntr/__tests__/npc-ntr-data.test.ts : 5
packages/core/src/ntr/__tests__/npc-ntr-state.test.ts : 7
packages/core/src/ntr/body.ts : 1
packages/core/src/ntr/catalog.ts : 3
packages/core/src/ntr/invariants.ts : 4
packages/core/src/ntr/types.ts : 2
packages/core/src/trial/__tests__/items.test.ts : 2
packages/core/src/trial/items.ts : 4
packages/core/src/world/__tests__/npc-generator.test.ts : 2
packages/core/src/world/npc-life.ts : 3
packages/persistence/src/__tests__/npc-life-records.test.ts : 3
packages/persistence/src/__tests__/upgrade-v15.test.ts : 2
packages/persistence/src/__tests__/upgrade-v16.test.ts : 2
packages/persistence/src/__tests__/upgrade-v17.test.ts : 3
packages/simulation/src/__tests__/authority-refusals.test.ts : 2
packages/simulation/src/__tests__/character-life-command.test.ts : 8
packages/simulation/src/__tests__/character-life-observation.test.ts : 5
packages/simulation/src/__tests__/craft-week.test.ts : 12
packages/simulation/src/__tests__/crime-fixtures.test.ts : 5
packages/simulation/src/__tests__/difficulty-week.test.ts : 5
packages/simulation/src/__tests__/end-week-checks.test.ts : 1
packages/simulation/src/__tests__/exhausted-materials.test.ts : 2
packages/simulation/src/__tests__/fixtures/p6b-crafting-path-diff.ts : 1
packages/simulation/src/__tests__/fixtures/p7a-path-diff.ts : 2
packages/simulation/src/__tests__/fixtures/p7a-week-path-diff.ts : 1
packages/simulation/src/__tests__/fixtures/p7b-b2-path-diff.ts : 5
packages/simulation/src/__tests__/fixtures/p7b-b3-path-diff.ts : 3
packages/simulation/src/__tests__/fixtures/p7b-path-diff.ts : 3
packages/simulation/src/__tests__/fixtures/p7d-d1-path-diff.ts : 3
packages/simulation/src/__tests__/fixtures/p7d-d1-path-diff.txt : 1
packages/simulation/src/__tests__/fixtures/p7e-e1-path-diff.ts : 15
packages/simulation/src/__tests__/fixtures/p7e-e1-path-diff.txt : 2
packages/simulation/src/__tests__/fixtures/p7e-e2-path-diff.ts : 16
packages/simulation/src/__tests__/guard-bot-fixes.test.ts : 3
packages/simulation/src/__tests__/guard-bot-self.test.ts : 31
packages/simulation/src/__tests__/guard-bot.test.ts : 9
packages/simulation/src/__tests__/guard-bot/run.ts : 15
packages/simulation/src/__tests__/guard-bot/types.ts : 3
packages/simulation/src/__tests__/home-robbery.test.ts : 7
packages/simulation/src/__tests__/household-week.test.ts : 10
packages/simulation/src/__tests__/item-effects.test.ts : 8
packages/simulation/src/__tests__/items-week.test.ts : 5
packages/simulation/src/__tests__/law-week.test.ts : 5
packages/simulation/src/__tests__/legendary-pending.test.ts : 13
packages/simulation/src/__tests__/lord-health.test.ts : 8
packages/simulation/src/__tests__/mansion-intimate-roles.test.ts : 13
packages/simulation/src/__tests__/mansion-needs-week.test.ts : 20
packages/simulation/src/__tests__/mansion-review-r1.test.ts : 2
packages/simulation/src/__tests__/mansion-review-r2.test.ts : 1
packages/simulation/src/__tests__/mansion-roles.test.ts : 3
packages/simulation/src/__tests__/mansion-training.test.ts : 10
packages/simulation/src/__tests__/mansion-week.test.ts : 14
packages/simulation/src/__tests__/npc-acquisition.test.ts : 5
packages/simulation/src/__tests__/npc-arcs.test.ts : 15
packages/simulation/src/__tests__/npc-auction.test.ts : 1
packages/simulation/src/__tests__/npc-bonds-imports.test.ts : 7
packages/simulation/src/__tests__/npc-bonds-week.test.ts : 15
packages/simulation/src/__tests__/npc-intents.test.ts : 6
packages/simulation/src/__tests__/npc-interaction-consent.test.ts : 3
packages/simulation/src/__tests__/npc-interaction-simple.test.ts : 20
packages/simulation/src/__tests__/npc-interaction-week.test.ts : 25
packages/simulation/src/__tests__/npc-life-week.test.ts : 19
packages/simulation/src/__tests__/npc-ntr-c14.test.ts : 1
packages/simulation/src/__tests__/npc-ntr-imports.test.ts : 2
packages/simulation/src/__tests__/npc-ntr-week.test.ts : 4
packages/simulation/src/__tests__/npc-secrets.test.ts : 14
packages/simulation/src/__tests__/order-commands.test.ts : 3
packages/simulation/src/__tests__/order-tax-week.test.ts : 10
packages/simulation/src/__tests__/order-week.test.ts : 11
packages/simulation/src/__tests__/purse-command.test.ts : 22
packages/simulation/src/__tests__/purse-week.test.ts : 11
packages/simulation/src/__tests__/society-command-transaction.test.ts : 14
packages/simulation/src/__tests__/society-end-week.test.ts : 18
packages/simulation/src/__tests__/society-renewable-support.test.ts : 27
packages/simulation/src/__tests__/society-restore-integrity.test.ts : 1
packages/simulation/src/__tests__/society-stock-integrity.test.ts : 20
packages/simulation/src/__tests__/society-stock-policy-ports.test.ts : 16
packages/simulation/src/__tests__/society-week.test.ts : 11
packages/simulation/src/__tests__/tile-trial-p7b.test.ts : 9
packages/simulation/src/__tests__/world-npc.test.ts : 3
packages/simulation/src/craft-week.ts : 1
packages/simulation/src/npc-ntr-week.ts : 1
packages/simulation/src/order-week.ts : 2
packages/simulation/src/tile-trial-week.ts : 3
packages/simulation/src/workshop-operation.ts : 8
packages/ui/src/__tests__/acquisition-view.test.ts : 1
packages/ui/src/__tests__/crafting-view.test.ts : 6
packages/ui/src/__tests__/items-view.test.ts : 1
packages/ui/src/__tests__/law-view.test.ts : 4
packages/ui/src/__tests__/mansion-furniture-view.test.ts : 1
packages/ui/src/__tests__/mansion-needs-view.test.ts : 2
packages/ui/src/__tests__/mansion-order-forecast.test.ts : 3
packages/ui/src/__tests__/mansion-review-r1.test.ts : 6
packages/ui/src/__tests__/mansion-review-r2.test.ts : 2
packages/ui/src/__tests__/npc-actions-view.test.ts : 10
packages/ui/src/__tests__/npc-bonds-view.test.ts : 13
packages/ui/src/__tests__/npc-interaction-forecast.test.ts : 7
packages/ui/src/__tests__/outside-view.test.ts : 6
packages/ui/src/__tests__/r032-report-order-forecast.test.ts : 4
packages/ui/src/__tests__/report-letters.test.ts : 32
packages/ui/src/__tests__/society-view.test.ts : 3
packages/ui/src/__tests__/v16-load.test.ts : 2
packages/ui/src/__tests__/v17-load.test.ts : 2
tests/e2e/character-life-boundary.spec.ts : 2
tests/e2e/character-life-navigation-accessibility.spec.ts : 5
tests/e2e/character-life-navigation.helpers.ts : 7
tests/e2e/character-life-navigation.spec.ts : 64
tests/e2e/crafting.spec.ts : 4
tests/e2e/crime.spec.ts : 2
tests/e2e/crisis.spec.ts : 2
tests/e2e/first-download.spec.ts : 17
tests/e2e/garrison.spec.ts : 2
tests/e2e/goods-stock.spec.ts : 1
tests/e2e/home-robbery.spec.ts : 1
tests/e2e/import-alert.spec.ts : 2
tests/e2e/items.spec.ts : 8
tests/e2e/laws.spec.ts : 2
tests/e2e/ledger.spec.ts : 12
tests/e2e/mansion-rooms.spec.ts : 2
tests/e2e/npc-actions.spec.ts : 2
tests/e2e/npc-bonds.spec.ts : 14
tests/e2e/npc-sheet.spec.ts : 4
tests/e2e/order.spec.ts : 1
tests/e2e/outside.spec.ts : 1
tests/e2e/purse.spec.ts : 4
tests/e2e/smoke.spec.ts : 8
tests/e2e/society.spec.ts : 1
tests/e2e/storage.spec.ts : 2
tests/e2e/tile-feedback-precision.spec.ts : 1
tests/e2e/tile-population.spec.ts : 1
tests/e2e/tile-save.spec.ts : 1
tests/e2e/tile-trial.spec.ts : 1
tests/e2e/title.spec.ts : 2
~~~

## Numbered committed-source appendix

Each block below is directly numbered from `git show origin/main:<path>` at d1265edd. Blob IDs, rather than working-copy CRLF bytes, pin identity. No source BOM or line ending was rewritten.

### packages/core/src/ntr/rules.ts

Git blob `2cd4fb475afa71ec55b684c02f447d74c9425c88`.

~~~text
16: export function onRoute(session: CharacterLifeSessionState, npc: WorldNpc): boolean {
17:   const home = session.city.tiles.find(tile => tile.id === npc.household.home);
18:   const bond = Math.floor((npc.character.relationshipToPlayer.affection + npc.character.relationshipToPlayer.attraction) / 2);
19:   return home?.building?.typeId === 'retainers-hall' && bond >= NPC_NTR.gate.bondMin;
20: }
21: // Callers own this NPC before changing its pending state.
22: export function clearNtrPlanOutsideRoute(session: CharacterLifeSessionState, npc: WorldNpc): void {
23:   if (onRoute(session, npc)) return;
24:   npc.ntr.planned = null;
25:   npc.ntr.choice = null;
26: }
27: export function ntrPostAbsent(session: CharacterLifeSessionState, npc: WorldNpc, workWeek: number, seed: number): boolean {
28:   if (!onRoute(session, npc)) return false;
29:   if (npc.ntr.planned?.week === workWeek && npc.ntr.planned.kind === 'encounter') return true;
30:   const percent = npc.ntr.letGo ? NPC_NTR.letGo.skipPercent
31:     : npcLevel(npc.ntr).tier === 'corrupted' ? NPC_NTR.tierBehaviour.corrupted.skipPercent : 0;
32:   return percent > 0 && npcLifeRandom(seed, `ntr-skip:${workWeek}:${npc.character.id}`)() < percent / 100;
33: }
34: export function planChancePercent(session: CharacterLifeSessionState, npc: WorldNpc): number {
35:   const rules = NPC_NTR.plan;
36:   return Math.min(rules.capPercent, rules.tierPercent[npcLevel(npc.ntr).tier] + npc.interaction.weeksNeglected * rules.perNeglectWeekPercent +
37:     session.city.society!.corruption / rules.corruptionDivisor + npc.life.arousal / rules.arousalDivisor);
...
57: export function chooseNtrRegular(session: CharacterLifeSessionState, npc: WorldNpc, venue: NtrVenue,
58:   classDraw: number, nameDraw: number): NtrRegular | undefined {
59:   const ids = ['r1', 'r2', 'r3'] as const, ntr = npc.ntr;
60:   const id = ids.find(key => !ntr.regulars.some(man => man.id === key));
61:   if (!id || ntr.regulars.length >= NPC_NTR.regulars.max) return undefined;
62:   const classes = session.city.society!.classes;
63:   const population = { free: classes.free, makers: classes.makers.common + classes.makers.elite,
64:     luminaries: classes.luminaries.common + classes.luminaries.elite, merchants: classes.merchants.common + classes.merchants.elite,
65:     bound: Object.values(classes.bound).reduce((sum, count) => sum + count, 0) };
66:   const weights = NPC_NTR.regulars.classWeights[venue === 'post' ? 'slum' : venue];
67:   const socialClass = weighted((Object.keys(weights) as NtrRegular['socialClass'][]).map(value => ({ value, weight: population[value] * weights[value] })), classDraw);
68:   const names = NPC_NTR.regulars.names.filter(name => !ntr.regulars.some(man => man.name === name));
69:   if (!socialClass || !names.length) return undefined;
70:   return { id, name: names[Math.floor(nameDraw * names.length)], socialClass };
...
~~~

### packages/core/src/ntr/catalog.ts

Git blob `0763eb055af88e06153fae9ed2d2c548ccfeef31`.

~~~text
11:     encounterPercent: Record<'pure' | 'curious' | 'willing' | 'corrupted', number>; laneWeightBonus: number };
12:   regulars: { max: number; familiarFacePercent: number;
13:     classWeights: Record<'tavern' | 'brothel' | 'slum', Record<'merchants' | 'luminaries' | 'free' | 'makers' | 'bound', number>>;
14:     names: string[] };
...
31:   text: { warning: Record<'harassment' | 'encounter', string>; excuse: string[];
32:     event: Record<'harassment' | 'encounter', string>; tierUp: Record<'curious' | 'willing' | 'corrupted', string>;
33:     stranger: string; letGo: string; peeked: string; caught: string; view: Record<string, string> };
34:   peek: { caughtPercent: number; caughtMax: number; coverPerCatchPercent: number; stylePerCatch: number;
35:     spots: Record<'post' | 'tavern' | 'brothel' | 'slum', string>; clearPercent: number;
36:     views: Record<string, { clear: boolean; identifies: boolean; playerArousal: number }>;
37:     spotCover: Record<'post' | 'tavern' | 'brothel' | 'slum', string> };
...
~~~

### packages/core/src/data/npc-ntr.json

Git blob `e834cc19eb6b0a5b78b95256b43297d74db28680`.

~~~text
46:   "regulars": {
47:     "max": 3,
48:     "familiarFacePercent": 30,
49:     "classWeights": {
50:       "tavern": {
51:         "merchants": 3,
52:         "luminaries": 3,
53:         "free": 1,
54:         "makers": 1,
55:         "bound": 1
56:       },
57:       "brothel": {
58:         "makers": 3,
59:         "bound": 3,
60:         "free": 1,
61:         "merchants": 1,
62:         "luminaries": 1
63:       },
64:       "slum": {
65:         "makers": 3,
66:         "bound": 3,
67:         "free": 1,
68:         "merchants": 1,
69:         "luminaries": 1
70:       }
71:     },
72:     "names": [
...
123:   "tierBehaviour": {
124:     "curious": {
125:       "consent": -5,
126:       "affectionPerWeek": -1,
127:       "respectPerWeek": 0
128:     },
129:     "willing": {
130:       "consent": -10,
131:       "affectionPerWeek": -1,
132:       "respectPerWeek": 0,
133:       "jealousyPercent": 50
134:     },
135:     "corrupted": {
136:       "consent": -20,
137:       "refusePercent": 25,
138:       "affectionPerWeek": -2,
139:       "respectPerWeek": -1,
140:       "skipPercent": 25
141:     }
142:   },
143:   "letGo": {
144:     "skipPercent": 35,
145:     "distractedBonusPercent": 70
146:   },
147:   "style": {
148:     "publicMin": 50,
149:     "preference": {
150:       "novelty": 15,
151:       "roleplay": 10,
152:       "privacy": -20,
153:       "tenderness": -10
154:     },
155:     "flaw": {
156:       "proud": -10,
157:       "impatient": 5,
158:       "greedy": 5,
159:       "jealous": 0,
160:       "lazy": 0
161:     },
162:     "coverPercent": 20,
163:     "showOff": {
164:       "joy": 10,
165:       "stress": -10
166:     }
167:   },
168:   "gossip": {
169:     "closenessMin": 60,
170:     "percent": 25
171:   },
172:   "pleas": [
173:     10,
174:     7,
175:     5,
176:     3
177:   ],
178:   "confrontationsMax": 5,
...
246:   "text": {
247:     "warning": {
248:       "harassment": "Someone keeps lingering near {name} at the {venue}.",
249:       "encounter": "{name} seems restless about the {venue}."
250:     },
251:     "excuse": [
252:       "{name} said she was helping at the {venue} late.",
253:       "{name} said she lost track of time.",
254:       "{name} said a friend needed her."
255:     ],
256:     "event": {
257:       "harassment": "A man bothered {name} at the {venue}.",
258:       "encounter": "{name} spent the night with {man} at the {venue}."
259:     },
260:     "tierUp": {
261:       "curious": "{name}: \"Some of the men here look at me differently now.\"",
262:       "willing": "{name}: \"I don't need you to wait up for me.\"",
263:       "corrupted": "{name}: \"You were never there. They were.\""
264:     },
265:     "stranger": "a stranger",
266:     "letGo": "{name} is no longer yours to keep. She goes where she likes.",
267:     "peeked": "You watched through {spot}.",
268:     "caught": "{name} saw you watching.",
269:     "view": {
270:       "shadow": "Only shadows moved behind {spot}.",
271:       "blur": "Two shapes, blurred through {spot}.",
272:       "both": "You saw {name} and {man} clearly.",
273:       "him": "You saw {man} clearly, and part of {name}.",
274:       "her": "You saw {name} clearly; the man stayed half hidden."
275:     }
276:   },
277:   "peek": {
278:     "caughtPercent": 15,
279:     "caughtMax": 3,
280:     "coverPerCatchPercent": 10,
281:     "stylePerCatch": 10,
282:     "spots": {
283:       "post": "a gap in the storeroom door",
284:       "tavern": "the back room",
285:       "brothel": "the wagon behind the Brothel",
286:       "slum": "a boarded window in the alley"
287:     },
288:     "clearPercent": 50,
...
~~~

### packages/core/src/data/validate.ts

Git blob `ffce973116d89917f61332efa7ca7ff8817b981e`.

~~~text
1486: export function validateNpcNtr(value: unknown): NpcNtrCatalog {
1487:     const ref = 'npc-ntr.json#', stat = integerInRange(0, 100), loss = integerInRange(-Number.MAX_SAFE_INTEGER, 0);
1488:     const parts = ['hand', 'mouth', 'breast', 'vagina', 'ass'], venues = ['tavern', 'brothel', 'slum'];
1489:     const spots = ['post', ...venues], tiers = ['pure', 'curious', 'willing', 'corrupted'];
1490:     const fields = (keys: string[], rule: Rule) => ntrObject(Object.fromEntries(keys.map(key => [key, rule])));
1491:     const template = (...tokens: string[]): Rule => (raw, file, field) => {
1492:         text(raw, file, field);
1493:         for (const token of tokens) if (!(raw as string).includes(token)) fail(file, field, 'expected ' + token);
1494:     };
1495:     const bodyParts: Rule = (raw, file, field) => {
1496:         const data = record(raw, file, field);
1497:         for (const key of Object.keys(data)) if (!parts.includes(key)) fail(file, child(field, key), 'unknown part');
1498:         fields(parts, list(text))(data, file, field);
1499:     };
1500:     const views: Rule = (raw, file, field) => {
1501:         ntrMap(ntrObject({ clear: boolean, identifies: boolean, playerArousal: stat }))(raw, file, field);
1502:         if (!Object.values(raw as NpcNtrCatalog['peek']['views']).some(view => view.clear))
1503:             fail(file, field, 'expected at least one clear view');
1504:     };
1505:     try {
1506:         ntrObject({
1507:             marker: literal('TRIAL'), gate: ntrObject({ bondMin: stat }),
1508:             tiers: fields(['curious', 'willing', 'corrupted'], stat), coreSharePercent: stat, settlePerWeek: nonnegative,
1509:             neglectThresholds: fields(['veryClose', 'close', 'warm'], tuple([stat, positive])),
1510:             plan: ntrObject({ tierPercent: fields(tiers, stat), perNeglectWeekPercent: stat, corruptionDivisor: positive,
1511:                 arousalDivisor: positive, capPercent: stat, encounterPercent: fields(tiers, stat), laneWeightBonus: nonnegative }),
1512:             regulars: ntrObject({ max: integerInRange(1, 3), familiarFacePercent: stat,
1513:                 classWeights: fields(venues, fields(['merchants', 'luminaries', 'free', 'makers', 'bound'], positive)), names: ntrNames }),
1514:             intervene: ntrObject({ basePercent: stat, perTierPercent: stat, trustDivisor: positive,
...
1519:             tierBehaviour: ntrObject({ curious: ntrObject({ consent: loss, affectionPerWeek: loss, respectPerWeek: loss }),
1520:                 willing: ntrObject({ consent: loss, affectionPerWeek: loss, respectPerWeek: loss, jealousyPercent: stat }),
1521:                 corrupted: ntrObject({ consent: loss, refusePercent: stat, affectionPerWeek: loss, respectPerWeek: loss, skipPercent: stat }) }),
1522:             letGo: ntrObject({ skipPercent: stat, distractedBonusPercent: stat }),
1523:             style: ntrObject({ publicMin: stat, preference: fields(['novelty', 'roleplay', 'privacy', 'tenderness'], integer),
1524:                 flaw: fields(['proud', 'impatient', 'greedy', 'jealous', 'lazy'], integer), coverPercent: stat,
1525:                 showOff: ntrObject({ joy: stat, stress: loss }) }),
1526:             gossip: ntrObject({ closenessMin: stat, percent: stat }), pleas: ntrPleas, confrontationsMax: positive,
1527:             venues: list(oneOf(...venues)),
1528:             body: ntrObject({ parts: bodyParts, intimacyAct: fields(parts, text),
1529:                 harassmentParts: fields(['mouth', 'breast', 'vagina', 'ass'], text),
1530:                 extras: fields(['mouth', 'vagina'], tuple([text, stat])), labels: ntrMap(text) }),
1531:             text: ntrObject({ warning: fields(['harassment', 'encounter'], template('{name}')), excuse: list(template('{name}')),
1532:                 event: fields(['harassment', 'encounter'], template('{name}')), tierUp: fields(['curious', 'willing', 'corrupted'], template('{name}')),
1533:                 stranger: text, letGo: template('{name}'), peeked: template('{spot}'), caught: template('{name}'), view: ntrMap(text) }),
1534:             peek: ntrObject({ caughtPercent: stat, caughtMax: nonnegative, coverPerCatchPercent: stat, stylePerCatch: stat,
1535:                 spots: fields(spots, text), clearPercent: stat, views, spotCover: fields(spots, text) }),
...
~~~

### packages/core/src/ntr/__tests__/npc-ntr-data.test.ts

Git blob `383bee398d1a6c3e5c7849929f9ddd620c50582b`.

~~~text
48:     },
49:     "laneWeightBonus": 10
50:   },
51:   "regulars": {
52:     "max": 3,
53:     "familiarFacePercent": 30,
54:     "classWeights": {
55:       "tavern": {
56:         "merchants": 3,
...
344:   try { run(); } catch (caught) { error = caught; }
345:   expect(error).toBeInstanceOf(core.CatalogError);
346:   expect((error as Error).message).toBe(message);
347: }
348: it('D001 exports the complete approved catalog including all five Peek views', () => {
349:   expect(Reflect.get(core, 'NPC_NTR')).toStrictEqual(EXPECTED);
350: });
351: it('D002 validates the real JSON data to the complete approved value', () => {
352:   const validate = validator();
353:   const raw: unknown = JSON.parse(readFileSync(new URL('../../data/npc-ntr.json', import.meta.url), 'utf8'));
354:   expect(validate(raw)).toStrictEqual(EXPECTED);
355: });
356: it('D003 freezes the exported catalog and nested Peek data', () => {
357:   const value: unknown = Reflect.get(core, 'NPC_NTR');
358:   expect(value).toStrictEqual(EXPECTED);
359:   const catalog = value as typeof EXPECTED;
360:   expect([Object.isFrozen(catalog), Object.isFrozen(catalog.peek), Object.isFrozen(catalog.peek.views),
361:     Object.isFrozen(catalog.peek.views.both), Object.isFrozen(catalog.body.parts)]).toStrictEqual([true, true, true, true, true]);
...
392: const percentages = ['coreSharePercent', 'plan.tierPercent.pure', 'plan.capPercent', 'plan.encounterPercent.corrupted',
393:   'regulars.familiarFacePercent', 'intervene.basePercent', 'tierBehaviour.corrupted.refusePercent',
394:   'tierBehaviour.corrupted.skipPercent', 'letGo.skipPercent', 'letGo.distractedBonusPercent',
395:   'style.coverPercent', 'gossip.percent', 'peek.caughtPercent', 'peek.clearPercent', 'peek.coverPerCatchPercent'];
396: it.each(percentages.flatMap(path => [-1, 101, 0.5].map(value => [path, value] as const)))(
397:   'D005 rejects percent %s = %s', (path, value) => {
398:     const validate = validator(), raw = structuredClone(EXPECTED);
399:     put(raw, path, value);
400:     exactError(() => validate(raw), 'npc-ntr.json#' + path + ': expected integer in [0, 100]');
401:   },
...
~~~

### packages/core/src/trial/items.ts

Git blob `c06d822634616c0b789cfa9dc38070c7bf6ce7f0`.

~~~text
180:     const bonus=ITEM_TRIAL.bonuses[d.rarity],m=d.slot==='set'?ITEM_TRIAL.setMultiplier:1;
181:     if(d.mainStat)result[d.mainStat]+=bonus.main*m;
182:     if(d.secondaryStat)result[d.secondaryStat]+=bonus.secondary*m;
183:   }
184:   for(const key of Object.keys(result) as Skill[])result[key]=Number.isFinite(result[key])?Math.min(100,Math.max(0,result[key])):0;
185:   return result;
186: }
187: export function buildItemWeekContext(session:CharacterLifeSessionState):ItemWeekContext {
188:   const equipped=session.city.society!.items.equipped;
189:   const definitions=(id:string)=>Object.values(Object.hasOwn(equipped,id)?equipped[id]:{}).map(i=>ITEM_CATALOG[i.defId]);
190:   const player=definitions(session.player.character.id),postSkills:Record<string,Skills>={},postTraits:Record<string,string[]>={};
191:   const traits=(defs:ItemDefinition[],socialClass:string|null)=>defs.filter(d=>applies(d,socialClass)&&d.trait).map(d=>d.trait!);
192:   for(const npc of session.npcs)if(npc.postTileId&&npcCityPostActive(npc)&&npc.life.working){
193:     const worn=definitions(npc.character.id),socialClass=npc.character.socialClass;
194:     postSkills[npc.postTileId]=effectiveSkills(npc.character.skills,worn,socialClass);postTraits[npc.postTileId]=traits(worn,socialClass);
195:   }
196:   return {postSkills,postTraits,playerSkills:effectiveSkills(session.player.character.skills,player,null),playerTraits:traits(player,null),
197:     playerRegen:player.filter(d=>d.kind==='player'&&applies(d,null)).reduce((n,d)=>n+(d.regen??0)*(d.slot==='set'?ITEM_TRIAL.setMultiplier:1),0)};
198: }
...
~~~

### packages/simulation/src/workshop-operation.ts

Git blob `e9b8cdd447493f961eddfeb5cc0b824967b06ba6`.

~~~text
10: // The panel has posted NPCs; End Week already has their effective item context.
11: // Both forms feed the same allocation below, without a Player dependency.
12: function postContext(state:TileTrialState,context:ItemWeekContext|readonly WorldNpc[]|undefined):PostContext|undefined {
13:   if(!context||'postSkills' in context)return context;
14:   const equipped=state.society!.items.equipped,postSkills:PostContext['postSkills']={},postTraits:PostContext['postTraits']={};
15:   for(const npc of context)if(npc.postTileId&&npcCityPostActive(npc)&&npc.life.working){
16:     const worn=Object.values(Object.hasOwn(equipped,npc.character.id)?equipped[npc.character.id]:{}).map(item=>ITEM_CATALOG[item.defId]);
17:     postSkills[npc.postTileId]=effectiveSkills(npc.character.skills,worn,npc.character.socialClass);
18:     postTraits[npc.postTileId]=worn.filter(d=>isWearable(d)&&isOpenItemSlot(d.slot)&&(!d.exclusiveClass||d.exclusiveClass===npc.character.socialClass)&&d.trait).map(d=>d.trait!);
19:   }
20:   return {postSkills,postTraits};
...
~~~

### packages/simulation/src/npc-ntr-week.ts

Git blob `88eb74036df8a7d5680db834bdc90bce1f3bd178`.

~~~text
27: function regularLane(session: Session, npc: WorldNpc, event: NtrPlanned, seed: number): LaneId {
28:   if (event.kind !== 'harassment' || event.laneId !== 'strangers' || npc.ntr.regulars.length >= NPC_NTR.regulars.max) return event.laneId;
29:   const draw = npcLifeRandom(seed, `ntr-regular:${event.week}:${npc.character.id}`);
30:   const face = draw(), socialClass = draw(), name = draw();
31:   if (face >= NPC_NTR.regulars.familiarFacePercent / 100) return event.laneId;
32:   const regular = chooseNtrRegular(session, npc, event.venue, socialClass, name);
33:   if (!regular) return event.laneId;
34:   npc.ntr.regulars = [...npc.ntr.regulars, regular];
35:   npc.ntr.lanes = [...npc.ntr.lanes, { id: regular.id, live: 0, core: 0 }].sort((a, b) => laneOrder.indexOf(a.id) - laneOrder.indexOf(b.id));
36:   return regular.id;
...
57: function outcome(session: Session, npc: WorldNpc, event: NtrPlanned, seed: number, cityGain: number): { laneId: LaneId; cityGain: number } {
58:   const tier = npcLevel(npc.ntr).tier;
59:   const laneId = regularLane(session, npc, event, seed), lane = npc.ntr.lanes.find(row => row.id === laneId)!;
60:   const approved = !npc.ntr.letGo && npc.ntr.boundaries[event.laneId]?.[event.kind] === true;
61:   if (approved) npc.ntr.sharing = { ...npc.ntr.sharing };
62:   const meter = approved ? npc.ntr.sharing : lane;
63:   npc.body = { ...npc.body };
64:   const how = approved ? 'shared' : 'cheating';
65:   if (event.kind === 'harassment') {
66:     const rules = NPC_NTR.outcomes.harassment;
67:     gain(meter, rules.live + (neglected(npc) ? rules.neglectLive : 0));
68:     if (tier === 'pure') npc.life.stress = clamp(npc.life.stress + rules.pureStress);
69:     npc.life.arousal = clamp(npc.life.arousal + rules.arousal);
70:     addBody(npc.body, event.part, NPC_NTR.body.harassmentParts[event.part], laneId, how);
...
90: // Like the other interaction steps, this mutates the caller's detached closing
91: // session. The dispatcher and standalone callers own each NPC before any write.
92: export function runNtrStep(session: Session, input: { week: number; seed: number }): InteractionReport['ntr'] {
93:   const lines: NonNullable<InteractionReport['ntr']> = [], eventWeek = input.week - 1;
94:   const ordered = [...session.npcs].sort((a, b) => a.character.id < b.character.id ? -1 : a.character.id > b.character.id ? 1 : 0);
95:   let cityGain = 0;
96:   for (const npc of ordered) {
97:     const ntr = npc.ntr, eligible = onRoute(session, npc);
98:     let eventLane: LaneId | undefined;
99:     if (!eligible || ntr.planned !== null && !isNtrEventPart(ntr.planned.kind, ntr.planned.part)) { ntr.planned = null; ntr.choice = null; }
100:     else if (ntr.planned?.week === eventWeek) {
101:       const event = ntr.planned;
102:       if (stopped(npc, event, input.seed)) eventLane = event.laneId;
103:       else { const resolved = outcome(session, npc, event, input.seed, cityGain); eventLane = resolved.laneId; cityGain = resolved.cityGain; }
104:       ntr.planned = null; ntr.choice = null;
105:     }
106:     for (const lane of ntr.lanes) if (lane.id !== eventLane) lane.live = Math.max(lane.core, lane.live - NPC_NTR.settlePerWeek);
107:   }
108:   // Every outcome (including city Corruption) is final before any next-week roll.
109:   for (const npc of ordered) {
110:     const ntr = npc.ntr;
111:     if (!onRoute(session, npc) || ntr.planned !== null) continue;
112:     const draw = npcLifeRandom(input.seed, `ntr-plan:${input.week}:${npc.character.id}`);
113:     ntr.planned = planNtrEvent(session, npc, input.week, [draw(), draw(), draw(), draw(), draw()]);
114:     if (ntr.planned) {
115:       ntr.planned.absent = ntrPostAbsent(session, npc, input.week, input.seed);
116:       lines.push({ npcId: npc.character.id, line: 'warning', text: NPC_NTR.text.warning[ntr.planned.kind]
117:         .replaceAll('{name}', npc.character.name).replaceAll('{venue}', venueName(session, npc, ntr.planned.venue)) });
118:     }
119:   }
120:   return lines.length ? lines : undefined;
...
~~~

### packages/simulation/src/npc-interaction-week.ts

Git blob `398947236fe440b9c89a66f098b81320e4042a9c`.

~~~text
42:   const attentionTotal = [...attention.values()].reduce((sum, count) => sum + count, 0);
43:   for (const npc of ordered) {
44:     if (npc.character.relationshipToPlayer.affection < NPC_INTERACTION.jealousy.affectionMin) continue;
45:     const own = attention.get(npc.character.id) ?? 0, others = attentionTotal - own;
46:     const rivalAttention = session.bonds.some(bond => bond.rivalry >= NPC_BONDS.bonds.jealousyRival.rivalryMin &&
47:       ((bond.a === npc.character.id && attention.has(bond.b)) || (bond.b === npc.character.id && attention.has(bond.a))));
48:     const base = Math.min(NPC_INTERACTION.jealousy.weeklyCap, NPC_INTERACTION.jealousy.perAction * others +
49:       (rivalAttention ? NPC_BONDS.bonds.jealousyRival.add : 0));
50:     const delta = others > 0 ? interactionDelta(npc, base / (own > 0 ? 2 : 1), [['jealous', NPC_INTERACTION.traits.jealous.gainMultiplier]])
51:       : -NPC_INTERACTION.jealousy.decay;
52:     npc.character.emotions.jealousy = others > 0 && darkTier > 0
53:       ? interactionStat(npc, npc.character.emotions.jealousy, base / (own > 0 ? 2 : 1), [['jealous', NPC_INTERACTION.traits.jealous.gainMultiplier]], 100 + NPC_BONDS.lordTraits.dark.jealousyPerTierPercent * darkTier)
54:       : Math.min(100, Math.max(0, Math.trunc(npc.character.emotions.jealousy + delta)));
55:   }
56:   for (const npc of ordered) {
57:     npc.interaction.weeksNeglected = attention.has(npc.character.id) ? 0
58:       : lightTier >= NPC_BONDS.lordTraits.light.slowNeglectAtTier && input.week % 2 !== 0 ? npc.interaction.weeksNeglected : trialSafe(npc.interaction.weeksNeglected + 1);
...
77:   const bonds = runBondStep(session, input);
78:   const { arcs, trait } = runArcStep(session, input);
79:   const secrets = runSecretStep(session, input);
80:   const ntr = runNtrStep(session, input);
81:   for (const npc of ordered) npc.interaction.consentLocked = false;
82:   session.player.actions = createPlayerActionLog(input.week, session.player.needs.trainingSkill !== null);
83:   if (!actions.length && !requests.length && !expired.length && !unasked.length && !bonds.length && !arcs.length && !trait && !secrets.length && !ntr?.length) return { session, report: undefined, recovered };
84:   const report: InteractionReport = { actions, requests, expired, ...(unasked.length ? { unasked } : {}), ...(bonds.length ? { bonds } : {}),
85:     ...(arcs.length ? { arcs } : {}), ...(trait ? { trait } : {}), ...(secrets.length ? { secrets } : {}), ...(ntr?.length ? { ntr } : {}) };
86:   for (const row of actions) Object.freeze(row);
87:   Object.freeze(actions); Object.freeze(report.requests); Object.freeze(report.expired);
88:   if (report.unasked) Object.freeze(report.unasked);
89:   if (report.bonds) { for (const row of report.bonds) Object.freeze(row); Object.freeze(report.bonds); }
90:   if (report.arcs) { for (const row of report.arcs) Object.freeze(row); Object.freeze(report.arcs); }
91:   if (report.trait) Object.freeze(report.trait);
92:   if (report.secrets) Object.freeze(report.secrets);
93:   if (report.ntr) { for (const row of report.ntr) Object.freeze(row); Object.freeze(report.ntr); }
94:   Object.freeze(report);
95:   return { session, report, recovered };
...
~~~

### packages/core/src/ntr/invariants.ts

Git blob `8e571ab25812b4ea965b4d6df16e7348c80531ae`.

~~~text
22: export function isNpcNtr(raw: unknown, week: number): raw is NpcNtr {
23:   try {
24:     if (!count(week) || week < 1 || !hasWeeklyKeys(raw, ['lanes', 'regulars', 'sharing', 'pleas', 'caught', 'lastView',
25:       'planned', 'choice', 'discovered', 'confrontations', 'letGo', 'boundaries', 'lastTier']) ||
26:       !meter(raw.sharing) || !count(raw.pleas) || !count(raw.caught) || raw.caught > NPC_NTR.peek.caughtMax ||
27:       !(raw.lastView === null || typeof raw.lastView === 'string' && Object.hasOwn(NPC_NTR.peek.views, raw.lastView)) ||
28:       typeof raw.letGo !== 'boolean' || !known(raw.lastTier, ['pure', 'curious', 'willing', 'corrupted'])) return false;
29:     const regulars = readDenseArray(raw.regulars), lanes = readDenseArray(raw.lanes);
30:     if (!regulars || regulars.length > NPC_NTR.regulars.max || !lanes) return false;
31:     const ids = new Set<string>(), names = new Set<string>();
32:     for (const regular of regulars) {
33:       if (!hasWeeklyKeys(regular, ['id', 'name', 'socialClass']) || !known(regular.id, laneOrder.slice(1)) ||
34:           ids.has(regular.id) || !text(regular.name) || names.has(regular.name) ||
35:           !known(regular.socialClass, ['free', 'makers', 'luminaries', 'merchants', 'bound'])) return false;
36:       ids.add(regular.id); names.add(regular.name);
37:     }
38:     const ordered = laneOrder.filter(id => id === 'strangers' || ids.has(id));
39:     if (lanes.length !== ordered.length || lanes.some((lane, i) => !hasWeeklyKeys(lane, ['id', 'live', 'core']) ||
40:         lane.id !== ordered[i] || !stat(lane.live) || !stat(lane.core) || lane.live < lane.core)) return false;
41:     if (raw.planned !== null) {
42:       const planned = raw.planned;
43:       if (!hasWeeklyKeys(planned, ['week', 'kind', 'laneId', 'venue', 'part', 'absent']) ||
44:           planned.week !== week && planned.week !== week + 1 || !kind(planned.kind) || !known(planned.laneId, ordered) ||
45:           !known(planned.venue, ['post', ...NPC_NTR.venues]) || typeof planned.part !== 'string' ||
46:           !isNtrEventPart(planned.kind, planned.part) || typeof planned.absent !== 'boolean') return false;
47:     }
48:     if (!(raw.choice === null || raw.planned !== null && known(raw.choice, ['intervene', 'peek']))) return false;
49:     const discovered = readDenseArray(raw.discovered), cards = readDenseArray(raw.confrontations);
50:     if (!discovered || new Set(discovered).size !== discovered.length || !discovered.every(id => known(id, ordered)) ||
51:         !cards || cards.length > NPC_NTR.confrontationsMax) return false;
52:     if (raw.letGo && (raw.choice !== null || cards.length !== 0)) return false;
53:     const cardIds = new Set<string>();
54:     for (const card of cards) {
55:       if (!hasWeeklyKeys(card, ['id', 'laneId', 'kind', 'week']) || !text(card.id) || cardIds.has(card.id) ||
56:           !known(card.laneId, ordered) || !kind(card.kind) || !count(card.week) || card.week < 1 || card.week > week) return false;
57:       cardIds.add(card.id);
58:     }
59:     if (!map(raw.boundaries)) return false;
60:     return Object.entries(raw.boundaries).every(([id, boundary]) => ordered.includes(id) &&
61:       hasWeeklyKeys(boundary, ['harassment', 'encounter']) && typeof boundary.harassment === 'boolean' && typeof boundary.encounter === 'boolean');
...
~~~

### packages/core/src/ntr/types.ts

Git blob `e1aaad152eea56ad2043f83470637d28ddd3fe6f`.

~~~text
11: export interface NtrPlanned { week: number; kind: NtrEventKind; laneId: LaneId; venue: NtrVenue; part: SexPart; absent: boolean }
12: export interface NtrConfrontation { id: string; laneId: LaneId; kind: NtrEventKind; week: number }
13: export interface NpcNtr {
14:   lanes: NtrLane[]; regulars: NtrRegular[]; sharing: { live: number; core: number }; pleas: number;
15:   caught: number; lastView: string | null; planned: NtrPlanned | null; choice: 'intervene' | 'peek' | null;
16:   discovered: LaneId[]; confrontations: NtrConfrontation[]; letGo: boolean;
17:   boundaries: Partial<Record<LaneId, { harassment: boolean; encounter: boolean }>>; lastTier: NtrTier;
18: }
...
~~~

### packages/core/src/world/npc.ts

Git blob `1dc6c8ece13c8c89974ee00c05673c9a1c2754a9`.

~~~text
69:     const slots = managerSlotTileIds(city), traitIds = WORLD_TRAITS.map(t => t.id), ids = new Set<string>(), posts = new Set<string>();
70:     const names = new Set<string>(), residents = new Map<string, number>();
71:     for (const npc of list) {
72:       const keys = ['character', 'traits', 'postTileId', 'life', 'household'];
73:       if (!hasWeeklyKeys(npc, historical ? keys : [...keys, 'interaction', 'intent', 'arc', 'secret', 'ntr', 'body']) || !isNpcLife(npc.life)) return false;
74:       if (!historical && (!isNpcInteraction(npc.interaction) ||
75:           !(npc.interaction.lastRefusedWeek === null || npc.interaction.lastRefusedWeek <= city.world.week) ||
76:           !(npc.intent === null || isNpcIntent(npc.intent) && npc.intent.week <= city.world.week) ||
77:           !isNpcArc(npc.arc) || npc.arc.stageWeek > city.world.week ||
78:           !(npc.secret === null || isNpcSecret(npc.secret) && npc.secret.sinceWeek <= city.world.week) ||
79:           !isNpcNtr(npc.ntr, city.world.week) || !isNpcBody(npc.body))) return false;
80:       const household = npc.household;
81:       const validateHousehold = historical ? isHistoricalNpcHousehold : isNpcHousehold;
82:       if (!validateHousehold(household)) return false;
83:       const c = npc.character, traits = readDenseArray(npc.traits);
84:       if (!isNamedCharacterRecord(c) || c.gender !== 'female' || c.age < CHARACTER_LIMITS.ageMin ||
85:           npcAge(npc.life, city.world.week) < CHARACTER_LIMITS.ageMin || !Number.isInteger(c.relationshipToPlayer.affection) ||
86:           ids.has(c.id) || names.has(c.name)) return false;
87:       const ntr = npc.ntr as NpcNtr;
88:       if (!historical && ntr.planned !== null && (household.home === 'estate-1' ||
89:           Math.floor((c.relationshipToPlayer.affection + c.relationshipToPlayer.attraction) / 2) < NPC_NTR.gate.bondMin)) return false;
90:       if (c.legalStatus !== (household.status === 'slave' ? 'enslaved' : 'contract_bound') || household.boughtWeek > city.world.week) return false;
91:       if (!traits || !traits.every(t => oneOf(t, traitIds)) || new Set(traits).size !== traits.length) return false;
92:       const capacity = homeBeds(city, household.home);
93:       const used = (residents.get(household.home) ?? 0) + 1;
94:       if (used > capacity) return false;
95:       residents.set(household.home, used);
96:       const post = npc.postTileId;
97:       if (post !== null && (household.home === 'estate-1' || typeof post !== 'string' || !slots.includes(post) || posts.has(post))) return false;
98:       ids.add(c.id); names.add(c.name); if (post !== null) posts.add(post);
...
~~~

### packages/core/src/world/npc-life.ts

Git blob `e06757bc9031d91be9dac33f4553b71fc25a6d2c`.

~~~text
25: 
26: // FNV-1a salts Mulberry32 by identity. This stream never consumes a name,
27: // outside-world or item-market draw, and no random state is shared between NPCs.
28: export function npcLifeRandom(seed: number, salt: string): () => number {
29:   let hash = 2166136261;
30:   for (let i = 0; i < salt.length; i++) hash = Math.imul(hash ^ salt.charCodeAt(i), 16777619) >>> 0;
31:   return createSeededRandom((seed ^ hash ^ 0x4e504c31) >>> 0);
32: }
33: 
...
~~~

### packages/core/src/world/random.ts

Git blob `7af649e6da68c4925c4745724590ae0eee444420`.

~~~text
1: // Mulberry32, outside-gen-01. The caller supplies a validated uint32 seed.
2: export function createSeededRandom(seed: number): () => number {
3:   let state = seed;
4:   return () => {
5:     state = (state + 0x6d2b79f5) | 0;
6:     let word = Math.imul(state ^ (state >>> 15), state | 1);
7:     word ^= word + Math.imul(word ^ (word >>> 7), word | 61);
8:     return ((word ^ (word >>> 14)) >>> 0) / 4294967296;
9:   };
10: }
11: 
...
~~~

### packages/core/src/interaction/types.ts

Git blob `d071730c63be064684f2e01c6999aac971a8f9ee`.

~~~text
18: export interface InteractionReport {
19:   actions: { npcId: string; action: LogAction; outcome: ActionOutcome }[];
20:   requests: string[]; expired: string[];
21:   unasked?: string[];
22:   bonds?: { a: string; b: string; kind: 'friend' | 'closeFriend' | 'rival' | 'lovers' | 'loversEnded' }[];
23:   arcs?: { npcId: string; stage: number; road: 'light' | 'dark' | null }[];
24:   trait?: LordRoad['trait'];
25:   secrets?: string[];
26:   ntr?: { npcId: string; line: 'warning' | 'excuse' | 'event' | 'tierUp' | 'confrontation' | 'letGo' | 'peeked' | 'caught'; text: string }[];
27: }
...
~~~

### packages/simulation/src/__tests__/npc-ntr-week.test.ts

Git blob `747efb4f77bfa00059978e5db60d7ddd3e0d5226`.

~~~text
85: it.each(BASELINE_KINDS)('E2A_BASELINE %s gives complete main result bytes', id => {
86:   expect(compareMainScenario(id)).toBe(({ zero: 8, mansion: 7, 'hall-39': 7, mixed: 6 })[id]);
87: });
...
136: it.each([[25, 0.499999, 'encounter'], [25, 0.5, 'harassment'], [50, 0.699999, 'encounter'], [50, 0.7, 'harassment'],
137:   [75, 0.849999, 'encounter'], [75, 0.85, 'harassment']] as const)('E2A_PLAN Live %i kind edge %s is %s', (live, draw, kind) => {
138:   const s = fixture(); npc(s).ntr.lanes[0] = { id: 'strangers', live, core: live }; rolls({ plan: [0, draw, 0, 0.999999, 0] });
139:   expect(npc(step(s).session).ntr.planned).toStrictEqual({ week: s.city.world.week + 1, kind, laneId: 'strangers', venue: kind === 'encounter' ? 'slum' : 'post', part: kind === 'encounter' ? 'hand' : 'mouth', absent: kind === 'encounter' });
140: });
141: it.each([[0, 'strangers'], [10 / 120, 'r1'], [50 / 120, 'r2'], [0.999999, 'r2']] as const)(
142:   'E2A_PLAN Live plus ten lane weighting at %s selects %s', (draw, laneId) => {
143:     const s = fixture(); regulars(npc(s), [[30, 30], [60, 60]]); rolls({ plan: [0, 0.999999, draw, 0, 0] });
144:     expect(npc(step(s).session).ntr.planned).toStrictEqual({ week: s.city.world.week + 1, kind: 'harassment', laneId, venue: 'post', part: 'mouth', absent: false });
145:   });
146: it('E2A_PLAN preserves a future event and choice without early resolution or duplicate warning', () => {
147:   const s = fixture(); due(s); npc(s).ntr.planned!.week++; npc(s).ntr.choice = 'peek'; rolls({ plan: [0, 0, 0, 0, 0] });
148:   const r = step(s); expect(npc(r.session).ntr).toStrictEqual(npc(s).ntr); expect(npc(r.session).body).toStrictEqual({}); expect(r.lines).toStrictEqual([]);
149: });
150: it('E2A_WARNING uses the actual post name, never a selected regular name', () => {
151:   const s = fixture(); npc(s).postTileId = 'field-1'; regulars(npc(s), [[50, 50]]); rolls({ plan: [0, 0.999999, 0.999999, 0, 0] });
152:   const r = step(s); expect(r.lines).toStrictEqual([{ npcId: npc(s).character.id, line: 'warning', text: `Someone keeps lingering near ${npc(s).character.name} at the Farm.` }]);
153: });
154: it.each([[0.299999, true], [0.3, false]] as const)('E2A_REGULAR familiar-face edge %s creates %s', (draw, yes) => {
155:   const s = fixture(); due(s); const society = s.city.society!;
156:   society.classes = { free: 0, makers: { common: 100, elite: 0 }, luminaries: { common: 0, elite: 0 }, merchants: { common: 0, elite: 0 }, bound: { free: 0, makers: 0, luminaries: 0, merchants: 0 } };
157:   for (const cohort of s.city.world.settlements[s.city.world.activeSettlementId!].cohorts) cohort.count = 0;
158:   s.city.world.settlements[s.city.world.activeSettlementId!].cohorts[0].count = 100;
159:   s.city.tiles.find(tile => tile.id === 'field-1')!.building!.workers = 0;
160:   npc(s).life.history.counters['sex.mouth.outsider'] = 2; npc(s).body = { mouth: { acts: { earlier: { strangers: 2 } }, how: { together: 0, cheating: 2, shared: 0 } } };
161:   rolls({ regular: [draw, 0, 0] }); const n = npc(step(s).session);
162:   expect(n.ntr.regulars).toStrictEqual(yes ? [{ id: 'r1', name: 'Aldric', socialClass: 'makers' }] : []);
163:   expect(n.ntr.lanes).toStrictEqual(yes ? [{ id: 'strangers', live: 0, core: 0 }, { id: 'r1', live: 4, core: 1 }] : [{ id: 'strangers', live: 4, core: 1 }]);
164:   expect(n.body).toStrictEqual({ mouth: { acts: { earlier: { strangers: 2 }, kissing: { [yes ? 'r1' : 'strangers']: 1 } }, how: { together: 0, cheating: 3, shared: 0 } } });
...
197: it.each([['mouth', 'oral', 'swallow', 0.299999, true], ['mouth', 'oral', 'swallow', 0.3, false], ['vagina', 'sex', 'creampie', 0.299999, true], ['vagina', 'sex', 'creampie', 0.3, false]] as const)(
198:   'E2A_EXTRA %s %s %s edge %s creates %s', (part, act, extra, draw, yes) => {
199:     const s = fixture(); due(s, 'encounter', part); rolls({ extra: [0.999999, draw] }); const n = npc(step(s).session);
200:     expect(n.life.sexExp[part]).toStrictEqual({ level: 'novice', exp: 10 }); expect(n.body).toStrictEqual(body(part, act, 'strangers', 'cheating', yes ? extra : undefined));
201:     expect(n.life.history.counters).toStrictEqual({ ['sex.' + part + '.outsider']: 1 });
202:   });
203: it('E2A_DARK four encounters cap city corruption gain at three per week', () => {
204:   const s = fixture(4); for (const n of s.npcs) { n.life.mind = 100; n.character.emotions.shame = 0; n.ntr.planned = { week: s.city.world.week, kind: 'encounter', laneId: 'strangers', venue: 'slum', part: 'hand', absent: true }; }
205:   s.city.society!.corruption = 0; rolls({}); const r = step(s);
206:   expect(r.session.city.society!.corruption).toBe(3); expect(r.session.npcs.map(n => n.character.emotions.shame)).toStrictEqual([0, 0, 0, 0]);
207: });
208: it.each(['harassment', 'encounter'] as const)('E2A_SHARED approved %s raises Sharing and the shared body bucket', kind => {
209:   const s = fixture(); due(s, kind, 'mouth'); npc(s).ntr.boundaries.strangers = { harassment: true, encounter: true }; rolls({}); const n = npc(step(s).session);
210:   expect(n.ntr.lanes).toStrictEqual([{ id: 'strangers', live: 0, core: 0 }]); expect(n.ntr.sharing).toStrictEqual({ live: kind === 'harassment' ? 4 : 6, core: 1 });
211:   expect(n.body).toStrictEqual(body('mouth', kind === 'harassment' ? 'kissing' : 'oral', 'strangers', 'shared')); expect(n.ntr.confrontations).toStrictEqual([]);
...
218: it('E2A_STREAMS NTR cannot move existing seeded random cursors', () => {
219:   const s = fixture(); const salts = ['intent:2:x', 'bond-meet:2', 'lovers:2:a:b', 'secret-reveal:2:x', 'act:2:0:sexExp', 'item:2', 'crime:2', 'robbery:2'];
220:   const generatedBefore = core.generateNpc(42, 2, 'guild', 0);
221:   const live = salts.map(salt => original.random!(42, salt)), control = salts.map(salt => original.random!(42, salt));
222:   expect(live.map(draw => draw())).toStrictEqual(control.map(draw => draw())); vi.mocked(core.npcLifeRandom).mockClear(); step(s);
223:   expect(vi.mocked(core.npcLifeRandom).mock.calls.map(([, salt]) => salt)).toStrictEqual(['ntr-plan:' + (s.city.world.week + 1) + ':' + npc(s).character.id]);
224:   expect(live.map(draw => [draw(), draw(), draw()])).toStrictEqual(control.map(draw => [draw(), draw(), draw()]));
225:   expect(core.generateNpc(42, 2, 'guild', 0)).toStrictEqual(generatedBefore);
...
235: it('E2A_REGULAR post uses Slum weights multiplied by city class population', () => {
236:   const s = fixture(); due(s); const society = s.city.society!;
237:   society.classes = { free: 10, makers: { common: 20, elite: 0 }, luminaries: { common: 30, elite: 0 }, merchants: { common: 40, elite: 0 }, bound: { free: 50, makers: 0, luminaries: 0, merchants: 0 } };
238:   const cohorts = s.city.world.settlements[s.city.world.activeSettlementId!].cohorts; for (const c of cohorts) c.count = 0; cohorts[0].count = 150;
239:   const histogram = { free: 0, makers: 0, luminaries: 0, merchants: 0, bound: 0 };
240:   for (let i = 0; i < 29; i++) {
241:     rolls({ regular: [0, (i + 0.5) / 29, 0] }); const r = step(s);
242:     histogram[npc(r.session).ntr.regulars[0].socialClass]++;
243:   }
244:   expect(histogram).toStrictEqual({ free: 1, makers: 6, luminaries: 3, merchants: 4, bound: 15 });
245: });
...
262: it.each([[false, 0, 'tavern'], [false, 0.499999, 'tavern'], [false, 0.5, 'slum'], [true, 0, 'tavern'], [true, 1 / 3, 'brothel'], [true, 2 / 3, 'slum']] as const)(
263:   'E2A_VENUE Brothel built %s draw %s selects %s', (built, draw, venue) => {
264:     const s = fixture(); npc(s).ntr.lanes[0] = { id: 'strangers', live: 25, core: 25 };
265:     s.city.tiles.find(tile => tile.id === 'service-1')!.building = { typeId: 'tavern', level: 1, workers: 0, enabled: true };
266:     if (built) s.city.tiles.find(tile => tile.id === 'slum-1')!.building = { typeId: 'brothel', level: 1, workers: 0, enabled: true };
267:     rolls({ plan: [0, 0, 0, draw, 0] }); const r = step(s);
268:     expect(npc(r.session).ntr.planned).toStrictEqual({ week: s.city.world.week + 1, kind: 'encounter', laneId: 'strangers', venue, part: 'hand', absent: true });
269:     const label = venue === 'tavern' ? 'Tavern' : venue === 'brothel' ? 'Brothel' : 'Slum';
270:     expect(r.lines).toStrictEqual([{ npcId: npc(s).character.id, line: 'warning', text: `${npc(s).character.name} seems restless about the ${label}.` }]);
271:   });
272: it('E2A_RELOAD a real seeded next-week plan repeats after a codec reload', () => {
273:   const s = fixture(); npc(s).interaction.weeksNeglected = 20;
274:   const first = step(reloaded(s)), second = step(reloaded(s));
275:   expect(npc(first.session).ntr.planned?.week).toBe(s.city.world.week + 1); expect(second).toStrictEqual(first);
...
~~~

### packages/simulation/src/__tests__/npc-ntr-c14.test.ts

Git blob `bb90f2746415df403be12757520014a5c1bf250a`.

~~~text
96: it.each([false, true])('C14_F2 all outcomes precede planning with reversed storage %s', reversed => {
97:   const s = fixture(2), [early, late] = s.npcs;
98:   late.life.mind = 100; due(s, 1, 'encounter', 'hand');
99:   if (reversed) { s.npcs.reverse(); s.profiles.reverse(); }
100:   expect(core.isLiveCharacterLifeSessionState(s)).toBe(true);
101:   rolls();
102:   vi.mocked(core.npcLifeRandom).mockImplementation((seed, salt) => {
103:     const values = salt === `ntr-plan:${s.city.world.week + 1}:${early.character.id}` ? [0.1005, 0, 0, 0, 0]
104:       : salt.startsWith('ntr-extra:') ? [0, 0.999999] : [0.999999];
105:     if (!salt.startsWith('ntr-')) return original.random!(seed, salt);
106:     let index = 0; return () => values[index++] ?? 0.999999;
107:   });
108:   const before = structuredClone(s), next = closing(s), lines = runNtrStep(next, { week: next.city.world.week, seed: 42 });
109:   expect(next.city.society!.corruption).toBe(1);
110:   expect(next.npcs.find(npc => npc.character.id === early.character.id)!.ntr.planned, 'C14_F2 target: final Corruption raises 10 percent to 10.1 percent').toStrictEqual(
111:     { week: s.city.world.week + 1, kind: 'harassment', laneId: 'strangers', venue: 'post', part: 'mouth', absent: false });
112:   expect(lines).toStrictEqual([{ npcId: early.character.id, line: 'warning', text: `Someone keeps lingering near ${early.character.name} at the Retainers' Hall.` }]);
113:   expect(s).toStrictEqual(before);
...
115: it.each([[false, 0.249999, true], [false, 0.25, false], [true, 0.349999, true], [true, 0.35, false]] as const)(
116:   'C14_F3 letGo %s skip draw %s yields %s at the exact catalog boundary', (letGo, draw, absent) => {
117:     const s = fixture(), npc = s.npcs[0]; npc.ntr.letGo = letGo;
118:     if (!letGo) npc.ntr.lanes[0] = { id: 'strangers', live: 75, core: 75 };
119:     const before = structuredClone(s); rolls(undefined, [draw]); vi.mocked(core.npcLifeRandom).mockClear();
120:     expect(skip(s)).toBe(absent);
121:     expect(vi.mocked(core.npcLifeRandom).mock.calls).toStrictEqual([[42, `ntr-skip:${s.city.world.week}:${npc.character.id}`]]);
122:     expect(s).toStrictEqual(before);
123:   });
124: it.each([false, true])('C14_F3 harassment mirrors the scheduled skip for letGo %s', letGo => {
125:   const s = fixture(), npc = s.npcs[0]; npc.ntr.letGo = letGo;
126:   if (!letGo) npc.ntr.lanes[0] = { id: 'strangers', live: 75, core: 75 };
127:   rolls([0, 0.999999, 0, 0, 0], [0]); const next = closing(s);
128:   runNtrStep(next, { week: next.city.world.week, seed: 42 });
129:   expect(next.npcs[0].ntr.planned, 'C14_F3 target: a real harassment plan mirrors skip-only absence').toStrictEqual(
130:     { week: s.city.world.week + 1, kind: 'harassment', laneId: 'strangers', venue: 'post', part: 'mouth', absent: true });
131: });
132: it('C14_F3 event-free skip stays pure and never fabricates a plan after a failed plan roll', () => {
133:   const s = fixture(); s.npcs[0].ntr.letGo = true; rolls([0.999999], [0]);
134:   const next = closing(s); expect(runNtrStep(next, { week: next.city.world.week, seed: 42 })).toBe(undefined);
135:   expect(next.npcs[0].ntr.planned).toBe(null); const before = structuredClone(next);
136:   expect(skip(next)).toBe(true); expect(next).toStrictEqual(before);
137: });
138: it('C14_F3 Pure and closed-gate NPCs do not instantiate a skip stream', () => {
139:   const s = fixture(); rolls(undefined, [0]); vi.mocked(core.npcLifeRandom).mockClear();
140:   expect(skip(s)).toBe(false); s.npcs[0].ntr.letGo = true;
141:   Object.assign(s.npcs[0].character.relationshipToPlayer, { affection: 39, attraction: 39 });
142:   expect(skip(s)).toBe(false); expect(vi.mocked(core.npcLifeRandom).mock.calls).toStrictEqual([]);
...
188: it('C14_F5 pins main legacy draws through a real active-event dispatcher and detects a local stream mutation', () => {
189:   const s = fixture(3), [a, b] = s.npcs;
190:   for (const npc of s.npcs) { npc.interaction.weeksNeglected = 3; npc.secret = { id: 'spy', sinceWeek: 1, revealed: false, answer: null }; }
191:   s.bonds = [{ a: a.character.id, b: b.character.id, closeness: 80, rivalry: 0, lovers: false, since: 1 }];
192:   s.player.character.skills.negotiation = 100; due(s, 0, 'encounter');
193:   expect(core.isLiveCharacterLifeSessionState(s)).toBe(true);
194:   const trace: { seed: number; salt: string; values: number[] }[] = [];
195:   vi.mocked(core.npcLifeRandom).mockImplementation((seed, salt) => {
196:     if (salt.startsWith('ntr-plan:')) return () => 0.999999;
197:     const draw = original.random!(seed, salt);
198:     if (salt.startsWith('ntr-')) return draw;
199:     const row = { seed, salt, values: [] as number[] }; trace.push(row);
200:     return () => {
201:       const sampled = draw(), value = process.env.P7E_C14_MUTATE_LEGACY === '1' && salt.startsWith('lovers:') ? (sampled + 0.5) % 1 : sampled;
202:       row.values.push(value); return value;
203:     };
204:   });
205:   const before = structuredClone(s), result = executeCharacterLifeCommand(s,
206:     { type: 'END_WEEK', expectedRevision: s.city.revision, expectedWeek: s.city.world.week });
207:   expect(result.success).toBe(true); if (!result.success) throw Error(result.error.message);
208:   // Constants captured from committed e762c9d FNV-1a/Mulberry32 declarations, never from the candidate.
209:   expect(trace, 'C14_F5 target: exact baseline legacy salts, call order and consumed outputs').toStrictEqual([
210:     { seed: 42, salt: 'bond-meet:5', values: [0.088946778094396] },
211:     { seed: 42, salt: 'lovers:5:npc_w1_guild_0:npc_w2_guild_0', values: [0.037930839229375124] },
212:     { seed: 42, salt: 'secret-reveal:5:npc_w1_guild_0', values: [0.4146388142835349] },
213:     { seed: 42, salt: 'secret-reveal:5:npc_w2_guild_0', values: [0.20174984051845968] },
214:     { seed: 42, salt: 'secret-reveal:5:npc_w3_guild_0', values: [0.5113143234048039] },
215:   ]);
216:   expect(result.next.bonds.find(bond => bond.a === a.character.id && bond.b === b.character.id)!.lovers).toBe(true);
217:   expect(result.next.npcs.map(npc => npc.secret!.revealed)).toStrictEqual([false, true, false]);
218:   expect(result.next.npcs[0].body.mouth!.acts.oral).toStrictEqual({ strangers: 1 });
219:   expect(vi.mocked(core.npcLifeRandom).mock.calls.filter(([, salt]) => salt.startsWith('ntr-plan:')).map(([, salt]) => salt)).toStrictEqual([
220:     'ntr-plan:5:npc_w1_guild_0', 'ntr-plan:5:npc_w2_guild_0', 'ntr-plan:5:npc_w3_guild_0',
221:   ]);
222:   expect(s).toStrictEqual(before);
...
~~~

### packages/simulation/src/__tests__/npc-interaction-week.test.ts

Git blob `5bc50e96dcd9a9043e3b16c7565bd509315c5b7c`.

~~~text
37: it('request cap uses descending Seek Player score then ordinal id',()=>{ // W002
38:   const s=fixture(6),ids=s.npcs.map(n=>n.character.id),names=s.npcs.map(n=>n.character.name);[80,100,90,90,99,79].forEach((arousal,i)=>npc(s,i).life.arousal=arousal);s.npcs.reverse();s.profiles.reverse();const order=s.npcs.map(n=>n.character.id),r=step(s);expect(r.report).toStrictEqual({...notes([],[ids[1],ids[4],ids[2]]),unasked:[ids[3],ids[0],ids[5]],ntr:[{npcId:ids[0],line:'warning',text:`Someone keeps lingering near ${names[0]} at the Retainers' Hall.`},{npcId:ids[4],line:'warning',text:`Someone keeps lingering near ${names[4]} at the Retainers' Hall.`}]});expect(r.session.npcs.map(n=>n.character.id)).toStrictEqual(order);expect(r.session.npcs.filter(n=>n.household.notice==='request').map(n=>n.character.id).sort()).toStrictEqual([ids[1],ids[2],ids[4]].sort());
...
48:   for(const [strength,affection] of [[0,47],[50,46],[100,44]]){const s=fixture();npc(s).household.notice='request';npc(s).household.will.flaw={id:'impatient',strength};const e=structuredClone(s);e.city.revision++;npc(e).household.notice=null;npc(e).character.relationshipToPlayer.affection=affection;npc(e).interaction.lastRefusedWeek=s.city.world.week;npc(e).character.emotions.sadness=20;expect(ok(imported(s),'ANSWER_NOTICE',{npcId:npc(s).character.id,choice:'decline'}).next).toStrictEqual(e);const r=step(s);expect(npc(r.session).character.relationshipToPlayer.affection).toBe(affection);expect(r.report).toStrictEqual(notes([],[],[npc(s).character.id]));expect(npc(r.session).household.notice).toBe(null);}
49: });
50: it('term end replaces request without an expiry penalty',()=>{ // W006
51:   const s=fixture();npc(s).household.notice='request';npc(s).household.contract!.weeksLeft=1;const r=end(s);expect([npc(r.next).household.notice,npc(r.next).character.relationshipToPlayer.affection,npc(r.next).household.contract!.weeksLeft]).toStrictEqual(['renewal',50,0]);expect(r.report!.household!.notices).toStrictEqual([npc(s).character.name]);expect(r.report!.household!.left).toStrictEqual([]);expect(Object.hasOwn(r.report!,'interactions')).toBe(false);
...
130:   const s=fixture();npc(s).household.notice='request';npc(s).life.arousal=80;const r=step(s);expect(npc(r.session).character.relationshipToPlayer.affection).toBe(47);expect(npc(r.session).household.notice).toBe('request');expect(r.report).toStrictEqual(notes([],[npc(s).character.id],[npc(s).character.id]));
131: });
132: it('request notices preserve active Mansion roles and trainees',()=>{ // W030
133:   let s=mansion(fixture(2));npc(s).household.role='concubine';npc(s).character.relationshipToPlayer.affection=60;s=yard(s);s=ok(s,'SET_TRAINING',{npcId:npc(s,1).character.id,skill:'technical'}).next;for(const n of s.npcs)n.life.arousal=80;const skill=npc(s,1).character.skills.technical,r=end(s);expect(r.next.npcs.map(n=>n.household.notice)).toStrictEqual(['request','request']);expect(r.report!.mansion!.lustPoints).toBe(2);expect(r.report!.mansion!.training).toStrictEqual([{id:npc(s,1).character.id,skill:'technical',gain:1}]);expect(npc(r.next,1).character.skills.technical).toBe(skill+1);expect(npc(r.next).household.role).toBe('concubine');
134: });
135: it('lock clearing precedes next Planning and logs reserve training',()=>{ // W031
136:   const s=fixture();npc(s).interaction.consentLocked=true;const r=step(s);expect(npc(r.session).interaction.consentLocked).toBe(false);expect(r.session.player.actions).toStrictEqual({week:s.city.world.week+1,entries:[],pending:null});expect(core.actionPointsLeft(r.session)).toBe(5);
137:   const t=yard();t.player.needs.trainingSkill='technical';entry(t,0,'training');for(let i=0;i<4;i++)entry(t,0);const trained=step(t);expect(trained.session.player.actions).toStrictEqual({week:t.city.world.week+1,entries:[{seq:0,action:'training',npcId:null,outcome:'done'}],pending:null});expect(core.actionPointsLeft(trained.session)).toBe(4);const closed=end(s),p=ok(closed.next,'NEXT_WEEK').next;expect(command(p,'NPC_ACTION',{npcId:npc(p).character.id,action:'intimacy',part:'hand'}).success).toBe(true);
138: });
139: it('interaction reports omit only all-empty and freeze exact arrays',()=>{ // W032
140:   expect(step(fixture()).report).toBeUndefined();const training=yard();training.player.needs.trainingSkill='technical';entry(training,0,'training');expect(step(training).report).toBeUndefined();const request=fixture();npc(request).life.arousal=80;expect(step(request).report).toStrictEqual(notes([],[npc(request).character.id]));const expiry=fixture();npc(expiry).household.notice='request';expect(step(expiry).report).toStrictEqual(notes([],[],[npc(expiry).character.id]));const both=fixture(2);npc(both).household.notice='request';npc(both).life.arousal=80;entry(both,1);entry(both,1);const r=end(both),a=r.report!.interactions!;expect(a).toStrictEqual(notes([{npcId:npc(both,1).character.id,action:'talk',outcome:'done'},{npcId:npc(both,1).character.id,action:'talk',outcome:'done'}],[npc(both).character.id],[npc(both).character.id]));expect([r.report,a,a.actions,a.requests,a.expired,...a.actions].map(Object.isFrozen)).toStrictEqual([true,true,true,true,true,true,true]);
141: });
142: it('complete C2 command replays preserve bytes and reports',()=>{ // W033
143:   function replay(){let s=staffedTavern(fixture(3));npc(s,2).household.notice='request';npc(s,2).life.arousal=80;s=imported(s);const reports:string[]=[];for(let week=0;week<4;week++){s=act(s,'talk');s=ok(s,'NPC_ACTION',{npcId:npc(s,1).character.id,action:'intimacy',part:'ass'}).next;if(s.player.actions.pending)s=ok(s,'ANSWER_REFUSAL',{choice:'force'}).next;s=npc(s,2).household.notice==='request'?ok(s,'ANSWER_NOTICE',{npcId:npc(s,2).character.id,choice:'accept',part:'mouth'}).next:ok(s,'NPC_ACTION',{npcId:npc(s,2).character.id,action:'praise'}).next;s=act(s,'date');if(s.player.actions.pending)s=ok(s,'ANSWER_REFUSAL',{choice:'accept'}).next;s=ok(s,'NPC_ACTION',{npcId:npc(s,1).character.id,action:npc(s,1).interaction.consentLocked?'praise':'intimacy',...(npc(s,1).interaction.consentLocked?{}:{part:'hand'})}).next;if(s.player.actions.pending)s=ok(s,'ANSWER_REFUSAL',{choice:'accept'}).next;const r=end(s);expect(r.next.npcs.length).toBe(3);reports.push(JSON.stringify(r.report));s=ok(r.next,'NEXT_WEEK').next;}expect(reports.length).toBe(4);return{bytes:bytes(s),reports};}expect(replay()).toStrictEqual(replay());
...
~~~

### packages/simulation/src/__tests__/npc-intents.test.ts

Git blob `68665ef490d0bbba3a494cb30711b303265fcb5a`.

~~~text
116: it('ranks Seek Player requests by score then id with an exact unasked remainder',()=>{ // N017
117:   const s=fixture(6),ids=s.npcs.map(n=>n.character.id);for(const [i,n] of s.npcs.entries()){Object.assign(n.life,{stress:50,arousal:[80,100,90,90,99,79][i]});Object.assign(n.character.relationshipToPlayer,{affection:50,attraction:100,fear:50});Object.assign(n.character.needs,{intimacy:30,recognition:40});n.character.emotions.sadness=5;}
118:   const want={requests:[ids[1],ids[4],ids[2]],unasked:[ids[3],ids[0],ids[5]]};const a=run(s);expect(a.result).toStrictEqual(want);expect(a.next.npcs.map(n=>n.intent!.id)).toStrictEqual(Array(6).fill('seekPlayer'));expect(a.next.npcs.filter(n=>n.household.notice==='request').map(n=>n.character.id).sort()).toStrictEqual([...want.requests].sort());const reversed=structuredClone(s);reversed.npcs.reverse();reversed.profiles.reverse();const b=run(reversed);expect(b.result).toStrictEqual(want);expect(b.next.npcs.map(n=>n.character.id)).toStrictEqual(reversed.npcs.map(n=>n.character.id));
119:   for(const n of s.npcs){n.character.needs.intimacy=40;n.character.needs.recognition=50;n.character.emotions.sadness=10;}const full=interaction(s);expect(full.report).toStrictEqual({actions:[],requests:want.requests,expired:[],unasked:want.unasked,ntr:[{line:'warning',npcId:'npc_w1_guild_0',text:"Someone keeps lingering near Ardis Frostmere at the Retainers' Hall."},{line:'warning',npcId:'npc_w5_guild_0',text:"Someone keeps lingering near Caedra Saltglass at the Retainers' Hall."}]});expect(Object.keys(full.report!)).toStrictEqual(['actions','requests','expired','unasked','ntr']);expect(Object.isFrozen(full.report!.unasked)).toBe(true);
120: });
...
127: it('resumes work after intent relief and merges one recovered event',()=>{ // N020
128:   const s=fixture();Object.assign(s.npcs[0].life,{stress:80,working:false});s.npcs[0].postTileId='field-1';const input=imported(s),before=bytes(input),r=ok(input,'END_WEEK',{expectedWeek:input.city.world.week}),a=r.next.npcs[0],id=a.character.id;
129:   expect(a.life.stress).toBe(76);expect(a.life.working).toBe(true);expect(a.life.history).toStrictEqual({counters:{recovered:1},recent:[{week:r.next.city.world.week,kind:'recovered'}]});expect(r.report!.npcLife).toStrictEqual({exhausted:[],recovered:[id],birthdays:[]});expect(Object.isFrozen(r.report!.npcLife!.recovered)).toBe(true);expect(core.buildItemWeekContext(r.next).postSkills['field-1']).toStrictEqual(a.character.skills);expect(bytes(input)).toBe(before);
130:   const high=fixture();high.npcs[0].postTileId='field-1';Object.assign(high.npcs[0].life,{stress:100,working:false});const resting=ok(imported(high),'NPC_ACTION',{npcId:high.npcs[0].character.id,action:'orderRest'}).next;const closed=ok(resting,'END_WEEK',{expectedWeek:resting.city.world.week});expect([closed.next.npcs[0].life.stress,closed.next.npcs[0].life.working,closed.next.npcs[0].interaction.orderedRest,closed.next.npcs[0].life.history.counters.recovered]).toStrictEqual([72,true,false,1]);
131:   const unassigned=fixture();unassigned.npcs[0].postTileId='field-1';unassigned.npcs[0].life.stress=50;const ordered=ok(imported(unassigned),'NPC_ACTION',{npcId:unassigned.npcs[0].character.id,action:'orderRest'}).next;expect(core.actionPointsLeft(ordered)).toBe(4);const moved=ok(ordered,'UNASSIGN_NPC',{npcId:ordered.npcs[0].character.id}).next;const end=ok(moved,'END_WEEK',{expectedWeek:moved.city.world.week});expect([end.next.npcs[0].life.stress,end.next.npcs[0].postTileId,end.next.npcs[0].interaction.orderedRest]).toStrictEqual([26,null,false]);
132: });
133: it('resolves an imported locked pending refusal before late lock clearing',()=>{ // N021
134:   const s=fixture(),n=s.npcs[0];Object.assign(n.life,{stress:100,working:false,arousal:100});Object.assign(n.character.relationshipToPlayer,{affection:100,attraction:100});n.interaction.consentLocked=true;s.player.actions.entries=[{seq:0,action:'date',npcId:n.character.id,outcome:'refused'}];s.player.actions.pending={seq:0,action:'date',npcId:n.character.id,part:null};const r=ok(imported(s),'END_WEEK',{expectedWeek:s.city.world.week});
135:   expect(r.next.npcs[0].intent).toStrictEqual({id:'rest',week:r.next.city.world.week,hobby:null,factors:['high Stress','high Arousal','sad']});expect(r.next.player.actions.pending).toBe(null);expect(r.next.npcs[0].interaction.consentLocked).toBe(false);expect(r.report!.interactions).toStrictEqual({actions:[{npcId:n.character.id,action:'date',outcome:'refusalAccepted'}],requests:[],expired:[]});
...
~~~

### packages/simulation/src/__tests__/npc-bonds-week.test.ts

Git blob `2d3e899d22591bda317a80f58a0c91efc185ceb6`.

~~~text
19: function neutral(n:core.WorldNpc){Object.assign(n.household,{notice:null,role:null,training:null,obedience:50});if(n.household.status==='servant')n.household.contract={weeksLeft:1000,wageMilli:1000,unpaidWeeks:0,stressHits:0};n.household.will={preference:{id:'privacy',strength:0},flaw:{id:'impatient',strength:0}};Object.assign(n.life,{mind:50,lust:0,arousal:0,stress:0,working:true,hobbies:['reading','cooking']});n.life.history={counters:{},recent:[]};for(const k of core.REQUIRED_RELATIONSHIP)n.character.relationshipToPlayer[k]=0;Object.assign(n.character.needs,{intimacy:100,recognition:100});Object.assign(n.character.emotions,{joy:0,sadness:0,jealousy:0,shame:0});n.interaction=core.createNpcInteraction();n.intent=null;}
20: function fixture(count=2,seed=42):S{const s=town(seed);populate(s,Array<string>(count).fill('estate-2'));Object.assign(stock(s),{gold:1000000,food:1000000,wheat:1000000,wood:1000000,iron:1000000});s.player.actions=core.createPlayerActionLog(s.city.world.week,false);s.npcs.forEach(neutral);return s;}
...
98: it('applies a newly crossed friendship to the following weeks work only',()=>{ // B021
99:   let s=fixture();s.npcs[0].postTileId='field-1';s.npcs[0].life.stress=40;s.bonds=[pair(s,0,1,59)];const first=end(imported(s));expect(first.next.npcs[0].life.stress).toBe(40);expect(first.next.bonds).toStrictEqual([{...s.bonds[0],closeness:62}]);s=ok(first.next,'NEXT_WEEK').next;const second=end(s);expect([first.next.npcs[0].life.stress,second.next.npcs[0].life.stress]).toStrictEqual([40,38]);expect(second.next.bonds).toStrictEqual([{...s.bonds[0],closeness:65}]);
100: });
101: it('adds rival jealousy before cap halving and trait scaling',()=>{ // B022
102:   for(const [rivalry,count,self,strength,want] of [[60,1,false,0,24],[59,1,false,0,22],[60,1,true,0,22],[60,1,false,100,28],[60,5,false,0,30],[60,0,false,0,15]] as const){const s=fixture();s.bonds=[pair(s,0,1,10,rivalry)];s.npcs[0].character.relationshipToPlayer.affection=60;s.npcs[0].character.emotions.jealousy=20;s.npcs[0].household.will.flaw={id:'jealous',strength};for(let seq=0;seq<count;seq++)s.player.actions.entries.push({seq,action:'talk',npcId:s.npcs[1].character.id,outcome:'done'});if(self)s.player.actions.entries.push({seq:s.player.actions.entries.length,action:'talk',npcId:s.npcs[0].character.id,outcome:'done'});const r=interaction(s);expect(r.session.npcs[0].character.emotions.jealousy).toBe(want);expect(r.session.bonds[0].rivalry).toBe(Math.max(0,rivalry-1));}
103: });
104: it('uses old rivalry for jealousy before crossing the next band',()=>{ // B023
105:   const s=fixture();s.bonds=[pair(s,0,1,10,59)];s.npcs.forEach(n=>{n.character.relationshipToPlayer.affection=60;});s.npcs[0].character.emotions.jealousy=50;s.npcs[1].character.emotions.jealousy=55;s.player.actions.entries=[{seq:0,action:'talk',npcId:s.npcs[1].character.id,outcome:'done'}];const first=interaction(s);expect(first.session.bonds[0].rivalry).toBe(61);expect(first.session.npcs.map(n=>n.character.emotions.jealousy)).toStrictEqual([52,50]);expect(first.report).toStrictEqual({actions:[{npcId:s.npcs[1].character.id,action:'talk',outcome:'done'}],requests:[],expired:[],bonds:[{a:s.bonds[0].a,b:s.bonds[0].b,kind:'rival'}]});const next=structuredClone(first.session);next.city.phase='planning';next.player.actions.entries=[{seq:0,action:'talk',npcId:s.npcs[1].character.id,outcome:'done'}];expect(interaction(next).session.npcs[0].character.emotions.jealousy).toBe(56);
...
137: it('reports each newly crossed bond threshold exactly once and freezes all optional rows',()=>{ // B031
138:   for(const [closeness,rivalry,jealous,kind] of [[39,0,false,'friend'],[59,0,false,'closeFriend'],[10,59,true,'rival']] as const){const s=fixture();disjoint(s);s.bonds=[pair(s,0,1,closeness,rivalry)];if(jealous)s.npcs.forEach(n=>{n.character.emotions.jealousy=50;n.character.relationshipToPlayer.affection=60;});const r=run(s);expect(r.events).toStrictEqual([{a:s.bonds[0].a,b:s.bonds[0].b,kind}]);expect(run(planning(r.next)).events).toStrictEqual([]);}
139:   const combined=fixture();disjoint(combined);combined.bonds=[pair(combined,0,1,39,59)];combined.npcs.forEach(n=>{n.character.emotions.jealousy=50;n.character.relationshipToPlayer.affection=60;});expect(run(combined).events).toStrictEqual([{a:combined.bonds[0].a,b:combined.bonds[0].b,kind:'friend'},{a:combined.bonds[0].a,b:combined.bonds[0].b,kind:'rival'}]);
140:   const s=fixture();disjoint(s);s.bonds=[pair(s,0,1,39)];const r=interaction(s),want={actions:[],requests:[],expired:[],bonds:[{a:s.bonds[0].a,b:s.bonds[0].b,kind:'friend'}]};expect(r.report).toStrictEqual(want);expect([r.report,r.report!.actions,r.report!.requests,r.report!.expired,r.report!.bonds,...r.report!.bonds!].map(Object.isFrozen)).toStrictEqual([true,true,true,true,true,true]);expect(Object.keys(r.report!)).toStrictEqual(['actions','requests','expired','bonds']);
141: });
142: it('omits empty new report fields and rejects malformed imported bonds atomically',async()=>{ // B032 control
143:   const empty=town();expect(Object.hasOwn(end(empty).report!,'interactions')).toBe(false);let s=fixture(1);s=ok(s,'BUILD_ROOM',{typeId:'training-yard'}).next;s=ok(s,'SET_TRAINING',{npcId:'player',skill:'management'}).next;expect(Object.hasOwn(end(imported(s)).report!,'interactions')).toBe(false);
144:   const talked=fixture(1),id=talked.npcs[0].character.id,result=end(ok(imported(talked),'NPC_ACTION',{npcId:id,action:'talk'}).next);expect(result.report!.interactions).toStrictEqual({actions:[{npcId:id,action:'talk',outcome:'done'}],requests:[],expired:[]});
145:   const good=fixture(7),save=bytes(imported(good)),store=createMemoryGameStore();await store.replaceSlot('valid',sessionToRecords('valid',good));const rows=JSON.stringify(await store.read('valid'));
146:   for(const kind of ['orphan','sixth','duplicate']){const bad=JSON.parse(save) as {state:S};bad.state.bonds=kind==='sixth'?bad.state.npcs.slice(1).map((_,i)=>pair(bad.state,0,i+1)):kind==='duplicate'?[pair(bad.state),pair(bad.state)]:[{...pair(bad.state),b:'sold-npc'}];const before=JSON.stringify(bad);expect(deserializeCharacterLifeSave(before)).toStrictEqual(invalid);expect(JSON.stringify(bad)).toBe(before);expect(bytes(good)).toBe(save);expect(JSON.stringify(await store.read('valid'))).toBe(rows);}
147: });
148: it('repeats complete weekly intent and bond reports after codec reload and roster reordering',()=>{ // B033
149:   api<BondStep>(simulation,'runBondStep','simulation');
150:   function replay(reload:boolean,reverse:boolean){let s=fixture(4),ids=s.npcs.map(n=>n.character.id);if(reverse){s.npcs.reverse();s.profiles.reverse();}const reports:string[]=[];for(let week=0;week<3;week++){if(week===0){s.npcs.find(n=>n.character.id===ids[0])!.household.notice='request';s=ok(imported(s),'ANSWER_NOTICE',{npcId:ids[0],choice:'decline'}).next;}if(week===1)s=ok(s,'MOVE_NPC_HOME',{npcId:ids[1],homeTileId:'estate-1',roomId:'room-3'}).next;s=ok(s,'NPC_ACTION',{npcId:ids[0],action:'talk'}).next;if(reload)s=imported(s);const r=end(s);expect(r.next.npcs.every(n=>n.intent!==null)).toBe(true);if(week===0)expect(r.next.bonds.length).toBe(2);reports.push(JSON.stringify(r.report));s=ok(r.next,'NEXT_WEEK').next;if(reload)s=imported(s);}return {bytes:bytes(s),reports,npcs:s.npcs.map(n=>({id:n.character.id,intent:n.intent})).sort((a,b)=>a.id.localeCompare(b.id)),bonds:s.bonds};}
151:   const a=replay(false,false),b=replay(true,false);expect(b).toStrictEqual(a);const c=replay(true,true);expect(c.npcs).toStrictEqual(a.npcs);expect(c.bonds).toStrictEqual(a.bonds);expect(c.reports).toStrictEqual(a.reports);
...
~~~

### packages/simulation/src/__tests__/npc-interaction-simple.test.ts

Git blob `8a02ba4a73ba414f11b165039d1c80e2ff1299f3`.

~~~text
390: it('preserves deterministic complete End Week for 100 NPCs across60 weeks', () => {
391:   const measurement = process.env.P7E_E2_MEASURE_MAIN ?? process.env.P7E_E2_MEASURE_CANDIDATE;
392:   if (measurement) {
393:     const expectedHead = process.env.P7E_E2_MEASURE_CANDIDATE ? process.env.P7E_E2_EXPECT_HEAD : undefined;
394:     if (process.env.P7E_E2_MEASURE_CANDIDATE) expect(typeof expectedHead).toBe('string');
395:     const report = measurePinnedMain(measurement, expectedHead);
396:     expect(report.met, JSON.stringify({ capMedianMs: report.capMedianMs, checkpoints: report.rows.map(row => ({ label: row.label, median: row.median, p95: row.p95, max: row.max, cold: row.cold })) })).toBe(true); return;
397:   }
398:   function replay(active = false) {
399:     let state = town() as Session;
400:     populate(state, active ? [...Array<string>(50).fill('estate-2'), ...Array<string>(50).fill('house-5')] : [...Array<string>(30).fill('estate-1'), ...Array<string>(50).fill('estate-2'), ...Array<string>(20).fill('house-5')]);
401:     if (state.player.actions) state.player.actions.week = state.city.world.week;
402:     for (const npc of state.npcs) {
403:       npc.household.contract!.weeksLeft = 1000;
404:       npc.character.relationshipToPlayer.affection = active ? 80 : 50;
405:       if (active) npc.character.relationshipToPlayer.attraction = 80;
406:       npc.household.will = { preference: { id: 'privacy', strength: 0 }, flaw: { id: 'impatient', strength: 0 } };
407:     }
...
441:     if (active) expect(state.npcs.filter(npc => npc.household.home !== 'estate-1' && Math.floor((npc.character.relationshipToPlayer.affection + npc.character.relationshipToPlayer.attraction) / 2) >= 40)).toHaveLength(100);
442:     state = ok(end(state).next, 'NEXT_WEEK').next;
443:     if (active) expect(state.npcs.some(npc => npc.ntr.planned !== null), 'E2A target: on-route replay must exercise next-week NTR plans').toBe(true);
444:     const reports: Readonly<core.TileTrialReport>[] = [];
445:     let posted: string | null = null;
446:     for (let index = 0; index < 60; index++) {
447:       const card = state.city.society!.pendingCard;
448:       if (card) state = ok(state, 'CHOOSE_CARD_OPTION', { cardId: card.id, option: 'pay' }).next;
449:       if (state.player.purse.robbery) state = ok(state, 'ANSWER_ROBBERY', { option: 'pay' }).next;
450:       if (posted !== null) state = ok(state, 'UNASSIGN_NPC', { npcId: posted }).next;
451:       posted = state.npcs[30 + index % 50].character.id;
452:       state = ok(state, 'ASSIGN_NPC', { npcId: posted, tileId: 'field-1' }).next;
453:       state = act(state, 'talk'); state = act(state, 'praise'); state = act(state, 'discipline');
454:       state = act(state, 'orderRest', { npcId: posted });
455:       expect(points(state)).toBe(0);
456:       const closed = end(state); expect(closed.next.npcs).toHaveLength(100);
457:       expect(core.isNpcBondList(closed.next.bonds, closed.next.npcs)).toBe(true);
458:       expect(closed.next.bonds.length <= 250).toBe(true);
459:       for (const npc of closed.next.npcs) expect(closed.next.bonds.filter(b => b.since === closed.next.city.world.week && (b.a === npc.character.id || b.b === npc.character.id)).length <= 1).toBe(true);
460:       expect(closed.next.player.actions).toStrictEqual({ week: state.city.world.week + 1, entries: [{ seq: 0, action: 'training', npcId: null, outcome: 'done' }], pending: null });
461:       reports.push(closed.report!); state = ok(closed.next, 'NEXT_WEEK').next;
462:     }
463:     expect(reports).toHaveLength(60);
464:     return { finalBytes: bytes(state), reports: JSON.stringify(reports) };
465:   }
466:   const activeFirst = replay(true), activeSecond = replay(true);
467:   expect(activeSecond).toStrictEqual(activeFirst);
468:   const first = replay(), second = replay();
469:   expect(second).toStrictEqual(first);
470: }, 600000);
...
~~~

### packages/simulation/src/__tests__/fixtures/p7e-e2-path-diff.ts

Git blob `57f8a66505722158e5ef94129017454d4810f5d9`.

~~~text
11: export const MAIN = 'e762c9d0ca3025347f17b38caba02ae9addec0d8';
12: export const TREE = '3a986f020969da8e5793260ae29d3a55758a3dbc';
13: export const ORACLE = fileURLToPath(new URL('./p7e-e2-main-baseline.json', import.meta.url));
14: export const BASELINE_KINDS = ['zero', 'mansion', 'hall-39', 'mixed'] as const;
...
73: export function captureMainBaseline(): { path: string; sha256: string; scenarios: number; steps: number } {
74:   assertPinnedMain(); assert.equal(existsSync(ORACLE), false, 'The main oracle is a once-only write.');
75:   const baseline: Baseline = { sourceCommit: MAIN, sourceTree: TREE, capturedUtc: new Date().toISOString(),
...
97: export function compareMainScenario(id: Kind): number {
98:   const baseline = readBaseline(); assert.equal(baseline.sourceCommit, MAIN); assert.equal(baseline.sourceTree, TREE);
99:   const scenario = baseline.scenarios.find(row => row.id === id); assert(scenario);
100:   let state = JSON.parse(scenario.initial) as S;
101:   for (const row of scenario.steps) {
102:     assert.equal(JSON.stringify(state), row.input);
103:     const input = JSON.stringify(state), actual = apply(state, row.command);
104:     assert.equal(JSON.stringify(actual), row.result, id + ': full main dispatcher result bytes');
105:     assert.equal(JSON.stringify(state), input); state = actual.next;
106:   }
107:   return scenario.steps.length;
...
116: export function measurePinnedMain(output: string, expectedHead = MAIN) {
117:   assert.equal(existsSync(output), false, 'Do not overwrite a main measurement.');
118:   const oracleHash = () => createHash('sha256').update(readFileSync(ORACLE)).digest('hex');
119:   const oracleSha256 = '010bb061277f8e605b58be59c5a67b2f909a307bbe10a7a092e4956382070834';
120:   const report = { sourceCommit: git('rev-parse', 'HEAD'), sourceTree: git('rev-parse', 'HEAD^{tree}'), baseCommit: MAIN, baseTree: TREE,
121:     mode: expectedHead === MAIN ? 'main' : 'candidate', node: process.version, utcStart: new Date().toISOString(), utcEnd: null as string | null,
122:     method: 'Full END_WEEK dispatch; pending prompts answered through real commands before each Planning checkpoint; clone, validation, logging and output hashing outside timer; 32 warm-ups and 200 measured samples per checkpoint; S1 cold precedes every advance.',
123:     fixture: 'Two Hall homes of 50, all affection/attraction 80 at S1; zero-valued NTR lanes on pinned main.',
124:     status: 'running', capMedianMs: 50, met: false, oracleSha256Before: null as string | null, oracleSha256After: null as string | null,
125:     rows: [] as TimingRow[], preparation: [] as { checkpoint: string; stage: string; week: number; command: Command; milliseconds: number }[],
126:     diagnostic: null as Record<string, unknown> | null };
...
157:     assert.equal(state.npcs.length, 100, JSON.stringify(context)); assert.equal(onRouteCount(state), 100, JSON.stringify(context));
158:     return state;
159:   };
160:   try {
161:     if (expectedHead === MAIN) assertPinnedMain();
162:     else {
163:       assert.equal(git('rev-parse', 'HEAD'), expectedHead, 'Measure the exact committed candidate.');
164:       assert.equal(git('status', '--porcelain=v1', '--untracked-files=all'), '', 'Candidate measurement requires a clean worktree.');
165:     }
166:     report.oracleSha256Before = oracleHash(); assert.equal(report.oracleSha256Before, oracleSha256);
167:     let state = mainFixture('hall-39', 100);
168:     for (const npc of state.npcs) Object.assign(npc.character.relationshipToPlayer, { affection: 80, attraction: 80 });
169:     for (const label of ['S1', 'S12']) {
170:       context = { checkpoint: label, stage: 'checkpoint', index: null, week: state.city.world.week };
171:       if (label === 'S12') for (let index = 0; index < 12; index++) {
172:         state = ready(state);
173:         state = dispatch(state, { type: 'END_WEEK' }, 'advance-end-week', index).result.next;
174:         state = dispatch(state, { type: 'NEXT_WEEK' }, 'advance-next-week', index).result.next;
175:       }
176:       state = ready(state);
177:       const snapshot = structuredClone(state), snapshotPath = output + '.' + label + '-input.json';
178:       writeFileSync(snapshotPath, JSON.stringify(snapshot, null, 2) + '\n', { encoding: 'utf8', flag: 'wx' });
179:       const row: TimingRow = { label, npcs: snapshot.npcs.length, onRoute: onRouteCount(snapshot), bonds: snapshot.bonds.length,
180:         week: snapshot.city.world.week, cold: null, warmups: [], samples: [], median: null, p95: null, max: null, resultSha256: null };
...
182:       const sample = (stage: string, index: number | null) => {
183:         const source = structuredClone(snapshot), { result, milliseconds } = dispatch(source, { type: 'END_WEEK' }, stage, index);
184:         const hash = createHash('sha256').update(JSON.stringify(result)).digest('hex');
185:         if (row.resultSha256 === null) row.resultSha256 = hash; else assert.equal(hash, row.resultSha256, JSON.stringify(context));
186:         return milliseconds;
187:       };
188:       row.cold = sample('cold', null);
189:       for (let index = 0; index < 32; index++) row.warmups.push(sample('warmup', index));
190:       for (let index = 0; index < 200; index++) row.samples.push(sample('measured', index));
191:       const sorted = [...row.samples].sort((a, b) => a - b);
192:       row.median = (sorted[99] + sorted[100]) / 2; row.p95 = sorted[Math.floor(0.95 * sorted.length)]; row.max = sorted[199];
193:       persist(); process.stdout.write('E2A_MAIN_CHECKPOINT ' + JSON.stringify({ ...row, warmups: row.warmups.length, samples: row.samples.length }) + '\n');
194:     }
195:     report.oracleSha256After = oracleHash(); assert.equal(report.oracleSha256After, oracleSha256);
196:     report.met = report.rows.every(row => row.median !== null && row.median < 50);
197:     report.status = 'complete'; report.utcEnd = new Date().toISOString(); persist();
...
~~~

### packages/simulation/src/__tests__/guard-bot/properties.ts

Git blob `c3b2786e6837dbc72072c6838754c05e2fae8672`.

~~~text
54: 
55: // This checker has no run position; the loop attaches its one-based step.
56: export function checkStep(before: CharacterLifeSessionState, beforeText: string,
57:   result: CharacterLifeCommandResult | { thrown: unknown }, observe: boolean): GuardFailure | null {
58:   if (!('thrown' in result) && result.success) {
59:     if (!isLiveCharacterLifeSessionState(result.next))
60:       return failure('P1', 'Successful command returned an invalid live session.');
61:     if (result.next.city.phase === 'planning') {
62:       try {
63:         const decoded = deserializeCharacterLifeSave(saveText(result.next));
64:         if (!decoded.success || !isLiveCharacterLifeSessionState(decoded.state))
65:           return failure('P1', 'Successful command returned a checkpoint that could not be loaded.');
66:       } catch (error) { return failure('P1', 'Successful command could not be saved: ' + String(error)); }
67:     }
68:   }
69:   if (JSON.stringify(before) !== beforeText) return failure('P2', 'Command changed its input.');
70:   if ('thrown' in result) {
...
~~~

### packages/simulation/src/__tests__/guard-bot/types.ts

Git blob `558e507239b1d459710410135b40a94cb53027ec`.

~~~text
4: export type PropertyId = 'P1' | 'P2' | 'P3' | 'P4' | 'P5' | 'P6';
5: export interface GuardRun { seed: number; difficulty: DifficultyId; weeks: number }
6: export interface GuardFailure { property: PropertyId; step: number; message: string }
7: export interface GuardResult {
8:   commands: unknown[];
9:   hashes: string[];
10:   coverage: Record<string, { tried: number; accepted: number }>;
11:   weeksPlayed: number;
12:   fallen: boolean;
13:   failure: GuardFailure | null;
14:   reloadAt?: number;
15: }
...
~~~

### packages/simulation/src/__tests__/guard-bot/run.ts

Git blob `ea650c74cc24d82ef8dada965adbbef6b921b374`.

~~~text
84: export function runGuard(run: GuardRun,
85:   opts: { execute?: Execute; commands?: unknown[]; reloadAt?: number;
86:     onRefusal?: (type: string, code: string, message: string, step: number, detail?: string) => void } = {}): GuardResult {
87:   let state = startSession(run), actions = 0, reportDrawn = false, mustProbeFall = false;
88:   const stalledAttempts = new Map<string, number>();
89:   const random = createSeededRandom(run.seed), execute = opts.execute ?? game.executeCharacterLifeCommand;
90:   const result: GuardResult = { commands: [], hashes: [], coverage: Object.fromEntries(
91:     [...commands.ALL_COMMAND_TYPES, 'MALFORMED'].map(type => [type, { tried: 0, accepted: 0 }])),
92:   weeksPlayed: 0, fallen: false, failure: null };
93:   if (opts.reloadAt !== undefined && (!Number.isSafeInteger(opts.reloadAt) || opts.reloadAt < 1))
94:     throw Error('reloadAt must be a positive step.');
...
145:     result.hashes.push(properties.saveHash(state));
146:     if (failure) { result.failure = { ...failure, step }; break; }
147:     if (wasFallen && fallenRefusal) {
148:       result.fallen = true;
149:       break;
150:     }
151:     if (type === 'END_WEEK' && progressed) {
152:       result.weeksPlayed++;
153:       actions = 0;
154:       reportDrawn = false;
155:     } else if (before.city.phase === 'planning') actions++;
156:     if (type === 'NEXT_WEEK' && progressed) reportDrawn = false;
157:     mustProbeFall = state.city.society!.crisis.stage === 'fallen';
158:     if (mustProbeFall) result.fallen = true;
159:     if (step === opts.reloadAt) {
160:       if (state.city.phase !== 'planning') throw Error('reloadAt must end in Planning.');
161:       const decoded = deserializeCharacterLifeSave(properties.saveText(state));
162:       if (!decoded.success) throw Error('Guard reload failed: ' + decoded.error.code);
163:       state = decoded.state;
164:       result.reloadAt = step;
165:     }
...
~~~

### packages/simulation/src/__tests__/guard-bot.test.ts

Git blob `07f449a8597cc343ac43856e2dc8ce141ef0fb5d`.

~~~text
16: interface RunRecord {
17:   run: GuardRun; role: string; milliseconds: number; steps: number; weeksPlayed: number; fallen: boolean;
18:   reloadAt?: number; failure: GuardResult['failure']; replay: ReplayFile | null;
19: }
...
28: const committed = import.meta.glob<ReplayFile>('./fixtures/guard-bot/*.json', { eager: true, import: 'default' });
29: // Four times each test's maximum in fixed-8/9/10, rounded up to ten seconds.
30: const FIXED_TIMEOUTS: Record<string, number> = {
31:   'fixed-1-normal': 20_000, 'fixed-1-easy': 20_000,
32:   'fixed-2-normal': 20_000, 'fixed-2-easy': 20_000,
33:   'determinism-1': 10_000,
34:   coverage: 10_000, 'committed-replays': 10_000,
35: };
36: const DEEP_TIMEOUT = 3_600_000; // Provisional until this task's first deep measurement.
...
53: function record(run: GuardRun, result: GuardResult, role: string, milliseconds: number,
54:   reloadAt?: number, reference?: GuardResult) {
55:   const replay = result.failure ? toReplay(run, result, reference) : null;
56:   const row: RunRecord = { run, role, milliseconds, steps: result.commands.length,
57:     weeksPlayed: result.weeksPlayed, fallen: result.fallen, ...(reloadAt === undefined ? {} : { reloadAt }),
58:     failure: result.failure, replay };
59:   records.push(row);
...
140:       testTimes.push({ name: 'deep', milliseconds });
141:       const failures = records.filter(row => row.failure !== null);
142:       const failuresByProperty = Object.fromEntries(['P1', 'P2', 'P3', 'P4', 'P5', 'P6'].map(property =>
143:         [property, failures.filter(row => row.failure!.property === property).length]));
144:       const summary = { mode: 'deep', firstSeed: first, seedCount: count, weeks, runs: records.length,
145:         steps: records.reduce((sum, row) => sum + row.steps, 0), failuresByProperty, coverage, milliseconds,
146:         testTimes, replayFiles, records, refusals };
147:       if (output) writeFileSync(join(output, 'summary.json'), JSON.stringify(summary, null, 2) + '\n', 'utf8');
148:       emit('GUARD_DEEP_SUMMARY', summary);
149:       printCoverage();
150:       expect(records).toHaveLength(count * 2);
151:       expect(failures, 'See the complete GUARD_DEEP_SUMMARY above.').toEqual([]);
...
228:     it('tries all 48 command types across the four fixed baselines', () => {
229:       measure('coverage', () => {
230:         expect(cache.size).toBe(4);
231:         expect(Object.keys(coverage).sort()).toEqual([...ALL_COMMAND_TYPES, 'MALFORMED'].sort());
232:         for (const type of ALL_COMMAND_TYPES) expect(coverage[type].tried, type).toBeGreaterThanOrEqual(1);
233:       });
234:     }, FIXED_TIMEOUTS.coverage);
235:     it('replays every committed regression and accepts an empty replay folder', () => {
236:       measure('committed-replays', () => {
237:         for (const [name, file] of Object.entries(committed)) {
238:           expect([1, 2].includes(file.version), name).toBe(true);
239:           expect(Array.isArray(file.commands), name).toBe(true);
240:           const result = runReplay(file);
241:           expect(result.failure, name + ': ' + JSON.stringify(file)).toBeNull();
242:         }
243:       });
244:     }, FIXED_TIMEOUTS['committed-replays']);
...
~~~

### packages/simulation/src/__tests__/guard-bot-self.test.ts

Git blob `88e837da3f51a04e8aa669a9dc6997288e39e214`.

~~~text
14: type PropertyId = 'P1' | 'P2' | 'P3' | 'P4' | 'P5' | 'P6';
15: interface GuardRun { seed: number; difficulty: DifficultyId; weeks: number }
16: interface GuardFailure { property: PropertyId; step: number; message: string }
17: interface GuardResult {
18:   commands: unknown[]; hashes: string[];
19:   coverage: Record<string, { tried: number; accepted: number }>;
20:   weeksPlayed: number; fallen: boolean; failure: GuardFailure | null;
21: }
...
121: it('S01 detects an invalid successful next session as P1 at step 1', () => {
122:   const { run } = bot(), observe = vi.spyOn(observation, 'observeCharacterLife');
123:   let calls = 0, input: S | undefined, before = '';
124:   const execute: Execute = (value, raw) => {
125:     calls++; input = session(value); before = snapshot(input);
126:     expect(Object.isFrozen(input.city)).toBe(true);
127:     return invalidNext(input, raw);
128:   };
129:   const out = run.runGuard(RUN, { commands: Q3, execute });
130:   expect(out.failure).toEqual(p1);
131:   expect(out.commands).toEqual([Q3[0]]);
...
473: it('real executor seed 1 normal survives four weeks and replays exactly', () => {
474:   const { run, properties, commands } = bot(), initial = fresh();
475:   expect(run.startSession(RUN)).toEqual(initial);
476:   expect(initial.player.character.name).toBe('Guard Keeper');
477:   expect(properties.saveHash(initial)).toBe(hash(initial));
478:   const text = properties.saveText(initial);
479:   expect(serializeCharacterLifeSave(initial)).toEqual({ success: true, text });
480:   expect(deserializeCharacterLifeSave(text)).toEqual({ success: true, state: initial });
481:   const out = run.runGuard(RUN);
482:   expect(out.failure).toBeNull(); expect(out.fallen).toBe(false);
483:   expect(out.weeksPlayed).toBe(4);
484:   expect(out.commands.length).toBeGreaterThan(0);
485:   for (const command of out.commands) expect(command).toEqual(JSON.parse(snapshot(command)));
486:   expect(out.hashes).toHaveLength(out.commands.length);
487:   const all = ['BUILD', 'REPLACE', 'UPGRADE', 'NPC_ACTION', 'ANSWER_REFUSAL', 'ANSWER_SECRET',
488:     'SET_WORKERS', 'SET_ENABLED', 'END_WEEK', 'NEXT_WEEK', 'ENACT_LAW', 'REPEAL_LAW',
489:     'CHOOSE_CARD_OPTION', 'ASSIGN_NPC', 'UNASSIGN_NPC', 'MOVE_NPC_HOME', 'ANSWER_NOTICE',
490:     'EXTEND_WALL', 'SET_TRAINING', 'CLEAR', 'SET_RESEARCH', 'BUILD_DEEP_SHAFT',
491:     'BUY_ITEM', 'SELL_ITEM', 'SELL_MATERIAL', 'DESTROY_ITEM', 'EQUIP_ITEM', 'UNEQUIP_ITEM',
492:     'USE_CONSUMABLE', 'BUY_POTION', 'CLAIM_STORED_ITEM', 'PLACE_CRAFT_ORDER', 'CANCEL_CRAFT_ORDER',
493:     'BUY_NPC', 'BID_NPC', 'WITHDRAW_BID', 'SELL_NPC', 'RELEASE_NPC',
494:     'SET_LEVY', 'DONATE_MONEY', 'ANSWER_ROBBERY', 'BUILD_ROOM', 'UPGRADE_ROOM', 'MOVE_TO_ROOM',
495:     'SET_ROLE', 'BUY_FURNITURE', 'MOVE_FURNITURE', 'SELL_FURNITURE'];
496:   expect(commands.ALL_COMMAND_TYPES).toEqual(all);
497:   expect(new Set(commands.ALL_COMMAND_TYPES).size).toBe(48);
498:   expect(Object.keys(out.coverage).sort()).toEqual([...all, 'MALFORMED'].sort());
499:   for (const count of Object.values(out.coverage)) {
500:     expect(Number.isSafeInteger(count.tried)).toBe(true);
501:     expect(Number.isSafeInteger(count.accepted)).toBe(true);
502:     expect(count.tried).toBeGreaterThanOrEqual(0);
503:     expect(count.accepted).toBeGreaterThanOrEqual(0);
504:     expect(count.accepted).toBeLessThanOrEqual(count.tried);
505:   }
506:   const replayed = run.runGuard(RUN, { commands: out.commands });
507:   expect(replayed.failure).toBeNull();
508:   expect(replayed.commands).toEqual(out.commands);
509:   expect(replayed.hashes).toEqual(out.hashes);
...
~~~

### packages/simulation/src/__tests__/end-week-checks.test.ts

Git blob `0bde767c4dc8ce543687b813e65d15cdf1d32a24`.

~~~text
95: // Filled from the recorded functional baseline before the Task 2 RED run.
96: const POST_TASK1_END_WEEK_CLONES = 15;
97: 
98: it('End Week makes no extra copy', () => {
99:   const state = life();
100:   expect(state.npcs).toHaveLength(3);
101:   const clone = vi.spyOn(globalThis, 'structuredClone');
102:   let result;
103:   let cloneCount: number;
104:   try {
105:     result = executeCharacterLifeCommand(state, { type: 'END_WEEK', expectedRevision: state.city.revision, expectedWeek: state.city.world.week });
106:     cloneCount = clone.mock.calls.length;
107:   } finally { clone.mockRestore(); }
108:   expect(result.success).toBe(true);
109:   // Correction 21 clones each NPC once.
110:   expect(cloneCount).toBe(POST_TASK1_END_WEEK_CLONES + state.npcs.length);
111: });
112: 
...
~~~

### packages/simulation/src/__tests__/npc-life-week.test.ts

Git blob `62eb092d9c3bf6fa7a4018208beb74d11c4355cb`.

~~~text
136:   it('excludes exhausted post skills and worn traits, preserving Player context and the assigned post', () => {
137:     const s = session(); s.npcs[0].postTileId = 'field-1';
138:     s.city.society!.items.equipped.npc_w1_guild_0 = { weapon: { id: 1, defId: 'wardens-oath' } };
139:     s.city.society!.items.nextItemId = 2;
140:     const active = buildItemWeekContext(s); expect(active.postTraits['field-1']).toEqual(['warden']);
141:     s.npcs[0].life.working = false;
142:     const before = structuredClone(s), exhausted = buildItemWeekContext(s);
143:     expect(exhausted.postSkills).toEqual({}); expect(exhausted.postTraits).toEqual({});
144:     expect(exhausted.playerSkills).toEqual(active.playerSkills); expect(exhausted.playerTraits).toEqual(active.playerTraits);
145:     expect(exhausted.playerRegen).toBe(active.playerRegen); expect(s).toEqual(before);
146:   });
147:   it('records real assignment, unassignment and replacement clears, but no no-op or rejected history', () => {
...
~~~

### packages/simulation/src/__tests__/craft-week.test.ts

Git blob `4ebd86ff63f2c8a097ae2981f04ebb302fed8b6c`.

~~~text
177:   city.society!.classes.free-=8;city.society!.classes.luminaries.common+=8;city.society!.stocksMilli.herbs=10000;
178:   const stocks=city.world.settlements[city.world.activeSettlementId!].inventory;Object.assign(stocks,{gold:1_000_000,food:1_000_000,wood:1_000_000,iron:1_000_000});city.goodsStock!.amountMilli=1_000_000;
179:   return s;
180: }
181: it('End Week integrates crafted rows after the old item steps using effective posted skill',()=>{
182:   const s=withNpcs(session(),NPC_TEST_KEYS.slice(0,1)),items=s.city.society!.items;
183:   s.npcs[0].postTileId='spec-2';s.npcs[0].character.skills.technical=59;
184:   const gear=add(items,'rare-hand');items.inventory=[];items.equipped.npc_w1_guild_0={hand:gear};
185:   items.workshops={'spec-2':{orders:Array.from({length:6},()=>order(items,'refine-silver')),ready:[]}};
186:   const effective=buildItemWeekContext(s).postSkills['spec-2'].technical;expect(effective).toBeGreaterThanOrEqual(60);expect(effective).toBeLessThan(80);
187:   const r=executeCharacterLifeCommand(s,{type:'END_WEEK',expectedRevision:0,expectedWeek:1});expect(r.success).toBe(true);if(!r.success)throw Error(r.error.code);
188:   expect(r.report!.items.crafted).toHaveLength(3);expect(r.next.city.society!.items.workshops!['spec-2'].orders).toHaveLength(3);
189:   expect(Object.hasOwn(r.report!.items,'workshopsIdle')).toBe(false);
...
~~~

### packages/simulation/src/__tests__/item-effects.test.ts

Git blob `0883974499295b0c0c7c67b391fe5fba1479b469`.

~~~text
9: const skills = { management: 50, technical: 50, medical: 50, combat: 50, negotiation: 50 };
10: function context(tileId?: string, skill = 50): ItemWeekContext {
11:   return { postSkills: tileId ? { [tileId]: { management: skill, technical: skill, medical: skill, combat: skill, negotiation: skill } } : {}, postTraits: {}, playerSkills: { ...skills }, playerTraits: [], playerRegen: 0 };
12: }
...
107: it('Ledger adds 5 percent at her own production post', () => {
108:   const ctx = context('field-1'); ctx.postTraits['field-1'] = ['ledger'];
109:   expect(output('farm','field-1','wheat',ctx)).toBe(output('farm','field-1','wheat')*105/100);
110:   expect(output('processor','plain-1','food',ctx)).toBe(output('processor','plain-1','food'));
111: });
112: it('preserves existing quantities with ctx absent and with skills at or below 50', () => {
113:   const a = fundedCity(), b = structuredClone(a), ctx = context('field-1',0); ctx.playerSkills = { management:0, technical:0, medical:0, combat:0, negotiation:0 };
114:   expect(runTileTrialWeek(b,ctx)).toEqual(runTileTrialWeek(a)); expect(b).toEqual(a);
115:   expect(assassination(undefined,0.49).event?.outcome).toBe('killed');
116:   expect(assassination(undefined,0.51).lordHealthLoss).toBe(20);
117: });
...
~~~

### packages/persistence/src/character-life-save.ts

Git blob `b137b8098380f30590e2cce3b55bbdd7742fe52e`.

~~~text
18: export function recoverV18NtrPlans<T>(snapshot: unknown, validate: (raw: unknown) => raw is T): snapshot is T {
19:   const recovered: Record<string, unknown>[] = [];
20:   const npcs: unknown = Array.isArray(snapshot) ? snapshot
21:     : snapshot && typeof snapshot === 'object' ? Object.getOwnPropertyDescriptor(snapshot, 'npcs')?.value : undefined;
22:   if (Array.isArray(npcs)) for (const npc of npcs) {
23:     const ntr: unknown = npc && typeof npc === 'object' ? Object.getOwnPropertyDescriptor(npc, 'ntr')?.value : undefined;
24:     if (!ntr || typeof ntr !== 'object' || Array.isArray(ntr)) continue;
25:     const planned: unknown = Object.getOwnPropertyDescriptor(ntr, 'planned')?.value;
26:     if (!hasWeeklyKeys(planned, ['week', 'kind', 'laneId', 'venue', 'part', 'absent']) ||
27:         typeof planned.part !== 'string' || !Object.hasOwn(NPC_NTR.body.parts, planned.part)) continue;
28:     const parts = planned.kind === 'harassment' ? NPC_NTR.body.harassmentParts : planned.kind === 'encounter' ? NPC_NTR.body.intimacyAct : null;
29:     if (parts && !isNtrEventPart(planned.kind, planned.part)) {
30:       planned.part = Object.keys(parts)[0]; recovered.push(ntr as Record<string, unknown>);
31:     }
32:   }
33:   if (!validate(snapshot)) return false;
34:   for (const ntr of recovered) { ntr.planned = null; ntr.choice = null; }
35:   return true;
...
69:     const provenance = state && typeof state === 'object' ? outsideProvenance(Object.getOwnPropertyDescriptor(state, 'outside')?.value) : 'malformed';
70:     if (provenance === 'malformed') return fail('INVALID_SAVE_STATE', 'Checkpoint has malformed outside world provenance.');
71:     if (provenance === 'unsupported') return fail('INCOMPATIBLE_SAVE', 'Unsupported outside world generator or scenario. No migration was performed.');
72:     // JSON.parse owns this copy; every other malformed field still fails validation.
73:     if (!recoverV18NtrPlans(state, isCharacterLifeSessionState)) return fail('INVALID_SAVE_STATE', INVALID_STATE);
74:     return { success: true, state };
75:   } catch { return fail('INVALID_SAVE', 'Could not read a valid checkpoint JSON. Your game was preserved.'); }
...
~~~

### packages/persistence/src/session-records.ts

Git blob `aed78fe7f0ea46b4e6300e99a84d0085b6b12466`.

~~~text
191:   for (const r of records.filter(r => r.table === 'characters')) {
192:     const v = r.value as { kind: string; player: PlayerCharacter; npc: WorldNpc; order: number; profile: CharacterProfile; profileOrder: number };
193:     if (!v || !v.profile || v.profile.id !== r.id) bad(r);
194:     if (v.kind === 'player') { if (player || !validPlayer(v.player) || v.player.character.id !== r.id || !isCharacterProfile(v.profile,v.player.character)) bad(r); player = v.player; }
195:     else if (v.kind === 'npc') {
196:       // Recover only on an owned plain-data NPC, never on the source store row.
197:       const npc = (current ? captureSaveData(v.npc) : v.npc) as WorldNpc;
198:       const candidate = [...npcs.map(n => n.npc), npc];
199:       const validNpcList = current ? recoverV18NtrPlans(candidate, (raw): raw is WorldNpc[] => isWorldNpcList(raw, city))
200:         : v17 ? upgradeV17NpcWorldSession({ city, outside, npcs: candidate, bonds: [] }) !== null
201:         : v16 ? upgradeV16NpcWorldSession({ city, outside, npcs: candidate }) !== null
202:         : v15 ? upgradeV15NpcWorldSession({ city, outside, npcs: candidate }) !== null
203:         : historicalHouseholdRuleset.test(meta.rulesetId) ? isHistoricalHouseholdNpcList(candidate, city)
204:           : historicalSocietyRuleset.test(meta.rulesetId) && isHistoricalNpcList(candidate, city, historicalNpcLifeRuleset.test(meta.rulesetId));
205:       if (!validNpcList || npc.character.id !== r.id || !isCharacterProfile(v.profile, npc.character) ||
206:           !Number.isInteger(v.order) || v.order < 0 || !Number.isInteger(v.profileOrder) || v.profileOrder < 0) bad(r);
207:       npcs.push({ npc, order: v.order });
...
~~~

### packages/ui/src/character-life-session.ts

Git blob `ecc9c6ce7386b9a2ad06e14390fd1a0a51537794`.

~~~text
43: export function prepareCharacterLifeLoad(live: CharacterLifeSessionState, loaded: unknown, expectedRevision: number): { success: true; next: CharacterLifeSessionState } | Failure {
44:   try {
45:     const snapshot = captureSaveData(loaded);
46:     const version = savedCityRuleset(snapshot);
47:     const captured = version === V14_RULESET ? upgradeV14Session(snapshot, savedSessionWeek(snapshot))
48:       : version === V15_RULESET ? upgradeV15Session(snapshot, savedSessionWeek(snapshot))
49:       : version === V16_RULESET ? upgradeV16Session(snapshot, savedSessionWeek(snapshot))
50:       : version === V17_RULESET ? upgradeV17Session(snapshot, savedSessionWeek(snapshot)) : snapshot;
51:     if (!isCharacterLifeSessionState(captured)) return fail('Checkpoint must contain a valid complete Character Life session in Planning.');
52:     const base = prepareNpcWorldSessionLoad(live, { city: captured.city,outside: captured.outside,npcs: captured.npcs,bonds: captured.bonds },expectedRevision);
53:     if (!base.success) return base;
54:     const next = { ...base.next,player: structuredClone(captured.player),profiles: structuredClone(captured.profiles) };
55:     return isCharacterLifeSessionState(next) ? { success: true,next } : fail('Checkpoint player or profiles do not match its characters.');
...
80: function readStoredCheckpoint(rows: StoredRecord[]): { success: true; state: CharacterLifeSessionState } | Failure {
81:   try {
82:     const state = recordsToSession(rows);
83:     if (!isPlayableCheckpoint(state)) return fail(OLD);
84:     if (isCharacterLifeSessionState(state)) return { success: true, state };
85:   } catch { /* Classify the failure from the surviving version fields. */ }
86:   return fail(identifiesRuleset(rows, V14_RULESET) ? OLD : DAMAGED_CHECKPOINT_MESSAGE);
87: }
88: 
89: export function readLocalCharacterLife(deps?: CheckpointDeps): Promise<{ success: true; state: CharacterLifeSessionState; warning?: string } | Failure> {
90:   return enqueueCheckpoint(async () => {
91:   const d = deps ?? defaultDeps();
92:   try {
93:     let marker: StoredRecord | null;
94:     try { marker = await d.store.getSystem(MARKER); }
95:     catch (error) { if (deps) throw error; d.store = createMemoryGameStore(); markVolatile(d); marker = null; }
96:     const records = await d.store.read('main');
97:     let loaded = records ? readStoredCheckpoint(records) : fail(NONE);
...
102:       if (!records) {
103:         if (!d.legacy) return fail('Could not read browser storage. Your game was preserved. Use Import checkpoint instead.');
104:         const text = d.legacy.getItem(CHARACTER_LIFE_CHECKPOINT_SOCIETY_KEY);
105:         if (text !== null) {
106:           let raw;
107:           try { raw = JSON.parse(text); } catch { /* The legacy reader handles invalid JSON. */ }
108:           const loaded = deserializeCharacterLifeSave(text);
109:           if ([V14_RULESET, V15_RULESET, V16_RULESET, V17_RULESET].includes(raw?.cityRulesetId) || [V14_RULESET, V15_RULESET, V16_RULESET, V17_RULESET].includes(savedCityRuleset(raw?.state) as string)) {
110:             if (!loaded.success) return fail(OLD);
111:             return warnings.delete(d) ? { ...loaded, warning: BLOCKED } : loaded;
112:           }
113:           if (loaded.success) candidate = sessionToRecords('main',loaded.state);
...
~~~

### packages/ui/src/world-npc-session.ts

Git blob `d0c87bd6a0513dee99e1dc790a753509b9b4a1a4`.

~~~text
9: export function prepareNpcWorldSessionLoad(live: NpcWorldSessionState, loaded: unknown, expectedRevision: number): { success: true; next: NpcWorldSessionState } | Failure {
10:   try {
11:     const snapshot = captureSaveData(loaded);
12:     const version = savedCityRuleset(snapshot);
13:     const captured = version === V14_RULESET ? upgradeV14NpcWorldSession(snapshot) : version === V15_RULESET ? upgradeV15NpcWorldSession(snapshot) : version === V16_RULESET ? upgradeV16NpcWorldSession(snapshot) : version === V17_RULESET ? upgradeV17NpcWorldSession(snapshot) : snapshot;
14:     if (!isNpcWorldSessionState(captured)) return fail('Checkpoint must contain a valid complete NPC world session in Planning.');
15:     const prepared = prepareWorldSessionLoad({ city: live.city, outside: live.outside }, { city: captured.city, outside: captured.outside }, expectedRevision);
16:     if (!prepared.success) return prepared;
17:     const npcs = structuredClone(captured.npcs);
18:     return isWorldNpcList(npcs, prepared.next.city) ? { success: true, next: { ...prepared.next, npcs, bonds: structuredClone(captured.bonds) } } : fail('Checkpoint NPC posts do not match its city.');
19:   } catch { return fail('Could not prepare the NPC world checkpoint. Your game was preserved.'); }
...
~~~

### packages/ui/src/world-session.ts

Git blob `7a99fbb5cb2399f7e01d8088a0c986a01c9b84ec`.

~~~text
8: export function prepareWorldSessionLoad(live: WorldSessionState, loaded: unknown, expectedRevision: number): { success: true; next: WorldSessionState } | Failure {
9:   try {
10:     const snapshot = captureSaveData(loaded);
11:     const version = savedCityRuleset(snapshot);
12:     const captured = version === V14_RULESET ? upgradeV14WorldSession(snapshot) : version === V15_RULESET ? upgradeV15WorldSession(snapshot) : version === V16_RULESET ? upgradeV16WorldSession(snapshot) : version === V17_RULESET ? upgradeV17WorldSession(snapshot) : snapshot;
13:     if (!isWorldSessionState(captured)) return fail('Checkpoint must contain a valid complete world session in Planning.');
14:     const result = executeTileTrialCommand(live.city, { type: 'LOAD_TRIAL', expectedRevision, snapshot: captured.city });
15:     return result.success ? { success: true, next: { city: result.nextState, outside: captured.outside } } : fail(result.error.message);
16:   } catch { return fail('Could not prepare the world checkpoint. Your game was preserved.'); }
17: }
...
~~~

### packages/simulation/src/mansion-command.ts

Git blob `334d8c87131062d975db6768169b3fe037d305de`.

~~~text
20: export function moveNpcToMansionRoom(state: NpcWorldSessionState, npc: WorldNpc, roomId: string): { code: RoomMoveErrorCode; message: string } | null {
21:   const room = state.city.society?.mansion.rooms.find(row => row.id === roomId);
22:   if (!room) return { code: 'INVALID_COMMAND', message: 'Select a Mansion room.' };
23:   const code = canMoveToMansionRoom(state.city, state.npcs, npc, room);
24:   if (code) return { code, message: moveMessages[code] };
25:   if (npc.household.home !== MANSION_TILE_ID) npc.household.training = null;
26:   npc.household.home = MANSION_TILE_ID;
27:   npc.household.room = room.id;
28:   npc.postTileId = null;
29:   npc.ntr.planned = null;
30:   npc.ntr.choice = null;
31:   return null;
32: }
...
100:     } else if (type === 'MOVE_TO_ROOM') {
101:       const npc = next.npcs.find(row => row.character.id === raw.npcId);
102:       if (typeof raw.roomId !== 'string' || typeof raw.npcId !== 'string') return fail('INVALID_COMMAND', 'Select an NPC and Mansion room.');
103:       if (!npc) return fail('UNKNOWN_NPC', 'Select a known NPC.');
104:       if (next.player.actions.pending?.npcId === npc.character.id) return fail('REFUSAL_OPEN', 'Answer the pending refusal first.');
105:       if (npc.household.home !== MANSION_TILE_ID) return fail('NOT_A_HOME', 'Choose a Mansion resident.');
106:       const failure = moveNpcToMansionRoom(next, npc, raw.roomId);
107:       if (failure) return { success: false, error: failure };
...
~~~

### packages/simulation/src/world-npc.ts

Git blob `b7464bf1253d3f3144141559f40dfa517340ad72`.

~~~text
36:     if (c.type === "MOVE_NPC_HOME") {
37:       const home = c.homeTileId!, capacity = homeBeds(next.city, home);
38:       if (!capacity) return fail("NOT_A_HOME", "Select the Mansion or a Retainers' Hall.");
39:       if (mansion) {
40:         const failure = moveNpcToMansionRoom(next, npc, c.roomId!);
41:         if (failure) return { success: false, error: failure };
42:       } else if (home !== npc.household.home) {
43:         if (homeResidents(next.npcs, home) >= capacity) return fail("NO_BED", "That home has no free bed.");
44:         if (npc.household.home === MANSION_TILE_ID) Object.assign(npc.household, { room: null, role: null, training: null });
45:         npc.household.training = null;
46:         npc.household.home = home;
47:       }
48:     } else if (c.type === "ASSIGN_NPC") {
49:       if (npc.household.home === "estate-1") return fail("NOT_IN_HALL", "Only Retainers' Hall residents can hold a city post.");
50:       if (!managerSlotTileIds(next.city).includes(c.tileId!)) return fail("LOCKED_POST", "That post is not unlocked. Build a supported building there first.");
51:       if (npc.postTileId !== c.tileId) {
52:         if (npc.postTileId !== null) return fail("ALREADY_ASSIGNED", `${npc.character.name} already holds a post. Unassign her first.`);
53:         if (next.npcs.some(n => n.postTileId === c.tileId)) return fail("POST_OCCUPIED", "Another NPC already manages that building.");
54:         npc.postTileId = c.tileId!;
55:       }
56:     } else npc.postTileId = null;
...
~~~

### packages/simulation/src/household-week.ts

Git blob `88049c8a6370410dac2d0365e384b27c1ee1a17e`.

~~~text
34:     npcs[index] = {
35:       ...npc,
36:       household: { ...household, contract: { ...contract, unpaidWeeks: trialSafe(contract.unpaidWeeks + 1) },
37:         obedience: clampStat(household.obedience - rules.unpaidObedienceLoss) },
38:       character: { ...character, relationshipToPlayer: { ...character.relationshipToPlayer,
39:         affection: clampStat(character.relationshipToPlayer.affection - rules.unpaidAffectionLoss) } },
40:     };
...
139:       if (choice === 'accept') {
140:         const seq = next.player.actions.entries.length;
141:         completeConsentAction(next, npc, 'intimacy', part as Parameters<typeof completeConsentAction>[3], seq);
142:         next.player.actions.entries.push({ seq, action: 'request', npcId: npc.character.id, outcome: 'done' });
143:       } else {
144:         const delta = interactionDelta(npc, NPC_INTERACTION.requests.refuseAffection, [['impatient', NPC_INTERACTION.traits.impatient.requestMultiplier]]);
145:         npc.character.relationshipToPlayer.affection = clampStat(Math.trunc(npc.character.relationshipToPlayer.affection + delta));
146:         npc.interaction.lastRefusedWeek = next.city.world.week;
147:         npc.character.emotions.sadness = clampStat(Math.trunc(npc.character.emotions.sadness + NPC_BONDS.drives.sadnessOnRefusal));
148:       }
149:       clearNtrPlanOutsideRoute(next, npc);
150:       npc.household.notice = null;
151:       next.city.revision = trialSafe(next.city.revision + 1);
152:       if (isLiveCharacterLifeSessionState(next)) return { success: true, next };
153:     } catch { /* keep the original session */ }
...
~~~

### packages/simulation/src/npc-interaction-command.ts

Git blob `d71b367fdc9167a32a0d7f3df7d9628a04fe9cbd`.

~~~text
139:       if (success) {
140:         completeConsentAction(next, npc, pending.action, pending.part, pending.seq, true);
141:         relationship.fear = clamp(relationship.fear + force.success.fear);
142:         relationship.resentment = clamp(relationship.resentment + interactionDelta(npc, force.success.resentment, effects));
143:         relationship.trust = clamp(relationship.trust + force.success.trust);
144:         npc.life.mind = clamp(npc.life.mind + force.success.mind);
145:         if (npc.household.status === 'servant') {
146:           relationship.affection = clamp(relationship.affection + force.success.servantAffection);
147:           npc.interaction.forcedThisTerm = trialSafe(npc.interaction.forcedThisTerm + 1);
148:         }
149:         harshResentment(next, state, npc.character.id);
150:       } else {
151:         relationship.resentment = clamp(relationship.resentment + interactionDelta(npc, force.failure.resentment, effects));
152:         relationship.trust = clamp(relationship.trust + force.failure.trust);
...
~~~

### packages/simulation/src/npc-secret-command.ts

Git blob `8010407997e6aa686fb8d94eb3884ced82111a65`.

~~~text
24:     if (!secret || !secret.revealed) return fail('NO_SECRET', 'This NPC has no revealed secret.');
25:     if (secret.answer !== null) return fail('ALREADY_ANSWERED', 'This secret has already been answered.');
26:     const effects = NPC_BONDS.secrets.answers[secret.id][answer as SecretAnswer];
27:     const money = (effects.wages ?? 0) * P7B_TRIAL.wageMilli[0];
28:     if (money < 0 && !canSpendMoney(state.player.purse, -money)) return fail('NO_MONEY', 'Not enough Money.');
29: 
30:     const next = structuredClone(state);
31:     next.npcs = next.npcs.map(npc => structuredClone(npc));
32:     const npc = next.npcs[index], relationship = npc.character.relationshipToPlayer;
33:     npc.life.history.counters = { ...npc.life.history.counters };
34:     for (const [key, delta] of Object.entries(effects)) {
35:       if (key === 'wages') next.player.purse.moneyMilli = trialSafe(next.player.purse.moneyMilli + money);
36:       else if (key === 'mind') npc.life.mind = clamp(npc.life.mind + delta);
37:       else if (key === 'obedience') npc.household.obedience = clamp(npc.household.obedience + delta);
38:       else {
39:         const stat = key as keyof typeof relationship;
40:         relationship[stat] = clamp(relationship[stat] + delta);
41:       }
42:     }
43:     npc.secret!.answer = answer;
...
~~~

### packages/simulation/src/npc-acquisition.ts

Git blob `bd4de81872c574c7df6aad7ef0da8e93d95203f4`.

~~~text
105: function admit(next: CharacterLifeSessionState, generated: ReturnType<typeof acquisitionNpc>, home: string, roomId: string | null): void {
106:   const tier = lordTraitTier(next, 'light'), relationship = generated.npc.character.relationshipToPlayer, rules = NPC_BONDS.lordTraits.light;
107:   if (tier > 0) {
108:     relationship.trust = Math.min(100, Math.max(0, Math.trunc(relationship.trust + rules.newNpcTrust * tier)));
109:     relationship.affection = Math.min(100, Math.max(0, Math.trunc(relationship.affection + rules.newNpcAffection * tier)));
110:   }
111:   generated.npc.household.home = home;
112:   generated.npc.household.room = roomId;
113:   next.npcs.push(generated.npc);
...
126:     if (type === 'SELL_NPC' || type === 'RELEASE_NPC') {
127:       if (typeof raw.npcId !== 'string') return fail('INVALID_COMMAND', 'Select a known NPC.');
128:       const index = next.npcs.findIndex(npc => npc.character.id === raw.npcId);
129:       const npc = next.npcs[index];
130:       if (!npc) return fail('UNKNOWN_NPC', 'Select a known NPC.');
131:       if (next.player.actions.pending?.npcId === npc.character.id) return fail('REFUSAL_OPEN', 'Answer the pending refusal first.');
132:       if (type === 'SELL_NPC') {
133:         if (!acquisitionEnabled(city, 'slave-market')) return refusal('NO_BUILDING');
134:         if (npc.household.status !== 'slave') return refusal('NOT_A_SLAVE');
135:       }
136:       const items = returnEquippedToStorage(society.items, npc.character.id, week);
137:       if (!items) return refusal('STORAGE_FULL');
138:       society.items = items;
139:       if (type === 'SELL_NPC') gold.gold = trialSafe(gold.gold + npcSellMilli(npc));
140:       if (society.acquisition.week !== week) society.acquisition = { ...emptyAcquisition(), week };
141:       society.acquisition.departures.push({ kind: type === 'SELL_NPC' ? 'sold' : 'released', name: npc.character.name, id: npc.character.id });
142:       next.npcs.splice(index, 1);
143:       dropNpcBonds(next, npc.character.id);
144:       next.profiles.splice(index, 1);
145:     } else {
...
~~~

### packages/core/src/trial/society-map.ts

Git blob `333a103b52b76825df1fb33a84f40f4562d027a1`.

~~~text
22: const outside: Record<string, StaffClass> = {'sheep-pasture':'basic','herb-garden':'basic',quarry:'basic',weaver:'makers',farm:'basic',logging:'basic',mine:'basic',processor:'makers',workshop:'makers'};
23: export function societyStaff(typeId:string): StaffClass | null { return Object.hasOwn(outside,typeId)?outside[typeId]:Object.hasOwn(SOCIETY_BUILDINGS,typeId)?SOCIETY_BUILDINGS[typeId].staff:null; }
...
~~~

### packages/simulation/src/society-facilities.ts

Git blob `413ce04eb240757c2bc0e5bb3b13a778c268fdbf`.

~~~text
30: export function societyEmployment(city: TileTrialState): SocietyEmployment {
31:  if(!city.society) throw Error('Society employment requires society state.');
32:  const workforce=societyWorkforce(city.society), assigned={free:0,makers:0,luminaries:0,merchants:0,bound:0};
33:  let basic=0;
34:  for(const tile of city.tiles) {
35:   const b=tile.building; if(!b?.enabled) continue;
36:   const staff=societyStaff(b.typeId);
37:   if(staff==='basic') basic=add(basic,b.workers);
38:   else if(staff) assigned[staff]=add(assigned[staff],b.workers);
39:  }
40:  for(const plot of OUTSIDE_PLOTS)basic=add(basic,city.society.outside[plot.id].clearWorkers);
41:  assigned.free=Math.min(basic,workforce.free); assigned.bound=basic-assigned.free;
42:  return {workforce,assigned};
43: }
...
~~~

### packages/simulation/src/society-week.ts

Git blob `03c69f3e8a84b73273cee6c95a9d1db5505cfa3f`.

~~~text
48: export function societyCounts(s:SocietyState):Record<SocietyClassId,number> {
49:   return {free:s.classes.free, makers:add(s.classes.makers.common,s.classes.makers.elite), luminaries:add(s.classes.luminaries.common,s.classes.luminaries.elite), merchants:add(s.classes.merchants.common,s.classes.merchants.elite),bound:sum(Object.values(s.classes.bound))};
50: }
51: export function societyWorkforce(s:SocietyState):Record<SocietyClassId,number> {
52:   const counts=societyCounts(s); return record(id=>Math.floor((id==='free' || id==='bound'?counts[id]:s.classes[id].common)/10));
53: }
...
~~~

### packages/ui/src/__tests__/npc-interaction-forecast.test.ts

Git blob `96b10b0982a3e5bff48e635377a86beba98f9fb7`.

~~~text
98:   expect(template.npcs[0].household.contract!.wageMilli).toBe(2000);
99:   for (const [gold, wages, capacity, completed, retained] of [[1999, 0, 1, 1, 2], [2000, 2000, 0, 0, 3], [2001, 2000, 0, 0, 3], [1000000, 2000, 1, 1, 2]]) {
100:     const candidate = handAuthoredV17(template); candidate.npcs[0].interaction.orderedRest = true; stock(candidate).gold = gold;
101:     const state = imported(candidate), before = bytes(state), opening = payNpcWages(state).session;
102:     const context = core.buildItemWeekContext(opening);
103:     expect({ postSkills: context.postSkills, postTraits: context.postTraits }).toStrictEqual({ postSkills: {}, postTraits: {} });
104:     expect(resolveWorkshopOperation(opening.city, opening.npcs)).toStrictEqual(resolveWorkshopOperation(opening.city, context));
105:     expect(forecastWorkshopOperation(state.city, state)).toStrictEqual(resolveWorkshopOperation(opening.city, context));
106:     expect(workshopForecast(state.city, state.npcs, 'spec-2', state)).toStrictEqual({ capacity, reason: capacity ? null : 'Idle this week: upkeep unpaid.' });
107:     const projected = projectMansionWeek(state); expect(projected, 'Mansion projection is available').toBeDefined();
108:     const forecastOrder = orderRows(planningOrderCity(state)), storage = storageView(state.city, state), result = end(state);
109:     expect(result.report!.household!.wagesPaidMilli).toBe(wages);
110:     expect((result.report!.items.crafted ?? []).filter(row => row.tileId === 'spec-2')).toHaveLength(completed);
111:     expect(result.next.city.society!.items.workshops!['spec-2'].orders).toHaveLength(retained);
112:     expect(projected!.report.order).toStrictEqual(result.report!.order);
113:     expect(projected!.report.outside).toStrictEqual(result.report!.outside);
114:     expect(projected!.report.goods).toStrictEqual(result.report!.goods);
115:     expect(forecastOrder.map(row => row.target)).toStrictEqual([result.report!.order!.targets.security, result.report!.order!.targets.crime, result.report!.order!.targets.authority]);
...
~~~

### packages/ui/src/__tests__/report-letters.test.ts

Git blob `5b6d2f8c03c1ce299adaeb7f5d88bdc03c1f9e38`.

~~~text
30:   };
31: }
32: 
33: function immigration(overrides: Partial<NonNullable<TileTrialReport['immigration']>> = {}): NonNullable<TileTrialReport['immigration']> {
34:   return {
35:     populationBefore: 100, populationAfter: 100, arrivals: 0, target: 100,
36:     usefulWorkerSlots: 10, renewableFoodMilli: 1000, reason: 'arrivals', ...overrides,
37:   };
38: }
39: 
40: function outside(spoiledMilli: NonNullable<TileTrialReport['outside']>['spoiledMilli'] = {}): NonNullable<TileTrialReport['outside']> {
41:   return {
42:     producedMilli: { wood: 0, iron: 0, stone: 0, wool: 0, herbs: 0, cloth: 0 },
43:     stocksBefore: { stone: 0, wool: 0, cloth: 0, herbs: 0 },
...
155: describe('Steward first-match headlines', () => {
156:   it.each([
157:     [1, 9999, 'Upkeep went unpaid', 'Bad'],
158:     [1, 10001, 'Upkeep went unpaid', 'Bad'],
159:     [0, 9999, 'The treasury shrank', 'Bad'],
160:     [0, 10001, 'The treasury grew', 'News'],
161:     [0, 10000, 'The treasury held', 'News'],
162:   ] as const)('unpaid %i, closing Gold %i → %s', (unpaidUpkeepMilli, gold, headline, seal) => {
163:     const input = report({ unpaidUpkeepMilli });
164:     input.after.gold = gold;
165:     expectHeadline(input, 'steward', headline, seal);
166:   });
167: });
168: 
169: describe('Quartermaster first-match headlines', () => {
170:   it('puts a one-milli Food shortfall ahead of Goods and spoilage', () => {
...
~~~

### tests/e2e/character-life-navigation.helpers.ts

Git blob `b062c85e0a52ea9173a4614759de595d10fcd856`.

~~~text
647:       graceActive: needsParts[8] === 'active',
648:       training: [],
649:     };
650:   }
651:   const { society, luxuryImportedMilli, trainingGoldMilli, ...baseReport } = expected;
652:   expect(actual).toEqual(baseReport);
653:   if (society) {
654:     const labels = { free: 'Free residents', makers: 'Makers', luminaries: 'Luminaries', merchants: 'Merchants', bound: 'The Bound' };
655:     const classes = panel.getByRole('table', { name: 'Classes this week', exact: true });
...
~~~

### tests/e2e/npc-actions.spec.ts

Git blob `08a04dd09660eb70094202f0c0fbdd9d9d752c22`.

~~~text
129:       const s = fixture(2); s.player.actions.entries = [{ seq: 0, action: 'talk', npcId: npc(s).character.id, outcome: 'done' }, { seq: 1, action: 'date', npcId: npc(s, 1).character.id, outcome: 'refusalAccepted' }]; npc(s).life.arousal = 90;
130:       const state = imported(s), r = act(state, 'END_WEEK', { expectedWeek: state.city.world.week }); expect(core.isLiveCharacterLifeSessionState(r.next)).toBe(true); await open(page, state); await keyActivate(page, page.getByTestId('life-end-week'));
131:       const section = page.getByRole('region', { name: 'With your household', exact: true }); await expect(section.getByRole('heading', { name: 'With your household', exact: true })).toBeVisible(); await expect(section.getByRole('heading', { level: 4 })).toHaveText(['Rhea', 'Sela']);
132:       expect(await section.locator('[data-npc-id]').evaluateAll(nodes => nodes.map(n => n.getAttribute('data-npc-id')))).toStrictEqual([npc(s).character.id, npc(s, 1).character.id].sort());
133:       await expect(section.locator('[data-npc-id]').nth(0).getByRole('listitem')).toHaveText(['Talk · Done', 'Request made', 'Wanted you: ' + r.next.npcs[0].intent!.factors.join(', ') + '.']); await expect(section.locator('[data-npc-id]').nth(1).getByRole('listitem')).toHaveText(['Date · Refusal accepted', 'Pursued a hobby — ' + core.NPC_HOBBIES[r.next.npcs[1].intent!.hobby!].name + ': ' + r.next.npcs[1].intent!.factors.join(', ') + '.']); await expect(section.getByText('Training · Done', { exact: true })).toHaveCount(0);
134:       const solo = fixture(); solo.player.actions.entries = [{ seq: 0, action: 'talk', npcId: npc(solo).character.id, outcome: 'done' }]; const only = act(imported(solo), 'END_WEEK', { expectedWeek: solo.city.world.week }); expect(only.report!.npcLife).toBe(undefined); await open(page, solo); await keyActivate(page, page.getByTestId('life-end-week')); await expect(section.getByRole('heading', { level: 4 })).toHaveText(['Rhea']); await expect(section.getByRole('listitem')).toHaveText(['Talk · Done', 'Pursued a hobby — ' + core.NPC_HOBBIES[only.next.npcs[0].intent!.hobby!].name + ': ' + only.next.npcs[0].intent!.factors.join(', ') + '.']);
135:     });
...
~~~

### tests/e2e/npc-bonds.spec.ts

Git blob `2ee649517d50943924cfa3420a205df3a9ae82cf`.

~~~text
200:     const s = await boot(page, reportFixture()), ended = act(s, 'END_WEEK', { expectedWeek: s.city.world.week }); expect(core.isLiveCharacterLifeSessionState(ended.next)).toBe(true);
201:     const interactions = ended.report!.interactions!;
202:     expect(interactions.arcs).toStrictEqual([{ npcId: npc(s).character.id, stage: 5, road: 'light' }, { npcId: npc(s, 1).character.id, stage: 1, road: null }]);
203:     expect(interactions.bonds).toStrictEqual([{ a: npc(s, 2).character.id, b: npc(s, 3).character.id, kind: 'friend' }]); expect(interactions.secrets).toStrictEqual([npc(s).character.id]); expect(interactions.trait).toStrictEqual({ road: 'light', tier: 1 });
204:     await keyActivate(page, page.getByTestId('life-end-week')); const reportRegion = page.getByRole('region', { name: 'Weekly city report', exact: true }); await expect(reportRegion.getByRole('heading', { name: /^Week .* report$/ })).toBeVisible();
205:     const section = reportRegion.getByRole('region', { name: 'With your household', exact: true }), rows = section.locator('[data-npc-id]'); expect(await rows.count()).toBe(8);
206:     await expect(section.getByRole('heading', { level: 4 })).toHaveText(names); expect(await rows.evaluateAll(nodes => nodes.map(node => node.getAttribute('data-npc-id')))).toStrictEqual(s.npcs.map(n => n.character.id).sort());
207:     const prefixes = [['Retainer — now Sworn.', 'was a spy for a rival house.'], ['Retainer — now Stranger.'], ['Nora — now Friend.'], ['Tamar — now Friend.'], [], [], [], []];
208:     for (let i = 0; i < 8; i++) { const closing = ended.next.npcs.find(n => n.character.id === npc(s, i).character.id)!; expect(closing.intent!.week).toBe(ended.report!.week + 1); await expect(rows.nth(i).getByRole('listitem')).toHaveText([...prefixes[i], intentLine(closing)]); }
...
~~~

### packages/simulation/src/__tests__/catalog-golden.test.ts

Git blob `c193f8c30865f38c18783da06de57ec57c5bef97`.

~~~text
1: import { readFileSync } from 'node:fs';
2: import { expect, it, vi } from 'vitest';
3: import { CATALOG_SEEDS, runCatalogScenario } from './fixtures/make-catalog-golden.js';
4: 
5: const golden = JSON.parse(readFileSync(new URL('./fixtures/catalog-golden.json', import.meta.url), 'utf8')) as ReturnType<typeof runCatalogScenario>[];
6: 
7: it.each(CATALOG_SEEDS)('keeps seed %i byte-identical through 60 weeks of catalog commands', seed => {
8:   const actual = runCatalogScenario(seed);
9:   expect(actual).toEqual(golden.find(entry => entry.seed === seed));
10:   expect(actual.crimeEvents).toBeGreaterThan(0);
11:   expect(actual.crisisReports).toBe(60);
12:   expect(actual.outsideReports).toBe(60);
13: }, 20_000);
14: 
15: it('detects one extra milli of Hospital upkeep in a cloned catalog', async () => {
16:   vi.resetModules();
17:   vi.doMock('../../../core/src/trial/catalog.js', async importOriginal => {
18:     const original = await importOriginal<typeof import('@haven/core')>();
19:     const buildings = structuredClone(original.TRIAL_BUILDINGS);
20:     buildings.hospital.upkeepMilli += 1;
21:     return { ...original, TRIAL_BUILDINGS: buildings, trialBuilding: (id: string) => Object.hasOwn(buildings, id) ? buildings[id] : undefined };
22:   });
23:   try {
24:     const { runCatalogScenario: mutated } = await import('./fixtures/make-catalog-golden.js');
25:     const actual = mutated(CATALOG_SEEDS[0]);
26:     expect(actual.session).not.toBe(golden[0].session);
27:   } finally {
28:     vi.doUnmock('../../../core/src/trial/catalog.js');
29:     vi.resetModules();
30:   }
31: }, 20_000);
32: 
...
~~~

# P7-F F1 — Step 0, read-only audit

**HOLD for the owner's single consolidated answer. Main risks:** F1 needs four UI compatibility files and one simulation relay outside its allowlist; record reconstruction currently validates incomplete rosters; the estimated diff exceeds 2,000 lines. Recommended split and the proposed approval question are in §7 and §6.

Base: `73ec00aa3d04655fdc469fd3f9075d0fc82344fc`, tree `8c4a7afd6ff6fa441f2a1bf0fc0b5d1e356ebc87`. Binding plan/spec: `27d86836f26cf4983483e575bdc1fa75d59b915b`, respectively `docs/superpowers/plans/2026-12-28-p7f-work-slots-barracks.md` and `docs/superpowers/specs/2026-12-28-p7f-work-slots-barracks-design.md`. All product/test `file:line` citations below are on **73ec00aa**, not future line numbers. New paths have no base line.

Path aliases: `C/ = packages/core/src/`, `P/ = packages/persistence/src/`, `S/ = packages/simulation/src/`, `U/ = packages/ui/src/`, `E/ = tests/e2e/`. Expand aliases for every file:line and table row; all refer to the base.

Execution: reused the assigned `p6c-c1`, HEAD `40861c3d0565299fe75cfef54be2fd712291b49e`; its tree equals the base. No product edit, branch switch, commit, push, install, build or product test run. Static source inspection and a detached arithmetic/catalog measurement only. This is an audit, not a product PASS. `measurements.txt` records measured values, commands and exit codes. Final cleanliness is recorded there.

## 1. Product files against the allowlist

Paths in this table expand under `packages/<package>/src/`. Every required product path is listed; brace groups name individual files.

| Package | Required files | Evidence / responsibility |
|---|---|---|
| core | **new** `data/npc-posts.json`; `data/{validate,check}.ts`; `data/tuning.json` | Data and cross-catalog checks; registry `data/check.ts:19`; ruleset literals `data/validate.ts:330,741`, `data/tuning.json:204`. Add empty garrison in the factory, so tuning changes only ruleset. |
| core | **new** `posts/{catalog,rules,invariants}.ts` | Catalog/type exports; places, grouping, per-part team bonus, deterministic lead settlement and trim/invariants. Keep `PostTeam` here; no extra `posts/types.ts` required. |
| core | `trial/{items,order,crime,society,state,types}.ts` | Context `items.ts:60,251`; security facts `order.ts:9,19`; idle predicate `crime.ts:18`; new state/factory/closed shape `society.ts:24,62,69`; city-aware check `state.ts:70`; optional reports `types.ts:40,74`. |
| core | `world/{npc,npc-generator}.ts`; `index.ts` | Current/historical roster split `npc.ts:67`; generated default `npc-generator.ts:176`; public exports. Append `postLead` to current generated/migrated NPC key order. |
| persistence | **new** `upgrade-v22.ts`; `upgrade-v21.ts`; `session-records.ts`; `character-life-save.ts`; `world-session-save.ts`; `index.ts` | All city/world/NPC-world/life entry points; v21 must finish through v22, not write latest id directly (`upgrade-v21.ts:20,38`); record version paths and complete-roster validation (`session-records.ts:94,119,141,212,227,262`). |
| simulation | **new** `garrison-week.ts`; `world-npc.ts`; `world-npc-apply.ts`; `character-life-command.ts`; `character-life-observation.ts`; `mansion-command.ts`; `npc-acquisition.ts` | Assignment/lead command, lifecycle settlement, opening worked IDs, optional report aggregation, free-place observation. Sources enumerated in §3. |
| simulation | `npc-life-week.ts`; `npc-bonds-week.ts`; `tile-trial-week.ts`; `tile-trial-apply.ts`; `workshop-operation.ts`; `order-week.ts`; `crime-week.ts`; `craft-week.ts`; `society-facilities.ts` | Teams, bond neighbourhoods, training after crime, all worker reductions, shared projections, bonuses and deaths. |
| simulation — **missing from F1** | `npc-interaction-week.ts` | `:15,88`: extend its input type to relay opening member→post evidence to runBondStep. Its current `worked` Set alone does not preserve a common post after depletion clears it. This follows the opening-membership recommendation in §6; no new weekly subsystem. |
| ui | `character-life-session.ts`; `world-npc-session.ts`; `world-session.ts` | Existing migration wiring only; current chains at lines `2,61`; `2,13`; `2,12`, respectively. |
| ui — **missing from F1** | `items-view.ts` | `:191,212`: manually chooses one NPC and recomputes craft capacity. Must use shared team context/bonus in F1 or its forecast disagrees with execution. Preserve one-NPC values and existing function signatures where possible. |
| ui — **missing from F1** | `society-view.ts` | `:232`: crime preview has only city, cannot see NPC staffing. Accept optional session/context; use the same opening staffing and operation projection as End Week. `:249` can keep old nonzero-death wording; F2 owns new letters. |
| ui — **missing from both lists** | `CharacterLifeShell.svelte` | `:204`: pass existing `storageSession` (`:18`) to the crime preview. No new control or layout. |
| ui — **listed only in F2, needed minimally in F1** | `CharacterLifeCharacters.svelte` | `:24–26`: use `freePostPlaces > 0` rather than occupied-tile Set. Otherwise F1's second place is inaccessible and observation/UI diverge. Keep current labels/buttons; full team cards and Make lead stay F2. |

**Unneeded product edits:** `simulation/src/society-week.ts` (all society transitions clone; §5); `simulation/src/household-week.ts` (settle leads in the owning command immediately after its returned roster, §3); `persistence/src/upgrade-v15.ts` through `upgrade-v20.ts` (already chain through v21). Also no change needed in `upgrade-v14.ts`, `core/src/world/npc-content.ts`, `core/src/ntr/rules.ts`, `simulation/src/outside-week.ts`, `ui/src/mansion-projection.ts`, `OutsideCity.svelte`, `InsideCity.svelte`, `CharacterLifeCity.svelte`, `TileManagement.svelte`, `SoloWeekReport.svelte`, `report-letters.ts`, `lazy-panel.ts`; existing APIs can remain callable. Any additional edit to these needs a concrete reason, not speculative cleanup.

## 2. Existing tests, fixtures and pins to change

Proposals, not executed results. No timeout, size, speed, seed count, expected numeric bonus, archived oracle or failure check is relaxed. Add tests for new behaviour; keep unrelated hashes and historical bytes frozen.

### (a) One-line current-ruleset literal changes

**43 files / 85 source lines** contain current `tile-society-22` literals. At 84 locations in 42 files, old literal `tile-society-22` → `tile-society-23`. The helper exception at :139 recognizes **both 22 and 23** (§2 adapters). Some files also need shape changes below; id alone is insufficient. Historical fixture JSON and explicit legacy-version ids remain unchanged.

| File | Base lines | Why | Old → new |
|---|---|---|---|
| `C/__tests__/helpers/npcs.ts` | 139 | Wander adapter | ==22 → includes(22,23) |
| `C/condition/__tests__/npc-condition-state.test.ts` | 145 | Current pin | 22 → 23 |
| `C/mansion/__tests__/shape.test.ts` | 14,27,65 | Current pin | 22 → 23 |
| `C/trial/__tests__/crime.test.ts` | 7 | Current pin | 22 → 23 |
| `C/trial/__tests__/crisis.test.ts` | 6 | Current pin | 22 → 23 |
| `C/trial/__tests__/items.test.ts` | 9 | Current pin | 22 → 23 |
| `C/trial/__tests__/law.test.ts` | 12 | Current pin | 22 → 23 |
| `C/trial/__tests__/order.test.ts` | 33 | Current pin | 22 → 23 |
| `C/trial/__tests__/outside.test.ts` | 21 | Current pin | 22 → 23 |
| `C/trial/__tests__/society-p7b.test.ts` | 92 | Current pin | 22 → 23 |
| `C/trial/__tests__/society.test.ts` | 8 | Current pin | 22 → 23 |
| `C/world/__tests__/session.test.ts` | 42 | Current pin | 22 → 23 |
| `P/__tests__/character-life-save.test.ts` | 20,94 | Current pin | 22 → 23 |
| `P/__tests__/items-rebuild-order.test.ts` | 59 | Current pin | 22 → 23 |
| `P/__tests__/npc-life-records.test.ts` | 70,81 | Current pin | 22 → 23 |
| `P/__tests__/society-new-game-fixture.test.ts` | 8,12 | Current pin | 22 → 23 |
| `P/__tests__/society-v9-fixture.test.ts` | 7 | Current pin | 22 → 23 |
| `P/__tests__/upgrade-v14.test.ts` | 18,29 | Current pin | 22 → 23 |
| `P/__tests__/upgrade-v15.test.ts` | 51,73,77,80,93 | Current pin | 22 → 23 |
| `P/__tests__/upgrade-v16.test.ts` | 73,115,134 | Current pin | 22 → 23 |
| `P/__tests__/upgrade-v17.test.ts` | 43,99 | Current pin | 22 → 23 |
| `P/__tests__/upgrade-v18.test.ts` | 32,44,46,49,85,88,102 | Current pin | 22 → 23 |
| `P/__tests__/upgrade-v19.test.ts` | 33 | Current pin | 22 → 23 |
| `P/__tests__/upgrade-v20.test.ts` | 47,52 | Current pin | 22 → 23 |
| `P/__tests__/upgrade-v21.test.ts` | 38,114 | Current pin | 22 → 23 |
| `S/__tests__/craft-week-replay.test.ts` | 39 | Current pin | 22 → 23 |
| `S/__tests__/household-week.test.ts` | 31 | Current pin | 22 → 23 |
| `S/__tests__/npc-bonds-imports.test.ts` | 12,24 | Current pin | 22 → 23 |
| `S/__tests__/npc-homes.test.ts` | 118 | Current pin | 22 → 23 |
| `S/__tests__/npc-interaction-imports.test.ts` | 41,120,131 | Current pin | 22 → 23 |
| `S/__tests__/npc-interaction-simple.test.ts` | 74,83 | Current pin | 22 → 23 |
| `S/__tests__/smithy-data.test.ts` | 22 | Current pin | 22 → 23 |
| `S/__tests__/wander-visits.test.ts` | 148 | Current pin | 22 → 23 |
| `U/__tests__/npc-interaction-forecast.test.ts` | 57,67 | Current pin | 22 → 23 |
| `U/__tests__/v14-load.test.ts` | 21,65,83,130 | Current pin | 22 → 23 |
| `U/__tests__/v16-load.test.ts` | 55,75,88,105 | Current pin | 22 → 23 |
| `U/__tests__/v17-load.test.ts` | 29,42,52,62,74 | Current pin | 22 → 23 |
| `U/__tests__/v18-load.test.ts` | 19,31,44,56 | Current pin | 22 → 23 |
| `U/__tests__/world-session.test.ts` | 95 | Current pin | 22 → 23 |
| `E/mansion-rooms.spec.ts` | 75,172,198,354 | Current pin | 22 → 23 |
| `E/society.spec.ts` | 17 | Current pin | 22 → 23 |
| `E/tile-save.spec.ts` | 12 | Current pin | 22 → 23 |
| `E/world-session.spec.ts` | 23 | Current pin | 22 → 23 |

Numeric encoders are additional pins: `P/__tests__/upgrade-v17.test.ts:187,273,277,279`, `upgrade-v18.test.ts:52,122`, `upgrade-v19.test.ts:41,120,129`, `upgrade-v20.test.ts:189,192,208`: **current** `encode(state, 22)` → `encode(state, 23)`; retain historical `version=17/18/19/20` inputs. These are not gameplay changes.

### (b) `postSkills` / `postTraits` → `posts`, with identical old values

Define `T(id, skills, traits) = {members:[{id,lead:true,skills}],rivals:[],leadTraits:traits}`. Each old tile entry becomes `posts[tileId]=T(actualNpcId, oldSkills, oldTraits ?? [])`; handmade contexts use stable `id='post:'+tileId`. No old tile entry means no new tile entry. Skill/trait assertions inspect `members[0].skills` / `leadTraits`; empty maps assert **`posts === {}`**, not optional/partial matching.

| File | Base lines | Old → exact proposal / why |
|---|---|---|
| `C/trial/__tests__/items.test.ts` | 32,33 | Old combat `base+12` and `['warden']` → same values under the sole lead; empty `posts` after unassign. |
| `S/__tests__/craft-week.test.ts` | 20,52,54,155 | Context constructor → T; edit/read the member's medical/technical values. Keep all capacity/output numbers and the 60–79 effective-skill bounds. |
| `S/__tests__/item-effects.test.ts` | 11,38,71,93,108 | T for each tile; second market gets a distinct stable member id; Warden/Ledger → leadTraits. All old percentages/targets remain. |
| `S/__tests__/items-week.test.ts` | 18 | Map each old tile skill to T; all existing find/report hashes stay. |
| `S/__tests__/mansion-training.test.ts` | 51,53,59 | Same management `80`, absent team while training, then `81` on sole returning lead. |
| `S/__tests__/npc-care-command.test.ts` | 137,192 | Read sole member's management; surgery gives no tile entry. |
| `S/__tests__/npc-gift-command.test.ts` | 107,152 | Handmade material context → T; potion combat read → sole lead skills. Existing temporary-skill numbers stay. |
| `S/__tests__/npc-intents.test.ts` | 129 | Recovered sole lead's member skills equal character skills, exactly as before. |
| `S/__tests__/npc-interaction-simple.test.ts` | 262,266,267,273,521 | Old skills → sole member; replace two empty-map checks with exact `posts={}` plus no field fallback. Keep all history/stress checks. |
| `S/__tests__/npc-interaction-week.test.ts` | 93 | Training at opening gives exact `posts={}`; no numeric/history change. |
| `S/__tests__/npc-life-week.test.ts` | 140,143,205,214 | Warden → leadTraits; exhausted team absent; active entry exists. |
| `S/__tests__/npc-ntr-behaviour.test.ts` | 304–324 | Preserve hand-authored skill maps (including `59,63,42,28,14`) and Ledger; wrap each in T. Preserve `:329` output `[2000,2120]`, raw/prepared equality and input bytes. |
| `U/__tests__/npc-interaction-forecast.test.ts` | 103 | Old `{postSkills:{},postTraits:{}}` → exact `{posts:{}}`. |
| `E/items.spec.ts` | 214 | Sole lead `members[0].skills.management`; keep price/bonus expectations. |

### (c) Changed expected shape / assertion: exact proposals

| File | Base lines | Old value / assertion → exact proposal |
|---|---|---|
| `C/trial/__tests__/society.test.ts` | 7–10 | Exact new-game society object → same object with ruleset 23 and **`garrison:{}`** appended in factory order. No other start value changes. |
| `C/__tests__/catalog-data.test.ts` | 142,151 | SOCIETY_TRIAL SHA-256 `58bec7d58739850ea5151634bcb91e5c45117792f0d20a783a0a7a62eaaafe65` → **`d3bd47649966e75c13ce4f8625c8f8ca8dc1cc807e0501db212d4931d6df8618`**, only ruleset literal changed. All other catalog hashes stay. |
| `C/bonds/__tests__/npc-bonds-state.test.ts` | 14,67,73–77 | NPC_KEYS → old exact list **plus final `postLead`**; assert generated false; remove only that field in historical projection before the same frozen 150-row comparison. |
| `C/ntr/__tests__/npc-ntr-state.test.ts` | 29,60,69–72 | Same exact key-list addition; assert false; destructure/remove postLead only in old projection. ZERO, bodies and archived 150 keys stay unchanged. |
| `C/interaction/__tests__/npc-interaction-data.test.ts` | 156 | Exact current NPC keys → append postLead; generated default must equal false. |
| `C/world/__tests__/npc-life.test.ts` | 94 | Exact current NPC keys → append postLead; generated default false. |
| `C/condition/__tests__/npc-condition-state.test.ts` | 113,122,145–148 | Expected keys → `[...oldKeys,'condition','postLead']`; assert false; project away postLead for unchanged generator-v18 bytes. Currentized occupied fixture also receives garrison and lead flags. |
| `C/world/__tests__/npc-generator.test.ts` | 64–67 | Destructure postLead out before legacy hash; separately assert false. Keep all four SHA-256 values, prices, profiles and seeds. |
| `C/world/__tests__/npc-figure.test.ts` | 58–65 | Remove postLead only in the existing historical projection; assert generated false. Keep all three SHA-256 values. |
| `S/__tests__/baseline.test.ts` | 10–15,28–31 | `oldNpc` additionally removes postLead after asserting false; preserve all 500 stored NPC digests and 2,000 weekly draw digests. |
| `C/character/__tests__/validate.test.ts` | 195 | “duplicate posts” refusal → **two NPCs on field-1 both `postLead=true`**, still false. Add valid pair with exactly one lead and separate over-capacity case; no false check deleted. |
| `C/world/__tests__/npc.test.ts` | 122,128 | Rename invalid two-on-tile case to “two leads”, explicitly true/true, still false; valid distinct posts explicitly true/true and still true. Add valid two-at-one-post true/false, no-lead and capacity cases. |
| `S/__tests__/world-npc.test.ts` | 64,65,146 | POST_OCCUPIED: first assign NPC0 and NPC1 to L1 Farm (two places), then refuse NPC2, same code and byte check. At :146 explicitly set NPC2 `postLead=true` beside existing lead, preserving INVALID_STATE. |
| `S/__tests__/character-life-command.test.ts` | 204 | Replace singly occupied `assigned` fixture with valid two-member full Farm, refuse NPC2 with same POST_OCCUPIED code and byte check. |
| `U/__tests__/world-npc-session.test.ts` | 37 | Invalid roster becomes two explicit leads true/true on field-1, preserving exact failed-load and untouched-input assertions. |
| `S/__tests__/character-life-observation.test.ts` | 247–280 | :251 expected free slots becomes **Farm and Processor**, same order/labels. :255,:263 predicate → `freePostPlaces(s,id)>0`. :273 expected **Farm, Processor, Logging** (one still free in each); :279 expected **Farm, Processor** and :280 `disabledReasons=[]`. Keep :274 empty reasons. Add genuinely full fixtures for old no-free-post cases; keep the no-building refusal at :282–286. Do not advertise SET_POST_LEAD as a rendered action before F2. |
| `S/__tests__/mansion-command.test.ts` | 172 | Hand-authored expected moved NPC also sets `postLead=false`; every old household/post value remains. |
| `P/__tests__/upgrade-v16.test.ts` | 97 | Exact upgraded NPC key list → append postLead. |
| `P/__tests__/upgrade-v17.test.ts` | 65 | Exact upgraded NPC key list → append postLead. |
| `S/__tests__/npc-interaction-imports.test.ts` | 136 | Exact upgraded NPC key list → append postLead; 100-NPC historical input at :200 explicitly strips it. |
| `P/__tests__/session-records.test.ts` | 17,27–35 | Add **society-v22 to migration branch** (old serialization fails, decoded equals JSON upgrade, repeat round-trip exact). Current exact-byte branch becomes **society-v23**. Do not merely expect all old exports to succeed. |
| `P/__tests__/upgrade-v21.test.ts` | 18–28,69–95 | Before comparing to old v21 bytes, explicitly remove garrison and postLead as well as wander and restore v21 id; assert new fields separately. Old fixture bytes stay fixed. See fixture adapters below. |
| `S/__tests__/guard-bot/{commands,properties}.ts` | commands:45,492; properties:48 | Free tile predicate → remaining places; register SET_POST_LEAD candidates and prepared accepted start. Add independent capacity/lead/garrison oracle; keep headcount budget **arrivals − soldiersKilled**, not soldiersSaved and not volunteers. |
| `S/__tests__/guard-bot-self.test.ts` | 491,498–500 | Exact command list gains SET_POST_LEAD in the agreed registry position; unique command count **67 → 68**. Coverage keys still equal exact registry plus MALFORMED; all per-command count/replay checks stay. |

Fixture and migration adapters are **shape changes, not one-line id changes**. Proposed test-only helpers in `C/__tests__/helpers/npcs.ts:129`: `withV23City` appends empty garrison; `withV23` also appends `postLead=(postTileId!==null)`; `withoutV23` deletes exactly these fields from owned copies. Do not alter what `withoutV21` means. When fabricating v14–v22 from a current factory, call `withoutV23` explicitly before legacy encoding. When building a current expected result, call `withV23` after earlier adapters. For NPC-only legacy projections delete just postLead. Preserve source byte checks and exact equality.

| Adapter / fixture reader | Base lines | Old → exact new proposal |
|---|---|---|
| `C/__tests__/helpers/npcs.ts` | 139 | Wander condition recognizes both historical 22 and current 23; it must not lose v22's wander when testing migrations. New explicit v23 helpers as above. |
| `P/__tests__/upgrade-v14.test.ts` | 18,29,108 | Current expectations gain garrison/postLead; current fixture path → v23; v14 input stays v14. |
| `P/__tests__/upgrade-v15.test.ts` | 43–47,51,77,80,93 | Old builder explicitly strips v23; add withV23 to exact expected life/world/city; strip its fields in the “old fields” negative fixture. |
| `P/__tests__/upgrade-v16.test.ts` | 55–66,71–97 | Strip postLead from current-generated old NPCs; append exact current fields to expected. |
| `P/__tests__/upgrade-v17.test.ts` | 38–45,87,245 | Historical builders strip garrison/postLead; expected current builder adds them; original malformed-case outcomes remain. |
| `P/__tests__/upgrade-v18.test.ts` | 31–52 | Add withV23City/withV23 to hand-authored wanted; encode 23. Archived v18 source and all condition values unchanged. |
| `P/__tests__/upgrade-v19.test.ts` | 33,37–45 | Current frozen target path v22 → **v23**; encoder 22 → 23; reverse projection removes exactly v23 fields before existing old-field removal. Keep all ten archived v19/v22 files. |
| `P/__tests__/upgrade-v20.test.ts` | 13–33,130–149 | Historical source builder strips v23; current expected adds them; generated crime target path → v23; :155–165 **remains a frozen v20↔v22 historical comparison**. |
| `S/__tests__/npc-bonds-imports.test.ts` | 8–24 | Hand-currentized historical expected gains new fields; historical source remains closed. |
| `S/__tests__/npc-interaction-imports.test.ts` | 33–44,65,200 | Explicit withoutV23 in old builders; withV23 in exact current result; no archived source change. |
| `S/__tests__/npc-interaction-simple.test.ts` | 74–83 | Historical encoding strips new fields; exact current expected appends them. |
| `U/__tests__/npc-interaction-forecast.test.ts` | 57–67 | Same explicit historical/current adapter treatment. |
| `U/__tests__/v14-load.test.ts` | 93,110,127,130 | Current backup path v22 → v23; nested bad historical payloads remain bad. |
| `U/__tests__/v16-load.test.ts` | 28–65 | Old builder strips new fields; exact expected gains new fields. |
| `U/__tests__/v17-load.test.ts` | 17–35 | Old builder strips new fields; exact expected gains new fields. |
| `U/__tests__/v18-load.test.ts` | 88 | Synthetic v19 copy of upgraded current state explicitly strips v23 before existing historical adapters. |
| `S/__tests__/wander-visits.test.ts` | 143–149 | v21 synthetic legacy branch strips v23 fields before removing wander; current branch encodes 23. |
| `P/__tests__/upgrade-v21.test.ts` | 98–114 | v21 clock fixtures must strip v23 fields, so legacy failures still exercise clocks, not newly invalid schema. |

**Current fixture targets:** create `P/__tests__/fixtures/society-v23/` with the same ten filenames as `society-v22` (each old file is one line): `new-game.json`, `life-new-game.json`, `life-5-weeks.json`, `life-laws.json`, `life-demand-card.json`, `life-rebellion-last-week.json`, `life-crime-{robbery,raid,wound,death}.json`. Add only ruleset id and garrison (these fixtures have no NPCs); v22 archives stay byte-identical. Add an owned v22 input with three posts/full guard Barracks to new `upgrade-v22.test.ts`, separate from those ten-name historical sets.

| Existing fixture/pin consumer | Base lines | Exact proposal |
|---|---|---|
| `P/__tests__/society-new-game-fixture.test.ts` | 8,9,12,25,26,31,38 | Current generator/read paths → society-v23, ids 23; keep exact bytes and detached round-trip assertions. |
| `P/__tests__/item-records.test.ts` | 47 | Current fixture directory → v23; all exact item/record assertions stay. |
| `P/__tests__/npc-life-records.test.ts` | 65–74 | Current directory → v23, still ten names matching historical; exact bytes stay. Archived history digest at :61 stays. |
| `S/__tests__/crisis-fixtures.test.ts` | 7 | Current fixture path → v23; keep every crisis outcome. |
| `S/__tests__/law-fixture.test.ts` | 27 | Current fixture path → v23; keep exact law results. |
| `E/mansion-rooms.spec.ts` | 81,317 | Current backup path → v23; all old v14 refusal and source-preservation checks stay. |
| `S/__tests__/fixtures/catalog-golden.json` | 8,16,24 | Exact proposal: for each of the three session strings change outer `cityRulesetId` and nested ruleset 22 → 23; append `state.city.society.garrison={}`. All other bytes/keys and outer counters unchanged; no NPCs in scenario (`make-catalog-golden.ts:11–24`). Add path-diff proof; **do not regenerate arbitrary outcomes**. `catalog-golden.test.ts:12` stays exact. |

**Direct post fixtures:** these sites construct otherwise valid current sessions by writing `postTileId`. Proposal: sole posted NPC also gets `postLead=true`; clearing it also sets false; do not run production lead repair over malformed test cases. Keep two-lead/overcapacity inputs deliberately invalid, as specified above. The table includes the bounded sites requiring that review; pure outfit-only tests may retain their intentionally partial inputs because they do not validate or compute team bonuses.

| File | Base mutation lines | Proposed input change |
|---|---|---|
| `C/character/__tests__/validate.test.ts` | 195,196 | Flag true on sole post / false on clear; malformed controls as (c). |
| `C/trial/__tests__/items.test.ts` | 31,33 | Flag true on sole post / false on clear; malformed controls as (c). |
| `C/world/__tests__/npc.test.ts` | 120,121,122,128 | Flag true on sole post / false on clear; malformed controls as (c). |
| `P/__tests__/character-life-save.test.ts` | 16 | Flag true on sole post / false on clear; malformed controls as (c). |
| `S/__tests__/craft-week.test.ts` | 152 | Flag true on sole post / false on clear; malformed controls as (c). |
| `S/__tests__/exhausted-materials.test.ts` | 25 | Flag true on sole post / false on clear; malformed controls as (c). |
| `S/__tests__/lipstick-scene-block.test.ts` | 27 | Flag true on sole post / false on clear; malformed controls as (c). |
| `S/__tests__/lipstick-scenes.test.ts` | 67 | Flag true on sole post / false on clear; malformed controls as (c). |
| `S/__tests__/mansion-command.test.ts` | 72,172 | Flag true on sole post / false on clear; malformed controls as (c). |
| `S/__tests__/npc-body-balance.test.ts` | 19,38 | Pure reader: unchanged unless reused as full session. |
| `S/__tests__/npc-body-week.test.ts` | 26,195,282,288,297 | Flag true on sole post / false on clear; malformed controls as (c). |
| `S/__tests__/npc-bonds-week.test.ts` | 24,92,93,96,99,217,234 | Flag true on sole post / false on clear; malformed controls as (c). |
| `S/__tests__/npc-care-command.test.ts` | 188 | Flag true on sole post / false on clear; malformed controls as (c). |
| `S/__tests__/npc-gear-balance.test.ts` | 17 | Pure reader: unchanged unless reused as full session. |
| `S/__tests__/npc-gear-week.test.ts` | 20 | Pure reader: unchanged unless reused as full session. |
| `S/__tests__/npc-gift-command.test.ts` | 336 | Flag true on sole post / false on clear; malformed controls as (c). |
| `S/__tests__/npc-homes.test.ts` | 152 | Flag true on sole post / false on clear; malformed controls as (c). |
| `S/__tests__/npc-horny-week.test.ts` | 26,184 | Flag true on sole post / false on clear; malformed controls as (c). |
| `S/__tests__/npc-intents.test.ts` | 128,130,131 | Flag true on sole post / false on clear; malformed controls as (c). |
| `S/__tests__/npc-interaction-consent.test.ts` | 59,172,229,243,271,278,297 | Flag true on sole post / false on clear; malformed controls as (c). |
| `S/__tests__/npc-interaction-week.test.ts` | 29,77,89,93,106,109,112,115 | Flag true on sole post / false on clear; malformed controls as (c). |
| `S/__tests__/npc-life-week.test.ts` | 37,137,171,180,193,201,254 | Flag true on sole post / false on clear; malformed controls as (c). |
| `S/__tests__/npc-ntr-behaviour.test.ts` | 287,317 | Flag true on sole post / false on clear; malformed controls as (c). |
| `S/__tests__/npc-ntr-hooks.test.ts` | 115 | Flag true on sole post / false on clear; malformed controls as (c). |
| `S/__tests__/npc-ntr-week.test.ts` | 154,317,334 | Flag true on sole post / false on clear; malformed controls as (c). |
| `S/__tests__/world-npc.test.ts` | 89,146 | Flag true on sole post / false on clear; malformed controls as (c). |
| `U/__tests__/care-items.test.ts` | 47 | Flag true on sole post / false on clear; malformed controls as (c). |
| `U/__tests__/character-life-session.test.ts` | 53,84 | Flag true on sole post / false on clear; malformed controls as (c). |
| `U/__tests__/crafting-view.test.ts` | 156,161,166,169,174,252 | Flag true on sole post / false on clear; malformed controls as (c). |
| `U/__tests__/items-view.test.ts` | 168,169 | Pure reader: unchanged unless reused as full session. |
| `U/__tests__/mansion-furniture-view.test.ts` | 83 | Pure reader: unchanged unless reused as full session. |
| `U/__tests__/npc-actions-view.test.ts` | 33,43,46,102,105,121 | Flag true on sole post / false on clear; malformed controls as (c). |
| `U/__tests__/npc-bonds-view.test.ts` | 53 | Pure reader: unchanged unless reused as full session. |
| `U/__tests__/npc-ntr-view.test.ts` | 50 | Pure reader: unchanged unless reused as full session. |
| `U/__tests__/world-npc-session.test.ts` | 27,32,37 | Flag true on sole post / false on clear; malformed controls as (c). |
| `E/lipstick.spec.ts` | 98,252 | Flag true on sole post / false on clear; malformed controls as (c). |
| `E/npc-actions.spec.ts` | 22,23,61 | Flag true on sole post / false on clear; malformed controls as (c). |
| `E/npc-bonds.spec.ts` | 43 | Flag true on sole post / false on clear; malformed controls as (c). |
| `E/npc-ntr.helpers.ts` | 42 | Flag true on sole post / false on clear; malformed controls as (c). |
| `E/npc-sheet.spec.ts` | 52,120,430,435 | Flag true on sole post / false on clear; malformed controls as (c). |

**New coverage in existing files, with no old expected-value change:** `P/__tests__/upgrade-v18.test.ts:157–190` and `upgrade-v20.test.ts:86–105` retain the exact 1,048,576 B cap; add a separate 100-posted/full-team/three-nonempty-garrison workload, preserving maximal-condition/history/gear cases (surgery absence in the old maximal test must not be erased just to staff it). `U/__tests__/crafting-view.test.ts:155–175,252` needs team-vs-execution forecast cases (rest/absence/rivals), old sole-lead capacities stay; `crime-view.test.ts:9` retains 1/2/3 wording in F1 and gets a zero-death case only if that presentation is moved into F1 by owner. `garrison-view.test.ts`, `garrison-week.test.ts:32,63–67`, `crime-week.test.ts:43–49` keep existing worker-only cases and add NPC staffing/trained-label cases. `E/first-download.spec.ts:8` keeps 250,000, never raises it.

**New test paths proposed by the plan:** `C/posts/__tests__/{catalog,invariants}.test.ts`, `P/__tests__/upgrade-v22.test.ts`, `S/__tests__/{post-leads,post-teams,garrison-training}.test.ts`. Put extra sameness/benchmark/100-NPC setup in these focused suites or the eventual verification folder; no need to edit frozen historical `fixtures/p7e-e2-path-diff.ts` to reuse its models.

## 3. All clearing/removal/worker mutations (Decisions 4 and 9)

| Base file:line | Existing transition | F1 hook / missed detail |
|---|---|---|
| `S/world-npc.ts:54,56` | Assign / unassign. Assignment to the already-held same tile is idempotent (:51). | First assignment promoted only through settlePostLeads; unassign sets postLead false, settles remaining team before publish. SET_POST_LEAD is explicit transfer, not automatic promotion. |
| `S/mansion-command.ts:21–32` | Shared room move clears post; called from MOVE_NPC_HOME and MOVE_TO_ROOM. | Clear flag and settle old post here or once in each owning command before its validation. **Plan's “Mansion move” must cover both routes**, not just world-npc. |
| `S/world-npc-apply.ts:19` | Clears every NPC on REPLACE, including same-type replacement, and any post whose slot disappeared. | Clear flags and settle after the complete batch. Replacement removes all members; there is no replacement lead to announce. |
| `S/outside-week.ts:29–32` | Depleted Mine/Quarry removes building during End Week. | **Not named in lead test list**; existing world-npc-apply sweep handles all its posts. Test a multi-member exhausted deposit; no extra edit needed here. |
| `S/npc-acquisition.ts:147` | SELL_NPC / RELEASE_NPC removes roster row; profiles and bonds follow. | Settle once after removal and before :195 validation. ANSWER_NOTICE release delegates here (`household-week.ts:185`). |
| `S/household-week.ts:67–70,83–96,106` → `character-life-command.ts:180–185` | Pending renewal departure; term ends with unpaid/stress/forced refusal; city-source return to husband. | **City-source automatic return is absent from plan examples.** Owning command settles once after final returned roster and cleanup. No city argument needs adding to runHouseholdWeek. |
| `S/character-life-command.ts:161` | Wife saves Lord, roster splice. | Wife must reside at Mansion and cannot hold post; still include this batch in final settlement. No invented vacancy or duplicate announcement. |
| `S/tile-trial-apply.ts:178` | BUILD / REPLACE sets workers 0; UPGRADE retains workers and enabled flag. | On REPLACE delete old tile garrison even if same building type; BUILD has none; UPGRADE preserves training. |
| `S/tile-trial-apply.ts:183,186–187` | SET_WORKERS replaces count; SET_ENABLED false clears workers. | Trim after accepted count change; disabled entry deleted, not merely trimmed. Refused commands only mutate detached next. |
| `S/society-facilities.ts:50–57` | Releases building workers after population/pool change, reverse city tile order. | Trim each changed Barracks. Preserve release selection order; “guards first” is within that Barracks, not authority to reassign all city employment. |
| `S/crime-week.ts:64–70` | Raid decreases selected workers, population, cohort then releases excess workers. | Select deaths by **global category**: Watch Houses, all Barracks guards, all recruits by learning age, then soldiers; tile order breaks ties. Trim cannot substitute for global casualty selection. Then releaseSocietyWorkers trims any further reductions. |
| `S/outside-week.ts:13`; `society-facilities.ts:59–64`; `tile-trial-apply.ts:131` | Clearing workers finish / release / assignment. | No Barracks label change, but they affect idle Free eligibility. Read employment **after** both release/clear completion and crime. |
| Save/load boundaries `tile-trial-apply.ts:101–105`, UI load helpers, persistence reconstruction | Replace complete imported state, including worker counts. Character Life rejects LOAD_TRIAL (`character-life-command.ts:42`). | Validate complete imported garrison/lead invariants; never “repair” malicious saves silently. These are state replacement boundaries, not new trim mutation sites. |

No additional product NPC removal or building-worker mutation site was found by full source grep in core/simulation/UI. Admissions use the existing generator (`npc-acquisition.ts:117`; wander admission also derives generated NPCs) and start postless. The new training worker increment is new code, not an existing missed mutation.

## 4. Every product reader of the named fields

| Field | Base readers | Required response |
|---|---|---|
| postSkills / postTraits | `C/trial/items.ts:60,254–261` | Replace context shape; one shared buildPostTeams, same player fields/effectiveSkills/ntrPostSkills. |
| postSkills / postTraits | `S/workshop-operation.ts:7,12–22,34–39` | Remove duplicated builder; accept prepared context and old roster overload; optional bonds must flow when a session is available. teamBonus(outputPart), leadTraits Ledger only. |
| postSkills / postTraits | `S/order-week.ts:30–34` | teamBonus combat/Authority parts; leadTraits Warden only. |
| postSkills | `S/craft-week.ts:48–49` | teamBonus of threshold-count part; base orders unchanged. |
| postSkills | `S/tile-trial-week.ts:34,229–231` | Material discovery once per tile with any working member; best market gets teamBonus of old capped part. |
| postSkills | `S/character-life-command.ts:126–128` | worked is **member IDs** from opening context, filtered to enabled buildings; no inference that all occupants worked because one member did. |
| indirect context consumers | `U/items-view.ts:204`; `society-view.ts:102,107,122,172`; `mansion-projection.ts:14` | Existing calls remain valid; shared builder carries teams/bonds. postedEquipment at items-view:193 is an additional single-NPC reader that must change. |
| postTileId | `C/world/npc.ts:28,99–101`; `npc-generator.ts:176` | New flag/default and capacity/exactly-one-lead checks; historical closed schemas retain original one-post rule. |
| postTileId | `C/mansion/rules.ts:25`; `ntr/rules.ts:75` | No schema change: activity and venue still belong to the individual NPC. Do not replace these with building-level tests. |
| postTileId | `P/session-records.ts:285,298–300`; `upgrade-v15.ts:26`; `upgrade-v16.ts:26`; `upgrade-v17.ts:26`; `upgrade-v18.ts:24` | Historical field sets remain closed and old duplicate posts refused; new v22 migration adds flags only after strict old shape checks. No mass find/replace of historical schemas. |
| postTileId | `S/world-npc.ts:51–56`; `world-npc-apply.ts:19`; `mansion-command.ts:29` | Mutation readers covered in §3. |
| postTileId | `S/character-life-command.ts:103,107,126,141–146`; `character-life-observation.ts:49,101–109,142–145` | Scene/refusal replacement blockers already cover any matching occupant; preserve. Opening worked IDs / current slot availability change; per-NPC post/history labels remain. |
| postTileId | `S/npc-interaction-command.ts:191`; `npc-ntr-week.ts:19,35` | Individual post-rest availability and NTR venue; no structural change. |
| postTileId | `U/CharacterLifeCharacters.svelte:25,29,38,135,159–187` | Minimal free-place filter now; individual labels/rest/assign/unassign behaviour retained. Full lead/helper presentation F2. |
| postTileId | `U/CharacterLifeCity.svelte:87`; `OutsideCity.svelte:26` | REPLACE scene blocker already uses some; preserve. Outside tile currently displays first roster occupant; keep old presentation in F1, document F2 should explicitly choose lead rather than rely on array order. |
| postTileId | `U/items-view.ts:47,193`; `npc-ntr-view.ts:22` | Individual outfit/post group and venue unchanged; craft forecast switches from find-one to team rule. |
| soldiersKilled | `C/trial/types.ts:42`; `S/crime-week.ts:70`; `tile-trial-week.ts:142` | Retain actual death count including zero; add soldiersSaved only when >0; immigration headcount changes only for actual deaths. |
| soldiersKilled | `U/society-view.ts:249`; `SoloWeekReport.svelte:131` | Existing crime line/data attribute accepts 0 and builds; F2 supplies no-death/saved prose. `report-letters.ts:153–155` consumes line and labels raid loss: retain until F2, record presentation debt explicitly. |
| idleWatchHouse | `C/data/tuning.json:79`; `data/validate.ts:173,697`; `trial/crime.ts:8,18` | Chance surcharge data unchanged; idle predicate receives working member and operating evidence. |
| idleWatchHouse | `S/crime-week.ts:17`; `U/society-view.ts:233` | Both actual and prepared crime receive same opening context; preview receives session and computes operating evidence, instead of city-only guess. |

Test readers are enumerated in §2; guard-bot headcount reader is `properties.ts:48`. No product named-field reader in tests/scripts outside these package scopes was found. Keep exported old APIs callable; F1 requires typecheck, UI build and full smoke at its eventual exact head, none claimed here.

## 5. Confirm / refute the requested facts

| Fact | Verdict and evidence |
|---|---|
| Processor uses management | **Confirmed:** `S/tile-trial-week.ts:61` passes 'management' to itemOutput. |
| resolveSocietyWeek returns new society / garrison survives | **Confirmed with new-schema guard added:** `society-week.ts:183` structuredClone; resolveTraining `:121`, resolveDebt `:133` also clone full state, then return it `:217`. Garrison survives these clones. Current isSocietyState's closed key set (`core/src/trial/society.ts:69`) would refuse a new field until extended; no need to rewrite society-week. |
| Raid Watch Houses first | **Confirmed, array order within type:** `core/src/trial/order.ts:54–55` groups Watch House then Barracks; `simulation/src/crime-week.ts:66` walks result. Existing order is saved city.tiles order, **not lexical tile-id sort**. Preserve that order or explicitly approve its change. |
| releaseSocietyWorkers before crime | **Confirmed:** `tile-trial-week.ts:115` before `:141`; raid calls it again at `crime-week.ts:70`. |
| Upgrade keeps workers | **Confirmed:** `tile-trial-apply.ts:178` preserves count and enabled; increasing capacity does not fill it. |
| Decision 8 gives spec §8 pace | **Confirmed only as arithmetic model:** shift recruits first, then volunteer yields 4 seats normal/fast **8/5**, 8 seats **12/7**, empty and already-full starts. All eight cases measured in measurements.txt. Assumes paid operation, working lead, sufficient idle Free workers or existing guards, no losses. No product simulation claim. |
| worked needs members, not tiles | **Confirmed:** current `character-life-command.ts:127` checks tile-map presence; with teams, an absent NPC can share a tile with a working NPC. Build Set from members; retain enabled gate and opening timing. |
| Mansion prepared crime uses same draws | **Confirmed:** prepared at `tile-trial-week.ts:126` with crimeRandom(seed,week−1) after order theft callback (`order-week.ts:55`); reused at `crime-week.ts:51`. Thread identical posts/operating data through prepare and resolve; do not call prepare twice or add a draw for mitigation/training. |

## 6. Contradictions / gaps and recommendations

Grouped into five decisions so the owner can give one answer; these are recommendations, not assumed approvals.

| Decision group | Gap and evidence | Recommendation |
|---|---|---|
| Compatibility and saves | F1 allowlist omits four UI files and an opening-membership relay (§1). `session-records.ts:227–238` runs full roster checks on every partial prefix: helper loaded before its lead would fail. v21 writes SOCIETY_RULESET directly (`upgrade-v21.ts:20`) and thus would skip v22 additions. Current generated NPCs used as old fixtures now carry forbidden new fields. | Approve the five missing files; keep no new buttons. Validate individual records without publishing, then capacity/lead/mansion invariants on the **complete roster**, once; preserve per-record errors, original rows and full final session validation. v21 targets fixed V22_RULESET then calls v22 upgrade; all older chains inherit it. Reject v22 with own postLead on any NPC or own garrison in society; never overwrite such fields. Genuine v22 can contain city-source NPCs/wander, so do not copy v21's hasCityReference ban into v22. Append new keys deterministically; add explicit test adapters. |
| Work membership / lead lifecycle | “active post” in Decision 7 could mean npcCityPostActive, which ignores exhaustion and absence (`mansion/rules.ts:25`), while team membership excludes both. Closing-week code can recover a lead after opening work, and an automatic departure may leave helpers. PostTeam has no working lead when lead is absent; reports need tile/id for promotions even outside End Week. | Pin opening working member IDs **and their opening post ids** as evidence for post friendship/rivalry/Stress, retaining existing same-home effects and hobby meetings. Pass the opening map through `npc-interaction-week.ts:15,88`; do not infer meeting from closing posts after a Mine disappears, or from recovered status. Unavailable lead keeps flag, helpers at half and leadTraits empty. Replacement clears all, disabled posts keep their NPC/lead flags as today. Automatic promotion uses **character.skills** (not npcSkills, items or potion) then code-unit id order, allows exhausted successor, runs once after each detached mutation batch. Aggregate optional newLeads only for actual promotions; record command promotions for later reporting or explicitly limit report to End Week. This report timing needs owner choice. |
| Barracks / raid / report semantics | Sequentially trimming each Barracks during raid can kill a soldier before another tile's guard. “people” in Decision 11 might mean city population rather than eligible military workers; a 0-death event still needs a raid target. Decision 14 mentions waiting without lead, while F1.3 requires paused reporting for unpaid upkeep too. Report row “soldiers” could mean new graduates or total. Security table values include existing steps and exclude NPC combat/base city effects. | Death base = min(**all enabled Watch House + Barracks workers**, severity deaths), reduced by floor(enabled Barracks trained soldiers/4), clamp 0. Globally category-select losses, then learning age (0 first), then existing city tile order; guards first for general worker trims. Unpaid trained soldiers mitigate raids (enabled rule); only operating trained soldiers add next-week Security. Paused row for nonempty recruits whenever training ineligible (missing/exhausted/absent lead or unpaid operation). Report `soldiers` = new graduates this week, `volunteers` = all new recruits, `guardsSigned` = subset from guards; workers grow only by volunteers minus guardsSigned. Soldiers already trained do not regress. Preserve worker-count “soldiers” API/report name for existing garrison steps; add separate trained-soldier facts. Keep F1 old report wording, F2 supplies new text, or explicitly move minimal zero/saved prose and its assertions to F1. |
| Determinism / performance / data | “No new random draw” cannot also mean every changed city keeps the same annual draw count: altered Security/idle chance changes event branches (`crime-week.ts:19–39`); new post meetings change candidate-pair shuffle length (`npc-bonds-week.ts:82–89`). Existing Stress loops filter all bonds per NPC (`npc-life-week.ts:34`), and bonds already enumerate N² pairs. Decision 6 omits the existing max(0,skill−50) clamp. Catalog training.weeks changes saved-array shape; hardcoded 2 ignores helperDivisor. | Preserve nonnegative parts exactly (`workshop-operation.ts:37`, `order-week.ts:32–34`); no negative low-skill helper contribution. No new RNG call sites/streams for training/lead/mitigation; preserve branch draw schedule and baseline sameness under one-NPC/no-Barracks/no-Watch condition. New team meetings intentionally affect the existing keyed bond schedule. Build tile/NPC maps once; one NPC pass for posts and one bond pass for adjacency/rivals/neighbours; team size ≤3 bounds local pair work. At 100 NPCs, existing maxPerNpc=5 means ≤250 bonds (`C/data/npc-bonds.json:21`), but the old candidate scan still has 4,950 pairs. Do not add per-NPC bonds.filter/tiles.find. Existing full-week N² enumeration is not O(N+B); broader optimization needs separate approval and draw-order proof. Measure final-head <50 ms. Parameterize divisor/thresholds; validate positive safe integers, goodWeeks≤weeks, exact skill keys and friend/rival threshold equality. Future training.weeks changes require migration/ruleset treatment. |
| Evidence / scope / size | About 1,300 lines understates migrations, exact pins, UI compatibility and tests (§7). Old save unchanged-next-week statement is broader than global sameness if an old NPC leads a full guard Barracks or a staffed NPC Watch House: intended new behaviour starts on the next week. Split tasks each have commits but original contract only names F1 and F2. | Narrow old-save next-week equality to the same explicit no-Barracks/no-Watch-post condition; full old guard Barracks preserves people/gear/training=0 **on load**, then training intentionally starts. Approve revised allowlist/test ledger and split in §7 in one owner answer before code. No silent scope enlargement or old fixture overwrite. |

**Proposed single owner question (for Orchestrator to relay):** “Approve the four minimal UI compatibility files plus the simulation membership relay, the exact test/fixture proposals in §2, opening-member work semantics, enabled-worker/global-category raid semantics, paused-report coverage, preservation of existing tile order, explicit migration/determinism limits, and the F1a/F1b split in §7? For newLeads, shall Planning promotions be queued for the next weekly letter, and shall minimal zero-death/saved raid prose move into F1 or remain F2?”

No code starts until that consolidated answer is recorded in the binding plan. The question is intentionally one packet-wide approval, with the two unresolved presentation/report choices exposed.

## 7. Size and proposed split

Estimate is **added + removed source lines**, excluding JSON fixtures and evidence. It includes existing/new tests; product-only is separately shown. This is not a measured diff (no implementation was made).

| Work | Product estimate | Test estimate |
|---|---:|---:|
| Catalog/state/leads/commands/invariants | 330–460 | 250–350 |
| Migration/record reconstruction/UI load wiring | 180–260 | 220–300 |
| Teams, bonuses, work relations, minimal UI compatibility | 220–310 | 250–340 |
| Barracks/trim/security/raid/reports | 230–320 | 260–360 |
| Existing pins/adapters/direct fixture edits + bot/sameness/performance harness | 0 | 360–500 |

**Total:** product 960–1,350; tests 1,340–1,850; **2,300–3,200 changed lines excluding fixtures**. Central estimate ~2,750. This exceeds 2,000 even without new screens. Do not exclude test files to claim the limit is met.

**Proposed split for approval:** **F1a (~1,500–1,950):** data, ruleset 23 including empty/persistent garrison, places/leads, migration and complete-record reconstruction, team bonuses/relations, minimum assignment/craft UI compatibility, exact pins and relevant guards/sameness. **F1b (~800–1,250):** automatic training, every trim hook, trained Security, global raid protection/casualties, NPC Watch House staffing and crime preview wiring, garrison reports, full stress/performance/guard-bot evidence. F2 remains new team/Barracks presentation. Both sub-PRs need their own Step 0/head checks; F1a must already validate and safely retain nonempty garrison/trim it if the schema accepts it, or explicitly reject unsupported nonempty entries until F1b. Recommend putting basic trim/delete lifecycle in F1a so its accepted schema is usable and worker commands cannot strand labels; training/raid behaviour stays F1b. Re-estimate each actual diff before PR.

## 8. First download / save size effect

**Measured catalog alone:** proposed Decision 1 object is **631 B minified JSON, 342 B gzip**; pretty JSON **846 B, 380 B gzip**. Vite embeds it as JavaScript with the new core rule code; it does not imply a separate JSON fetch. Measurement uses Node v24.22.1, zlib defaults; exact code/output in measurements.txt. Actual bundle delta cannot be inferred by adding independent gzip sizes.

**Estimate, not built:** new eagerly reachable post/garrison/migration code plus required UI shims, net of removed duplicated context, **+4,000 to +9,000 B gzip** to first download. On the supplied TUF baseline 235,431 B: **239,431–244,431 B**, leaving **5,569–10,569 B** under 250,000; F2's +2,000 cap would leave 3,569–8,569 B. This range is an engineering estimate, not a final-head budget PASS. Measure the actual eager asset set using existing `E/first-download.spec.ts:16–27` after the authorized implementation build. No dependency or eager card added here.

**Measured serialization overhead only:** postLead adds 16 B for true, 17 B for false (comma included); empty garrison adds 14 B; three entries with six-character tile ids and `[0,0,0,0]` add 148 B total including the garrison field. For 100 NPCs, new fields add **1,748–1,848 B** for those entries, roughly 1.8 KiB (posted teams fall inside this interval). Existing maximal tests already pin 1,048,576 B (`upgrade-v18.test.ts:188`, `upgrade-v20.test.ts:105`); no representative full-team 100-NPC file was generated or validated in Step 0, so absolute headroom remains to measure. Never persist PostTeam/effective skill caches or the optional UI-local report in saves; those would dominate this small overhead.

Audit coverage: codebase-memory project `end-week-speed` was consulted (index dated 2026-12-25, not watched); its graph is provisional for this base. All material claims above use direct `git show` / `git grep` at 73ec00aa; source fallback covers stale/excluded graph scopes. Full coverage result and final source/packet checks are summarized in measurements.txt.

**Next action (<2 minutes):** Orchestrator reads the §6 question and relays the packet for the owner's single consolidated decision; Builder waits without editing code.

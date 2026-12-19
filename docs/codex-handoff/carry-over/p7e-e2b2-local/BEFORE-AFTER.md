# E2b.2 before → after and current-main pins
Every current pin in this file is read from `origin/main 000cf9744f44da28df01acddae0e29151889d37e`, tree `3874891e8cffe9586fbbb1c42a69490280edc64f`. The numbered appendix pins committed text and blob IDs. This is static analysis: no proposed expectation was executed or edited.

## Item 1: exact 19-path allowlist
The first twelve rows are the twelve old E2b paths untouched by E2b.1. The last seven are all seven E2b.1 paths needed again. Correction 16 already approved this union; no additional path is proposed. `allowlist.json` and the runner's array are identical.

| Path | Provenance | Before → after / reason |
|---|---|---|
| `packages/core/src/trial/items.ts` | Remaining 12; C11 | :192–194 contributes every working active post → shared absence predicate omits skills and traits; working letGo skills floor to 70%, traits retained. |
| `packages/simulation/src/workshop-operation.ts` | Remaining 12; C11 | :12–20 independently builds raw-NPC post maps → same pure rule using opening city/week/seed. Supplied ItemWeekContext passes through at :13 and must not be scaled again. |
| `packages/simulation/src/__tests__/npc-ntr-behaviour.test.ts` | Remaining 12; new | Absent at main → exact Task E2.2, C1/C2, post, discovery, command/load boundary and ownership regressions. |
| `packages/simulation/src/__tests__/guard-bot/properties.ts` | Remaining 12 | :58–67 delegates P1 live/save validation → retain it and add independent NTR/body/event invariants. No new property ID. |
| `packages/simulation/src/__tests__/guard-bot/types.ts` | Remaining 12 | :7–15 GuardResult has no tier diagnostic → optional report-only diagnostic for counts through week 40. |
| `packages/simulation/src/__tests__/guard-bot/run.ts` | Remaining 12 | :90–92,145–164 result loop → observe unique reached-tier NPC IDs without RNG or save writes; include partial observation metadata for early fall. |
| `packages/simulation/src/__tests__/guard-bot.test.ts` | Remaining 12 | :16–19,53–59,144–150 record schema → carry optional deep tier diagnostics; retain fixed baselines/counts/deadlines. |
| `packages/simulation/src/__tests__/guard-bot-self.test.ts` | Remaining 12 | :14–38,121–136,473–510 local schema and exact controls → add independent NTR/body mutants and deterministic diagnostic controls; old assertions unchanged. |
| `packages/simulation/src/npc-interaction-week.ts` | Remaining 12; E2a reuse | :44–54 normal jealousy calculation → Willing positive final gain ×50%; retain ordinary decay and E3 hook boundaries. |
| `packages/simulation/src/__tests__/npc-ntr-c14.test.ts` | Remaining 12; E2a reuse | :112 full warning-only array → exact late public event + confrontation before the same early warning. C14/C15 routes/draws stay. |
| `packages/simulation/src/__tests__/npc-interaction-simple.test.ts` | Remaining 12; E2a reuse | :390–396 measurement branch → explicit E2b.2 comparison/input options. :398–470 both ordinary replays and 600000 timeout stay. |
| `packages/simulation/src/__tests__/fixtures/p7e-e2-path-diff.ts` | Remaining 12; E2a reuse | :116–204 measurement helper → explicit base metadata, identical base/candidate checkpoint inputs and bounded behaviour checkpoint. :11–14,73–107,119 oracle identity/capture/comparisons/hash stay. |
| `packages/core/src/ntr/catalog.ts` | E2b.1 reuse; C16.3 | :32–34 closed text interface → add string fields unidentifiedMan and confrontation. Completed long-contact types :12–15 stay. |
| `packages/core/src/data/npc-ntr.json` | E2b.1 reuse; C16.3 | :365–395 text lacks both approved keys → add unidentifiedMan = "a man", confrontation = "{name} has an unanswered confrontation.". All existing numbers/text and long-contact rows stay. |
| `packages/core/src/data/validate.ts` | E2b.1 reuse; C16.3 | :1538–1540 closed text validator → require nonempty unidentifiedMan and confrontation template containing {name}. Long-contact rules :1500–1504,1517–1520 stay. |
| `packages/core/src/ntr/__tests__/npc-ntr-data.test.ts` | E2b.1 reuse; C16.3 | :370–400 EXPECTED.text → exact two-key addition; :470–487 D001/D002/D003 still compare the complete catalog. Add exact malformed-text errors beside :490–517. C16 data errors :556–588 stay. |
| `packages/core/src/ntr/rules.ts` | E2b.1 reuse; E2.2 | :27–33 existing pure skip, :57–72 regular classes → retain draws/formula; add styleScore/isPublic and shared pure post skill rule. Narrow the city-only reader type as necessary so raw workshop input uses the same rule. |
| `packages/simulation/src/npc-ntr-week.ts` | E2b.1 reuse; E2.2 | :98–126 warnings-only step → due-event visibility/Peek/gossip/cards/tier losses/tierUp, then warnings in the same two-pass order. :27–42 face/class/name contract stays. |
| `packages/simulation/src/__tests__/npc-ntr-week.test.ts` | E2b.1 reuse | :152 and :278 full report arrays gain exact tierUp rows. :154–172 E2B1 and :294–355 C16 values/draws stay; explicitly reviewed below. |

`core/src/index.ts` already wildcard-exports `ntr/rules`; `core/src/interaction/types.ts:26` already declares every required line variant. Neither needs editing. Any path outside these nineteen is an owner decision and one collected HOLD. Frozen `packages/simulation/src/__tests__/fixtures/p7e-e2-main-baseline.json` is explicitly excluded; no persistence, UI, CI, dependency, ruleset or save-shape edit.

## Item 2: every identified changed literal, assertion or fixture
| Current main file:line and current text | Before → exact proposed after |
|---|---|
| `npc-ntr.json:384–387` stranger/letGo/peeked/caught, no unidentifiedMan/confrontation | Add only `"unidentifiedMan": "a man"` and `"confrontation": "{name} has an unanswered confrontation."`. C16.3 is already approved; no new copy choice. |
| `ntr/catalog.ts:34` `stranger: string; letGo: string; peeked: string; caught: string;` | Extend with `unidentifiedMan: string; confrontation: string;`. Existing fields retain their types. |
| `data/validate.ts:1540` `stranger: text, letGo: template('{name}'), peeked: template('{spot}'), caught: template('{name}')` | Add `unidentifiedMan: text`, `confrontation: template('{name}')` to the closed schema. |
| `npc-ntr-data.test.ts:389–392` EXPECTED text has the same four fields | Add the same exact two strings to EXPECTED. D001 :471, D002 :480 and D003 :484 keep complete equality; no assertion projection. Add missing/empty unidentifiedMan and missing/empty/tokenless confrontation cases with exact `npc-ntr.json#text.<key>: expected nonempty string` / `npc-ntr.json#text.confrontation: expected {name}`. |
| `npc-ntr-week.test.ts:152` one Farm warning; input r1 Live/Core 50, lastTier pure | Two rows: Willing tierUp, then the unchanged Farm warning (exact array below). No fixture lastTier rewrite to evade this change. |
| Same :278 one venue encounter warning; input Strangers Live/Core 25, lastTier pure | Two rows: Curious tierUp, then unchanged Tavern/Brothel/Slum warning for every :270–279 row. Plan kind/part/venue/absence values :276 stay. |
| `npc-ntr-c14.test.ts:112` one early warning only | Three rows: late public Slum encounter, late confrontation, same early Hall warning. :109 city Corruption 1, :110–111 final-city plan boundary and reversed-storage case stay. |
| `npc-ntr-week.ts:98–126` only warning lines are returned | Add approved existing variants excuse/event/peeked/caught/confrontation/tierUp. Gossip reuses event text and existing variants; no gossip variant. Omit ntr entirely when empty. |
| `trial/items.ts:192–194` contributes effectiveSkills and traits for all working active posted NPCs | Absent = no post map entry; working letGo = floor each equipped skill ×70/100, keep traits. Ordinary post and all Player fields unchanged. |
| `workshop-operation.ts:13–18` prepared context passes through, raw NPCs always contribute | Prepared context still unchanged; raw maps match buildItemWeekContext for the same opening week/seed, including absence and distracted cut. |
| `npc-interaction-week.ts:50–54` positive jealousy after self-attention/trait/lord modifiers | Willing final positive gain is halved using data 50; zero/negative decay path stays. Pure B022/B023 and existing W jealousy pins stay. |
| `guard-bot/types.ts:7–15`, `run.ts:90–92,145–164` no diagnostic | Add optional report-only reached-tier counts through target week 40, unique IDs per threshold, observed-through metadata if early fallen. Count entry into higher thresholds without double-counting the same NPC; do not infer a complete week-40 result for a short run. |
| `guard-bot.test.ts:16–19,53–59,144–150` report records lack that key | Add optional diagnostic for deep records; fixed 12-week records stay without incomplete week-40 counts. Four baselines, count×2, failure list and command coverage unchanged. |
| `guard-bot/properties.ts:58–67` validates live/save shape using production validators | Keep exact current rejection first; add independent lane/regular references, meter floors/ranges, plan/gate, view/caught, card cap/uniqueness and body count/sum checks. Do not require an unidentified card's lane to be discovered or require historical lastTier to equal current level. |
| `guard-bot-self.test.ts:17–38` local result/API schema | Extend optional diagnostic shape as needed; add deliberately invalid NTR/body and diagnostic mutations. Existing P1 message, P1–P6 IDs, replay 1/2, command list and four-week hashes remain. |
| `fixtures/p7e-e2-path-diff.ts:120–124` baseCommit MAIN, baseTree TREE, mode main/candidate, zero-NTR fixture description | Introduce a separate E2b.2 comparison base/tree (owner decision A or B) and behaviour description. Never replace oracle MAIN/TREE or hash. |
| Same :167–180 S1/S12 snapshots derive separately in each run | Retain S1/S12; record baseline checkpoint bytes once and reuse those identical input bytes at candidate. Add a third bounded 100-eligible-NPC checkpoint with populated lanes/cards/high tiers, imported Peek choices, letGo controls and valid unique manager posts. Save input hashes; do not regenerate oracle/goldens. |
| `npc-interaction-simple.test.ts:395` `measurePinnedMain(measurement, expectedHead)` | Measurement-only call/options pass the separate comparison base and checkpoint inputs. :396 still requires report.met; :470 remains 600000. |

Exact replacement report expectations (proposals derived from approved data, not candidate observations):
~~~ts
// npc-ntr-week.test.ts:152
[
  { npcId: npc(s).character.id, line: 'tierUp',
    text: npc(s).character.name + ': "I don\'t need you to wait up for me."' },
  { npcId: npc(s).character.id, line: 'warning',
    text: 'Someone keeps lingering near ' + npc(s).character.name + ' at the Farm.' },
]
// npc-ntr-week.test.ts:278, for the unchanged label
[
  { npcId: npc(s).character.id, line: 'tierUp',
    text: npc(s).character.name + ': "Some of the men here look at me differently now."' },
  { npcId: npc(s).character.id, line: 'warning',
    text: npc(s).character.name + ' seems restless about the ' + label + '.' },
]
// npc-ntr-c14.test.ts:112
[
  { npcId: late.character.id, line: 'event',
    text: late.character.name + ' spent the night with a stranger at the Slum.' },
  { npcId: late.character.id, line: 'confrontation',
    text: late.character.name + ' has an unanswered confrontation.' },
  { npcId: early.character.id, line: 'warning',
    text: 'Someone keeps lingering near ' + early.character.name + " at the Retainers' Hall." },
]
~~~

## E2b.1 long-contact pins explicitly rechecked
| Current main pin | E2b.2 disposition |
|---|---|
| `npc-ntr-week.test.ts:154–172` E2B1_REGULAR paired 0.099999/0.1 | Same two exact regular/lane/body histories. New excuse/report output is outside this existing selected record; do not change its fixture or projection. |
| :294–304 C16_CONTACT nine paired rows; :305–320 selected record | Same own-post 0.25/0.26/0.35/0.5, unposted 0.11/0.2/0.35, quarter-percent 0.1025 and Tavern 0.1 edges. Preserve settled/gained values 0/4,2/8,38/44,98/100,0/5 and all Core/body values. Existing selection omits relationship/report; high Live now also incurs tier loss/tierUp without changing those selected pins. |
| :322–340 C16_POST_CLASSES | Same full five-row histograms: Farm free5/bound24, Workshop makers29, Town Hall merchants29, Hospital luminaries29, Drug Store free1/makers6/luminaries3/merchants4/bound15; all other bins zero. |
| :342–355 C16_REGULAR_STREAM | Same 0.2/0.25/0.75 calls 1/2/3 and one regular salt. Additional visibility streams may not alter this exact filtered trace or selected no-regular result. |
| :243–252 Hall fallback, :254–262 successors, :174–177 max-three/history | Same weights, non-reused names, cap and body records; no input change. |
| `npc-ntr-data.test.ts:53–200` long-contact object/post rows; :556–588 C16 malformed data | Same formula/weights/key order, divisor 0 rejection and every exact malformed path/error. Add only the two C16.3 text keys to whole-catalog EXPECTED. |
| `npc-ntr-week.ts:27–42`, `rules.ts:57–72` | Same pre-gain Live, actual post, class populations and draw positions. E2b.2 introduces no long-contact data or threshold change. |
| `npc-ntr-week.test.ts:205–209`, `npc-ntr.json:341–349` 30% extra acts | Same 0.299999/0.3 edges; separate mechanic, never replace with familiar-face edges. |

## Protected controls, every remaining E2b.2 row from the old Step 0
| Current file:line / text or fixture | Before → after / reason |
|---|---|
| `npc-interaction-week.test.ts:38` W002 full report; `npc-intents.test.ts:119` N017 full report and keys actions/requests/expired/unasked/ntr | Same two warning rows and key order → same. First tick has empty lanes/no due event/Pure; C13 pin is retained. |
| `npc-interaction-week.test.ts:48,51,71,130,139–143` exact affection/report/lock/replay values | Same 47/50 request values, undefined reports, frozen arrays and complete four-week state/report equality → same. No active historical high-tier fixture in single-tick pins. |
| `npc-bonds-week.test.ts:19,98–105,137–151` neutral relationships, B021/B022/B023/B031/B033 | Same work-stress 40→38, bond 59→62→65, all existing jealousy vectors, full report/keys/freeze and replay equality. Bond tests invoke either isolated bond logic or Pure/closed-route NTR. Add integrated high-tier loss/gossip tests instead of changing P7-D effects. |
| `npc-intents.test.ts:129`, `npc-interaction-week.test.ts:109` recovered stress/post values | Same effective skills, working/recovered records and 76/72/26-related old controls; no due absence or letGo in these fixtures. |
| `npc-life-week.test.ts:140–145` exhausted maps/warden/Player | Same ordinary warden, empty exhausted maps, exact Player fields and assigned post. New absent/letGo cases belong in the new behaviour test. Do not modify life.working to invent another absence state. |
| `core/trial/__tests__/items.test.ts:32–33` equipped combat +12/warden/unassigned | Same for empty-NTR worker. |
| `craft-week.test.ts:186–189` ordinary equipped technical [60,80), crafted3/queued3/no idle | Same; dedicated new valid fixtures assert exact absent/distracted output and both raw/prepared context forms. |
| `item-effects.test.ts:9–12,107–117` supplied context, Ledger 5% | Same. Prepared context is not scaled twice. Working letGo keeps Ledger; absent contributes neither trait nor skill. |
| `end-week-checks.test.ts:96,100,110` 15+npcs.length, roster3 | 18 →18. No new session/NPC structuredClone in NTR; existing dispatcher owns each NPC. |
| `npc-ntr-week.test.ts:109–119,146–148,226–233` closed gate, future event, no-event salt list | Same complete closed result, retained future plan/choice and empty lines, exact single plan salt. No closed-gate tier-up or pure no-event history rewrite. |
| `npc-ntr-c14.test.ts:52–95,115–142,148–186,209–220` C14/C15 cleanup/load/skip/legacy controls | Same full source-preserving command results, recovery, 25/35% skip boundaries, no invented event and exact legacy trace. Only :112 report array changes. |
| `guard-bot.test.ts:30–36,150–151,157–158,228–244` limits, count, four baselines, 48 types, replays | All unchanged. Fixed runs are generated comparisons, not hardcoded gameplay hash numbers; do not recapture a fixed baseline to hide a failure. Deep tier counts are diagnostic, no reachability threshold. |
| `guard-bot-self.test.ts:85,121–136,401–408,473–510` invalid-live message, replay envelope, command list/hashes | Same exact existing messages/IDs/replay versions/list and repeated generated trace. New independent invariants must preserve the existing first failure message. |
| `catalog-golden.test.ts:7–13` actual==golden, 3 seeds, 60 weeks, 20000ms | Same. Generator has no NPC roster/acquisition; no golden rewrite or hash replacement. |
| All ten `persistence/__tests__/fixtures/society-v18/*.json`, v14–v17 fixtures, body/default key lists and old path proofs | All committed bytes remain unchanged. Existing save shape/initialization/generator draws suffice. |
| `ui/__tests__/npc-interaction-forecast.test.ts:103,109–115` exact maps/projection | Same for ordinary empty-NTR fixtures. Add new parity controls in core/simulation allowlisted test, not UI edits. |
| `ui/__tests__/report-letters.test.ts`, `tests/e2e/npc-actions.spec.ts:129–135`, `npc-bonds.spec.ts:200–208` displayed lists | Same: existing ntr union is not rendered until E4, and these pin existing first-tick intent/arc lines or hand-authored reports. |
| `tests/e2e/character-life-navigation.helpers.ts:651–652` complete baseReport equality | Same. Do not strip another field; current navigation fixture has no active NTR outcome. |
| `tests/e2e/first-download.spec.ts:8,49` 250000 budget | Same. No Step 0 build; later candidate reports first-download delta against its approved base. |
| Frozen `p7e-e2-main-baseline.json` | Same blob/hash/four scenarios/28 full results; never in editable allowlist. |

## Item 3: unchanged no-route proof
Raw committed oracle audit (read only) returns:
~~~json
{
  "blob": "ae891b43371614e912e3f4bac7454bff5266feb3",
  "bytes": 1642610,
  "sha256": "010bb061277f8e605b58be59c5a67b2f909a307bbe10a7a092e4956382070834",
  "sourceCommit": "e762c9d0ca3025347f17b38caba02ae9addec0d8",
  "sourceTree": "3a986f020969da8e5793260ae29d3a55758a3dbc",
  "scenarios": [
    {
      "id": "zero",
      "steps": 8,
      "npcs": 0
    },
    {
      "id": "mansion",
      "steps": 7,
      "npcs": 2
    },
    {
      "id": "hall-39",
      "steps": 7,
      "npcs": 2
    },
    {
      "id": "mixed",
      "steps": 6,
      "npcs": 3
    }
  ]
}
~~~
`fixtures/p7e-e2-path-diff.ts:97–107` retains complete input and dispatcher-result JSON string equality on every recorded command, without dropping fields. `npc-ntr-week.test.ts:85–87` retains exact per-scenario counts zero8/Mansion7/Hall-39=7/mixed6. :73–94 still refuses recapture unless at the original MAIN/TREE and file absent. :119 still pins the raw SHA-256.

Quiescent no-route saves keep all output bytes, including old body/history/report. Closed historical lanes with Live above Core or a pending plan retain only the approved settling/cancellation exception; these are separate controls and never replace the quiescent oracle. Empty NTR/no due event/Pure adds no visibility/gossip/view/catch/excuse draw, no ntr report property and no post change. No oracle or golden was recaptured in Step 0.

## Item 4: route sweep — delta since 8c25605 only
The prior sweep used product base d1265edd. Whole-packages searches were repeated at current main, including all command writers of affection/attraction/Mind/respect/will/home/post and all NTR fields, both raw v18 loaders, their UI callers, historical upgrades and downstream strict preparation. The production route files for commands, persistence, UI and e2e have **no diff** from d1265edd (scoped git diff exit 0, empty). The old sweep's source blobs were rechecked; all 44 unchanged appendix blobs match exactly.

Only these relevant production deltas exist:
| Changed current source | Current text / before → after since old sweep |
|---|---|
| `npc-ntr-week.ts:31–38` | Flat 30% face read → existing familiarFace fields, actual post lookup, pre-gain Strangers Live and approved threshold. E2b.2 retains this. |
| `rules.ts:66–69` | Slum-only post class fallback → current actual postClassWeights own row, otherwise existing Slum/venue fallback. E2b.2 retains this and uses current post at outcome time; no event-post save key. |
| `catalog.ts:12–15`, `validate.ts:1500–1504,1517–1520`, JSON :46–190 | Data schema now accepts the approved formula and 16 rows. No state decoder, state invariant, command routing or ownership change. |

The unchanged sweep covers END_WEEK; ASSIGN/UNASSIGN; MOVE_NPC_HOME/MOVE_TO_ROOM; BUILD/REPLACE/UPGRADE/SET_ENABLED; ANSWER_NOTICE including request decline; ANSWER_REFUSAL including successful servant force; all NPC_ACTION effects; ANSWER_SECRET; BUY/BID/SELL/RELEASE_NPC and household departures; training/items/furniture; and the remaining city/law/crisis/levy/donation/robbery/craft/research/NEXT_WEEK commands. They introduce no new E2b.2 key and require no additional path. C14/C15's shared gate clear remains at `household-week.ts:149` and `npc-interaction-command.ts:160`; successful Mansion moves already clear plan/choice/post.

The two unchanged raw v18 boundaries remain `character-life-save.ts:50–74` (owned JSON.parse, recovery :73) and `session-records.ts:191–207` (capture :197, shared recovery :199 before list validation). Title import, in-game import, Continue/cache, IndexedDB/memory slots and legacy localStorage converge on them. `prepareCharacterLifeLoad:43–55` → `prepareNpcWorldSessionLoad:9–18` → `prepareWorldSessionLoad:8–15` remain downstream strict captured-state preparation. World/tile-only formats have no NPC roster; LOAD_TRIAL is refused by Character Life. v14–v17 chains initialize the existing keys.

`ntr/invariants.ts:24–57` already accepts existing view IDs, caught<=3, unique known discovered lanes, cap-five short unique cards and historical lastTier; it permits a non-identifying card without a discovered lane. `world/npc.ts:79,88–89,97` composes body/NTR validity, the gate and unique current posts. E2b.2 writers must stay within these current invariants. New round-trip and dispatcher controls go in the new behaviour test; no persistence edit is proposed. No uncovered additional production route was found by this static sweep. An uncovered route in execution remains one collected owner HOLD, not permission to widen scope.

## Whole-repository search evidence and limits
All packages and tests/e2e were searched at the pinned ref. The narrower pin expression was rerun, not copied from the old inventory:
~~~text
git grep -n -E 'familiarFace|familiar.face|postSkills|postTraits|distracted|confrontations|lastTier|ntr\.discovered|report.*toStrictEqual|expect\([^;]*report|Object\.keys\([^;]*report|hash|[Bb]aseline' origin/main -- packages tests/e2e ':!*.json'
~~~
Exit 0; **966 matched lines / 139 paths**, complete returned text retained during analysis. A broader NTR/post/stat search and a command/load writer search were also read. JSON-bearing paths were inventoried separately and oracle/fixture/catalog roles checked; serialized megabyte lines were not used as a substitute for exact assertions. The bounded pin inventory follows. Matches include unrelated city/economy hashes and SVG/text literals; their presence alone is not grounds for editing them.

Codebase-memory Verify workflow: project `haven-e2b1`, generation `2026-12-19T01:51:53Z`, HEAD bbcdcf3e; no main-clone index. Structural candidates were found, then coverage checked for all 19 paths plus packages/e2e scopes. Tests are excluded and seven files show metadata changes; the graph is not current-main evidence. No reindex/worktree/install was done. Every material claim here uses committed git-show/grep fallback. This static inventory cannot establish future test PASS.

~~~text
packages/core/src/__tests__/catalog-data.test.ts : 26
packages/core/src/__tests__/recipes-catalog.test.ts : 4
packages/core/src/bonds/__tests__/npc-bonds-state.test.ts : 2
packages/core/src/character/__tests__/validate.test.ts : 2
packages/core/src/data/validate.ts : 3
packages/core/src/mansion/__tests__/needs.test.ts : 1
packages/core/src/ntr/__tests__/npc-ntr-data.test.ts : 10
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
packages/simulation/src/__tests__/npc-ntr-week.test.ts : 3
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
All 51 earlier source identities were re-pinned: 44 unchanged blobs and the seven E2b.1 replacements below. Existing excerpts are reused only after exact blob equality; changed paths are regenerated from current-main text. Line numbers refer to the committed LF blob, not local CRLF bytes. No checkout source BOM or line ending was rewritten.

### packages/core/src/ntr/rules.ts

Git blob `c89c6c54f4e33f71c240b0095bf06cd7cd5f08c2` (replaces `2cd4fb475afa71ec55b684c02f447d74c9425c88`).

~~~text
1: import type { CharacterLifeSessionState } from '../character/types.js';
2: import type { WorldNpc } from '../world/npc.js';
3: import { npcLifeRandom, type SexPart } from '../world/npc-life.js';
4: import { NPC_NTR } from './catalog.js';
5: import type { LaneId, NpcNtr, NtrPlanned, NtrRegular, NtrTier, NtrVenue } from './types.js';
6: 
7: export function ntrTier(live: number): NtrTier {
8:   const tiers = NPC_NTR.tiers;
9:   return live >= tiers.corrupted ? 'corrupted' : live >= tiers.willing ? 'willing' : live >= tiers.curious ? 'curious' : 'pure';
10: }
11: export function npcLevel(ntr: NpcNtr): { tier: NtrTier; laneId: LaneId } {
12:   let lead = ntr.lanes[0];
13:   for (const lane of ntr.lanes) if (lane.live > lead.live) lead = lane;
14:   return { tier: ntrTier(lead.live), laneId: lead.id };
15: }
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
38: }
39: function weighted<T>(rows: { value: T; weight: number }[], draw: number): T | undefined {
40:   const total = rows.reduce((sum, row) => sum + row.weight, 0);
41:   if (total <= 0) return undefined;
42:   let point = draw * total;
43:   for (const row of rows) { point -= row.weight; if (point < 0) return row.value; }
44:   return rows.at(-1)?.value;
45: }
46: export function planNtrEvent(session: CharacterLifeSessionState, npc: WorldNpc, week: number,
47:   draws: readonly [number, number, number, number, number]): NtrPlanned | null {
48:   if (draws[0] >= planChancePercent(session, npc) / 100) return null;
49:   const tier = npcLevel(npc.ntr).tier;
50:   const kind = draws[1] < NPC_NTR.plan.encounterPercent[tier] / 100 ? 'encounter' : 'harassment';
51:   const lane = weighted(npc.ntr.lanes.map(value => ({ value, weight: value.live + NPC_NTR.plan.laneWeightBonus })), draws[2])!;
52:   const venues = NPC_NTR.venues.filter(venue => venue === 'slum' || session.city.tiles.some(tile => tile.building?.typeId === venue));
53:   const venue = kind === 'harassment' ? 'post' : venues[Math.floor(draws[3] * venues.length)];
54:   const parts = Object.keys(kind === 'harassment' ? NPC_NTR.body.harassmentParts : NPC_NTR.body.intimacyAct) as SexPart[];
55:   return { week, kind, laneId: lane.id, venue, part: parts[Math.floor(draws[4] * parts.length)], absent: kind === 'encounter' };
56: }
57: export function chooseNtrRegular(session: CharacterLifeSessionState, npc: WorldNpc, venue: NtrVenue,
58:   classDraw: number, nameDraw: number): NtrRegular | undefined {
59:   const ids = ['r1', 'r2', 'r3'] as const, ntr = npc.ntr;
60:   const id = ids.find(key => !ntr.regulars.some(man => man.id === key));
61:   if (!id || ntr.regulars.length >= NPC_NTR.regulars.max) return undefined;
62:   const classes = session.city.society!.classes;
63:   const population = { free: classes.free, makers: classes.makers.common + classes.makers.elite,
64:     luminaries: classes.luminaries.common + classes.luminaries.elite, merchants: classes.merchants.common + classes.merchants.elite,
65:     bound: Object.values(classes.bound).reduce((sum, count) => sum + count, 0) };
66:   const post = venue === 'post' ? session.city.tiles.find(tile => tile.id === npc.postTileId)?.building?.typeId : undefined;
67:   const weights = post !== undefined && Object.hasOwn(NPC_NTR.regulars.postClassWeights, post)
68:     ? NPC_NTR.regulars.postClassWeights[post] : NPC_NTR.regulars.classWeights[venue === 'post' ? 'slum' : venue];
69:   const socialClass = weighted((Object.keys(weights) as NtrRegular['socialClass'][]).map(value => ({ value, weight: population[value] * weights[value] })), classDraw);
70:   const names = NPC_NTR.regulars.names.filter(name => !ntr.regulars.some(man => man.name === name));
71:   if (!socialClass || !names.length) return undefined;
72:   return { id, name: names[Math.floor(nameDraw * names.length)], socialClass };
73: }
74: 
~~~

### packages/core/src/ntr/catalog.ts

Git blob `311a656868d54080f1f81cf1eb5d6d81df07f608` (replaces `0763eb055af88e06153fae9ed2d2c548ccfeef31`).

~~~text
1: import json from '../data/npc-ntr.json' with { type: 'json' };
2: import { deepFreeze, validateNpcNtr } from '../data/validate.js';
3: 
4: export interface NpcNtrCatalog {
5:   marker: 'TRIAL'; gate: { bondMin: number };
6:   tiers: { curious: number; willing: number; corrupted: number };
7:   coreSharePercent: number; settlePerWeek: number;
8:   neglectThresholds: Record<'veryClose' | 'close' | 'warm', [number, number]>;
9:   plan: { tierPercent: Record<'pure' | 'curious' | 'willing' | 'corrupted', number>;
10:     perNeglectWeekPercent: number; corruptionDivisor: number; arousalDivisor: number; capPercent: number;
11:     encounterPercent: Record<'pure' | 'curious' | 'willing' | 'corrupted', number>; laneWeightBonus: number };
12:   regulars: { max: number; familiarFace: { basePercent: number; liveDivisor: number; postBonusPercent: number; capPercent: number };
13:     classWeights: Record<'tavern' | 'brothel' | 'slum', Record<'merchants' | 'luminaries' | 'free' | 'makers' | 'bound', number>>;
14:     postClassWeights: Record<string, Record<'merchants' | 'luminaries' | 'free' | 'makers' | 'bound', number>>;
15:     names: string[] };
16:   intervene: { basePercent: number; perTierPercent: number; trustDivisor: number; clamp: [number, number]; successLive: number };
17:   outcomes: { harassment: { live: number; neglectLive: number; pureStress: number; arousal: number };
18:     encounter: { live: number; sexExp: [number, number]; lightShame: number; darkCorruption: number; cityCorruptionCapPerWeek: number } };
19:   tierBehaviour: {
20:     curious: { consent: number; affectionPerWeek: number; respectPerWeek: number };
21:     willing: { consent: number; affectionPerWeek: number; respectPerWeek: number; jealousyPercent: number };
22:     corrupted: { consent: number; refusePercent: number; affectionPerWeek: number; respectPerWeek: number; skipPercent: number };
23:   };
24:   letGo: { skipPercent: number; distractedBonusPercent: number };
25:   style: { publicMin: number; preference: Record<'novelty' | 'roleplay' | 'privacy' | 'tenderness', number>;
26:     flaw: Record<'proud' | 'impatient' | 'greedy' | 'jealous' | 'lazy', number>;
27:     coverPercent: number; showOff: { joy: number; stress: number } };
28:   gossip: { closenessMin: number; percent: number }; pleas: number[]; confrontationsMax: number;
29:   venues: ('tavern' | 'brothel' | 'slum')[];
30:   body: { parts: Record<string, string[]>; intimacyAct: Record<string, string>; harassmentParts: Record<string, string>;
31:     extras: Record<string, [string, number]>; labels: Record<string, string> };
32:   text: { warning: Record<'harassment' | 'encounter', string>; excuse: string[];
33:     event: Record<'harassment' | 'encounter', string>; tierUp: Record<'curious' | 'willing' | 'corrupted', string>;
34:     stranger: string; letGo: string; peeked: string; caught: string; view: Record<string, string> };
35:   peek: { caughtPercent: number; caughtMax: number; coverPerCatchPercent: number; stylePerCatch: number;
36:     spots: Record<'post' | 'tavern' | 'brothel' | 'slum', string>; clearPercent: number;
37:     views: Record<string, { clear: boolean; identifies: boolean; playerArousal: number }>;
38:     spotCover: Record<'post' | 'tavern' | 'brothel' | 'slum', string> };
39: }
40: 
41: export const NPC_NTR = deepFreeze(validateNpcNtr(json));
42: 
~~~

### packages/core/src/data/npc-ntr.json

Git blob `7bfd2a5825d79150ef35f3df424f814663cce10e` (replaces `e834cc19eb6b0a5b78b95256b43297d74db28680`).

~~~text
1: {
2:   "marker": "TRIAL",
3:   "gate": {
4:     "bondMin": 40
5:   },
6:   "tiers": {
7:     "curious": 25,
8:     "willing": 50,
9:     "corrupted": 75
10:   },
11:   "coreSharePercent": 25,
12:   "settlePerWeek": 2,
13:   "neglectThresholds": {
14:     "veryClose": [
15:       80,
16:       4
17:     ],
18:     "close": [
19:       60,
20:       6
21:     ],
22:     "warm": [
23:       40,
24:       10
25:     ]
26:   },
27:   "plan": {
28:     "tierPercent": {
29:       "pure": 10,
30:       "curious": 20,
31:       "willing": 30,
32:       "corrupted": 45
33:     },
34:     "perNeglectWeekPercent": 3,
35:     "corruptionDivisor": 10,
36:     "arousalDivisor": 20,
37:     "capPercent": 70,
38:     "encounterPercent": {
39:       "pure": 0,
40:       "curious": 50,
41:       "willing": 70,
42:       "corrupted": 85
43:     },
44:     "laneWeightBonus": 10
45:   },
46:   "regulars": {
47:     "max": 3,
48:     "familiarFace": {
49:       "basePercent": 10,
50:       "liveDivisor": 4,
51:       "postBonusPercent": 15,
52:       "capPercent": 60
53:     },
54:     "classWeights": {
55:       "tavern": {
56:         "merchants": 3,
57:         "luminaries": 3,
58:         "free": 1,
59:         "makers": 1,
60:         "bound": 1
61:       },
62:       "brothel": {
63:         "makers": 3,
64:         "bound": 3,
65:         "free": 1,
66:         "merchants": 1,
67:         "luminaries": 1
68:       },
69:       "slum": {
70:         "makers": 3,
71:         "bound": 3,
72:         "free": 1,
73:         "merchants": 1,
74:         "luminaries": 1
75:       }
76:     },
77:     "postClassWeights": {
78:       "farm": {
79:         "merchants": 0,
80:         "luminaries": 0,
81:         "free": 1,
82:         "makers": 0,
83:         "bound": 1
84:       },
85:       "processor": {
86:         "merchants": 0,
87:         "luminaries": 0,
88:         "free": 0,
89:         "makers": 1,
90:         "bound": 0
91:       },
92:       "logging": {
93:         "merchants": 0,
94:         "luminaries": 0,
95:         "free": 1,
96:         "makers": 0,
97:         "bound": 1
98:       },
99:       "mine": {
100:         "merchants": 0,
101:         "luminaries": 0,
102:         "free": 1,
103:         "makers": 0,
104:         "bound": 1
105:       },
106:       "workshop": {
107:         "merchants": 0,
108:         "luminaries": 0,
109:         "free": 0,
110:         "makers": 1,
111:         "bound": 0
112:       },
113:       "town-hall": {
114:         "merchants": 1,
115:         "luminaries": 0,
116:         "free": 0,
117:         "makers": 0,
118:         "bound": 0
119:       },
120:       "town-market": {
121:         "merchants": 1,
122:         "luminaries": 0,
123:         "free": 0,
124:         "makers": 0,
125:         "bound": 0
126:       },
127:       "quarry": {
128:         "merchants": 0,
129:         "luminaries": 0,
130:         "free": 1,
131:         "makers": 0,
132:         "bound": 1
133:       },
134:       "sheep-pasture": {
135:         "merchants": 0,
136:         "luminaries": 0,
137:         "free": 1,
138:         "makers": 0,
139:         "bound": 1
140:       },
141:       "herb-garden": {
142:         "merchants": 0,
143:         "luminaries": 0,
144:         "free": 1,
145:         "makers": 0,
146:         "bound": 1
147:       },
148:       "weaver": {
149:         "merchants": 0,
150:         "luminaries": 0,
151:         "free": 0,
152:         "makers": 1,
153:         "bound": 0
154:       },
155:       "watch-house": {
156:         "merchants": 0,
157:         "luminaries": 0,
158:         "free": 1,
159:         "makers": 0,
160:         "bound": 1
161:       },
162:       "military-barracks": {
163:         "merchants": 0,
164:         "luminaries": 0,
165:         "free": 1,
166:         "makers": 0,
167:         "bound": 1
168:       },
169:       "smithy": {
170:         "merchants": 0,
171:         "luminaries": 0,
172:         "free": 0,
173:         "makers": 1,
174:         "bound": 0
175:       },
176:       "hospital": {
177:         "merchants": 0,
178:         "luminaries": 1,
179:         "free": 0,
180:         "makers": 0,
181:         "bound": 0
182:       },
183:       "drug-store": {
184:         "merchants": 1,
185:         "luminaries": 1,
186:         "free": 1,
187:         "makers": 3,
188:         "bound": 3
189:       }
190:     },
191:     "names": [
192:       "Aldric",
193:       "Bram",
194:       "Corwin",
195:       "Dagny",
196:       "Edric",
197:       "Fenn",
198:       "Garrett",
199:       "Halvard",
200:       "Ivo",
201:       "Jory",
202:       "Kester",
203:       "Lorne",
204:       "Merrick",
205:       "Niall",
206:       "Osric",
207:       "Pell",
208:       "Quill",
209:       "Roald",
210:       "Sten",
211:       "Tobin"
212:     ]
213:   },
214:   "intervene": {
215:     "basePercent": 70,
216:     "perTierPercent": 15,
217:     "trustDivisor": 5,
218:     "clamp": [
219:       10,
220:       90
221:     ],
222:     "successLive": -5
223:   },
224:   "outcomes": {
225:     "harassment": {
226:       "live": 4,
227:       "neglectLive": 2,
228:       "pureStress": 3,
229:       "arousal": 10
230:     },
231:     "encounter": {
232:       "live": 6,
233:       "sexExp": [
234:         5,
235:         10
236:       ],
237:       "lightShame": 5,
238:       "darkCorruption": 1,
239:       "cityCorruptionCapPerWeek": 3
240:     }
241:   },
242:   "tierBehaviour": {
243:     "curious": {
244:       "consent": -5,
245:       "affectionPerWeek": -1,
246:       "respectPerWeek": 0
247:     },
248:     "willing": {
249:       "consent": -10,
250:       "affectionPerWeek": -1,
251:       "respectPerWeek": 0,
252:       "jealousyPercent": 50
253:     },
254:     "corrupted": {
255:       "consent": -20,
256:       "refusePercent": 25,
257:       "affectionPerWeek": -2,
258:       "respectPerWeek": -1,
259:       "skipPercent": 25
260:     }
261:   },
262:   "letGo": {
263:     "skipPercent": 35,
264:     "distractedBonusPercent": 70
265:   },
266:   "style": {
267:     "publicMin": 50,
268:     "preference": {
269:       "novelty": 15,
270:       "roleplay": 10,
271:       "privacy": -20,
272:       "tenderness": -10
273:     },
274:     "flaw": {
275:       "proud": -10,
276:       "impatient": 5,
277:       "greedy": 5,
278:       "jealous": 0,
279:       "lazy": 0
280:     },
281:     "coverPercent": 20,
282:     "showOff": {
283:       "joy": 10,
284:       "stress": -10
285:     }
286:   },
287:   "gossip": {
288:     "closenessMin": 60,
289:     "percent": 25
290:   },
291:   "pleas": [
292:     10,
293:     7,
294:     5,
295:     3
296:   ],
297:   "confrontationsMax": 5,
298:   "venues": [
299:     "tavern",
300:     "brothel",
301:     "slum"
302:   ],
303:   "body": {
304:     "parts": {
305:       "hand": [
306:         "handjob"
307:       ],
308:       "mouth": [
309:         "kissing",
310:         "oral",
311:         "swallow"
312:       ],
313:       "breast": [
314:         "groped",
315:         "breastPlay"
316:       ],
317:       "vagina": [
318:         "groped",
319:         "fingering",
320:         "sex",
321:         "creampie"
322:       ],
323:       "ass": [
324:         "groped",
325:         "anal"
326:       ]
327:     },
328:     "intimacyAct": {
329:       "hand": "handjob",
330:       "mouth": "oral",
331:       "breast": "breastPlay",
332:       "vagina": "sex",
333:       "ass": "anal"
334:     },
335:     "harassmentParts": {
336:       "mouth": "kissing",
337:       "breast": "groped",
338:       "vagina": "groped",
339:       "ass": "groped"
340:     },
341:     "extras": {
342:       "mouth": [
343:         "swallow",
344:         30
345:       ],
346:       "vagina": [
347:         "creampie",
348:         30
349:       ]
350:     },
351:     "labels": {
352:       "handjob": "Handjob",
353:       "kissing": "Kissing",
354:       "oral": "Oral",
355:       "swallow": "Swallow",
356:       "groped": "Groped",
357:       "breastPlay": "Breast play",
358:       "fingering": "Fingering",
359:       "sex": "Sex",
360:       "creampie": "Creampie",
361:       "anal": "Anal",
362:       "earlier": "Earlier"
363:     }
364:   },
365:   "text": {
366:     "warning": {
367:       "harassment": "Someone keeps lingering near {name} at the {venue}.",
368:       "encounter": "{name} seems restless about the {venue}."
369:     },
370:     "excuse": [
371:       "{name} said she was helping at the {venue} late.",
372:       "{name} said she lost track of time.",
373:       "{name} said a friend needed her."
374:     ],
375:     "event": {
376:       "harassment": "A man bothered {name} at the {venue}.",
377:       "encounter": "{name} spent the night with {man} at the {venue}."
378:     },
379:     "tierUp": {
380:       "curious": "{name}: \"Some of the men here look at me differently now.\"",
381:       "willing": "{name}: \"I don't need you to wait up for me.\"",
382:       "corrupted": "{name}: \"You were never there. They were.\""
383:     },
384:     "stranger": "a stranger",
385:     "letGo": "{name} is no longer yours to keep. She goes where she likes.",
386:     "peeked": "You watched through {spot}.",
387:     "caught": "{name} saw you watching.",
388:     "view": {
389:       "shadow": "Only shadows moved behind {spot}.",
390:       "blur": "Two shapes, blurred through {spot}.",
391:       "both": "You saw {name} and {man} clearly.",
392:       "him": "You saw {man} clearly, and part of {name}.",
393:       "her": "You saw {name} clearly; the man stayed half hidden."
394:     }
395:   },
396:   "peek": {
397:     "caughtPercent": 15,
398:     "caughtMax": 3,
399:     "coverPerCatchPercent": 10,
400:     "stylePerCatch": 10,
401:     "spots": {
402:       "post": "a gap in the storeroom door",
403:       "tavern": "the back room",
404:       "brothel": "the wagon behind the Brothel",
405:       "slum": "a boarded window in the alley"
406:     },
407:     "clearPercent": 50,
408:     "views": {
409:       "shadow": {
410:         "clear": false,
411:         "identifies": false,
412:         "playerArousal": 5
413:       },
414:       "blur": {
415:         "clear": false,
416:         "identifies": false,
417:         "playerArousal": 10
418:       },
419:       "both": {
420:         "clear": true,
421:         "identifies": true,
422:         "playerArousal": 15
423:       },
424:       "him": {
425:         "clear": true,
426:         "identifies": true,
427:         "playerArousal": 10
428:       },
429:       "her": {
430:         "clear": true,
431:         "identifies": false,
432:         "playerArousal": 15
433:       }
434:     },
435:     "spotCover": {
436:       "post": "shadow",
437:       "tavern": "blur",
438:       "brothel": "blur",
439:       "slum": "shadow"
440:     }
441:   }
442: }
443: 
~~~

### packages/core/src/data/validate.ts

Git blob `227b98d58fb4a10aa42d1e7c0a1ba5968f3cd9a6` (replaces `ffce973116d89917f61332efa7ca7ff8817b981e`).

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
1500:     const postClassWeights: Rule = (raw, file, field) => {
1501:         fields(['merchants', 'luminaries', 'free', 'makers', 'bound'], nonnegative)(raw, file, field);
1502:         if (Object.values(raw as Record<string, number>).reduce((sum, weight) => sum + weight, 0) <= 0)
1503:             fail(file, field, 'expected positive row sum');
1504:     };
1505:     const views: Rule = (raw, file, field) => {
1506:         ntrMap(ntrObject({ clear: boolean, identifies: boolean, playerArousal: stat }))(raw, file, field);
1507:         if (!Object.values(raw as NpcNtrCatalog['peek']['views']).some(view => view.clear))
1508:             fail(file, field, 'expected at least one clear view');
1509:     };
1510:     try {
1511:         ntrObject({
1512:             marker: literal('TRIAL'), gate: ntrObject({ bondMin: stat }),
1513:             tiers: fields(['curious', 'willing', 'corrupted'], stat), coreSharePercent: stat, settlePerWeek: nonnegative,
1514:             neglectThresholds: fields(['veryClose', 'close', 'warm'], tuple([stat, positive])),
1515:             plan: ntrObject({ tierPercent: fields(tiers, stat), perNeglectWeekPercent: stat, corruptionDivisor: positive,
1516:                 arousalDivisor: positive, capPercent: stat, encounterPercent: fields(tiers, stat), laneWeightBonus: nonnegative }),
1517:             regulars: ntrObject({ max: integerInRange(1, 3),
1518:                 familiarFace: ntrObject({ basePercent: stat, liveDivisor: integerInRange(1, 100), postBonusPercent: stat, capPercent: stat }),
1519:                 classWeights: fields(venues, fields(['merchants', 'luminaries', 'free', 'makers', 'bound'], positive)),
1520:                 postClassWeights: fields([...NPC_MANAGER_BUILDING_TYPES], postClassWeights), names: ntrNames }),
1521:             intervene: ntrObject({ basePercent: stat, perTierPercent: stat, trustDivisor: positive,
1522:                 clamp: tuple([stat, stat]), successLive: loss }),
1523:             outcomes: ntrObject({ harassment: ntrObject({ live: stat, neglectLive: stat, pureStress: stat, arousal: stat }),
1524:                 encounter: ntrObject({ live: stat, sexExp: tuple([stat, stat]), lightShame: stat, darkCorruption: stat,
1525:                     cityCorruptionCapPerWeek: stat }) }),
1526:             tierBehaviour: ntrObject({ curious: ntrObject({ consent: loss, affectionPerWeek: loss, respectPerWeek: loss }),
1527:                 willing: ntrObject({ consent: loss, affectionPerWeek: loss, respectPerWeek: loss, jealousyPercent: stat }),
1528:                 corrupted: ntrObject({ consent: loss, refusePercent: stat, affectionPerWeek: loss, respectPerWeek: loss, skipPercent: stat }) }),
1529:             letGo: ntrObject({ skipPercent: stat, distractedBonusPercent: stat }),
1530:             style: ntrObject({ publicMin: stat, preference: fields(['novelty', 'roleplay', 'privacy', 'tenderness'], integer),
1531:                 flaw: fields(['proud', 'impatient', 'greedy', 'jealous', 'lazy'], integer), coverPercent: stat,
1532:                 showOff: ntrObject({ joy: stat, stress: loss }) }),
1533:             gossip: ntrObject({ closenessMin: stat, percent: stat }), pleas: ntrPleas, confrontationsMax: positive,
1534:             venues: list(oneOf(...venues)),
1535:             body: ntrObject({ parts: bodyParts, intimacyAct: fields(parts, text),
1536:                 harassmentParts: fields(['mouth', 'breast', 'vagina', 'ass'], text),
1537:                 extras: fields(['mouth', 'vagina'], tuple([text, stat])), labels: ntrMap(text) }),
1538:             text: ntrObject({ warning: fields(['harassment', 'encounter'], template('{name}')), excuse: list(template('{name}')),
1539:                 event: fields(['harassment', 'encounter'], template('{name}')), tierUp: fields(['curious', 'willing', 'corrupted'], template('{name}')),
1540:                 stranger: text, letGo: template('{name}'), peeked: template('{spot}'), caught: template('{name}'), view: ntrMap(text) }),
1541:             peek: ntrObject({ caughtPercent: stat, caughtMax: nonnegative, coverPerCatchPercent: stat, stylePerCatch: stat,
1542:                 spots: fields(spots, text), clearPercent: stat, views, spotCover: fields(spots, text) }),
1543:         })(value, ref, '');
1544:         const data = value as NpcNtrCatalog;
1545:         if (!(data.tiers.curious < data.tiers.willing && data.tiers.willing < data.tiers.corrupted))
1546:             fail(ref, 'tiers', 'expected ascending thresholds');
1547:         if (data.intervene.clamp[0] > data.intervene.clamp[1]) fail(ref, 'intervene.clamp', 'expected ascending bounds');
1548:         for (const [part, acts] of Object.entries(data.body.parts)) {
1549:             for (const act of [...acts, 'earlier']) text(data.body.labels[act], ref, 'body.labels.' + act);
1550:             if (!acts.includes(data.body.intimacyAct[part])) fail(ref, 'body.intimacyAct.' + part, 'expected an act of ' + part);
1551:         }
1552:         for (const [part, act] of Object.entries(data.body.harassmentParts))
1553:             if (!data.body.parts[part].includes(act)) fail(ref, 'body.harassmentParts.' + part, 'expected an act of ' + part);
1554:         for (const [part, [act]] of Object.entries(data.body.extras))
1555:             if (!data.body.parts[part].includes(act)) fail(ref, 'body.extras.' + part, 'expected an act of ' + part);
1556:         for (const spot of spots) {
1557:             const viewId = data.peek.spotCover[spot as keyof typeof data.peek.spotCover];
1558:             if (!Object.hasOwn(data.peek.views, viewId) || data.peek.views[viewId].clear !== false)
1559:                 fail(ref, 'peek.spotCover.' + spot, 'expected an obscured view');
1560:         }
1561:         for (const [id, view] of Object.entries(data.peek.views))
1562:             template(...(view.clear ? view.identifies ? ['{name}', '{man}'] : ['{name}'] : ['{spot}']))(data.text.view[id], ref, 'text.view.' + id);
1563:         return data;
1564:     } catch (error) {
1565:         if (error instanceof CatalogError && error.ref === ref) error.message = error.message.replace(ref + '.', ref);
1566:         throw error;
1567:     }
1568: }
~~~

### packages/core/src/ntr/__tests__/npc-ntr-data.test.ts

Git blob `b9b0238401fd31c5faabe0fd78061bcf37ce097a` (replaces `383bee398d1a6c3e5c7849929f9ddd620c50582b`).

~~~text
1: import { readFileSync } from 'node:fs';
2: import { expect, it } from 'vitest';
3: import * as core from '../../index.js';
4: 
5: // Missing data, a wrong tuning value, or an accepted malformed catalog breaks these tests.
6: const EXPECTED = {
7:   "marker": "TRIAL",
8:   "gate": {
9:     "bondMin": 40
10:   },
11:   "tiers": {
12:     "curious": 25,
13:     "willing": 50,
14:     "corrupted": 75
15:   },
16:   "coreSharePercent": 25,
17:   "settlePerWeek": 2,
18:   "neglectThresholds": {
19:     "veryClose": [
20:       80,
21:       4
22:     ],
23:     "close": [
24:       60,
25:       6
26:     ],
27:     "warm": [
28:       40,
29:       10
30:     ]
31:   },
32:   "plan": {
33:     "tierPercent": {
34:       "pure": 10,
35:       "curious": 20,
36:       "willing": 30,
37:       "corrupted": 45
38:     },
39:     "perNeglectWeekPercent": 3,
40:     "corruptionDivisor": 10,
41:     "arousalDivisor": 20,
42:     "capPercent": 70,
43:     "encounterPercent": {
44:       "pure": 0,
45:       "curious": 50,
46:       "willing": 70,
47:       "corrupted": 85
48:     },
49:     "laneWeightBonus": 10
50:   },
51:   "regulars": {
52:     "max": 3,
53:     "familiarFace": {
54:       "basePercent": 10,
55:       "liveDivisor": 4,
56:       "postBonusPercent": 15,
57:       "capPercent": 60
58:     },
59:     "classWeights": {
60:       "tavern": {
61:         "merchants": 3,
62:         "luminaries": 3,
63:         "free": 1,
64:         "makers": 1,
65:         "bound": 1
66:       },
67:       "brothel": {
68:         "makers": 3,
69:         "bound": 3,
70:         "free": 1,
71:         "merchants": 1,
72:         "luminaries": 1
73:       },
74:       "slum": {
75:         "makers": 3,
76:         "bound": 3,
77:         "free": 1,
78:         "merchants": 1,
79:         "luminaries": 1
80:       }
81:     },
82:     "postClassWeights": {
83:       "farm": {
84:         "merchants": 0,
85:         "luminaries": 0,
86:         "free": 1,
87:         "makers": 0,
88:         "bound": 1
89:       },
90:       "processor": {
91:         "merchants": 0,
92:         "luminaries": 0,
93:         "free": 0,
94:         "makers": 1,
95:         "bound": 0
96:       },
97:       "logging": {
98:         "merchants": 0,
99:         "luminaries": 0,
100:         "free": 1,
101:         "makers": 0,
102:         "bound": 1
103:       },
104:       "mine": {
105:         "merchants": 0,
106:         "luminaries": 0,
107:         "free": 1,
108:         "makers": 0,
109:         "bound": 1
110:       },
111:       "workshop": {
112:         "merchants": 0,
113:         "luminaries": 0,
114:         "free": 0,
115:         "makers": 1,
116:         "bound": 0
117:       },
118:       "town-hall": {
119:         "merchants": 1,
120:         "luminaries": 0,
121:         "free": 0,
122:         "makers": 0,
123:         "bound": 0
124:       },
125:       "town-market": {
126:         "merchants": 1,
127:         "luminaries": 0,
128:         "free": 0,
129:         "makers": 0,
130:         "bound": 0
131:       },
132:       "quarry": {
133:         "merchants": 0,
134:         "luminaries": 0,
135:         "free": 1,
136:         "makers": 0,
137:         "bound": 1
138:       },
139:       "sheep-pasture": {
140:         "merchants": 0,
141:         "luminaries": 0,
142:         "free": 1,
143:         "makers": 0,
144:         "bound": 1
145:       },
146:       "herb-garden": {
147:         "merchants": 0,
148:         "luminaries": 0,
149:         "free": 1,
150:         "makers": 0,
151:         "bound": 1
152:       },
153:       "weaver": {
154:         "merchants": 0,
155:         "luminaries": 0,
156:         "free": 0,
157:         "makers": 1,
158:         "bound": 0
159:       },
160:       "watch-house": {
161:         "merchants": 0,
162:         "luminaries": 0,
163:         "free": 1,
164:         "makers": 0,
165:         "bound": 1
166:       },
167:       "military-barracks": {
168:         "merchants": 0,
169:         "luminaries": 0,
170:         "free": 1,
171:         "makers": 0,
172:         "bound": 1
173:       },
174:       "smithy": {
175:         "merchants": 0,
176:         "luminaries": 0,
177:         "free": 0,
178:         "makers": 1,
179:         "bound": 0
180:       },
181:       "hospital": {
182:         "merchants": 0,
183:         "luminaries": 1,
184:         "free": 0,
185:         "makers": 0,
186:         "bound": 0
187:       },
188:       "drug-store": {
189:         "merchants": 1,
190:         "luminaries": 1,
191:         "free": 1,
192:         "makers": 3,
193:         "bound": 3
194:       }
195:     },
196:     "names": [
197:       "Aldric",
198:       "Bram",
199:       "Corwin",
200:       "Dagny",
201:       "Edric",
202:       "Fenn",
203:       "Garrett",
204:       "Halvard",
205:       "Ivo",
206:       "Jory",
207:       "Kester",
208:       "Lorne",
209:       "Merrick",
210:       "Niall",
211:       "Osric",
212:       "Pell",
213:       "Quill",
214:       "Roald",
215:       "Sten",
216:       "Tobin"
217:     ]
218:   },
219:   "intervene": {
220:     "basePercent": 70,
221:     "perTierPercent": 15,
222:     "trustDivisor": 5,
223:     "clamp": [
224:       10,
225:       90
226:     ],
227:     "successLive": -5
228:   },
229:   "outcomes": {
230:     "harassment": {
231:       "live": 4,
232:       "neglectLive": 2,
233:       "pureStress": 3,
234:       "arousal": 10
235:     },
236:     "encounter": {
237:       "live": 6,
238:       "sexExp": [
239:         5,
240:         10
241:       ],
242:       "lightShame": 5,
243:       "darkCorruption": 1,
244:       "cityCorruptionCapPerWeek": 3
245:     }
246:   },
247:   "tierBehaviour": {
248:     "curious": {
249:       "consent": -5,
250:       "affectionPerWeek": -1,
251:       "respectPerWeek": 0
252:     },
253:     "willing": {
254:       "consent": -10,
255:       "affectionPerWeek": -1,
256:       "respectPerWeek": 0,
257:       "jealousyPercent": 50
258:     },
259:     "corrupted": {
260:       "consent": -20,
261:       "refusePercent": 25,
262:       "affectionPerWeek": -2,
263:       "respectPerWeek": -1,
264:       "skipPercent": 25
265:     }
266:   },
267:   "letGo": {
268:     "skipPercent": 35,
269:     "distractedBonusPercent": 70
270:   },
271:   "style": {
272:     "publicMin": 50,
273:     "preference": {
274:       "novelty": 15,
275:       "roleplay": 10,
276:       "privacy": -20,
277:       "tenderness": -10
278:     },
279:     "flaw": {
280:       "proud": -10,
281:       "impatient": 5,
282:       "greedy": 5,
283:       "jealous": 0,
284:       "lazy": 0
285:     },
286:     "coverPercent": 20,
287:     "showOff": {
288:       "joy": 10,
289:       "stress": -10
290:     }
291:   },
292:   "gossip": {
293:     "closenessMin": 60,
294:     "percent": 25
295:   },
296:   "pleas": [
297:     10,
298:     7,
299:     5,
300:     3
301:   ],
302:   "confrontationsMax": 5,
303:   "venues": [
304:     "tavern",
305:     "brothel",
306:     "slum"
307:   ],
308:   "body": {
309:     "parts": {
310:       "hand": [
311:         "handjob"
312:       ],
313:       "mouth": [
314:         "kissing",
315:         "oral",
316:         "swallow"
317:       ],
318:       "breast": [
319:         "groped",
320:         "breastPlay"
321:       ],
322:       "vagina": [
323:         "groped",
324:         "fingering",
325:         "sex",
326:         "creampie"
327:       ],
328:       "ass": [
329:         "groped",
330:         "anal"
331:       ]
332:     },
333:     "intimacyAct": {
334:       "hand": "handjob",
335:       "mouth": "oral",
336:       "breast": "breastPlay",
337:       "vagina": "sex",
338:       "ass": "anal"
339:     },
340:     "harassmentParts": {
341:       "mouth": "kissing",
342:       "breast": "groped",
343:       "vagina": "groped",
344:       "ass": "groped"
345:     },
346:     "extras": {
347:       "mouth": [
348:         "swallow",
349:         30
350:       ],
351:       "vagina": [
352:         "creampie",
353:         30
354:       ]
355:     },
356:     "labels": {
357:       "handjob": "Handjob",
358:       "kissing": "Kissing",
359:       "oral": "Oral",
360:       "swallow": "Swallow",
361:       "groped": "Groped",
362:       "breastPlay": "Breast play",
363:       "fingering": "Fingering",
364:       "sex": "Sex",
365:       "creampie": "Creampie",
366:       "anal": "Anal",
367:       "earlier": "Earlier"
368:     }
369:   },
370:   "text": {
371:     "warning": {
372:       "harassment": "Someone keeps lingering near {name} at the {venue}.",
373:       "encounter": "{name} seems restless about the {venue}."
374:     },
375:     "excuse": [
376:       "{name} said she was helping at the {venue} late.",
377:       "{name} said she lost track of time.",
378:       "{name} said a friend needed her."
379:     ],
380:     "event": {
381:       "harassment": "A man bothered {name} at the {venue}.",
382:       "encounter": "{name} spent the night with {man} at the {venue}."
383:     },
384:     "tierUp": {
385:       "curious": "{name}: \"Some of the men here look at me differently now.\"",
386:       "willing": "{name}: \"I don't need you to wait up for me.\"",
387:       "corrupted": "{name}: \"You were never there. They were.\""
388:     },
389:     "stranger": "a stranger",
390:     "letGo": "{name} is no longer yours to keep. She goes where she likes.",
391:     "peeked": "You watched through {spot}.",
392:     "caught": "{name} saw you watching.",
393:     "view": {
394:       "shadow": "Only shadows moved behind {spot}.",
395:       "blur": "Two shapes, blurred through {spot}.",
396:       "both": "You saw {name} and {man} clearly.",
397:       "him": "You saw {man} clearly, and part of {name}.",
398:       "her": "You saw {name} clearly; the man stayed half hidden."
399:     }
400:   },
401:   "peek": {
402:     "caughtPercent": 15,
403:     "caughtMax": 3,
404:     "coverPerCatchPercent": 10,
405:     "stylePerCatch": 10,
406:     "spots": {
407:       "post": "a gap in the storeroom door",
408:       "tavern": "the back room",
409:       "brothel": "the wagon behind the Brothel",
410:       "slum": "a boarded window in the alley"
411:     },
412:     "clearPercent": 50,
413:     "views": {
414:       "shadow": {
415:         "clear": false,
416:         "identifies": false,
417:         "playerArousal": 5
418:       },
419:       "blur": {
420:         "clear": false,
421:         "identifies": false,
422:         "playerArousal": 10
423:       },
424:       "both": {
425:         "clear": true,
426:         "identifies": true,
427:         "playerArousal": 15
428:       },
429:       "him": {
430:         "clear": true,
431:         "identifies": true,
432:         "playerArousal": 10
433:       },
434:       "her": {
435:         "clear": true,
436:         "identifies": false,
437:         "playerArousal": 15
438:       }
439:     },
440:     "spotCover": {
441:       "post": "shadow",
442:       "tavern": "blur",
443:       "brothel": "blur",
444:       "slum": "shadow"
445:     }
446:   }
447: };
448: 
449: function currentData(): typeof EXPECTED {
450:   return JSON.parse(readFileSync(new URL('../../data/npc-ntr.json', import.meta.url), 'utf8')) as typeof EXPECTED;
451: }
452: type Data = Record<string, unknown>;
453: type Validator = (raw: unknown) => unknown;
454: function validator(): Validator {
455:   const value: unknown = Reflect.get(core, 'validateNpcNtr');
456:   expect(typeof value, 'Missing core export validateNpcNtr').toBe('function');
457:   return value as Validator;
458: }
459: function put(raw: unknown, path: string, value: unknown, remove = false): void {
460:   const keys = path.split('.'); let parent = raw as Data;
461:   for (const key of keys.slice(0, -1)) parent = parent[key] as Data;
462:   if (remove) delete parent[keys.at(-1)!]; else parent[keys.at(-1)!] = value;
463: }
464: function exactError(run: () => unknown, message: string): void {
465:   let error: unknown;
466:   try { run(); } catch (caught) { error = caught; }
467:   expect(error).toBeInstanceOf(core.CatalogError);
468:   expect((error as Error).message).toBe(message);
469: }
470: it('D001 exports the complete approved catalog including all five Peek views', () => {
471:   expect(Reflect.get(core, 'NPC_NTR')).toStrictEqual(EXPECTED);
472:   const value: unknown = Reflect.get(core, 'NPC_NTR');
473:   const catalog = value as typeof EXPECTED;
474:   for (const weights of Object.values(catalog.regulars.postClassWeights))
475:     expect(Object.keys(weights)).toStrictEqual(['merchants', 'luminaries', 'free', 'makers', 'bound']);
476: });
477: it('D002 validates the real JSON data to the complete approved value', () => {
478:   const validate = validator();
479:   const raw: unknown = JSON.parse(readFileSync(new URL('../../data/npc-ntr.json', import.meta.url), 'utf8'));
480:   expect(validate(raw)).toStrictEqual(EXPECTED);
481: });
482: it('D003 freezes the exported catalog and nested Peek data', () => {
483:   const value: unknown = Reflect.get(core, 'NPC_NTR');
484:   expect(value).toStrictEqual(EXPECTED);
485:   const catalog = value as typeof EXPECTED;
486:   expect([Object.isFrozen(catalog), Object.isFrozen(catalog.peek), Object.isFrozen(catalog.peek.views),
487:     Object.isFrozen(catalog.peek.views.both), Object.isFrozen(catalog.body.parts)]).toStrictEqual([true, true, true, true, true]);
488: });
489: 
490: const malformed: [string, string, unknown, string, boolean?][] = [
491:   ['tiers not ascending', 'tiers.willing', 25, 'npc-ntr.json#tiers: expected ascending thresholds'],
492:   ['reversed clamp', 'intervene.clamp', [90, 10], 'npc-ntr.json#intervene.clamp: expected ascending bounds'],
493:   ['unknown venue', 'venues.0', 'unknown', 'npc-ntr.json#venues.0: expected tavern | brothel | slum'],
494:   ['unknown class', 'regulars.classWeights.tavern.unknown', 1, 'npc-ntr.json#regulars.classWeights.tavern.unknown: unexpected field'],
495:   ['too few names', 'regulars.names', ['Aldric', 'Bram'], 'npc-ntr.json#regulars.names: expected at least 3 names'],
496:   ['duplicate name', 'regulars.names', ['Aldric', 'Bram', 'Aldric'], 'npc-ntr.json#regulars.names: expected unique names'],
497:   ['unknown body part', 'body.parts.foot', ['step'], 'npc-ntr.json#body.parts.foot: unknown part'],
498:   ['missing act label', 'body.labels.handjob', null, 'npc-ntr.json#body.labels.handjob: expected nonempty string', true],
499:   ['wrong intimacy act', 'body.intimacyAct.hand', 'oral', 'npc-ntr.json#body.intimacyAct.hand: expected an act of hand'],
500:   ['empty pleas', 'pleas', [], 'npc-ntr.json#pleas: expected nonempty array'],
501:   ['pleas not descending', 'pleas', [10, 7, 7, 3], 'npc-ntr.json#pleas: expected descending positive integers'],
502:   ['warning without name', 'text.warning.harassment', 'Someone waits.', 'npc-ntr.json#text.warning.harassment: expected {name}'],
503:   ['peeked without spot', 'text.peeked', 'You watched.', 'npc-ntr.json#text.peeked: expected {spot}'],
504:   ['caught without name', 'text.caught', 'She saw you.', 'npc-ntr.json#text.caught: expected {name}'],
505:   ['legacy root arousal', 'peek.playerArousal', 15, 'npc-ntr.json#peek.playerArousal: unexpected field'],
506:   ['unknown spot cover', 'peek.spotCover.post', 'missing', 'npc-ntr.json#peek.spotCover.post: expected an obscured view'],
507:   ['view label missing', 'text.view.shadow', null, 'npc-ntr.json#text.view.shadow: expected nonempty string', true],
508:   ['view shadow without spot', 'text.view.shadow', 'Only shadows.', 'npc-ntr.json#text.view.shadow: expected {spot}'],
509:   ['view both without name', 'text.view.both', 'You saw {man}.', 'npc-ntr.json#text.view.both: expected {name}'],
510:   ['view both without man', 'text.view.both', 'You saw {name}.', 'npc-ntr.json#text.view.both: expected {man}'],
511: ];
512: it.each(malformed)('D004 rejects %s with the exact CatalogError', (_name, path, value, message, remove) => {
513:   const validate = validator(), raw = structuredClone(currentData()), before = JSON.stringify(EXPECTED);
514:   put(raw, path, value, remove);
515:   exactError(() => validate(raw), message);
516:   expect(JSON.stringify(EXPECTED)).toBe(before);
517: });
518: const percentages = ['coreSharePercent', 'plan.tierPercent.pure', 'plan.capPercent', 'plan.encounterPercent.corrupted',
519:   'intervene.basePercent', 'tierBehaviour.corrupted.refusePercent',
520:   'tierBehaviour.corrupted.skipPercent', 'letGo.skipPercent', 'letGo.distractedBonusPercent',
521:   'style.coverPercent', 'gossip.percent', 'peek.caughtPercent', 'peek.clearPercent', 'peek.coverPerCatchPercent'];
522: it.each(percentages.flatMap(path => [-1, 101, 0.5].map(value => [path, value] as const)))(
523:   'D005 rejects percent %s = %s', (path, value) => {
524:     const validate = validator(), raw = structuredClone(currentData());
525:     put(raw, path, value);
526:     exactError(() => validate(raw), 'npc-ntr.json#' + path + ': expected integer in [0, 100]');
527:   },
528: );
529: it.each(['post', 'tavern', 'brothel', 'slum'])('D006 requires the %s Peek spot', venue => {
530:   const validate = validator(), raw = structuredClone(currentData());
531:   put(raw, 'peek.spots.' + venue, undefined, true);
532:   exactError(() => validate(raw), 'npc-ntr.json#peek.spots.' + venue + ': expected nonempty string');
533: });
534: it.each(['post', 'tavern', 'brothel', 'slum'])('D007 rejects a clear spotCover at %s', venue => {
535:   const validate = validator(), raw = structuredClone(currentData());
536:   put(raw, 'peek.spotCover.' + venue, 'both');
537:   exactError(() => validate(raw), 'npc-ntr.json#peek.spotCover.' + venue + ': expected an obscured view');
538: });
539: it('D008 requires at least one clear view', () => {
540:   const validate = validator(), raw = structuredClone(currentData());
541:   for (const view of Object.values(raw.peek.views)) view.clear = false;
542:   exactError(() => validate(raw), 'npc-ntr.json#peek.views: expected at least one clear view');
543: });
544: it.each(['shadow', 'blur', 'both', 'him', 'her'])('D009 validates the complete %s view fields', view => {
545:   const validate = validator(), raw = structuredClone(currentData());
546:   put(raw, 'peek.views.' + view + '.playerArousal', -1);
547:   exactError(() => validate(raw), 'npc-ntr.json#peek.views.' + view + '.playerArousal: expected integer in [0, 100]');
548: });
549: 
550: it.each(['post', 'tavern', 'brothel', 'slum'])('C9F4 rejects inherited toString as the %s Peek cover with the exact error', spot => {
551:   const validate = validator(), raw = structuredClone(currentData());
552:   put(raw, 'peek.spotCover.' + spot, 'toString');
553:   exactError(() => validate(raw), 'npc-ntr.json#peek.spotCover.' + spot + ': expected an obscured view');
554: });
555: 
556: it.each(['basePercent', 'postBonusPercent', 'capPercent'].flatMap(key => [-1, 101, 0.5].map(value => [key, value] as const)))(
557:   'C16_DATA_PERCENT rejects familiarFace.%s = %s at its exact path', (key, value) => {
558:     const raw = structuredClone(EXPECTED), path = 'regulars.familiarFace.' + key;
559:     put(raw, path, value);
560:     exactError(() => validator()(raw), 'npc-ntr.json#' + path + ': expected integer in [0, 100]');
561:   },
562: );
563: it.each([0, -1, 101, 0.5])('C16_DATA_DIVISOR rejects %s with the exact 1-100 rule', value => {
564:   const raw = structuredClone(EXPECTED);
565:   put(raw, 'regulars.familiarFace.liveDivisor', value);
566:   exactError(() => validator()(raw), 'npc-ntr.json#regulars.familiarFace.liveDivisor: expected integer in [1, 100]');
567: });
568: it.each([1, 100])('C16_DATA_DIVISOR accepts the valid boundary %s', value => {
569:   const raw = structuredClone(EXPECTED);
570:   put(raw, 'regulars.familiarFace.liveDivisor', value);
571:   let actual: unknown, error: unknown;
572:   try { actual = validator()(raw); } catch (caught) { error = caught; }
573:   expect({ actual, error }).toStrictEqual({ actual: raw, error: undefined });
574: });
575: const contactMalformed: [string, string, unknown, string, boolean?][] = [
576:   ['missing post', 'regulars.postClassWeights.farm', null, 'npc-ntr.json#regulars.postClassWeights.farm: expected object', true],
577:   ['extra post', 'regulars.postClassWeights.unknown', { merchants: 0, luminaries: 0, free: 1, makers: 0, bound: 1 }, 'npc-ntr.json#regulars.postClassWeights.unknown: unexpected field'],
578:   ['unknown class', 'regulars.postClassWeights.farm.unknown', 1, 'npc-ntr.json#regulars.postClassWeights.farm.unknown: unexpected field'],
579:   ['negative weight', 'regulars.postClassWeights.farm.free', -1, 'npc-ntr.json#regulars.postClassWeights.farm.free: expected integer >= 0'],
580:   ['fractional weight', 'regulars.postClassWeights.farm.free', 0.5, 'npc-ntr.json#regulars.postClassWeights.farm.free: expected integer >= 0'],
581:   ['zero-sum row', 'regulars.postClassWeights.farm', { merchants: 0, luminaries: 0, free: 0, makers: 0, bound: 0 }, 'npc-ntr.json#regulars.postClassWeights.farm: expected positive row sum'],
582:   ['obsolete flat field', 'regulars.familiarFacePercent', 30, 'npc-ntr.json#regulars.familiarFacePercent: unexpected field'],
583: ];
584: it.each(contactMalformed)('C16_DATA_POST rejects %s with its exact CatalogError', (_name, path, value, message, remove) => {
585:   const raw = structuredClone(EXPECTED);
586:   put(raw, path, value, remove);
587:   exactError(() => validator()(raw), message);
588: });
589: 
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

Git blob `ec9ffa2ed0867c12ee0653b3b644ed06a4f13d1e` (replaces `88eb74036df8a7d5680db834bdc90bce1f3bd178`).

~~~text
1: import {
2:   addBody, chooseNtrRegular, isNtrEventPart, NPC_NTR, npcLevel, npcLifeRandom, ntrPostAbsent, onRoute, P7A_TRIAL, planNtrEvent, TRIAL_BUILDINGS,
3:   type CharacterLifeSessionState, type InteractionReport, type LaneId, type NtrPlanned, type NtrTier, type NtrVenue, type WorldNpc,
4: } from '@haven/core';
5: import { trialSafe } from './tile-trial-week.js';
6: 
7: type Session = CharacterLifeSessionState;
8: const clamp = (value: number) => Math.min(100, Math.max(0, Math.trunc(value)));
9: const laneOrder: LaneId[] = ['strangers', 'r1', 'r2', 'r3'];
10: function gain(meter: { live: number; core: number }, amount: number): void {
11:   meter.live = clamp(meter.live + amount);
12:   meter.core = clamp(meter.core + Math.floor(amount * NPC_NTR.coreSharePercent / 100));
13: }
14: function venueName(session: Session, npc: WorldNpc, venue: NtrVenue): string {
15:   if (venue === 'post') {
16:     const post = session.city.tiles.find(tile => tile.id === npc.postTileId)?.building;
17:     return TRIAL_BUILDINGS[post?.typeId ?? 'retainers-hall'].name;
18:   }
19:   return venue === 'slum' ? venue[0].toUpperCase() + venue.slice(1) : TRIAL_BUILDINGS[venue].name;
20: }
21: function neglected(npc: WorldNpc): boolean {
22:   const bond = Math.floor((npc.character.relationshipToPlayer.affection + npc.character.relationshipToPlayer.attraction) / 2);
23:   const thresholds = NPC_NTR.neglectThresholds;
24:   const weeks = bond >= thresholds.veryClose[0] ? thresholds.veryClose[1] : bond >= thresholds.close[0] ? thresholds.close[1] : thresholds.warm[1];
25:   return npc.interaction.weeksNeglected >= weeks;
26: }
27: function regularLane(session: Session, npc: WorldNpc, event: NtrPlanned, seed: number): LaneId {
28:   if (event.kind !== 'harassment' || event.laneId !== 'strangers' || npc.ntr.regulars.length >= NPC_NTR.regulars.max) return event.laneId;
29:   const draw = npcLifeRandom(seed, `ntr-regular:${event.week}:${npc.character.id}`);
30:   const face = draw(), socialClass = draw(), name = draw();
31:   const rules = NPC_NTR.regulars.familiarFace;
32:   const post = event.venue === 'post' ? session.city.tiles.find(tile => tile.id === npc.postTileId)?.building?.typeId : undefined;
33:   const bonus = post !== undefined && Object.hasOwn(NPC_NTR.regulars.postClassWeights, post) ? rules.postBonusPercent : 0;
34:   // Read Strangers Live before this event's gain or rerouting to a new regular.
35:   const live = npc.ntr.lanes.find(lane => lane.id === 'strangers')!.live;
36:   const percent = Math.min(rules.capPercent, rules.basePercent + live / rules.liveDivisor + bonus);
37:   if (face >= percent / 100) return event.laneId;
38:   const regular = chooseNtrRegular(session, npc, event.venue, socialClass, name);
39:   if (!regular) return event.laneId;
40:   npc.ntr.regulars = [...npc.ntr.regulars, regular];
41:   npc.ntr.lanes = [...npc.ntr.lanes, { id: regular.id, live: 0, core: 0 }].sort((a, b) => laneOrder.indexOf(a.id) - laneOrder.indexOf(b.id));
42:   return regular.id;
43: }
44: function experience(npc: WorldNpc, event: NtrPlanned, amount: number): void {
45:   const entry = { ...npc.life.sexExp[event.part] }, tiers = ['novice', 'professional', 'expert'] as const;
46:   entry.exp += amount;
47:   while (entry.level !== 'expert' && entry.exp >= P7A_TRIAL.sexExpCaps[entry.level]) {
48:     entry.exp -= P7A_TRIAL.sexExpCaps[entry.level]; entry.level = tiers[tiers.indexOf(entry.level) + 1];
49:   }
50:   entry.exp = Math.min(entry.exp, P7A_TRIAL.sexExpCaps[entry.level]);
51:   npc.life.sexExp = { ...npc.life.sexExp, [event.part]: entry };
52: }
53: function stopped(npc: WorldNpc, event: NtrPlanned, seed: number): boolean {
54:   if (npc.ntr.choice !== 'intervene') return false;
55:   const tiers: NtrTier[] = ['pure', 'curious', 'willing', 'corrupted'], rules = NPC_NTR.intervene;
56:   const percent = Math.min(rules.clamp[1], Math.max(rules.clamp[0], rules.basePercent - rules.perTierPercent * tiers.indexOf(npcLevel(npc.ntr).tier) +
57:     npc.character.relationshipToPlayer.trust / rules.trustDivisor));
58:   if (npcLifeRandom(seed, `ntr-intervene:${event.week}:${npc.character.id}`)() >= percent / 100) return false;
59:   const lane = npc.ntr.lanes.find(row => row.id === event.laneId)!;
60:   lane.live = Math.max(lane.core, clamp(lane.live + rules.successLive));
61:   return true;
62: }
63: function outcome(session: Session, npc: WorldNpc, event: NtrPlanned, seed: number, cityGain: number): { laneId: LaneId; cityGain: number } {
64:   const tier = npcLevel(npc.ntr).tier;
65:   const laneId = regularLane(session, npc, event, seed), lane = npc.ntr.lanes.find(row => row.id === laneId)!;
66:   const approved = !npc.ntr.letGo && npc.ntr.boundaries[event.laneId]?.[event.kind] === true;
67:   if (approved) npc.ntr.sharing = { ...npc.ntr.sharing };
68:   const meter = approved ? npc.ntr.sharing : lane;
69:   npc.body = { ...npc.body };
70:   const how = approved ? 'shared' : 'cheating';
71:   if (event.kind === 'harassment') {
72:     const rules = NPC_NTR.outcomes.harassment;
73:     gain(meter, rules.live + (neglected(npc) ? rules.neglectLive : 0));
74:     if (tier === 'pure') npc.life.stress = clamp(npc.life.stress + rules.pureStress);
75:     npc.life.arousal = clamp(npc.life.arousal + rules.arousal);
76:     addBody(npc.body, event.part, NPC_NTR.body.harassmentParts[event.part], laneId, how);
77:   } else {
78:     const rules = NPC_NTR.outcomes.encounter, draw = npcLifeRandom(seed, `ntr-extra:${event.week}:${npc.character.id}`);
79:     const xp = draw(), extraDraw = draw(), [min, max] = rules.sexExp;
80:     gain(meter, rules.live); npc.life.arousal = 0; npc.character.needs.intimacy = 100;
81:     experience(npc, event, min + Math.floor(xp * (max - min + 1)));
82:     const key = 'sex.' + event.part + '.outsider', counters = npc.life.history.counters;
83:     npc.life.history.counters = { ...counters, [key]: trialSafe((counters[key] ?? 0) + 1) };
84:     addBody(npc.body, event.part, NPC_NTR.body.intimacyAct[event.part], laneId, how);
85:     const extra = NPC_NTR.body.extras[event.part];
86:     if (extra && extraDraw < extra[1] / 100) addBody(npc.body, event.part, extra[0], laneId, how);
87:     if (npc.life.mind < NPC_NTR.style.publicMin) npc.character.emotions.shame = clamp(npc.character.emotions.shame + rules.lightShame);
88:     else {
89:       const amount = Math.min(rules.darkCorruption, rules.cityCorruptionCapPerWeek - cityGain);
90:       session.city.society!.corruption = clamp(session.city.society!.corruption + amount); cityGain += amount;
91:     }
92:   }
93:   return { laneId, cityGain };
94: }
95: 
96: // Like the other interaction steps, this mutates the caller's detached closing
97: // session. The dispatcher and standalone callers own each NPC before any write.
98: export function runNtrStep(session: Session, input: { week: number; seed: number }): InteractionReport['ntr'] {
99:   const lines: NonNullable<InteractionReport['ntr']> = [], eventWeek = input.week - 1;
100:   const ordered = [...session.npcs].sort((a, b) => a.character.id < b.character.id ? -1 : a.character.id > b.character.id ? 1 : 0);
101:   let cityGain = 0;
102:   for (const npc of ordered) {
103:     const ntr = npc.ntr, eligible = onRoute(session, npc);
104:     let eventLane: LaneId | undefined;
105:     if (!eligible || ntr.planned !== null && !isNtrEventPart(ntr.planned.kind, ntr.planned.part)) { ntr.planned = null; ntr.choice = null; }
106:     else if (ntr.planned?.week === eventWeek) {
107:       const event = ntr.planned;
108:       if (stopped(npc, event, input.seed)) eventLane = event.laneId;
109:       else { const resolved = outcome(session, npc, event, input.seed, cityGain); eventLane = resolved.laneId; cityGain = resolved.cityGain; }
110:       ntr.planned = null; ntr.choice = null;
111:     }
112:     for (const lane of ntr.lanes) if (lane.id !== eventLane) lane.live = Math.max(lane.core, lane.live - NPC_NTR.settlePerWeek);
113:   }
114:   // Every outcome (including city Corruption) is final before any next-week roll.
115:   for (const npc of ordered) {
116:     const ntr = npc.ntr;
117:     if (!onRoute(session, npc) || ntr.planned !== null) continue;
118:     const draw = npcLifeRandom(input.seed, `ntr-plan:${input.week}:${npc.character.id}`);
119:     ntr.planned = planNtrEvent(session, npc, input.week, [draw(), draw(), draw(), draw(), draw()]);
120:     if (ntr.planned) {
121:       ntr.planned.absent = ntrPostAbsent(session, npc, input.week, input.seed);
122:       lines.push({ npcId: npc.character.id, line: 'warning', text: NPC_NTR.text.warning[ntr.planned.kind]
123:         .replaceAll('{name}', npc.character.name).replaceAll('{venue}', venueName(session, npc, ntr.planned.venue)) });
124:     }
125:   }
126:   return lines.length ? lines : undefined;
127: }
128: 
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

Git blob `bc888325e8d85e5e41318ffaf3d629d42b081930` (replaces `747efb4f77bfa00059978e5db60d7ddd3e0d5226`).

~~~text
1: import { afterEach, beforeEach, expect, it, vi } from 'vitest';
2: import * as core from '@haven/core';
3: import { deserializeCharacterLifeSave, serializeCharacterLifeSave } from '@haven/persistence';
4: import { executeCharacterLifeCommand } from '../character-life-command.js';
5: import { BASELINE_KINDS, captureMainBaseline, compareMainScenario, mainFixture } from './fixtures/p7e-e2-path-diff.js';
6: 
7: // Only the seeded stream primitive is doubled. State, rules, codecs and the dispatcher stay real.
8: const original = vi.hoisted(() => ({ random: undefined as undefined | ((seed: number, salt: string) => () => number) }));
9: vi.mock('../../../core/src/world/npc-life.js', async load => {
10:   const real = await load<typeof import('@haven/core')>();
11:   original.random = real.npcLifeRandom;
12:   return { ...real, npcLifeRandom: vi.fn(real.npcLifeRandom) };
13: });
14: const modules = import.meta.glob('../npc-ntr-week.ts', { eager: true });
15: const weekModule = Object.values(modules)[0] ?? {};
16: type S = core.CharacterLifeSessionState;
17: type N = S['npcs'][number];
18: type Line = { npcId: string; line: string; text: string };
19: type NtrStep = (session: S, input: { week: number; seed: number }) => Line[] | undefined;
20: const npc = (s: S, index = 0) => s.npcs[index];
21: const input = (s: S) => ({ week: s.city.world.week, seed: s.city.world.worldMetadata.worldSeed });
22: function api<T>(name: string, ...args: unknown[]): T {
23:   const fn = Reflect.get(core, name);
24:   expect(typeof fn, 'E2A target: public core rule ' + name).toBe('function');
25:   return (fn as (...values: unknown[]) => T)(...args);
26: }
27: function fixture(count = 1): S {
28:   const s = mainFixture('hall-39', count);
29:   for (const n of s.npcs) {
30:     Object.assign(n.character.relationshipToPlayer, { affection: 80, attraction: 80 });
31:     n.household.will = { preference: { id: 'privacy', strength: 0 }, flaw: { id: 'impatient', strength: 0 } };
32:     n.interaction = core.createNpcInteraction(); n.life.history = { counters: {}, recent: [] }; n.body = {};
33:     for (const part of Object.keys(n.life.sexExp) as core.SexPart[]) n.life.sexExp[part] = { level: 'novice', exp: 0 };
34:     n.ntr = core.emptyNtr();
35:   }
36:   return s;
37: }
38: function step(source: S, change?: (closing: S) => void) {
39:   expect(core.isLiveCharacterLifeSessionState(source), 'Complete valid Planning fixture before the NTR step').toBe(true);
40:   const before = JSON.stringify(source), session = structuredClone(source);
41:   session.npcs = session.npcs.map(n => structuredClone(n));
42:   session.city.world.week++; session.city.phase = 'report'; change?.(session);
43:   const fn = Reflect.get(weekModule, 'runNtrStep');
44:   expect(typeof fn, 'E2A target: runNtrStep export').toBe('function');
45:   const lines = (fn as NtrStep)(session, input(session)) ?? [];
46:   expect(JSON.stringify(source)).toBe(before);
47:   return { session, lines };
48: }
49: function rolls(values: Partial<Record<'plan' | 'regular' | 'extra' | 'skip', number[]>>, onDraw?: (key: string, position: number, value: number) => void) {
50:   vi.mocked(core.npcLifeRandom).mockImplementation((seed, salt) => {
51:     const key = (['plan', 'regular', 'extra', 'skip'] as const).find(prefix => salt.startsWith('ntr-' + prefix + ':'));
52:     if (!key) return original.random!(seed, salt);
53:     const row = values[key] ?? (key === 'extra' ? [0, 0.999999] : [0.999999]); let index = 0;
54:     return () => { const value = row[index++] ?? 0.999999; onDraw?.(key, index, value); return value; };
55:   });
56: }
57: function regulars(n: N, values: [number, number][]) {
58:   const ids = ['r1', 'r2', 'r3'] as const, names = ['Aldric', 'Bram', 'Corwin'];
59:   values.forEach(([live, floor], index) => {
60:     n.ntr.regulars.push({ id: ids[index], name: names[index], socialClass: 'makers' });
61:     n.ntr.lanes.push({ id: ids[index], live, core: floor });
62:   });
63: }
64: function due(s: S, kind: core.NtrEventKind = 'harassment', part: core.SexPart = 'mouth', laneId: core.LaneId = 'strangers') {
65:   npc(s).ntr.planned = { week: s.city.world.week, kind, laneId, venue: kind === 'harassment' ? 'post' : 'slum', part, absent: kind === 'encounter' };
66: }
67: function body(part: string, act: string, partner: string, how: 'cheating' | 'shared' = 'cheating', extra?: string) {
68:   return { [part]: { acts: { [act]: { [partner]: 1 }, ...(extra ? { [extra]: { [partner]: 1 } } : {}) },
69:     how: { together: 0, cheating: how === 'cheating' ? extra ? 2 : 1 : 0, shared: how === 'shared' ? extra ? 2 : 1 : 0 } } };
70: }
71: function reloaded(s: S): S {
72:   const encoded = serializeCharacterLifeSave(s); expect(encoded.success).toBe(true);
73:   if (!encoded.success) throw Error(encoded.error.message);
74:   const decoded = deserializeCharacterLifeSave(encoded.text); expect(decoded.success).toBe(true);
75:   if (!decoded.success) throw Error(decoded.error.message);
76:   expect(decoded.state).toStrictEqual(s); return decoded.state;
77: }
78: beforeEach(() => { vi.mocked(core.npcLifeRandom).mockImplementation(original.random!); });
79: afterEach(() => { vi.mocked(core.npcLifeRandom).mockImplementation(original.random!); });
80: 
81: if (process.env.P7E_E2_CAPTURE_MAIN === '1') it('E2A_BASELINE_CAPTURE freezes complete pinned-main bytes once', () => {
82:   const result = captureMainBaseline(); expect(result.scenarios).toBe(4); expect(result.steps).toBe(28);
83:   process.stdout.write('E2A_MAIN_BASELINE ' + JSON.stringify(result) + '\n');
84: });
85: it.each(BASELINE_KINDS)('E2A_BASELINE %s gives complete main result bytes', id => {
86:   expect(compareMainScenario(id)).toBe(({ zero: 8, mansion: 7, 'hall-39': 7, mixed: 6 })[id]);
87: });
88: it.each([[0, 'pure'], [24, 'pure'], [25, 'curious'], [49, 'curious'], [50, 'willing'], [74, 'willing'], [75, 'corrupted'], [100, 'corrupted']] as const)(
89:   'E2A_TIER Live %i is %s', (live, tier) => { expect(api('ntrTier', live)).toBe(tier); });
90: it('E2A_LEVEL uses the highest lane and ordinal lane order for ties', () => {
91:   const s = fixture(); regulars(npc(s), [[10, 0], [75, 0], [75, 0]]);
92:   expect(api('npcLevel', npc(s).ntr)).toStrictEqual({ tier: 'corrupted', laneId: 'r2' });
93: });
94: it.each([[39, 39, false], [39, 40, false], [40, 40, true], [40, 41, true]] as const)(
95:   'E2A_GATE Hall bond %i/%i gives %s', (affection, attraction, want) => {
96:     const s = fixture(); Object.assign(npc(s).character.relationshipToPlayer, { affection, attraction });
97:     expect(api('onRoute', s, npc(s))).toBe(want);
98:   });
99: it('E2A_GATE Mansion closes even at bond 100', () => {
100:   const s = mainFixture('mansion'); Object.assign(npc(s).character.relationshipToPlayer, { affection: 100, attraction: 100 });
101:   expect(api('onRoute', s, npc(s))).toBe(false);
102: });
103: it.each([[0, 2, 30, 40, 21], [25, 3, 35, 75, 36.25], [75, 20, 100, 100, 70]] as const)(
104:   'E2A_CHANCE tier Live %i uses exact arithmetic and cap', (live, neglected, corruption, arousal, want) => {
105:     const s = fixture(); npc(s).ntr.lanes[0].live = live; npc(s).interaction.weeksNeglected = neglected;
106:     s.city.society!.corruption = corruption; npc(s).life.arousal = arousal;
107:     expect(api('planChancePercent', s, npc(s))).toBe(want);
108:   });
109: it('E2A_CLOSED gate settles only Live and leaves full legacy body and report bytes', () => {
110:   const s = mainFixture('hall-39', 1); npc(s).ntr.lanes[0] = { id: 'strangers', live: 10, core: 4 };
111:   const expected = structuredClone(s); expected.city.world.week++; expected.city.phase = 'report'; expected.npcs[0].ntr.lanes[0].live = 8;
112:   rolls({ plan: [0, 0, 0, 0, 0] }); const result = step(s);
113:   expect(result).toStrictEqual({ session: expected, lines: [] });
114: });
115: it('E2A_CLOSED expired bond cancels the pending plan and choice without a gain', () => {
116:   const s = fixture(); due(s); npc(s).ntr.choice = 'peek'; npc(s).ntr.lanes[0] = { id: 'strangers', live: 35, core: 8 };
117:   const r = step(s, closing => Object.assign(npc(closing).character.relationshipToPlayer, { affection: 38, attraction: 40 }));
118:   expect(npc(r.session).ntr).toStrictEqual({ ...npc(s).ntr, lanes: [{ id: 'strangers', live: 33, core: 8 }], planned: null, choice: null });
119:   expect(npc(r.session).body).toStrictEqual({}); expect(npc(r.session).life.history).toStrictEqual(npc(s).life.history); expect(r.lines).toStrictEqual([]);
120: });
121: it('E2A_SETTLE no event settles every lane by two without lowering Core', () => {
122:   const s = fixture(); npc(s).ntr.lanes[0] = { id: 'strangers', live: 5, core: 4 }; regulars(npc(s), [[20, 2], [8, 8]]);
123:   rolls({}); const r = step(s);
124:   expect(npc(r.session).ntr.lanes).toStrictEqual([{ id: 'strangers', live: 4, core: 4 }, { id: 'r1', live: 18, core: 2 }, { id: 'r2', live: 8, core: 8 }]);
125: });
126: it.each([[0.099999, true], [0.1, false]] as const)('E2A_PLAN chance edge %s plans %s', (draw, yes) => {
127:   const s = fixture(); rolls({ plan: [draw, 0, 0, 0, 0] }); const r = step(s), n = npc(r.session);
128:   expect(n.ntr.planned).toStrictEqual(yes ? { week: s.city.world.week + 1, kind: 'harassment', laneId: 'strangers', venue: 'post', part: 'mouth', absent: false } : null);
129:   expect(r.lines).toStrictEqual(yes ? [{ npcId: n.character.id, line: 'warning', text: `Someone keeps lingering near ${n.character.name} at the Retainers' Hall.` }] : []);
130: });
131: it.each([[0, 'mouth'], [0.25, 'breast'], [0.5, 'vagina'], [0.75, 'ass']] as const)(
132:   'E2A_PLAN Pure reserves five draws and picks harassment part at %s', (draw, part) => {
133:     const s = fixture(); rolls({ plan: [0, 0, 0, 0.8, draw] }); const r = step(s);
134:     expect(npc(r.session).ntr.planned).toStrictEqual({ week: s.city.world.week + 1, kind: 'harassment', laneId: 'strangers', venue: 'post', part, absent: false });
135:   });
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
154: it('E2B1_REGULAR unposted Live 0 uses the paired 0.099999/0.1 edge with exact history', () => {
155:   const actual = [0.099999, 0.1].map(draw => {
156:     const s = fixture(); due(s); const society = s.city.society!;
157:     society.classes = { free: 0, makers: { common: 100, elite: 0 }, luminaries: { common: 0, elite: 0 }, merchants: { common: 0, elite: 0 }, bound: { free: 0, makers: 0, luminaries: 0, merchants: 0 } };
158:     for (const cohort of s.city.world.settlements[s.city.world.activeSettlementId!].cohorts) cohort.count = 0;
159:     s.city.world.settlements[s.city.world.activeSettlementId!].cohorts[0].count = 100;
160:     s.city.tiles.find(tile => tile.id === 'field-1')!.building!.workers = 0;
161:     npc(s).life.history.counters['sex.mouth.outsider'] = 2;
162:     npc(s).body = { mouth: { acts: { earlier: { strangers: 2 } }, how: { together: 0, cheating: 2, shared: 0 } } };
163:     rolls({ regular: [draw, 0, 0] }); const n = npc(step(s).session);
164:     return { regulars: n.ntr.regulars, lanes: n.ntr.lanes, body: n.body };
165:   });
166:   expect(actual).toStrictEqual([
167:     { regulars: [{ id: 'r1', name: 'Aldric', socialClass: 'makers' }],
168:       lanes: [{ id: 'strangers', live: 0, core: 0 }, { id: 'r1', live: 4, core: 1 }],
169:       body: { mouth: { acts: { earlier: { strangers: 2 }, kissing: { r1: 1 } }, how: { together: 0, cheating: 3, shared: 0 } } } },
170:     { regulars: [], lanes: [{ id: 'strangers', live: 4, core: 1 }],
171:       body: { mouth: { acts: { earlier: { strangers: 2 }, kissing: { strangers: 1 } }, how: { together: 0, cheating: 3, shared: 0 } } } },
172:   ]);
173: });
174: it('E2A_REGULAR caps named men at three without replacing their records or history', () => {
175:   const s = fixture(); regulars(npc(s), [[0, 0], [0, 0], [0, 0]]); due(s); rolls({ regular: [0, 0, 0] }); const n = npc(step(s).session);
176:   expect(n.ntr.regulars).toStrictEqual(npc(s).ntr.regulars); expect(n.ntr.lanes).toStrictEqual([{ id: 'strangers', live: 4, core: 1 }, { id: 'r1', live: 0, core: 0 }, { id: 'r2', live: 0, core: 0 }, { id: 'r3', live: 0, core: 0 }]);
177:   expect(n.body).toStrictEqual(body('mouth', 'kissing', 'strangers'));
178: });
179: it.each([['mouth', 'kissing'], ['breast', 'groped'], ['vagina', 'groped'], ['ass', 'groped']] as const)(
180:   'E2A_HARASS %s writes %s once with the cheating sum', (part, act) => {
181:     const s = fixture(); due(s, 'harassment', part); rolls({}); const n = npc(step(s).session);
182:     expect(n.ntr.lanes).toStrictEqual([{ id: 'strangers', live: 4, core: 1 }]);
183:     expect([n.life.stress, n.life.arousal]).toStrictEqual([3, 10]); expect(n.body).toStrictEqual(body(part, act, 'strangers'));
184:     expect(n.life.history.counters).toStrictEqual({}); expect(n.life.sexExp).toStrictEqual(npc(s).life.sexExp);
185:     expect([n.ntr.planned, n.ntr.choice]).toStrictEqual([null, null]);
186:   });
187: it.each([[80, 3, 4], [80, 4, 6], [60, 5, 4], [60, 6, 6], [40, 9, 4], [40, 10, 6]] as const)(
188:   'E2A_HARASS bond %i neglected %i gains Live %i', (bond, neglected, gain) => {
189:     const s = fixture(); Object.assign(npc(s).character.relationshipToPlayer, { affection: bond, attraction: bond }); npc(s).interaction.weeksNeglected = neglected;
190:     due(s); rolls({}); expect(npc(step(s).session).ntr.lanes).toStrictEqual([{ id: 'strangers', live: gain, core: 1 }]);
191:   });
192: it('E2A_HARASS clamps stats and lane values and does not add Pure stress at Curious', () => {
193:   const s = fixture(); npc(s).ntr.lanes[0] = { id: 'strangers', live: 99, core: 99 }; npc(s).life.stress = 99; npc(s).life.arousal = 99; due(s); rolls({});
194:   const n = npc(step(s).session); expect(n.ntr.lanes).toStrictEqual([{ id: 'strangers', live: 100, core: 100 }]); expect([n.life.stress, n.life.arousal]).toStrictEqual([99, 100]);
195: });
196: it.each([['hand', 'handjob'], ['mouth', 'oral'], ['breast', 'breastPlay'], ['vagina', 'sex'], ['ass', 'anal']] as const)(
197:   'E2A_ENCOUNTER %s writes %s and exact Leave outcomes', (part, act) => {
198:     const s = fixture(); npc(s).ntr.lanes[0] = { id: 'strangers', live: 25, core: 0 }; npc(s).life.arousal = 60; npc(s).character.needs.intimacy = 10; npc(s).character.emotions.shame = 0;
199:     due(s, 'encounter', part); rolls({ extra: [0, 0.999999] }); const r = step(s), n = npc(r.session);
200:     expect(n.ntr.lanes).toStrictEqual([{ id: 'strangers', live: 31, core: 1 }]); expect([n.life.arousal, n.character.needs.intimacy, n.character.emotions.shame]).toStrictEqual([0, 100, 5]);
201:     expect(n.life.sexExp).toStrictEqual({ ...npc(s).life.sexExp, [part]: { level: 'novice', exp: 5 } });
202:     expect(n.life.history.counters).toStrictEqual({ ['sex.' + part + '.outsider']: 1 }); expect(n.body).toStrictEqual(body(part, act, 'strangers'));
203:     expect([n.ntr.planned, n.ntr.choice, r.session.city.society!.corruption]).toStrictEqual([null, null, 0]);
204:   });
205: it.each([['mouth', 'oral', 'swallow', 0.299999, true], ['mouth', 'oral', 'swallow', 0.3, false], ['vagina', 'sex', 'creampie', 0.299999, true], ['vagina', 'sex', 'creampie', 0.3, false]] as const)(
206:   'E2A_EXTRA %s %s %s edge %s creates %s', (part, act, extra, draw, yes) => {
207:     const s = fixture(); due(s, 'encounter', part); rolls({ extra: [0.999999, draw] }); const n = npc(step(s).session);
208:     expect(n.life.sexExp[part]).toStrictEqual({ level: 'novice', exp: 10 }); expect(n.body).toStrictEqual(body(part, act, 'strangers', 'cheating', yes ? extra : undefined));
209:     expect(n.life.history.counters).toStrictEqual({ ['sex.' + part + '.outsider']: 1 });
210:   });
211: it('E2A_DARK four encounters cap city corruption gain at three per week', () => {
212:   const s = fixture(4); for (const n of s.npcs) { n.life.mind = 100; n.character.emotions.shame = 0; n.ntr.planned = { week: s.city.world.week, kind: 'encounter', laneId: 'strangers', venue: 'slum', part: 'hand', absent: true }; }
213:   s.city.society!.corruption = 0; rolls({}); const r = step(s);
214:   expect(r.session.city.society!.corruption).toBe(3); expect(r.session.npcs.map(n => n.character.emotions.shame)).toStrictEqual([0, 0, 0, 0]);
215: });
216: it.each(['harassment', 'encounter'] as const)('E2A_SHARED approved %s raises Sharing and the shared body bucket', kind => {
217:   const s = fixture(); due(s, kind, 'mouth'); npc(s).ntr.boundaries.strangers = { harassment: true, encounter: true }; rolls({}); const n = npc(step(s).session);
218:   expect(n.ntr.lanes).toStrictEqual([{ id: 'strangers', live: 0, core: 0 }]); expect(n.ntr.sharing).toStrictEqual({ live: kind === 'harassment' ? 4 : 6, core: 1 });
219:   expect(n.body).toStrictEqual(body('mouth', kind === 'harassment' ? 'kissing' : 'oral', 'strangers', 'shared')); expect(n.ntr.confrontations).toStrictEqual([]);
220: });
221: it('E2A_DETERMINISM reload and reversed roster storage preserve complete state and ordinal warnings', () => {
222:   const s = fixture(3); const first = step(reloaded(s)), second = step(reloaded(s)); expect(second).toStrictEqual(first);
223:   const reverse = reloaded(s); reverse.npcs.reverse(); reverse.profiles.reverse(); reverse.bonds.reverse(); const actual = step(reverse);
224:   actual.session.npcs.reverse(); actual.session.profiles.reverse(); actual.session.bonds.reverse(); expect(actual).toStrictEqual(first);
225: });
226: it('E2A_STREAMS NTR cannot move existing seeded random cursors', () => {
227:   const s = fixture(); const salts = ['intent:2:x', 'bond-meet:2', 'lovers:2:a:b', 'secret-reveal:2:x', 'act:2:0:sexExp', 'item:2', 'crime:2', 'robbery:2'];
228:   const generatedBefore = core.generateNpc(42, 2, 'guild', 0);
229:   const live = salts.map(salt => original.random!(42, salt)), control = salts.map(salt => original.random!(42, salt));
230:   expect(live.map(draw => draw())).toStrictEqual(control.map(draw => draw())); vi.mocked(core.npcLifeRandom).mockClear(); step(s);
231:   expect(vi.mocked(core.npcLifeRandom).mock.calls.map(([, salt]) => salt)).toStrictEqual(['ntr-plan:' + (s.city.world.week + 1) + ':' + npc(s).character.id]);
232:   expect(live.map(draw => [draw(), draw(), draw()])).toStrictEqual(control.map(draw => [draw(), draw(), draw()]));
233:   expect(core.generateNpc(42, 2, 'guild', 0)).toStrictEqual(generatedBefore);
234: });
235: it('E2A_PUBLIC End Week resolves a due plan and preserves the input with independently owned nested records', () => {
236:   const s = fixture(2); due(s); s.npcs[1].ntr = s.npcs[0].ntr; s.npcs[1].body = s.npcs[0].body;
237:   expect(core.isLiveCharacterLifeSessionState(s)).toBe(true); const before = structuredClone(s), raw = { type: 'END_WEEK', expectedRevision: s.city.revision, expectedWeek: s.city.world.week };
238:   const result = executeCharacterLifeCommand(s, raw); expect(result.success, 'E2A target: due plan resolves before closing-state validation').toBe(true);
239:   if (!result.success) throw Error(result.error.message);
240:   expect(s).toStrictEqual(before); expect(result.next.npcs[0].ntr === result.next.npcs[1].ntr).toBe(false); expect(result.next.npcs[0].body === result.next.npcs[1].body).toBe(false);
241:   expect([result.next.npcs[0].ntr.planned?.week ?? null, result.next.npcs[1].ntr.planned?.week ?? null].every(week => week === null || week === s.city.world.week + 1)).toBe(true);
242: });
243: it('E2A_REGULAR unposted Hall fallback uses Slum weights multiplied by city class population', () => {
244:   const s = fixture(); due(s); const society = s.city.society!;
245:   society.classes = { free: 10, makers: { common: 20, elite: 0 }, luminaries: { common: 30, elite: 0 }, merchants: { common: 40, elite: 0 }, bound: { free: 50, makers: 0, luminaries: 0, merchants: 0 } };
246:   const cohorts = s.city.world.settlements[s.city.world.activeSettlementId!].cohorts; for (const c of cohorts) c.count = 0; cohorts[0].count = 150;
247:   const histogram = { free: 0, makers: 0, luminaries: 0, merchants: 0, bound: 0 };
248:   for (let i = 0; i < 29; i++) {
249:     rolls({ regular: [0, (i + 0.5) / 29, 0] }); const r = step(s);
250:     histogram[npc(r.session).ntr.regulars[0].socialClass]++;
251:   }
252:   expect(histogram).toStrictEqual({ free: 1, makers: 6, luminaries: 3, merchants: 4, bound: 15 });
253: });
254: it.each([1, 2])('E2A_REGULAR with %i existing men adds a successor without reusing a name', count => {
255:   const s = fixture(); regulars(npc(s), Array.from({ length: count }, () => [0, 0] as [number, number])); due(s);
256:   const society = s.city.society!; society.classes = { free: 0, makers: { common: 100, elite: 0 }, luminaries: { common: 0, elite: 0 }, merchants: { common: 0, elite: 0 }, bound: { free: 0, makers: 0, luminaries: 0, merchants: 0 } };
257:   const cohorts = s.city.world.settlements[s.city.world.activeSettlementId!].cohorts; for (const c of cohorts) c.count = 0; cohorts[0].count = 100;
258:   s.city.tiles.find(tile => tile.id === 'field-1')!.building!.workers = 0;
259:   rolls({ regular: [0, 0, 0] }); const n = npc(step(s).session), id = count === 1 ? 'r2' : 'r3';
260:   expect(n.ntr.regulars).toStrictEqual([...npc(s).ntr.regulars, { id, name: count === 1 ? 'Bram' : 'Corwin', socialClass: 'makers' }]);
261:   expect(n.body).toStrictEqual(body('mouth', 'kissing', id));
262: });
263: it('E2A_PLAN produces one next-week plan per NPC and ordinal warnings without reordering storage', () => {
264:   const s = fixture(3); s.npcs.reverse(); s.profiles.reverse(); const stored = s.npcs.map(n => n.character.id); rolls({ plan: [0, 0, 0, 0, 0] });
265:   const r = step(s); expect(r.session.npcs.map(n => n.character.id)).toStrictEqual(stored);
266:   expect(r.session.npcs.map(n => n.ntr.planned)).toStrictEqual(s.npcs.map(() => ({ week: s.city.world.week + 1, kind: 'harassment', laneId: 'strangers', venue: 'post', part: 'mouth', absent: false })));
267:   const sorted = [...s.npcs].sort((a, b) => a.character.id < b.character.id ? -1 : a.character.id > b.character.id ? 1 : 0);
268:   expect(r.lines).toStrictEqual(sorted.map(n => ({ npcId: n.character.id, line: 'warning', text: `Someone keeps lingering near ${n.character.name} at the Retainers' Hall.` })));
269: });
270: it.each([[false, 0, 'tavern'], [false, 0.499999, 'tavern'], [false, 0.5, 'slum'], [true, 0, 'tavern'], [true, 1 / 3, 'brothel'], [true, 2 / 3, 'slum']] as const)(
271:   'E2A_VENUE Brothel built %s draw %s selects %s', (built, draw, venue) => {
272:     const s = fixture(); npc(s).ntr.lanes[0] = { id: 'strangers', live: 25, core: 25 };
273:     s.city.tiles.find(tile => tile.id === 'service-1')!.building = { typeId: 'tavern', level: 1, workers: 0, enabled: true };
274:     if (built) s.city.tiles.find(tile => tile.id === 'slum-1')!.building = { typeId: 'brothel', level: 1, workers: 0, enabled: true };
275:     rolls({ plan: [0, 0, 0, draw, 0] }); const r = step(s);
276:     expect(npc(r.session).ntr.planned).toStrictEqual({ week: s.city.world.week + 1, kind: 'encounter', laneId: 'strangers', venue, part: 'hand', absent: true });
277:     const label = venue === 'tavern' ? 'Tavern' : venue === 'brothel' ? 'Brothel' : 'Slum';
278:     expect(r.lines).toStrictEqual([{ npcId: npc(s).character.id, line: 'warning', text: `${npc(s).character.name} seems restless about the ${label}.` }]);
279:   });
280: it('E2A_RELOAD a real seeded next-week plan repeats after a codec reload', () => {
281:   const s = fixture(); npc(s).interaction.weeksNeglected = 20;
282:   const first = step(reloaded(s)), second = step(reloaded(s));
283:   expect(npc(first.session).ntr.planned?.week).toBe(s.city.world.week + 1); expect(second).toStrictEqual(first);
284: });
285: 
286: function contactPopulation(s: S, counts: readonly [number, number, number, number, number]): void {
287:   const [free, makers, luminaries, merchants, bound] = counts;
288:   s.city.society!.classes = { free, makers: { common: makers, elite: 0 }, luminaries: { common: luminaries, elite: 0 },
289:     merchants: { common: merchants, elite: 0 }, bound: { free: bound, makers: 0, luminaries: 0, merchants: 0 } };
290:   const cohorts = s.city.world.settlements[s.city.world.activeSettlementId!].cohorts;
291:   for (const cohort of cohorts) cohort.count = 0;
292:   cohorts[0].count = free + makers + luminaries + merchants + bound;
293: }
294: const contactChances = [
295:   ['own post zero', 'field-1', 'post', 0, 0.249999, 0.25, 'free', 0, 4],
296:   ['unposted Live 4', null, 'post', 4, 0.109999, 0.11, 'makers', 2, 8],
297:   ['unposted Live 40', null, 'post', 40, 0.199999, 0.2, 'makers', 38, 44],
298:   ['unposted Live 100', null, 'post', 100, 0.349999, 0.35, 'makers', 98, 100],
299:   ['own post Live 4', 'field-1', 'post', 4, 0.259999, 0.26, 'free', 2, 8],
300:   ['own post Live 40', 'field-1', 'post', 40, 0.349999, 0.35, 'free', 38, 44],
301:   ['own post Live 100', 'field-1', 'post', 100, 0.499999, 0.5, 'free', 98, 100],
302:   ['quarter-percent stays unrounded', null, 'post', 1, 0.102499, 0.1025, 'makers', 0, 5],
303:   ['a real post gives no Tavern bonus', 'field-1', 'tavern', 0, 0.099999, 0.1, 'merchants', 0, 4],
304: ] as const;
305: it.each(contactChances)('C16_CONTACT %s reads Live before gain with paired exact edges', (_name, post, venue, live, below, edge, socialClass, settled, gained) => {
306:   const actual = [below, edge].map(face => {
307:     const s = fixture(); contactPopulation(s, [100, 100, 100, 100, 100]);
308:     npc(s).postTileId = post; npc(s).ntr.lanes[0].live = live; due(s);
309:     npc(s).ntr.planned!.venue = venue;
310:     if (venue === 'tavern') s.city.tiles.find(tile => tile.id === 'service-1')!.building = { typeId: 'tavern', level: 1, workers: 0, enabled: true };
311:     rolls({ regular: [face, 0, 0] }); const n = npc(step(s).session);
312:     return { regulars: n.ntr.regulars, lanes: n.ntr.lanes, body: n.body };
313:   });
314:   expect(actual).toStrictEqual([
315:     { regulars: [{ id: 'r1', name: 'Aldric', socialClass }],
316:       lanes: [{ id: 'strangers', live: settled, core: 0 }, { id: 'r1', live: 4, core: 1 }],
317:       body: body('mouth', 'kissing', 'r1') },
318:     { regulars: [], lanes: [{ id: 'strangers', live: gained, core: 1 }],
319:       body: body('mouth', 'kissing', 'strangers') },
320:   ]);
321: });
322: it('C16_POST_CLASSES uses basic, Makers, Merchants, Luminaries and Drug Store histograms', () => {
323:   const actual: Record<string, Record<string, number>> = {};
324:   for (const [typeId, tileId] of [['farm', 'field-1'], ['workshop', 'plain-2'], ['town-hall', 'service-1'], ['hospital', 'service-1'], ['drug-store', 'slum-1']]) {
325:     const s = fixture(); contactPopulation(s, [10, 20, 30, 40, 50]); npc(s).postTileId = tileId;
326:     s.city.tiles.find(tile => tile.id === tileId)!.building = { typeId, level: 1, workers: 0, enabled: true }; due(s);
327:     const histogram = { free: 0, makers: 0, luminaries: 0, merchants: 0, bound: 0 };
328:     for (let i = 0; i < 29; i++) {
329:       rolls({ regular: [0, (i + 0.5) / 29, 0] }); const n = npc(step(s).session);
330:       histogram[n.ntr.regulars[0].socialClass]++;
331:     }
332:     actual[typeId] = histogram;
333:   }
334:   expect(actual).toStrictEqual({
335:     farm: { free: 5, makers: 0, luminaries: 0, merchants: 0, bound: 24 },
336:     workshop: { free: 0, makers: 29, luminaries: 0, merchants: 0, bound: 0 },
337:     'town-hall': { free: 0, makers: 0, luminaries: 0, merchants: 29, bound: 0 },
338:     hospital: { free: 0, makers: 0, luminaries: 29, merchants: 0, bound: 0 },
339:     'drug-store': { free: 1, makers: 6, luminaries: 3, merchants: 4, bound: 15 },
340:   });
341: });
342: it('C16_REGULAR_STREAM keeps face/class/name draws 1/2/3 when the new face threshold rejects', () => {
343:   const s = fixture(); due(s);
344:   const used: { position: number; value: number }[] = [];
345:   rolls({ regular: [0.2, 0.25, 0.75] }, (key, position, value) => {
346:     if (key === 'regular') used.push({ position, value });
347:   });
348:   vi.mocked(core.npcLifeRandom).mockClear(); const n = npc(step(s).session);
349:   expect(used).toStrictEqual([{ position: 1, value: 0.2 }, { position: 2, value: 0.25 }, { position: 3, value: 0.75 }]);
350:   expect(vi.mocked(core.npcLifeRandom).mock.calls.filter(([, salt]) => salt.startsWith('ntr-regular:'))).toStrictEqual([
351:     [42, 'ntr-regular:' + s.city.world.week + ':' + npc(s).character.id],
352:   ]);
353:   expect({ regulars: n.ntr.regulars, lanes: n.ntr.lanes, body: n.body }).toStrictEqual({
354:     regulars: [], lanes: [{ id: 'strangers', live: 4, core: 1 }], body: body('mouth', 'kissing', 'strangers'),
355:   });
356: });
357: 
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

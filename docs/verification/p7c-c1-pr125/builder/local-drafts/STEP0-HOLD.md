# P7-C C1.0 — Step 0 HOLD

## 0. Decisions to settle before RED

All items below are proposals for Claude/owner disposition, not changes made by this Builder. The explicit Step 0 HOLD remains in effect until released. A queued message does not release it.

1. **Missing allowlist paths.** Option A (recommended): approve the narrowly scoped additions in §15, including the portable/local migration entry points, Player factory, observation command advertisement, and the two existing training/notice compatibility surfaces. Option B: revise C1 delivery to omit those guarantees. B contradicts the approved new-game/save and command-discovery behavior. No new subsystem or dependency is proposed.
2. **Satisfied end of the shared needs scale.** Option A (recommended): explicitly define `character.needs.recognition = 100` and `character.needs.intimacy = 100` as met. Option B: define met as 0. Source only initializes these two fields and range-checks/displays them; it does not establish either direction (§8). The nutrition furniture effect increases another shared need, which supports A by analogy, not proof. Praise RED with recognition 100 is conditional on this decision. Date/Intimacy behavior remains C2.
3. **A valid imported request in C1.** Option A (recommended): add only the new state value, plus fail-closed handling: `ANSWER_NOTICE` on `request` returns `WRONG_NOTICE` / `Request notices are not available yet.` and leaves bytes unchanged. Do not create, expire, accept or decline requests in C1. Option B: postpone allowing `request` until C2 (contradicts the full v16 shape in C1). Leaving today's generic else branch unchanged can promote a servant with a request to lifelong; the UI also labels it a lifelong offer. If A is approved, include a neutral C1 placeholder `Request notice` / `Request responses are not available yet.` in HouseholdNotice rather than offering the wrong choices; full request UI stays C3. Historical v14/v15 validators retain their old notice domain.
4. **History text schema absent from Decision 1.** Option A (recommended): add a validated `history` map to `npc-interaction.json`, keyed by the seven action ids, with the exact proposed text in §12. Store that text as the one `recent.kind` line and separately increment Decision 9 counter keys. This uses the existing extensible history format and existing fallback renderer. Option B: store `player.<action>` as recent kind and add a data-label lookup to the UI now; that expands C1 UI scope. This schema/copy addition needs acknowledgement because the binding Decision 1 object has no text field.
5. **Training in InteractionReport.** Option A (recommended): keep the approved `actions[].npcId: string` unchanged and report NPC-targeted log entries only; Player training stays visible in the existing `mansion.training` report. A training-only week omits `interactions`. Option B: widen report npcId to `string | null` and include training. Decision 2 explicitly uses null for training; Decision 8 explicitly requires string in the report. RED expectations below use A, pending disposition.
6. **Existing digest treatment.** Option A (recommended): preserve the four generator sample digest literals by asserting the exact new interaction object, then hashing the generated record with only `npc.interaction` removed. Preserve craft no-order digest literals by hashing the city with only `society.rulesetId` restored to `tile-society-15`; separately assert the live id is 16. The full new v16 bytes are checked by new tests/path-diff. Option B: change those digest literals; their new hashes cannot honestly be reported without running generation, which this turn forbids. No digest is regenerated in Step 0.

## Basis and execution limits

- Builder: **gpt-6.1-sol, xhigh**. Date: 2026-12-07, Asia/Bangkok.
- Inspected checkout: `C:/Users/Admin/.t3/worktrees/Build-Settlement/qa-g6-closeout-01`, detached HEAD `4f31c51572b889b0630cf0df0eef57ce7ff08d65`, tree `be983c000db1429967ddd187a25c2629ff3b284b`. `git status --short` was empty.
- Plan read fully: `binding-plan-5b7bae0.md`, SHA-256 `bd2d28fc44e9ad1857172ec7f0def7803f3e280198fbb2baca71e4834d651858`.
- Spec read fully: `binding-spec-75bee8f.md`, SHA-256 `385d59625d7e384cc9d880a9beb8618942f79f71d0e4f3f68b3f4e24115e2014`.
- AGENTS.md read fully, including Hard Laws, anti-loop §4 and evidence §6. Source is the primary evidence for this preflight. The `codebase-memory` skill was read; this task's explicit plain-file/git-only restriction takes precedence over its graph workflow. `superpowers:executing-plans` was read for the plan, but implementation, helper scripts and its later gates are not started in this Step 0-only turn.
- No product/test file edited; no branch/worktree switch or creation; no dependency install, test, build, server, commit, push, PR or merge. All test outcomes below are **predicted RED**, not observed test results. Main CI run `47749507414` and its 3,720 unit / 473 smoke / 154 architecture counts are supplied context, not rerun or independently verified here.
- Git/file reads succeeded for the substantive evidence. Incidental read-command errors were a nonexistent guessed `npc-world-session-save.ts`, a git path outside the repo, and Windows PowerShell's unsupported `Get-Date -AsUTC`; none was a product/test attempt or a repeated repair. No test repair iterations occurred.

Owner decisions carried verbatim from the brief/spec: “khi ép tỉ lệ thành công dựa trên mind và obedience hoặc các yếu tố nào liên quan đến cảm tính và tâm trí. Càng cao càng khó nhưng nếu như quan hệ giữa NPC và Player cao thì có thể tăng tỉ lệ thành công”; “Mind không ảnh hưởng”; “Slave và servant”; “Như trên + khóa cả tuần”; “Cố định 5, nguồn tăng làm sau (Recommended)”; “Dùng cả bảng (Recommended)”; “A. Chạy ngay (Recommended)”; “Duyệt P7-C”; “Duyệt, giao C1”. The spec also records “Sau P7-E (Recommended)” and “Ngay sau P7-DESC (Recommended)” for roadmap placement; no roadmap edit is in C1.

## 1. WorldNpc keys and order

| Location at inspected HEAD | Current text / fact | C1 result |
|---|---|---|
| `packages/core/src/world/npc.ts:19` | `WorldNpc { character; traits; postTileId; life; household }` | Append `interaction: NpcInteraction` after household. |
| `packages/core/src/world/npc.ts:65` | `hasWeeklyKeys(npc, ['character', 'traits', 'postTileId', 'life', 'household'])` | Exact current key set becomes `['character', 'traits', 'postTileId', 'life', 'household', 'interaction']`; validate interaction. Historical lists must retain their original key sets. |
| `packages/core/src/world/npc-generator.ts:140` | `return { npc: { character, traits, postTileId: null, life, household }, profile };` | Append a fresh `interaction` object last, consuming no random draws. |
| `packages/core/src/world/__tests__/npc-life.test.ts:86,94` | title `initializes generated live NPC records with household last...`; exact five-key array | title says interaction last; exact six-key array above; prove nested interaction isolation too. |
| `packages/core/src/world/__tests__/npc-generator.test.ts:23–28,61–66` | four sample hashes of the entire `{npc,profile}` result | §0.6: keep digest bytes, hash the exact old projection after checking the complete new interaction object. Prices, names, ages, origins, random stream and all old fields remain identical. |
| `packages/core/src/__tests__/helpers/npcs.ts:46–76,99` | fixtures obtain NPCs from `generateNpc`/`acquisitionNpc`; no manual WorldNpc key list | Source byte-identical; generated fixtures inherit the new last key. |
| `packages/persistence/src/session-records.ts:219` | historical lists: `['character','traits','postTileId','life']` or without life | Byte-identical for pre-household saves. Add a separate v15 old-shape path; do not apply the current six-key guard to historical rows. |
| `packages/simulation/src/__tests__/fixtures/p7a-path-diff.ts:40` | historical assertion `.at(-1) === 'life'` | Byte-identical archival tooling, not retargeted to v16. |

`hasWeeklyKeys` (`core/src/domain/canonical-state.ts:30–33`) checks a closed own-data-key **set**, not insertion order. Last-key order must be pinned on generator/upgrade output and exact serialized round trips; claiming that helper enforces order would be incorrect. Existing v15 fixture files and the golden have `npcs: []`, so they do not themselves pin a populated NPC order. New populated upgrade/codec tests must do so.

Exact default addition (compact JSON, after household):

```json
"interaction":{"weeksNeglected":0,"consentLocked":false,"forcedThisTerm":0,"orderedRest":false,"lastActionWeek":{}}
```

## 2. Household notice domain and all consumers

`core/src/world/npc-household.ts:16`: `notice: 'renewal' | 'lifelong' | null` → `'renewal' | 'lifelong' | 'request' | null`.

The shared validator functions are `isHistoricalNpcHousehold` at :35 and `isNpcHousehold` at :39; both call `validHousehold(raw, historical)` at :43. Current rules:

- :45: historical keys stop at `boughtWeek`; current adds `room`, `role`, `training`.
- :52: a non-guild source must be slave, contract null, **notice null**, lifelongAskWeek null.
- :54: a lifelong NPC must have contract null and **notice null**.
- :55: a servant may have only null / renewal / lifelong.

Proposed current v16 domain: slave null/request only; lifelong null/request only; servant null/renewal/lifelong/request. Historical v14 and source v15 retain today's stricter domain, so a v15 slave with renewal/request is not laundered by migration. Renewal/lifelong on a slave must fail through the portable codec and record reconstruction, even if hand-edited into otherwise valid JSON.

Consumers and their C1 treatment:

| Location | Current text / behavior | C1 treatment |
|---|---|---|
| `core/src/mansion/rules.ts:15–16` | `notice === 'renewal' || contract?.weeksLeft === 0` | Byte-identical. Request is not contract expiry and must not disable role/training by itself. |
| `simulation/src/household-week.ts:53–60` | unanswered renewal leaves; unanswered lifelong clears and stamps ask week | Preserve these branches; request behavior is C2. |
| same :69–83 | term end clears training and sets renewal; eligibility sets lifelong; truthy notice adds name to report | C1 does not add request generation/expiry. C2 must give renewal/lifelong priority and distinguish request reporting. |
| same :102–130 | allowed choices use `notice === 'renewal' ? ['renew','release'] : ['accept','decline']`; `accept` makes lifelong | Imported request currently falls into lifelong branch. §0.3 proposes a C1 fail-closed guard before this choice table. Existing error `NOTICE_CHOICE` for the two old notice kinds stays unchanged. |
| `simulation/src/mansion-command.ts:84` | Wife promotion clears `household.notice = null` | Byte-identical. |
| `simulation/src/character-life-observation.ts:124` | advertise ANSWER_NOTICE if `notice !== null` | Existing condition stays, but advertise NPC_ACTION as §10. A C1 request is read-only pending C2, with explicit refusal if dispatched. |
| `ui/src/HouseholdNotice.svelte:11–14,25–34` | every non-renewal notice gets lifelong title/accept/decline choices | §0.3 placeholder guard needed if requests are importable in C1. Full request controls remain C3. |
| `ui/src/CharacterLifeCharacters.svelte:59,72,107–110,127–132` | notice dispatch/error state and sheet/list notice snippet | Byte-identical; uses HouseholdNotice. |
| `ui/src/CharacterLifeCity.svelte:127` | shows notice control for resident when notice truthy | Byte-identical; uses HouseholdNotice. |
| `ui/src/CharacterProfile.svelte:19,82`, `NpcSheet.svelte:12,15,38` | pass/render notice snippet | Byte-identical. |
| `ui/src/report-letters.ts:240` | household names get label `Contract notice` | Byte-identical C1; request report is C2/C3, not added now. |
| `simulation/src/npc-acquisition.ts:87` | freezes `result.notices` | Byte-identical. |
| `core/src/world/npc-generator.ts:130` | generated notice null | Byte-identical value. |

Existing pins: `simulation/src/__tests__/household-week.test.ts:58–68` term-end notice arrays; :84–103 lifelong threshold/cooldown; :106–126 renew/accept/decline exact state; :147–156 exact `NOTICE_MISSING`/`NOTICE_CHOICE`; :163–179 two renewals beside crisis. `mansion-training.test.ts:101–124` pending renewal masks/clears training; `mansion-roles.test.ts:102–106,146–149` expiry clears role, preserves room; `mansion-intimate-roles.test.ts:45` Wife clears notice. Their existing old-kind expectations are byte-identical. The generator validation check at `core/world/__tests__/npc-generator.test.ts:113` uses `isNpcHousehold`; it has no dedicated slave-notice matrix. New tests supply that missing matrix rather than changing existing valid-slave expectations.

Additional notice fixtures/pins found by the final bounded test sweep also remain byte-identical: `simulation/__tests__/character-life-command.test.ts:47` null notice in the legacy oracle; `character-life-observation.test.ts:305–310` imported lifelong notice advertises ANSWER_NOTICE; `mansion-furniture.test.ts:179` positive-term renewal fixture; `mansion-needs-week.test.ts:177–187` pending-renewal departure; `ui/__tests__/mansion-furniture-view.test.ts:44` renewal training eligibility; `ui/__tests__/mansion-review-r1.test.ts:75–87` F9 trainee-count/option reason parity; `tests/e2e/household.spec.ts:22–64` exact renewal report rows, disabled reason `Plan next week to answer notices.`, Renew contract / Let her go labels, keyboard path and overflow at1280/1600. `tests/e2e/character-life-navigation.helpers.ts:676` snapshots notice DOM attributes; it gains no new request fixture in C1, so its expected existing notice output stays the same.

## 3. Player shape

- `core/src/character/types.ts:32`: `PlayerCharacter { character; profile; purse; needs }` → append `actions: PlayerActionLog` after needs.
- `core/src/character/validate.ts:92`: `keysOf(raw, ['character', 'profile', 'purse', 'needs'])` → append `'actions'` and require `isPlayerActionLog`.
- `core/src/character/session.ts:124`: construction ends `needs: createPlayerNeeds(startWeek)` → append `actions: { week: startWeek, entries: [], pending: null }`. This missing allowlist path is mandatory for factories to keep succeeding.
- `core/src/mansion/types.ts:18`, `mansion/invariants.ts:10–13`, `mansion/rules.ts:117–118`: PlayerNeeds remains `{lust, arousal, graceEndsWeek, trainingSkill}`. **Do not put actions inside needs.**
- `core/src/character/validate.ts:85`: historical player keys `{character,profile}` or `{character,profile,purse}` remain unchanged. A v15 preflight must accept exactly `{character,profile,purse,needs}` before adding actions, and reject already-present actions.
- `core/src/character/__tests__/validate.test.ts:26` manual `player()` fixture adds `actions: { week: 1, entries: [], pending: null }`; its tests use the new complete Player shape. `core/src/mansion/__tests__/shape.test.ts:22` exact PlayerNeeds value stays byte-identical.
- `persistence/src/__tests__/session-records.test.ts:76–80` strips `purse,needs` and household room/role/training to synthesize v12. It must also strip `actions` and `interaction`, or the historical fixture is no longer v12-shaped.
- `persistence/src/__tests__/upgrade-v14.test.ts:36–51,72–80` synthesizes v14 and reconstructs old bytes: strip actions and NPC interaction in both directions in addition to existing Mansion removals.

No existing direct `Object.keys(player)` pin was found in packages/tests. New tests explicitly assert `['character','profile','purse','needs','actions']`. The session top-level list `['city','outside','npcs','player','profiles']` stays unchanged (`character/validate.ts:112,125`, `simulation/__tests__/character-life-command.test.ts:123`). Factories, migration and End Week write the correct saved/next week. Decision2 does not specify cross-field equality between log.week and world.week; this preflight does not add that extra invariant or alter every historical test that manually changes world.week. Loading must preserve a valid stored log, never initialize or refill it.

## 4. Ruleset 16 and exact upgrade chain

Production literals (all `tile-society-15` → exact `tile-society-16`):

- `core/src/trial/society.ts:20` exported SOCIETY_RULESET.
- `core/src/data/tuning.json:204` society.rulesetId.
- `core/src/data/validate.ts:319` readonly literal type and :694 literal schema.

`persistence/src/session-records.ts:12–14` currently:

```ts
const historicalSocietyRuleset = /^tile-society-(0[1-9]|1[0-4])$/;
const historicalNpcLifeRuleset = /^tile-society-1[0-4]$/;
const historicalHouseholdRuleset = /^tile-society-1[234]$/;
```

Do **not** blindly widen all three and route v15 through the old no-Mansion/no-needs reader. Recommended exact treatment: retain these pre-v15 regex bytes, add explicit `V15_RULESET = 'tile-society-15'` dispatch with the v15 Mansion/needs/five-key-NPC shape. `usesDetachedItems` at :71 must include V15_RULESET. `isStoredCity` at :17–70 needs an explicit v15 shape branch including difficulty+mansion and v15 departure semantics; pre-v15 regex handling stays unchanged. Character row selection at :176–188 must select the matching historical shape. :195 acquisition proof must also be enforced by the upgrade's final current-state validation.

Current :202–204 calls `upgradeV14Session(state, city.world.week)` and returns it directly. `upgrade-v14.ts:44` writes **SOCIETY_RULESET**, and :89–118 validates against current readers. Merely bumping the constant skips the intended v15 intermediate and causes Player/NPC validation failures.

Exact logical chain to build, on detached captured data only:

1. v14 input: validate old v14 source keys/notices → existing Mansion conversion/room placement/PlayerNeeds addition → **v15-shaped intermediate with ruleset 15**, validated as v15 → v15 conversion below → final v16 validation. Existing public upgradeV14* entry points may continue returning current playable states, but must internally compose the two conversions; no v15 intermediate is returned as a falsely typed CharacterLifeSessionState.
2. v15 input: validate exact v15 source shape (including no existing interaction/actions and no request notices) → set city ruleset16 → append actions using saved week and training rule → append default interaction last per NPC → validate full v16 → return detached state, or null without altering source.
3. v16 input: validate current state directly; never reinitialize a present log. No import/reload refill.
4. Older versions: retain today's refusal/record-read semantics. No new v13-or-earlier migration.
5. Portable Character Life reader (`persistence/character-life-save.ts:35–44`), record reader (:202), UI raw-state preparation (`ui/character-life-session.ts:46`) and local-storage legacy read (:95–109) must all use the same chain. The local v15 upgrade must preserve the same no-write-until-explicit-save policy as v14; today's special case names only v14.
6. Existing city/world/NPC-world v14 upgrade exports must continue working in their existing formats. Their v15 counterparts need a ruleset-only city/world conversion and interaction addition for NPC-world. This motivates `world-session-save.ts`, `ui/world-session.ts` and `ui/world-npc-session.ts` additions in §15, rather than silently breaking lower-level checkpoints.

Generate ten new `persistence/src/__tests__/fixtures/society-v16/` files with the same basenames as v15: `new-game.json`, `life-new-game.json`, `life-5-weeks.json`, `life-demand-card.json`, `life-rebellion-last-week.json`, `life-laws.json`, `life-crime-death.json`, `life-crime-raid.json`, `life-crime-robbery.json`, `life-crime-wound.json`. All v1–v15 folders remain byte-identical. New v16 files use compact JSON, no trailing newline, identical source key order plus approved appended keys. The nine life files all have empty NPC arrays and null training. Actions weeks are 6 for life-5-weeks, 4 for life-laws, 1 for the other seven. City-only new-game gains no player/NPC fields. See the JSON inventory for each source hash and exact byte operation.

## 5. Golden and path-diff

- Golden: `packages/simulation/src/__tests__/fixtures/catalog-golden.json`; observed file SHA-256 **`2c3283692ee64aa66910c6687050f24e6fa5dc7c9b7e30b1f33069f83d42fbf1`**.
- `catalog-golden.test.ts:7–13`: seeds `[0,42,20261028]`, full result equals fixture; crimeEvents >0, crisisReports60, outsideReports60. :15–34 has an existing +1 Hospital-upkeep mutation detector. Keep all those expectations and existing 20,000 ms timeout unchanged.
- `fixtures/make-catalog-golden.ts:7–8,44–62`: 60 weeks; serialization; generator uses `flag: 'wx'`. No generation done here. Later generation must use the authorized haven-run runner, preserve the old fixture for path-diff, and regenerate only once after shape work.
- Existing Mansion proof `fixtures/mansion-r1-path-diff.ts:6–10,21–52,65–85` compares base `8d37d16ca24420987e6b1294257da13bcdefb5a2`, v14→v15, restores only Mansion additions, then demands exact old JSON bytes; keep this historical tool byte-identical.
- New `fixtures/p7c-path-diff.ts`/`.txt`: base **4f31c51572b889b0630cf0df0eef57ce7ff08d65**; compare old golden and all ten v15 source files to new golden/v16 files. Allowed paths only envelope ruleset id, `state.city.society.rulesetId` (city-only `state.society.rulesetId`), `state.player.actions`, `state.npcs[i].interaction`. Require last-key order and exact defaults, restore old fields, and compare complete serialized strings. All summary counts, old NPC fields, needs, purse, city economy and report bytes remain equal. Golden has no NPCs and final world week61, so only two id replacements and appended `actions:{week:61,entries:[],pending:null}` inside each saved session change.
- New digest is intentionally unmeasured; the exact after-byte transform is specified, not a fabricated hash. §14/JSON inventory uses this deterministic transform as its after-bytes contract.

## 6. Active city posts and forecast parity

`core/src/mansion/rules.ts:24–25`: `return npc.postTileId !== null && npcTrainingSkill(npc) === null;` → add `&& !npc.interaction.orderedRest`. The saved post remains reserved; the flag suppresses this week's effect only.

Direct callers found in the whole packages scope:

1. `simulation/src/npc-life-week.ts:24`: false selects `-P7A_TRIAL.stressRest` (shipped 5) instead of work4/halved2. Extra orderRest relief comes later in C1 interaction-week; do not alter this existing work/rest rule.
2. `core/src/trial/items.ts:192`: false omits the NPC from postSkills and postTraits, so equipped-item and base skill post bonuses disappear for that week.
3. **Additional caller** `simulation/src/workshop-operation.ts:15`: its array-of-NPC context also filters with the same helper and `life.working`; false omits skill/trait post bonuses. This is needed for panel vs End Week parity.
4. `ui/src/items-view.ts:115`: false makes the active posted NPC lookup absent; quote uses base/default skill and no post traits.

Indirect forecasts: `ui/src/society-view.ts:104–107,157–174` obtains paid-wage opening then buildItemWeekContext for workshop/storage and Order forecasts; `ui/src/mansion-projection.ts:10–16` obtains the same wage opening, Mansion terms, stress penalty, levy/donation and buildItemWeekContext before runTileTrialWeek. `items-view.ts` receives either the helper-filtered NPC context or shared workshop resolver. These paths already share the relevant post inputs with `character-life-command.ts:65–76`; no forecast product edit is required for orderedRest. The necessary future check is to run them against the **same imported and wage-adjusted opening state**, and compare quotes with End Week. This is source-confirmed alignment, not a runtime PASS.

Mansion roles/training (`core/mansion/effects.ts:129–178,228`, `mansion/furniture.ts:73–76,101,136–139`, `simulation/mansion-week.ts:21–22,54–58`) use role/training helpers, not npcCityPostActive. They remain active under orderedRest, as spec §15.12 requires. No suppression of Mansion work/training is added.

## 7. Player training and logs

`simulation/src/mansion-command.ts:42–50`: validate npcId/skill → find NPC or Player → trainingRefusal → write household.training or `next.player.needs.trainingSkill = skill`. On Player transition null→a skill, check a free point before mutation and append `{seq: <next contiguous seq>,action:'training',npcId:null,outcome:'done'}`. Replacing a non-null skill costs no second point. Clearing skill removes no existing entries. Clear→rejoin is another null→skill join and costs another point, as Decision4 says.

All production writes/clear paths to **Player** trainingSkill: factory `core/mansion/rules.ts:118` initializes null; `mansion-command.ts:50` writes a supplied skill or null. `simulation/mansion-week.ts:52` replaces needs with the `needsWeek` result, which spreads the old needs (`core/mansion/needs.ts:57`) and preserves trainingSkill. There is no automatic Player clear at unpaid upkeep or contract end. NPC clears are separate: `mansion-command.ts:25` home move; `world-npc.ts` home move; `household-week.ts:70,117` term end/answer. They do not refund Player points.

At the C1 interaction-week step reset the log to the incremented `next.city.world.week`, entries empty or exactly `[{seq:0,action:'training',npcId:null,outcome:'done'}]` if Player still trains, pending null. NEXT_WEEK does not spend again. `upgrade-v15.ts` uses saved week and adds that same seq0 entry for existing Player training. Training gains remain in Mansion week with no change to paid/unpaid behavior.

Existing tests: `simulation/__tests__/mansion-training.test.ts:23–30` capacity/replace/clear; :32–43 all five skill gains/caps/repeated weeks; :46–62 Hall one-week post suppression; :64–76 unpaid upkeep; :78–88 command payload taxonomy; :89–99 over-limit/no-Yard real-codec imports; :101–111 imported positive-term renewal; :113–125 home/term clear; :126–143 release/sell/notice departure. Existing expected skills, cap2/4/6, no-refund clear behavior and report rows remain unchanged. The full state now carries the log. `ui/__tests__/mansion-furniture-view.test.ts:40–49` and `tests/e2e/mansion-furniture.spec.ts:49–78` cover Player selection/clear; :71 constructs training directly. Do not silently invent a log when importing a valid current hand-authored training state; old v15 migration alone supplies the missing log.

`ui/src/mansion-view.ts:61` currently says `Trains until changed or cleared. Uses no action.` This must become `Trains until changed or cleared. Costs 1 action each week.` if C1 ships the point cost. Full action counter/buttons remain C3; this small existing copy correction is listed outside allowlist.

## 8. Needs scale — unresolved by today's specific code

`core/src/domain/character.ts:38–39` gives 0–100 comments only; :106–107 initializes recognition50/intimacy40; :111–112 calls checkRange. `core/src/domain/gamestate.ts:12–13` lists the keys; `world/npc.ts:42` validates range; `ui/src/CharacterProfile.svelte:67` only displays raw values. Whole-scope reads found no increment/decrement, comparison or consumption of either field in current core/simulation. `mansion/needs.ts` manages a different PlayerNeeds type (lust/arousal), not these shared needs. `core/mansion/furniture.ts:169` increases nutrition for relief, supporting high-is-met for the common scale by analogy. There is no code evidence proving 0 or 100 for recognition/intimacy themselves. **Do not assert the requested scale conclusion as established.** §0.2 asks for explicit selection; proposed tests set recognition100 on Praise.

## 9. Gift items

- `core/src/trial/items.ts:11,17–18,35,42–44`: Rarity ids exactly common/rare/epic/legendary; `ItemInstance {id:number;defId:string}`; storage is `{item:ItemInstance;expiresWeek:number}[]`.
- Instance id is a positive safe integer below nextItemId, globally unique across collections (:94–101); storage order is ascending instance id (:111–117). Gift uses **itemId**, not definition id or storage index, and rarity comes from `ITEM_CATALOG[entry.item.defId].rarity`.
- Shipped fixtures for rarity tests: common-ring / rare-necklace / epic-top / wardens-oath (legendary; data/items.json:204–214). Effects exact +2/+4/+6/+8 affection.
- Storage expiry is an absolute week; returnEquippedToStorage :73–82 uses `week + ITEM_TRIAL.storageWeeks` and all-or-nothing capacity on a clone. It **adds** storage, not removes one gift. `simulation/item-command.ts:99–100` locally does findIndex by item.id, receives, then splice1; no exported single-storage-removal helper exists. Interaction command should validate every prerequisite first, then clone state and splice exactly one found entry. `simulation/tile-trial-week.ts:198–199` reports entries whose `expiresWeek <= week` and retains only `expiresWeek > week`. New crafted storage uses the same absolute policy (`craft-week.ts:30–32`). C1 must not alter expiry rules or treat a not-yet-removed entry as absent solely from its date without an approved rule.
- Gift codes from Decision4: UNKNOWN_NPC, NO_ACTION_POINTS, REFUSAL_OPEN, NO_ITEM, BAD_PART, STALE_COMMAND, plus standard INVALID_COMMAND/FORBIDDEN/INVALID_STATE for the dispatcher boundary. `NO_ITEM` applies to a stale/missing storage id even if a matching definition exists in inventory/equipped. Do not reuse existing item-command's `ITEM_UNKNOWN` code.

## 10. Command routing and discovery

`simulation/src/character-life-command.ts:14–16` union gains `'NPC_ACTION'`. :27–32 already requires plain own data fields using hasWeeklyKeys(raw,Object.keys(raw)); :35–49 routes family handlers; route NPC_ACTION before the legacy supported-action list :52–54. New handler checks exact required keys `['type','expectedRevision','npcId','action']` plus only optional own `itemId` and `part`; gift requires an integer storage id; non-intimacy supplied part fails BAD_PART. Unknown/extra/getter/symbol/prototype/sparse payloads must be refused before effects. Keep expectedRevision mandatory and Planning checks, and final output validation/all-or-nothing behavior. C1 supports only talk/gift/praise/discipline/orderRest; C2 date/intimacy/refusal execution is not added now.

`character-life-observation.ts:113–124` currently ends optional RELEASE_NPC and ANSWER_NOTICE. Proposed addition: append NPC_ACTION in Planning when at least one owned NPC exists, before ANSWER_NOTICE. C1 no ANSWER_REFUSAL advertisement. In Report actionTypes remains `['NEXT_WEEK']` (plus existing crisis option). `simulation/__tests__/character-life-observation.test.ts:114` planningActions ends `'RELEASE_NPC'` → append `'NPC_ACTION'`; :239,308,353 depend on that array; :287,310,341 report arrays stay identical. The top-level observation keys stay identical. This production observation file is missing from allowlist.

## 11. End Week and report shape

`character-life-command.ts:113–121` runs NPC life then household. After assigning householdWeek.npcs and filtering departed profiles/equipment (:122–126), insert the C1 interaction step before later reporting/Mansion/levy, using the incremented city week for next log and report.week for the actions just completed. This ensures departed ids are known; action history/report should preserve the week's recorded outcomes even if its NPC departed, without recreating that NPC.

Order: wages/opening item context → city tick → NPC life → household and departures → **C1 orderRest relief/reset + interaction action report + next log** → Mansion week/needs/training → purse/robbery → acquisition. C2 adds the other Decision6 steps later. Reset must see current Player training, which Mansion week preserves; do not reset at NEXT_WEEK or per UI render.

`core/src/trial/types.ts:59–63` adds optional `interactions?: Readonly<InteractionReport>`; Decision8 exact shape is `{actions: [{npcId,action,outcome}],requests:[],expired:[]}` in C1. Exclude seq from report. Under proposed §0.5, exclude training-only null-target rows. When arrays contain no NPC actions, do not assign an own interactions property at all (neither undefined nor empty object).

Report source is frozen (`tile-trial-week.ts:170–171`). Character Life already wraps report via frozen spreads (`character-life-command.ts:117,134–145,156`). New rows, actions array, requests, expired, interaction report and outer report must be frozen, using a new wrapper rather than mutating an already-frozen outer report. No-action weeks preserve report bytes.

The only explicit key-set checker found is **VisibleReport**, not raw TileTrialReport: `simulation/__tests__/character-life-observation.test.ts:44–61` pins reportKeys and optional goodsStock/immigration/household/purse. `character-life-observation.ts:77–94` intentionally projects a subset and currently omits Mansion/items/npcLife too. Keep this projection's keys unchanged in C1; no claim that it already exposes the new report. Raw reports have full-value comparisons in `character-life-command.test.ts:59,122`, the catalog golden, report parity/digest tests. Update only the legacy oracle's next Player log at `character-life-command.test.ts:38` for END_WEEK to `{week:next.city.world.week,entries:[],pending:null}`; other expected report values remain byte-identical. New interaction tests explicitly pin raw report keys as old keys plus interactions only when nonempty.

## 12. History counters and copy

`simulation/src/npc-life-week.ts:8–14` recordNpcLifeEvent increments a safe-integer counter, throws exact `NPC history counter overflow.`, appends `{week,kind}`, caps to `P7A_TRIAL.recentCap` (20 from `data/npc-life.json:71`). Its EventKind union :4 only permits post-assigned/post-cleared/exhausted/recovered/birthday. C1 can use the same small algorithm in the new interaction module without widening the old helper or double-appending a recent line per counter.

Existing history text is **UI code**, `ui/src/npc-sheet-view.ts:9–16,23–26`: eventLabels, groups, fallback `title(kind.replaceAll('-', ' '))`; :38–53 groups counters and renders newest recent first. No existing interaction text map is present. Under §0.4 A, add these exact data strings (English, non-graphic):

| action | history text / stored recent kind |
|---|---|
| talk | `You talked with her.` |
| gift | `You gave her a gift.` |
| date | `You spent time together at the Tavern.` |
| intimacy | `You shared a private moment.` |
| praise | `You praised her.` |
| discipline | `You disciplined her.` |
| orderRest | `You ordered her to rest.` |

Counter keys Decision9: `player.talk`, `player.gift`, `player.date`, `player.intimacy`, `player.praise`, `player.discipline`, `player.orderRest`; C2 additionally `withPlayer.hand`, `.mouth`, `.breast`, `.vagina`, `.ass`, and `forcedByPlayer`. One counter increment per done/forced action; failed/refused attempts do not get a done-action counter. One recent line per completed action even if multiple counters increment. C1 tests cover five implemented action keys, saturation/overflow, and cap20. Training has no NPC recent event. The future data map choice remains pending; do not call these strings approved owner copy.

## 13. Size and speed

- `simulation/__tests__/npc-homes.test.ts:222–235`: 100 NPCs, 20 recent entries each, complete portable+record round trip, exact bytes, ≤1048576 bytes.
- `simulation/__tests__/npc-acquisition.test.ts:119–134`: 100 NPCs, 12 offers, 2 lots, full histories; ≤1_048_576; portable and detached rows exact round trip. Extend coverage with interaction records and a five-entry Player log; retain thresholds and full prior assertions.
- Exact compact default NPC property including leading comma is `,"interaction":{"weeksNeglected":0,"consentLocked":false,"forcedThisTerm":0,"orderedRest":false,"lastActionWeek":{}}` (**116 UTF-8 bytes**, ASCII). Thus defaults add 11,600 bytes for100 NPCs, plus the single Player log. A week1 empty log property adds49 bytes; larger week/counters/action maps add digit/key lengths. No unbounded NPC log is added; lastActionWeek has at most7 keys, recent remains20. Full-size/max-counter measurements must be recorded later, not estimated as measured output.
- Existing `simulation/__tests__/npc-life-week.test.ts:239–246` is titled `advances 100 adult NPCs deterministically across 60 weekly steps`; it runs runNpcLifeWeek only and has **no timer or 50ms assertion**. `end-week-checks.test.ts:36–42` pins validation calls `[2,1,0,0]`, :92–107 pins clone count15. No tracked tick-budget measurement test/tool was found in packages/tests/scripts. The only tracked performance.now uses found are UI build timing, unrelated to ticks.
- Add a real 100-NPC complete END_WEEK×60 test/measurement to the new interaction tests (or a new test file), measuring individual command duration and asserting every measured tick <50ms, retaining full deterministic replay assertions. Use funded long-term fixtures, prevent unrelated crisis/robbery interruption through normal setup/commands, and record per-run data through the existing haven-run mechanism. No per-test timeout change is proposed. Do not label the current determinism test a passing speed test. Keep clone15 and validation-count pins: interaction handling should operate on already-detached state; any need to increase copies is a new HOLD finding, not an automatic pin change.

## 14. Existing expectation / literal / fixture inventory

The machine-readable companion is `STEP0-byte-inventory.json`. All after-text below is proposed implementation content; no repository bytes changed in Step0. The ruleset replacement token is exact `'tile-society-15'` → `'tile-society-16'` (same quoting as source).

### Current-version expectations that change

| File relative to packages | Lines | Before → after |
|---|---|---|
| `core/src/mansion/__tests__/shape.test.ts` | 12,14,27,49,65 | current v15 title/id → v16; PlayerNeeds exact object at22 unchanged |
| `core/src/trial/__tests__/crime.test.ts` | 7 | partial society object containing id15,standing50,fallCause null → exact selected tuple `[rulesetId,standing,crisis.fallCause]` equals `['tile-society-16',50,null]` |
| `core/src/trial/__tests__/crisis.test.ts` | 6 | id15 → id16 |
| `core/src/trial/__tests__/items.test.ts` | 9 | id15 → id16 |
| `core/src/trial/__tests__/law.test.ts` | 12 | id15 → id16 |
| `core/src/trial/__tests__/order.test.ts` | 33 | id15 → id16 |
| `core/src/trial/__tests__/outside.test.ts` | 21 | id15 → id16 |
| `core/src/trial/__tests__/society-p7b.test.ts` | 92 | `[id15,id15]` → `[id16,id16]` |
| `core/src/trial/__tests__/society.test.ts` | 8 | exact society object id15 → id16 only |
| `core/src/world/__tests__/session.test.ts` | 32 | WORLD_SESSION_CITY_RULESET id15 → id16 |
| `core/src/world/__tests__/npc-life.test.ts` | 86,94 | household-last title and five-key array → interaction-last/six keys (§1) |
| `core/src/world/__tests__/npc-generator.test.ts` | 66 | `sha(generated)` → `sha(oldProjection)`; exact full default asserted first; digest literal bytes unchanged (§0.6) |
| `core/src/character/__tests__/validate.test.ts` | 26 | manual Player fixture has four keys → append exact week1 actions |
| `persistence/src/__tests__/character-life-save.test.ts` | 19,93 | current envelope id15 → id16; retain full known diagnostics (replace touched partial envelope pin with exact selected envelope fields) |
| `persistence/src/__tests__/items-rebuild-order.test.ts` | 59 | hand-built CURRENT envelope id15 → id16; invalid-state code remains exact |
| `persistence/src/__tests__/npc-life-records.test.ts` | 64–70,81 | current path society-v15→society-v16; current id15→id16; compare filenames to v15; historical v12 hash at61 byte-identical |
| `persistence/src/__tests__/session-records.test.ts` | 15,25,76–80 | upgrade branch recognizes v14 OR v15; current byte branch v15→v16; historical stripping includes new keys; staging id15 at45 can remain because detached v15 remains supported |
| `persistence/src/__tests__/society-new-game-fixture.test.ts` | 8,9,12,25,26,30,31,37,38 | all current fixture URLs society-v15→society-v16; current envelope ids→16; current-version titles→v16; all other expected fields unchanged |
| `persistence/src/__tests__/society-v9-fixture.test.ts` | 7 | `uses ruleset 15` and id15→`uses ruleset 16`/id16 |
| `persistence/src/__tests__/upgrade-v14.test.ts` | 13,18,29,36–51,72–80,103 | public result15→16; v14 fixture synthesis/restore strips actions+interaction; damaged-current fixture path→v16 so INVALID_SAVE_STATE classification remains meaningful |
| `simulation/src/__tests__/household-week.test.ts` | 31 | exported current id15→16 |
| `simulation/src/__tests__/npc-homes.test.ts` | 118,160 | current pair `[15,15]`→`[16,16]`, fractional-current title v15→v16; threshold1MiB unchanged |
| `simulation/src/__tests__/smithy-data.test.ts` | 22 | current id15→16 |
| `simulation/src/__tests__/character-life-command.test.ts` | 38–59 | legacy oracle adds next-week empty Player log on END_WEEK; report bytes unchanged |
| `simulation/src/__tests__/character-life-observation.test.ts` | 114 | planningActions append NPC_ACTION before optional ANSWER_NOTICE; uses at239,308,353 inherit it; report arrays unchanged |
| `simulation/src/__tests__/craft-week.test.ts` | 41 | hash raw city→hash city with only id restored15; separately assert actual id16; all12 digest literals unchanged |
| `ui/src/__tests__/v14-load.test.ts` | 21,65,83,93,110,127 | current id/result→16; backup/current-source URLs at93,110,127→v16. Synthetic v14 detached source at37 stays v15. Existing v14 failure policies stay exact. |
| `ui/src/__tests__/v14-load.test.ts` | 126–128 | existing `v15 missing city` race case remains historical v15; add a separate v16 damaged-current case instead of renaming away compatibility coverage |
| `ui/src/__tests__/world-session.test.ts` | 95 | CURRENT World envelope id15→16 |
| `tests/e2e/mansion-rooms.spec.ts` | 74,169,191,347 | current result id15→16 |
| same | 77,80,310 | damaged-current title/file and backup→v16. Keep existing legacy v15/race inputs; add current-v16 counterpart rather than remove v15 cases |
| `tests/e2e/society.spec.ts` | 17 | current id15→16 |
| `tests/e2e/tile-save.spec.ts` | 12 | envelope expected id15→16; exact selected `{format,schemaVersion,cityRulesetId,phase,week}` values with week3 |
| `tests/e2e/world-session.spec.ts` | 23 | exported current id15→16; all other world assertions unchanged |

Current ruleset production paths are in §4; schema/player/NPC production texts are §§1–3. Non-version behavioral edits and new test data are fully enumerated in §§6–12 and16. Existing manual week edits in tests must not cause automatic action-point resets. Any further existing test change discovered during implementation must be added here with its exact diff before editing; none is implicitly approved by this inventory.

### Existing references intentionally byte-identical

- `persistence/__tests__/item-records.test.ts:34` v15 life fixture reads: keep as migration coverage; decoded v16 state is then compared with itself/round-tripped, not raw v15 bytes.
- `persistence/__tests__/money-save.test.ts:28` staged id15: retain supported detached-v15 item extraction for old records.
- Functional fixture consumers keep v15 source files and exercise the real upgrade: `simulation/__tests__/crime-fixtures.test.ts:9`, `crisis-fixtures.test.ts:7`, `law-fixture.test.ts:27`, `law-week.test.ts:88`, `lord-health.test.ts:32`, `mansion-intimate-roles.test.ts:201`; `ui/__tests__/character-life-session.test.ts:14`; e2e `crime.spec.ts:9`, `crisis.spec.ts:9`, `garrison.spec.ts:22`, `items.spec.ts:134`, `laws.spec.ts:24`, `ledger.spec.ts:11`, `storage.spec.ts:14`, `title.spec.ts:149,185`.
- `fixtures/mansion-r1-path-diff.ts:10,26,32` v15 literals are historical proof and stay unchanged; all previous path-diff files/text stay byte-identical.
- Historical fixture folders society-v1 through society-v15 stay byte-identical, including ten v15 hashes in JSON. New current fixtures are v16 only.
- `mansion-training.test.ts` current skill/report/capacity expectations; `tests/e2e/mansion-furniture.spec.ts:78` clear expected full state: byte-identical form (spread `s.player` already carries actions, with no refund). Existing no-action report keys, all existing report digests, all catalog data hashes, the v12 fixture hash `f21b183ab20596596c19357e620213b295bebd539e0ae19fa1f96652c78b8255`, and generator sample digests stay unchanged under §0.6.
- `end-week-checks.test.ts:36–42,92–107` validation counts `[2,1,0,0]` and clone count15 stay. No blanket snapshot/digest regeneration or assertion relaxation.

## 15. Paths outside the PR C1 allowlist

Approve these explicitly at Step0 before implementation (LAW-01). Existing test edits are allowed only after this inventory is accepted.

| Product path | Reason / minimum change |
|---|---|
| `packages/core/src/character/session.ts:124` | Construct required actions on new Player; otherwise factories fail new validator. |
| `packages/persistence/src/character-life-save.ts:4,35–44` | Portable v15 read and v14→v15→v16 chain, preserving error taxonomy and source bytes. |
| `packages/persistence/src/upgrade-v14.ts:44,85–118` | Real intermediate v15 conversion and composable validation; preserve public v14 upgrade APIs and room placement. |
| `packages/persistence/src/index.ts:9` | Export v15 helpers/constants for codec/UI callers and new tests. |
| `packages/persistence/src/world-session-save.ts:3,63–70` | Maintain existing World format upgrade support for v14 and add ruleset-only v15→16. |
| `packages/ui/src/character-life-session.ts:2,46,67–105` | Raw v15 preparation and no-write-until-save migration policy for local legacy storage; share the same upgrade path. |
| `packages/ui/src/world-session.ts:2,11` | Prepare old v15 raw World states without changing format. |
| `packages/ui/src/world-npc-session.ts:2,12` | Prepare old v15 raw NPC-world states and append interaction, preserving format. |
| `packages/simulation/src/character-life-observation.ts:113–124` | Advertise newly supported NPC_ACTION in Planning. |
| `packages/ui/src/mansion-view.ts:61` | Correct the existing false `Uses no action.` claim once Player training costs1. |
| `packages/simulation/src/household-week.ts:109–110` | Conditional §0.3: fail closed on imported request until C2; no request effects implemented. |
| `packages/ui/src/HouseholdNotice.svelte:12–14,27` | Conditional §0.3: imported request cannot be mislabeled or offered lifelong promotion. Full request panel stays C3. |

No edit required to forecast callers, NPC-life work stress, Mansion effects, package.json, lockfile, architecture rules, runner or CI. New/history helper should stay inside C1's new interaction files; no generic subsystem is proposed. A future need for any further product file is a new scope item, not implied approval.

## 16. Exact RED brief for Claude dry-run

No tests below have been written or run. Names and expectations are the proposed first RED contract. Use exact equality and complete failure objects; capture thrown Error and compare class/name/full message separately. Never use a string-argument toThrow, stringContaining, message regex or partial toMatchObject for known results. `serializeCharacterLifeSave` before/after must have identical successful text for every refused command; also compare JSON.stringify(input) when serialization intentionally fails.

### C1.1 — data and state

**File:** `packages/core/src/interaction/__tests__/npc-interaction-data.test.ts` (new).

1. `pins every shipped NPC_INTERACTION value and freezes nested data`: deep-equal the entire Decision1 object reproduced in the JSON companion, including all seven actions, every consent/force/request/jealousy/trait number, markerTRIAL, hobby match tavern:music, action budget5/max12. If §0.4 approved, also exact history strings §12. Recursive Object.isFrozen true; mutation of a cloned value must not affect catalog. **Base RED:** NPC_INTERACTION export/data file absent; explicit `toBeDefined()` / exported function checks fail before accessing it, not an unexplained import-compile failure.
2. `reports exact diagnostics for malformed interaction catalog fields`: start from shipped JSON for every row; mutate one path. Minimum fixed diagnostic cases: `marker='LIVE'` → `npc-interaction.json#marker: expected TRIAL`; `actionPointsPerWeek=0` → `npc-interaction.json#actionPointsPerWeek: expected integer > 0`; `actionPointsMax=4` with budget5 → `npc-interaction.json#actionPointsMax: expected integer >= actionPointsPerWeek`; `actions.gift.affectionByRarity.common=2.5` → `npc-interaction.json#actions.gift.affectionByRarity.common: expected integer >= 0`; `actions.orderRest.stress=1` → `npc-interaction.json#actions.orderRest.stress: expected integer <= 0`; `traits.tenderness.kindMultiplier=NaN` → `npc-interaction.json#traits.tenderness.kindMultiplier: expected finite number >= 0`; `consent.clamp=[95,5]` → `npc-interaction.json#consent.clamp: expected ascending integer bounds in [0, 100]`; unknown root key → `npc-interaction.json#: unexpected key extra`. Additional rows for every field/category are specified by the JSON diagnostic matrix (including missing keys/arrays/ids). These diagnostic strings are a proposed new validator API, not existing code text. **Base RED:** validateNpcInteraction absent.
3. `mutation probe catches a wrong diagnostic path and a changed shipped numeric value`: inject a wrapper that reports the common-rarity failure under `actions.talk.trust`, and separately modify the cloned shipped talk familiarity3→4. The diagnostic/pin checker must reject each exact mismatch; do not pass this by checking only Error class. Run actual mutation probe through haven-run later; record mutation output/removal, not only this design. **Base RED:** checker depends on missing validator/catalog.
4. `new game appends a week-one Player log and generated NPC interaction last`: new game42 Player Object.keys exactly `[character,profile,purse,needs,actions]`; actions exactly `{week:1,entries:[],pending:null}`; generated guild/auction/slave NPC Object.keys exactly six-key list §1 and exact empty interaction; mutate first.lastActionWeek.talk=1 and first.weeksNeglected=1, second remains exact default. **Base RED:** actions/interaction absent, key arrays five/four.
5. `validates contiguous five-entry logs and matching pending refusal`: valid empty log, five seq0–4 talk/done rows, and a last refused date seq0 with matching pending date/partnull. Invalid cases individually: six seq0–5 entries; seq gap `[0,2]`; first seq1; duplicate seq; pending without entries; pending.seq mismatch; last outcome done with pending; unknown action/outcome; non-integer/negative week or counter; extra keys; sparse arrays/accessor/symbol data. For each expect exact boolean; default NpcInteraction true, negative/fractional/nonfinite counters false, unknown lastActionWeek key false, known7 action ids/nonnegative integer values true. **Base RED:** both invariant exports absent.
6. `allows request for every current status but rejects slave renewal through real imports`: acquire real proven slave/servant/lifelong fixtures, export valid current envelope, edit only notice. null/request true for all; slave renewal/lifelong false; lifelong renewal/lifelong false; servant renewal/lifelong true. Invalid current portable import exact `{success:false,error:{code:'INVALID_SAVE_STATE',message:'Checkpoint must contain a valid complete Character Life session in Planning.'}}`; stored reconstruction throws StoreRecordError with exact NPC ref and unchanged input rows. Historical helper continues rejecting request. **Base RED:** current request rejected; slave renewal rejection is a baseline control that already holds.

**File:** `packages/persistence/src/__tests__/upgrade-v15.test.ts` (new).

7. `upgrades each v15 fixture to v16 with only version and appended interaction fields`: all9 life source files; call real deserializeCharacterLifeSave, assert id16, saved week, empty actions; compare complete serialized v16 output with exact transform in JSON inventory. Strip only appended fields/revert ids and demand byte-identical old text. Assert old source unchanged. New city-only counterpart uses its actual existing upgrade/reader surface. **Base RED:** old v15 loads as current15 and contains no additions; new upgradeV15Session export absent.
8. `preserves a trained Player and reserves exactly one point when upgrading v15`: valid v15 fixture with Training Yard level1, trainingSkill management, saved week6; expected actions exactly `{week:6,entries:[{seq:0,action:'training',npcId:null,outcome:'done'}],pending:null}`, points4; all old fields same, purse/needs untouched. **Base RED:** no action log / missing upgrade export.
9. `chains v14 Mansion conversion into v15 interaction conversion for portable and detached saves`: real v14 fixtures, plus occupied v14 fixture; portable and recordsToSession outputs exactly equal; id16, Player needs grace savedWeek+8, interaction defaults, log savedWeek; room placements match existing v14 tests; source rows/text unchanged. Invalid old source exact INCOMPATIBLE_SAVE old-message and no source writes; pre-v14 still refused. **Base RED:** result15 and new fields absent.
10. `refuses forged v15 fields and invalid current logs without repairing or refilling`: import actual v15 with existing actions/interaction, slave renewal and missing old fields → migration null / exact INCOMPATIBLE_SAVE old-message; real current codec mutations six entries/gap/pending mismatch → exact INVALID_SAVE_STATE object above. For all compare source/store bytes. Valid spent five-entry v16 export→load→records→export byte-identical and points0. **Base RED:** v16 unsupported (INCOMPATIBLE_SAVE instead of required current validation), missing invariants.
11. `round-trips 100 NPCs with full histories and interaction state within one MiB`: reuse two existing fixtures in §13, add defaults and bounded nonzero interaction counters/maps, full20 history plus five Player entries. Portable bytes equal after load and record reconstruction; ≤1048576 remains. Also compare exact default added fragment116 bytes per NPC; all old fields project byte-identically. **Base RED:** missing fields/exports; the existing size threshold alone may pass on base and is a control, not claimed RED.

### C1.2 — simple actions

**File:** `packages/simulation/src/__tests__/npc-interaction-simple.test.ts` (new).

Fixture contract: use proven acquired NPC(s), hall estate-2, term100, no expiring notice, no training, household preference privacy strength0/flaw impatient strength0 unless changed by a row, life mind50/stress50, relationship familiarity/trust/affection/respect/fear/resentment50, obedience50, recognition40. Keep other actual generated fields fixed. All commands use current expectedRevision. Before each refused command serialize through the real codec; compare complete bytes afterwards. Predicted base refusal for NPC_ACTION is exact `{success:false,error:{code:'UNSUPPORTED_ACTION',message:'This action is not supported in Character Life.'}}`.

12. `Talk spends one point and changes exactly familiarity3 trust2`: full expected next clone with familiarity53/trust52, revision+1, seq0 talk/done/npcId, lastActionWeek.talk=currentWeek, counter player.talk1 and exactly one data recent line. Other stats unchanged; points4. Five consecutive talks on same NPC succeed, seq0–4, familiarity65/trust60, points0. **Base RED:** unsupported command.
13. `Gift consumes exactly the selected single storage item at each shipped rarity`: one instance id1/nextItemId2, expiry4, each common-ring/rare-necklace/epic-top/wardens-oath; affection52/54/56/58; storage[], nextItemId2 unchanged; other collections unchanged; player.gift1. Include multiple entries of same defId and ensure selected id only is removed. Retry stale id with refreshed revision exact `{success:false,error:{code:'NO_ITEM',message:'Select an item in storage.'}}`; bytes unchanged. **Base RED:** unsupported action; no storage consumption. New message is proposed contract.
14. `Praise meets recognition and applies respect3 mind-2`: respect53, mind48, recognition100 (conditional §0.2); full next clone/log/history equality. **Base RED:** unsupported action.
15. `Discipline changes fear5 resentment4 obedience3 mind2`: relationship fear55, resentment54, obedience53, life mind52; full next clone, other emotions unchanged; counter player.discipline1; action spends point. **Base RED:** unsupported action. Directed relationship fear is the proposed field mapping; no unapproved duplicate change to character.emotions.fear.
16. `clamps every affected stat at both legal endpoints`: initialize positive-target stats99 and negative-target mind1; Talk→familiarity100/trust100; Gift→affection100 for all four rarities; Praise→respect100/mind0/recognition100; Discipline fear/resentment/obedience/mind→100. The complementary low-input rows are Talk0→[3,2]; Gift affection0→[2,4,6,8] by rarity; Praise respect0/mind100→respect3/mind98 and recognition100; Discipline fear0/resentment0/obedience0/mind0→[5,4,3,2]; Order rest stress0 stays0 through both relief steps. Compare complete states; no fraction/nonfinite stat. **Base RED:** unsupported action.
17. `scales greedy Talk and Gift at strength0 50 100`: Talk deltas `[[3,2],[2,1],[1,1]]`; common Gift `[2,3,4]`, rare `[4,6,8]`, epic `[6,9,12]`, legendary `[8,12,16]`. Data multipliers remain shipped0.5 and2. **Base RED:** unsupported action.
18. `scales tenderness and proud with one final truncation`: tenderness Talk deltas `[[3,2],[3,2],[4,3]]`; tenderness Praise respect/mind `[[3,-2],[3,-2],[4,-3]]`; proud Praise same; tenderness or proud Discipline resentment `[4,6,8]`. Combined tenderness50+proud50 Praise respect+4/mind-3 (3×1.25×1.25=4.6875; -2×1.25×1.25=-3.125, final truncation only). Recognition is set once, not multiplied. This combined row catches truncating the first scaled respect to3 (which would incorrectly finish3). **Base RED:** unsupported action.
19. `Order rest suppresses post once and applies rest5 plus scaled extra15 at End Week`: post field-1, normal work context present; command leaves stress50, sets orderedResttrue, preserves post id, spends1. End Week lazy strengths0/50/100 yields stress30/27/23 (extra relief15/18/22), orderedRestfalse, same saved post, subsequent next-week active context restored; default next working tick stress34. Exclude unrelated furniture effects in fixture. Repeat this week exact REST_USED / `This NPC is already resting this week.`; Mansion/unposted NPC NO_CITY_POST / `This NPC has no city post.`; input bytes identical. Mansion/Training Yard gains unchanged when a posted trainee rests. **Base RED:** unsupported action; helper lacks flag and work produces +4.
20. `ordered rest forecasts use the same paid-wage opening as End Week`: imported valid orderedRest state, equipped post item, wage affordable boundary and one-milli-short boundary; compare buildItemWeekContext and array-context resolver, items-view operation, society storage/Order forecast and projectMansionWeek report terms against actual End Week opening/report. Exact postSkills/postTraits omit resting NPC, no item/skill post bonus, actual consumption/output equals forecasts; source state unchanged. No substitute data values. **Base RED:** no interaction state/helper support; calling current helper on a cast object with flag ignores it.
21. `a sixth action fails without changing any serialized byte`: five talks succeed; sixth exact NO_ACTION_POINTS / `No action points remain this week.`; spent log remains exact seq0–4, points0, same revision, unchanged lastActionWeek/history/storage/stats. Five-on-one is explicitly legal. **Base RED:** first talk already unsupported; function actionPointsLeft absent.
22. `Player Training Yard join spends one point and leaving refunds none`: with four talks points1, join management→seq4 training/null/done, points0; clear→still5 entries; join again with0→NO_ACTION_POINTS exact message; source bytes unchanged. With5 talks, first join also fails atomically, skill remainsnull. Skill replacement while already training appends no second entry. With training held, End Week log exactly nextWeek/one seq0 training entry, points4; without training held nextWeek empty, points5; NEXT_WEEK leaves same log. **Base RED:** today joining succeeds even with no conceptual points and writes no log.
23. `a valid imported full log cannot refill through clear rejoin or reload`: real v16 import with five entries and trainingSkillnull; join fails full exact NO_ACTION_POINTS, export/records round-trip unchanged; imported training assignment with a noncanonical play history is handled from stored entries rather than autocharging/refunding during decode. **Base RED:** v16 unsupported; missing log model.
24. `reports exact NPC actions and omits interactions on an empty or training-only week`: after Talk then Gift, exact interactions `{actions:[{npcId,action:'talk',outcome:'done'},{npcId,action:'gift',outcome:'done'}],requests:[],expired:[]}`; all nested report values frozen; raw key list adds only interactions. Empty week and (conditional §0.5) training-only week `Object.hasOwn(report,'interactions') === false`; old report projection bytes equal control. **Base RED:** no NPC_ACTION/report field; empty omission is baseline control.
25. `records one safe history increment and one recent line per completed action`: each five simple key exactly1; recent capped20 (start with19, do2 actions → exact newest20 ordered entries); counter MAX_SAFE_INTEGER then same action returns standard EXECUTION_ERROR / `The action failed validation; the original session was preserved.` and original portable bytes unchanged. Wrong counter key/extra recent row mutation must fail full expected state comparison. **Base RED:** unsupported action.
26. `refuses stale revision and invalid payload atomically`: after one successful action, replay old expectedRevision exact STALE_COMMAND / `The plan changed. Refresh the action before retrying.`; unknown NPC UNKNOWN_NPC / `Select a known NPC.`; supplied part on talk/gift/praise/discipline/orderRest BAD_PART / `Choose a valid part only for Intimacy.`. Extra own key/unknown action/missing gift id → exact INVALID_COMMAND / `Choose a supported NPC action and its fields.`; getter/symbol fields are caught by the existing top-level plain-data check → exact INVALID_COMMAND / `Command must contain plain data fields.`; Report phase FORBIDDEN / `Read the report, then choose Plan next week.`. A real-codec valid imported pending refusal followed by a simple action or Player training join returns REFUSAL_OPEN / `Answer the pending refusal first.` with identical bytes; this is a fail-closed check on the C1 full shape, not C2 refusal resolution. Verify no point/item/stat/revision changes. The new messages are proposed contract; standard messages match existing handlers. **Base RED:** unsupported action, wrong taxonomy; Player training currently accepts a pending-looking extra field only if the current validator permits the surrounding shape.
27. `preserves deterministic complete End Week for 100 NPCs across60 weeks within50ms each`: same funded100-NPC fixture run twice, identical action sequences and complete final bytes/reports. Include up to5 simple actions before each tick, rotate orderedRest target, and Player training held. Measure full END_WEEK commands individually, every measured tick <50ms; old fixture size threshold remains. Keep current clone15/input/output validation counts in existing tests. **Base RED:** command sequence cannot execute; timing alone is not an expected baseline failure. Machine/process/ports preflight and raw per-run timings are required later, never executed in Step0.

The new diagnostic/message exact strings above are reviewable proposals. If Claude chooses different text, update this RED brief before its dry-run; do not let expected failures drift silently. C1.1/C1.2 RED runs, mutation probes, generation and all later gates must use `C:/Users/Admin/.t3/local-drafts/_shared/haven-run.cjs` only. Two unsuccessful fix iterations on one defect require immediate HOLD under AGENTS §4.

## HOLD disposition

Step0 artifacts are ready for review; implementation has not started. Release requires disposition of §0 and acceptance of the listed test/allowlist edits and RED brief. The assigned detached checkout and the existing main docs checkout are retained; no environment was created or removed and **0 bytes of storage were reclaimed**. No G3–G6 completion or test PASS is claimed.

Manifest note: the existing `builder-step0-reply.txt` is written/held open by the surrounding launch process (observed changing from0 to48 bytes during inspection). It was not edited by this Builder. SHA256SUMS includes its bytes at manifest creation using a shared-read handle. If that external process appends this final response after the turn ends, Claude must refresh that single entry after the process closes; static artifact hashes remain verifiable. No process was stopped and no existing launcher output was removed to manufacture a stable manifest.

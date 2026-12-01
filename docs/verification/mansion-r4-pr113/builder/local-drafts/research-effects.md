# R4 Step 0 primary-source research — effects, training, report and UI

Research only at HEAD `3c956f790bfd2e16ddfb5e8cf8cfba616b5cdaa9`, tree `2809ad0ecab5d01de194ce1ee618cc97c5558f07`. No product or test edit, test, build, smoke, perf or server was run. Current worktree is not indexed by codebase-memory (`project not found or not indexed`) and has no `.codegraph/`; direct source below supplies evidence. Binding plan and spec read, correction 19 takes precedence. All future behavior below is proposed, not reported as passing.

## Decisions that source research cannot settle

1. `SET_TRAINING` already means cohort training with `{target}`. Preserve both exact payload schemas: route `{npcId,skill}` to Mansion, preserve `{target}` city command. Reject mixed/extra fields with `INVALID_COMMAND`. Do not rename the approved R4 command. Source: `packages/simulation/src/character-life-command.ts:49` includes `SET_TRAINING` in `societyAction`; `packages/simulation/src/tile-trial.ts:84` sets the cohort target; `packages/ui/src/InsideCity.svelte:34` dispatches `oncommand('SET_TRAINING',{target:target||null})`.
2. Function-room recipients: spec §8 says furniture acts on residents; Vault and Training Yard have zero beds. Consequently a literal implementation never gives fitted Pen negotiation growth or fitted Yard Tool Bench/Weapon Rack growth. Recommend explicitly define Yard trainees (Player included) as Yard recipients and the active Accountant as Vault Pen recipient; otherwise implement strict residents-only and disclose inert fitted growth. This is a gameplay clarification for owner, not a new saved field.
3. Sex Toys: `sexExpGrowth` has no existing runtime growth or promotion function. `life.sexExp` has five independent `{level, exp}` parts, and caps novice=100 / professional=200 / expert=300. Recommend decide whether +2 is per part or total, and whether it promotes levels. A conservative existing-shape adaptation adds to every part and clamps to its current tier cap, with no automatic promotion; this still requires explicit choice because the table's BP meaning is one stat.
4. Unpaid training: spec says room-level effects, fit and furniture off; Training Yard is a room-level effect, but the training task does not expressly state unpaid behavior. Recommend no training gain when unpaid, clear that week's training so a Hall NPC returns next week. Player has no action budget.
5. `roleBonusBps` cap: 11000 means +10%, unlike additive stat points. Recommend convert only the excess over 10000 to a multiplier, retain fit at integer bps, and cap the final furniture-attributable delta on each resulting stat at ±5, separately from room and role effects. Owner must settle whether cap applies to rate outputs such as upkeep bps or whether this is a bounded multiplier exception. Never cap 11000 directly to 5.

## 2. Hobby lookup

- `packages/core/src/world/npc-life.ts:9`: `export const NPC_HOBBIES = catalog.hobbies;` and line 15 `hobbies: [string, string]` under `WorldNpc.life`.
- `packages/core/src/world/npc-generator.ts:111`: `const [firstHobby, secondHobby] = drawDistinct(random, Object.keys(NPC_HOBBIES), 2);`; lines 112–113 store both. Older creation also uses catalog keys (`npc-life.ts:38–43`). All five catalog furniture hobbies exist and can generate, with no generator change: `data/npc-life.json:29` reading, `:35` cooking, `:38` music, `:47` board_games, `:50` stargazing. The other hobby ids are gardening, walking, sewing.
- `npc-life.ts:57–58` reader requires two distinct known ids. `mansion.json:1013–1014` currently has `"hobbyJoy": 1`, `"hobbyStressRelief": 1`; no runtime use exists today (rg of core/simulation/UI except tests and data). New R4 furniture aggregation adds joy +1 and stress −1 for a matching resident, once for the matching piece, before the final per-stat floor/cap. Matching either hobby suffices, two hobbies must not multiply one piece twice.

## 3. Every correction 19 effect kind

Every named character's needs, emotions, skills and health must be finite in [0,100] (`packages/core/src/world/npc.ts:28–29,41–43`; `domain/character.ts:82–84`); NPC life axes are integer [0,100] (`world/npc-life.ts:21–22,55`). Runtime additive changes must clamp [0,100]. Household obedience uses `P7B_TRIAL.statRange` (`world/npc-household.ts:26–29`) and `household-week.ts:10–11` clamps it.

| Kind | Current runtime write / proposed R4 target | Range, clamp and evidence |
|---|---|---|
| npcStress | Room effect already writes `npc.life.stress = clamp(npc.life.stress + effects.npcStress)` in `simulation/mansion-week.ts:21`; furniture is new | [0,100], clamp line 11. This is `life.stress`, not `character.emotions.stress`. NPC-life work/rest writes it earlier in `npc-life-week.ts:24`. |
| npcJoy | none, new in R4 → `npc.character.emotions.joy` | [0,100], shared named-character guard |
| npcMind | none, new in R4 → `npc.life.mind` | integer [0,100]. Toward Light is negative: Mini Shrine catalog `mansion.json:809–811` says npcMind amount −1; `ui/npc-sheet-view.ts:85` defines `life.mind <= 33 ? 'Light' : life.mind <= 66 ? 'Balanced' : 'Dark'`. |
| npcHope | none, new in R4 → `npc.character.emotions.hope` | [0,100] |
| npcShame | none, new in R4 → `npc.character.emotions.shame` | [0,100] |
| npcObedience | Dungeon writes `npc.household.obedience = clamp(... + obedience)` in `mansion-week.ts:28`; household baseline `household-week.ts:63–65`; furniture new | [0,100] |
| nutrition | none, new in R4 → `npc.character.needs.nutrition` | [0,100]; defined `domain/character.ts:36`, no separate health or food inventory write |
| comfort | Existing role/room sum → `MansionTerms.{plain,paid}.comfortSupply` in `core/mansion/effects.ts:174–175`; furniture contribution new | Derived nonnegative household supply, not a saved 0–100 character axis. Furniture per-resident/per-stat cap still applies per correction 19; clarify room-derived Comfort aggregation as noted below. |
| skillGrowth:<skill> | none, new in R4 → `npc.character.skills[skill]`, selected skill is management/technical/medical/combat/negotiation | [0,100]. Base skills currently generated once (`world/npc-generator.ts:100–103`); item `effectiveSkills` computes clamped derived skill only (`trial/items.ts:183`), not permanent growth. No existing weekly permanent skill growth path. |
| sexExpGrowth | none, new in R4 → `npc.life.sexExp[part].exp` | Current-tier caps 100/200/300 (`data/npc-life.json:72–76`), guard `npc-life.ts:61–64`; generator chooses tier from historical count (`npc-generator.ts:75–76`), no runtime promotion behavior. Decision above required. |
| playerArousalRelief | Existing room/role sum in `core/mansion/effects.ts:185`, consumed as `closing.playerArousalRelief` in `mansion-week.ts:40`; needs writes `player.needs.arousal` at lines 42–43 via `needsWeek` | [0,100], `core/mansion/needs.ts:43`: `const arousalAfter = clamp(arousal + arousalGain - inputs.arousalRelief);`. Furniture room Player-total cap ≤5, do not include existing role/room relief. |
| playerRegen | Current Concubine term `core/mansion/effects.ts:186`: `playerRegen: staff.concubine.count * MANSION_CATALOG.concubineRegen`; CL applies earlier in `simulation/character-life-command.ts:108–109` to `player.character.health` | health [0,100], `Math.min(100, health + report.items.regen)`. Furniture new, charged receipt must determine whether it operates. Wife save or fatal health branch forces regen 0 at :97/:106. |
| roleBonusBps | Existing room/staff/Wife leadership paths `core/mansion/effects.ts:76–86,142,163–175`; Pen furniture currently ignored | multiplier, 10000 neutral. Furniture `mansion.json:856–858` 11000. Not a character axis; delta/cap decision above. |
| addsBed | Existing capacity `core/mansion/rules.ts:81–88`: fitted `addsBed === true` pieces add one bed, no weekly stat write | `isRoom` (`invariants.ts:22–26`) excludes bed pieces from furniture slots, limits beds via maxSingleBeds, rejects bed in non-fit room. No 5-stat clamp on structural bed capacity; Single Bed separate max 3. |

## 4. Weekly phase, funding, one-floor cap

Observed flow (`simulation/character-life-command.ts`): wages :62–64; opening `mansionTerms` :66; tile simulation/B1 through `executeWorldNpcCityCommand` :72; health/regen :93–109; NPC life :111; household :118; closing terms rebuild :137–139; `runMansionWeek` :140; levy :141; robbery :142; reset donation :143. R4 must not move these established steps.

`runMansionWeek` today applies paid room NPC stress/affection before needs (`mansion-week.ts:17–33`), then selects paid/plain terms (:34–35), then needs (:36–43). No furniture or training mechanics are present. `paid === undefined` throws exact `Mansion upkeep was not resolved.` (:15). Furniture effects belong in the same paid weekly pass, after household departures, before needs; room/role effects remain separately calculated. Player regen needs integrating at existing earlier health phase using the same receipt/funding, not only after needs. Furniture Comfort/role-bonus must participate in the opening quote and closing terms in the same way as the existing household terms; UI forecast must use exactly that same input set, including zero and boundary cases.

Proposal: compile each room's non-bed pieces once into integer numerators keyed by effect/stat and hobby id; never loop pieces × NPCs. Use BigInt for products. Sum all furniture contributions for a recipient's stat including its hobby joy/stress term at a common scale; apply fit bps to the piece term and the approved hobby interpretation; one final signed floor (negative floor is not BigInt truncation toward zero), cap to [−5,+5], then add to the recipient's existing stat and clamp [0,100]. Preserve room/role deltas outside this cap. Compile room Player terms separately, sum all relevant pieces, one final floor/cap to ±5 per Player stat per room, then combine with room/role terms outside cap. No per-piece flooring. Player regen must not be multiplied by resident count. Comfort must be counted once per room's furnished household term, not once per resident unless owner explicitly chooses otherwise (spec household Comfort supply is furniture + staff). Hobby matching is recipient-specific. Beds never use weekly funding.

## 6. Training and every leave path

- Data: `core/data/mansion.json:260–274` has three cumulative `trainees` rows, each +2 at levels 1/2/3 → limits 2/4/6. `:1010` `trainingGainPerWeek: 1`; `:1011` `trainingLevelThreeGain: 2`. Interpret level-3 gain as 2 (not 1+2), room limit includes Player.
- Saved v15 shape already exists: `world/npc-household.ts:22` `training: SkillKey | null`; `mansion/types.ts:18` Player `trainingSkill: SkillKey | null`; validators check skill membership (`npc-household.ts:45–47`, `mansion/invariants.ts:9–13`). They do not presently enforce a Yard's existence or limit. Imported valid over-limit data must get deterministic behavior or an explicit decoder refusal approved for R4; never silently process all beyond capacity. Recommended real-codec regression for no Yard, over 2/4/6 including Player, role-ended trainer with positive weeksLeft pending renewal, plus four Beds / overflow furniture slots rejected by existing codec. Furniture bad saves are already rejected by `invariants.ts:25–26`.
- Existing shared pending-renewal predicate is private `core/mansion/rules.ts:15–16`: `return notice === 'renewal' || contract?.weeksLeft === 0;`; `mansionResidentRole` returns null at :20. R4 must expose/reuse this predicate for training eligibility, effects, cap counting, UI, and renew handling, rather than duplicating a weaker weeksLeft-only check.
- Hall post data: `WorldNpc.postTileId` (`world/npc.ts:19`), no saved previous-post field. Preserve that field as reserved post and suppress its active weekly contribution while training; `trial/items.ts:191–193` currently includes any `postTileId && life.working` NPC in `postSkills/postTraits`. A pure shared active-post predicate can exclude training without changing v15 shape. Week NPC stress/rest must treat training as not holding an active city post (`simulation/npc-life-week.ts:24`). Clear training after that week's gain and existing post becomes active next week. If actual postTileId=null is required persistently during planning, old post identity cannot be restored after save/load using current shape, so HOLD before adding a field. No Player action cost exists.
- Move Mansion→Hall already clears training: `simulation/world-npc.ts:42` `Object.assign(npc.household, { room: null, role: null, training: null });`. Hall→Hall currently leaves training intact; decide whether that counts as leaving training, no scope expansion assumed.
- Sell/release: `simulation/npc-acquisition.ts:133–135` pushes sold/released departure then removes NPC and aligned profile; removed record leaves no saved training. Exact serialized output must prove absence, equipment settlement unchanged.
- Contract expiration: `simulation/household-week.ts:69–76` clears role through the shared predicate, retains room through renewal, but currently does not clear training. Add clear when contract ends, including `notice='renewal'` imported with positive weeksLeft; pending-notice path :53–56 departs next week. A refusal due unpaid/stress at :71–74 removes NPC. Final roster filter :84 removes records; no trailing training recipient may remain in weekly report.
- Renew: `household-week.ts:115–120` currently normalizes role then clears notice and installs fresh contract. Must normalize/clear training before the notice is erased, including imported positive-weeks renewal state; renewed resident needs fresh training command.
- Wife death: `simulation/character-life-command.ts:98–102` splices Wife and profile before life/household/furniture/training, and records `died` at :148. No furniture/training report may name her afterward. Other removed NPCs similarly cannot occupy trainee capacity.
- Commands need exact refusal and serialized unchanged proofs: capacity 2/4/6 with Player; update chosen skill of existing trainee does not consume a second seat; clear frees seat; invalid skill/id, stale revision, report phase, Legacy restrictions retain established dispatch guards.

## 9. Report and four-row Steward

Observed Decision 7 fields: `MansionWeekReport` (`core/mansion/effects.ts:24–30`) extends `MansionNeedsReport` (`needs.ts:14–21`) with comfortSupply, comfortNeed, upkeepMilli, upkeepPaid, authority, then stress/arousal/lust/lustRequirement/lustPoints/graceActive emitted in `simulation/mansion-week.ts:44–50`. No training array or furniture report line today. R4 must append `training: { id, skill, gain }[]` with actual capped skill delta (e.g. 99→100 gain=1); empty [] always for estate report. Transient only (`core/trial/types.ts:60`: `mansion?: Readonly<MansionWeekReport>`), no ruleset/save upgrade.

Runtime consumers of `report.mansion`: `ui/report-letters.ts:111–117`; `scripts/money-calibration.ts:130` upkeepPaid; `scripts/mansion-calibration.ts:144` samples. Tests consume it in `simulation/__tests__/mansion-week.test.ts`, `mansion-needs-week.test.ts`, `mansion-intimate-roles.test.ts`, and `ui/__tests__/mansion-needs-view.test.ts`; `tests/e2e/character-life-navigation.helpers.ts:623` compares expected Mansion row. Existing full-object report assertions must add exact `training: []`; no partial matchers. Ordinary UI report transport `TileTrialReport` can carry extension without a save change.

Steward current text at `ui/report-letters.ts:114`: `Comfort ${comfortSupply} / ${comfortNeed} · Upkeep ${upkeep} · Authority +${authority}`. Needs row at :116. At :215 it reserves Household upkeep/Mansion/Needs, then fills until selected.size=4 in loss/gain/muted order (:218–220). Appending a fourth reserved Training row would leave no ordinary Gold/item row and change approved report rules. Recommendation no new row or screen: include concise training summary inside existing Mansion row (if owner wants presentation) or report array only with Yard UI list. Furniture does not need a new report row under Decision 7; show mechanics in Furnish panel. Mansion row remains one row, fits four-row row-count cap, but longer text needs 1280/1600 overflow check. Editing letter copy is outside PR R4 allowlist and needs listing/approval.

## 12. Furnish and Training UI proposal

Current placement: `ui/CharacterLifeCity.svelte:163–166` mounts `MansionPanel` under selected Mansion and then NeedsPanel. `MansionPanel.svelte:64–101` iterates room articles with occupancy, residents, Upgrade and Open Report. Insert Furnish button after Upgrade (and before Open Report), expandable in that article, with placed pieces and slots count; no dialog or new screen required. Slots are catalog-derived. `MansionPanel` currently gets no Player (`:6–10` props); pass `player` through CharacterLifeCity to show purse price/affordability and Player trainee choice. Money display must use existing milli formatter.

All 16 displayed rows, approved correction19 values; fit/hobby entries preserved from current `mansion.json:713–1000`:

| Piece | Money | Fit rooms | English effects |
|---|---:|---|---|
| Single Bed | 10 | Bedrooms | Adds 1 bed; up to 3 per Bedroom; uses no furniture slot. |
| Bookshelf | 2 | Maids' Quarters, Bedrooms | Management growth +1/week; Reading hobby bonus. |
| Armchair | 4 | Bedrooms | NPC Stress −2/week. |
| Sofa | 6 | Bedrooms, Master Suite | NPC Stress −2/week; Joy +1/week. |
| Sex Toys | 8 | Master Suite, Dungeon | sexExp growth +2/week; Player Arousal relief 2/week. Part/tier meaning awaits decision. |
| Mini Shrine | 4 | Bedrooms | Mind 1 toward Light/week; Hope +1/week. |
| Cooking Tools | 6 | Maids' Quarters | Nutrition +1/week; Comfort +2; Cooking hobby bonus. |
| Pen and Quill | 6 | Vault | Negotiation growth +2/week; role effect +10%. Recipient/cap awaits decision. |
| Incense Jar | 4 | Master Suite | NPC Stress −1/week; Shame −1/week. |
| Weapon Rack | 2 | Guard Quarters, Training Yard | Combat growth +1/week. |
| Medicine Cabinet | 4 | Master Suite | Medical growth +1/week; Player regen +1/week. |
| Tool Bench | 2 | Training Yard | Technical growth +1/week. |
| Lute | 2 | Bedrooms | Joy +1/week; Music hobby bonus. |
| Game Table | 2 | Bedrooms | Joy +1/week; Board Games hobby bonus. |
| Telescope | 2 | Bedrooms | Joy +1/week; Stargazing hobby bonus. |
| Shackles | 4 | Dungeon | Obedience +2/week. |

Explain 1.5× fit, hobby +Joy/−Stress and furniture per-stat cap ≤5 with data-derived values. UI forecasts and disabled reasons use shared pure command eligibility; no duplicate formulas. Buy disabled: planning lock, unknown/unavailable room/piece, insufficient Money, robbery-threat debit blocked, nonfit bed, duplicate/max bed, slot full. Move disabled: planning lock, no source piece, same/unknown destination, duplicate/max bed, slot full, incompatible bed, bed in use. Sell disabled: planning lock, no piece, bed in use; show exact 50% resale milli floor. Nonbed pieces may be placed outside fit rooms; lack of fit means no 1.5× bonus, not a general incompatibility. Inline reason via aria-describedby; English exact copy to be frozen in tests.

Yard article: limits 2/4/6, active trainee names including Player, each chosen skill, skill select with None/Management/Technical/Medical/Combat/Negotiation, Set/Clear button and shared disabled reasons. Needs player prop and complete roster; Hall trainee post status shown as inactive this week and returning next week.

Browser RED proposal for 1280 and 1600: real Tab from preceding Upgrade → Furnish, Enter opens; Tab through catalog choice/Buy; ArrowDown/Home/End/Enter chooses, Tab→Buy then Enter; Tab from preceding placed-piece control → destination select, keys then Tab→Move; Tab→Sell and Enter. Training select reached by Tab from the immediately preceding control, keys choose skill, Tab→Set and Enter; clear through None with keys. Assert exact result plus no horizontal overflow, all disabled explanations, slot/beds rows. No programmatic focus or selectOption. Existing 320/375 remain regression checks. Bundle JS/CSS gzip <200KB; no dependency/art addition proposed, measurement later only.

## Outside the PR R4 allowlist implicated by this research

- `core/mansion/effects.ts`: furniture Comfort/Player relief/regen/role multiplier in both paid quote and closing effects; report training type.
- `core/mansion/rules.ts`: shared contract-ended predicate for training, shared furniture/trainee eligibility helpers if not all placed in furniture.ts.
- `core/mansion/invariants.ts`: only if owner approves trainee count/no-Yard decoder policy; current furniture illegal saves already reject, keep existing guards.
- `core/index.ts`: export new pure furniture/training helpers to simulation/UI.
- `core/trial/items.ts`: Hall trainee active-post suppression using saved training field; same predicate for forecasts.
- `simulation/character-life-command.ts`: overload SET_TRAINING routing, suspended training context, early furniture regen and report wiring.
- `simulation/npc-life-week.ts`: rest/work stress uses active post during training.
- `simulation/household-week.ts`: training clears at contract end/pending renewal and before Renew erases notice.
- `ui/CharacterLifeCity.svelte`: Player wiring into MansionPanel only.
- `ui/items-view.ts`: forecast posted skill matches End Week suppression when Hall NPC trains; preserve unchanged city-only inputs.
- `ui/CharacterLifeCharacters.svelte`: show Hall reserved post inactive while training; avoid misleading active-post label.
- `ui/report-letters.ts`: optional concise training summary within Mansion row only, needs explicit choice; no extra row.
- Existing full report equality tests listed above need exact training [] addition; all existing changed expectations must be listed with before/after in final evidence. Parent's pin researcher owns exhaustive numeric inventory.
# P7-DESC Body Status, Scent and Outfits Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Every NPC has a body condition, a scent and an outfit that change with how she is treated, that affect harassment, NTR, Stress and sale value, and that the Player reads from a body map on her sheet.

**Architecture:** One new data file `npc-condition.json` and one new per-NPC record `condition`, both pure core. One new End Week step, `runBodyStep`, runs after `runNtrStep`. Clothes, care and surgery are new commands beside the existing item commands. Texts and the body map live in the UI package and load with the NPC sheet.

**Tech Stack:** TypeScript, Svelte 5, Vite, Vitest, Playwright. No new dependency.

**Spec:** `docs/superpowers/specs/2026-12-22-p7desc-body-outfits-design.md` v0.2 on `docs/p7-npc-design` at `47de2b0`. G1 approved by the owner (Tân) on 2026-12-22, verbatim: "Duyệt spec v0.2".

**Plan approval:** the owner (Tân) approved this plan on 2026-12-22, verbatim: "Duyệt plan, giao D1". This includes the 7 differences from the spec below.

**Base:** `main` `2d9baa3`. **Branches:** `feat/p7desc-d1` … `feat/p7desc-d5`, each from the latest `main` after the previous PR merges.

**Execution:** already fixed by the owner. The Builder on TUF implements, Claude is Orchestrator and Tester, Codex Cloud reviews at G4, Tân or dot merges.

## Global Constraints

- All NPCs are adult women (18+). Text is evocative, never graphic, never youth-coded. No act is described. No image is drawn or prompted: every frame ships empty and must read well empty.
- UI, commits, PRs and in-game text are in English. No other game is named.
- LAW-02: core and simulation are pure TypeScript. The UI dispatches commands and never writes state.
- LAW-03: every new roll uses its own `npcLifeRandom` salt (Decision 5). No existing stream gains or loses a draw.
- LAW-04: a refused command leaves the session byte-identical. Every stat is an integer clamped to 0–100.
- LAW-06: ruleset `tile-society-19`. A failed upgrade leaves the source text unchanged.
- Every number is TRIAL and lives in data. Validator errors read `npc-condition.json#<path>: <rule>`.
- Budgets: a 100-NPC save ≤ 1,048,576 B; median End Week with 100 NPCs < 50 ms; first download < 250,000 B gzip (209,862 B today); PC first at 1280 and 1600 px, existing 320 and 375 px tests keep passing.
- RED before product edits; Claude dry-runs RED at the base. No assertion, expected value, timeout or threshold is loosened. An existing test that changes is listed at Step 0, file:line before → after, and released by the owner's approval of this plan only when it follows from a rule in the spec; anything else is a HOLD.
- Every PR runs AGENTS §6 gates 1–7 and `CI=1 npm run test:smoke` at its exact head, with evidence in `docs/verification/p7desc-d<N>-pr<M>/`.
- A PR whose Step 0 shows more than about 1,500 changed lines (fixtures excluded) splits in two at a task boundary.

## Review Focus

1. **An NPC moved into the Mansion while straying or with a planned event:** nothing happens to her that week, and no harassment, straying or relief touches her while she lives there (D2).
2. **Selling or releasing an NPC who wears items, has perfume and is on the surgery list:** her items go to storage as today, her flags leave with her, and the Hospital place is not blocked for the next week (D4).
3. **Full inventory while undressing:** taking off an item is refused with the current message, and taking off rags, bra or panties still works because they use no space (D3).
4. **A v18 save opened in the middle of a week,** with a pending refusal, a planned NTR event and an auction lot: all three survive the upgrade and can be finished (D1).
5. **Keyboard only and touch only:** every region, ointment and detail page can be reached without hovering (D5).

## Points where the plan differs from the spec (approved with the plan)

1. **The week's load is saved, not derived.** The action log does not record the body part, so `load` is kept per part and cleared at End Week (spec §14 said it is not stored).
2. **`careWeek` per part** is added, to enforce one ointment per part per week.
3. **Above 80 affection, an Encounter the Player already allowed on her Boundaries grid can still be planned.** The spec's "no Encounter is ever planned" would switch off that P7-E feature for the closest NPCs. She still never strays and never seeks a man herself.
4. **Counter keys** are `harassed-<part>`, `self-relief` and `strayed`, because the History tab prints keys as labels.
5. **The sale value reads scent without clothes,** because the clothes come back to the Player.
6. **Surgery** takes effect at once and costs her the week being planned.
7. **The notice about Casual clothes** appears when a save from ruleset 18 or older is opened, not in the first week report, because the saved state does not record that it was upgraded.

## Decisions

1. **Data** `packages/core/src/data/npc-condition.json`, validated by `validateNpcCondition` in `data/validate.ts`, exported as `NPC_CONDITION` from `core/src/condition/catalog.ts`:
   ```
   { "marker": "TRIAL",
     "wear": { "levels": [25, 50, 75], "freeLoad": 2, "perLoad": 3, "actLoad": 2, "extraLoad": 1, "harassment": 10,
               "rest": 2, "restWorn": 1, "permanentWeeks": 4, "warnAt": 3, "pastPerCount": 4, "pastCap": 60 },
     "marks": { "max": 5, "harassmentPercent": 25, "weeks": [2, 4], "kinds": ["bruise", "scratch"],
                "regions": ["hand", "mouth", "breast", "ass", "armpit", "belly", "leg"] },
     "scent": { "heavyMean": 50, "alluringMind": 80, "pleasantBelow": 25,
                "alluring": { "consent": 5, "intimacyAffection": 2, "harassmentPercent": 10 } },
     "exposure": { "rags": 2, "partial": 3, "naked": 4, "braless": 1, "cap": 4 },
     "lewd": { "consent": 5, "alluringConsentMultiplier": 2, "light": { "stress": 4, "obedience": -1 } },
     "missing": { "naked": { "light": { "stress": 8, "obedience": -2 }, "middle": { "stress": 4 }, "dark": { "arousal": 5 } },
                  "braless": { "light": { "stress": 2 } },
                  "pantieless": { "light": { "stress": 3 }, "middle": { "stress": 2 }, "dark": { "arousal": 5 } },
                  "lifelong": { "trust": -2, "affection": -1 } },
     "dateBeautyDivisor": 5,
     "harassment": { "basePercent": 10, "perExposure": 5, "corruptionDivisor": 10, "capPercent": 60, "stress": 3, "darkStress": 1 },
     "horny": { "arousalMin": 80, "loyalAbove": 80, "requestMin": 40, "neglectWeeks": 6, "strayPercent": 30, "perWeekPercent": 5,
                "strayCapPercent": 70, "reliefDivisor": 2 },
     "care": { "ointment": { "ointment-1": 10, "ointment-2": 20, "ointment-3": 35 }, "clearsPermanent": ["ointment-3"],
               "perfume": { "fresh-perfume": "fresh", "rose-perfume": "rose" }, "perfumeWeeks": 4,
               "surgery": { "priceMilli": 20000, "stress": 10 } },
     "sale": { "levelBps": [10000, 9500, 8800, 8000], "pleasantBps": 10500, "heavyBps": 9500 },
     "workGroups": { "field": ["farm", "processor", "sheep-pasture", "herb-garden"], "labour": ["logging", "mine", "quarry"],
                     "craft": ["workshop", "weaver", "smithy"], "trade": ["town-market", "town-hall"],
                     "guard": ["watch-house", "military-barracks"], "care": ["hospital", "drug-store"] },
     "text": { "harassment": "Men bothered {names} at work this week.", "warn": "{name}: one more week without rest and her {part} will not recover by itself.",
               "permanent": "{name}: her {part} will not recover without strong medicine or surgery.",
               "exposed": "{name} spent the week {state}.", "stray": "Went looking for a man at the {venue}" } }
   ```
   Light is Mind < `NPC_BONDS.arcs.road.lightMax` (40), Dark is Mind ≥ `darkMin` (60). Every type in `NPC_MANAGER_BUILDING_TYPES` belongs to exactly one work group (validated).
2. **State** in `core/src/condition/types.ts`; `WorldNpc` gains `condition: NpcCondition` as its last key, and `NpcNtr` gains `strayed: boolean` as its last key:
   ```
   interface PartCondition { wear: number; worn: number; permanent: boolean; load: number; careWeek: number | null }
   type BodyRegion = SexPart | 'armpit' | 'belly' | 'leg';
   interface NpcMark { region: BodyRegion; kind: 'bruise' | 'scratch'; untilWeek: number }
   interface NpcCondition {
     parts: Record<SexPart, PartCondition>; marks: NpcMark[];
     perfume: { kind: 'fresh' | 'rose'; untilWeek: number } | null; surgeryWeek: number | null;
     basics: { rags: boolean; bra: boolean; panties: boolean } }
   type Scent = 'pleasant' | 'alluring' | 'heavy' | 'neutral';
   ```
   `isNpcCondition(raw: unknown, week: number)` requires exact keys, `wear` 0–100, `worn` 0–3, `permanent` only with `wear` ≥ 75, `load` a safe integer ≥ 0, `careWeek` and `surgeryWeek` ≤ week, at most 5 marks with known regions and `untilWeek` ≥ week, and a known perfume.
3. **Ruleset** 18 → 19 in `trial/society.ts`, `data/tuning.json`, `data/validate.ts`. New `persistence/src/upgrade-v18.ts`, shaped like `upgrade-v17.ts`. `upgrade-v17.ts` keeps a frozen v18 shape (literal `'tile-society-18'`, `ntr` without `strayed`) and finishes through `upgradeV18*`. Owned NPCs get `freshCondition()` and `strayed: false`.
4. **Wear week** (`applyWearWeek`), per part, in this order: `load` above 2 adds (load − 2) × 3; each harassment on the part adds 10; if the NPC had no harassment at all and the part has load 0, subtract 2 (1 when wear ≥ 75); clamp 0–100, floor 75 when permanent. Then: touched (load > 0 or harassed) with wear ≥ 75 gives `worn` + 1, otherwise `worn` = 0; at 4, `permanent` = true and `worn` = 0. `load` returns to 0.
5. **Salts:** everyday harassment `harass:<week>:<npcId>` (draws: happens, part, mark, region, kind, weeks); mark after an NTR harassment `mark:<week>:<npcId>`; mark after a forced action `mark-forced:<week>:<seq>`; straying `stray:<week>:<npcId>` (draws: happens, venue, part). `<week>` is the closed week. A mark goes on the harassed part's own region, or on the leg for the vagina; a forced action draws its region from `marks.regions`.
6. **End Week.** `runInteractionWeek` input gains `worked?: ReadonlySet<string>`: ids that, in the opening state, held an active city post, were working and were not absent. The command passes it; without it no everyday harassment runs. `runBodyStep` runs right after `runNtrStep` with the order of spec §15. `runNtrStep` gains a third parameter `tally: NtrWeekTally = { cityGain: 0, harassed: new Map(), encounters: new Set() }`, which it fills and which straying continues, so the weekly city Corruption cap stays shared.
7. **Gate.** `onRoute` is true for a Retainers' Hall NPC with bond ≥ 40 **or** `ntr.strayed`; the `planned` check in `world/npc.ts` follows the same rule. The tier affection floor becomes `Math.min(floor, current affection)`. After `runBodyStep`, `clearNtrPlanOutsideRoute` runs for every NPC, because its effects can lower her bond.
8. **Report.** `InteractionReport` gains optional `body: { npcId: string | null; line: 'harassment' | 'warn' | 'permanent' | 'exposed'; text: string }[]`, omitted when empty. Harassment is one row with `npcId: null`. Straying and self-relief write no row.
9. **Items.** `ItemDefinition` gains, for NPC outfits only, `style: 'work' | 'casual' | 'lewd'`, `exposure`, `comfort`, `beauty`, and `group` (work only). `mainStat` and `secondaryStat` are required for work and forbidden for casual and lewd.

   | Items | Style | Values |
   |---|---|---|
   | `common-*-npc`, `rare-*`, `epic-*-npc` top, bottom, shoes | casual | comfort 1 / 2 / 3, beauty 2 / 5 / 10, exposure 0; the epic top and bottom have exposure 1 |
   | `common-set-npc`, `rare-set`, `epic-set-npc` | work, field | stats unchanged |
   | new `{common,rare,epic}-{labour,craft,trade,guard,care}-set` | work | main / secondary: labour technical / management, craft technical / negotiation, trade negotiation / management, guard combat / technical, care medical / management |
   | new `{common,rare,epic}-lewd-set` | lewd | exposure 3, comfort 0, beauty 0 |

   New sets cost 15,000 / 45,000 / 120,000 milli like the current ones, and get `upgrade-<id>` recipes at the Smithy with wool (rare) and silk (epic). Comfort and beauty of an outfit are the sum over top, bottom and shoes divided by 3, rounded down. Exposure is the highest worn piece.
10. **Commands** (all with `expectedRevision`, planning phase only, refused `REFUSAL_OPEN` while her refusal is pending):
    - `SET_BASIC { npcId, piece: 'rags' | 'bra' | 'panties', on: boolean }`; `NO_CHANGE` when it already is.
    - `BUY_CARE { tileId, defId }`, same shop conditions as `BUY_POTION`; price is the item's `basePriceMilli`.
    - `APPLY_CARE { itemId, npcId, part: SexPart | null }`; part for ointments, null for perfume; `CARE_USED` for a second ointment on that part this week; `NO_NEED` at wear 0 and not permanent. A new perfume replaces the old one.
    - `SURGERY { tileId, npcId, part }`; an operating Hospital (the `BUY_POTION` conditions); `HOSPITAL_FULL` when the NPCs with `surgeryWeek` = this week already equal the operating Hospitals; `NO_NEED` as above; `NOT_ENOUGH_MONEY`.
    - Prices are paid from the Player's Money.
    - Perfume used in week W works through week W + 3.
11. **UI files.** `NpcBodyMap.svelte` and `npc-body-map-view.ts` own the map; `NpcBodyHistory.svelte` keeps only the details page; `npc-descriptions.json` and `npc-descriptions.ts` own the texts. All sit in the lazy NPC sheet chunk. The tab `Body history` becomes `Body`.

## File allowlist

```
D1  core: data/npc-condition.json (new), data/validate.ts, data/tuning.json, data/npc-generator.json (appearance lists only),
    condition/{catalog,types,invariants,rules}.ts (new), ntr/{types,body,invariants}.ts, world/npc.ts, world/npc-generator.ts, trial/society.ts, index.ts
    persistence: upgrade-v18.ts (new), upgrade-v17.ts, session-records.ts, character-life-save.ts, world-session-save.ts, index.ts
    ui: character-life-session.ts, world-npc-session.ts, world-session.ts (accept v18)
    tests: new, fixtures/society-v19 (new), guard-bot/properties.ts, golden regenerated once with a path diff
D2  core: condition/rules.ts, ntr/rules.ts, world/npc.ts (gate), interaction/types.ts (report)
    simulation: npc-body-week.ts (new), npc-ntr-week.ts, npc-interaction-week.ts, npc-bonds-week.ts, npc-interaction-command.ts, character-life-command.ts
    ui: report-letters.ts (plain rows)
D3  core: data/items.json, data/recipes.json, data/validate.ts, trial/items.ts, condition/{rules,outfit}.ts (outfit new), interaction/rules.ts, index.ts
    simulation: npc-basics-command.ts (new), character-life-command.ts, workshop-operation.ts, npc-body-week.ts, npc-interaction-command.ts
    ui: items-view.ts, ItemCard.svelte, EquipmentView.svelte (basic set rows), report-letters.ts
D4  core: data/items.json, data/recipes.json, data/validate.ts, condition/rules.ts, world/npc-price.ts, ntr/rules.ts (surgery absence)
    simulation: npc-care-command.ts (new), character-life-command.ts
    ui: PotionPanel.svelte, items-view.ts
D5  core: character/describe.ts (worn outfit phrase)
    ui: NpcBodyMap.svelte, npc-body-map-view.ts, npc-descriptions.json, npc-descriptions.ts (new), NpcBodyHistory.svelte, NpcSheet.svelte, npc-sheet-view.ts,
    CharacterProfile.svelte, CharacterLifeCharacters.svelte, acquisition-view.ts and AcquisitionPanel.svelte (shop card), report-letters.ts,
    character-life-session.ts and CharacterLifeApp.svelte (Casual notice)
    tests/e2e: npc-body.spec.ts (new), npc-ntr.spec.ts, npc-ntr.helpers.ts, npc-sheet.spec.ts, npc-bonds.spec.ts, character-life-navigation.helpers.ts
```
D3 and D4 also add their commands to guard-bot/commands.ts. Every PR also touches its new unit tests and the existing tests released at its Step 0.

**Every PR starts with Step 0 (read-only, HOLD once):** list each existing test, fixture, pin and literal it changes and each file outside the allowlist, with `git show origin/main:<file> | sed -n` proof, plus the estimated size. **Every PR ends with** gates, smoke and §6 evidence.

---

## PR D1: data, state, ruleset 19

### Task D1.1: Data and validator
**Files:** Create `core/src/data/npc-condition.json`, `core/src/condition/catalog.ts`. Modify `data/validate.ts`, `index.ts`. Test `core/src/condition/__tests__/npc-condition-data.test.ts`.
**Produces:** `NPC_CONDITION: NpcConditionCatalog`, `validateNpcCondition(raw: unknown): NpcConditionCatalog`.
- [ ] **RED:** the file passes; its parsed value equals Decision 1; each of these fails with `npc-condition.json#<path>: <rule>`: `levels` not ascending, a percent outside 0–100, `marks.weeks` reversed, a region that is `vagina`, a manager building missing from or repeated in `workGroups`, `levelBps` rising, a text without its placeholder.
- [ ] Run `npx vitest run packages/core/src/condition` and expect FAIL (module missing). Implement. Expect PASS. Commit `feat(core): npc condition data and validator`.

### Task D1.2: State, starting wear and wider looks
**Files:** Create `condition/{types,invariants,rules}.ts`. Modify `ntr/{types,body,invariants}.ts`, `world/npc.ts`, `world/npc-generator.ts`, `data/npc-generator.json`, `data/validate.ts`, guard-bot `properties.ts`. Test `core/src/condition/__tests__/npc-condition-state.test.ts`.
**Produces:** the Decision 2 types, `isNpcCondition(raw, week)`, `freshCondition(): NpcCondition`, `conditionFromBody(body: NpcBody): NpcCondition`, `wearLevel(wear: number): 1 | 2 | 3 | 4`, `meanWear(condition: NpcCondition): number`.
- [ ] **RED:**
  - `freshCondition()`: five parts at `{ wear: 0, worn: 0, permanent: false, load: 0, careWeek: null }`, no marks, null perfume and surgery, all basics true.
  - `conditionFromBody`: counts 0, 5, 12, 15, 20 give wear 0, 20, 48, 60, 60.
  - `wearLevel`: 0, 24 → 1; 25, 49 → 2; 50, 74 → 3; 75, 100 → 4.
  - Each Decision 2 rule rejects its broken case (wear 101, `worn` 4, permanent at 74, a sixth mark, a vagina mark, an unknown key).
  - For 50 seeds × 3 sources × every slot and the lots, `generateNpc` equals the `main` snapshot in every field except `profile.appearance`, `ntr.strayed` and `condition`; over the same runs each of the 7 skin tones, 8 hair colours and 6 builds appears.
- [ ] Expect FAIL, implement, expect PASS. `appearance` lists take every id in `character/catalog.ts`; `face.features` keeps single-feature entries. Commit `feat(core): npc condition state and wider looks`.

### Task D1.3: Ruleset 19 and upgrade
**Files:** the persistence and UI files of D1, `trial/society.ts`, `data/tuning.json`. Test `persistence/src/__tests__/upgrade-v18.test.ts`.
**Produces:** `V18_RULESET`, `upgradeV18City`, `upgradeV18WorldSession`, `upgradeV18NpcWorldSession`, `upgradeV18Session(raw: unknown, week: number)`.
- [ ] **RED:**
  - Every `society-v18` fixture upgrades, and the path diff is exactly the ruleset id, `npcs[*].condition` (= `freshCondition()`) and `npcs[*].ntr.strayed` (false).
  - v14, v15, v16 and v17 fixtures with NPCs reach v19 through the chain; v13 is still refused with today's message.
  - A v18 text with a broken `npcs` value is refused and the input text is unchanged.
  - Review Focus 4: a v18 session with a pending refusal, a planned event and an auction lot upgrades, then answers the refusal and ends the week.
  - 100 NPCs with full `ntr`, `body`, 5 marks and perfume round-trip byte-identically and stay ≤ 1,048,576 B.
- [ ] Expect FAIL, implement, generate `society-v19/`, expect PASS. Commit `feat: ruleset 19 with npc condition upgrade`.

## PR D2: wear, harassment and the horny rule

### Task D2.1: Load, wear and marks
**Files:** `condition/rules.ts`, `simulation/npc-body-week.ts` (new), `npc-ntr-week.ts`, `npc-interaction-week.ts`, `npc-interaction-command.ts`, `interaction/types.ts`. Test `simulation/src/__tests__/npc-body-week.test.ts`.
**Consumes:** D1.2. **Produces:** `applyWearWeek(part: PartCondition, harassments: number, restWeek: boolean): PartCondition`, `addMark(condition: NpcCondition, mark: NpcMark): void`, `NtrWeekTally`, `runBodyStep(session, input: { week: number; seed: number; worked?: ReadonlySet<string> }, tally: NtrWeekTally): NonNullable<InteractionReport['body']>`.
- [ ] **RED:**
  - From wear 40: load 0 rest → 38; load 0 in a week with a harassment elsewhere → 40; load 2 → 40; load 3 → 43; load 10 → 64; one harassment → 50; load 10 and one harassment → 74.
  - From wear 80: rest → 79. Permanent at 75: rest → 75. From 99, load 10 → 100.
  - Four touched weeks at wear ≥ 75 give `worn` 1, 2, 3, then permanent; a `warn` row appears in the third and a `permanent` row in the fourth; a rest week in between restarts at 0.
  - A Player intimacy adds load 2, and 3 when its extra act is drawn; an NTR Encounter adds the same; `load` is 0 after End Week.
  - A forced action always adds one mark, never on the vagina; a sixth mark replaces the oldest; a mark is gone after its `untilWeek`.
  - Same seed and commands twice give identical state; saving and loading before End Week gives the same result.
- [ ] Expect FAIL, implement, expect PASS. Commit `feat(simulation): weekly body wear and marks`.

### Task D2.2: Everyday harassment
**Files:** `condition/rules.ts`, `npc-body-week.ts`, `character-life-command.ts`, `ui/report-letters.ts`. Tests: the same file, plus `ui/src/__tests__/report-letters.test.ts`.
**Produces:** `harassmentPercent(session: CharacterLifeSessionState, npc: WorldNpc): number`. In D2 exposure counts as 0 and scent as none; D3 supplies both.
- [ ] **RED:**
  - 10 % at Corruption 0, 15 % at 50, capped at 60 %. Over 2,000 seeded weeks at 20 % the rate lies between 17 % and 23 %.
  - A hit adds 10 wear to one of mouth, breast, vagina, ass; Stress +3 (Dark +1); counter `harassed-<part>` +1; no change to `ntr` lanes, regulars, confrontations or `body`.
  - Not rolled for: a Mansion NPC, an NPC with no post, one not working, one ordered to rest, one absent, or one whose NTR event that week was a harassment.
  - Three hits give one row, `Men bothered A, B and C at work this week.`
- [ ] Expect FAIL, implement, expect PASS. Commit `feat(simulation): everyday harassment outside the mansion`.

### Task D2.3: Horny rule, straying and the gate
**Files:** `npc-body-week.ts`, `npc-bonds-week.ts`, `npc-ntr-week.ts`, `ntr/rules.ts`, `world/npc.ts`. Test `simulation/src/__tests__/npc-horny-week.test.ts`.
**Produces:** `hornyBand(npc: WorldNpc): 'loyal' | 'asks' | 'drifts' | null` in `condition/rules.ts`; `runIntentStep` keeps its signature.
- [ ] **RED:**
  - Arousal 79 → null. Arousal 80 with affection 81 / 80 / 40 / 39 → loyal / asks / asks / drifts.
  - Loyal: Arousal 90 → 45, counter `self-relief` +1, no wear, a request notice. Never strays, also after 20 neglected weeks.
  - With one free place out of 3, a loyal NPC gets it before an asking one, and both before a normal candidate; an NPC with an open notice is skipped; `drifts` adds no request.
  - Straying chance: 0 % at 5 neglected weeks, 30 % at 6, 35 % at 7, 70 % at 14 and later; not rolled after a P7-E Encounter in the closed week, in the Mansion, or after Let her go.
  - A stray: `strayed` true, Strangers Live +6, Arousal 0, load 2 on the part, body record +1 under Strangers and cheating, one `recent` entry `Went looking for a man at the <venue>`; no report row, no confrontation, no `planned`, and her post output that week equals the same week without it.
  - A strayed NPC with bond 20 can get a planned event next week, and the saved state is valid. Her affection never rises through the tier behaviour. `strayed` clears only with every lane's Live below 25 and attention that week, and a plan left outside the gate is removed.
  - Affection 81 with a Curious lane: 500 seeds plan no Encounter, unless her grid allows that lane's Encounter; an Encounter planned at 80 still resolves.
  - Review Focus 1.
- [ ] Expect FAIL, implement, expect PASS. Commit `feat(simulation): horny rule and silent straying`.

### Task D2.4: Balance and speed proof
**Files:** Test `simulation/src/__tests__/npc-body-balance.test.ts`; guard-bot `properties.ts`.
- [ ] **Test:** 200 seeded NPCs over 104 weeks with everyday harassment only: at 10 % the average of the four parts stays below 10; at 50 % it lies between 30 and 55. The 500-seed guard bot passes with `isNpcCondition` checked after every step. The median End Week with 100 NPCs is < 50 ms, measured by the script used for P7-E and saved as evidence, not asserted in the unit run.
- [ ] Expect PASS. Commit `test(simulation): body wear balance`.

## PR D3: outfits, scent and undress

### Task D3.1: Outfit catalog and work groups
**Files:** `data/items.json`, `data/recipes.json`, `data/validate.ts`, `trial/items.ts`, `simulation/workshop-operation.ts`, `ui/items-view.ts`, `ui/ItemCard.svelte`. Test `core/src/trial/__tests__/outfits.test.ts`.
**Produces:** `effectiveSkills(base: Skills, worn: readonly ItemDefinition[], socialClass: string | null, postTypeId?: string): Skills`. All five callers pass the NPC's post type, or nothing when she has none.
- [ ] **RED:**
  - The catalog matches the Decision 9 table; 18 new sets and 12 new recipes validate; a casual item with `mainStat`, a work item without `group`, and a Player item with `style` are each refused.
  - A rare craft set (technical +12) at a weaver gives 12 more than bare; at a farm, or with no post, 0. A full common casual outfit gives 0 everywhere. Player outfits are unchanged.
  - A v19 save with worn and stored old items loads and stays valid.
  - The item card shows style, group, exposure, comfort and beauty.
- [ ] Expect FAIL, implement, expect PASS. Commit `feat: npc outfits get styles and work groups`.

### Task D3.2: Exposure, scent and basic set
**Files:** `core/src/condition/outfit.ts` (new), `condition/rules.ts`, `simulation/npc-basics-command.ts` (new), `character-life-command.ts`, `ui/EquipmentView.svelte`. Tests `core/src/condition/__tests__/outfit.test.ts`, `simulation/src/__tests__/npc-basics-command.test.ts`.
**Produces:** `npcOutfit(session: CharacterLifeSessionState, npc: WorldNpc): { style: 'work' | 'casual' | 'lewd' | null; exposure: number; comfort: number; beauty: number; naked: boolean; braless: boolean; pantieless: boolean }`, `npcScent(npc: WorldNpc, lewd: boolean): Scent`, `SET_BASIC`.
- [ ] **RED:**
  - Exposure: work set 0; plain top and bottom 0; epic bottom and plain top 1; rags 2; only a top without rags 3; lewd set 3; nothing 4. Braless adds 1 and stays ≤ 4.
  - Only a top with rags on is 2 and not naked. Bra and panties alone, rags off, is naked.
  - Scent, first match wins: rose perfume on a permanent part → alluring; permanent, or mean 50 → heavy; Mind 80 → alluring; Mind 60 in a lewd set → alluring; Mind 59 in a lewd set at mean 30 → neutral; mean 24 → pleasant.
  - `SET_BASIC` turns each piece off and on for free for a slave, a servant and a lifelong NPC; each refusal code leaves the state byte-identical; Review Focus 3.
- [ ] Expect FAIL, implement, expect PASS. Commit `feat: exposure, scent and the basic set`.

### Task D3.3: Weekly and action effects
**Files:** `npc-body-week.ts`, `interaction/rules.ts`, `npc-interaction-command.ts`, `ui/report-letters.ts`. Tests `npc-body-week.test.ts`, `simulation/src/__tests__/npc-interaction-consent.test.ts`.
- [ ] **RED:**
  - Every cell of the spec §7.4 table, with Mind 39, 40, 59 and 60 at the edges; naked replaces braless and pantieless; a lifelong servant also loses trust 2 and affection 1, once, also with two pieces missing.
  - Taking a piece off and on again before End Week leaves the week identical to never touching it.
  - Comfort 3 lowers Stress by 3 at End Week. A Date with outfit beauty 10 gives affection +2 more, beauty 5 gives +1.
  - Consent: alluring adds 5 to Date and Intimacy; a lewd set adds 5 to Intimacy; alluring in a lewd set adds 10 to Date and 15 to Intimacy. An accepted Intimacy with an alluring NPC gives affection +2; a forced one does not.
  - Harassment: rags 20 %, lewd and alluring 35 %, naked, alluring and Corruption 100 50 %.
  - One `exposed` row per NPC who was naked, braless or pantieless, naming the state.
- [ ] Expect FAIL, implement, expect PASS. Commit `feat(simulation): outfit and undress effects`.

### Task D3.4: Exhaustion check
- [ ] **Test** in `npc-body-balance.test.ts`: 20 posted NPCs in rags, 10 seeds, 60 weeks. The mean share of not-working NPC-weeks is at most 5 percentage points above the same run with harassment switched off. If it fails, HOLD: the number is the owner's.
- [ ] Commit `test(simulation): exhaustion stays near today's level`.

## PR D4: care, surgery and sale value

### Task D4.1: Ointments and perfume
**Files:** `data/items.json`, `data/recipes.json`, `data/validate.ts`, `simulation/npc-care-command.ts` (new), `character-life-command.ts`, `ui/PotionPanel.svelte`, `ui/items-view.ts`. Test `simulation/src/__tests__/npc-care-command.test.ts`.
**Produces:** `BUY_CARE`, `APPLY_CARE`; items `ointment-1` / `-2` / `-3` (3,000 / 8,000 / 15,000 milli), `fresh-perfume` (5,000), `rose-perfume` (8,000); recipes `brew-ointment-1` (2 green leaves), `upgrade-ointment-2` (red leaf), `upgrade-ointment-3` (purple leaf), with the Heal Potion fees.
- [ ] **RED:** wear 80 with each ointment → 70, 60, 45; ointment III clears permanent, I and II do not and stop at 75 on a permanent part; a second ointment on the same part is `CARE_USED`, on another part it works, and next week it works again; no action point is spent; perfume lasts 4 weeks and the fifth week shows the natural scent; every refusal keeps the item, the Money and the state; the potion panel lists care items apart from potions and offers no "Use" for the Player.
- [ ] Expect FAIL, implement, expect PASS. Commit `feat: ointments and perfume`.

### Task D4.2: Surgery and sale value
**Files:** `npc-care-command.ts`, `ntr/rules.ts`, `world/npc-price.ts`. Tests: the same file, plus `core/src/world/__tests__/npc-generator.test.ts`.
**Produces:** `SURGERY`; `npcSellMilli(npc: WorldNpc): number` keeps its signature.
- [ ] **RED:**
  - Wear 100 and permanent → 0 and not permanent; Money −20,000 milli; Stress +10; her post gives no bonus that week, she meets no everyday harassment, and next week she works again.
  - One Hospital takes one patient a week, two take two; a closed or understaffed Hospital is refused; Review Focus 2.
  - Sale of an NPC worth 12,000: mean wear 0 → 7,560 (Pleasant), 30 → 6,840, 60 → 6,019 (level 0.88 × Heavy 0.95), 80 → 5,472. `npcValueMilli`, shop prices and auction rivals are unchanged for 50 seeds.
  - Buying at the value and selling at mean wear 0 always loses Money.
- [ ] Expect FAIL, implement, expect PASS. Commit `feat: hospital surgery and condition in the sale value`.

## PR D5: body map and descriptions

### Task D5.1: Descriptions
**Files:** `ui/npc-descriptions.json`, `ui/npc-descriptions.ts` (new), `core/character/describe.ts`, `CharacterProfile.svelte`. Test `ui/src/__tests__/npc-descriptions.test.ts`.
**Produces:** `describeSections(session: CharacterLifeSessionState, npc: WorldNpc, profile: CharacterProfile): { id: 'figure' | 'face' | 'hairSkin' | 'outfit' | 'scent' | BodyRegion; title: string; text: string }[]`; `CharacterView` gains optional `wornOutfit?: string`, used by `describeLong` in place of the job outfit.
- [ ] **RED:** 13 sections in a fixed order; each has 1–2 sentences and no unfilled `{…}` for every catalog value, level, scent and outfit state; the five wear parts have at least 2 variants per level; the same NPC gives the same text on every render; two NPCs in one state differ in at least one section over 20 ids; the outfit section names the worn set, or "rags", or that she wears nothing; marks add one sentence; a list of banned graphic and youth words is absent from the file. The Player's own text is unchanged.
- [ ] Expect FAIL, implement, expect PASS. Commit `feat(ui): npc section descriptions`. **Claude reads every text before the PR opens.**

### Task D5.2: Body map
**Files:** `NpcBodyMap.svelte`, `npc-body-map-view.ts` (new), `NpcBodyHistory.svelte`, `NpcSheet.svelte`, `npc-sheet-view.ts`. Tests `ui/src/__tests__/npc-body-map-view.test.ts`, `tests/e2e/npc-body.spec.ts`.
**Produces:** `npcBodyMapView(session, npcId): { badges: string[]; scent: string; regions: { id: BodyRegion; name: string; x: number; y: number; level: { index: 1 | 2 | 3 | 4; label: string; wear: number } | null; warning: string | null; marks: string[]; text: string; ointments: { itemId: number; label: string; reason: string | null }[]; surgery: { tileId: string; reason: string | null } | null }[] }`.
- [ ] **RED (unit):** 8 regions; hand, mouth, breast, vagina, ass have a level, armpit, belly, leg have null; `worn` 1 gives "3 more weeks without rest will make this permanent."; disabled actions carry their reason.
- [ ] **RED (e2e, 1280 and 1600):** the tab is named `Body`; no card at first; hovering a dot shows only its card and leaving hides it; a click or Enter pins it, moves focus to the card, and Escape closes it and returns focus to the dot; Tab reaches the 8 dots in order; at 375 px a tap pins; each dot shows its level number and a shape per level; the genital card's frame is named `Cover image slot`; "Open details" opens the details page of that part and Back returns to the map; applying an ointment updates the card; Review Focus 5; E09 focus rings cover every new button.
- [ ] Expect FAIL, implement, expect PASS. Commit `feat(ui): body map on the npc sheet`.

### Task D5.3: Inventory, shop card and report
**Files:** `EquipmentView.svelte`, `CharacterLifeCharacters.svelte`, `acquisition-view.ts`, `AcquisitionPanel.svelte`, `report-letters.ts`, `character-life-session.ts`, `CharacterLifeApp.svelte`. Tests: their existing unit files, `tests/e2e/npc-body.spec.ts`.
- [ ] **RED:** rags, bra and panties show "Take off" or "Put on" beside the item slots; the sheet header shows `Naked`, `Braless`, `Pantieless`; the shop card shows the lowest condition level and the scent of an NPC on offer; body report rows sit under the right NPC and the harassment row under the household; opening a save from ruleset 18 or older shows once, "Loose clothes are now Casual and no longer raise skills.", and opening the re-saved game does not; first download < 250,000 B gzip.
- [ ] Expect FAIL, implement, expect PASS. Commit `feat(ui): outfits, shop card and body report lines`.

## Order after P7-DESC

P6-C is next, then P7-H, P7-F, P7-G. The roadmap PR on `main` records this.

## Corrections

### Correction 1 (2026-12-22): D1 after its Step 0

The owner (Tân) approved these four items, verbatim: "Duyệt cả 4 theo A". Source: the Builder's Step 0 packet in `docs/codex-handoff/carry-over/p7desc-d1-local/` (mailbox `8643cb3b`), checked by the Orchestrator.

1. **Allowlist.** D1 covers the 94 paths of `allowlist.json` plus `packages/core/src/character/__tests__/session.test.ts` (95 paths). The Orchestrator found that file with a trial run on `2d9baa37`: line 194 pins the look of a generated NPC, which changes with the wider lists. The trial changed the look lists, the ruleset id and the new keys; every other failing file was already covered by the list.
2. **Split.** D1 becomes two PRs, each from the latest `main`:
   - **D1a** `feat/p7desc-d1a-condition-data` = Task D1.1, plus `condition/types.ts` with the Decision 2 types, because the catalog type uses them.
   - **D1b** `feat/p7desc-d1b-condition-state` = Tasks D1.2 and D1.3 together. State never merges without its upgrade.
3. **Environment.** The Builder reuses the existing `p7e-e4b` worktree folder on TUF with a new branch. The branch `feat/p7e-e4b-ntr-body-history` stays. Nothing is deleted.
4. **Contract details.**
   - `careWeek` and `surgeryWeek` are null or safe integers from 1 to the saved week.
   - `perfume.untilWeek` is a safe integer ≥ the saved week, like marks.
   - `meanWear` keeps fractions.
   - The skin, eye, hair, face, feature and build lists take every catalog id. **`appearance.outfit` stays `["role_default"]`**, and height, weight and measurements stay as they are: the spec (§12) does not ask for random clothes, and D3 and D5 own what an NPC wears.

### Correction 2 (2026-12-22): new PR D1c, an NPC's figure fits her build

The owner (Tân) asked for this PR, verbatim: "Thêm PR vóc dáng", after his art direction in `docs/superpowers/specs/2026-12-22-p7art-direction-notes.md`. He approved the numbers below on 2026-12-22, verbatim: "Duyệt số vóc dáng".

**Why.** Build, height, weight and measurements are rolled independently, so a heavy-set NPC can be 174 cm and 55 kg, and one NPC in three has no measurements. Descriptions (D5) and pictures (P7-ART) need a figure that agrees with itself.

**Order.** D1b → **D1c** `feat/p7desc-d1c-figure` → D2. D1b does not change. D1c starts from `main` after the D1b merge.

**Data (TRIAL)**, in `npc-generator.json`. `appearance.heightCm`, `weightKg` and `measurements` leave the file; a new closed `figure` object takes their place. Height is 155–180 cm for every build.

| Build | BMI | Waist (cm) | Weight that follows (kg) |
|---|---|---|---|
| very_slim | 17.0–18.4 | 56–60 | 41–60 |
| slim | 18.5–20.4 | 60–65 | 44–66 |
| average | 20.5–23.4 | 66–72 | 49–76 |
| sturdy | 23.5–25.9 | 72–78 | 56–84 |
| broad | 26.0–28.9 | 78–85 | 62–94 |
| heavy_set | 29.0–34.0 | 86–98 | 70–110 |

| Size | Share | Bust: chest minus waist (cm) | Hips: hips minus waist (cm) |
|---|---|---|---|
| small / narrow | 30 % | 14–17 | 22–24 |
| medium | 45 % | 19–23 | 26–30 |
| large / wide | 25 % | 26–32 | 33–40 |

**Rules.**
1. Bust and hips are rolled independently of each other and of the build, so a slim NPC can have a large bust and wide hips.
2. Weight = BMI × height², rounded to a whole kg. BMI is stored ×10 as an integer.
3. Every new NPC has measurements, with `disclosure: "unknown"` as today. The profile still hides the numbers until they are known.
4. The main random stream keeps its three draws for these fields (height, BMI, waist). Bust and hips use their own stream, `<npcId>:figure`. So every other generated value stays identical: name, age, skills, traits, value, wage, rivals, lot price, and the skin, hair, face and build of the same NPC.
5. No new save key, no ruleset change, no upgrade. Owned NPCs keep their stored figures. An NPC still on offer in a save from between D1b and D1c shows her new figure.
6. The picture size is read back from the numbers: bust below 18 is small, below 25 medium, else large; hips below 25 narrow, below 32 medium, else wide. An NPC without measurements counts as medium. D5 adds this function with its first user, the Figure text; D1c does not add unused code.

**Files.** `npc-generator.json`, `data/validate.ts`, `world/npc-generator.ts`, and the tests that pin generated figures. Step 0 lists these file:line, as for every PR; the Orchestrator supplies the list from a trial run.

**Tests.** Over 200 seeds × every source and slot: height, BMI, waist, bust and hips lie in the ranges of that NPC's build; every build, bust size and hip size appears; at least one slim NPC has both a large bust and wide hips; every generated profile is valid; every field except height, weight and measurements equals the D1b output. The validator refuses a missing or extra build, reversed or out-of-limit ranges, and shares that do not add up to 100.

### Correction 3 (2026-12-22): D2 after its Step 0

The owner (Tân) approved these five items, verbatim: "Ok theo A đi". Source: the Builder's Step 0 packet in `docs/codex-handoff/carry-over/p7desc-d2-local/` on the mailbox branch, checked by the Orchestrator.

1. **Split.** D2 is estimated at 1,950 to 2,670 changed lines without fixtures, so it becomes two PRs, each from the latest `main`:
   - **D2a** `feat/p7desc-d2a-body-week` = Tasks D2.1 and D2.2 (load, wear, marks, everyday harassment).
   - **D2b** `feat/p7desc-d2b-horny-rule` = Tasks D2.3 and D2.4 (horny rule, straying, gate, balance and speed). The `clearNtrPlanOutsideRoute` call of Decision 7 ships here.
2. **A silent stray is exactly one act:** load 2 and one body record. The extra act of a P7-E Encounter is never drawn for it.
3. **A stray does not touch next week's plan.** "No `planned`" means the stray itself plans nothing. An event that the NTR step planned for the next week in the same End Week stays, with its warning.
4. **Protection above 80 affection** reads her affection when the NTR step starts, before the weekly tier loss. An NPC at 81 who drops to 80 in that step is still protected for that plan.
5. **An active city post** for everyday harassment is an open building plus the existing `npcCityPostActive`, with the NPC working at the opening of the week. A building that lacks staff or materials counts. A paused or demolished one does not.

Contract details, set by the Orchestrator:
- **Marks:** `untilWeek` = the week of the mark + the drawn weeks − 1. The End Week that closes week W keeps the marks with `untilWeek` ≥ W + 1.
- **Stray stream:** `stray:<week>:<npcId>` takes a fourth and last draw for the Sex-exp amount. The stream is new, so no existing draw moves, and the `ntr-extra` stream is never opened for a stray.
- **Rest week:** a week in which no part of the NPC was harassed, by an NTR event or at work.

### Correction 4 (2026-12-23): D4 at its Step 0, and the beauty of the lewd sets

1. **Lewd sets get beauty 2 / 5 / 10** (common / rare / epic) in place of 0, the same as casual clothes of the same tier. The owner (Tân) decided this on 2026-12-23, verbatim: "Tăng đẹp bộ Lewd". This changes the last row of the table in Decision 9. A Date with her in a rare or epic lewd set gives 1 or 2 more affection. Exposure 3, comfort 0 and every other lewd rule stay. The three values ship in D4, with no new rule.

Details that Decision 10 leaves open, set by the Orchestrator:

2. **`REFUSAL_OPEN`** concerns the NPC who refused, as for `SET_BASIC`. Other NPCs can be treated, and care items can be bought.
3. **`NO_NEED`** also covers an ointment that would change nothing: Ointment I or II on a permanent part that is already at 75. The item is kept.
4. **One operation a week for each NPC.** A patient cannot have a second operation in another Hospital that week: `CARE_USED`. Without this rule one patient could use every operating Hospital while counting once.
5. **The count of worn weeks** goes back to 0 when treatment brings a part below 75, because only a part at the last level counts weeks (spec §5.4). At 75 or more the count stays.
6. **Perfume** used in week W is stored with `untilWeek` = W + 3.
7. **A planned NTR event** of the surgery week is not cancelled. Surgery removes the post bonus and everyday harassment only.

### Correction 5 (2026-12-23): two rules of D4 written out after TASK-31

Neither item changes a rule. TASK-31 read the first one differently and asked for the second one in writing.

1. **Perfume counts in the sale.** Spec §6 puts perfume first in the scent order, and gives Pleasant +5 % and Heavy −5 % on the sale value; §11 uses that scent. Point 5 above leaves out clothes only. So Fresh perfume sells as Pleasant, and Rose as Alluring (no change), also when her natural scent is Heavy. The best sale is still 63 % of her value.
2. **An operating Hospital, for surgery, is judged alone.** Decision 10 uses the `BUY_POTION` conditions, and those test each shop against the whole stock of Gold and Herbs at that moment. Two staffed Hospitals therefore count as two, also when the Herbs would last for only one of them at End Week. Every operation still costs 20 Money. Workshops keep their own weekly supply order.

### Correction 6 (2026-12-23): Hospitals share the Herbs, owner decision

Owner Tân, verbatim, asked whether two Hospitals may each operate when the Herbs are enough for one: "Khi chỉ đủ 1 nơi thì nên chỉ chọn 1 trong 2 nơi sau đó nơi còn lại ko nhận sẽ đc report là fail do thiếu thuốc".

This **replaces Correction 5.2** and, for surgery, the Herbs condition of Decision 10.

1. For surgery, the enabled, fully staffed Hospitals that can pay their upkeep share the Herbs in stock. They are supplied in town order, 1 Herbs for each level, and a Hospital that does not get its full amount is passed over. This is the order of End Week, so the Hospital that may operate is the one the week supplies.
2. A Hospital left without Herbs refuses the operation with `NO_HERBS`: "Surgery failed: this Hospital is short of Herbs." Nothing is spent. With no Herbs at all the answer is the same, no longer `NO_SHOP`.
3. The week allows one patient for each supplied Hospital. `HOSPITAL_FULL` now reads "Every Hospital with Herbs has a patient this week."
4. The week report already names a Hospital without Herbs ("Hospital idle, no Herbs."). D5 shows the refusal beside the surgery button.
5. Buying (`BUY_CARE`, `BUY_POTION`) does not change: each shop is still judged alone. Planning still reserves nothing: Herbs are spent at End Week only.

### Correction 7 (2026-12-23): D5 allowlist and details

The owner (Tân) approved three more product files for D5, verbatim: "Duyệt thêm 3 file". All three change what is shown, not a rule, number or save.

| File | Why |
|---|---|
| `packages/ui/src/TileManagement.svelte` | the Casual notice when a save is loaded during a game |
| `packages/ui/src/items-view.ts` | the weekly change beside missing basic pieces (TASK-29) |
| `packages/simulation/src/character-life-observation.ts` | the data view that the browser tests compare with the screen names what she really wears |

Details set by the Orchestrator:

1. **Care buttons** come from `careActions(session, npcId, part)`, not from `regions[].ointments` and `regions[].surgery` in `npcBodyMapView`. The game command itself is tried on a copy, so the reason on screen is always the real rule. Each Hospital has its own button, so the one without Herbs says so. `part` null gives the perfume buttons, which the plan did not name.
2. **Only a pinned card has buttons.** A preview closes when the pointer or the focus leaves its dot, so its buttons could not be reached.
3. **Badges:** `Naked` stands alone, because naked replaces the two missing pieces (the same as in the Inventory tab).
4. **The five sections about her as a whole** (Figure, Face, Hair and skin, Outfit, Scent) are on the Profile tab. The eight region texts are on the cards of the map.
5. **The shop card** shows the level of her weakest part, and the scent without clothes, as the sale value does.

### Correction 8 (2026-12-23): texts and previews after TASK-34

Found by the independent review of PR #159. Each point applies a rule of the approved spec. No rule or number of the game changes.

1. **What she wears** (spec §12, "names what she really wears"). Without rags, the bra and the panties are named when no other piece covers them: "only a bra and panties", "only the Retainer's Plain Top and panties". "Nothing" is only for nothing at all. She still counts as naked, with the Naked badge. A text with "only" has its own two endings in place of those for a full outfit.
2. **Marked skin** (§5.5, §12). A marked region never reads "smooth" or "evenly coloured". Fresh parts and the three mark-only regions have their own texts for that.
3. **Preview** (§13). The pointer and the focus each keep their own dot. The newer one shows its card; when it leaves, the other one shows again. Escape, Back and a second press close both. Escape works wherever the focus is on the page, except in an open dialog; the focus returns to the dot only when it was inside the card (TASK-35).
4. **Old-save notice.** It ends when the first window opens, because every window repeats the status line.
5. **Later task, not D5:** a check of care actions without a copy of the game, so that a card with many buttons opens faster with 100 NPCs. It changes `npc-care-command.ts`.

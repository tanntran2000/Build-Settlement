# P6-C Adult Items, Underwear, Potions and Books Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** The Player shapes an NPC with what she wears, drinks and reads, and she answers back by Mind: a Light NPC takes things off, a Dark one is bored by plain clothes.

**Architecture:** New items and recipes in the existing catalogs, with one new field `intimate`. New per-NPC state joins `condition`, in one save change. A pure `condition/gear.ts` computes what worn items do; `runBodyStep` applies it. A new command file sells and gives items. The screens read the same pure functions.

**Tech Stack:** TypeScript, Svelte 5, Vite, Vitest, Playwright. No new dependency.

**Spec:** `docs/superpowers/specs/2026-12-24-p6c-adult-items-design.md` v0.1 on `docs/p7-npc-design`. G1 approved by the owner (Tân) on 2026-12-24, verbatim: "Duyệt spec P6-C".

**Plan approval:** the owner (Tân) approved this plan on 2026-12-24, verbatim: "Duyệt plan, làm C1". This includes the 4 differences from the spec below.

**Base:** `main` `e83a1512`. **Branches:** `feat/p6c-c1` … `feat/p6c-c4`, each from the latest `main` after the previous PR merges.

**Execution:** already fixed by the owner. Claude drafts and tests in the cloud, the Builder on TUF applies, checks and pushes, Codex Cloud reviews at G4, Tân or dot merges.

## Global Constraints

- All NPCs are adult women (18+). Text is evocative, never graphic, never youth-coded. No act is described. No image is drawn or prompted: every frame ships empty.
- UI, commits, PRs and in-game text are in English. No other game is named.
- LAW-02: core and simulation are pure TypeScript. The UI dispatches commands and never writes state.
- LAW-03: every new roll has its own salt or stream (Decision 6). No existing stream gains or loses a draw: Town Market offers, weekly finds and material drops stay identical for the same seed.
- LAW-04: a refused command leaves the session byte-identical. Every stat is clamped to 0–100.
- LAW-06: ruleset `tile-society-20`. A failed upgrade leaves the source text unchanged.
- Every number is TRIAL and lives in data. Validator errors read `<file>#<path>: <rule>`.
- Budgets: a 100-NPC save ≤ 1,048,576 B; median End Week with 100 NPCs < 50 ms; first download < 250,000 B gzip (220,631 B now); 1280 and 1600 px first, existing 320 and 375 px tests keep passing.
- RED before product edits; RED totals are measured, not computed. No assertion, expected value, timeout or threshold is loosened. An existing test that changes is listed at Step 0, file:line before → after, and is released by the approval of this plan only when it follows from a rule in the spec; anything else is a HOLD.
- Every PR runs AGENTS §6 gates 1–7 and the full `CI=1` smoke at its exact head, with evidence in `docs/verification/p6c-c<N>-pr<M>/`.
- A PR whose Step 0 shows more than about 1,500 changed lines (fixtures excluded) goes back to the owner with a proposed split at a task boundary.

## Review Focus

1. **Full inventory and full storage when she wants to take something off:** she keeps it on, nothing is lost, nothing is reported (C2).
2. **The chosen condom is sold or destroyed while her refusal is open, and the act is then forced:** the act goes on without it, and nothing crashes (C3).
3. **Love Potion near the top or the bottom:** at affection 95 only 5 is added and only 5 goes away; if a fight that week took affection below the gain, it stops at 0 (C3).
4. **An NPC sold, released or gone while a potion works or 14 pieces are worn:** her effects leave with her, her gear is returned or the sale is refused as today, and nobody else changes (C1, C3).
5. **Taking a toy off and putting it on again within one week:** the count of weeks neither restarts nor grows, so toggling gains nothing (C2).

## Points where the plan differs from the spec (approved with the plan)

1. **A break is a whole week without the piece.** The count belongs to the item. Taking the same piece off and on inside one week does not restart it; a different piece, or one closed week without it, does.
2. **Boredom is a switch in the data** (`boredom.enabled`), false in C2 and true in C3, because spec §14 wants it only when underwear can be bought.
3. **Crafted-only goods:** the Smithy recipes of consumables and the paper family follow a fee table by output, not the potion tiers.
4. **The gear step works on the part's wear after use by people.** People first, then the item; so an item can never add the point that reaches 75.

## Decisions

1. **Item field.** `ItemDefinition.intimate?: { type: 'toy' | 'piercing' | 'underwear' | 'keepsake'; arousal: number; max?: number }`. Toys, piercings and the keepsake are accessories; underwear is an outfit with `beauty` and without style, group, exposure or comfort. None of them needs a skill. `Slot` gains `mouth`, `bra`, `panties`; `isOpenItemSlot` accepts all 15; `NPC_ONLY_SLOTS` = nipple, vagina, anus, mouth, bra, panties. `isMarketItem(d)` = wearable and no `intimate`; it replaces `isWearable` in `drawItemMarket`, the weekly find, the legendary pool and the market check of a save.

   | Id | Name | Rarity | Slot | type, arousal, max |
   |---|---|---|---|---|
   | `nipple-ring` | Nipple Ring | common | nipple | piercing 1, 3 |
   | `nipple-barbell` | Nipple Barbell | rare | nipple | piercing 1, 4 |
   | `gem-barbell` | Gem Barbell | epic | nipple | piercing 1, 5 |
   | `bullet-vibrator` | Bullet Vibrator | common | vagina | toy 2 |
   | `dildo` | Dildo | rare | vagina | toy 3 |
   | `buttplug` | Buttplug | common | anus | toy 2 |
   | `gem-buttplug` | Gem Buttplug | epic | anus | toy 4 |
   | `mouth-gag` | Mouth Gag | common | mouth | toy 2 |
   | `lace-bra`, `satin-bra`, `silk-bra` | Lace / Satin / Silk Bra | common, rare, epic | bra | underwear 0, beauty 2 / 4 / 6 |
   | `lace-panties`, `satin-panties`, `silk-panties` | Lace / Satin / Silk Panties | common, rare, epic | panties | underwear 0, beauty 2 / 4 / 6 |
   | `used-condom` | Used Condom | common | necklace | keepsake 1 |

   Consumables: `lust-potion`, `love-potion`, `berserker-potion` (rare; 8, 15, 8), `mindbreak-potion` (epic, 40), `condom` (common, 3), `magic-condom` (rare, 8), `lust-book`, `perverse-book` (rare, 15), `magic-book` (epic, 30), `rose-quartz`, `maiden-pearl` (rare, 15). Materials without a building: `steel` (rare, metal, 3), `water`, `purple-powder`, `black-powder`, `purple-paint`, `black-paint`, `book` (common, paper family, 1). `building` becomes optional for materials, and the weekly drop skips those without one.
2. **Recipes** (spec §9.3). `upgrade-` recipes where one item and one material of the next rarity and the slot's family make the next tier (barbells: metal; satin, silk: cloth). Everything else is `make-<output>` of kind `fixed`. `CRAFT_TRIAL.slotFamily` gains nipple: metal, bra and panties: cloth, vagina, anus and mouth: paper. `CRAFT_TRIAL.fees.fixed: Record<string, number>` holds the fee by output; outputs listed in the new `CRAFT_TRIAL.brews` belong to Hospital and Drug Store, all other `make-` outputs to the Smithy. A recipe has at most one finished item as input, count 1 (validated). Potions: `make-lust-potion` 2 red leaves; `make-love-potion` red and purple leaf; `make-berserker-potion` red leaf and 2 green leaves; `make-mindbreak-potion` 2 purple leaves.
3. **Weekly numbers** in `npc-condition.json`:
   ```
   "gear": { "arousalCap": 8, "piercingEvery": 4, "light": { "stress": 2, "stressCap": 6, "underwearStress": 1 },
             "underwearConsent": 2, "gag": { "obedience": 1, "negotiation": -20 },
             "longWeek": 4, "wear": 3, "wearCap": 74,
             "takeOff": { "base": 40, "perObedience": 0.3, "min": 10 } },
   "boredom": { "enabled": false, "work": { "stress": 2, "obedience": -1 }, "casual": { "stress": 1 },
                "takeOff": { "base": 30, "perObedience": 0.2, "min": 10 } },
   "lust": { "longWear": 1, "drift": 1, "riseMin": 5, "percentPerPoint": 10, "capPercent": 60, "pheromoneWeeks": 2 },
   "potions": { "lust-potion": { "arousal": 30, "lust": 5 }, "love-potion": { "affection": 10, "consent": 10 },
                "berserker-potion": { "combat": 10, "weeks": 2, "stressAfter": 15 },
                "mindbreak-potion": { "obedience": 20, "mind": 15, "trust": -15, "resentment": 10, "stress": 20 } },
   "books": { "lightStress": 3, "lust-book": { "lust": 5, "part": "vagina", "sexExp": 5 },
              "perverse-book": { "mind": 5, "part": "ass", "sexExp": 5 }, "magic-book": { "skill": 3 } },
   "condoms": { "magic-condom": { "lust": 1, "arousal": 10 } },
   "stones": { "rose-quartz": 5, "maiden-pearl": -5 },
   "drugStore": { "always": ["lust-potion", "love-potion", "berserker-potion", "mindbreak-potion", "condom", "water", "purple-powder", "black-powder"],
                  "hospital": ["lust-potion", "love-potion", "berserker-potion", "mindbreak-potion"], "shelf": { "common": 2, "rare": 1, "epic": 1 }, "steelBps": 600 }
   ```
   `ITEM_TRIAL.storageCap` 10 → 20.
4. **State.** `NpcCondition` gains, after `basics`:
   ```
   lustOpen: number; pheromoneUntil: number | null;
   gear: Record<'nipple' | 'vagina' | 'anus' | 'mouth', { itemId: number; weeks: number } | null>;
   doses: Record<'lust' | 'love' | 'berserker' | 'mindbreak', number | null>;
   loveGain: number; berserkUntil: number | null; bookWeek: number | null
   ```
   `isNpcCondition` requires exact keys; `lustOpen` 0–100; `weeks` and `itemId` safe integers ≥ 1; doses and `bookWeek` null or 1…week; `pheromoneUntil` and `berserkUntil` null or ≥ week; `loveGain` 0–10 and above 0 only when `doses.love` = week. `freshCondition(lust = 0)` sets `lustOpen`; the generator and the upgrade pass her Lust. `ItemsState` gains `drugShelf: { defId: string; priceMilli: number }[]` as its last required key (at most 4, only items the shelf can draw). `player.actions.pending` may carry `condom: number`, only for Intimacy, like `venue` for a Date.
5. **Ruleset** 19 → 20 as in P7-DESC D1b: new `persistence/src/upgrade-v19.ts`, and `upgrade-v18.ts` freezes the v19 shape and finishes through it. `session-records.ts` accepts `drugShelf`. The shelf of an upgraded save is `drawDrugShelf(seed, week)`.
6. **Random.** `npcLifeRandom` salts `takeoff:<week>:<npcId>` (draws: happens, which), `bored:<week>:<npcId>` (happens), `pheromone:<week>:<npcId>` (happens); `<week>` is the closed week. `ITEM_STREAM_SALT` gains `steel: 0x49545331` and `drug: 0x49544431`.
7. **Pure functions** in new `core/src/condition/gear.ts`:
   ```
   gearWeek(session, npc): { arousal: number; stress: number; obedience: number }   // §5.3, §5.4, §6.1, §6.2; no boredom
   boredomWeek(session, npc): { stress: number; obedience: number; casual: boolean } // §6.3; zeros while disabled
   takeOffPercent(npc, rule: 'takeOff' | 'boredom'): number                          // Math.floor, never below min
   underwear(session, npc): { pieces: number; beauty: number }
   isGagged(session, npc): boolean
   gearPreview(session, npc, defId): { arousal: number; stress: number; takeOff: number | null }
   ```
   `applyWearWeek(part, harassments, restWeek, longGear = false)`: with `longGear` the part does not rest, and after today's result `wear < 74` becomes `min(74, wear + 3)`. The `worn` count is computed before the gear is added.
8. **End Week.** `settleLove(npcs)` runs before `runNpcLifeWeek`. In `runBodyStep`: horny rule, harassment and load as today; wear with `longGear`; `settleOutfit` with outfit, gear and boredom effects; Lust (+1 or −1), pheromone roll, `lustOpen`; taking off; gear weeks; then berserker, pheromone, perfume and marks end. Stimulated this week means: an Intimacy in the closed week, a Lust Potion or Lust Book dose of the closed week, or any worn toy, piercing or keepsake. Pieces go to the inventory while it has room, then to the storage, through one helper `returnItems(items, list, week): ItemsState | null` that `returnEquippedToStorage` also uses.
9. **Report.** `InteractionReport.body` lines gain `'takeOff' | 'bored' | 'pheromone' | 'potion'`. Texts in `npc-condition.json`: `"{name} took off her {item}: she hated it."`, `"{name} took off her Casual clothes: they bored her."`, `"{name} smells of desire: her Lust rose fast."`, `"{name}: the Berserker Potion wore off."`
10. **Commands** (planning phase, `expectedRevision`, no action point), in new `simulation/src/npc-gift-command.ts`:
    - `BUY_DRUG { tileId, defId }`: goods of `drugStore.always` at an enabled Drug Store, `drugStore.hospital` at an operating Hospital; materials go to the materials, up to the stack limit.
    - `BUY_SHELF { tileId, offerIndex }`: Drug Store only; the offer leaves the shelf.
    - `GIVE_ITEM { itemId, npcId, skill? }`: potions and books; `skill` only for the Magic Book. Refusals: `DOSE_USED`, `BOOK_USED`, `STILL_ACTIVE` (Berserker), `LIFELONG` ("She serves you by choice. She will not drink this."), `NO_NEED` (skill already 100), `REFUSAL_OPEN`, `UNKNOWN_NPC`, `ITEM_UNKNOWN`.
    - `NPC_ACTION` Intimacy and `ANSWER_NOTICE` accept of a request take an optional `condom` item id. `NPC_ACTION` Gift finds the item in inventory, consumables or storage.
    - `giftAvailability(state, raw)` and `careAvailability(state, type, raw)` give the refusal or null without a copy; the commands call them first, and the screens use them.
11. **UI files.** `NpcGiftPanel.svelte` and `npc-gift-view.ts` (new) own potions and books on her sheet; `DrugStorePanel.svelte` (new) owns the shop. Both load lazily.

## File allowlist

```
C1  core: data/{items,recipes,npc-condition,tuning}.json, data/validate.ts, trial/{items,recipes,society}.ts, condition/{catalog,types,invariants,rules}.ts,
    interaction/{types,invariants}.ts, world/npc-generator.ts, index.ts
    simulation: tile-trial-week.ts (pools only)      ui: acquisition-view.ts, items-view.ts, character-life-session.ts, world-npc-session.ts, world-session.ts
    persistence: upgrade-v19.ts (new), upgrade-v18.ts, session-records.ts, character-life-save.ts, world-session-save.ts, index.ts
C2  core: condition/{gear (new),rules,outfit}.ts, trial/items.ts, interaction/{rules,types}.ts, index.ts
    simulation: npc-body-week.ts, npc-interaction-command.ts, workshop-operation.ts      ui: report-letters.ts
C3  core: data/npc-condition.json (switch), trial/items.ts, condition/rules.ts, interaction/{rules,types}.ts, world/npc-life.ts, index.ts
    simulation: npc-gift-command.ts (new), npc-care-command.ts, npc-interaction-command.ts, household-week.ts, npc-body-week.ts, tile-trial-week.ts,
    workshop-operation.ts, character-life-command.ts
C4  simulation: character-life-observation.ts, only if a new field needs it
    ui: EquipmentView, ItemCard, NpcBodyMap, NpcSheet, NpcActionsPanel, HouseholdNotice, PotionPanel, TileManagement (.svelte), NpcGiftPanel and DrugStorePanel (new),
    items-view.ts, npc-body-map-view.ts, npc-sheet-view.ts, npc-actions-view.ts, npc-gift-view.ts (new), report-letters.ts, npc-descriptions.{json,ts}
    tests/e2e: npc-items.spec.ts (new), npc-body.spec.ts, items.spec.ts
```
C2 and C3 also add to `guard-bot/{commands,properties}.ts`. Every PR also touches its new unit tests and the existing tests released at its Step 0.

**Every PR starts with Step 0 (read-only):** each existing test, fixture, pin and literal it changes and each file outside the allowlist, with proof from `origin/main`, plus the estimated size. **Every PR ends with** gates, smoke and §6 evidence.

---

## PR C1: data, state, ruleset 20

### Task C1.1: Items, materials and recipes
**Files:** the data files, `data/validate.ts`, `trial/{items,recipes}.ts`, `simulation/tile-trial-week.ts`. Test `core/src/trial/__tests__/adult-items.test.ts`.
**Produces:** `ItemDefinition.intimate`, `Slot`, `NPC_ONLY_SLOTS`, `isOpenItemSlot`, `isMarketItem(d: ItemDefinition): boolean`, `returnItems(items: ItemsState, list: readonly ItemInstance[], week: number): ItemsState | null`.
- [ ] **RED:**
  - The catalog equals the tables of Decision 1; the owner's 11 recipes and the additions equal spec §9.3.
  - Refused by the validator: a Player item in an NPC-only slot; `intimate` on a consumable; a toy with a skill; underwear with a style; a recipe with two finished items; a `make-` recipe without a fee; a paper-family output at a Hospital.
  - No recipe sells for at least its inputs' sale value plus the fee (all recipes, also the old ones).
  - For 200 seeds × 10 weeks, `drawItemMarket` and the weekly find equal a snapshot taken from `main`, and no result has `intimate`.
  - 14 worn pieces, 45 in the inventory, empty storage: 5 go to the inventory, 9 to the storage. With 50 and 7 the result is null and the input is unchanged. A sale is then refused with today's text.
- [ ] Run `npx vitest run packages/core/src/trial/__tests__/adult-items.test.ts`, expect FAIL. Implement. Expect PASS. Commit `feat(core): adult items, materials and recipes`.

### Task C1.2: State and ruleset 20
**Files:** `condition/*`, `interaction/{types,invariants}.ts`, `world/npc-generator.ts`, persistence and session files. Tests `core/src/condition/__tests__/npc-gear-state.test.ts`, `persistence/src/__tests__/upgrade-v19.test.ts`.
**Produces:** Decision 4 types, `freshCondition(lust?: number)`, `drawDrugShelf(seed: number, week: number): ItemsState['drugShelf']`, `V19_RULESET`, `upgradeV19City`, `upgradeV19WorldSession`, `upgradeV19NpcWorldSession`, `upgradeV19Session(raw: unknown, week: number)`.
- [ ] **RED:**
  - Each rule of Decision 4 rejects its broken case. `pending.condom` is accepted for Intimacy and refused for a Date.
  - The shelf has 2 common, 1 rare and 1 epic at 5, 15 and 40 Money, is the same for the same seed and week, and never holds a Used Condom or a Magic Condom. Over 500 weeks every item it can draw appears.
  - Every `society-v19` fixture upgrades; the path diff is exactly the ruleset, `items.drugShelf` and the new `condition` keys, with `lustOpen` equal to her Lust. v14 to v18 reach v20 through the chain; a broken text is refused and unchanged.
  - A v19 session with an open refusal, a planned event, an auction lot and craft orders upgrades, answers the refusal and ends the week.
  - 100 NPCs with 14 pieces and all new fields filled round-trip byte-identically and stay ≤ 1,048,576 B.
- [ ] Expect FAIL, implement, generate `society-v20/`, expect PASS. Commit `feat: ruleset 20 with npc gear and drug shelf`.

## PR C2: weekly rules

### Task C2.1: What worn pieces do
**Files:** `condition/{gear,outfit,rules}.ts`, `trial/items.ts`, `interaction/rules.ts`, `simulation/{npc-body-week,npc-interaction-command,workshop-operation}.ts`. Tests `core/src/condition/__tests__/gear.test.ts`, `simulation/src/__tests__/npc-gear-week.test.ts`.
**Produces:** Decision 7.
- [ ] **RED:**
  - Arousal, Dark (Mind 60): Buttplug 2; Buttplug and Dildo 5; Gem Barbell in its 17th week, Gem Buttplug and Dildo 12 → 8. Mind 59: the same three cases give 1, 3, 6.
  - A Nipple Ring gives a Dark NPC 1 in weeks 1–4, 2 in 5–8, 3 from 9 on.
  - Light (Mind 39): one toy Stress +2, four +6 (not 8), a lace bra and panties +2 more. Mind 40 gives none.
  - Sensual underwear clears Braless and Pantieless with the basic pieces off, and leaves exposure and the flags alone. Braless exposure goes away under a sensual bra.
  - Date with outfit beauty 5 and underwear beauty 12 gives affection +3 on top of the Date, instead of +1 without it. Consent for Intimacy is +4 with both pieces, +0 for a Date.
  - Gag: obedience +1; Talk and mouth Intimacy are refused with `GAGGED`, "She cannot answer with the gag on."; negotiation −20 at Town Market and Town Hall, 0 at a Farm, never below 0.
  - Boredom while disabled gives zeros. Enabled in the test: Dark in a Work set +2 and −1; with one sensual piece 0; common Casual +1; an epic top (exposure 1) 0; rags and Lewd 0; Mind 59 gives 0.
- [ ] Expect FAIL, implement, expect PASS. Commit `feat: weekly effects of worn intimate items`.

### Task C2.2: Taking off, long wear, Lust and pheromone
**Files:** `simulation/npc-body-week.ts`, `condition/rules.ts`, `interaction/types.ts`, `ui/report-letters.ts`. Tests: `npc-gear-week.test.ts`, `ui/src/__tests__/report-letters.test.ts`.
- [ ] **RED:**
  - `takeOffPercent` at obedience 0, 50, 100: 40, 25, 10; boredom 30, 20, 10. Over 2,000 seeded weeks at 25 % the rate lies between 22 % and 28 %.
  - One success takes off exactly one piece, which is in the inventory with the same id; a Mind 40 NPC never does. A bored NPC takes off all Casual pieces together, only with rags on, never a Work set.
  - Review Focus 1 and 5.
  - From wear 0 with a Buttplug and no use: 0 after 3 closed weeks, 3 after the 4th, 74 after the 28th and later, never permanent in 200 weeks. From 80 with use by people: the item adds nothing, today's `worn` count goes on, and an unused week does not lower the wear while it is worn.
  - Lust: 50 with base 30 and nothing → 49; at base → unchanged; with a toy in weeks 1–3 unchanged, from the 4th +1; with an Intimacy +2 and no fall.
  - Pheromone: a rise of 4 never rolls; 5, 6 and 10 give 50, 60 and 60 %; it makes a Mind 20 NPC Alluring for the 2 opened weeks and not the third; mean wear 50 still smells Heavy; perfume wins.
  - Same seed and commands twice, and saving before End Week, give identical state. One line each for taking off, boredom and pheromone.
- [ ] Expect FAIL, implement, expect PASS. Commit `feat(simulation): taking off, long wear, Lust and pheromone`.

### Task C2.3: Balance
**Files:** Test `simulation/src/__tests__/npc-gear-balance.test.ts`; guard bot.
- [ ] **Test:** 20 posted NPCs, 10 seeds, 60 weeks without any P6-C item: the share of not-working NPC-weeks equals today's within 5 percentage points, also with boredom enabled for NPCs in their usual clothes; report both numbers to the owner. Guard bot 500 seeds, 0 failures. Median End Week with 100 NPCs and 14 pieces each < 50 ms, saved as evidence.
- [ ] If the limit fails, HOLD: the number is the owner's. Commit `test(simulation): gear balance`.

## PR C3: shop, potions, books, condoms

### Task C3.1: Drug Store and Steel
**Files:** `npc-gift-command.ts`, `tile-trial-week.ts`, `character-life-command.ts`. Test `simulation/src/__tests__/npc-gift-command.test.ts`.
**Produces:** `BUY_DRUG`, `BUY_SHELF`, `giftAvailability`.
- [ ] **RED:** each good costs its price once and lands in the right list; every refusal (closed shop, no Money, full list, 999 of a material, Condom at a Hospital, wrong index) leaves the state byte-identical; the shelf changes each week and never moves the Town Market; a Mine with a working NPC finds Steel in 5–7 % of 5,000 seeded weeks, none without an NPC, and the Silver found is identical to `main`. The owner's 11 recipes can be ordered and delivered end to end from bought or dropped materials.
- [ ] Expect FAIL, implement, expect PASS. Commit `feat: drug store goods, weekly shelf and steel`.

### Task C3.2: Potions and books
**Files:** `npc-gift-command.ts`, `npc-care-command.ts`, `household-week.ts`, `npc-body-week.ts`, `trial/items.ts`, `workshop-operation.ts`, `interaction/rules.ts`, `world/npc-life.ts`, `data/npc-condition.json`.
**Produces:** `GIVE_ITEM`, `settleLove(npcs: WorldNpc[]): void`, `addSexExp(life: NpcLife, part: SexPart, gain: number): void` (moved out of `completeConsentAction`, same results), `careAvailability`.
- [ ] **RED:**
  - Each potion and book gives exactly the numbers of Decision 3, clamped; the second dose of a kind in a week is refused, the next week it works; no action point is spent.
  - Love: consent +10 this week; at End Week the gain goes away before the lifelong question, so 70 + 10 never raises that notice; Review Focus 3.
  - Berserker: combat +10 at a Watch House for exactly 2 closed weeks, at most 100, then Stress +15 and one line; a dose while active is `STILL_ACTIVE`.
  - Mindbreak: works on a Slave and a Servant, refused for a lifelong servant.
  - Magic Book: 98 → 100; at 100 refused. Sex-exp rises a level at the old limits.
  - `boredom.enabled` is true, and the C2.1 boredom cases now hold without the test switch.
  - `giftAvailability` and `careAvailability` agree with the command for every case above, and 5 checks with 100 NPCs take < 5 ms together (measured, saved as evidence).
- [ ] Expect FAIL, implement, expect PASS. Commit `feat: potions and books`.

### Task C3.3: Condoms and gift stones
**Files:** `npc-interaction-command.ts`, `household-week.ts`, `interaction/{types,rules}.ts`.
- [ ] **RED:** two acts on one part in a week (no extra act drawn) wear 6 without a condom, 0 with one each; the body record is the same; one condom leaves and one Used Condom arrives, or none when the inventory is full; a refused act keeps it; a forced one uses it; Review Focus 2. Magic: Lust +1 and Arousal 10 after the act. A request takes one as well. Rose Quartz: affection as a rare gift and Mind +5; Maiden Pearl −5; both from the inventory and from storage; Review Focus 4.
- [ ] Expect FAIL, implement, expect PASS. Guard bot with all new commands, 500 seeds, 0 failures. Commit `feat: condoms and gift stones`.

## PR C4: screens

### Task C4.1: Equipment and Body
**Files:** `EquipmentView`, `ItemCard`, `NpcBodyMap`, their views, `npc-descriptions.*`. Tests: their unit files, `tests/e2e/npc-items.spec.ts`.
- [ ] **RED:** an "Intimate" group with the 6 slots for an NPC and none for the Player; the card shows "Arousal +2 a week · Stress +2 a week · may take it off (25%)" for that NPC; the region card names the worn piece, and in its 3rd week adds "Another week will start to wear this part."; the outfit text names sensual underwear when it shows; keyboard only and 375 px touch reach every slot.
- [ ] Expect FAIL, implement, expect PASS. Commit `feat(ui): intimate slots and body map items`.

### Task C4.2: Potions, books, condoms, shop and Letters
**Files:** `NpcGiftPanel`, `DrugStorePanel`, `NpcActionsPanel`, `HouseholdNotice`, `NpcSheet`, `TileManagement`, `PotionPanel`, their views, `report-letters.ts`. Tests: unit, `npc-items.spec.ts`, `items.spec.ts`.
- [ ] **RED:** every button uses the game's own refusal text; the Magic Book asks for a skill; Mindbreak shows its price in numbers before the click; Intimacy and a request offer "No condom" first; the gift list groups Inventory and Storage; the shop shows goods and shelf; the sheet shows "Lust 46, up 6 this week" and "Alluring: her Lust rose fast"; the four new lines sit under the right NPC in Letters; one Escape closes only the topmost of tooltip and card.
- [ ] Expect FAIL, implement, expect PASS. First download < 250,000 B gzip. Commit `feat(ui): potions, books, condoms and drug store`. **Claude reads every text before the PR opens.**

## Order after P6-C

P7-H, P7-F, P7-G, then marriage and mood, P7-ART, Journal, Activity, difficulty, Pregnancy. The roadmap PR on `main` records this.

## Corrections

**Correction 1 (Orchestrator, 2026-12-24, found while drafting C1).** Neither point changes a rule or a number.

1. **Recipe rows move from C1 to C3.** Spec §13 says the new items cannot be obtained before the shop PR, but a recipe row can be ordered at once, some from materials the Mine and the Herb Garden drop today. C1 ships the fee table, the brew list and the slot families; C3 ships the rows, with the C1.1 test that no recipe sells for its inputs plus the fee.
2. **The shelf changes at End Week from C1 on.** An upgraded save draws the shelf of its current week. If a live game kept the shelf of week 1 until C3, the two would differ. `tile-trial-week.ts` therefore draws `items.drugShelf` each week in C1 already; nothing can be bought from it before C3.

**Decision on the size of C1 (owner Tân, 2026-12-24).** C1 has about 1,600 changed lines without fixtures (1,331 added, 271 removed; about 430 are data rows), above the limit of about 1,500. Asked whether to keep one PR or split it in two, he answered, verbatim: "Giữ một PR C1".

**Correction 2 (after TASK-37, 2026-12-24).** The review of C1 found that a save changed by hand could hold values that the game cannot trust. The owner (Tân) added two product files to C1, verbatim: "Duyệt thêm 2 file" (`simulation/src/npc-body-week.ts`, `core/src/world/npc.ts`).

1. **Effects end from C1 on.** Decision 8's last step moves forward: at End Week `pheromoneUntil` and `berserkUntil` become null after their last week, and `loveGain` becomes 0. The Berserker's Stress and line, and the affection that the Love Potion takes back, stay in C3: `settleLove` reads `loveGain` before this step clears it.
2. **Ruleset 19 is checked as it was.** The upgrade refuses the 33 new items, more than ten stored pieces, and a condom in an open refusal.
3. **Shelf.** Offers by rising rarity, no more of one rarity than a draw holds, at the catalog price.
4. **Gear record.** `itemId` is below `nextItemId`. C2 counts a week only when the record names the piece she wears in that slot.
5. **Validators.** The Hospital lists hold potions only.
6. **For C2:** End Week with 100 NPCs who each wear 14 pieces took a median of about 56 ms in the cloud (8 pieces on `main`: 44 to 56 ms). C2 measures this case on TUF and in the cloud before C3 makes it reachable; the limit is 50 ms.

**Correction 3 (Orchestrator, 2026-12-24, found while drafting C2).** No rule and no number of the spec changes.

1. **One more product file in C2.** With a gag on, an NPC could still be answered with the mouth when the request was her own. The check sits in `simulation/src/household-week.ts`, which only C3 had. The owner (Tân) added it to C2, verbatim: "Duyệt thêm 1 file".
2. **Files C2 does not need.** `workshop-operation.ts` and `ui/report-letters.ts` already pass the post and the lines on; tests cover both. The bot command generator stays as it is, because no command is new.
3. **Weeks of a piece.** The record of a slot is written at End Week from what she wore when the week closed, before she takes anything off. A piece that comes off and on again inside one week keeps its count; one closed week without it starts again at 1. The open week counts, so the first week of a piercing is week 1.
4. **One sum, one limit.** Outfit, gear and boredom are added together before Stress, Arousal and obedience are clamped to 0 to 100.
5. **Pheromone** compares Lust after this week's +1 or −1 with `lustOpen`, then `lustOpen` becomes the new Lust.
6. **Order of owners.** When she takes a piece off, `items.equipped` is sorted again by the first item id of each owner, in the new helper `takeOffItems`, as the equip command does. `returnItems` copies its lists instead of the whole item state.
7. **`potion` lines** arrive with the potions in C3, and so does the Lust Book as stimulation. `bookWeek` alone does not say which book she read, so C3 must decide how to store that before it codes.
8. **Balance (C2.3), measured in the cloud,** 20 posted NPCs, 10 seeds, 60 weeks, no new item: NPC-weeks without work are 60.4 % on `main`, 60.4 % in C2 as shipped, and 63.0 % with boredom switched on (+2.6 points, limit 5). When all 20 are Dark, boredom adds 8.1 points; the plan sets no limit for that case, and the owner was told.
9. **Guard bot (C2.3).** The normal bot can hardly find an intimate item before C3 sells them. The cloud therefore also ran 500 seeds in both difficulties, 39 weeks each, in which NPCs were given pieces every week: 1,000 runs, 486,260 commands, 0 failures. The new independent check `checkGear` was active in every run. The usual 500-seed run without extra items follows at the PR head.
10. **End Week** with 100 NPCs × 14 worn pieces: median 39 ms in the cloud (limit 50 ms). TUF measures it at the PR head.

**Correction 4 (End Week limit, 2026-12-24).** The case with 100 NPCs × 14 worn pieces has a median of 44 to 45 ms on TUF, but 42 to 58 ms in the cloud at the C2 head (six runs, three of them above the limit of 50 ms); a clean checkout of `main` has 42 and 44 ms in the window in which the head has 42 and 50 ms. The new weekly rules take about 3 % of the time; the largest single cost is the shared key check `hasWeeklyKeys` in `core/src/domain/canonical-state.ts`. As C2.3 asks, the owner decided. Asked whether C2 may go on as it is, with the speed-up at the start of C3, he answered, verbatim: "Tăng tốc ở đầu C3".

1. C2 goes on unchanged. No play can reach this case before C3 sells or crafts the items.
2. **C3 starts with Task C3.0,** before the shop: make `hasWeeklyKeys` leaner with exactly the same accepted and refused values, and any further step that is needed. `core/src/domain/canonical-state.ts` joins the C3 list. Done when the 14-piece case stays below 50 ms in the cloud in every one of at least four runs and on TUF, and every existing test passes unchanged. A trial in a scratch copy gave 7 to 23 % with an identical game result.
3. The limit itself does not change.

**Correction 5 (Orchestrator, 2026-12-24, found while drafting C3).** No rule and no number of the spec changes. Asked whether C3 may use the three extra product files of point 1 and change the twelve existing test files of point 10, the owner (Tân) answered, verbatim: "Duyệt file và test C3".

1. **Three more product files in C3.**
   - `core/src/condition/gear.ts`: `underwear` and `boredomWeek` take the list of worn pieces that End Week already has, so it is not built twice.
   - `simulation/src/index.ts`: exports `careAvailability` and `giftAvailability` for the screens.
   - `ui/src/npc-body-map-view.ts`: the care buttons ask `careAvailability`, which makes no copy of the game. The owner asked for the faster buttons in C3, verbatim: "ok đồng ý sửa cả hai" (2026-12-23).
2. **Which book she read.** Every book leaves one line in her own recent history, `Read the <book name>`, next to `bookWeek`. The Lust Book counts as stimulation in a week in which `bookWeek` is that week and the line names it. No new state key.
3. **C3.0, the speed-up.** `hasWeeklyKeys` walks the keys once and can also check their order; `items.ts` uses that instead of a second walk, and two sets instead of lists. Old and new gave the same answer for 400,000 random values, of which 68,045 were accepted.
4. **Steel** has its own random stream (`0x49545331`) with one roll for each Mine with a working NPC, so every other find stays as it was.
5. **Berserker.** `npcSkills(npc)` in `trial/items.ts` adds the 10 combat while the potion works; item bonuses come on top, up to 100. The potion of week N works in the closed weeks N and N + 1.
6. **Love.** The dose adds at most what is missing to 100 and remembers it; `settleLove` runs before anything in End Week reads affection.
7. **A condom that is gone** when a pending refusal is answered changes nothing: the act goes on without it.
8. **Both availabilities** also answer for a fallen city, so a button and its command never differ.
9. **Kept until C4:** the refusal text "Select an item in storage." although a gift may now come from the inventory, and the group name "Brew" that the Smithy shows for the new fixed recipes. Both are screen texts.
10. **Existing tests that change,** each because an approved rule now acts:

| Test | Change | Rule |
|---|---|---|
| `gear.test.ts`, `npc-condition-data.test.ts`, `npc-gear-week.test.ts` | boredom is on in the data; the test switch goes away | C3.2 |
| `npc-body-week.test.ts` D3_U01 | a Dark NPC (Mind 60) without a bra, panties or both: Stress +2, obedience −1 | C3.2, boredom |
| `upgrade-v19.test.ts` C1_P10 | Love takes back 10 affection, Berserker costs 15 Stress | Correction 2.1 |
| `npc-interaction-simple.test.ts` | a gift from the inventory is accepted | C3.3 |
| `recipes-catalog.test.ts`, `adult-items.test.ts` C1_I02 | 62 → 88 recipes; the 62 old ones keep their hash; the 26 new ones are listed one by one | Correction 1.1 |
| `crafting-view.test.ts`, `mansion-review-r3.test.ts` | with 2 iron the Smithy also offers the Nipple Ring | Correction 1.1 |
| `guard-bot.test.ts`, `guard-bot-self.test.ts` | 56 → 59 command types | C3.1, C3.2 |

**Correction 6 (Orchestrator, 2026-12-24, after the review TASK-42 of PR #162).** No rule and no number of the spec changes; no existing assertion changes. Asked whether C3 may use three more product files for findings 6 and 7, the owner (Tân) answered, verbatim: "Duyệt thêm 3 file".

1. **Three more product files in C3:** `simulation/src/npc-life-week.ts`, `simulation/src/npc-ntr-week.ts` (both write recent history) and `core/src/character/validate.ts`.
2. **Love** is settled on the opening session of End Week, before wages, posts and everything else (replaces the place given in Correction 5.6).
3. **Key check:** the keys are counted, and for an ordered check compared, in further looks again, as before C3.0. It stays one plain loop per look.
4. **Commands** for shops, care and gifts are copied once as plain data; the button and the command read the copy. A button also refuses what could not be counted (revision, item number, last week).
5. **A condom field without an id** is a missing condom.
6. **Recent history:** `addRecent` in `core/src/world/npc-life.ts` keeps the book of this week until End Week has read it, and drops the oldest other line.
7. **Saves:** the condom of an open refusal must have a number below the next item number; an older one may be gone.

**Correction 7 (Orchestrator, 2026-12-24, after the review TASK-43 of PR #162).** No rule, number, product file list or existing assertion changes.

1. **Key check** (replaces Correction 5.3 and 6.3): `hasWeeklyKeys` is the text of `main` again, plus the order check. What stays of C3.0 are the two sets, the shared key list and the worn list that is built once.
2. **Commands** are read once at the public dispatcher, and the handler gets that plain copy. City commands and the three post commands still pass the caller's own object on, because an existing test pins that; they behave as on `main`. A care button refuses a command of another type.
3. **Recent history:** only the book of the week that is still open is kept, one line, and a new line is never the one that goes.

**Correction 8 (End Week limit on TUF, 2026-12-24).** With the key check of `main` back (Correction 7), the case with 100 NPCs × 14 worn pieces has a median of 43.4 and 47.9 ms on TUF, but 52.7 and 50.8 ms in the two cloud runs at `e82abda4`, so Correction 4.2 ("below 50 ms in the cloud in every one of at least four runs and on TUF") is not met. In a later window, three alternating rounds in the cloud gave `main` 42.8, 43.1 and 40.4 ms and this head 41.9, 39.0 and 43.9 ms, with the same game result. Asked whether TUF becomes the reference for the 50 ms limit of C3, the owner (Tân) answered, verbatim: "Lấy TUF làm chuẩn".

1. This relaxes Correction 4.2 for C3: the limit stays 50 ms and counts on TUF. In the cloud, the head must not be slower than `main` when both are measured alternately in the same window.
2. A separate small PR makes End Week faster before the lipstick package, which adds weekly work. It gets its own file list and approval.

**Correction 9 (one copy for every command, 2026-12-24, after the review TASK-44 of PR #162).** TASK-44 found a third variant of a command that is read more than once, so work stopped under AGENTS §4 and the owner (Tân) was asked whether C3 may be fixed at the root, including the change of one check in an old test. He answered, verbatim: "Sửa tận gốc C3".

1. **This replaces Correction 7.2.** The public dispatcher copies a command once, and every step after that gets the copy, city and post commands included. The lobby inside a law vote is copied the same way, because it was read several times.
2. **One existing assertion changes:** `character-life-command.test.ts` compares the delegated command by content (`toEqual`) and no longer by identity (`toBe`).
3. A new test sends all 59 command types through an object that refuses a second look, and wants the same answer as for the plain command.

**Correction 10 (file list of C4, 2026-12-25).** No rule and no number changes. The owner (Tân) was asked twice.

1. **`packages/core/src/character/describe.ts`,** for Task C4.1. Question: may C4 also change this file, so that the outfit text names worn sensual underwear? Without it, an NPC who wears only a Lace Bra is described as wearing nothing. He answered, verbatim: "Duyệt thêm 1 file".
2. **Four files in `packages/ui/src`,** for Task C4.2: `CharacterLifeCharacters.svelte` and `CharacterLifeCity.svelte` (pass on the condom chosen for a request), `lazy-panel.ts` (registers the two new panels) and `WorkshopPanel.svelte` (the group "Make" at the Smithy, and the effect of a potion before it is brewed). He answered, verbatim: "Duyệt thêm 4 file".
3. **The Builder in T3 does C4** from the cloud draft. His words: "sao ko đưa cho đoạn Chat T3 claude trên TUF để giao cho Codex trong T3???"
4. **Existing tests that change** because of spec section 10: the slot counts in `items-view.test.ts`, `items.spec.ts`, `character-life-boundary.spec.ts` and `character-life-navigation.spec.ts`; the group name in `crafting-view.test.ts`; gifts from the inventory in `npc-actions-view.test.ts`, `npc-actions.spec.ts` and `npc-ntr.spec.ts` (the label is now "Gift item"); the Lust row in `npc-sheet.spec.ts`; and the place of "Not enough Money." in `items.spec.ts`. Asked whether the Builder may change these existing checks in the nine files, the owner answered, verbatim (2026-12-25): "Duyệt sửa 9 file test".

### Correction 11 (2026-12-25): six display findings of TASK-46 (PR #163)

Codex Cloud reviewed `d0071a2d` and answered FAIL: five P2 and one P3, all in how the screens show the rules. The Orchestrator confirmed all six in the source, findings 3 and 5 also in a real browser. Owner (Tân), 2026-12-25, verbatim: "Duyệt sửa 6 lỗi C4", in answer to: "Cho Codex sửa thêm file CharacterLifeShell.svelte và cập nhật các test mới của C4 chứ?"

1. **One more product file:** `packages/ui/src/CharacterLifeShell.svelte`, only so that Escape closes the Actions tip also when it is open by hover.
2. **Expected values of tests that C4 itself added** (`npc-gear-view.test.ts`, `npc-gift-view.test.ts`, `npc-items.spec.ts`) may change where the text or the order in points 3 to 8 changes. No test that is on `main` changes.
3. **Finding 1.** A card computes from the item itself: `gearLine(s, npcId, item, chance = true)` uses `gearWeek(session, npc, [that one piece])`, so its weeks come from its own id. Text: `Alone on {name}: Arousal +2 a week · Stress +2 a week · Obedience +1 a week · may take it off (25%)`; parts that are 0 are left out; without any part `no weekly change`.
4. **Finding 2.** New `allGearLine(s, npcId)`: `All intimate pieces on {name}: …` with the values of `gearWeek(session, npc)` and, for a Light NPC, `may take one piece off (25%)`; null without a piece. It stands once under the worn list. The line of each worn piece stays, without the chance.
5. **Finding 3.** While the shop is open a bought shelf offer keeps its row and its button in place, refused with "Sold". The offer index sent is the index in the game's shelf at that moment. When the unsold rows no longer equal the game's shelf, the list is read again. The heading counts unsold offers and keeps the focus after a purchase. A click with `event.detail > 1` on a shelf button does nothing.
6. **Finding 4.** The refusal is always the game's own text. The held Money note stands beside it, in the same description.
7. **Finding 5.** The shell listens for Escape on the window in the capture phase and closes a visible Actions tip, by focus or by hover, but not while a dialog is open. The body map leaves its card open while any tooltip is visible.
8. **Finding 6.** At wear 74 or more (`gear.wearCap`) the warning of the third week is "From next week this part will not rest until it comes off." Below that the approved text stays.

### Correction 12 (2026-12-25): two findings of TASK-47 (PR #163)

TASK-47 at `0af216d5` answered FAIL with one P2 and one P3. Both belong to subjects of TASK-46 (the chance of removal, the shelf), so work stopped under AGENTS §4 and the owner was asked. Owner (Tân), 2026-12-25, verbatim: "Duyệt sửa lượt 2 C4", in answer to: "Anh cho Codex sửa lượt 2 hai chỗ này, kèm cập nhật các test mới của C4 chứ?"; the two places were named as (1) "about 25%" on the card in place of "25%" and (2) the shelf no longer shows "Sold" of an old save after another save is loaded.

1. **The chance is an estimate and says so.** Texts: `may take it off (about 25%)` and `may take one piece off (about 25%)`. The number stays `takeOffPercent` at her obedience now. Reason: End Week rolls after wages, home, outfit, gear and boredom have moved her obedience, so no screen can promise the last point. This replaces the two texts of Correction 11.3 and 11.4 and the example "(25%)" of spec section 10. No rule changes.
2. **The shelf rows remember their world:** `DrugShelfRows` also holds `session.city.world.worldMetadata.worldSeed`; other rows are read again. Seed and week decide the whole shelf of a week, so the same seed, week and unsold offers also mean the same sold offers. No new product file, no key in another component.
3. Files: `items-view.ts`, `npc-gift-view.ts`, and the three test files that C4 added.
4. **The comparison in the new test C4_E17.** The Builder stopped (HOLD packet at `42d2c6bb`): the product was right, but a comparison of the whole game in its own new test failed twice. Cause, measured in the cloud: `prepareCharacterLifeLoad` builds the outside map from objects without a prototype, as on `main`, while an exported save is read from JSON; the content is the same. The expected value goes through JSON once. Owner (Tân), 2026-12-25, verbatim: "Duyệt sửa test C4_E17", in answer to: "Anh cho Codex sửa một dòng so sánh trong test C4_E17 rồi đẩy bản sửa lên PR #163 chứ?"

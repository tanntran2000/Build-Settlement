# Mansion Rooms, Roles and Furniture Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Turn the Mansion from a bed count into 8 data-driven room types with 3 levels, room assignment, staff and intimate roles, Player stress / Lust / Arousal, and furniture, while players keep their v14 games through the game's first save upgrade.

**Architecture:**
- **Data:** `packages/core/src/data/mansion.json` (`MANSION_TRIAL`) holds room types, roles, furniture and needs values, validated once. Behavior code reads effect rows. It has no per-room branches beyond the effect kinds in Decision 4.
- **State:**
  - One ruleset bump (`tile-society-15`, R1) adds every new field: `city.society.mansion` (rooms), `npc.household.room / role / training`, `player.needs`, and the `died` departure kind.
  - R2–R4 only use these fields.
- **Upgrade:** `upgradeV14Session` clones a v14 checkpoint, adds the v15 fields deterministically, then passes the result through the full v15 reader. Any failure returns null, and the caller shows the existing old-version alert with the original untouched.
- **Weekly:**
  - One `runMansionWeek` after the household step sums effects once per room.
  - Crime (fatal chance) and home robbery (safe amount) read `mansionTerms(state)`.

**Tech Stack:** TypeScript, Svelte 5, Vite, Vitest, Playwright, IndexedDB (DATA-01). No new dependencies.

**Spec:** `docs/superpowers/specs/2026-11-28-mansion-rooms-design.md` v0.1 (`e18e7ac`, branch `docs/mansion-design`), G1 approved by Tân, 2026-11-28, verbatim: "Duyệt G1".

**Plan approval:** the owner (Tân) approved this plan on 2026-11-28, verbatim: "Duyệt, giao R1".

**Base:** `main` `8d37d16` (IMPORT-ALERT-01 merged, ruleset `tile-society-14`).

---

## Global Constraints

- **LAW-02:** core and simulation stay pure TypeScript; the UI reads state and dispatches commands only.
- **LAW-03:** a new random draw, where Decision 9 needs one, uses `createSeededRandom(mixSeed(worldSeed, week, salt))` with a salt no other system uses. Mansion rules add no other draw. Reload gives the same result.
- **LAW-04:**
  - Every Mansion command is all-or-nothing.
  - Gold and Money are integer milli, never below 0, and all stats are clamped to [0, 100].
  - One NPC is in at most one room, has at most one role and at most one training skill.
  - Mansion residents ≤ `npcBeds('mansion', level)`, and the city ≤ `npcCap` (100).
- **LAW-05:** the Mansion belongs to its city tile. A Legacy city keeps its Mansion state read-only. `player.needs` follows the Player.
- **LAW-06:**
  - One ruleset bump, `tile-society-15`, in R1.
  - A v14 checkpoint goes through `upgradeV14Session` on a clone. A load never writes the source record.
  - Widen the historical regexes in `packages/persistence/src/session-records.ts:11-13` to include 14. The loader tries the upgrade first and falls back to the existing `INCOMPATIBLE_SAVE` refusal when it returns null.
  - v1–v13 keep their refusal unchanged.
- **Data:**
  - Every number lives in `mansion.json` or `tuning.json`, marked TRIAL, validated with `<file>.json#<path>.<field>: <rule>`. None lives in behavior code.
  - JSON imports use `with { type: 'json' }`.
  - Nested manifests are validated at every level.
- **Copy:**
  - English only, ledger style, mechanics only; no act is described.
  - Room names exactly as spec §4.1. Roles **Maid**, **Head Maid**, **Guard**, **Captain**, **Accountant**, **Fucktoy**, **Concubine**, **Wife**. Household words **Comfort**, **Lust**, **Arousal**, **Stress**.
  - Public text never names other games. Count inputs accept digits only and are validated before dispatch.
- **UI:** PC first; e2e at 1280 and 1600; existing 320/375 tests keep passing; every new control has a keyboard path and a disabled reason; placeholder art only (no new images).
- **Tests:** RED before product edits. No assertion, value, timeout or threshold loosened. A new per-test timeout is an owner decision.
- **Step 0:** every PR starts with a read-only preflight HOLD. It lists every existing test, fixture, pin, literal or file outside the allowlist the PR changes, as file:line before → after with exact after-bytes.
- **Gates:**
  - Run at the exact head on a quiet machine: record CPU and top processes; ports 4173/4174 free; keep-awake on.
  - Order: `git diff --check origin/main...HEAD`, lint, typecheck, `check:architecture`, `test:architecture`, `npm test`, build; then `CI=1 npm run test:smoke` in the same shell.
- **Performance:**
  - End Week with 100 NPCs and a full Mansion (30 residents, every room type, every role and furniture slot used) shows no regression beyond noise against the base in paired runs.
  - The isolated `runMansionWeek` median is ≤ 0.05 ms (owner rule from M3). R-026 stays open.
- **Evidence (AGENTS.md §6):** `docs/verification/mansion-pr<N>/`. `SHA256SUMS.txt` covers every file except itself. The index list is written LF-only.
- **Merge:** rebase each PR onto the latest main and re-run gates and smoke at the rebased head before G5. Only dot or Tân merges.

## Decisions

1. **Types (R1, `packages/core/src/mansion/types.ts`).**
   ```
   type MansionRoomTypeId = 'master-suite' | 'maids-quarters' | 'guard-quarters' | 'training-yard' | 'vault' | 'bedroom' | 'dungeon' | 'throne-room'
   type MansionRole = 'maid' | 'head-maid' | 'guard' | 'captain' | 'accountant' | 'fucktoy' | 'concubine' | 'wife'
   type SkillKey = (typeof REQUIRED_SKILLS)[number]
   interface MansionRoom { id: string; typeId: MansionRoomTypeId; level: 1 | 2 | 3; furniture: string[] }
   interface MansionState { rooms: MansionRoom[]; nextRoomSeq: number }
   interface PlayerNeeds { lust: number; arousal: number; graceEndsWeek: number; trainingSkill: SkillKey | null }
   ```
   - Room ids are `room-<seq>`.
   - `furniture` holds furniture ids. `single-bed` repeats up to 3 times; every other id appears at most once.
2. **v15 shape (R1, saved).**
   - `city.society.mansion: MansionState`.
   - `NpcHousehold` gains:
     - `room: string | null`, non-null exactly when `home === 'estate-1'`;
     - `role: MansionRole | null`, Mansion residents only;
     - `training: SkillKey | null`.
   - `PlayerCharacter` gains `needs: PlayerNeeds`. The Player's stress stays at `player.character.emotions.stress`.
   - `AcquisitionState.departures[].kind` widens to `'sold' | 'released' | 'died'`, and `hasAcquisitionRosterProof` accepts `died` for any source.
   - **New Game:**
     - `mansion = { rooms: [{ id: 'room-1', typeId: 'master-suite', level: 1, furniture: [] }, { id: 'room-2', typeId: 'throne-room', level: 1, furniture: [] }], nextRoomSeq: 3 }`;
     - `needs = { lust: 0, arousal: 0, graceEndsWeek: startWeek + 8, trainingSkill: null }`.
3. **Catalog (R1, `mansion.json`).**
   - **Entry shapes:**
     - `roomTypes.<id>`: `{ name, kind: 'residence' | 'function', unlockLevel: 1 | 2 | 3, maxCount: [l1, l2, l3], cost: [3 × { gold, wood, iron }], upkeepMilli: [0, x, y], beds, maxSingleBeds, furnitureSlots: [a, b, c], fitRoles: MansionRole[], effects: Effect[] }`;
     - `Effect`: `{ kind: EffectKind; level: 1 | 2 | 3; amount: number }`, applied from that level up;
     - `roles.<id>`: `{ name, cap: number | null, fitRoom: MansionRoomTypeId, effects: Effect[] }`;
     - `furniture.<id>`: `{ name, priceMoneyMilli, fitRooms: MansionRoomTypeId[], hobby: string | null, effects: Effect[] }`.
   - **Room values from the spec:**
     - unlocks and `maxCount` as spec §5.2: Bedrooms 2 / 4 / 6, every other type 1;
     - `beds`: Bedroom 1 (`maxSingleBeds` 3), Quarters 10, Master Suite 5, function rooms 0;
     - level-1 `upkeepMilli` 0;
     - Bedroom `furnitureSlots` 2 / 3 / 4;
     - `fitMultiplierBps` 15000 and `furnitureFitMultiplierBps` 15000.
   - **Role values from the spec:**
     - caps: Accountant 1, Head Maid 1, Captain 1, Concubine 4, Wife 1;
     - `wifeAffectionMin` 80, `wifeExpertParts` 2;
     - `wifeSaveHealth` 20, `concubineRegen` 1;
     - `lustPoints` { fucktoy: 1, concubine: 2, wife: 3 }.
   - **Needs and upkeep values from the spec:**
     - `needsGraceWeeks` 8, `arousalPerWeek` 35, `lustRequirementMax` 10;
     - `stressPenaltyFrom` 40, `stressPenaltyMax` 10;
     - `comfortShortUpkeepBps` 15000; `maidsQuartersUpkeepBps` 9000 at level 2.
   - Every other amount is `<cal>`, set in Tasks R2.4 and R3.3.
   - **Furniture:** spec §8 exactly, 16 pieces:
     - `single-bed`, `bookshelf`, `armchair`, `sofa`, `sex-toys`, `mini-shrine`, `cooking-tools`, `pen-and-quill`;
     - `incense-jar`, `weapon-rack`, `medicine-cabinet`, `tool-bench`, `lute`, `game-table`, `telescope`, `shackles`.
4. **Effect kinds (closed list).** The validator rejects any other kind. Adding a kind is a code change; adding a room or a piece is data only.
   - **Household:** `comfort`, `upkeepBps`, `safeAmountMilli`, `fatalChanceBps`, `chaseSuccessBps`, `robberyChanceBps`, `vaultLossCapBps`, `authority`.
   - **Player:** `playerStressRelief`, `playerArousalRelief`, `lustPoints`, `playerRegen`.
   - **NPC state:** `npcStress`, `npcJoy`, `npcHope`, `npcShame`, `npcAffection`, `npcObedience`, `npcFear`, `npcResentment`, `npcMind`.
   - **Growth and other:** `skillGrowth:<skill>`, `sexExpGrowth`, `nutrition`, `trainees`, `roleBonusBps`.
5. **Capacity (R1).**
   - `roomBeds(room)` = type `beds` + count of `single-bed` in the room (Bedroom only).
   - A move into a room needs:
     - its occupancy below `roomBeds`;
     - Mansion residents below `npcBeds('mansion', level)` when the NPC comes from outside;
     - for the Master Suite, a role of `wife`, `concubine` or `fucktoy`.
   - Moving out of the Mansion, being sold or being released clears `room`, `role` and `training`.
6. **Commands (simulation, all-or-nothing).**
   - **R1:**
     - `BUILD_ROOM { typeId }`: unlock, `maxCount`, Gold/Wood/Iron;
     - `UPGRADE_ROOM { roomId }`: level < 3, cost;
     - `MOVE_TO_ROOM { npcId, roomId }`;
     - `MOVE_NPC_HOME` gains `roomId`, required when `homeTileId === 'estate-1'`.
   - **R2:** `SET_ROLE { npcId, role | null }`.
   - **R3:** `SET_ROLE` adds `concubine` (from `fucktoy`, fewer than 4) and `wife` (from `concubine`, gate met, none exists). A servant Wife becomes `lifelong` in the same command.
   - **R4:**
     - `SET_TRAINING { npcId | 'player', skill | null }`;
     - `BUY_FURNITURE { roomId, furnitureId }`, paid in Money;
     - `MOVE_FURNITURE { fromRoomId, furnitureId, toRoomId }`;
     - `SELL_FURNITURE { roomId, furnitureId }`, at `furnitureResaleBps` of the price;
     - Move and Sell are refused if a resident would lose her bed.
   - **Refusal codes:**
     - rooms: `ROOM_LOCKED`, `ROOM_LIMIT`, `ROOM_MAX_LEVEL`, `ROOM_FULL`, `MANSION_FULL`, `SUITE_ROLE_ONLY`;
     - roles: `ROLE_CAP`, `ROLE_NOT_RESIDENT`, `WIFE_GATE`;
     - funds: `NOT_ENOUGH_GOLD`, `NOT_ENOUGH_MONEY`;
     - furniture and training: `SLOT_FULL`, `FURNITURE_LIMIT`, `BED_IN_USE`, `TRAINEE_LIMIT`.
7. **End Week order.** New steps in bold:
   1. wages;
   2. tile week (crime reads `mansionTerms` for the fatal chance);
   3. B1 home upkeep (the Mansion line becomes the Mansion total, Decision 8);
   4. NPC life;
   5. household;
   6. **`runMansionWeek`**;
   7. levy;
   8. home-robbery check (reads `mansionTerms` for the safe amount, chance and loss cap);
   9. reset.

   `runMansionWeek(state): MansionWeekReport` computes, once per week:
   - Comfort supply and need;
   - role and room effects with fit multipliers;
   - furniture effects;
   - training gains;
   - needs (R3).

   Its report is `{ comfortSupply, comfortNeed, upkeepMilli, upkeepPaid, authority, stress: { before, after }, arousal: { before, after }, lust, lustRequirement, lustPoints, graceActive, training: { id, skill, gain }[] }`.
8. **Upkeep (R2).**
   - Mansion total = building upkeep + Σ room `upkeepMilli[level − 1]`.
   - The total is then multiplied by each active `upkeepBps`, and by `comfortShortUpkeepBps` when Comfort supply < need.
   - It is charged as one all-or-nothing debit in the B1 step.
   - In an unpaid week, room, fit and furniture effects are off; plain role effects stay on.
9. **Assassination and the Wife save (R2/R3).**
   - Fatal chance bps = max(`fatalChanceFloorBps`, 5000 − Σ `fatalChanceBps` terms). The existing fatal draw and its salt stay.
   - On a fatal result with a Wife, the Wife save replaces the fatal path:
     - she is removed with departure `{ kind: 'died', id, name }`;
     - Player health becomes `min(100, health + 20)`;
     - the report says so.
10. **Needs (R3).**
    - **Grace:** while `week < graceEndsWeek` there is no stress rise, no Arousal rise and no penalty. Relief still applies.
    - **After grace:**
      - requirement = `min(10, floor(lust / 10) + 1)`;
      - points = Σ `lustPoints` of residents with those roles;
      - stress += `stressPerShortfall` × max(0, requirement − points) − `stressReliefPerPoint` × points − Σ relief + the Comfort-short term + the Arousal term (up to +10 at Arousal 100);
      - Arousal += `arousalPerWeek` + `arousalPerLust` × floor(lust / 10) − Σ Arousal relief.
    - **Penalty:** Authority and Security each −floor(`stressPenaltyMax` × max(0, stress − 40) / 60).
    - **Lust** changes only through future interaction work; this project never changes it.
11. **Upgrade v14 → v15 (R1, `packages/persistence/src/upgrade-v14.ts`).**
    - Signature: `upgradeV14Session(raw: unknown, upgradeWeek: number): CharacterLifeSessionState | null`, working on `structuredClone(raw)`.
    - Steps, in order:
      1. require `rulesetId === 'tile-society-14'`;
      2. add `mansion` with the New Game rooms;
      3. place the current Mansion residents in NPC-id order: build a level-1 Maids' Quarters and fill it; then Guard Quarters if the Mansion level is ≥ 2; then Bedrooms up to `maxCount`, each up to 4 with free `single-bed` pieces;
      4. set every household `role: null`, `training: null`, and `room` from the placement;
      5. set `needs = { lust: 0, arousal: 0, graceEndsWeek: upgradeWeek + 8, trainingSkill: null }`;
      6. set `rulesetId: 'tile-society-15'`;
      7. return the result only if the full v15 reader accepts it.
    - No Gold, Money or stat changes.
    - File import, the Continue slot and world-session checkpoint load all call it before their v15 read. The upgraded state is written only by the next successful save.

## File allowlist

```
PR R1  core: mansion/types.ts, mansion/catalog.ts (json import + validation), mansion/rules.ts (roomBeds, occupancy, canMove),
       mansion/invariants.ts (isMansionState, household room/role checks), data/mansion.json (new), trial/society.ts (mansion key,
       ruleset 15, New Game rooms), trial/acquisition.ts + trial/acquisition-replay.ts (died), world/npc-household.ts (room, role,
       training), character/types.ts + character/session.ts + character/validate.ts (needs), index.ts
       simulation: mansion-command.ts (BUILD_ROOM, UPGRADE_ROOM, MOVE_TO_ROOM), world-npc.ts (MOVE_NPC_HOME roomId),
       character-life-command.ts (routing)
       persistence: upgrade-v14.ts (new), session-records.ts, character-life-save.ts, the world-session load path Step 0 names
       ui: MansionPanel.svelte (new), mansion-view.ts (new), CharacterLifeCity.svelte (mount, Move to room), npc-sheet-view.ts
       tests: new unit + tests/e2e/mansion-rooms.spec.ts (new); fixtures society-v15 (new); golden + path diff; edits approved at Step 0
PR R2  core: mansion/effects.ts (new: mansionTerms, effect sums), mansion/rules.ts (role caps), data/mansion.json (values)
       simulation: mansion-week.ts (new: runMansionWeek), mansion-command.ts (SET_ROLE), tile-trial-week.ts (Mansion upkeep total,
       fatal chance), purse-week.ts (safe amount, chance, loss cap), the Authority step Step 0 names (Throne Room)
       ui: RolePicker.svelte (new), mansion-view.ts, MansionPanel.svelte (household summary), report-letters.ts (Mansion rows)
       scripts: mansion-calibration.ts (new; reuses money-calibration.ts helpers), the perf script Step 0 names
       tests: new unit + tests/e2e/mansion-roles.spec.ts (new); edits approved at Step 0
PR R3  core: mansion/needs.ts (new), data/mansion.json (needs values)
       simulation: mansion-week.ts (needs), mansion-command.ts (concubine, wife), the crime path Step 0 names (Wife save),
       the health regen path Step 0 names (concubineRegen)
       ui: NeedsPanel.svelte (new), mansion-view.ts, report-letters.ts; scripts/mansion-calibration.ts (needs columns)
       tests: new unit + tests/e2e/mansion-needs.spec.ts (new); edits approved at Step 0
PR R4  core: mansion/furniture.ts (new), data/mansion.json (furniture values)
       simulation: mansion-command.ts (furniture, training), mansion-week.ts (furniture, training)
       ui: FurnishPanel.svelte (new), mansion-view.ts, MansionPanel.svelte
       tests: new unit + tests/e2e/mansion-furniture.spec.ts (new); edits approved at Step 0
```

## Review Focus

1. **Moves at the limits** (R1).
   - A move into a full room, into the Mansion at its bed limit, or into the Master Suite without an intimate role is refused with state unchanged.
   - A Mansion move can never take the city past 100 NPCs.
2. **A role holder leaves** (R2/R3).
   - When she is sold, released, her contract ends, she moves to the Hall, or she dies, `room`, `role` and `training` clear in the same command or week.
   - A new Head Maid, Captain or Wife can then be set, and the Concubine count drops.
3. **Upgrade edge cases** (R1).
   - A v14 level-3 Mansion with 30 residents upgrades with a bed for everyone.
   - A damaged v14 (one field broken) is refused, with the original bytes and IndexedDB rows untouched.
   - The same v14 loaded twice gives byte-identical v15 states.
   - Gold, Money and every stat are equal before and after.
4. **Wife save and reload** (R3).
   - Reloading before End Week gives the same fatal result.
   - After the save: the Wife is gone, the departure is `died`, the roster proof is valid, and health is +20 capped at 100.
   - A second fatal result with no Wife takes the normal path.
5. **Grace boundary** (R3).
   - Week `graceEndsWeek − 1` has no stress or Arousal rise; week `graceEndsWeek` has.
   - An upgraded save counts from its upgrade week.
   - Save/load inside grace keeps the same end week.

---

## PR R1 — Rooms core and save upgrade

### Task R1.0: Step 0 preflight (HOLD)
List:
- every place that pins `tile-society-14`, the society key list, the household key list, the Player key list or the departure kinds;
- every `MOVE_NPC_HOME` caller and test;
- every checkpoint load path (file import, Continue slot, world session), with file:line;
- the New Game creation path;
- every golden and fixture the shape change touches.

HOLD once.

### Task R1.1: Catalog, v15 shape and ruleset 15
**Files:** allowlist R1 core. Tests: `core/src/mansion/__tests__/catalog.test.ts` and `core/src/mansion/__tests__/shape.test.ts` (new).
**Produces:** Decision 1 types, `MANSION_CATALOG`, `roomBeds(room)`, `mansionResidents(state)`, `isMansionState(raw, city, npcs)`, `SOCIETY_RULESET = 'tile-society-15'`.
- [ ] **Step 1: RED.**
  - **Catalog:**
    - exactly 8 room types, 8 roles and 16 furniture ids;
    - an unknown effect kind fails `mansion.json#roomTypes.<id>.effects[0].kind: unknown effect kind`;
    - a negative cost fails `…: must be ≥ 0`.
  - **New Game:** rooms `room-1` Master Suite and `room-2` Throne Room at level 1, and `needs = { lust: 0, arousal: 0, graceEndsWeek: start + 8, trainingSkill: null }`.
  - **The reader rejects:**
    - a household with `room` set but its home not the Mansion;
    - a Mansion resident with `room: null`;
    - an unknown room id, or a room over its beds;
    - two Wives, or a 5th Concubine;
    - `single-bed` × 4;
    - a needs value outside [0, 100].
  - **Round trip:** a v15 save round-trips byte-identical, and a `died` departure passes the roster proof.
- [ ] **Step 2:** run, confirm RED.
- [ ] **Step 3:** implement; generate `society-v15/`; regenerate the golden once with the path diff. Allowed paths: `rulesetId`, `society.mansion`, `household.room/role/training`, `player.needs`.
- [ ] **Step 4:** GREEN; commit `feat(core): mansion catalog, v15 shape and ruleset 15`.

### Task R1.2: v14 → v15 upgrade
**Files:** `persistence/src/upgrade-v14.ts` (new) and the load paths from R1.0. Test: `persistence/src/__tests__/upgrade-v14.test.ts` (new).
**Consumes:** R1.1. **Produces:** `upgradeV14Session(raw: unknown, upgradeWeek: number): CharacterLifeSessionState | null`.
- [ ] **Step 1: RED.**
  - Every `society-v14/` golden fixture upgrades and passes the v15 reader. Review Focus 3.
  - A v14 with 3 Mansion residents at level 1 places them in a new level-1 Maids' Quarters.
  - The upgrade changes nothing outside the added paths: deep-equal `inventory.gold`, `purse.moneyMilli` and every NPC stat.
  - v13 is still refused unchanged with `INCOMPATIBLE_SAVE`.
  - The IMPORT-ALERT-01 damaged-file cases still show `DAMAGED_CHECKPOINT_MESSAGE`.
  - The source record stays untouched until the next save.
- [ ] **Step 2:** RED.
- [ ] **Step 3:** implement Decision 11.
- [ ] **Step 4:** GREEN; commit `feat(persistence): upgrade v14 checkpoints to v15`.

### Task R1.3: Room commands
**Files:** `simulation/mansion-command.ts` (new), `world-npc.ts`, `character-life-command.ts`. Test: `simulation/src/__tests__/mansion-command.test.ts` (new).
**Produces:** `BUILD_ROOM`, `UPGRADE_ROOM`, `MOVE_TO_ROOM`, and `MOVE_NPC_HOME { npcId, homeTileId, roomId? }`.
- [ ] **Step 1: RED.**
  - **Build:**
    - `BUILD_ROOM 'guard-quarters'` at Mansion level 1 is `ROOM_LOCKED`;
    - at level 2 it succeeds and debits its cost;
    - a 3rd Bedroom at level 1 is `ROOM_LIMIT`.
  - **Upgrade:** `UPGRADE_ROOM` on a level-3 room is `ROOM_MAX_LEVEL`.
  - **Moves:**
    - in R1 every move into the Master Suite is `SUITE_ROLE_ONLY`, because no roles exist until R2/R3;
    - `MOVE_NPC_HOME` to the Mansion without `roomId` is `INVALID_COMMAND`;
    - Review Focus 1;
    - moving out clears `room`, `role` and `training`.
  - Every refusal leaves the state deep-equal.
- [ ] **Step 2:** RED.
- [ ] **Step 3:** implement.
- [ ] **Step 4:** GREEN; commit `feat(simulation): build, upgrade and move to mansion rooms`.

### Task R1.4: Mansion panel
**Files:** `MansionPanel.svelte`, `mansion-view.ts`, `CharacterLifeCity.svelte`, `npc-sheet-view.ts`. Tests: `ui/src/__tests__/mansion-view.test.ts` and `tests/e2e/mansion-rooms.spec.ts` (new).
- [ ] **Step 1: RED.**
  - The Homes area lists each room with its spec §4.1 name, level, `beds used/total` and residents.
  - **Controls, each with a disabled reason:**
    - Build (a locked type shows "Needs Mansion level N");
    - Upgrade (with its cost);
    - a "Move to room" select on each resident.
  - Moving an NPC into the Mansion asks for a room.
  - Keyboard path; 1280 and 1600.
  - An imported v14 file opens upgraded, with the panel filled.
  - The Throne Room row opens the existing Report tab and pending event cards; it adds no new screen.
- [ ] **Step 2:** RED.
- [ ] **Step 3:** implement.
- [ ] **Step 4:** GREEN; commit `feat(ui): mansion rooms panel`.

### Task R1.5: R1 gates and evidence (Global Constraints).

## PR R2 — Staff roles

### Task R2.0: Step 0 preflight (HOLD)
List:
- the B1 home-upkeep line;
- the fatal-chance code (`CRIME_TRIAL.fatal`);
- the safe-amount, chance and loss code in `purse-week.ts`;
- the Authority target terms;
- every test that pins those numbers;
- the report shape change;
- the perf script used for R-026.

HOLD once.

### Task R2.1: Roles, Comfort and upkeep
**Files:** `mansion/effects.ts`, `mansion/rules.ts`, `simulation/mansion-week.ts`, `mansion-command.ts`, `tile-trial-week.ts`. Tests: `simulation/src/__tests__/mansion-week.test.ts` and `mansion-roles.test.ts` (new).
**Produces:** `SET_ROLE`, `mansionTerms(state): MansionTerms`, `runMansionWeek(state): MansionWeekReport`.
- [ ] **Step 1: RED.**
  - **Role limits:**
    - a 2nd Head Maid, Captain or Accountant is `ROLE_CAP`;
    - a Hall NPC given a role is `ROLE_NOT_RESIDENT`.
  - **Fit bonus:** a Maid in Maids' Quarters gives Comfort × 1.5 against the same Maid in a Bedroom.
  - **Upkeep:**
    - Comfort supply below need multiplies the whole Mansion upkeep, rooms included, by 1.5;
    - Maids' Quarters level 2 multiplies upkeep by 0.9;
    - level-1 rooms add 0 upkeep.
  - **Unpaid week:** room and fit effects are off; plain role effects stay.
  - **Bedrooms:** level 2 lowers residents' stress; level 3 raises their affection.
  - **Head roles:** a Head Maid and a Captain apply their `roleBonusBps` to their own staff only.
  - Review Focus 2.
- [ ] **Step 2:** RED.
- [ ] **Step 3:** implement Decisions 7 and 8.
- [ ] **Step 4:** GREEN; commit `feat(simulation): mansion staff roles, comfort and upkeep`.

### Task R2.2: Safe amount, assassination and Throne Room
**Files:** `purse-week.ts` and the crime and order paths from R2.0. Tests: extend `mansion-week.test.ts`.
- [ ] **Step 1: RED.**
  - **Safe amount:**
    - = today's formula + Σ Guard terms + Captain + Vault level + Accountant;
    - with no Mansion staff it equals today's value exactly.
  - **Fatal chance:**
    - with Guards it is 5000 − terms, never below `fatalChanceFloorBps`;
    - with no Guards it is 5000, and the draw sequence is unchanged.
  - **Guard Quarters level 2:** the chase success chance rises by its term.
  - **Vault level 2:** the robbery chance falls by its term.
  - **Vault level 3:** a robbery loss is ≤ `vaultLossCapBps` of the excess.
  - **Accountant:** lowers Mansion upkeep, adds Authority, and raises the safe amount, each × 1.5 in the Vault.
  - **Throne Room:** levels 2 and 3 add their Authority terms.
- [ ] **Step 2:** RED.
- [ ] **Step 3:** implement.
- [ ] **Step 4:** GREEN; commit `feat(simulation): mansion guards, vault and throne room`.

### Task R2.3: Role picker and household summary
**Files:** `RolePicker.svelte`, `MansionPanel.svelte`, `mansion-view.ts`, `report-letters.ts`. Tests: `mansion-view.test.ts` and `tests/e2e/mansion-roles.spec.ts` (new).
- [ ] **Step 1: RED.**
  - A Mansion resident's NPC sheet shows a Role select with the fit room, and disabled reasons for capped roles.
  - The household summary shows:
    - Comfort supply/need;
    - the upkeep breakdown;
    - the safe-amount breakdown.
  - The report has a "Mansion" letter row.
  - 1280 and 1600.
- [ ] **Step 2:** RED.
- [ ] **Step 3:** implement.
- [ ] **Step 4:** GREEN; commit `feat(ui): mansion roles and household summary`.

### Task R2.4: Calibration and performance
**Files:** `scripts/mansion-calibration.ts` (new), `data/mansion.json` (values).
- [ ] **Step 1:** add a scripted Mansion path to the three Money styles:
  - good: Maids' Quarters by week 10, every level-1 room by week 30;
  - average: half that pace;
  - bad: no rooms.
- [ ] **Step 2:** set the `<cal>` values. Targets, all on seeds 2026–2028:
  - every Money spec §5 Gold target cell still holds on Normal and Easy;
  - good play is never Comfort-short after week 12;
  - average play is Comfort-short in at most 25 % of weeks 20–40.

  Two retune rounds that still miss → HOLD with the table.
- [ ] **Step 3:** run paired End Week perf at 100 NPCs plus a full Mansion against base, and measure the isolated `runMansionWeek` cost (Global Constraints). Save the raw runs to evidence. Commit `chore: calibrate mansion staff values`.

### Task R2.5: R2 gates and evidence.

## PR R3 — Player needs and intimate roles

### Task R3.0: Step 0 preflight (HOLD)
List:
- the wound/fatal branch;
- the health regen code (P6-A items `regen`) and its hook for the Concubine;
- every test that pins Player stress, Authority or Security after End Week;
- the report shape change.

HOLD once.

### Task R3.1: Needs week
**Files:** `mansion/needs.ts` (new), `mansion-week.ts`. Test: `core/src/mansion/__tests__/needs.test.ts` (new).
**Produces:** `needsWeek(needs, stress, inputs): { needs; stress; penalty: { authority; security }; report }`.
- [ ] **Step 1: RED.**
  - **Lust requirement:** Lust 0, 9, 30, 39, 90 and 100 give 1, 1, 4, 4, 10 and 10.
  - **Points:** Fucktoy 1, Concubine 2, Wife 3.
  - **Grace:** Review Focus 5.
  - **Penalty:** stress 39 and 40 give 0; stress 100 gives −10 Authority and −10 Security.
  - **Arousal:**
    - rises 35 + the Lust term after grace, capped at 100;
    - at 100 it adds the +10 stress term.
  - **Clamping:** stress and Arousal stay within [0, 100] after any relief.
  - **Other stress terms:** a Comfort-short week adds its stress term. A Concubine or Wife with affection ≥ `lightReliefAffectionMin`, and an operating Tavern, each add their Light-route relief.
- [ ] **Step 2:** RED.
- [ ] **Step 3:** implement Decision 10.
- [ ] **Step 4:** GREEN; commit `feat(core): player stress, lust and arousal`.

### Task R3.2: Intimate roles and Wife save
**Files:** `mansion-command.ts`, and the crime and regen paths from R3.0. Tests: `mansion-roles.test.ts`, `mansion-week.test.ts`.
- [ ] **Step 1: RED.**
  - **Concubine:**
    - `SET_ROLE concubine` on a non-Fucktoy is refused;
    - a 5th Concubine is `ROLE_CAP`.
  - **Wife:**
    - `SET_ROLE wife` with affection below 80, or fewer than 2 expert parts, is `WIFE_GATE`;
    - with a Wife present it is `ROLE_CAP`;
    - a servant Wife becomes `lifelong` (no wage, no term) in the same command.
  - **Master Suite:**
    - accepts the Wife, Concubines and Fucktoys up to 5;
    - its level effects reduce stress and Arousal.
  - **Dungeon:**
    - raises obedience and lowers Arousal, at a fear and resentment cost;
    - level 3 lowers that cost.
  - **Concubine regen:** each Concubine adds +1 Player regen.
  - **Wife bonus:** a Wife raises every special role's bonus by her `roleBonusBps`, except the Accountant's.
  - Review Focus 4.
- [ ] **Step 2:** RED.
- [ ] **Step 3:** implement Decision 9 and the R3 part of Decision 6.
- [ ] **Step 4:** GREEN; commit `feat(simulation): concubine, wife and the wife's death save`.

### Task R3.3: Needs panel and calibration
**Files:** `NeedsPanel.svelte`, `mansion-view.ts`, `report-letters.ts`, `scripts/mansion-calibration.ts`. Tests: `tests/e2e/mansion-needs.spec.ts` (new).
- [ ] **Step 1: RED.**
  - The panel shows Stress, Lust, Arousal, the requirement against points, and "Grace: N weeks left" while grace is active.
  - The report has a Needs row.
  - 1280 and 1600.
- [ ] **Step 2:** RED.
- [ ] **Step 3:** implement, then calibrate the `<cal>` needs values:
  - good play (1 Fucktoy by week 8, 1 Concubine by week 20) stays below stress 40 in weeks 9–40;
  - bad play (no intimate roles) reaches stress 40 between weeks 12 and 20.

  Two rounds that still miss → HOLD.
- [ ] **Step 4:** GREEN; commit `feat(ui): player needs panel`.

### Task R3.4: R3 gates and evidence.

## PR R4 — Furniture and training

### Task R4.0: Step 0 preflight (HOLD)
List:
- the Money debit helper from M2;
- the hobby lookup;
- any existing skill growth path;
- every test that pins NPC skill values over weeks.

HOLD once.

### Task R4.1: Furniture
**Files:** `mansion/furniture.ts` (new), `mansion-command.ts`, `mansion-week.ts`. Test: `simulation/src/__tests__/mansion-furniture.test.ts` (new).
- [ ] **Step 1: RED.**
  - **Money:** `BUY_FURNITURE` debits Money exactly. Money equal to the price leaves 0; one milli short is `NOT_ENOUGH_MONEY`, with state unchanged.
  - **Limits:**
    - a 2nd Bookshelf in one room is `FURNITURE_LIMIT`;
    - a 3rd piece in a level-1 Bedroom is `SLOT_FULL`.
  - **Beds:**
    - `single-bed` × 3 makes a Bedroom hold 4;
    - moving or selling a `single-bed` a resident sleeps in is `BED_IN_USE`.
  - **Bonuses:**
    - a piece in its fit room gives × 1.5;
    - a resident whose hobby matches gets the extra joy and stress relief;
    - in a week the Mansion upkeep is unpaid, furniture effects are off.
- [ ] **Step 2:** RED.
- [ ] **Step 3:** implement.
- [ ] **Step 4:** GREEN; commit `feat(simulation): mansion furniture`.

### Task R4.2: Training Yard
**Files:** `mansion-command.ts`, `mansion-week.ts`. Tests: extend `mansion-week.test.ts`.
- [ ] **Step 1: RED.**
  - `SET_TRAINING` beyond the level's trainee limit (2 / 4 / 6, the Player included) is `TRAINEE_LIMIT`.
  - A trainee gains `trainingGainPerWeek` in her chosen skill, capped at 100.
  - A Hall NPC trainee has no city post that week; the next week she returns to it with training cleared.
  - The Player as trainee spends no action.
- [ ] **Step 2:** RED.
- [ ] **Step 3:** implement.
- [ ] **Step 4:** GREEN; commit `feat(simulation): mansion training yard`.

### Task R4.3: Furnish panel
**Files:** `FurnishPanel.svelte`, `MansionPanel.svelte`, `mansion-view.ts`. Tests: `tests/e2e/mansion-furniture.spec.ts` (new).
- [ ] **Step 1: RED.**
  - Each room shows its slots and placed pieces.
  - Furnish lists the 16 pieces with Money price, fit rooms and effect text.
  - Buy, Move and Sell each have disabled reasons.
  - The Training Yard shows trainees and a skill select.
  - 1280 and 1600.
- [ ] **Step 2:** RED.
- [ ] **Step 3:** implement.
- [ ] **Step 4:** GREEN; commit `feat(ui): furnish panel and training yard`.

### Task R4.4: R4 gates and evidence.

---

## Plan corrections

### Correction 1 (R1 Step 0, 2026-11-28)

Owner (Tân), verbatim: "Duyệt 1A 2A 4B 5A". Accepted by the Orchestrator within the plan: shared upgrade for file import, Continue and world-session loads; the root envelope version follows `rulesetId`; Comfort is derived, not saved; the Accountant's Vault fit applies when a Vault exists (the Vault has no beds).

1. **1A — files and tests.** The R1 allowlist adds the files in the Step 0 HOLD §6 table, with their stated reasons: `data/tuning.json`, `data/validate.ts`, `world/npc-generator.ts`, `world/npc.ts`, `trial/state.ts`, `simulation/npc-acquisition.ts`, `ui/acquisition-view.ts`, `ui/CharacterLifeApp.svelte`, `ui/TileManagement.svelte`, `ui/character-life-session.ts`, `persistence/world-session-save.ts`, `ui/world-session.ts`, `ui/world-npc-session.ts`, `persistence/index.ts`, and `simulation/src/__tests__/fixtures/mansion-r1-path-diff.ts` (new). The existing test and fixture substitutions are approved exactly as listed in `STEP0-byte-inventory.json` `existingByteChanges`.
2. **2A — title-screen alerts.** The title-screen import uses the same mapping as the in-game import: `INCOMPATIBLE_SAVE` (including a v14 that fails the upgrade) shows `OLD_CHECKPOINT_MESSAGE`; every other decoder failure shows `DAMAGED_CHECKPOINT_MESSAGE`. `OLD_CHECKPOINT_MESSAGE` keeps its current text exactly (spec §9's "Your game was preserved." is not added to it). A v14 load writes no localStorage, IndexedDB row or migration marker; the first successful save writes v15.
3. **4B — Single Beds.** `single-bed` does not use a furniture slot. Every Bedroom, at any level, takes up to 3 `single-bed` pieces (4 beds) in addition to its furniture slots 2 / 3 / 4. The v14 upgrade fills Bedrooms up to 4 each.
4. **5A — buying into the Mansion.** `BUY_NPC` / `BID_NPC` keep their payloads. A recruit whose home is the Mansion goes to the first room, in room order, that is not the Master Suite and has a free bed. With none, the existing `NO_BED` result applies. The acquisition picker shows Mansion free beds as the lesser of room beds free and building beds free.

### Correction 2 (R1.1 HOLD, 2026-11-28)

Owner (Tân), verbatim: "Duyệt A".

1. The four sample pins at `packages/core/src/world/__tests__/npc-generator.test.ts:24–27` change only their SHA-256 literal, to the v15 digests in `delivery/R1.1-HOLD-byte-inventory.json` (`62ef6ef9…`, `7def8e1d…`, `4a2b44b7…`, `636e1d72…`). The full generator-output hash assertion stays. The change is proven by `projection-proof.cjs`: removing only `room`, `role` and `training` reproduces the v14 digests.
2. Disclosed: the two approved `withNpcs` additions that read the optional Character Life state are not applied (core typecheck rejected them); the shared room-seeding helper stays. No assertion is loosened.

### Correction 3 (R1.3 HOLD, 2026-11-28)

Owner (Tân), verbatim: "Duyệt A + luật".

1. **A.** At `packages/simulation/src/__tests__/craft-week.test.ts:24–26` the three whole-city hashes change to the verified v15 hashes in `delivery/R1.3-HOLD-byte-inventory.json`; at line 43 `mansion` joins the existing destructuring so the v12 projection excludes it. Every other hash, value and assertion stays.
2. **Rule for the rest of R1 (R1.3–R1.5).** A hash or digest literal in an existing test may change without a new HOLD only when all of these hold:
   - it changes only because of the v15 fields (`society.mansion`, `household.room/role/training`, `player.needs`, the ruleset id, the `died` kind);
   - a committed-to-evidence projection proof removes only those fields (and restores the v14 ruleset id) and reproduces the old literal exactly;
   - no other value, assertion, timeout or test in the file changes.
   Each such change is listed (file:line, before → after, proof file) in the R1 evidence. Anything else outside the approved lists is still a HOLD.
3. The no-estate city-only regression at `tile-trial-p7b.test.ts:173–189` is fixed in the approved core files; that test stays unchanged.

### Correction 4 (Astra R1 round 1, 2026-11-28)

Owner (Tân), verbatim: "Duyệt sửa cả 10". Astra round 1 at `d306f68` (thread `mcp:98be5e79`): FAIL, 1 P1, 7 P2, 2 P3. Every finding is fixed in R1:

1. **P1 — v14 Continue without IndexedDB.** The v14 local path shows the existing blocked-storage warning like every other path; a save into the volatile fallback store is never reported as durable.
2. **P2 — marker on a damaged v14.** An identifiable v14 source (outer or nested version) writes no localStorage, row or migration marker whether the upgrade succeeds or fails (2A).
3. **P2 — v14 IndexedDB layout.** The v14 row reader accepts only the layout the v14 writer produced (detached item rows); portable JSON conversion stays separate from row-layout validation. v14 record fixtures are generated with the v14 detachment rules.
4. **P2 — starter rooms.** A playable checkpoint must contain `room-1` Master Suite and `room-2` Throne Room (any level); otherwise the decoder refuses it as damaged.
5. **P2 — Master Suite in R1.** Every move into the Master Suite is `SUITE_ROLE_ONLY` in R1 whatever the loaded role, in the shared move rule (picker, `MOVE_TO_ROOM`, `MOVE_NPC_HOME` and 5A admission agree). R3 opens it.
6. **P2 — catalog schema.** `mansion.json` is validated against a fixed schema independent of the file (required keys, scalar types, nested maps); a wrong-typed value fails with its path.
7. **P2 — data-only types (changes Decision 1).** Room type and furniture ids come from the catalog, not hard-coded TypeScript lists: `MansionRoomTypeId` and furniture ids are catalog keys (`string`, validated against the loaded catalog). Behaviour that is specific to a room is a catalog field (for example `suiteRoles`, `maxSingleBeds`, `starter`), not an id check. Tests still pin the shipped content at exactly 8 room types, 8 roles and 16 furniture pieces. Roles and effect kinds stay closed lists in code.
8. **P2 — exact assertions.** The 12 partial matchers in new test files compare complete values or one named field exactly; no `stringContaining` for alert copy.
9. **P3 — `isSocietyState`.** It checks the context-free Mansion structure; occupancy and building checks stay with the city and roster validators.
10. **P3 — integration tests.** Add a v14 IndexedDB slot with NPCs, workshop order/ready rows and an existing marker, and a successful in-game v14 file import (e2e).

Every fix is RED first. Hash literals follow correction 3 item 2. Anything else outside the approved lists is a HOLD.

### Correction 5 (Astra R1 round 2, 2026-11-28)

Owner (Tân), verbatim: "Duyệt sửa vòng 2". Astra round 2 at `b3d1278`: FAIL, 1 P1, 3 P2; six round-1 findings closed. This is the second and last fix round for R1 under AGENTS.md §4: a finding still open after it is a HOLD to the owner.

1. **R2-01 (P1) — a damaged v14 slot must not be overwritten.** Before any legacy migration or "empty slot" decision, the Continue/local read inspects every surviving slot row (city, characters, items, metadata). If any row identifies v14 (or the slot is otherwise non-empty but unreadable), `migrateSlot` does not run and nothing is written: no rows, no marker, no localStorage. The player sees the existing old-version or damaged alert per 2A. Cover: metadata row missing with empty, v13 and v15 localStorage (the three Astra cases), in real Chromium IndexedDB.
2. **R2-02 (P2) — Main menu with session-only storage.** When the save result is volatile (also from injected dependencies, not only the defaults), leaving gameplay through Main menu shows the existing session-only message with Export still available before the title, and Quit never says the game is safe to close while the only copy is volatile.
3. **R2-03 (P2) — bed compatibility.** A bed-adding piece counts as a bed only in a room listed in its `fitRooms`; validation, capacity and upgrade placement use the same rule, and a checkpoint with a bed piece in a room it does not fit is refused as damaged.
4. **R2-04 (P2) — exact diagnostics.** The catalog schema tests compare the complete error message; the evidence audit also flags string-argument `toThrow` and other substring matchers.

RED first for each. Hash literals follow correction 3 item 2. Anything else outside the approved lists is a HOLD.

### Correction 6 (Astra R1 round 3, 2026-11-28)

Owner (Tân), verbatim: "Sửa thêm 1 vòng nhỏ". Astra round 3 at `b6365646`: FAIL, 0 P0, 0 P1, 1 P2 carried over from R2-01, 1 P3 new; R2-02, R2-03 and R2-04 closed. The owner grants one extra, narrow fix round as an exception to AGENTS.md §4, limited to the two items below. Anything still open after it, or any change outside these two items, is a HOLD to the owner.

1. **R3-01 (P2, carried from R2-01) — the migration guard is not optional.** Inside the migration transaction, every store adapter (`packages/persistence/src/memory-store.ts`, `packages/ui/src/indexeddb-store.ts`) writes nothing (no rows, no marker) when any slot row exists at that moment, readable or not, whatever the caller passes. No caller can turn the guard off by omitting an argument. Cover: Astra's round-3 interleaving (rows inserted after the preliminary read, metadata row present, ordinary store factory without the optional callback) through both adapters, in unit tests and in real Chromium IndexedDB; the three round-2 Chromium cases stay green.
2. **R3-02 (P3) — a damaged local slot is not called empty.** When the current slot is damaged, the title screen shows the existing damaged-checkpoint alert with Continue disabled and does not show "No local checkpoint". An empty slot keeps its current text. Cover: v15 rows with metadata present and the city row missing in Chromium IndexedDB, marker removed, normal title screen.

RED first for each. No existing assertion may be loosened; a changed existing expectation is listed in the evidence with the item that requires it. Hash literals follow correction 3 item 2.

### Correction 7 (R2 Step 0, 2026-11-28)

Owner (Tân), verbatim, answering the five R2 Step 0 decisions: "Luôn hiện (Recommended)"; "Giữ giảm Combat (Recommended)"; "Phòng tự tác dụng (Recommended)"; "Gỡ ngay (Recommended)"; "Đo đủ 8 vai trò (Recommended)". Step 0 HOLD at `13cf5b1` (Builder thread `mcp:c544949a`).

1. **1A — report and files.** Character Life End Week emits `report.mansion` whenever the city has an estate, empty Mansion included. R2 publishes five fields in this order: `comfortSupply`, `comfortNeed`, `upkeepMilli`, `upkeepPaid`, `authority`; R3/R4 add their Decision 7 fields with their mechanics. The report is transient (never saved). One Steward letter row labelled `Mansion`, within the existing four-row limit; no new letter id or screen. The city-only report (`runTileTrialWeek`, `executeWorldNpcCityCommand`) is unchanged. The R2 allowlist adds the files in Step 0 HOLD §12 with their stated reasons: core `trial/types.ts`, `index.ts`, `character/purse.ts` (shared term input only), `mansion/catalog.ts` (only for a new numeric bound); simulation `character-life-command.ts`, `world-npc.ts`, `tile-trial.ts`, `crime-week.ts`, `order-week.ts`, `purse-command.ts`, `household-week.ts`; ui `CharacterLifeCharacters.svelte`, `purse-view.ts`, `PursePanel.svelte`, `HomeRobberyCard.svelte`, `CharacterLifeShell.svelte`, `society-view.ts`, `CharacterLifeCity.svelte` (wiring only if needed); scripts `money-calibration.ts` (opt-in hooks, default output unchanged) and the perf scripts adapted into evidence. The six existing test substitutions in `STEP0-byte-inventory.json` `existingByteChanges` are approved exactly as listed (additions only, full equality kept). Anything else outside the allowlist, any other existing pin, digest or fixture change is a new HOLD.
2. **2A — fatal chance and funding.** 5000 bps is the no-Guard Mansion threshold before the existing combat skill reduction, which stays. With Mansion reduction: `max(fatalChanceFloorBps, 5000 − combat reduction × 100 − Mansion reduction)`. Captain counts as defensive staff; the Guard Quarters level-3 fatal term needs defensive staff. With zero Mansion reduction the old expression, draws and salt are byte-identical. Mansion funding (Decision 8) is decided from the actual Gold B1 sees after this week's theft and earlier home debits; the single debit stays at B1. No second random stream, no saved flag, no extra debit.
3. **3A — structural room effects.** A paid room's level effects apply without residents (a paid Vault with no Accountant still lowers robbery chance and caps loss). "No change" holds for the starter Mansion (starter rooms, no staff), which keeps every current purse, robbery and chase value exactly. At card creation the week's funding applies and the card keeps only its existing `{ id, week, excessMilli }`. At answer, chase and loss use the live staff and rooms, the current funding quote and Security, with the card's week and salt. Displayed Pay / Let go / chase amounts come from the same terms the command uses.
4. **4A — contract end.** At `weeksLeft === 0` any of the five R2 staff roles ends at once, renewal offer included; the role cap frees; she keeps her room while renewal is pending; she cannot receive a role until renewed; renewing needs a fresh `SET_ROLE`. An actual departure clears room, role and training in the same result. A valid saved `died` never holds a slot.
5. **5A — performance fixture.** The R2.4 perf fixture uses all eight role ids and every furniture slot, as a valid v15 Planning save read by base and head; R3 roles and R4 furniture are present as data with no R2 mechanics.

### Correction 8 (Astra R2 round 1, 2026-11-28)

Owner (Tân), verbatim: "Duyệt sửa cả 6". Astra round 1 at `a601047` (thread `mcp:22f00934`): FAIL, 0 P0, 0 P1, 4 P2, 2 P3. This is the first of at most two fix rounds for R2 under AGENTS.md §4.

1. **F1 (P2) — integer leadership arithmetic.** Guard, Captain and fit multipliers stay in integer milli/bps units through one final floor; no floating-point ratio before the floor. With the shipped catalog: a fitted Captain plus one fitted Guard in paid level-2 Guard Quarters gives a Guard safe contribution of exactly 1,725 milli; 14 Guards (8 fitted) plus a fitted Captain give exactly 3,555 bps fatal reduction. Tests use the shipped values, not substitute multipliers. The starter Mansion (no staff) stays byte-identical.
2. **F2 (P2) — a pending renewal notice means the role is ended.** For the five R2 staff roles, a resident with a pending renewal notice holds no role cap seat, gives no role effect, shows no active role in the picker, and after Renew needs a fresh `SET_ROLE`, whatever `weeksLeft` the save stores. Eligibility, effects, cap counting and renewal use one shared predicate. Cover a valid v15 save with a notice and `weeksLeft > 0` through the real codec (export, import, assign another Captain, Renew). If normal play can issue a notice while `weeksLeft > 0`, stop and HOLD before changing behaviour.
3. **F3 (P2) — a sound paired perf comparison.** The candidate and the A/A control use the same statistic (pooled median and pooled p95 over all End Week samples, plus per-block values); one noisy block cannot widen the tolerance for every block; each block has enough dispatches that its p95 is not its maximum; at least 16 alternating blocks per difficulty on a quiet machine. Write the pass rule into the script before the run and keep all raw samples. Also time the R2 work outside `runMansionWeek` (opening quote, terms rebuild after household, B1 receipt check, report) at 100 NPCs plus the full Mansion. If Normal or Easy still exceeds its control, HOLD with the data: the owner decides R-026; no threshold is raised.
4. **F4 (P2) — upkeep per room.** The Homes upkeep breakdown lists each chargeable room with its name, level and weekly due (catalog-derived, same terms as B1), plus the building line, factors and total. Cover a household with two upgraded rooms and assert the full breakdown.
5. **F5 (P3) — real keyboard path.** The two role-picker browser cases reach the select from the preceding control with Tab and assign and clear with keys at 1280 and 1600; no programmatic focus or `selectOption`.
6. **F6 (P3) — 5 % levy pace evidence.** Record the Good-route first-15-Money week at 5 % levy for seeds 2026–2028 on Normal and Easy (targets 10–15 and 5–8) with its reproducible command.

RED first for each item (F3: the old rule passing the round-1 data while the new rule flags it). No existing assertion loosened; any changed expectation, including R2's own new tests, is listed in the evidence with the item that requires it. The six correction 7 substitutions stay exact. Anything outside these six items is a HOLD.

### Correction 9 (R2 fix round 1 F3 HOLD, 2026-11-28)

Owner (Tân), verbatim: "Đo nguyên nhân trước". Fix round 1 head `bded79d` (local, not pushed) closed F1, F2, F4, F5 and F6 in focused tests. F3 HOLD: the predeclared paired rule (16 blocks, 24 dispatches per side, matched A/A) shows End Week at 100 NPCs plus the full Mansion slower by +1.4620 ms median / +4.9765 ms p95 on Normal and +1.7471 ms / +2.9391 ms on Easy; the timed R2 slices outside `runMansionWeek` total about 0.07 ms. This uses R2's second and last fix round under AGENTS.md §4.

1. **Attribute before changing code.** CPU-profile the same paired End Week (base `13cf5b1` vs head, same v15 fixture, quiet machine) and report the top self/total-time differences by function, plus whether base and head do the same simulation work (same branches, event counts, rows touched) on that fixture.
2. **Overhead in R2 code → fix.** If the difference is avoidable work added by R2 (repeated clone, roster scan, terms rebuild, projection) and the fix stays inside the R2 allowlist with no behaviour or byte change, fix it RED first, then re-run the correction 8 item 3 paired rule unchanged.
3. **Gameplay work → accept.** If the difference comes from the Mansion changing what the week simulates (staff effects taking other branches), the owner accepts the measured shift; R-026 records it with the numbers, and R2 proceeds to gates and push.
4. **Anything else, or a fix that still fails the rule → HOLD** with the profile. No threshold is raised.

### Correction 10 (R2 correction 9 HOLD, 2026-11-28)

Owner (Tân), verbatim: "Chấp nhận, đi tiếp". The correction 9 CPU profile at `bded79d` found the same simulation work on base and head (116 clone calls with matching payload digests, 400 NPC rows validated, the same crime, robbery and crisis branches). The Mansion's own added work is about 0.05–0.1 ms per End Week. The rest of the paired shift (+1.4620 ms / +1.7471 ms median, Normal / Easy) sits in shared clone and validation code whose sampled sign flips between runs; no avoidable R2 overhead was found.

1. The owner accepts this measured End Week shift for R2. R-026 records the correction 8 paired result and the correction 9 profile with their numbers and stays open. No threshold changes; the isolated `runMansionWeek` ≤ 0.05 ms rule still binds, and later PRs measure against R2's merged head.
2. R2 proceeds at `bded79d` (or a later head that changes only evidence): gates 1–7 and `CI=1` smoke at the exact head on a quiet machine, regular push, no PR.

### Correction 11 (R3 Step 0, 2026-11-29)

Owner (Tân), verbatim: "Giao R3 Step 0"; answering the seven R3 Step 0 decisions: "Duyệt cả 7 theo A". Step 0 HOLD at `ac47c9c` (Builder thread `mcp:8f8eb18b`; `STEP0-HOLD.md` SHA-256 `656fda5c929ff8d6079464accc5f0710621e7fe0ca697dadefb624d4e118e909`, `STEP0-byte-inventory.json` SHA-256 `b3ffd0db5eb9a8ac114b71cfe4c93cd00261ed9e65f649065e3e656073c37b79`).

1. **1A — Steward Needs row.** Character Life End Week adds the Decision 7 needs fields to `report.mansion` after `authority`, in this order: `stress: { before, after }`, `arousal: { before, after }`, `lust`, `lustRequirement`, `lustPoints`, `graceActive`. One Steward row `Needs` sits next to `Mansion` and is reserved like `Mansion` and `Household upkeep`; the four-row cap stays and the remaining places fill in the current loss → gain → muted order, so a Gold, Tax, Upkeep, theft or item row can lose its place. Row text as Step 0 HOLD §6. The city-only report stays unchanged.
2. **2A — Master Suite on contract end.** Entering the Master Suite needs an active `fucktoy`, `concubine` or `wife` role (up to its 5 beds). An incumbent whose role ends (contract end or pending notice, the shared predicate of correction 8 item 2 now applied to every Mansion role) loses the role at once and keeps her Suite bed through the notice and renewal; a fresh `SET_ROLE` can reassign her. The v15 reader accepts `role: null` for such a resident already in the Suite. A staff-role assignment in the Suite stays `SUITE_ROLE_ONLY`.
3. **3A — stress penalty timing.** The penalty `floor(stressPenaltyMax × max(0, stress − stressPenaltyFrom) / (100 − stressPenaltyFrom))` uses the Player's opening stress and the closing week's grace test. Security is reduced after its drift and before Crime reads it; Authority after its drift; never below 0. Needs finalize after household; the resulting stress is next week's penalty input. A zero penalty leaves every Order value and draw byte-identical.
4. **4A — Dungeon recipients.** A paid Dungeon gives its Player Arousal relief once per week and applies its obedience, fear and resentment terms to active intimate-role Mansion residents only (household obedience, relationship fear and resentment).
5. **5A — Wife save proof.** The Wife save writes `{ kind: 'died', id, name }` in the new week's acquisition state and reserves her name before offers draw. Exact offer proof and earlier-market replay apply where they verify the identity; a narrowly scoped `died` fallback covers an already-valid imported identity the market replay cannot reconstruct. Roster id/name disjointness, week and count checks and the existing sold/released proof stay. Cover it through the real portable codec.
6. **6A — existing bytes and extra files.** The twelve `existingByteChanges` in the inventory (ten test substitutions and the two `society-v15` fixture projections `life-5-weeks.json` and `life-laws.json`) are approved exactly as listed, full equality kept; candidate replay must reproduce those exact after-bytes, otherwise HOLD. The live 60-week golden `catalog-golden.json` (`deferredExistingByteChanges`) gets a bounded second byte review: after calibration, HOLD once with old/new files, hashes, a semantic path diff and projection/replay attribution before replacing it; keep its generator, full comparison, timeouts and the Hospital-upkeep mutation guard. The R3 allowlist adds the files in Step 0 HOLD §13 with their stated reasons. Anything else outside the allowlist, or any other existing pin, digest or fixture change, is a new HOLD.
7. **7A — Bad-route Gold metric.** Calibration keeps R2's first-unpaid thresholds for the Bad route (W8–12 Normal, W18–22 Easy) and reports the literal first-zero Gold week separately against Money spec §5, recorded as this owner decision. All other R2 cells, the R3.3 needs targets and the correction 8 item 6 levy pace evidence must be met; two calibration rounds that still miss → HOLD with row-level results.

TRIAL starting values are Step 0 HOLD §12 (Fucktoy stress 2 / Arousal 24, Concubine 3 / 30, Wife Arousal 36, Master Suite L2 Arousal 5, Dungeon Arousal 4 per level, new validated `arousalStressMax` 10), all set in R3.3. Performance uses the correction 8 item 3 paired rule against base `ac47c9c` with the R2 exact-head fixtures and the isolated `runMansionWeek` median ≤ 0.05 ms; a miss is a HOLD, not a new threshold.

### Correction 12 (R3 golden HOLD, 2026-11-29)

Owner (Tân), verbatim: "B: lệch mục tiêu". Golden HOLD at local head `0a1b254` (Builder thread `mcp:8f8eb18b`, `delivery/R3-GOLDEN-HOLD.md` SHA-256 `6b27b28c15e53216973fe3208dcfc547d1004032a5981f2332155e5712d795ae`): as built, the stress penalty was subtracted from Security and Authority after their weekly drift (steps 5 and 3), so a penalty above the drift step drove both to 0 in the 60-week golden (Authority 48 → 0, Security 15 → 0). The owner chose a target offset instead. This replaces only the hook placement of correction 11 item 3; its timing stays.

1. **Penalty as a target offset.** `p = floor(stressPenaltyMax × max(0, stress − stressPenaltyFrom) / (100 − stressPenaltyFrom))`, from the Player's opening stress and the closing week's grace test, as before. Security drifts toward `max(0, securityTarget − p)`; Crime then reads the drifted Security as today. Authority drifts toward `max(0, authorityTarget − p)`. Drift steps, targets and every other term are unchanged; nothing is subtracted after drift. With `p = 0` every Order value and draw is byte-identical. Under constant stress, Security and Authority settle at most `p` below their no-penalty level and recover by normal drift when stress falls.
2. **RED first.** Cover: stress 39/40/46/100 giving p 0/0/1/10 on the target; a long high-stress run where Security and Authority settle at target − 10 (not 0); recovery after stress drops below 40; zero-penalty and city-only byte controls.
3. **Recalibrate.** Start from the current catalog values; up to two retune rounds for all 18 cells, the R3.3 needs targets and the six 5 % levy cases; a miss after two rounds → HOLD with the row-level table.
4. **Golden HOLD again.** Regenerate the 60-week golden and HOLD once with old/new files, hashes, semantic path diff and replay attribution (correction 11 item 6). Include the `packages/ui/src/__tests__/mansion-view.test.ts:30` Master Suite refusal line (`'This room is closed to moves.'` → `'Only a Fucktoy, Concubine or Wife can move into the Master Suite.'`) in that HOLD for owner approval; it is not approved yet.

### Correction 13 (R3 correction 12 golden HOLD, 2026-11-29)

Owner (Tân), verbatim: "Duyệt cả hai". Golden HOLD at local head `5c517bd` (tree `f837426217a47e311ace84833bffe62dbf2c1536`; Builder thread `mcp:8f8eb18b`; `delivery/correction-12/R3-GOLDEN-HOLD.md` SHA-256 `e7a11f7419b6f9217de980fba2f38215f879d5675af06f3991661eb89bce7f68`). Under the correction 12 target offset the 60-week golden ends with Security 5, Authority 36 and Crime 3 for all three seeds (was 15, 48, 0), crime event counts unchanged, final Gold about 4 % lower; the penalty-off replay changes only Player stress and Arousal, and the needs-off replay reproduces the base golden exactly. Calibration after two retune rounds (Concubine Arousal relief 29) meets 18/18 cells and 6/6 levy cases.

1. **Golden approved.** `packages/simulation/src/__tests__/fixtures/catalog-golden.json` changes from SHA-256 `249db351cb41ed547f7512837678f21f3c6c2ffd4fda41b898ce304b39f4c677` to exactly the bytes of `catalog-golden.after.json`, SHA-256 `2c3283692ee64aa66910c6687050f24e6fa5dc7c9b7e30b1f33069f83d42fbf1`. Its generator, full comparison, timeouts and Hospital-upkeep mutation guard keep their bytes.
2. **UI line approved.** `packages/ui/src/__tests__/mansion-view.test.ts:30` changes from `    ['room-1', 'This room is closed to moves.'],` to `    ['room-1', 'Only a Fucktoy, Concubine or Wife can move into the Master Suite.'],` (delta file SHA-256 `c0a993c7ae039647b49f4066b030e9806833ed0e552be60470c0ae4930d66b01`); the full-value array stays asserted.
3. **Proceed to R3.4.** Any other existing byte change, any golden difference from item 1 at a later head, or any catalog change after `5c517bd` is a new HOLD. Then: the correction 8 item 3 paired perf rule against base `ac47c9c` (predeclared, raw samples kept) and the isolated `runMansionWeek` median ≤ 0.05 ms per difficulty — a miss is a HOLD, not a new threshold; quiet-machine gates 1–7 and `CI=1` full smoke at the exact head; regular push of `feat/mansion-needs`, no PR.

### Correction 14 (R3.4 paired perf HOLD, 2026-11-29)

Owner (Tân), verbatim: "Đo nguyên nhân trước". R3.4 HOLD at local head `a47773e` (tree `dffc95743124881560bb4133089cd6cb5143d4f0`; Builder thread `mcp:8f8eb18b`; `delivery/R3.4/R3-PERF-HOLD.md`). The correction 8 item 3 paired rule against base `ac47c9c` (16 blocks, 24 dispatches per side, matched A/A) shows End Week at 100 NPCs plus the full Mansion slower by +0.7649 ms median / +4.8324 ms p95 on Normal and +0.4362 ms median on Easy (Easy p95 +1.3822 ms passes). The isolated `runMansionWeek` median is 0.0046 ms on both difficulties (passes); the timed R3 stages outside it total about 0.09 ms. This opens R3's perf fix round 1 of 2 under AGENTS.md §4.

1. **Attribute before changing code.** CPU-profile the same paired End Week (base `ac47c9c` vs head, the same R2 v15 Normal and Easy fixtures, quiet machine) and report the top self/total-time differences by function, the Normal p95 tail separately (GC and allocation included), and whether base and head do the same simulation work on that fixture (branches, event counts, clone calls and payload digests, rows validated). Name every difference R3 gameplay causes (needs, the stress target offset, new role and room effects).
2. **Overhead in R3 code → fix.** If the difference is avoidable work added by R3 (repeated clone, roster scan, terms rebuild, projection, report assembly) and the fix stays inside the R3 allowlist with no behaviour, catalog or byte change (golden and approved expectations of correction 13 unchanged), fix it RED first, then re-run the correction 8 item 3 paired rule unchanged.
3. **Gameplay work or shared code → HOLD for the owner.** If the difference comes from R3 changing what the week simulates, or sits in shared clone/validation code with no avoidable R3 overhead, HOLD with the profile and the numbers; the owner decides acceptance. Nothing is accepted in advance.
4. **Anything else, or a fix that still fails the rule → HOLD** with the profile. No threshold is raised, no sample count or rule is changed, and the isolated `runMansionWeek` ≤ 0.05 ms rule still binds.

### Correction 15 (R3 correction 14 HOLD, 2026-11-29)

Owner (Tân), verbatim: "Chấp nhận, đi tiếp". The correction 14 CPU profile at `a47773e` (`delivery/R3.4/attribution/README.md`) found the same simulation work on base `ac47c9c` and head (116 clone calls with matching ordered payload digests, 400 NPC rows and 300 profile rows validated, the same crime, robbery and household branches; stress penalty 0 on both fixtures). R3's own added work is about 0.03–0.07 ms per End Week (`mansionTerms` +0.0189 / +0.0209 ms, `runMansionWeek` +0.0062 / +0.0114 ms inclusive, Normal / Easy). The larger shifts sit in shared validation and clone stacks whose sign flips between difficulties (`isWorldNpcList` +7.1418 ms Normal, −9.8735 ms Easy); the Normal p95 shift (+4.8324 ms) stays unattributed. No avoidable R3 overhead was found.

1. The owner accepts this measured End Week shift for R3. R-026 records the correction 13 paired result and the correction 14 profile with their numbers and stays open. No threshold changes; the isolated `runMansionWeek` ≤ 0.05 ms rule still binds, and R4 measures against R3's merged head.
2. R3 proceeds at `a47773e` (or a later head that changes only evidence): gates 1–7 and `CI=1` full smoke at the exact head on a quiet machine, regular push of `feat/mansion-needs`, no PR.

### Correction 16 (R3 Astra round 1, 2026-11-29)

Owner (Tân), verbatim: "Duyệt sửa cả 4". Astra round 1 (thread `mcp:cadcd25e`, `astra-review/astra-round1.md`) failed pushed head `a47773e` with 0 P0, 0 P1, 3 P2, 1 P3. Scope, approved bytes, persistence pins, calibration and the perf evidence passed. This is R3's review fix round 1 of 2 under AGENTS.md §4.

1. **F1 (P2) — lifelong offer for a renewed Suite resident.** A roleless Master Suite incumbent kept through notice and renewal (correction 11 item 2) can accept a lifelong offer: `ANSWER_NOTICE` `accept` succeeds atomically, keeps her bed, and the state round-trips through the portable codec. Fresh Suite entry still needs an active `fucktoy`, `concubine` or `wife` role, and a staff role in the Suite stays `SUITE_ROLE_ONLY`. Cover the full flow from Astra's counterexample (Suite Concubine, contract end, renew, lifelong notice, accept, export/import).
2. **F2 (P2) — one Wife death per week.** The portable reader accepts at most one `died` departure per acquisition week from the Wife save, the narrow imported-identity fallback included; two such entries in one week are rejected. The single imported Wife round trip and the existing sold/released proof stay valid. Cover both through the real portable codec.
3. **F3 (P2) — Planning forecast matches End Week.** The Character Life Planning view shows Security and Authority targets with the same closing-week grace test and target offset as End Week (correction 12 item 1). Cover opening stress 40 (control, unchanged) and 100 after grace (targets equal to the End Week report); the city-only forecast stays unchanged.
4. **F4 (P3) — dispatch-level boundary tests.** Add the Step 0 §14 cases Astra names: a fully staffed but unfunded Tavern; Tavern plus active-role affection at 79/80; the intimate-role count derived by the week, not supplied; a stress-driven Order change crossing a safe-Money or chase threshold; and a second fatal result after the Wife is gone (Review Focus 4).

RED first for F1–F3 on `a47773e`, recording the failure; F4 tests must fail under a mutation probe of the derivation they guard. No existing assertion loosened, no catalog, golden or approved-expectation change; any changed expectation is listed with its item. If a fix changes End Week work, re-run the correction 8 item 3 paired rule against `ac47c9c` and the isolated `runMansionWeek` median (≤ 0.05 ms) and report the numbers; a new paired miss is a HOLD for the owner, not a threshold change. Then quiet-machine gates 1–7 and `CI=1` full smoke at the exact head and a regular push. Anything outside these four items is a HOLD.

### Correction 17 (R3 correction 16 perf HOLD, 2026-11-29)

Owner (Tân), verbatim: "Chấp nhận, đi tiếp". Fix round 1 head `eda80e7` (tree `1adada14a1fa96ba494246f04c7297db99fce6db`, local; `delivery/fix-r1/README.md`) closes F1–F4 in focused tests. F2 adds a roster-proof check on the Wife-save path, so the correction 8 item 3 paired rule was re-run against `ac47c9c` with the same fixtures, rule and runner; the benchmark output digests match correction 13. It missed again: +0.5700 ms Normal median and +0.2304 ms Easy median (both below the correction 15 shift of +0.7649 / +0.4362 ms), Easy p95 +6.0174 ms, Normal p95 passed. The isolated `runMansionWeek` median is 0.0046 ms Normal and 0.0041 ms Easy.

1. The owner accepts this measured End Week shift for `eda80e7` on the same terms as correction 15: R-026 records the correction 16 paired result with its numbers and stays open; no threshold changes; the isolated `runMansionWeek` ≤ 0.05 ms rule still binds.
2. R3 proceeds at `eda80e7` (or a later head that changes only evidence): gates 1–7 and `CI=1` full smoke at the exact head on a quiet machine, regular push of `feat/mansion-needs`, no PR.

### Correction 18 (R3 Astra round 2, 2026-11-29)

Owner (Tân), verbatim: "Sửa theo A". Astra round 2 (thread `mcp:ef4f71fd`, `astra-review/astra-round2.md`) failed pushed head `eda80e7` with 0 P0, 0 P1, 1 P2, 0 P3: F1, F2 and F4 are closed; F3 stays open. The Character Life Planning forecast returns the original city when the stress penalty rounds to zero (`packages/ui/src/society-view.ts:159`, whose fallback calls `orderFacts` without law terms), and runs the weekly calculation, law terms included, once the penalty is at least 1. On a save with Curfew enacted, opening stress 45 → 46 shows the Security target 10 → 19 while End Week uses 20 → 19. This is R3's review fix round 2 of 2 under AGENTS.md §4; a further failure is a HOLD for the owner.

1. **F3 — one forecast input set.** The Character Life Planning view computes Security and Authority targets from the same weekly target inputs End Week uses (law terms included), with the closing-week grace test and the correction 12 target offset, at every stress value, zero penalty included. Planning equals the End Week targets for the same imported state. This replaces correction 16 item 3's "stress 40 control unchanged" for saves with active law terms: there the zero-penalty Planning value now shows the true target (for example 20, not 10). The seed-42 no-law control (10 / 0 / 40 at stress 40, 0 / 0 / 30 at stress 100 after grace) and the city-only forecast keep their values.
2. **Tests.** RED first on `eda80e7` with Astra's Curfew save (opening stress 40, 45, 46 and 100 against End Week dispatched on the same imported state), plus the existing seed-42 and city-only controls, exact values.
3. **City-only check, report only.** State whether the city-only forecast has the same zero-penalty omission of law terms. Do not change it in R3; the orchestrator logs it in the playtest risk register.

No other product change, no loosened assertion, no catalog, golden or approved-expectation change; any changed expectation is listed with this item. The fix is UI-only; if it changes End Week work, re-run the correction 8 item 3 paired rule and report. Then quiet-machine gates 1–7 and `CI=1` full smoke at the exact head and a regular push.

### Correction 19 (R4 furniture prices and room upkeep, 2026-11-29)

Owner (Tân), verbatim: "Duyệt cả hai". His rules for this decision, verbatim: "nên để giá tăng theo số buff ví dụ / với các nội thất chỉ +1 chỉ số buff thì giá thấp / với nội thất +3 chỉ số buff thì giá cao hơn / tối đa chỉ +5 chỉ số / Ngoài ra các chỉ số cần có số BUFF tăng đều tránh tình trạng lạm phát buff", and "Ngoài ra nếu update phòng càng cao thì upkeep sẽ càng lớn nhưng đừng để nó quá gây khó khăn cho Player / Điều này cùng sẽ tăng dựa trên độ khó trò chơi". This replaces the R1 placeholder furniture prices (1 Money each) and the R2 room upkeep `[0, 100, 200]`. The values below are owner-approved starting values (still TRIAL in the catalog); R4 implements them as data only.

1. **Buff points and price.** One buff point (BP) is ±1 on one stat per week, or +1 skill growth per week. A piece has 1–5 BP. Price = 2 Money per BP (`priceMoneyMilli` = 2000 × BP). Exceptions counted as BP: Single Bed (+1 bed) = 5 BP; role effect +10 % (`roleBonusBps` 11000) = 1 BP. `furnitureResaleBps` 5000, move free, one of each piece per room (Single Bed up to 3 per Bedroom) stay as the spec says.
2. **Catalog values** (signs follow the existing effect kinds; Mind toward Light keeps today's `npcMind` sign):

   | Piece | Effects | BP | Price (Money) |
   |---|---|---:|---:|
   | Lute | Joy +1 (hobby music) | 1 | 2 |
   | Game Table | Joy +1 (hobby board_games) | 1 | 2 |
   | Telescope | Joy +1 (hobby stargazing) | 1 | 2 |
   | Bookshelf | Management growth +1 (hobby reading) | 1 | 2 |
   | Weapon Rack | Combat growth +1 | 1 | 2 |
   | Tool Bench | Technical growth +1 | 1 | 2 |
   | Armchair | NPC stress −2 | 2 | 4 |
   | Mini Shrine | Mind 1 toward Light, Hope +1 | 2 | 4 |
   | Incense Jar | NPC stress −1, Shame −1 | 2 | 4 |
   | Shackles | Obedience +2 | 2 | 4 |
   | Medicine Cabinet | Medical growth +1, Player regen +1 | 2 | 4 |
   | Sofa | NPC stress −2, Joy +1 | 3 | 6 |
   | Cooking Tools | Nutrition +1, Comfort +2 (hobby cooking) | 3 | 6 |
   | Pen and Quill | Negotiation growth +2, role effect +10 % | 3 | 6 |
   | Sex Toys | sexExp growth +2, Player Arousal relief 2 | 4 | 8 |
   | Single Bed | +1 bed (Bedrooms only) | 5 | 10 |

   Fit rooms and hobbies stay as in the catalog today. Basis (from the shipped catalog): no piece beats the room level or role that gives the same stat (Dungeon Obedience +1 per level, Training Yard +1 per week, Head Maid/Captain/Wife +10 %, Bedroom level 2 stress −2, one Maid Comfort +2, Concubine regen +1).
3. **No buff inflation (cap).** For each resident, furniture adds at most 5 (absolute) to one stat per week, after the × `furnitureFitMultiplierBps` fit bonus and the hobby bonus, in integer math with one final floor (correction 8). The same cap applies to the room's total on one Player stat (Arousal relief, regen). Room and role effects are not part of this cap.
4. **Room upkeep by level.** Every room type's `upkeepMilli` becomes `[0, 200, 400]` (0 / 0.2 / 0.4 Gold a week; +0.2 per level). The existing Mansion upkeep order is unchanged: building upkeep + rooms, then the difficulty `upkeepBps` (Normal 10000, Easy 8160), Maids' Quarters level 2, the Accountant and the Comfort-short × 1.5. No new difficulty field; a later Grimdark difficulty sets its own `upkeepBps`.
5. **Calibration (R4).** Extend `scripts/mansion-calibration.ts` with the Money §5 styles × Normal and Easy × 3 seeds, 40 weeks:
   - Good Normal (every room built by its script) keeps net Gold ≥ +2.0 a week; Good Easy ≥ +6.0; the Average and Bad cells R2 met stay in their Money §5 ranges.
   - Report only (no pass/fail): the week a Good Normal 5 % levy city can first afford a 2-Money and a 10-Money piece, and the pieces bought by week 40 under the script.
   - A miss is a HOLD for the owner with the row-level table. Do not retune the upkeep or furniture values on your own.
6. **Step 0 (Task R4.0) adds:** every test, golden, fixture, digest, calibration JSON or hash pin that fixes room upkeep, Mansion upkeep totals, furniture prices or amounts, with before → after bytes under the correction 3 hash rule; the accepted R3 calibration JSON (`40859627…`, correction 12) is expected to change and must be listed. R4 perf measures against R3's merged head `3c956f790bfd2e16ddfb5e8cf8cfba616b5cdaa9` with the correction 8 item 3 paired rule and the isolated `runMansionWeek` ≤ 0.05 ms rule.

### Correction 20 (R4 Step 0, 2026-11-30)

Owner (Tân), verbatim: "Duyệt cả 7". Builder Sol 6.1 xhigh (T3 thread `mcp:e542f240`; owner: "Đổi Builder thành Sol 6.1 Xhigh fast") returned the R4 Step 0 HOLD at `3c956f7`: `STEP0-HOLD.md` (SHA-256 `1f104eca197d229f87235f3e7302850e12edf78f34608ec6fbddb09a7cc21ff0`) and `STEP0-byte-inventory.json` (`f692c76ca88d13c8c75f9beac5c716fe7363a9102f4ef31a0d04def65f23fcd4`). v15 already holds room furniture, NPC `training` and Player `trainingSkill`: no ruleset bump, no save upgrade. The owner approved the seven HOLD §1 decisions as recommended, with item 4 as the orchestrator's version below.

1. **`SET_TRAINING` payloads.** The city `SET_TRAINING { target }` keeps its bytes. Character Life adds Mansion `SET_TRAINING { npcId | 'player', skill | null }` as a strictly disjoint payload; mixed, extra or missing keys fail atomically.
2. **Furniture recipients.** Residence furniture acts on the residents who sleep in that room. In rooms without beds: Training Yard furniture acts on that week's trainees; Vault Pen and Quill acts on the active Accountant wherever she sleeps, and boosts only her role effects; Dungeon furniture NPC effects act on the same NPCs the Dungeon room effects reach today (active Fucktoy, Concubine and Wife). Comfort and Player terms act once per room.
3. **sexExp growth.** A piece's capped weekly sexExp growth goes to one part, chosen deterministically: lowest tier, then lowest exp, then the existing `hand, mouth, breast, vagina, ass` order; carry across the existing tier cap; expert stays clamped. No new random draw and no save field. +2 means two points in total, not two per part.
4. **Training duration.** A Mansion resident or the Player stays a trainee, gaining each week, until the assignment is changed or cleared or she leaves. A Retainers' Hall NPC trains for one closing week only: her saved `postTileId` stays, a transient roster keeps her out of city work that week, then training clears and she resumes the same post the next week. A week in which the Mansion upkeep is unpaid gives no training gain. An import with more effective trainees than 2 / 4 / 6 (the Player included), or with training and no Training Yard, is refused as damaged through the real codec. A valid import with a pending renewal and `weeksLeft > 0` is accepted: the stale training is masked by the shared pending-renewal predicate, holds no place, gains nothing and does not come back after Renew. Every leave path clears training in the same command or week.
5. **Cap and rounding.** Per resident and stat, sum the integer/bps furniture contributions (hobby bonus included), cap the signed magnitude at 5, floor the absolute magnitude once and restore the sign (−1 × 1.5 → −1); never floor per piece. A room's Player relief or regen furniture total is capped the same way. Room and role terms stay outside the cap. Pen and Quill's +10 % is the extra 1000 bps over a neutral 10000; the fit bonus scales the extra only (+15 % in the Vault). Comfort is a household aggregate: each room's furniture Comfort is capped at 5 and added once, never per resident, with no hobby Comfort. The cap is a validated catalog scalar `furnitureStatCap: 5`, not a saved field.
6. **Bytes.** Only the substitutions and scope in the Step 0 inventory are approved: the 8 room upkeep arrays, the 16 furniture rows, the 46 `existingByteChanges`, the proposed catalog scalar and the 26 listed files outside the "PR R4" allowlist (the 2 conditional files only with the stated need disclosed before the edit). The 27 unchanged pins keep their bytes. The new calibration JSON replacing `40859627…` is produced after implementation with row-level output and full hashes. Any golden, digest or fixture change outside this list is a bounded HOLD with old/new bytes, a semantic path diff and replay attribution. Historical R1–R3 evidence stays unchanged.
7. **Affordability (report only).** The 0 % levy economic styles stay as they are. Two extra Good Normal 5 % levy routes, seeds 2026–2028, 40 weeks: a no-spend control for the first weeks a 2-Money and a 10-Money piece are affordable, and a purchase route that walks rooms in saved order and pieces in catalog order each Planning week, buys the first legal affordable unique piece, at most once a week, under the held-Money guard, and skips a Single Bed that adds no usable capacity, recording skips and reasons. Report prices, counts, Money spent and room/slot ids through week 40; no pass threshold. Room upgrades are not added to the economic styles; level 2/3 upkeep arithmetic is proven in unit tests.

Correction 19's values, the calibration pass rules (Good Normal ≥ +2.0, Good Easy ≥ +6.0, Average and Bad in their ranges), the correction 8 item 3 paired perf rule against `3c956f7` and the isolated `runMansionWeek` ≤ 0.05 ms rule bind without change. A miss on any of them is a HOLD for the owner, not a retune or a new threshold.

### Correction 21 (R4.1 fixture HOLD, 2026-11-30)

Owner (Tân), verbatim: "Duyệt sửa 1 dòng". The Builder held R4.1 (`delivery/R4.1-HOLD.md`, SHA-256 `6710f44c6cbdb1c7fb92976fa98f64094ab7fb882f02aabae7629deecc544d3f`): the existing case "accounts for Order theft and city robbery before granting the Throne Room term" starts its funded branch with 2,500 milli Gold. After theft 87 and robbery 241, 2,172 milli remain, enough for the R3 Mansion upkeep of 2,100 but 28 milli short of the R4 upkeep of 2,200 (correction 19 item 4). A portable-codec replay with only the room upkeep reverted reproduces the base output exactly.

1. Approved one extra existing byte change, in addition to correction 20 item 6: `packages/simulation/src/__tests__/mansion-week.test.ts:280` `  stock(s).gold = 2500;` → `  stock(s).gold = 2600;` (`delivery/HOLD-extra-byte-proposal.json`, SHA-256 `b7fa569cc8e0ca72655efe9c782690dada9c8f2155533cde31378fde24c9322f`). No assertion, tuning value, threshold, timeout or random draw changes.
2. The evidence README lists it with its diff next to the 46 correction 20 substitutions. Any further change outside these lists is a HOLD.

### Correction 22 (R4.2 fixture HOLD, 2026-11-30)

Owner (Tân), verbatim: "Duyệt sửa 2 fixture". R4.1 is committed at `4a02ab3a2a94f03db610ef287815c76b4c2dcf20` (tree `f996f9d0328d6d2c3b22118979c90697001433b3`). The Builder held R4.2 (`delivery/R4.2-HOLD.md`, SHA-256 `a2e6215b1080c08b6772d3ebe9590920c368a0886322c08e0dd2692518350477`): two existing tests give an NPC `training` with no Training Yard, a state correction 20 item 4 now refuses as damaged, so the move command fails before the original "training clears on leaving the Mansion" assertions run. The Step 0 inventory missed both.

1. Approved two extra existing byte changes, setup only (`delivery/R4.2-extra-byte-proposals.json`, SHA-256 `5481ae7a6ee9b5d1153e080d57c07f02fc128d88f3ca74cfbde51c9c1ebd6f62`), each adding a level-2 Mansion and a level-1 Training Yard before the training is assigned:
   - `packages/simulation/src/__tests__/mansion-command.test.ts:79` (before SHA-256 `1bc8e85a…`, after `f7065e99…`);
   - `packages/simulation/src/__tests__/mansion-roles.test.ts:84` (before `5b7d9add…`, after `5f3fce03…`).
   No assertion, tuning value, threshold, timeout or random draw changes.
2. The evidence README lists both with their diffs next to the correction 20 and 21 changes. Any further change outside these lists is a HOLD.

### Correction 23 (R4.3 anti-loop HOLD, 2026-11-30)

Owner (Tân), verbatim: "Cho sửa thêm 1 vòng". R4.2 is committed at `7042a4f0ac1ed7abf2064b046204bd22b0acd758` (tree `a308b7e206130d0bae0ec5373076b6e7d6f09629`). The Builder held R4.3 under AGENTS.md §4 (`delivery/R4.3-AntiLoop-HOLD.md`, SHA-256 `95a0e3d067fd1eb40a5a46e8a244fcce9f3c8d89e4adfb974ed74d6e633fde99`): the setup of the new workshop-forecast case in the new file `packages/ui/src/__tests__/mansion-furniture-view.test.ts` failed twice (first Iron was short, then `SET_WORKERS` on the Smithy was refused because both Makers still work at the Processor).

1. The owner allows one more fix round for this setup only: before assigning the Smithy worker, add `s=succeeded(s,'SET_WORKERS',{tileId:'plain-1',workers:0}).next;` (`delivery/R4.3-fixture-proposal.json`, SHA-256 `530068f6864dc0a80f493c0227746028684e227246f9f716b7943cfda7145307`). No rule, assertion, tuning value, threshold or timeout changes.
2. If the case still fails after this round, HOLD at once with the output; no further attempt.

### Correction 24 (R4.3 correction 23 result HOLD, 2026-11-30)

Owner (Tân), verbatim: "Cho làm tiếp". The correction 23 setup round worked (`delivery/R4.3-C23-RESULT-HOLD.md`, SHA-256 `c5450714fdda24430fadd484d2bcf5184a4829aaee447fa3390b1f385d0e8c44`): the new workshop-forecast case now builds a valid state, its no-manager control passes with `{ capacity: 1, reason: null }`, and the Hall-trainee check fails with capacity 3 against the expected 1. That is the planned RED of R4.3, not a setup failure; correction 23 item 2 did not separate the two.

1. Correction 23 item 2 is closed: no further setup change for this case.
2. R4.3 continues with the planned forecast fix in `packages/ui/src/items-view.ts` (already approved in correction 20 item 6): use the existing `npcCityPostActive` predicate, as the weekly context does (`delivery/R4.3-c23-forecast-proposal.json`, SHA-256 `be888d86d24d6430d67a75a219bc42ca705c60047e362db6344ab997e585ed77`). The assertion stays capacity 1.
3. The normal AGENTS.md §4 rule applies to every case from here: two failed fix rounds on one case is a HOLD for the owner.

### Correction 25 (R4.3 keyboard and bundle HOLD, 2026-11-30)

Owner (Tân), verbatim: "Duyệt cả hai". The Builder held R4.3 (`delivery/R4.3-C24-KEYBOARD-HOLD.md`, SHA-256 `fa0d0ee3ce2ebe151ad7a1a83cc0489b51b214070a886a6fc56e935f02e927f2`). The correction 24 forecast fix is GREEN (capacity 1). Two items stay open: the new keyboard case in `tests/e2e/mansion-furniture.spec.ts` fails at both 1280 and 1600 after two runs (after Home, ArrowDown, Enter, Tab on the destination select, `Move Bookshelf` is enabled but not focused), and the production UI build measures 204,592 gzip bytes (JS 196,079 + CSS 8,513) against the 200 KB budget. Main after R3 measured about 198.2 KB.

1. **Keyboard: one bounded round.** Diagnose and fix the select → Move focus transition in the new Furnish UI or its new test helper. Keep real Tab/Home/Arrow/Enter input, the exact `toBeFocused()` and full state assertions, timeouts and thresholds; no programmatic focus, `selectOption` or skipped assertion. Record the root cause. Success means this keyboard case passes at both widths. If it still fails after this round, HOLD with the output; any other case that fails keeps the normal AGENTS.md §4 rule.
2. **Bundle: accepted for R4 only.** The owner accepts R4's UI bundle above 200 KB gzip. The budget is not raised or reinterpreted. R4 adds no weight outside its own approved scope; the exact-head build reports the JS and CSS gzip bytes against main `3c956f7` in the evidence. Risk R-033 (`docs/playtest-risk-register` `9ea63ea`) stays open, and a later code-split WP must bring the bundle back under 200 KB.

### Correction 26 (R4.4 perf HOLD, 2026-11-30)

Owner (Tân), verbatim: "Cho tối ưu 1 vòng". R4.3 is committed at `6991b2c1ae9324ffbc46dec17a47149fa71d11ca`; the keyboard case passes at 1280 and 1600 in its one correction 25 round. The R4.4 head `d258eb88db2ac589423169f1ec18bf3f8b22cb66` (tree `3764cd9a418584a7c7665a405f79b854a69d98ad`) passes calibration 18/18 (Good Normal +4.4135, Good Easy +9.8648 Gold a week) and held on performance (`delivery/R4.4-PERF-HOLD.md`, SHA-256 `c64b5560a520231e3340800e841b5ec99d5c9e01618f856e820a672940ca15c0`): isolated `runMansionWeek` median 0.1525 ms on both difficulties against the 0.05 ms rule; paired Normal pooled median +0.4077 ms (bound 0.0421) and Easy block median 2.9253 ms (bound 1.5136). Unlike R2/R3, the isolated miss is R4's own added work.

1. **One bounded optimization round** in the R4 furniture and training effect path only: `packages/core/src/mansion/furniture.ts`, `packages/core/src/mansion/effects.ts`, `packages/simulation/src/mansion-week.ts` and their new R4 tests. Compute each room's furniture sums once per week (as Step 0 promised) instead of per recipient; no new saved field, cache in the save, random draw or behavior change.
2. Every End Week state and report stays byte-identical to `d258eb8` on the calibration routes and the perf fixtures (prove it with digests); correction 19–25 values, rounding, recipients, training rules, codec behavior, existing assertions and the 27 frozen pins keep their bytes.
3. Re-run the same perf fixtures, runner, correction 8 item 3 paired rule against `3c956f7` and the isolated ≤ 0.05 ms rule, predeclared and unchanged. If any of them still misses, HOLD for the owner with the data; no further round and no threshold change.

### Correction 27 (R4 correction 26 perf HOLD, 2026-11-30)

Owner (Tân), verbatim: "Chấp nhận, đi tiếp". After the one correction 26 optimization round, the local checkpoint `9112b09d17d9edc95e788fd7d14ed7afefa0a3b6` (tree `1a44a197a11eb2b9a7fc2c1745cfe40b655b6848`, `perf(simulation): share mansion furniture sums per room`) still misses (`delivery/c26/PERF-HOLD.md`, SHA-256 `eddcf955b784cb601dd243d58865546c70b599193c6c0e1475bd5579da0f61dc`): isolated `runMansionWeek` median 0.0637 ms Normal and 0.0656 ms Easy (was 0.1525 ms; rule ≤ 0.05 ms); paired median against `3c956f7` +0.3874 ms Normal (pooled bound 0.3222) and +0.2086 ms Easy (pooled bound 0.0121), block shifts 1.6206 / 0.7162 ms over their bounds; both p95 comparisons pass. End Week results are byte-identical to `d258eb8` (2,162 state/report digests) and calibration stays 18/18.

1. The owner accepts this measured End Week and isolated shift for R4. No threshold changes. R-026 records the R4 numbers and stays open; the later perf WP covers it. The next PR measures against R4's merged head.
2. R4 proceeds at `9112b09` (or a later head that changes only evidence): quiet-machine gates 1–7 and full `CI=1` smoke at the exact head, bundle JS/CSS gzip against main `3c956f7` in the evidence (correction 25), regular push of `feat/mansion-furniture`, no PR.

### Correction 28 (R4 Astra round 1, 2026-11-30)

Owner (Tân), verbatim: "Sửa cả 10". Astra round 1 (thread `mcp:ffc11ea6`, `astra-review/astra-round1.md`, SHA-256 `82375e754592bf066d41f7dd5f04ad699f02e0efe56d78d3733abaaff2604c96`) failed pushed head `9112b09` with 0 P0, 0 P1, 5 P2, 5 P3. Claude Tester at the same head: gates 1–7 exit 0 (3,680 unit), `CI=1` smoke 461/461. This is R4's review fix round 1 of 2 under AGENTS.md §4.

1. **F1 (P2) — Vault recipients.** Only the Vault's Pen and Quill reaches the active Accountant who sleeps elsewhere (correction 20 item 2). Any other piece in the Vault, a room without beds, has no NPC recipient. Keep the Pen's fitted growth and role multiplier and the once-per-room structural effects.
2. **F2 (P2) — household Comfort quote.** The Mansion panel chooses paid or plain effects from the same projected funding receipt End Week uses for the closing week (wages, income, costs, crime and earlier home charges before the Mansion charge), not from the current treasury. Planning equals End Week for the same imported state, boundaries included. Correction 7's decision-time robbery quotes keep their own inputs.
3. **F3 (P2) — workshop forecast.** The capacity forecast uses the same effective worker and equipment inputs as End Week, the manager's `life.working` included, also in the first week back from training.
4. **F4 (P2) — health line.** An unavailable regen projection (safe-arithmetic failure) is handled in the view as the workshop projection already does; the session and its controls stay usable. End Week keeps its atomic `EXECUTION_ERROR`.
5. **F5 (P2) — browser cases.** Add to `tests/e2e/mansion-furniture.spec.ts`, at 1280 and 1600 with real keys from the preceding control: clearing training; a level-1 Bedroom with three extra Single Beds plus two ordinary pieces (slot and bed counts rendered); the held-Money disabled reason and the one-milli boundary at Buy, with the associated text.
6. **F6 (P3).** `MOVE_FURNITURE` validates the destination (same room or missing → `INVALID_COMMAND`) before the `BED_IN_USE` check.
7. **F7 (P3).** Sell gets a disabled reason when the refund cannot be credited within safe Money; Move stays available.
8. **F8 (P3).** A Mansion with no placed furniture skips furniture preparation and application; room effects and training are unchanged.
9. **F9 (P3).** The training picker counts places and finds the limit once per view, then checks each candidate with the same eligibility rule as the command.
10. **F10 (P3).** Furnish drafts are keyed by a stable identity or cleared when a move or sale changes the placed list; a following piece never inherits another piece's destination.

RED first for each item on `9112b09`, recording the failure; P3 efficiency items (F8, F9) prove no behavior change with digests or exact equality and a mutation probe where a test guards them. No existing assertion loosened, no catalog, golden or approved-expectation change; any changed existing expectation is a HOLD with the exact delta. Because F1 and F8 change End Week work, re-run the same fixtures, runner, correction 8 item 3 paired rule against `3c956f7` and the isolated rule: results at or below the correction 27 accepted values (isolated median 0.0637 / 0.0656 ms, paired median +0.3874 / +0.2086 ms, Normal / Easy) proceed under correction 27; anything above them is a HOLD for the owner. Then quiet-machine gates 1–7 and `CI=1` full smoke at the exact head, bundle JS/CSS gzip against `3c956f7`, and a regular push. Anything outside these ten items is a HOLD.

### Correction 29 (R4 fix round 1 perf HOLD, 2026-11-30)

Owner (Tân), verbatim: "Chấp nhận, đi tiếp". Fix round 1 (correction 28) is committed locally at `8f0e27e3cd1438db90b7509e9c3a0d26f65dfbac` (tree `ec67509af2477b8109bfdc4621877559249e2e76`; 3,688 unit, Mansion browser 10/10). The re-run (`delivery/fix-r1/HOLD.md`, SHA-256 `69f2b6e04794948f43010a973ac44d2bb580b740f185487a90ad20eb0aac91dd`) gave paired median +1.1536 ms Normal and +0.4425 ms Easy against `3c956f7` (above the correction 27 values +0.3874 / +0.2086 ms; under the correction 8 rule Normal misses and Easy passes) and isolated `runMansionWeek` median 0.0617 / 0.0655 ms (at or below the correction 27 values). Both p95 comparisons pass. The End Week changes in this round (F1 recipient narrowing, F8 empty-furniture skip) only remove work.

1. The owner accepts these measured values for R4. No threshold changes; R-026 records them and stays open.
2. The local commit message lost its subject text (`fix(mansion):`). Reword it to `fix(mansion): resolve R4 round-one review findings` before pushing, keeping tree `ec67509af2477b8109bfdc4621877559249e2e76`; the evidence names both SHAs with the same tree.
3. R4 proceeds at that head: quiet-machine gates 1–7 and `CI=1` full smoke at the exact head, bundle JS/CSS gzip against `3c956f7`, regular push of `feat/mansion-furniture`, no PR. Then Claude Tester and Astra round 2.

### Correction 30 (R4 Astra round 2, 2026-11-30)

Owner (Tân), verbatim: "Sửa cả 4". Astra round 2 (thread `mcp:73a62ed7`, `astra-review/astra-round2.md`, SHA-256 `ffa0d1a33be962990c82f1c835970d0343a52e46c7fe1b2648a432c2b836f77d`) failed pushed head `781cff8` with 0 P0, 0 P1, 1 P2, 3 P3: F1–F7, F9 and F10 are closed; F8 stays open on the Player path. Claude Tester at `781cff8`: gates 1–7 exit 0 (3,688 unit); the smoke was stopped as superseded. This is R4's review fix round 2 of 2 under AGENTS.md §4; a further failure is a HOLD for the owner.

1. **R2-1 (P2) — workshop quote after wages.** The workshop capacity forecast passes the allocator the same post-wage city End Week uses (`payNpcWages` first, then the allocator), so the quote equals End Week on the same imported state. Cover Astra's return-week table (opening Gold 1,999 / 2,000 / 2,001 / 1,000,000 milli) with exact quote-versus-dispatch values. The pre-wage call predates R4; fix it in this view path only.
2. **F8 (P3) — Player path.** With no placed furniture, `mansionTerms` prepares no Player furniture deltas and `runMansionWeek` writes no unchanged Player skills; training gain and reports stay byte-identical.
3. **R2-2 (P3) — Comfort test boundary.** The Comfort regression test uses inputs that cross the real paid/unpaid boundary (as Astra's 9,999 / 10,000 / 10,001 milli control), so an always-paid implementation fails it.
4. **R2-3 (P3) — repeated recipient check.** Remove the second recipient guard the direct furniture reader repeats after selection; results stay identical.

RED first for items 1 and 3 on `781cff8`; items 2 and 4 prove no behavior change with digests or exact equality and a mutation probe where a test guards them. No existing assertion loosened, no catalog, golden or approved-expectation change; any changed existing expectation is a HOLD with the exact delta. Items 2 and 4 change End Week work: re-run the same perf fixtures, runner and rules; results at or below the correction 29 accepted values (paired median +1.1536 / +0.4425 ms, isolated 0.0617 / 0.0655 ms) proceed; anything above is a HOLD. Then quiet-machine gates 1–7 and `CI=1` full smoke at the exact head, bundle against `3c956f7`, and a regular push. Anything outside these four items is a HOLD.

### Correction 31 (R4 fix round 2 Comfort fixture HOLD, 2026-11-30)

Owner (Tân), verbatim: "Cho sửa thêm". The Builder held fix round 2 under AGENTS.md §4 (`delivery/fix-r2/HOLD.md`, SHA-256 `8ece4585aa79df7f2238104907e9af1534760f5741866efc127a6da70d80112e`): the new setup for the correction 30 item 3 Comfort test failed twice (first the portable codec refused a reordered tile map; then all three rows at 9,999 / 10,000 / 10,001 milli Gold were unpaid). This is a test-fixture problem; Astra round 2 closed the product behavior with its own control. Nothing is committed; R2-1 has its RED (2,000 / 2,001 quote 1, End Week 0; controls pass).

1. One more bounded setup round for the correction 30 item 3 Comfort test only, built from Astra's exact control (`astra-review/astra-round2-comfort-control.md`). Keep the 9,999 / 10,000 / 10,001 table, the expected unpaid 2 / 1 → paid 5 / 1 → paid 5 / 1 rows, the portable-codec path, catalog, rules and timeouts. Record the wages, operating and Mansion charges for each row.
2. Success means the test reproduces that boundary with the current product (GREEN) and fails under an always-paid mutation probe. If the setup still does not reach the boundary, HOLD with the output; no further attempt.
3. Correction 30 items 1, 2 and 4, its perf rule and its gates, smoke, bundle and push steps continue unchanged.

### Correction 32 (R4 fix round 2 perf HOLD, 2026-11-30)

Owner (Tân), verbatim: "Chấp nhận, đi tiếp". Fix round 2 (corrections 30 and 31) is committed locally at `39539437c15fece178b8a20032e6c0cb56d0df97` (tree `f82129b478cffad56f2657a56937f4ca8ce68f07`; 3,698 unit in 176 files; the Comfort test reproduces Astra's 9,999 / 10,000 / 10,001 milli boundary and fails under an always-paid probe). The re-run (`delivery/fix-r2/PERF-HOLD.md`, SHA-256 `4d97792ed14af492acfc78bd441a3babb2c9d0bb6131241b88ca66606cad73b7`) gave, against `3c956f7`: Normal paired median −0.1725 ms and isolated `runMansionWeek` median 0.0577 ms (both at or below the correction 29 values); Easy paired median +0.6165 ms and isolated 0.0732 ms (above the correction 29 values +0.4425 / 0.0655 ms; under the correction 8 rule Easy misses its median and p95 comparisons). The End Week changes in this round (F8 Player path, R2-3 repeated guard) only remove work; the two difficulties moved in opposite directions.

1. The owner accepts these measured values for R4. No threshold changes; R-026 records them, notes that the "at or below the last accepted values" rule of corrections 28 and 30 is tighter than the measured run-to-run noise, and stays open for the perf WP.
2. R4 proceeds at `3953943`: quiet-machine gates 1–7 and `CI=1` full smoke at the exact head, bundle JS/CSS gzip against `3c956f7`, regular push of `feat/mansion-furniture`, no PR. Then Claude Tester and Astra round 3. Fix rounds under AGENTS.md §4 are used up: an Astra round 3 FAIL is a HOLD for the owner.

### Correction 33 (R4 Astra round 3, 2026-11-30)

Owner (Tân), verbatim: "Sửa thêm 1 vòng". Astra round 3 (thread `mcp:69f185e5`, `astra-review/astra-round3.md`, SHA-256 `f8a25e63ccd8766cbd31219b35c08d9c8c2c26171cf317d17e28b628a34cc8f5`) failed pushed head `3953943` with 0 P0, 0 P1, 1 P2, 0 P3: R2-1, F8, R2-2 and R2-3 are closed and the round 1 findings stay closed. Claude Tester at `3953943`: gates 1–7 exit 0 (3,698 unit in 176 files), `CI=1` smoke 469/469. Both AGENTS.md §4 fix rounds were used; the owner authorizes one extra fix round for R3-1 only.

1. **R3-1 (P2) — Workshop forecast failure.** `workshopForecast` (`packages/ui/src/items-view.ts`) handles a failure of its projection (payroll or allocator safe-arithmetic error) the way `forecastWorkshopOperation` and the F4 health line already do: it returns an unavailable forecast instead of throwing. The Workshop panel then renders, shows "Capacity unavailable this week." in place of the capacity count (distinct from a genuine 0-capacity week and its idle reason), and keeps the order list, queue count and controls usable. End Week keeps its atomic `EXECUTION_ERROR`; no `core` or `simulation` change.
2. RED first on `3953943` with Astra's three rows (Smithy at `spec-2`, `town(42)`, `populate(s, ['estate-2'])`, Hall servant wage 2,000 milli; imported `unpaidWeeks` 9,007,199,254,740,990 / 9,007,199,254,740,991 / 9,007,199,254,740,991 at opening Gold 1,999 / 1,999 / 2,000 milli) through the real portable codec, rendering the actual `WorkshopPanel`. Row 2 throws at RED. GREEN: rows 1 and 3 render exactly the capacity and reason they show at `3953943`; row 2 shows the unavailable text with its controls present; End Week on row 2 still returns the atomic error and keeps the imported state. A mutation probe (re-throwing in place of the unavailable result) must fail the test.
3. No End Week code changes, so no perf re-run. No existing assertion loosened, no catalog, golden or approved-expectation change; any changed existing expectation or any other change is a HOLD with the exact delta.
4. Then quiet-machine gates 1–7 and `CI=1` full smoke at the exact head, bundle JS/CSS gzip against `3c956f7`, regular push of `feat/mansion-furniture`, no PR. Then Claude Tester and Astra round 4, limited to R3-1 and the `3953943..<new head>` diff. This is the last fix round: a test-setup failure after one attempt, or an Astra round 4 FAIL, is a HOLD for the owner.

### Correction 34 (R4 fix round 3 test setup HOLD, 2026-12-01)

Owner (Tân), verbatim: "Duyệt sửa test". The Builder held the correction 33 round after the first setup attempt (`delivery/fix-r3/HOLD.md`, SHA-256 `56b25c4501587c779f6ffb3f4fa8700a64714560e952f97dcc55de650912a66c`). Row 2 reproduced the product failure at `3953943` (WorkshopPanel throws `Trial arithmetic exceeds safe nonnegative integer bounds.` from payroll). The two control rows failed only on harness errors in the new, uncommitted test: the order-list parser did not accept attributes on `<li>`, and the expected queue cap was written as 3 instead of the shipped 6. Both controls render `0 of 0 this week · 1 / 6 orders queued` with `Idle this week: no workers.`. Nothing is committed; no product file changed.

1. Apply exactly the three test-only changes in `delivery/fix-r3/R3-1-setup-proposal.json` (SHA-256 `2e6b3930ce6c333c7652e576f207d0854be093b784a254543e5ed9575f8032e3`) to `packages/ui/src/__tests__/mansion-review-r3.test.ts`: the parser accepts attributes on `<li>` and `<strong>`; the unavailable line expects `1 / 6 orders queued`; the control rows assert exactly `0 of 0 this week · 1 / 6 orders queued` and `Idle this week: no workers.`. Fixture, codec path, renderer, button, order and atomic-error assertions stay as they are.
2. Re-run RED on `3953943`: the controls pass and row 2 fails on the product throw. Then continue correction 33 items 1–4 unchanged.
3. Correction 33's "after one attempt" wording caught a harness error after the product RED was already reproduced (as correction 23 did). For the rest of this round: if the corrected test still fails for a setup reason, or any product, gate or smoke check fails, HOLD with the output; no further attempt.

### Correction 35 (R4 fix round 3 GREEN message HOLD, 2026-12-01)

Owner (Tân), verbatim: "Duyệt 1 dòng". The Builder held the correction 34 round at its first GREEN (`delivery/fix-r3/HOLD.md`, SHA-256 `1c6b188dd759e63bb0c12580ba9e10913fe62579f96dbbca907d780fe16d4107`). RED after the three approved test changes was as expected (controls pass, row 2 throws). With the uncommitted UI fix, row 2 renders `Capacity unavailable this week. · 1 / 6 orders queued` with no idle reason, but the new test expected the city executor's error message for End Week; the Character Life command returns its own shipped message `The action failed validation; the original session was preserved.` (`packages/simulation/src/character-life-command.ts:156`, checked by the orchestrator). The assertion stopped row 2 before its order, button and input-preservation checks.

1. Apply exactly the one test-only change in `delivery/fix-r3/R3-1-atomic-message-proposal.json` (SHA-256 `513a9124d6239b7570bdad207a2b43519fac5e260d6c051113926cd3bfaf7774`): the expected message becomes `The action failed validation; the original session was preserved.`. The full `toStrictEqual`, the `EXECUTION_ERROR` code and every other assertion stay as they are; no product message changes.
2. Re-run GREEN, then continue correction 33 items 1–4 unchanged.
3. Correction 34 item 3 still binds: any further setup, product, gate or smoke failure is a HOLD with the output; no further attempt.

### Correction 36 (R4 fix round 3 typecheck HOLD, 2026-12-01)

Owner (Tân), verbatim: "Duyệt guard". The Builder held the correction 35 round at gate 3 (`delivery/fix-r3/HOLD.md`, SHA-256 `d669555a3e410f34809e6e32e32405112223fca231ea3bac8e5bce9ae5d3db07`). The R3-1 fix is committed locally at `e0271d9fd63ce0b7963c3870bf2892fa8b20183b` (tree `39dc4d3311dcbcb6e267ca401408dd96446058d8`, not pushed): GREEN 3/3 including row 2's order, button and input-preservation checks, the re-throw mutation probe fails the test, 3,701 unit in 177 files, gates 1 and 2 exit 0. Gate 3 failed with two errors: `workshopForecast` may now return `undefined`, and the existing parity test `packages/ui/src/__tests__/crafting-view.test.ts:304–305` reads `forecast.capacity` without narrowing.

1. Apply exactly the one guard in `delivery/fix-r3/R3-1-typecheck-guard-proposal.json` (SHA-256 `e70b8af45798f379040fa203f804111157cac2376ad96d9829ec35ece9ca0229`), inserted after line 299 of `crafting-view.test.ts`: `if (!forecast) throw Error('Parity fixture did not produce a forecast');`. It makes the parity test fail on an unavailable forecast; every existing assertion and expected value keeps its bytes. This existing test file is approved for this one line only.
2. Commit it on top of `e0271d9` as `test(mansion): narrow the workshop parity forecast`, then re-run quiet-machine gates 1–7 from gate 1 and the full `CI=1` smoke at the new exact head, bundle against `3c956f7`, regular push (fast-forward from `3953943`), no PR. Then Claude Tester and Astra round 4 as in correction 33 item 4.
3. Correction 34 item 3 still binds: any further setup, product, gate or smoke failure is a HOLD with the output; no further attempt.

### Correction 37 (R4 PR #113 required CI smoke failure, 2026-12-01)

Owner (Tân), verbatim: "Tải artifact trước", then "Duyệt sửa 1 dòng". PR #113 at `0163ec5` (Astra round 4 PASS, Claude Tester and Builder gates 1–7 and `CI=1` smoke 469/469 on Windows) failed the required `quality-gate` (run 46563989393): smoke 467/469; `tests/e2e/mansion-furniture.spec.ts:14` failed at 1280 and 1600 because, after "Save locally", the test reloads at line 56 and "Continue" stays disabled. The CI artifact `playwright-failure` shows "No local checkpoint" after the reload, and the trace starts the reload 2.7 ms after the Save click returns. `saveLocally` (`packages/ui/src/TileManagement.svelte:229–236`) awaits the asynchronous local save before showing "Saved in this browser.", so the test raced the save; the product is unchanged and correct. Other specs wait for that status before reloading (`tests/e2e/character-life.spec.ts:281`).

1. Insert exactly one line in `tests/e2e/mansion-furniture.spec.ts`, after the "Save locally" click and before `page.reload()` (lines 55–56): `await expect(page.getByRole('region', { name: 'Planning checkpoints', exact: true }).getByRole('status')).toHaveText('Saved in this browser.');`. If that line must split the existing statement line 56 to sit between the click and the reload, keep every other token as it is. No product, timeout, retry or other test change.
2. Commit as `test(mansion): wait for the local save before reload`, then quiet-machine gates 1–7 and the full `CI=1` smoke at the new exact head, bundle unchanged, regular push (fast-forward from `0163ec5`). The PR's required CI re-runs on the push.
3. Then Claude Tester at the new head and Astra round 5 limited to this diff. Any setup, gate, smoke, CI or review failure is a HOLD for the owner; no further attempt.

### Correction 38 (R4 PR #113 required CI npm audit failure, 2026-12-01)

Owner (Tân), verbatim: "Chạy lại khi máy rảnh", then "Mở PR deps riêng". The Builder re-ran correction 37 at the same head `4f0c393` on a quiet machine (gates 1–7 exit 0, `CI=1` smoke 469/469) and pushed. Required `quality-gate` run 46601272396 then failed only at "Verify dependencies (npm audit)", before any test: GHSA-ghv9-86vm-4v8m (cross-spawn, critical, `>=7.0.0 <7.1.0`, published 2026-12-01T02:58Z) matches `cross-spawn` 7.0.6, a dev-only dependency of `eslint`. `main` has the same lockfile, so every PR is blocked.

1. A separate work package, DEPS-01 (`docs/superpowers/plans/2026-12-01-deps-01-cross-spawn.md` on `docs/deps-01`), lands the lockfile-only fix on `main` first. PR #113 carries no dependency change of its own.
2. After DEPS-01 is merged, the Builder merges `origin/main` into `feat/mansion-furniture` (merge commit, regular push, no force; `main` protection requires an up-to-date branch and does not require linear history). Any merge conflict, or any change from `main` other than the DEPS-01 lockfile delta, is a HOLD.
3. Then Claude Tester gates 1–7 and the full `CI=1` smoke at the new head, Astra round 5 limited to the correction 37 line and the merge of `main`, the evidence refresh, and G5 once required CI is green. Any setup, gate, smoke, CI or review failure is a HOLD for the owner; no further attempt.

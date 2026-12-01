# R4 Step 0 research — commands, slots, import boundaries, RED plan

Research only at HEAD `3c956f790bfd2e16ddfb5e8cf8cfba616b5cdaa9`, tree `2809ad0ecab5d01de194ce1ee618cc97c5558f07`, 2026-11-29. No product/test edits or test/build/perf/smoke execution. Findings are static source observations; expected failures below were not run. Parent checked graph coverage: this worktree is not indexed by codebase-memory; `.codegraph/` absent; source fallback used. Read binding plan/spec including correction 19. No external mechanism/library is proposed.

## 1. Money: existing helper, future R4 call

`packages/core/src/character/purse.ts:45–46` currently reads:

```ts
export function canSpendMoney(purse: PlayerCharacter['purse'], amountMilli: number): boolean {
  return purse.moneyMilli - amountMilli >= (purse.robbery?.excessMilli ?? 0);
}
```

It is a guard, not a debit function. M2/M3 usage is `packages/simulation/src/item-command.ts:38–41`: `purchase` calls `canSpendMoney`, refuses `NOT_ENOUGH_MONEY`, checks receive capacity, then subtracts price on a cloned session. `purse-command.ts:26` clones; `:60` uses `if (!canSpendMoney(purse, amount)) return fail('NOT_ENOUGH_MONEY', 'Not enough Money.');`; `:66` subtracts Money. These are the existing patterns R4 should reuse.

`BUY_FURNITURE` does not exist today: `mansion-command.ts:9` is exactly `export const MANSION_COMMAND_TYPES = ['BUILD_ROOM', 'UPGRADE_ROOM', 'MOVE_TO_ROOM', 'SET_ROLE'] as const;`. Consequently no current buy or resale call site can be truthfully cited. Proposed buy in that file: validate payload/room/piece/limit/slot and `canSpendMoney(next.player.purse, priceMoneyMilli)` before committing the cloned result; subtract exact integer price and push one catalog id. No item inventory admission/50-slot cost. Equality without a card leaves zero; one milli short refuses `NOT_ENOUGH_MONEY`; with a card, a purchase that leaves less than `robbery.excessMilli` returns the same code unchanged. Equality with the held excess succeeds. UI must use the same helper.

Proposed sell in `mansion-command.ts` only: validate present piece and post-removal capacity, compute `Number(BigInt(priceMoneyMilli) * BigInt(furnitureResaleBps) / 10000n)`, ensure safe Money sum, remove exactly one occurrence and credit Player Money. `mansion.json:1012` currently has `"furnitureResaleBps": 5000,`. Correction 19 prices give resale milli 1000/2000/3000/4000/5000 for 2/4/6/8/10-Money pieces. A credit while robbery is pending must retain the card and threatened excess unchanged. Gold, inventory, source state, and revision on refusal stay byte-identical. Do not represent this proposal as existing behavior.

## 5. Slots and beds

All eight shipped room definitions currently use furnitureSlots `[2,3,4]`: catalog lines `57`, `126`, `190`, `254`, `315`, `378`, `434`, `520`. Bedroom `:376–381` has beds 1, maxSingleBeds 3, slots 2/3/4. Every other type maxSingleBeds is 0. `single-bed` at `:713–721` has fitRooms bedroom, effects [], addsBed true. Its R4 price becomes 10000 milli; structural beds are not buffed by fit or the ±5 stat cap.

`packages/core/src/mansion/invariants.ts:22–26` currently:

```ts
const furnishings = furniture.filter(id => !MANSION_CATALOG.furniture[id].addsBed);
if (furniture.some(id => MANSION_CATALOG.furniture[id].addsBed && !isMansionBedForRoom(id, typeId))) return false;
const type = MANSION_CATALOG.roomTypes[typeId];
return furniture.length - furnishings.length <= type.maxSingleBeds &&
  furnishings.length <= type.furnitureSlots[raw.level - 1] && furnishings.length === new Set(furnishings).size;
```

Thus bed exemption and malformed-save rejection already exist. `rules.ts:81–88` currently counts a bed only when `piece?.addsBed === true && piece.fitRooms.includes(roomTypeId)`; `roomBeds` is `beds + room.furniture.filter(id => isMansionBedForRoom(id, room.typeId)).length`. `invariants.ts:64–65` rejects room occupancy over roomBeds. New R4 commands should use the same data rule; no hardcoded furniture-id implementation branch.

Proposed deterministic checks: duplicate nonbed or fourth bed → `FURNITURE_LIMIT`; a nonbed beyond catalog slots → `SLOT_FULL`; removing/moving a bed when occupancy exceeds capacity after removal → `BED_IN_USE`. Move validates destination duplicate/slots/bed compatibility and source capacity before mutating either room. Single Bed in a noncompatible room is invalid, not an ordinary off-fit piece. Move same-room should be an explicit harmless no-op or refusal (choose and test full result; do not delete then re-add by accident). Upgrading currently changes only `room.level = nextLevel` (`mansion-command.ts:81`); it does not replace furniture. Slots only grow with shipped data; exact placed array must remain equal across upgrades.

The full portable codec must be used to exercise imported states: `packages/persistence/src/character-life-save.ts:19` rejects invalid export state; `:20` constructs the actual envelope; `:48` validates imported full state; damaged v15 returns exactly `{ success: false, error: { code: 'INVALID_SAVE_STATE', message: 'Checkpoint must contain a valid complete Character Life session in Planning.' } }`. For malformed cases, create a valid export and edit the JSON envelope (invalid objects cannot be exported by the real writer). Verify import refusal leaves current/store bytes unchanged. A low-level validator-only assertion is insufficient.

Existing `core/src/mansion/__tests__/shape.test.ts:28` fills a level1 Bedroom with three beds + Bookshelf + Armchair. `:39–46` asserts 4 beds and real codec roundtrip. `:49–60` already rejects too many beds/furnishings through the core validator, not portable import. New portable versions of these checks are controls expected to pass at base; prove them with mutation probes of the guard. No false baseline RED claim.

## 13. Files beyond the literal PR R4 allowlist

The literal allowlist is binding plan lines217–220. These are concrete additions to disclose for Step0 approval; implementation choices marked conditional must be decided before coding, not treated as preapproved scope.

| File | Current anchor/text or role | Narrow reason |
|---|---|---|
| `packages/core/src/index.ts:48–53` | Mansion exports end at invariants/needs; furniture absent | Export shared furniture/training helpers to simulation/UI using package boundary. |
| `packages/core/src/mansion/effects.ts:24–30` | MansionWeekReport has no training | Add Decision7 training array; sum furniture once per room; fold Comfort and function-room role bonus into shared funded quote so UI, B1, robbery, needs agree. |
| `packages/core/src/mansion/rules.ts:15–20` | private `roleContractEnded`, shared role reader | Reuse/export one pending-renewal predicate for training eligibility/count/effects/renewal; no duplicate predicate. |
| `packages/core/src/mansion/invariants.ts:43–79` | sees city + NPCs only, validates no training cap | Validate NPC training room availability/cap/eligibility using a shared rule; retain existing bed/slot rejection bytes unless directly necessary. |
| `packages/core/src/character/validate.ts:106–136` | full session sees Player and NPCs but checks no shared trainee capacity | Cross-check total trainees including Player, in both live and persistence validation. Missing this lets impossible imported over-cap saves train. Existing state fields suffice; no new saved field. |
| `packages/simulation/src/character-life-command.ts:41–49,64–75,108–140` | routing, item context, regen before runMansionWeek | Disambiguate Academy SET_TRAINING; transient Hall-post suppression; paid furniture regen hook and training clear/report integration. |
| `packages/simulation/src/household-week.ts:69–76,114–120` | only role is cleared on contract expiry/renewal | Clear training atomically under shared pending-renewal rule, including notice + positive weeksLeft imported save. Actual departure removes NPC entirely. |
| `packages/ui/src/CharacterLifeCity.svelte:160` | `<MansionPanel city={state} {npcs} ... />` | Pass Player/purse/training to FurnishPanel through MansionPanel; city+npcs alone cannot quote Money or include Player trainee. |
| `packages/ui/src/TileManagement.svelte:85,94` | known error codes omit R4 refusal codes; furniture actions absent from managementError routing | Add FURNITURE_LIMIT/SLOT_FULL/BED_IN_USE/TRAINEE_LIMIT to known list and new actions to inline panel error routing. SET_TRAINING is already routed. |
| `scripts/mansion-calibration.ts` | R2/R3 script | Correction19 explicitly requires R4 columns/scripts; literal R4 allowlist omitted it. |
| `scripts/money-calibration.ts` (only if necessary) | opt-in hooks | Add only opt-in hooks needed for purchase/affordability reporting; default Money output unchanged. |
| paired perf script retained in evidence | correction8/preexisting runner | Adapt base to merged R3 and full furniture fixture; predeclare rule and keep raw samples, no Step0 run. |
| existing test files inventoried by pins researcher | full expectations/report shape | Add R4 regressions and exact approved substitutions; retain whole comparisons. |

Conditional potential additions: `packages/core/src/trial/items.ts:191` builds posted NPC effective skills, `packages/simulation/src/workshop-operation.ts:15` independently derives posted context for UI. If Hall training is implemented by context filtering rather than an atomic transient roster projection at the CharacterLife boundary, both need the same training suppression predicate; changing only EndWeek creates forbidden forecast disagreement. `packages/simulation/src/npc-life-week.ts:24` also interprets post presence as work stress. Prefer a single transient projection with retained saved `postTileId` to avoid a new previousPost save field, but verify all callers (a training Hall manager must not earn city output or work stress). UI forecasts using raw posted rosters may still require the shared suppression path. `world-npc.ts:45–53` may need a training-aware assignment refusal/UI reason if posts cannot be reassigned while a training reservation is pending; decide policy explicitly.

`packages/simulation/src/character-life-observation.ts:113–124` currently omits all old Mansion commands from its actionTypes; SET_TRAINING already appears for Academy. R4 furniture command exposure would be an explicit additional product/API choice, not silently necessary to render FurnishPanel. Do not widen unrelated observation behavior without scope approval.

No persistence serializer/schema/upgrade edits required. Bed malformed-save controls can be new tests without changing writer/reader implementation. Current `isMansionState` cannot count Player training; add cross-state validation at the existing core full-session boundary rather than modifying save envelope.

## SET_TRAINING collision

Existing city command contract is `tile-trial.ts:22` `SET_TRAINING: ["target"]`; `:84–86` accepts makers/luminaries/merchants/null and updates `society.training.target`. Existing CharacterLife routing `character-life-command.ts:49` forwards it as a societyAction. `simulation/src/__tests__/society-life.test.ts:13–19` already protects target makers; `:31–35` protects invalid free; `:40–48` protects NPC-world forwarding. InsideCity control uses that legacy payload. Do not add SET_TRAINING unconditionally to MANSION_COMMAND_TYPES and intercept legacy messages.

Recommend exact payload overload: CharacterLife `{type,expectedRevision,npcId,skill}` routes Mansion; exact `{type,expectedRevision,target}` retains city path; mixed/missing/extra keys fail INVALID_COMMAND unchanged. Preserve city-only dispatcher and old tests. Renaming the R4 command instead is a plan-level decision. No saved-state collision exists (`society.training` versus `household.training`/`player.needs.trainingSkill`).

## 14. Proposed RED-first matrix (expected on base, not executed)

All refusals assert full `{success:false,error:{code,message}}`, and serialized before/after equality. Exact diagnostics use caught Error `.message` full equality (no string toThrow/substring matchers). Ship catalog values in arithmetic tests. Mutation probes must be recorded for already-passing controls and diagnostic precision.

| Group / future file | Exact behavior tested | Expected failure at 3c956f7 |
|---|---|---|
| R4.1 `simulation/__tests__/mansion-furniture.test.ts` | Buy each shipped piece; Money price→0, price−1→NOT_ENOUGH_MONEY, no Gold/inventory debit | BUY_FURNITURE returns unsupported action. |
| R4.1 same | pending robbery Money=price+held succeeds, one milli below refuses; sale credits and leaves card/loss unchanged | New furniture commands unsupported. |
| R4.1 same | second Bookshelf FURNITURE_LIMIT; third nonbed L1 Bedroom SLOT_FULL; beds3 + normal slots allowed, fourth bed FURNITURE_LIMIT | New furniture commands unsupported. |
| R4.1 same | move free and atomic; destination full/duplicate, incompatible bed, missing piece/id; sale integer floor, overflow preserves source | Move/Sell unsupported. |
| R4.1 same | bed removal occupancy threshold, both move and sell BED_IN_USE; empty bed removable | Move/Sell unsupported; existing roomBeds control already passes. |
| R4.1 same | Upgrade L1→2→3 retains exact furniture array and capacities grow2→3→4 | Existing upgrade behavior likely passes; mutation required rather than false RED claim. |
| R4.1 core new furniture/catalog tests | all16 correction19 prices/effect full arrays, all8 upkeep `[0,200,400]`, unchanged fit/hobby | Old prices1000, old amounts, upkeep `[0,100,200]`. |
| R4.1 weekly | every effect writes correct field, Light sign−, every stat clamp0/100, fit + hobby integer accumulation one final floor | Furniture ignored by mansionTerms/runMansionWeek today. |
| R4.1 weekly | cap ±5 per resident/stat, Player per-room totals, cancellation/negative floor, room+role remain outside; paid/unpaid branches and boundary funding | Furniture ignored; cap absent. Unpaid no-furniture effect control itself passes; paired paid case fails. |
| R4.1 codec new tests | malformed exported JSON >3 beds, duplicate piece, slot beyond room level, incompatible bed → exact damaged error without state/storage writes | Already rejected by reader; mutation probe of each existing guard. |
| R4.2 new training tests / extend mansion-week | limits2/4/6 including Player, reselect same trainee at cap, clearing releases seat, five skills, gain1/1/2 capped100, actual gain report | R4 payload is forwarded to city dispatcher and fails INVALID_COMMAND Unknown command or fields; imported training fields get no gain/report/clear. |
| R4.2 same | Hall post inactive this week and restored next with training null; Player no action; persisted reserved post survives real codec | No training suppression/growth/clear exists. |
| R4.2 same | valid imported notice renewal + weeksLeft>0: no eligibility, no gain/cap seat, Renew clears training and fresh SET required; actual contract0 likewise | Existing role predicate excludes role but training is ignored and not cleared. |
| R4.2 same | leave matrix move Hall, sell, release, notice release, contract departure, Wife death; survivor training/body no stale count; byte-identical refused release | Move-to-Hall already clears; removals already remove NPC, so base controls may pass. Prove with mutation probes; new training gain/count exclusion fails. |
| R4.2 codec | export valid save then edit to >limit trainees (NPC-only and Player boundary), absent/locked Yard, invalid skill → exact refusal and untouched stored state | skill shape already checked; capacity/availability not checked today, so over-cap import currently accepted. |
| R4.2 routing | both SET_TRAINING payloads, reject mixed/extra/hostile keys, city-only reports/Academy remain equal | New payload fails while old payload works; add existing-path mutation probe. |
| R4.3 UI unit/e2e | Furnish open per room; all16 rows exact English prices/fit/effects; slots; Buy/Move/Sell reason codes map exact text; pending robbery held Money | FurnishPanel absent; existing panel has no controls. |
| R4.3 UI e2e | Yard trainee list includes Player and skill picker, keyboard selection and clear; no action charge; disabled capacity/renewal reasons | Yard controls absent. |
| R4.3 browser | 1280/1600 real Tab from preceding control, Arrow/Home/End/Enter/Space, buy/move/sell/train with reload codec; overflow/focus checks; existing320/375 preserved | New controls absent; no browser execution allowed in Step0. |
| R4.4 later | calibration full rows/paired perf/bundle/gates exact head | Not run in Step0; no PASS claim. |

Shared pending-renewal implementation is the important imported-state gap: `mansion/rules.ts:15–16` uses `notice === 'renewal' || contract?.weeksLeft === 0`; household expiry/renewal currently calls only `mansionResidentRole` (`household-week.ts:70,115`). Do not weaken import schema to evade it. ReviewFocus2 departure removal itself does not require a phantom NPC record with null fields: `npc-acquisition.ts:134–135` removes both NPC and profile; household departure filters at `household-week.ts:84`; Wife removal at `character-life-command.ts:100–101`. Check no stale references/trainee report/count remain.

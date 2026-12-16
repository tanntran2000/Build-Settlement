# A1 Step 0 command inventory

Source: origin/main 2878e4d486afef1f4e3367dc7b40839ae58ce6e6, tree bf8c0b47798228eb9ed49ed9ca0f6a7acf77ac8b. Static inspection only. Current verbatim source and line numbers are in STEP0-SOURCE-PINS.txt. No command was executed against the game.

## Reading this table

All rows require exactly the own enumerable data keys shown, with a plain Object/null prototype and no accessors, symbols or extra keys. `type` is the row's literal string. Every row includes `expectedRevision` equal to `session.city.revision` (a nonnegative safe integer in valid state). These two keys are written as `BASE`. `hasWeeklyKeys` checks keys/descriptors, not the value types; the value column below describes the later checks and what succeeds. Item ids are **numbers**, not definition-id strings.

Source aliases: CC = packages/simulation/src/character-life-command.ts; TA = tile-trial-apply.ts; WN = world-npc.ts; WA = world-npc-apply.ts; IC = item-command.ts; AC = npc-acquisition.ts; PC = purse-command.ts; MC = mansion-command.ts; NI = npc-interaction-command.ts; NS = npc-secret-command.ts; HW = household-week.ts. All these aliases are in packages/simulation/src/. Core aliases: LV = packages/core/src/trial/law.ts; MR = packages/core/src/mansion/rules.ts; MF = packages/core/src/mansion/furniture.ts.

Inherited error sets are part of **every** applicable row, in addition to that row's codes:

- G (all 48): CC:27-70 gives CITY_FALLEN before raw validation for live fallen state; INVALID_COMMAND for malformed raw/type; INVALID_STATE for supported routes with an invalid session. Society-only routes without live society can instead give UNSUPPORTED_ACTION. Invalid unknown types are not another supported command. CC:38 rejects LOAD_TRIAL, which is excluded from the 48.
- T (TA city rows): INVALID_STATE, CITY_FALLEN, INVALID_COMMAND, STALE_COMMAND, FORBIDDEN, INVALID_PLAN, EXECUTION_ERROR (TA:9-27,191-194; WA:10-22; CC final catch). UNSUPPORTED_RULESET exists at TA:27 for EXTEND_WALL/SET_TRAINING but is unreachable through a valid live Character Life session, which requires society. Phase/revision checks precede per-type keys.
- I (11 items): FORBIDDEN, STALE_COMMAND (IC:15-28,135-137); IC catches exceptions as FORBIDDEN. G still applies first.
- A (5 acquisition): INVALID_COMMAND, STALE_COMMAND, FORBIDDEN, EXECUTION_ERROR (AC:117-123,187-189).
- M (8 mansion payloads, 7 additional unique types): INVALID_COMMAND, STALE_COMMAND, FORBIDDEN, EXECUTION_ERROR (MC:35-40,132).
- N (3 roster/home commands): INVALID_STATE, INVALID_COMMAND, STALE_COMMAND, FORBIDDEN, UNKNOWN_NPC, REFUSAL_OPEN (WN:12-34,58), plus CC EXECUTION_ERROR if outer validation/history fails.
- P (3 purse commands): FORBIDDEN, INVALID_COMMAND, STALE_COMMAND, EXECUTION_ERROR (PC:14-25,70-73). Unlike most handlers PC has no enclosing catch; clone/arithmetic helper exceptions may escape.

`Planning` means it can succeed only there. `Both` means Planning and Report. `Report` means only Report. Cards, robberies and refusals do not globally block every command: only the explicit checks below apply. All successes increment city revision.

## 22 directly named types

| # | Type / handler and checks | Exact keys beyond BASE / successful values | Phase | Additional error codes / state needed |
|---|---|---|---|---|
| 1 | BUILD / TA:111-178, CC market redraw | tileId: string; typeId: known trial building string | Planning | T + INVALID_TILE, FIXED_BUILDING, LOCKED_PLOT, WILD_PLOT, NOT_AVAILABLE, WRONG_TIER, INVALID_PLACEMENT, INVALID_BUILDING, OCCUPIED, ONE_PER_CITY, HALL_LIMIT, INSUFFICIENT_RESOURCES. Empty accessible cleared tile; matching tier/terrain; available Gold/Wood/Iron/Stone; workforce validator. |
| 2 | REPLACE / TA:111-178; CC:73-76 | tileId: string; typeId: known trial building string | Planning | T + BUILD row placement/resource codes except OCCUPIED; EMPTY_TILE, HOME_OCCUPIED, WORKSHOP_BUSY, REFUSAL_OPEN. Existing building; no home residents or workshop data; not pending refusal target's posted tile. Replacements reset level/workers. |
| 3 | UPGRADE / TA:111-178 | tileId: string | Planning | T + INVALID_TILE, LOCKED_PLOT, WILD_PLOT, NOT_AVAILABLE, WRONG_TIER, INVALID_PLACEMENT, INVALID_BUILDING, EMPTY_TILE, MAX_LEVEL, INSUFFICIENT_RESOURCES. Existing building below its cap; estate upgrade is permitted. |
| 4 | NPC_ACTION / NI:164-224 | npcId: string matching owned NPC; action: talk/gift/date/intimacy/praise/discipline/orderRest; gift adds required itemId: numeric stored instance id; intimacy adds required part: hand/mouth/breast/vagina/ass. `part` is accepted in the key-list only when present, then forbidden for all non-intimacy actions. | Planning | INVALID_COMMAND, BAD_PART, STALE_COMMAND, FORBIDDEN, REFUSAL_OPEN, UNKNOWN_NPC, NPC_LOCKED, NO_ACTION_POINTS, NO_TAVERN, REST_USED, NO_CITY_POST, NO_ITEM, EXECUTION_ERROR. No open refusal; available AP; date needs enabled fully staffed Tavern; gift needs storage item; orderRest needs post and no prior rest. NI:102-120. |
| 5 | ANSWER_REFUSAL / NI:123-161 | choice: accept/force | Planning | INVALID_COMMAND, STALE_COMMAND, FORBIDDEN, NO_REFUSAL, UNKNOWN_NPC, NPC_LOCKED, BAD_PART, CANNOT_FORCE, EXECUTION_ERROR. Pending refusal; force needs present unlocked slave/servant, and valid intimacy part if relevant. Accept can settle an absent/locked target. NI:88-100. |
| 6 | ANSWER_SECRET / NS:11-49 | npcId: string; answer: accept/punish/use | Planning | INVALID_COMMAND, STALE_COMMAND, FORBIDDEN, UNKNOWN_NPC, REFUSAL_OPEN, NO_SECRET, ALREADY_ANSWERED, NO_MONEY, EXECUTION_ERROR. Owned NPC, revealed unanswered secret; not pending refusal target; sufficient personal Money if effect charges it. |
| 7 | SET_WORKERS / TA:111-121,179-192 | tileId: string; workers: nonnegative safe integer within active building cap and shared class workforce | Planning | T + INVALID_TILE, FIXED_BUILDING, EMPTY_TILE, INVALID_WORKFORCE. Enabled non-estate building. |
| 8 | SET_ENABLED / TA:111-121,179-192; CC redraw | tileId: string; enabled: boolean | Planning | T + INVALID_TILE, FIXED_BUILDING, EMPTY_TILE. Existing non-estate building. Disabling releases its workers. |
| 9 | END_WEEK / TA:16-19,106-108; CC:77 onward | expectedWeek: number exactly current world.week | Planning | T + CARD_PENDING, WEEK_MISMATCH. No crisis card or robbery. CC may pay wages on a detached opening before downstream rejection; it does not publish the opening on failure. Success advances world.week and enters Report. A refusal alone does not globally prohibit ending the week. |
| 10 | NEXT_WEEK / TA:18-19,109 | none | Report | T. Returns to Planning without incrementing world.week. Can leave a report card pending. |
| 11 | ENACT_LAW / TA:30-43; LV:70-115 | lawId: curfew/watch-levy/guild-charters/war-tithe/poor-relief/free-assembly/public-punishments/licensed-vice; lobby: plain record, optional keys free/makers/luminaries/merchants, each pay/promise/force | Planning | T + CARD_PENDING, UNKNOWN_LAW, TOWN_HALL_CLOSED, VOTE_USED, LAW_ACTIVE, LAW_SLOTS_FULL, LAW_COOLDOWN, LOBBY_INVALID, OPTION_UNAVAILABLE, VOTE_SHORT. Operating town hall; unused weekly vote, spare law slot, no cooldown; valid nonzero opposition lobbying; majority; funded/eligible pay/promise/force. Empty lobby is legal when natural vote passes. |
| 12 | REPEAL_LAW / TA:44-50 | lawId: LawId as above | Planning | T + UNKNOWN_LAW, LAW_INACTIVE. Law currently active. |
| 13 | CHOOSE_CARD_OPTION / TA:51-71 | cardId: string exactly pending card id; option: pay/promise/force/refuse | Both | T + UNKNOWN_CARD, UNKNOWN_OPTION, OPTION_UNAVAILABLE. Pending crisis card. Pay needs city Gold, promise needs no existing crisis promise, force needs Security threshold. Refuse available without those payments. |
| 14 | ASSIGN_NPC / WN:16-55; CC history loop | npcId: string; tileId: string | Planning | N + NOT_IN_HALL, LOCKED_POST, ALREADY_ASSIGNED, POST_OCCUPIED. Owned NPC in a Retainers' Hall, unlocked manager post, unoccupied unless already same post; no different current post. |
| 15 | UNASSIGN_NPC / WN:16-58; CC history loop | npcId: string | Planning | N. Owned NPC; not pending refusal target. Already-unassigned also succeeds. |
| 16 | MOVE_NPC_HOME / WN:20-46; MC:20-29 | npcId: string; homeTileId: string; add required roomId: string **only if homeTileId === 'estate-1'** | Planning | N + NOT_A_HOME, NO_BED, SUITE_ROLE_ONLY, MANSION_FULL, ROOM_FULL. Known home with capacity; Mansion needs real room and suite role if applicable. Room lookup can give INVALID_COMMAND. Moving out clears room/role/training. |
| 17 | ANSWER_NOTICE / HW:106-181 | npcId: string; choice: renewal=>renew/release; lifelong=>accept/decline; request=>accept/decline. Optional part key only for accepted request, value hand/mouth/breast/vagina/ass | Planning | INVALID_COMMAND, STALE_COMMAND, FORBIDDEN, NOTICE_MISSING, REFUSAL_OPEN, WRONG_NOTICE, NPC_LOCKED, NO_ACTION_POINTS, BAD_PART, NOTICE_CHOICE, EXECUTION_ERROR; release inherits AC's UNKNOWN_NPC/STORAGE_FULL and common A errors. Notice must exist; accepted request costs AP; decline forbids part; nonrequest forbids part. |
| 18 | EXTEND_WALL / TA:88-100 | none | Planning | T + WALL_COMPLETE, PREREQUISITE_MISSING, INSUFFICIENT_RESOURCES. Ring <4; enabled fully staffed builders-yard/town-hall/counting-house for ring 1/2/3; required Gold/Wood/Iron/Stone. |
| 19 | SET_TRAINING / TA:85-87 **or** MC:42-58 | Society route: target: makers/luminaries/merchants/null. Mansion route: npcId: string (`player` or owned NPC); skill: management/technical/medical/combat/negotiation/null | Planning | Society: T. Mansion: M + UNKNOWN_NPC, REFUSAL_OPEN, NO_ACTION_POINTS, TRAINEE_LIMIT. Valid training slot/contract; player joining costs AP and forbids any pending refusal. Null skill can cancel with no yard. CC:56-57 chooses society only for the **exact** BASE+target key set; every other SET_TRAINING payload is sent to mansion validation. One unique type, two schemas; test both. |
| 20 | CLEAR / TA:111-131 | tileId: string; workers: nonnegative safe integer within shared workforce | Planning | T + INVALID_TILE, FIXED_BUILDING, LOCKED_PLOT, NOT_OUTSIDE, NOT_WILD, INVALID_WORKFORCE, INSUFFICIENT_RESOURCES. Accessible wild outside plot; positive first assignment charges clearing fee; zero pauses clearing. |
| 21 | SET_RESEARCH / TA:72-84 | topic: known RESEARCH_TOPICS string or null | Planning | T + UNKNOWN_TOPIC, ALREADY_RESEARCHED, INSUFFICIENT_RESOURCES. Incomplete topic; Gold for first payment; null stops research. Exact catalog in source pins packages/core/src/data/research.json. |
| 22 | BUILD_DEEP_SHAFT / TA:111-121,132-144 | tileId: string | Planning | T + INVALID_TILE, FIXED_BUILDING, LOCKED_PLOT, WILD_PLOT, RESEARCH_REQUIRED, NOT_A_MINE, DEPOSIT_EXHAUSTED, ALREADY_DEEP, INSUFFICIENT_RESOURCES. Deep Mining completed; ore/rock plot holding mine/quarry, nonzero deposit, no shaft, resources. |

## 11 item types

IC:10 is the exact field map. Each row inherits G+I. Planning only. No crisis-card or robbery exclusion is applied here. Slot names accepted by isOpenItemSlot are weapon/earrings/necklace/ring/hand/top/bottom/shoes/set (core/trial/items.ts:95).

| # | Type / IC lines | Exact keys beyond BASE / successful values | Additional errors / state needed |
|---|---|---|---|
| 23 | BUY_ITEM / 40-46,85-87 | offerIndex: nonnegative safe integer indexing current items.market | NO_SHOP, ITEM_UNKNOWN, NOT_ENOUGH_MONEY, INVENTORY_FULL. Enabled town-market, personal Money, inventory capacity. |
| 24 | SELL_ITEM / 45-46,109-115 | itemId: numeric owned inventory/consumable instance id | NO_SHOP, ITEM_UNKNOWN, NOT_SELLABLE. Enabled town-market; nonlegendary owned item. |
| 25 | SELL_MATERIAL / 45-46,94-99 | materialId: material catalog string; count: positive safe integer <= owned stack | NO_SHOP, ITEM_UNKNOWN, NOT_SELLABLE. Enabled town-market; nonlegendary material. |
| 26 | DESTROY_ITEM / 109-116 | itemId: numeric owned inventory/consumable instance id | ITEM_UNKNOWN. Owned unequipped item. |
| 27 | EQUIP_ITEM / 25,29-30,109-129 | itemId: numeric inventory instance id; characterId: string (`player` or owned NPC) | SLOT_MISMATCH, REFUSAL_OPEN, ITEM_UNKNOWN, KIND_MISMATCH, INVENTORY_FULL. Wearable matches target kind and open catalog slot; capacity for displaced items; NPC not pending refusal target. Explicit extra `slot` gets SLOT_MISMATCH before exact-key refusal. |
| 28 | UNEQUIP_ITEM / 29-30,103-107 | characterId: valid owner string; slot: open slot string | REFUSAL_OPEN, ITEM_UNKNOWN, SLOT_MISMATCH, INVENTORY_FULL. Occupied equipment slot, inventory capacity, target not pending refusal. |
| 29 | USE_CONSUMABLE / 26,109-119 | itemId: numeric consumable instance id | ITEM_UNKNOWN, SLOT_MISMATCH. Owned heal-potion-1/2/3 in consumables. Heals player even at health cap; explicit characterId key is FORBIDDEN. |
| 30 | BUY_POTION / 88-93 | tileId: string; potion: number 1/2/3 | ITEM_UNKNOWN, NO_SHOP, NOT_ENOUGH_MONEY, INVENTORY_FULL. Enabled hospital or drug-store. Hospital also needs full staffing, city Gold upkeep and Herbs; personal Money and consumable capacity. |
| 31 | CLAIM_STORED_ITEM / 100-102 | itemId: numeric stored instance id | ITEM_UNKNOWN, INVENTORY_FULL. Storage contains item; destination inventory/consumables has space. |
| 32 | PLACE_CRAFT_ORDER / 27-28,48-71 | tileId: string; recipeId: known RECIPES string; optional itemId: numeric owned input instance id when recipe consumes an item | RECIPE_UNKNOWN, NO_WORKSHOP, MISSING_INPUT, QUEUE_FULL, NOT_ENOUGH_MONEY. Enabled compatible smithy/hospital/drug-store, inputs, queue space, personal fee. Merely well-formed optional itemId can be ignored for material-only recipes. |
| 33 | CANCEL_CRAFT_ORDER / 72-84 | tileId: string; index: nonnegative safe integer indexing workshop.orders | ORDER_UNKNOWN, INVENTORY_FULL. Existing order, space/stack capacity to return inputs; safe fee refund arithmetic. |

## 5 acquisition types

AC:13-19 exact field map. All inherit G+A. Planning only. Sources: guild/auction-house/slave-market; BID_NPC/WITHDRAW_BID require an auction source (not guild). Market state must match current world week.

| # | Type / AC lines | Exact keys beyond BASE / successful values | Additional errors / state needed |
|---|---|---|---|
| 34 | BUY_NPC / 145-160 | source: AcquisitionSource; slot: safe integer matching an open stock offer; homeTileId: string | NO_BUILDING, OFFER_GONE, REFUSAL_OPEN, NOT_ENOUGH_GOLD, NO_BED, NPC_CAP. Enabled source; actual current open stock; valid home with free bed; city Gold. NOT_A_HOME is not emitted here: unknown/invalid home becomes NO_BED. |
| 35 | BID_NPC / 145-182 | source: auction-house/slave-market; raise: numeric 5000/25000; homeTileId: string | NO_BUILDING, OFFER_GONE, NOT_ENOUGH_GOLD, NO_BED, NPC_CAP, REFUSAL_OPEN. Open lot not already player-led; fund candidate bid and admission even if rivals win round. No bot call to auctionRivals or acquisitionNpc. |
| 36 | WITHDRAW_BID / 145-166 | source: auction-house/slave-market | NO_BUILDING, OFFER_GONE. Enabled source and open lot not already player-led; closes to rivals. |
| 37 | SELL_NPC / 125-143 | npcId: owned string id | UNKNOWN_NPC, REFUSAL_OPEN, NO_BUILDING, NOT_A_SLAVE, STORAGE_FULL. Enabled slave-market; slave, not refusal target; enough storage for gear. Credits city Gold. |
| 38 | RELEASE_NPC / 125-143 | npcId: owned string id | UNKNOWN_NPC, REFUSAL_OPEN, STORAGE_FULL. Owned NPC not refusal target, enough equipment storage; no acquisition building needed. |

## 3 purse types

PC:10 exact field map. All inherit G+P. Planning only. Personal Money and city Gold are different fields and currencies.

| # | Type / PC lines | Exact keys beyond BASE / successful values | Additional errors / state needed |
|---|---|---|---|
| 39 | SET_LEVY / 54-59 | percent: safe integer 0..20 | INVALID_AMOUNT. No Money required; setting existing percent succeeds. |
| 40 | DONATE_MONEY / 60-72 | amountMilli: positive safe integer divisible by 1000 | INVALID_AMOUNT, NOT_ENOUGH_MONEY. Personal funds; safe resulting Gold and weekly donation total. |
| 41 | ANSWER_ROBBERY / 29-53 | option: pay/chase/let-go | UNKNOWN_OPTION, UNKNOWN_CARD, CARD_PENDING, CHASE_UNAVAILABLE. Pending robbery, no crisis card; chase needs Security >=15. Game roll only inside executor. |

## 7 additional mansion types

MC:32-33 exact field map. Each inherits G+M. Planning only. MC's eighth field map member SET_TRAINING is already row 19.

| # | Type / MC lines | Exact keys beyond BASE / successful values | Additional errors / state needed |
|---|---|---|---|
| 42 | BUILD_ROOM / 105-127 | typeId: known mansion room-type string | ROOM_LOCKED, ROOM_LIMIT, NOT_ENOUGH_GOLD, INSUFFICIENT_RESOURCES. Mansion level unlock, room-count space, city Gold/Wood/Iron. |
| 43 | UPGRADE_ROOM / 105-127 | roomId: existing string id | ROOM_MAX_LEVEL, NOT_ENOUGH_GOLD, INSUFFICIENT_RESOURCES. Room below level3; required city stocks. |
| 44 | MOVE_TO_ROOM / 97-104,20-29 | npcId: owned string id; roomId: string | UNKNOWN_NPC, REFUSAL_OPEN, NOT_A_HOME, SUITE_ROLE_ONLY, MANSION_FULL, ROOM_FULL. Existing Mansion resident; room bed/correct suite role. MANSION_FULL exists in shared helper but is unreachable here for a current Mansion resident; moving in from hall uses MOVE_NPC_HOME. |
| 45 | SET_ROLE / 77-96; MR:74-104 | npcId: owned string id; role: maid/head-maid/guard/captain/accountant/fucktoy/concubine/wife/null | UNKNOWN_NPC, REFUSAL_OPEN, ROLE_NOT_RESIDENT, ROLE_CAP, SUITE_ROLE_ONLY, WIFE_GATE. Valid contract, Mansion resident, role cap, suite compatibility; concubine requires current fucktoy (CONCUBINE_SOURCE is mapped to INVALID_COMMAND); wife requires current concubine, Affection>=80 and >=2 expert parts. |
| 46 | BUY_FURNITURE / 59-76; MF:22-38 | roomId: string; furnitureId: known furniture string | FURNITURE_LIMIT, SLOT_FULL, NOT_ENOUGH_MONEY. Real room, fit/duplicate/slot rule, personal Money. |
| 47 | MOVE_FURNITURE / 59-76; MF:22-38 | fromRoomId: string; furnitureId: string; toRoomId: string | BED_IN_USE, FURNITURE_LIMIT, SLOT_FULL. Placed piece, different existing destination; no occupied bed removal; room placement capacity. |
| 48 | SELL_FURNITURE / 59-76; MF:22-38 | roomId: string; furnitureId: string | BED_IN_USE. Placed piece; bed not in use; safe Money resale arithmetic. |

Count: 22 + 11 + 5 + 3 + 7 = **48 unique types**, 49 legitimate per-type schemas because SET_TRAINING has two routes. Do not add LOAD_TRIAL. The full source pins are authoritative for check ordering and exact messages; the table includes shared catch/validation errors rather than assuming only happy-path errors are reachable.

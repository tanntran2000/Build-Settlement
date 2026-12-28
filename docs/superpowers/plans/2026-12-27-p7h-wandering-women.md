# P7-H Wandering Women and Netori Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** The Lord goes out, meets a married woman, wins her week by week while her husband grows suspicious, and may bring her home as a servant.

**Architecture:** A known woman is a small record under `player.wander`; her full NPC is generated from the same key when she joins, as market offers work today. Pure rules live in new `core/src/wander/`, five commands in one new simulation file, one End Week step before the existing interaction step. Screens (H2) read the same pure functions.

**Tech Stack:** TypeScript, Svelte 5, Vite, Vitest, Playwright. No new dependency.

**Spec:** `docs/superpowers/specs/2026-12-27-p7h-wandering-women-design.md` v0.1 on `docs/p7-npc-design`, approved by the owner (Tân) on 2026-12-27, verbatim: "Duyệt spec P7-H".

**Plan approval:** the owner (Tân) approved this plan on 2026-12-27, verbatim: "Duyệt kế hoạch P7-H". This includes the 6 differences from the spec below. Changes to existing tests and files outside the allowlist still need one owner answer per PR (Step 0).

**Branches:** `feat/wander-rules` (H1), then `feat/wander-screens` (H2), each from the latest `main`.

**Execution:** the T3 Builder on TUF writes the code from this plan, test first. Claude in the cloud writes the briefs, runs the Tester pass and reads every text. Codex Cloud reviews at G4. Tân or dot merges.

## Global Constraints

- All women here are adults of 30 to 49 years; everyone they meet is an adult. Text is evocative, short, never graphic, never youth-coded. No image is drawn or prompted; frames ship empty.
- UI, commits, PRs and in-game text are in English. No other game is named.
- LAW-02: core and simulation are pure TypeScript; the UI only dispatches commands.
- LAW-03: every new roll has its own salt (Decision 8). A game without an outing plays the same weeks as before, new fields aside.
- LAW-04: a refused command leaves the session byte-identical. Every meter is an integer clamped to 0–100; the Purse is never negative.
- LAW-06: ruleset `tile-society-22`. A failed upgrade leaves the source text unchanged.
- Every number is TRIAL and lives in data. Validator errors read `<file>#<path>: <rule>`.
- Budgets: a 100-NPC save ≤ 1,048,576 B; End Week median < 50 ms on TUF ("Lấy TUF làm chuẩn"), and in the cloud not slower than `main`; first download < 250,000 B gzip (239,795 B today).
- RED before product edits; RED totals are measured. No assertion, expected value, timeout or threshold is loosened.
- Every PR runs AGENTS §6 gates 1–7 and the full `CI=1` smoke at its exact head, with evidence in `docs/verification/p7h-h<N>-pr<M>/`.
- Size: H1 about 2,000 changed lines without fixtures (lipstick L1 and L2 were 1,150 and 1,017), built in two slices. If Step 0 shows more than 2,400, it goes back to the owner with a proposed split.

## Review Focus

1. **The last action point goes to her while a household NPC has an unanswered refusal:** every command here that spends a point is refused with `REFUSAL_OPEN`, never `EXECUTION_ERROR` (H1.2).
2. **Suspicion reaches 100 and the week ends with the husband's card unanswered:** it counts as Back off once, and no second card opens in the same End Week (H1.3).
3. **She joins, then leaves, is released or dies in the same or a later week:** the save still loads and passes the roster proof (H1.4).
4. **A save and load with a meeting, a husband's card or a persuasion wait open:** the same card, no second roll (H1.1, H2).
5. **The bed she was to get is taken, or the hundredth NPC arrives, between two clicks:** Persuade is refused before the roll, and no point is spent (H1.4).

## Points where the plan differs from the spec

1. **"She comes by choice" is +10, not +35.** Today's formula also counts her attraction and Lust, about 20 points together. With +35 a first Date would succeed in about 70 %; with +10 it is about 45 %, close to the 40 % that the pace of spec §12 was simulated with.
2. **She carries her husband's family name,** from a list of its own that no market name uses. So her name can never collide with a woman on sale, and the market draws need no change.
3. **No condom and no wear of her body before she joins.** Her Body history counts from the first time.
4. **The traits of the Lord (light, dark) do not change her meters** while she lives in the city.
5. **A week in which she turned him down counts as a meeting:** the husband sees her go out all the same, so Suspicion does not fall.
6. **Market and Tavern must run with full staff,** the rule that a Date uses for the Tavern today.

## Decisions

1. **Data.** New `core/src/data/npc-wander.json`, validated in `data/validate.ts`:
   ```
   "places": {
     "market":  { "building": "town-market", "percent": 50, "giftsPercent": 80, "classWeights": { "merchants": 3, "makers": 3, "free": 1, "luminaries": 0, "bound": 0 } },
     "tavern":  { "building": "tavern", "percent": 45, "giftsPercent": 20, "classWeights": { "merchants": 1, "makers": 3, "free": 3, "luminaries": 0, "bound": 0 } },
     "streets": { "building": null, "percent": 30, "giftsPercent": 50, "classWeights": { "merchants": 1, "makers": 1, "free": 1, "luminaries": 1, "bound": 1 } } },
   "emptyBonus": 15, "meetCap": 90, "emptyStress": -5, "knownMax": 3, "actionsPerWeek": 2,
   "start": { "affection": [10, 25], "trust": 10 }, "consentBase": 10, "likeBonus": 2,
   "talk": { "affection": 3, "trust": 2 }, "intimacyAbove": 50,
   "suspicion": { "talk": 2, "gift": 5, "date": 8, "intimacy": 10, "print": 10, "quietWeek": -15, "warnAt": 60, "cardAt": 100 },
   "leaveAfterWeeks": 6,
   "husband": { "pay": { "goldByClass": { "free": 15, "bound": 15, "makers": 20, "merchants": 40, "luminaries": 40 }, "stepPercent": 50, "suspicion": 50 },
     "threaten": { "standing": -3, "trust": -10, "affection": -5, "suspicion": 20 }, "backOff": { "affection": -10, "weeks": 4 } },
   "persuade": { "above": 80, "percent": 30, "affection": -10, "suspicion": 20, "waitWeeks": 2 },
   "rival": { "live": 20, "core": 15 },
   "families": [ 40 family names, unique, none of them an epithet, a rival name or a regular name of the other catalogs ]
   ```
   `npc-generator.json` gains `sources.city`: servant, `age` [30, 49], mind [20, 70], skills [15, 45], beauty [40, 80], obedience [20, 45], affection [10, 25], past [1, 4], socialClass common or skilled. Husband class: weight × the people of that class in the city, as for regulars; with none, `free`. Gift affection by rarity, Date affection, hobby match, trait multipliers and the Lord's Arousal come from `npc-interaction.json`.
2. **State.**
   ```
   type WanderPlace = 'market' | 'tavern' | 'streets';
   interface Acquaintance { id: string; place: WanderPlace; nameSalt: number; husband: { name: string; socialClass: NtrRegular['socialClass'] };
     likes: 'gifts' | 'company'; affection: number; trust: number; suspicion: number; lastMetWeek: number; awayUntil: number | null;
     askFrom: number | null; payments: number; warned: boolean; card: boolean;
     intimacy: Partial<Record<SexPart, number>>; lipstick: { colour: LipstickColour; untilWeek: number } | null }
   interface WanderState { bonus: number; meeting: Acquaintance | null; known: Acquaintance[] }
   PlayerCharacter + wander: WanderState          NpcHousehold.source + 'city'          LogAction + 'goOut' | 'visit' | 'persuade'
   ```
   `id` is `npc_w<week met>_city_<seq of the outing>`. Name, looks, traits and hobbies are generated from `id` and `nameSalt` and are not stored. Validators use exact keys: at most 3 known; ids and names unique among `known`, `meeting` and the NPCs; the week in the id is not after the open week; `lastMetWeek` is not after the open week; `bonus` is a multiple of 15 up to 60. `goOut` has no NPC, like `training`; `visit` and `persuade` carry her id and are `done` or `refused`, and a refused one opens no pending refusal.
3. **Pure rules** in new `core/src/wander/rules.ts`:
   ```
   placeOpen(city, place): boolean                                    meetPercent(session, place): number        // 0 with three known
   wanderNpc(seed, row): { npc: WorldNpc; profile: CharacterProfile }  // regenerated, with her Affection and Trust
   visitsLeft(session, id): number                                    husbandPriceMilli(row): number            // class × 1.5 ^ payments, rounded up to whole money
   visitChance(session, row, action: 'date' | 'intimacy'): InteractionChance
   joinNpc(session, row, home, room): { npc: WorldNpc; profile: CharacterProfile }
   ```
   `visitChance` uses the terms base, affection, attraction, Lust, shame, Intimacy, privacy (a Date as in the Tavern, Intimacy as outside the Mansion) and the clamp of `consentChance`; `chance` in `interaction/rules.ts` is exported for it. Status, obedience and Force have no part in it.
4. **Commands** (planning phase, `expectedRevision`), new `simulation/src/npc-wander-command.ts`, each with one availability function that the screens also use:
   - `GO_OUT { place }`: 1 point. Refusals `NO_PLACE`, `MEETING_OPEN`, `REFUSAL_OPEN`, `NO_ACTION_POINTS`. A meeting sets `wander.meeting` and `bonus` 0; none adds 15 and gives the Lord Stress −5. With three known it is allowed and always a rest; `bonus` stays.
   - `ANSWER_MEETING { choice: 'introduce' | 'walk' }`: free. Refusal `NO_MEETING`.
   - `VISIT { id, action, itemId?, part? }`: 1 point. Refusals `UNKNOWN_WOMAN`, `HUSBAND_CARD`, `STAY_AWAY`, `VISITS_USED`, `REFUSAL_OPEN`, `NO_ACTION_POINTS`, and by action `NO_ITEM`, `NO_TAVERN`, `TOO_EARLY` (Affection 50 or less), `BAD_PART`.
   - `ANSWER_HUSBAND { id, choice: 'pay' | 'threaten' | 'backOff' }`: free. Refusals `NO_HUSBAND_CARD`, `NOT_ENOUGH_MONEY`.
   - `PERSUADE { id, homeTileId }`: 1 point, counts as a visit. Refusals as `VISIT`, `TOO_EARLY` (Affection 80 or less), `ASK_LATER`, `NO_BED`, `NPC_CAP`; the last two by the `recruitCheck` of `npc-acquisition.ts`, exported, with price 0.
5. **Effects of a visit.** Talk, Gift and Date use today's numbers and trait multipliers on Affection and Trust. `likeBonus` is added to an agreed Date (`company`) or a Gift (`gifts`). A lipstick as a gift is also put on: 4 weeks, Strawberry 2, its colour without effect. A Date or an Intimacy she agreed to, with lipstick on, leaves one print on the Lord by the rule of the household (`leavePrint`, regions, Peach 2 weeks). Suspicion rises by the number of the action, also when she says no.
6. **End Week.** New `simulation/src/npc-wander-week.ts`, called first in `runInteractionWeek`, before the action log and the prints are cleared. For the closed week: an open meeting ends; an open card counts as Back off; a fresh print of hers on the Lord +10; no visit in the week −15; then Suspicion ≥ 100 opens the card, or ≥ 60 warns once until it falls below 60 again. Six closed weeks without a visit: she leaves. Weeks she is off limits move `lastMetWeek` along. Back off in week N covers N to N + 3; through an unanswered card, the next four weeks.
7. **Joining and going back.** `joinNpc`: household source `city`, `boughtWeek` = the open week, a contract of 20 weeks at her generated wage, `intimacy` counted into `body` (partner `player`, together), the `withPlayer.<part>` counters and Sex-exp, lipstick kept, and the lane `r1` with her husband as regular, Live 20, Core 15, in `discovered`. In `runHouseholdWeek`, when the contract of a `city` servant outside the Mansion ends while `r1` leads at Willing or higher, she leaves; the existing refusals to renew come first. The roster proof accepts `city` ids: slot below `actionPointsMax`, week met ≤ `boughtWeek`, never `sold`.
8. **Random.** `npcLifeRandom` salts: `outing:<week>:<seq>` (meeting, class, likes, husband's first name, start Affection); `<id>:family:<nameSalt>` (family name); `visit:<week>:<seq>` (consent); `print:<week>:<seq>` as today; `persuade:<week>:<seq>`; `join:<id>` (Sex-exp). Her generator stream is `<id>`, as for every NPC.
9. **Report.** `InteractionReport` gains `wander?: { line: 'warned' | 'husband' | 'backedOff' | 'left' | 'returned'; text: string }[]`. `actions` skips `goOut`, `visit` and `persuade`. The household counts none of them: no attention, no jealousy, no neglect reset.

## Clarifications after Step 0, part 1 (2026-12-27)

The Builder stopped its trial with open questions (packet `carry-over/p7h-h1-local/step-0/` at `e53e8320` on `docs/codex-handoff`). These answers fill gaps; no approved rule or number changes. They guide the trial now, and the owner confirms them together with the files and tests of H1 before product code is written.

1. **Names run out (STOP-001).** The same way out as the markets use today: salts 0 to 39 go through the 40 families without repeating, and from 40 on the family of `nameSalt % 40` gets the suffix `-` + `nameSalt.toString(36)`. A name is free when no NPC, known woman or departure of this week has it. `nameSalt` ≤ `ACQUISITION_NAME_SALT_MAX`.
2. **Family names:** the 40 words of the trial are accepted. Husbands take their first name from `NPC_NTR.regulars.names`, not one that another known woman's husband has.
3. **Value of a `city` NPC:** the Guild's base price. She can never be sold (`NOT_A_SLAVE`, as for every servant).
4. **Outing bonus** stops at 60.
5. **Observation:** `character-life-observation.ts` stays unchanged, as with lipstick.
6. **Order in End Week,** for the closed week W (the week of the action log), each woman by id:
   1. An open meeting ends.
   2. An open card: Back off, `awayUntil` = W + 4, the card closes and cannot open again in this End Week.
   3. A print of hers on the Lord with `untilWeek` ≥ W: +10, once for each woman however many prints there are. A Peach print still there a week later counts again.
   4. No `visit` or `persuade` entry of hers in W, done or refused: −15.
   5. Suspicion ≥ 100 opens the card; else ≥ 60 warns if she is not marked `warned`; below 60 clears the mark.
   6. `lastMetWeek` becomes W with an entry in W; otherwise it moves up by one when W is a week off limits (`awayUntil` ≥ W, or the card stood open). With W − `lastMetWeek` ≥ 6 she leaves. `awayUntil` ≤ W becomes null.

   Introduce sets `lastMetWeek` to the open week. Back off pressed in week N sets `awayUntil` = N + 3.
7. **Departures.** `trial/acquisition.ts` joins the allowlist: `departureCap` grows by `knownMax`; `ACQUISITION_NAME_SALT_MAX` keeps its value. A departure with a `city` id is proven by a week met ≤ the open week, a valid slot, and a name from her key; it is never `sold`. It does not count toward the opening roster, because she may have joined in the same week. A present `city` NPC with `boughtWeek` = the open week counts as joined this week. The proof for the three markets stays as it is.
8. **Sex-exp at joining:** one stream `join:<id>`; for each part in the order of `life.sexExp` and each remembered act one draw 5–10, added with `addSexExp`. The sum of `intimacy` is at most 2 × (open week − week met + 1).
9. **Pending refusal:** every command here that spends a point checks it before anything is written, whoever the refusal belongs to.
10. **UI reader:** `ui/src/acquisition-view.ts` joins the allowlist; `sourceLabel('city')` is "City", from data.
11. **Text.** `npc-wander-text.json` also holds:

| Key | Text |
|---|---|
| Source label | "City" |
| Log labels | "Go out", "Visit", "Persuade" |
| Talk / Gift | "{name} laughs at something you said, then looks around." / "{name} hides it in her sleeve before she thanks you." |
| `NO_PLACE` | "That place is not open. The building must run with full staff." |
| `MEETING_OPEN` / `NO_MEETING` | "Someone is waiting for your answer." / "Nobody is waiting for your answer." |
| `UNKNOWN_WOMAN` | "You do not know her." |
| `HUSBAND_CARD` / `NO_HUSBAND_CARD` | "Answer her husband first." / "Her husband is not at your gate." |
| `STAY_AWAY` | "You gave your word to stay away until week {week}." |
| `VISITS_USED` | "You have seen her twice this week." |
| `TOO_EARLY` (Intimacy / Persuade) | "Her Affection must be above 50." / "Her Affection must be above 80." |
| `ASK_LATER` | "She needs time. Ask again in week {week}." |
| `NOT_ENOUGH_MONEY` | "There is not enough Money in your Purse." |

`REFUSAL_OPEN`, `NO_ACTION_POINTS`, `NO_ITEM`, `NO_TAVERN`, `BAD_PART`, `NO_BED`, `NPC_CAP` and `STALE_COMMAND` use the messages of today.

## Clarifications after Step 0, part 2 (2026-12-27)

**Owner approval of parts 1 and 2, the files and the tests** (Tân, 2026-12-27, verbatim): "Duyệt file và test H1".

The trial is complete: packet `carry-over/p7h-h1-local/step-0-r2/` at `e70785be`, trial tree `5281a6d1c5d6c0bea6f09f1c161178b4e0e63e19`. Claude read the whole product diff and ran it in the cloud: unit 6,254 of 6,260 with the same six open expectations, typecheck, architecture and build exit 0. The choices in `choices.md` are accepted. The real code changes these points:

12. **Upper limits of the state,** as after TASK-54, W being the open week: `awayUntil` null or W to W + 3; `askFrom` null or at most W + 2; `payments` at most W − week met; W − `lastMetWeek` at most 6; an open card only with Suspicion 100 and `awayUntil` null; husbands' names unique among the known women. A meeting only in Planning, with fewer than three known, met in the open week, Affection 10 to 25, Trust 10, every other field at its start value.
13. **Upgrade of v20 and older:** `recoverV18NtrPlans` gets the real check again, not one that always says yes. A damaged plan that `main` refuses stays refused.
14. **A v21 save with a `city` id among the departures** is refused, like one with a `city` NPC.
15. **Text of `STAY_AWAY`:** "You gave your word to stay away through week {week}."
16. **Shape of the code:** `executeWanderCommand` is split into one small function for each command; no unused parameter; the formatting of the files beside it.
17. **More tests:** Introduce and Walk on; bonus back to 0 after a meeting, 0 % with three known; a Date with and without the shared hobby; the refusal of Persuade with its numbers and the wait of two weeks; no welcome bonus from the light Lord trait; nothing planned in the Mansion; four weeks off limits do not count toward the six; attention, jealousy and neglect of the household equal a week without visits; roster of 99, she joins and is released in the same week, save and load; each limit of point 12, last valid and first invalid. The bot also plays 8 games from a prepared start with a woman at Affection 85, as in L2.
18. **First download:** H1 brings it to about 248,400 B on TUF, 1,600 B below the limit. H1 adds no byte that only H2 needs: texts used by screens alone move into the lazy part. Before H2 the Orchestrator brings a measured proposal to win room.

**Files outside the first list.** Product: `trial/acquisition.ts` (point 7), `ui/src/acquisition-view.ts` (point 10), `simulation/src/index.ts` (one export line). Existing tests: 55 files, 47 of the packet's `existing-changes.md`, four more with the six open expectations (`npc-bonds-state`, `npc-interaction-data`, `guard-bot-self`, `guard-bot`), and four browser files that the packet missed (`mansion-rooms`, `society`, `tile-save`, `world-session`). Kinds of change: ruleset 21 to 22, an empty `wander` in made-up players or its removal where an older save is built, catalog hashes, the Player key list, 62 to 67 command types, and the bot's new commands. No other assertion changes. Ten new `society-v22` fixtures; the old ones stay as they are.

## Clarifications after TASK-60 (2026-12-27)

The review of PR #168 at `6db86a58` found edited saves that pass the validator and then break a command. No way there from normal play is known: 166 courting games in the cloud and 500 bot games on TUF had no violation. Fix-1 adds these limits; no rule, number or text of the game changes.

19. **The log and the women agree,** in the session guard, Import and the detached rows, W being the open week:
    - an id `npc_w<W>_city_<slot>` (known, meeting, resident or departed) needs the entry `goOut` at `seq` = slot in this week's log;
    - a `visit` or `persuade` entry names a city key of week W or earlier, at most twice for one woman;
    - no such entry in this week for a woman whose card is open or who is off limits (`awayUntil` not null);
    - an open card needs `payments` below W − week met;
    - her intimate acts are at most 2 × (W − week met) plus her visits in this week's log;
    - the husband in a meeting has another first name than the husbands of the known women.
20. **Cards are counted for each woman,** as in clarification 6: two husbands may come in the same week, each with his own card. A test pins it.
21. **`bonusCap`: 60** stands in `npc-wander.json`, validated, and both places read it. A test pins the approved numbers of the file one by one.
22. **Upgrade from v21:** a city key in any `id`, `npcId` or `from` of the old save is refused.
23. **A log of another week than the city** (corrected after TASK-61; Tân, 2026-12-27, verbatim: "Ok làm đi"). `main` accepts such an edited save and many older tests start that way, so it still loads while nobody is known, no meeting is open and the log has no `goOut`, `visit` or `persuade`. With any of these it is refused: no save before version 22 can carry them. In a save that loads, the commands of this plan answer `STALE_COMMAND`, "The plan changed. Refresh the action before retrying.", before any roll or cost; End Week makes the log right again.
24. **Deadlines at the end of the number range** (after TASK-62; Tân, 2026-12-27, verbatim: "Duyệt sửa H1 lượt 3"). Every week this plan's rules write ahead (`awayUntil`, `askFrom`, `untilWeek` of her lipstick and of a print) is at most `Number.MAX_SAFE_INTEGER`. No duration changes in play.

## Clarifications after H2 Step 0 (2026-12-28)

Packet: `carry-over/p7h-h2-local/step-0/` on `docs/codex-handoff` at `3c059e32`; trial tree `f6922eae910d583ba5fe0fb7fe35de38ef92d383`. Tester, cloud, on that tree: unit 6,513 / 6,513, smoke 722 / 722, lint, typecheck, architecture and build pass, first download 235,089 B, six weeks played by hand.

**Tân, 2026-12-28, verbatim: "Duyệt file và test H2"**, in answer to one question that named the three product files, the one existing test, the display copy and the seven corrections below.

25. **Files added to the H2 list:** `simulation/src/npc-wander-command.ts` (export `meetingAvailability`), `simulation/src/npc-acquisition.ts` (export `recruitmentSpace`), `ui/src/TileManagement.svelte` (closing log for the report, refusal codes, "City Requirements" after "Go out"). No rule and no number changes.
26. **One existing test changes:** `tests/e2e/character-life-navigation.spec.ts`, 1600 px: "Go out" is the first panel at y 75 to 85, and City Requirements follows it.
27. **Display copy:** the lines of `missing-text.md` in the packet, except where points 28 to 34 replace them.
28. **Meeting card:** name and age stand in the heading only; the line of looks begins with her trade.
29. **Home for Persuade:** the first home with a free bed is chosen from the start, otherwise the first home, so that the reason fits the home shown.
30. **Husband's answers:** "Suspicion falls to {suspicion}" for Pay and Threaten.
31. **Labels:** husband's class as Free resident, Maker, Merchant, Luminary, Bound; the colour of a lipstick with a capital letter.
32. **Line beside End Week:** one sentence for each open matter and none for a zero, in this order: "A woman in the city waits for your answer. End Week counts as walking on." / "A husband is at your gate. End Week counts as backing off." or "{count} husbands are at your gate. End Week counts as backing off." / the existing sentence of a household scene, unchanged.
33. **Report:** equal lines of the log stand once with " · {count} times"; an outing shows no outcome ("Go out", "Go out · 4 times").
34. **After a gift** the item choice returns to "Choose an item".
35. **What the screens remember** (after TASK-64 and TASK-65; Tân, 2026-12-28, verbatim: "Duyệt sửa H2 lượt 3", AGENTS §4). A closed "Go out" panel and a closed card are not in the page. The open women, the chosen home and the chosen part are kept outside them and last until another save is loaded; result lines and the chosen gift do not outlast a closing, a new week or a save.

## File allowlist

```
H1  core: data/{npc-wander (new), npc-wander-text (new), npc-generator, tuning}.json, data/validate.ts, wander/{types,catalog,invariants,rules}.ts (new),
    character/{types,validate,session}.ts, interaction/{types,invariants,rules}.ts, world/{npc-generator,npc-household,npc-price}.ts,
    trial/{acquisition-replay,society}.ts, index.ts
    persistence: upgrade-v21.ts (new), upgrade-v20.ts, session-records.ts, character-life-save.ts, world-session-save.ts, index.ts;
    upgrade-v15.ts to -v19.ts only where the chain needs the new step
    simulation: npc-wander-command.ts, npc-wander-week.ts (new), character-life-command.ts, npc-acquisition.ts, npc-interaction-week.ts, household-week.ts
    ui: report-labels.ts (labels of the three log actions); character-life-session.ts, world-npc-session.ts, world-session.ts (upgrade wiring only)
    tests: guard-bot/{commands,properties}.ts, helpers/npcs.ts
H2  ui: OutingPanel.svelte, AcquaintanceCard.svelte, outing-view.ts, outing-text.json (new), lazy-panel.ts, CharacterLifeCity.svelte,
    CharacterLifeShell.svelte (reminder), report-letters.ts, SoloWeekReport.svelte
    and, by points 25 and 26: TileManagement.svelte; simulation: npc-wander-command.ts, npc-acquisition.ts; tests/e2e: character-life-navigation.spec.ts
    and the files of Task H2.0
    tests/e2e: outing.spec.ts (new)
```

**Every PR starts with Step 0 (read-only):** each existing test, fixture and pin it changes, and each file outside this list, with proof from `origin/main` and the estimated size. Ruleset 22 will change one line in about 50 existing tests and add ten save fixtures, as ruleset 21 did. The owner gets **one** question for all of it before the brief is sent, and the answer is recorded here first.

---

## PR H1: state and rules

### Task H1.1: Data, state, generator source, ruleset 22
**Files:** the core and persistence lists of H1. Tests `core/src/wander/__tests__/{catalog,invariants}.test.ts`, `core/src/world/__tests__/npc-city-source.test.ts`, `persistence/src/__tests__/upgrade-v21.test.ts`.
**Produces:** `NPC_WANDER`, `emptyWander(): WanderState`, `isWanderState(raw, context: { city; npcs }): raw is WanderState`, `wanderNpc`, source `'city'`.
- [ ] **RED:**
  - The catalog equals Decision 1; each broken number is refused with its path; the 40 families are unique and appear in no other name list.
  - 1,000 `city` women over 50 seeds: age 30 to 49, servant, valid profile; the same key gives the same woman; names unique within a session.
  - The three markets: 600 offers over 50 seeds equal those of `main`, byte for byte.
  - `isWanderState` accepts empty, a meeting, three known; refuses a fourth, a duplicate id or name, a future week, a meter of 101 or 1.5, an extra key, a print colour that does not exist.
  - The ten v21 saves upgrade with an empty `wander` and nothing else changed; a v21 save that already carries `wander`, a `goOut` entry or a `city` NPC is refused and its text stays.
- [ ] **GREEN**, then commit `feat(core): state for wandering women, ruleset 22`.

### Task H1.2: Outings and visits
**Files:** `wander/rules.ts`, `interaction/rules.ts`, `npc-wander-command.ts`, `character-life-command.ts`. Test `simulation/src/__tests__/wander-visits.test.ts`.
**Produces:** `executeWanderCommand(session, raw)`, `WANDER_COMMAND_TYPES`, `goOutAvailability(session, place)`, `visitAvailability(session, id, action, itemId?, part?)`.
- [ ] **RED:**
  - The chance is 50 / 45 / 30, +15 after each empty outing, at most 90, 0 with three known; it returns to the start after a meeting. Over 10,000 draws the share lies within 2 points of it.
  - An empty outing gives Stress −5, never below 0. Market and Tavern without full staff: `NO_PLACE`.
  - Introduce puts her into `known`; Walk on changes nothing but the card.
  - Talk: Affection +3, Trust +2, Suspicion +2. Gift: 2 / 4 / 6 / 8, +2 when she likes gifts, Suspicion +5, the item is gone. Date: +5, doubled by a shared hobby, +2 when she likes company, Suspicion +8. Intimacy: the Lord's Arousal −25, `intimacy[part]` +1, Suspicion +10.
  - The shown chance is the chance of the roll. A refusal costs the point and the Suspicion and opens nothing; `ANSWER_REFUSAL` with `force` finds no refusal.
  - Affection 50 refuses Intimacy, 51 allows it. The third visit of a week is refused, for her only.
  - Lipstick: worn, print on the Lord with her name, region and weeks right; without agreement no print; a Tsundere in the household reacts to it as to any print.
  - Review Focus 1. Every refusal leaves the session byte-identical.
- [ ] **GREEN**, then commit `feat(simulation): outings and visits`.

### Task H1.3: Suspicion and the husband
**Files:** `npc-wander-week.ts`, `npc-interaction-week.ts`, `npc-wander-command.ts`. Test `simulation/src/__tests__/wander-husband.test.ts`.
**Produces:** `runWanderWeek(session, { week }): InteractionReport['wander']`, `husbandAvailability(session, id, choice)`.
- [ ] **RED:**
  - A quiet week −15, never below 0; a week with only a refused Date does not fall. Her print at End Week +10; washed off before, nothing.
  - 60 warns once; again only after it was below 60. 100 opens the card for the next Planning; visits in the same week stay possible, afterwards `HUSBAND_CARD`.
  - Pay: 15 / 20 / 40 by class, then 22.5 → 23, 30, 60 for the second time, from the Purse; one coin short: refused; Suspicion 50. Threaten: Standing −3, Trust −10, Affection −5, Suspicion 20. Back off: Affection −10, four weeks `STAY_AWAY`, Suspicion falls 15 in each.
  - Review Focus 2. Six weeks without a visit: she is gone, with one line; five weeks: she stays; the four weeks off limits do not count.
  - The household: weeks neglected, jealousy and attention equal the same week without outings.
- [ ] **GREEN**, then commit `feat(simulation): the husband`.

### Task H1.4: Asking her to stay, and the man she left
**Files:** `wander/rules.ts`, `npc-wander-command.ts`, `npc-acquisition.ts`, `household-week.ts`, `acquisition-replay.ts`. Test `simulation/src/__tests__/wander-join.test.ts`.
- [ ] **RED:**
  - Affection 80 refuses, 81 allows. The share of yes over 10,000 draws lies within 2 points of 30.
  - No: Affection −10, Suspicion +20, `ASK_LATER` in this week and the next, allowed in the second week after.
  - Yes: she is an NPC in the chosen home, servant, 20 weeks, no price; Affection, Trust, lipstick and Body history as before; gone from `known`; her husband is `r1`, Live 20, Core 15, his name known. The welcome of the light Lord trait is not added.
  - In the Retainers' Hall the husband takes part in the route like any regular; in the Mansion nothing is planned.
  - The contract ends with `r1` leading at Willing: she leaves, one line `returned`; at Curious, with another man leading, in the Mansion, or lifelong: the normal rule.
  - Review Focus 3 and 5, one test each: save, load and roster proof after joining, release, contract end and death; no bed and full roster refuse before the roll.
- [ ] **GREEN**, then commit `feat(simulation): she comes to stay`.

### Task H1.5: Guard bot, sameness and speed
- [ ] The bot plays the five commands. Properties: at most three known; at most two visits a week for each; Purse and meters in range; no known woman is in the NPC list; a refusal changes nothing. A prepared start (Market, Tavern, money, free beds) shows each command accepted at least once.
- [ ] For 40 seeds × 30 weeks without an outing the state digest equals `main`, new fields removed.
- [ ] 500 seeds × 104 weeks at the exact final head, 0 violations. End Week measured by the owner's rule.
- [ ] Pace in the real engine, 200 courtships for each policy of spec §12: weeks and visits of the husband go into the evidence. A median more than 30 % from the table goes to the owner as a question about numbers; the test suite does not pin it.
- [ ] Commit `test(simulation): guard bot goes out`.

---

## PR H2: screens

### Task H2.0: Check the shipped data at build and in tests, not in the game
Tân, 2026-12-27, verbatim: "Duyệt gộp vào H2". The game's own JSON tables do not change after the build, yet every start downloads and runs their validators. H1 left 1,499 B of the 250,000 B on TUF.

**Files.** New: `core/src/data/freeze.ts` (`deepFreeze`, `CatalogError`, and `shipped<T>(json: unknown): T`, a cast), `core/src/data/check.ts` (`checkShippedData()` runs every `validate*` of `data/validate.ts` on its own JSON). Changed: `core/src/data/validate.ts` (re-exports the first two, so its importers stay valid), `ui/vite.config.ts` (a plugin whose `buildStart` calls `checkShippedData()`), and the import and call lines of the catalogs in `core/src`: `bonds/catalog.ts`, `character/purse.ts`, `character/session.ts`, `condition/catalog.ts`, `interaction/catalog.ts`, `lipstick/catalog.ts`, `mansion/catalog.ts`, `ntr/catalog.ts`, `trial/{acquisition,catalog,crime,crisis,difficulty,goods-stock,items,law,order,outside,recipes,society-map,society}.ts`, `wander/catalog.ts`, `world/{npc-generator,npc-life}.ts`. New test `core/src/__tests__/shipped-data.test.ts`.
- [ ] **RED:** `checkShippedData()` accepts the shipped tables; the list of validators it runs equals the `validate*` exports of `data/validate.ts`, so a new table cannot be forgotten; a wrong number in one table makes it throw `CatalogError` with the table and the path; importing a catalog runs no validator.
- [ ] **GREEN:** each catalog reads `deepFreeze(shipped<…>(json))`. `validateResearch` also reshapes its table (rows to ids): `trial/outside.ts` does that itself. `mansion/catalog.ts` keeps its own validator at start, because its tests read it there; only its import of `deepFreeze` moves.
- [ ] Every catalog value equals the one before, in order and frozen. Validators of saves and commands stay as they are. No existing test changes.
- [ ] A build with a wrong number stops with the table and the path (show it once in the report, then restore).
- [ ] First download, measured before and after: at least 13,000 B smaller. Commit `refactor(core): check the shipped data at build`.

Trial by the Tester on H1's head (`c6873f5f`, cloud): 248,228 B → 233,906 B; unit 6,493 / 6,493, smoke 709 / 709 and typecheck without a change to a test; `meetCap` 900 stopped the build with `npc-wander.json#meetCap: expected integer in [0, 100]`. An earlier idea, loading four more screens on demand, was dropped: three of them load at the start of the game anyway, and `first-download.spec.ts` keeps CharacterCreation in the first download.

The limit in Task H2.2 (at most 1,500 B more) counts from the commit of Task H2.0, not from `main`.

### Task H2.1: Go out and meet
**Files:** `OutingPanel.svelte`, `outing-view.ts`, `outing-text.json`, `lazy-panel.ts`, `CharacterLifeCity.svelte`. Tests `ui/src/__tests__/outing-view.test.ts`, `tests/e2e/outing.spec.ts`.
- [ ] **RED:** the panel "Go out" stands at the top of the City page and loads when opened. Three places with chance, cost and reason when blocked; the last empty outing says so. The meeting card: name, age, one line of looks (`describeShort`), her husband's first name and class, what she likes, an empty picture frame, two buttons. Focus moves to the card when it opens and back to the place button when it closes.
- [ ] **GREEN**, then commit `feat(ui): go out`.

### Task H2.2: Acquaintances, husband, Persuade
**Files:** `AcquaintanceCard.svelte`, `outing-view.ts`, `CharacterLifeShell.svelte`, `report-letters.ts`, `SoloWeekReport.svelte`.
- [ ] **RED:**
  - A card for each woman: Affection, Trust, Suspicion as number and bar, visits left, weeks since the last one, lipstick worn. Buttons Talk, Gift (item choice), Date, Intimacy (part choice) with chance, reasons and "+N Suspicion"; every blocked button names its reason before it is pressed.
  - Persuade: 30 %, the price of a no, the home choice with free beds, and what is still missing.
  - The husband's card: three answers with their numbers; Pay shows the price and the Purse.
  - An open meeting or husband's card puts one line beside End Week; the button stays usable.
  - Letters show the lines of Decision 9. The Lord's page names her on her print.
  - Keyboard, 375 px, no overflow, contrast as on `main`; first download below 250,000 B and at most 1,500 B above `main`.
- [ ] **GREEN**, then commit `feat(ui): acquaintances and the husband`.

## Text (Orchestrator's copy; every line stays in data)

| Key | Text |
|---|---|
| Empty outing, market | "You walk among the stalls and buy nothing. The noise does you good." |
| Empty outing, tavern | "You drink alone, and for once nobody wants anything from you." |
| Empty outing, streets | "You walk until your head is clear." |
| Three known | "You already know three women in the city. Going out is only a rest." |
| Meeting, market | "She weighs a ribbon in her hand and puts it back. \"My husband would ask what it cost.\"" |
| Meeting, tavern | "She sits by the window with a full cup. \"He is late again,\" she says, to nobody." |
| Meeting, streets | "Her basket tips over at your feet. She laughs before you do." |
| Likes gifts / company | "She looks at pretty things a little too long." / "She is in no hurry to go home." |
| Date, yes / no | "She stays until the candles are low." / "\"Not tonight. He is home.\"" |
| Intimacy, yes / no | "She does not ask you what time it is." / "She steps back and fixes her sleeve. \"Not yet.\"" |
| Warned (60) | "{husband} has asked {name} where she was." |
| Husband's card | "{husband} stands at your gate with his hat in his hand and his jaw set. He knows about {name}." |
| Pay / Threaten / Back off | "He counts it twice and does not look at you." / "He looks at your guards and goes. People saw it." / "You give him your word. {name} hears of it." |
| Card left open | "You left {husband} standing at the gate. You will have to stay away from {name} for a while." |
| Persuade, yes / no | "{name} comes with one bag and does not look back." / "\"I cannot. Do not ask me now,\" {name} says, and takes your hand all the same." |
| Left after six weeks | "{name} has stopped looking for you in the crowd." |
| Returned | "{name}'s contract is over. {husband} was waiting at the gate, and she went with him." |
| Joined, in her History | "She left {husband} and came to you." |

## Not in this plan

Another man winning her before she joins, a husband who acts against the city, divorce, children, unmarried women, posting her before she joins, pictures (P7-ART).

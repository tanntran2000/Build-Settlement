# P7-F Work Slots and Barracks Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Two or three NPCs work as a team under a lead the Player picks, and a led Barracks turns volunteers into soldiers.

**Architecture:** An NPC keeps one post and gains one flag, "she leads". One pure function in new `core/src/posts/` turns the team of a building into its bonus, and every place that reads a post's skill today calls it. Recruits and soldiers are labels on the workers of a Barracks, kept in `society.garrison`; the worker count stays the only count of people. Screens (F2) read the same pure functions.

**Tech Stack:** TypeScript, Svelte 5, Vite, Vitest, Playwright. No new dependency.

**Spec:** `docs/superpowers/specs/2026-12-28-p7f-work-slots-barracks-design.md` v0.1 on `docs/p7-npc-design`, approved by the owner (Tân) on 2026-12-28, verbatim: "Duyệt spec P7-F".

**Plan approval:** the owner (Tân) approved this plan on 2026-12-28, verbatim: "Duyệt kế hoạch P7-F". Existing tests to change and files outside the allowlist need one owner answer per PR (Step 0).

**F1 approval:** the owner (Tân) approved on 2026-12-28, after Step 0 (packet `carry-over/p7f-f1-local/step-0/` at `9811402b` on `docs/codex-handoff`), verbatim: "Duyệt file và test F1". It covers the new cut of the two PRs, the three added product files of F1, the changes to existing tests in §2 of the packet as far as they belong to F1, and the clarifications below.

**Branches:** `feat/work-slots-rules` (F1), then `feat/work-slots-screens` (F2), each from the latest `main` (`73ec00aa` today).

**Execution:** the T3 Builder on TUF writes the code from this plan, test first. Claude in the cloud writes the briefs, runs the Tester pass and reads every text. Codex Cloud reviews at G4. Tân or dot merges.

## Global Constraints

- UI, commits, PRs and in-game text are in English. No other game is named. NPCs are adult women; nothing here touches 18+ content.
- LAW-02: core and simulation are pure TypeScript; the UI only dispatches commands.
- LAW-03: no new random draw. With one NPC in each building and none in a Barracks or a Watch House, every week equals `main`, new fields aside. In F1 this holds for every city with at most one NPC in each building.
- LAW-04: a refused command leaves the session byte-identical. People are counted once: guards + recruits + soldiers = workers of the Barracks, always.
- LAW-06: ruleset `tile-society-23`. A failed upgrade leaves the source text unchanged.
- Every number is TRIAL and lives in data. Validator errors read `<file>#<path>: <rule>`.
- Budgets: a 100-NPC save ≤ 1,048,576 B; End Week median < 50 ms on TUF ("Lấy TUF làm chuẩn"), measured with 100 posted NPCs in full teams, and in the cloud not slower than `main`; first download < 250,000 B gzip (235,431 B on TUF today).
- RED before product edits; RED totals are measured. No assertion, expected value, timeout or threshold is loosened.
- Every measurement this plan asks for is taken at the exact final head. Every PR runs AGENTS §6 gates 1–7 and the full `CI=1` smoke there, with evidence in `docs/verification/p7f-f<N>-pr<M>/`.
- Size, after Step 0: F1 1,500 to 1,950 changed lines without fixtures, F2 the same. If the Step 0 of F2 shows more than 2,000, it goes back to the owner with a proposed split.
- First download: F1 stays below 240,000 B; more is reported with its cause before the PR.

## Review Focus

1. **The lead leaves in a way nobody pressed** (contract over, sold, saved the Lord, moved to the Mansion, building replaced): the best helper leads, exactly one lead remains, the save loads (F1.1).
2. **People leave the city while the Barracks is full of soldiers:** guards go first, the counts still add up, and no soldier is left without a worker (F2.0; the counts already in F1.1).
3. **A Barracks is closed, replaced, upgraded, or its upkeep is not paid:** closed and replaced lose the training; upgraded and unpaid keep it (F2.0; the counts already in F1.1).
4. **Rivals who are both helpers, or two rival pairs in a team of three:** no part is taken away twice, and the bonus never falls below the lead's (F1.2).
5. **An old save with three buildings, posts and a full Barracks:** each posted NPC leads and all workers are guards. With F1 the next week equals the week on `main`; from F2 on, a Barracks with an NPC starts training in that week (F1.1, F1.3).

## Decisions

1. **Data.** New `core/src/data/npc-posts.json`, validated in `data/validate.ts`, read as `NPC_POSTS`:
   ```
   "marker": "TRIAL",
   "places": { "byLevel": [2, 3, 3], "watch-house": 1 },
   "skills": { "farm": "management", "processor": "management", "sheep-pasture": "management", "herb-garden": "management",
     "logging": "technical", "mine": "technical", "quarry": "technical", "workshop": "technical", "weaver": "technical", "smithy": "technical",
     "town-market": "negotiation", "town-hall": "negotiation", "watch-house": "combat", "military-barracks": "combat",
     "hospital": "medical", "drug-store": "medical" },
   "helperDivisor": 2, "rivalMin": 60, "friendMin": 60,
   "training": { "weeks": 4, "volunteers": 1, "goodCombat": 70, "goodWeeks": 3, "goodVolunteers": 2, "soldierSecurity": 1, "soldiersPerLifeSaved": 4 }
   ```
   The keys of `skills` equal `NPC_MANAGER_BUILDING_TYPES`; a test pins it. `rivalMin` and `friendMin` equal `NPC_BONDS.bonds.home` and the validator says so if they part.
2. **State.** `WorldNpc.postLead: boolean`, true only with a post. `SocietyState.garrison: Record<string, { soldiers: number; recruits: number[] }>`:
   - a key is the tile of an enabled Barracks that has at least one recruit or soldier; no empty entry is stored;
   - `recruits` has exactly 4 entries (`training.weeks`); entry `i` counts the recruits who have learned `i` weeks;
   - `soldiers` + sum of `recruits` ≤ `workers` of the tile. Guards are the rest and are never stored.
3. **Places.** `postPlaces(typeId, level): number`. `managerSlotTileIds` keeps its meaning (tiles with a post). `freePostPlaces(session, tileId): number`.
4. **One lead.** Every building with NPCs has exactly one. `settlePostLeads(npcs, city): string[]` restores this after any change and returns the ids of new leads: a building without a lead takes the NPC with the highest own skill for it (without items), a tie goes to the lower id. It is the only code that promotes; Step 0 lists each place that clears a post or removes an NPC, and each calls it before the session is validated.
5. **Team.** `buildItemWeekContext` returns `posts: Record<tileId, PostTeam>` in place of `postSkills` and `postTraits`:
   ```
   interface PostTeam { members: { id: string; lead: boolean; skills: Skills }[]; rivals: [string, string][]; leadTraits: string[] }
   teamBonus(team: PostTeam | undefined, part: (skills: Skills) => number): number
   ```
   `members` holds only NPCs who work this week, by today's tests (post active, not exhausted, not absent), in id order; a tile without one has no entry. `teamBonus` = ⌊(2 × lead's part + the parts of the counted helpers) / 2⌋. First each pair of rivals with the lead drops its helper; then a pair of helpers, if both still count, drops the smaller part (a tie drops the higher id). `workshop-operation.ts` stops building its own copy of the context and calls the same core function.
6. **Parts**, the formulas of today, unchanged: output `min(10, ⌊(skill − 50) / 5⌋)` %, market discount the same, Security `min(5, ⌊(combat − 50) / 10⌋)`, Authority `⌊(negotiation − 50) / 10⌋`, craft orders = steps reached (60, 80). Each is read once, inside `teamBonus`. Traits (Warden, Ledger) come from `leadTraits`. The best market of the city still counts alone.
7. **At work.** For Stress a neighbour is an NPC in the same home or, while both posts are active, at the same post; friend and rival each count once. `met` in the bond step is true for the same pairs.
8. **Barracks, in this order at End Week,** after the crime of the week and the release of workers, with the context of this week. A Barracks trains when it is enabled, was operating this week and has a working lead:
   1. everyone in `recruits` learns one week; who reaches 4, or 3 while the lead's combat (with items) is 70 or more, becomes a soldier;
   2. volunteers: 1, or 2 with combat 70. For each: an empty place and an idle Free worker (`workforce.free − assigned.free` > 0) adds one worker and one recruit; else a guard of this Barracks becomes a recruit; else nobody.
   
   Several Barracks go in tile order. New soldiers count for Security from the next week.
9. **Fewer workers.** `trimGarrison(society, tileId, workers)` keeps the invariant after `SET_WORKERS`, `releaseSocietyWorkers` and a raid: guards go first, then recruits with the fewest weeks, then soldiers. `SET_ENABLED` false and `REPLACE` delete the entry. `UPGRADE` and unpaid upkeep leave it.
10. **Security.** `securityTarget` adds `soldierSecurity` for each soldier of an operating Barracks. The garrison steps count all workers, as today.
11. **Raid.** Deaths = max(0, min(people, 1 / 2 / 3) − ⌊soldiers of all enabled Barracks / 4⌋). They fall on Watch House workers in tile order as today, then on the guards of all Barracks, then recruits (fewest weeks first), then soldiers. The event gains `soldiersSaved` when it is above 0. The draws do not change.
12. **Watch House.** `idleWatchHouse` does not count a house that is enabled, operating and has a working NPC. In the preview without a week it uses the NPCs of the session.
13. **Commands.** `ASSIGN_NPC` takes a free place; a full building refuses with `POST_OCCUPIED`, "Every place there is taken." The first NPC leads. New `SET_POST_LEAD { npcId, expectedRevision }`: Planning only, free, all-or-nothing; refusals `UNKNOWN_NPC`, `NO_CITY_POST`, `ALREADY_LEAD`, `REFUSAL_OPEN` and `SCENE_OPEN` for the NPC concerned, `STALE_COMMAND`. No existing code is renamed.
14. **Report.** `report.garrison?: { tileId; volunteers; guardsSigned; soldiers; paused: boolean }[]` for Barracks where something happened or recruits wait without a lead, and `report.newLeads?: { tileId; npcId }[]`. Both are absent when empty, so an unchanged week has an unchanged report.
15. **Upgrade 22 → 23.** Each NPC gets `postLead` = she has a post; `garrison` = `{}`. A v22 save that already carries either field is refused and its text stays.

## Clarifications after F1 Step 0 (2026-12-28)

**For F1**

1. **The cut.** F1 holds the whole state, `garrison` with its checks and `trimGarrison` included, so F2 needs no new ruleset. Nothing in F1 creates a recruit or a soldier, and nothing gives them an effect. A valid save that already has some stays valid through workers, closing, replacing, upgrading, release and raid.
2. **Who was at work** is an opening fact. End Week keeps `workedAt`, a map from each NPC who works by the tests of today to her building at the opening. Friend and rival at the post (Stress), and "they met" for the bonds, read this map; a lead who recovers, leaves or loses her Mine later in the same End Week changes nothing in it. The home rules and the hobby rule stay as they are. `npc-interaction-week.ts` passes the map on.
3. **A lead who does not work** keeps her title. The team then has no lead's part and no lead's traits; helpers stay at half. Exhausted, resting, in training, away or in surgery all count the same.
4. **Promotion** compares `character.skills` without items, potions or love, then the lower id. An exhausted helper can be promoted. `settlePostLeads` runs once after each complete batch of changes. A replaced building has nobody left, so nobody is promoted.
5. **`report.newLeads`** holds only promotions that End Week itself caused. A promotion after an action in Planning is visible at once and is not stored for a letter.
6. **The source of departures** includes the woman whose husband takes her back; the command that owns the roster settles the leads after every departure of the week.
7. **Parts are never negative:** a skill below 50 gives 0, for a helper as for a lead. With the divisor `d` from data, `teamBonus` = ⌊(d × lead + helpers) / d⌋.
8. **Saves.** Each stored NPC row is checked by itself first, with today's error for that row; places, leads, beds and Mansion rules are checked once on the complete roster. v21 upgrades to a fixed 22 and then runs the new step; all older chains follow. An own `garrison` or `postLead` in a v22 save is refused, never overwritten. A v22 save may hold `city` NPCs and known women.
9. **New keys come last:** `postLead` in an NPC, `garrison` in the society.
10. **Speed.** One pass over the NPCs and one over the bonds build teams, rivals and neighbours. No search through all bonds or tiles for each NPC.
11. **Existing tests** change exactly as in §2 of the packet. An expected value that is not in its list (c) is a HOLD. Tests that belong to raid, training, Watch House staffing or the crime preview wait for F2.
12. **UI in F1:** an NPC can be posted wherever a place is free, with the labels of today; the craft forecast uses the team. No other change can be seen, and `SET_POST_LEAD` has no button yet.

**Type errors in F1.** The Builder stopped under AGENTS §4 after two rounds on the type check (packet `carry-over/p7f-f1-local/hold-1/` at `16356761`). The owner (Tân) released it on 2026-12-28, verbatim: "Cho sửa tiếp F1". In F1, errors of `npm run typecheck` may be fixed until it passes, in at most five more rounds, without changing an expected value, an assertion or a rule of the game, and without `any` casts over product code, `@ts-ignore`, `@ts-expect-error` or a changed compiler setting. Every other subject keeps the limit of two rounds.

**More existing tests in F1.** After the second stop (packet `carry-over/p7f-f1-local/hold-2/` on `docs/codex-handoff`: 22 failures in 12 files, all from the new save fields or the guard bot that was not written yet) the owner (Tân) approved on 2026-12-28, verbatim: "Cho sửa thêm test F1". It covers `law-week.test.ts`, `fixtures/p7e-e2-path-diff.ts` and `guard-bot.test.ts` (67 to 68 command types), and every other existing test of F1 that fails only because of `postLead`, `garrison`, the ruleset number or `SET_POST_LEAD`. Such a test may add, set or take away exactly these fields. Numbers, digests and results of the game stay as they are. The Builder lists each file. A test that fails for another reason is a HOLD.

**Browser tests in F1.** The Tester's full smoke at `55186cdea7701fe941441cb666dbea00b46341d8` gave 744 passed and 23 failed. All 23 are old tests of the rule "one building, one worker" or of an old save row; none is a product fault. The owner (Tân) approved the change on 2026-12-29 (Vietnam time), verbatim: "Cho sửa 23 test". It covers four files under `tests/e2e/`: `character-life-navigation.helpers.ts`, `character-life-navigation.spec.ts`, `mansion-rooms.spec.ts` and `world-npc-session.spec.ts`. The exact changes, expected texts included, are in `docs/codex-handoff/carry-over/briefs/p7f-f1-browser-tests-tuf.md` on `docs/codex-handoff`. No product file changes. Any other failing test is a HOLD.

The Builder stopped under AGENTS §4 after two rounds on the new test helper `withOnePlaceLeft` (packet `carry-over/p7f-f1-local/hold-3/` at `f943b351`). The owner (Tân) released a third round on 2026-12-29, verbatim: "Cho sửa lượt 3 F1". It covers the one line in `docs/codex-handoff/carry-over/briefs/p7f-f1-hold3-release-tuf.md`.

**Fix-1 after TASK-67.** The Builder stopped under AGENTS §4 after two rounds on the new End Week test of same-post friends and rivals (packet `carry-over/p7f-f1-local/hold-4/` at `6e321424`). The owner (Tân) released a third round on 2026-12-29, verbatim: "Cho sửa lượt 3 fix-1". It covers that one test, as written in `docs/codex-handoff/carry-over/briefs/p7f-f1-hold4-release-tuf.md`, and the rest of fix-1. No rule or number of the game changes.

**Fix-2 after TASK-68.** The second review of PR #170 failed on two more faults of damaged saves (P2 both): a damaged v21 file loads although `main` refuses it, and a save with two faults names the later row. Because saves failed review twice, the Orchestrator stopped and asked. The owner (Tân) approved the fix and a third review on 2026-12-29, verbatim: "Cho sửa 2 lỗi bản lưu". It covers `docs/codex-handoff/carry-over/briefs/p7f-f1-fix2-tuf.md`. No rule or number of the game changes.

**For F2**

13. **Raid.** Deaths = max(0, min(all workers of enabled Watch Houses and Barracks, 1 / 2 / 3) − ⌊soldiers in enabled Barracks / 4⌋). The dead are chosen by kind over the whole city: Watch House guards, Barracks guards, recruits with the fewest weeks, soldiers; within a kind in today's order of `city.tiles`. A raid still needs at least one worker there to happen.
14. **Unpaid upkeep:** soldiers of an enabled Barracks save lives, but give no Security and do not train.
15. **Report row:** `volunteers` = all new recruits, `guardsSigned` = those of them who were guards, `soldiers` = finished this week, `paused` = there are recruits and training stands still for any reason.
16. **Draws.** Training, leads and saved lives use no random draw. Another Security or idle Watch House can lead to another event, as today, with the same draws of the same stream.
17. The crime chance on screen uses the same NPC guards and upkeep as End Week.

## Clarifications after F2 Step 0 (2026-12-29)

Step 0 of F2 was a complete local trial (packet `carry-over/p7f-f2-local/step-0/` at `78f7488c` on `docs/codex-handoff`, trial tree `b6a66234c392f1887d7a1a70bbe40ab425a94db0`). The Tester repeated it in the cloud: gates 1 to 7 pass (unit 6,690 of 6,690); an own oracle of the Barracks rules found 0 differences in 728 weeks; without an NPC in a Barracks or a Watch House every week equals `main`. The full smoke did not start at first (JSON import, see 18), then gave 771 passed and 3 failed, all three old labels (see 26).

**F2 approval:** the owner (Tân) approved on 2026-12-29, after Step 0 and the Tester's run, verbatim: "Duyệt file và test F2". It covers the test changes of 26, the files of 27, the texts of 24 and one PR as in 28. Any other existing test, expected value or file is a HOLD.

18. **JSON imports.** `society-view.ts` and `posts-view.ts` are also read by Node in the browser tests (`ledger.spec.ts`), so every JSON import in them carries `with { type: 'json' }`, as in core, and takes the default export.
19. **A post is named with its tile:** "Farm (field-1) · 1 of 2 places free · helps · output +0 %" and "Farm (field-1) · Every place there is taken." Without the tile two Farms read the same. Below the list the chosen row stands once more in full, because a narrow screen cuts the closed list.
20. **On the map** a building shows its lead, and " · N helping" only when somebody helps.
21. **The helper line** ("Half of what she would give as lead.") stands only at a helper who counts. A helper dropped for a rival has only the rival line.
22. **Letters:** volunteers and new soldiers are one line each for the whole city, summed over all Barracks, and the paused line appears once. Two Barracks must not push Security out of the Captain's letter.
23. **Barracks card:** the next volunteers come from the weekly preview, which runs once for a session and not for each key pressed in the workers field (40 ms with 50 NPCs).
24. **Texts.** Changed lines of the table below, and new ones:
    - Paused: "Training is paused. The recruits keep what they learned." The card names the exact reason as well.
    - The question names the button: "Pause the Barracks?" or "Replace the Barracks?", then "Everyone goes home and the training is lost. Soldiers: {soldiers}. Recruits: {recruits}."
    - "Recruits: {count} · Weeks left: {weeks}"; "Training goes on this week."; "Fewer workers. These go home: guards {guards}, recruits {recruits}, soldiers {soldiers}."; "The sum is rounded down."; "Its upkeep is not paid this week."
    - All other new lines as in the packet's text table.
    - **Soldiers are only the trained ones.** The old lines that call every garrison worker a soldier become "Garrison {n} · +{g} Security", "Garrison: {n} on duty, Security +{g}." and "A gang attacked the garrison. {n} died."
25. **Guard bot:** a second, opt-in start with three NPCs and an empty Barracks, chosen with `GUARD_BOT_POSTS=1`. The changed choice of posts, buildings and weights holds only in that start; the ordinary bot keeps every draw. One new test plays the prepared start.
26. **Existing tests that change** (labels and texts, and one forecast; no result of the game):
    - `character-life-navigation.spec.ts`, `world-npc-session.spec.ts`, `crime.spec.ts` as in the packet's first table, with the labels of 19 and 20;
    - `goods-stock.spec.ts` (list of posts) and `character-life-boundary.spec.ts` (free rows first with the same tiles, full rows last and disabled), found by the full smoke;
    - `garrison-view.test.ts`, `crime-view.test.ts`, `garrison.spec.ts`, `crime.spec.ts` for the garrison wording of 24.
27. **Files outside the F2 list:** `craft-week.ts`, `workshop-operation.ts` (simulation), `items-view.ts`, `LazyPanel.svelte`, `posts-text.json`, `posts-summary-text.json`, `raid-text.json` (ui); new `posts-view.test.ts`, `barracks-view.test.ts`; `guard-bot/{commands,run,types}.ts` and `guard-bot.test.ts`; the tests of 26.
28. **Size:** 832 changed lines without JSON in the trial. One PR, no split.

**Fix-1 after TASK-70.** The first review of PR #171 failed on three wrong numbers or reasons on the new screens and one empty line; the rules of End Week are right. Fixed in scope under the standing approval, as in `docs/codex-handoff/carry-over/briefs/p7f-f2-fix1-tuf.md`. It settles:
- every forecast starts from the state in which End Week finds the posts: open scene closed, Love Potion settled, wages paid;
- a Smithy, a Hospital and a Drug Store show orders only when they can work, with the sentences of the crafting forecast;
- an enabled Market lowers prices even when its upkeep is not paid (the rule of `main`), and what an NPC would add counts against the best Market in the city;
- a draft for a post that is gone reads "Unavailable — {building}", as on `main`.

**Before G5 of F2.** dot held the merge of PR #171 because two results differed from this plan:
- the bot with Barracks in training had played 250 seeds, not 500; the F2 brief asked for too few. The Tester plays seeds 251 to 500 at the same head;
- End Week in the cloud was 1.7 to 3.1 % slower than `main` in two of three towns. Tân, 2026-12-30 local time, verbatim: "Nhận mức 3% cloud". This holds for PR #171; the limit of 50 ms on TUF stays.

## File allowlist

```
F1  core: data/npc-posts.json (new), data/{validate,check}.ts, data/tuning.json (ruleset id), posts/{catalog,rules,invariants}.ts (new),
    trial/{items,society,state,types}.ts, world/{npc,npc-generator}.ts, index.ts
    persistence: upgrade-v22.ts (new), upgrade-v21.ts, session-records.ts, character-life-save.ts, world-session-save.ts, index.ts
    simulation: world-npc.ts, world-npc-apply.ts, character-life-command.ts, character-life-observation.ts, mansion-command.ts, npc-acquisition.ts,
    npc-interaction-week.ts, npc-life-week.ts, npc-bonds-week.ts, tile-trial-week.ts, tile-trial-apply.ts, workshop-operation.ts, order-week.ts,
    crime-week.ts (counts after a raid only), craft-week.ts, society-facilities.ts
    ui: character-life-session.ts, world-npc-session.ts, world-session.ts (upgrade wiring only); items-view.ts (craft forecast);
    CharacterLifeCharacters.svelte (free places only)
    tests: guard-bot/{commands,properties}.ts, helpers/npcs.ts
F2  core: posts/rules.ts, trial/{order,crime,types}.ts, index.ts
    simulation: garrison-week.ts (new), tile-trial-week.ts, character-life-command.ts, order-week.ts, crime-week.ts, tile-trial-apply.ts, society-facilities.ts
    ui: posts-view.ts, PostTeam.svelte, BarracksCard.svelte (new), lazy-panel.ts, CharacterLifeCharacters.svelte, CharacterLifeCity.svelte,
    CharacterLifeShell.svelte (crime preview), TileManagement.svelte, InsideCity.svelte, OutsideCity.svelte (names the lead),
    report-letters.ts, SoloWeekReport.svelte, society-view.ts
    tests/e2e: work-slots.spec.ts (new)
```

**Every PR starts with Step 0 (read-only):** each existing test, fixture and pin it changes, each file outside this list, each place that clears a post, removes an NPC or changes Barracks workers, with proof from `origin/main` and the estimated size. Ruleset 23 will change one line in about 50 existing tests and add save fixtures, as ruleset 22 did; tests that build `postSkills` by hand change shape, not values. The owner gets **one** question for all of it before the brief is sent, and the answer is recorded here first.

---

## PR F1: state and rules

### Task F1.1: Data, state, leads, ruleset 23
**Files:** the core and persistence lists of F1, `world-npc.ts`, `world-npc-apply.ts` and the other callers of Decision 4. Tests `core/src/posts/__tests__/{catalog,invariants}.test.ts`, `persistence/src/__tests__/upgrade-v22.test.ts`, `simulation/src/__tests__/post-leads.test.ts`.
**Produces:** `NPC_POSTS`, `postPlaces`, `freePostPlaces`, `settlePostLeads`, `isGarrison(raw, city)`, `SET_POST_LEAD`.
- [ ] **RED:**
  - The catalog equals Decision 1; each broken number is refused with its path; `skills` has the 16 types.
  - Places: level 1 = 2, levels 2 and 3 = 3, Watch House = 1 at both levels. The second and third NPC are accepted, the next is `POST_OCCUPIED`.
  - The first NPC leads; `SET_POST_LEAD` moves the flag to one other; each refusal of Decision 13 leaves the session byte-identical.
  - Review Focus 1: unassign, Mansion, sale, release, contract end, death for the Lord, replaced building. A helper with combat 60 leads before one with 55; with equal skill the lower id leads.
  - The roster refuses two leads, no lead, a lead without a post, four NPCs in a building; the garrison refuses an entry on another building, on a closed Barracks, an empty entry, 3 or 5 recruit groups, −1, 1.5, one more than the workers.
  - The v22 saves upgrade as in Decision 15 with nothing else changed; a broken one keeps its text. Rows stored with a helper before her lead load.
  - A garrison with 3 soldiers, 3 recruits and 2 guards: `SET_WORKERS` 3 leaves the soldiers; closing and replacing delete it; an upgrade keeps it; after a raid and a release the counts add up.
- [ ] **GREEN**, then commit `feat(core): places and leads at work, ruleset 23`.

### Task F1.2: What a team gives
**Files:** `posts/rules.ts`, `trial/items.ts`, `workshop-operation.ts`, `tile-trial-week.ts`, `order-week.ts`, `craft-week.ts`, `npc-life-week.ts`, `npc-bonds-week.ts`. Test `simulation/src/__tests__/post-teams.test.ts`.
**Produces:** `PostTeam`, `buildPostTeams(city, npcs, bonds)`, `teamBonus`.
- [ ] **RED:**
  - A Mine with skills 100 / 100 / 100 gives +20 %, 100 / 80 / 60 gives 10 + 3 + 1 = +14 %, 100 / 75 gives ⌊(20 + 5) / 2⌋ = +12 %, 100 alone gives +10 % as on `main`.
  - Town Hall 100 / 100: Authority +7. Barracks of three at 100: Security +10. Smithy 80 / 80 / 80: +4 orders; Drug Store 80 / 60: 2 orders from the lead and ⌊1 / 2⌋ from the helper, together +2. Market of three at 100: prices −20 %, and the better of two Markets counts alone.
  - An exhausted lead with one helper at 100: +5 %. A resting, training or absent helper gives nothing.
  - Rivals: lead and helper, the helper gives nothing; two helpers, the smaller part is lost; Review Focus 4 with every set of pairs in a team of three.
  - Warden and Ledger on a helper do nothing, on the lead what they do today. A Mine with three NPCs finds the materials of one post.
  - Stress: work 4, friend 2, rival 5, friend and rival 3; the same pair at home and at work counts once. Closeness grows by 2 a week for two at one post in different homes; it falls while one of them rests by order.
- [ ] **GREEN**, then commit `feat(simulation): teams at work`.

### Task F1.3: Guard bot, sameness and speed
- [ ] The bot fills places and changes leads. Properties: one lead for each building with NPCs; places respected; recruits + soldiers never above the workers of a Barracks; population changes only by arrivals and deaths; a refusal changes nothing. A prepared start shows each new command accepted.
- [ ] Sameness: 40 seeds × 30 weeks with at most one NPC in a building, Barracks and Watch Houses included, equal `main`, new fields removed.
- [ ] 500 seeds × 2 difficulties × 104 weeks at the exact final head, 0 violations.
- [ ] End Week by the owner's rule on TUF, at the exact final head: the two towns of P7-H and a town with 100 NPCs in full teams, as many posted as the map allows, three Barracks among them.
- [ ] Balance, for the owner to read, not pinned: a city of 30 NPCs over 52 weeks with one NPC in each building against full teams: Gold, goods, item prices, Security. Market prices stand first.
- [ ] Commit `test(simulation): guard bot forms teams`.

---

## PR F2: the Barracks and all screens

### Task F2.0: The Barracks, rules
**Files:** `garrison-week.ts`, `tile-trial-week.ts`, `tile-trial-apply.ts`, `society-facilities.ts`, `crime-week.ts`, `trial/{order,crime}.ts`. Test `simulation/src/__tests__/garrison-training.test.ts`.
**Produces:** `runGarrisonWeek(city, posts, operatingIds)`, `trimGarrison`.
- [ ] **RED:**
  - Pace of spec §8: from an empty level 1 Barracks all 4 are soldiers after 8 weeks, after 5 with combat 70; level 2 after 12 and 7. From a full Barracks of guards the same, and its workers never change.
  - No idle Free worker and no guard: nobody volunteers. The city's population is equal before and after training.
  - No lead, an exhausted lead, unpaid upkeep: nothing moves, nothing is lost; the report says paused.
  - Combat falls below 70 with recruits at 2 weeks: they need two more. It rises to 70 with recruits at 3 weeks: they finish at the next End Week.
  - Review Focus 2 and 3. `SET_WORKERS` 8 → 3 with 2 guards, 3 recruits, 3 soldiers leaves the 3 soldiers.
  - Security: 4 soldiers 15, with Drill 19, together with the garrison steps.
  - Raid: 3 soldiers save nobody, 4 save one, 12 save three; the order of the dead; a raid with 0 dead changes no count. The draws of a year equal `main`.
  - A Watch House with an NPC guard and no worker is not idle; exhausted, unpaid or closed it is.
- [ ] **GREEN**, then commit `feat(simulation): volunteers become soldiers`.

- [ ] The checks of F1.3 again at the final head of F2, with Barracks in training: bot with 500 seeds, sameness without an NPC in a Barracks or Watch House, End Week with three full Barracks.

### Task F2.1: The Work tab and the team of a building
**Files:** `posts-view.ts`, `PostTeam.svelte`, `CharacterLifeCharacters.svelte`, `TileManagement.svelte`, `InsideCity.svelte`, `lazy-panel.ts`.
- [ ] **RED:**
  - The post list names each building with free places, whether she would lead or help, and what she would add ("Mine · 2 of 3 places free · helps · output +4 %"). Buildings that are full stand last with their reason.
  - The team of a building: name, lead or helper, her part in numbers, working or why not, the sum; close friends and rivals named with what it does; **Make lead** for each helper.
  - A lead who will not work this week is named before End Week.
  - The numbers equal `teamBonus`; a test compares them for all 16 types.
- [ ] **GREEN**, then commit `feat(ui): teams at work`.

### Task F2.2: The Barracks, letters and report
**Files:** `BarracksCard.svelte`, `CharacterLifeCity.svelte`, `TileManagement.svelte`, `society-view.ts`, `report-letters.ts`, `SoloWeekReport.svelte`.
- [ ] **RED:**
  - Guards, recruits by weeks left, soldiers, next volunteers, and what training needs or why it is paused.
  - Closing or replacing a Barracks with recruits or soldiers asks once, with the numbers lost. Fewer workers says who would go.
  - Letters: volunteers, new soldiers, a new lead, a raid with its dead and saved; a raid without dead has its own line.
  - Keyboard, 375 px without overflow, contrast as on `main`; first download below 250,000 B and at most 2,000 B above F1.
- [ ] **GREEN**, then commit `feat(ui): the Barracks`.

## Text (Orchestrator's copy; every line stays in data)

| Key | Text |
|---|---|
| Lead / helper | "Leads" / "Helps" |
| Helper's part | "Half of what she would give as lead." |
| Lead not working | "{name} leads but does not work this week. Her helpers stay at half." |
| Close friends | "{a} and {b} are close friends. The work wears them down half as fast." |
| Rivals | "{a} and {b} are rivals. {b} adds nothing while they share this post." |
| New lead | "{name} leads the {building} now." |
| Training needs | "An NPC must lead here and be fit to work before anyone volunteers." |
| Paused | "The recruits wait in the yard. Nobody is there to drill them." |
| Volunteers | "{count} volunteered at the Barracks." |
| New soldiers | "{count} finished training and took the oath." |
| Close the Barracks | "Everyone goes home. {soldiers} soldiers and {recruits} recruits lose their training." |
| Raid, some saved | "A gang attacked the garrison. {dead} died; trained soldiers saved {saved}." |
| Raid, none died | "A gang attacked the garrison and ran into trained soldiers. Nobody died." |

## Not in this plan

Kidnap, rescue and immunity (P7-G), soldiers outside the city, wages for soldiers, NPCs as soldiers, new building types, posts for Mansion residents, effects of the NPC traits that are still marked "not active yet".

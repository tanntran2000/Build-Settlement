# P7-G Crime Chain Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Bandits can take an NPC; the Player sees her slip away, brings her home by force or Money, and treats her before she betrays the city.

**Architecture:** The session gains one record, `camp`. A taken NPC's whole record moves from `npcs` into `camp.held` and back, so no household rule needs an exception. Pure rules live in new `core/src/camp/`; one End Week step in new `simulation/src/camp-week.ts` runs after the household and interaction steps. At home, what is left of the camp is one field on the NPC and a lane of the leader in the NTR record she already has.

**Tech Stack:** TypeScript, Svelte 5, Vite, Vitest, Playwright. No new dependency.

**Spec:** `docs/superpowers/specs/2026-12-30-p7g-crime-chain-design.md` v0.3 on `docs/p7-npc-design`, approved by the owner (Tân) on 2026-12-30, verbatim: "Duyệt spec P7-G".

**Plan approval:** the owner (Tân) approved this plan on 2026-12-30, verbatim: "Duyệt kế hoạch P7-G". The Builder stopped before any code because v0.1 of the spec had the leader's men assault a captive (packet `carry-over/p7g-g1-local/hold-1/` at `c41d53f1` on `docs/codex-handoff`). The owner chose the change the same day, verbatim: "A. Đổi sang ngược đãi"; this plan follows it. The first trial of G1 stopped after two tries on two tests (packet `hold-2/` at `6e251835`); both had wrong set-up data. The owner approved the way on, with the changes of spec v0.3, verbatim: "Duyệt cả gói". Existing tests to change and files outside the lists below need one owner answer per PR (Step 0).

**Branches:** `feat/camp-rules` (G1), `feat/camp-home` (G2), `feat/camp-screens` (G3), each from the latest `main` (`1c407ef5` today).

**Execution:** the T3 Builder on TUF writes the code from this plan, test first. Claude in the cloud writes the briefs, runs the Tester pass and reads every text. Codex Cloud reviews at G4. Tân or dot merges.

## Global Constraints

- UI, commits, PRs and in-game text are in English. No other game is named. All NPCs are adult women (18+).
- **Text:** short, evocative, never graphic. **Nothing sexual happens to a captive,** in rules, state or text. The men's mistreatment is beating, hunger, confinement and hard labour, told in one plain line and never as pleasure. No camp event touches Lust, Arousal, Sex-exp, body parts, their record, their wear or scent. Claude reads every line before a merge.
- LAW-02: core and simulation are pure TypeScript; the UI only dispatches commands.
- LAW-03: one clock. New random streams use `npcLifeRandom(seed, salt)` with salts that start with `camp-`. No existing draw moves, except the choice of a crime event while an NPC with a hold is in the city, or its chance while one has joined.
- LAW-04: a refused command leaves the session byte-identical. An NPC is in `npcs` or in `camp.held`, never both, never neither. Soldiers who are out stay workers of their Barracks and are counted once.
- LAW-06: ruleset `tile-society-24`. A failed upgrade leaves the source text unchanged.
- Every number is TRIAL and lives in data. Validator errors read `<file>#<path>: <rule>`.
- Budgets: a 100-NPC save ≤ 1,048,576 B; End Week median < 50 ms on TUF ("Lấy TUF làm chuẩn") with 100 NPCs, a full camp and three Barracks, and in the cloud not slower than `main`; first download < 250,000 B gzip (239,244 B on TUF today).
- RED before product edits; RED totals are measured. No assertion, expected value, timeout or threshold is loosened.
- Every measurement this plan asks for is taken at the exact final head. Every PR runs AGENTS §6 gates 1–7 and the full `CI=1` smoke there, with evidence in `docs/verification/p7g-g<N>-pr<M>/`.
- **Gate lines are copied word for word into each brief** and ticked one by one before the G5 question; a line that is not met is named in that question.
- Size: each PR up to 2,000 changed lines without fixtures. If a Step 0 shows more, it goes back to the owner with a proposed split.

## Review Focus

1. **She is taken while something of hers is open:** a post she leads, a request, a scene, a confrontation, a pending refusal, a planned NTR event, a renewal notice. Nothing points at an NPC who is not there, the best helper leads, the save loads (G1.2).
2. **There is no bed when she comes home:** her home was replaced or lowered while she was away, or she had joined. She is sold or takes the chosen bed; she never vanishes (G1.4).
3. **Soldiers who are out disappear from their Barracks:** a raid, people leaving the city, closing or replacing it in the same week. The counts add up and nobody dies twice (G1.4).
4. **The leader is gone while calls, a plan or an event wait for him:** all of them end, and nobody is called by a man in a cell (G2.3).
5. **An old save with 100 NPCs, open cards and a full market:** loads as ruleset 24, and with nobody in a Retainers' Hall the next 30 weeks equal `main` (G1.1).

## Decisions

1. **Data.** New `core/src/data/npc-camp.json`, validated in `data/validate.ts`, read as `NPC_CAMP`. Texts in `npc-camp-text.json`.
   ```
   "marker": "TRIAL", "enabled": false,
   "kidnap": { "fromWeek": 12, "waitWeeks": 8, "base": 3, "crimeDivisor": 10, "securityDivisor": 25, "clamp": [1, 10], "takenPercent": 75, "joinedMax": 2, "heldMax": 2 },
   "hold": { "start": 10, "perWeek": 4, "low": [40, 4], "middle": [70, 2] },
   "events": { "court": { "percent": 45, "lane": 6, "hold": 4 },
     "men": { "base": 10, "perWeek": 3, "cap": 35, "hold": 12, "stress": 20, "scarsMax": 3, "scarBeauty": 5, "wornOutWeeks": 2, "bruises": ["hand", "belly", "leg"] },
     "slip": { "percent": 15, "relationshipMin": 60, "hold": -4, "scouting": 1 } },
   "answers": { "word": { "hold": -6, "lane": -2 }, "scoutMax": 3, "ransom": { "moneyMilli": 60000, "stepMilli": 20000, "strength": 3, "fadeWeeks": 4 } },
   "rescue": { "base": 50, "perForce": 4, "perScouting": 10, "soldierWeight": 2, "combatFrom": 50, "combatDivisor": 2, "combatCap": 15, "clamp": [10, 90],
     "strength": { "base": 8, "crimeDivisor": 10, "perJoined": 2 }, "wonLossStep": 25, "wonLossMax": 3, "lostPercent": 50, "leaderTakenPercent": 25 },
   "joined": { "at": 100, "crimeChance": 5, "foil": 5, "backHold": 70, "backTrust": 5, "homeTrust": -15, "salePercent": 50 },
   "home": { "haunted": { "hold": 60, "endBelow": 20, "stress": 3, "consent": -15, "call": 10 },
     "hospital": { "moneyMilli": 12000, "hold": -8, "medicalFrom": 50, "medicalStep": 10 },
     "own": { "talk": -1, "gift": -1, "date": -3, "intimacy": -4, "weekCap": 5 }, "discipline": 3 },
   "call": { "holdMin": 20, "divisor": 5, "lane": 6, "hold": 5 },
   "inside": { "stress": 3 },
   "betrayal": { "holdMin": 40, "divisor": 2, "mansionDivisor": 2, "raidWeight": 2, "deaths": 2, "robberyPercent": 150, "holdAfter": 10 },
   "leader": { "take": { "base": 10, "perScouting": 10, "perForce": 2, "clamp": [5, 60] },
     "execute": { "quietWeeks": 16, "security": 5 }, "jail": { "quietWeeks": 12, "moneyMilli": 2000, "treatment": 3 }, "ransom": { "quietWeeks": 8, "moneyMilli": 50000 } }
   ```
   `bruises` are regions of today's marks; the kind is always `bruise`.
2. **State.** `CharacterLifeSessionState.camp: Camp`, the last key of the session:
   ```
   interface Camp {
     leader: { name: string; week: number } | null; scouting: 0 | 1 | 2 | 3;
     ransoms: number; ransomWeek: number | null; quietUntil: number | null; executed: boolean;
     jailed: { name: string } | null; caught: { name: string } | null; nextPlanWeek: number;
     plan: { npcId: string; week: number; guarded: boolean } | null;
     event: { week: number; kind: 'quiet' | 'court' | 'men' | 'slip'; npcId: string } | null;
     answer: CampAnswer | null; held: CampNpc[] }
   type CampAnswer = { kind: 'word' | 'scout' | 'ransom' } | { kind: 'attack'; guards: number; soldiers: number; npcId: string | null; sell: string[] };
   interface CampNpc { npc: WorldNpc; profile: CharacterProfile; bonds: NpcBond[]; week: number; mistreated: number; joined: boolean }
   ```
   `WorldNpc.raiders: { hold: number; haunted: boolean; homeWeek: number | null; inside: boolean; patient: string | null; healed: number; scars: number; wornOutUntil: number | null } | null` is the last key of an NPC. It is null until she has been in the camp.
   `Camp` also has `call: { npcId: string; week: number } | null` for G2; G1 only validates it (a resident of a Retainers' Hall with `raiders`, this week or the next) and never fills it.
3. **The leader's lane** is a lane `leader` in `npc.ntr.lanes`, so tiers, confrontations and behaviour of today read it. He is no regular, has no row in the Boundaries grid and never comes from a familiar face. Live and Core move by today's `gain` and settle rule.
4. **Leaving and coming home.** `takeNpc(session, npcId): void` and `returnNpc(session, npcId, home): 'home' | 'sold'` in `simulation/src/camp-move.ts` are the only code that moves her.
   - Taking her: post cleared and leads settled, request, notice, scene, planned event and confrontations closed, items to storage by `settleDepartingEquipment`, her bonds and profile kept in `CampNpc`, her row leaves `npcs`, `bonds` and `profiles`.
   - Coming home: the same record, her bonds to NPCs who are still here, at the end of the roster.
   - **Reserved places:** a held NPC who has not joined keeps her bed, room and Mansion role. Every check of beds, rooms and roles reads one list, the residents and the held who have not joined, so nobody can take her place and she always has one to come back to. Who joined has none: without a free bed she is sold.
   - Two held who have not joined are allowed without a proof of the lost attack. A third is refused.
   - The cap of 100 counts `npcs` and everyone held, joined or not.
5. **Roster proof.** `hasAcquisitionRosterProof(city, npcs)` is called with `npcs` and the held NPCs together. The sale of a returned NPC happens at End Week before the new market is drawn, so it needs no departure record and no new save field; the letter tells it.
6. **End Week,** in this order. The opening context, wages, city week and crime of the week use only NPCs in `npcs`; soldiers who are out give no Security, do not defend and cannot die in the raid.
   1. *(G2)* betrayal inside the crime step (decision 10);
   2. after `runInteractionWeek`: the answer (word, scouting, ransom, attack), then the losses;
   3. the announced event and the weekly rise, for those still held;
   4. hold 100: she joins, her bed is free;
   5. the plan of last week: guarded, safe (Mansion, Barracks, gone) or taken with 75 %;
   6. *(G2)* at home: Hospital, Haunted, `healed` and `inside` back to zero;
   7. the next plan, the next event, *(G2)* the next call.
   
   One call of `runCampWeek(session, { week, seed, away }): CampReport | null`. `report.camp` is absent when nothing happened, so an unchanged week has an unchanged report.
7. **Kidnap chance** in percent = clamp(3 + ⌊Crime / 10⌋ − ⌊Security / 25⌋, 1, 10), read after the order step. It needs `enabled`, week ≥ 12 and ≥ `nextPlanWeek`, nobody held who has not joined, fewer than two joined, no quiet gang and at least one resident of a Retainers' Hall without a post in a Barracks. She is drawn evenly. Without a leader one is named first, from the names of the regulars that nobody in the city bears.
8. **Rescue** in percent = clamp(50 + 4 × (force − strength) + 10 × scouting + min(15, ⌊(combat − 50) / 2⌋), 10, 90). Force = guards and recruits + 2 × trained. Strength = 8 + ⌊Crime / 10⌋ + 2 × joined + what is left of ransoms (3 each, one point less every 4 weeks since the last). Won: dead = min(3, ⌊(100 − chance) / 25⌋). Lost: dead = ⌈sent / 2⌉. Both less ⌊trained sent / 4⌋, never below 0, and never more than were sent; guards first, then recruits, then trained, by `trimGarrison`. `rescueFacts(session, answer)` gives chance, losses, the leader's chance and Security without them, for the screen and End Week alike.
9. **Commands,** all Planning only, all-or-nothing, with `expectedRevision`:
   | Command | Refusals besides `STALE_COMMAND`, `INVALID_COMMAND` |
   |---|---|
   | `CAMP_GUARD { npcId }` | `NO_THREAT`, `ALREADY_DONE`, `NO_ACTION_POINTS` |
   | `CAMP_ANSWER { answer }` | `NOBODY_HELD`, `ALREADY_DONE`, `NO_ACTION_POINTS`, `NOT_ENOUGH_MONEY`, `SCOUTED`, `NO_SOLDIERS`, `NPC_BUSY`, `JOINED` (ransom with nobody else held) |
   | *(G2)* `KEEP_INSIDE { npcId }` | `NO_DANGER`, `ALREADY_DONE`, `NO_ACTION_POINTS` |
   | *(G2)* `ADMIT_NPC { npcId, tileId }`, `tileId: null` to discharge | `NO_NEED`, `NO_SHOP`, `HOSPITAL_FULL`, `NOT_ENOUGH_MONEY` |
   | *(G2)* `ANSWER_LEADER { choice }` | `NO_CARD` |
   | *(G2)* `ANSWER_CALL { npcId, answer }` | `NO_CARD`, `NO_ACTION_POINTS` |

   An answer to the camp stands once it is given. While soldiers are out, `SET_WORKERS` below the number sent, `SET_ENABLED` false and `REPLACE` of their Barracks refuse with `SOLDIERS_OUT`. The NPC who leads the attack does no other work that week.
10. **Betrayal (G2).** Dangerous = hold ≥ 40, leader free, not a patient, not kept inside, home since an earlier week. While there is one, the weight of `raid` in the crime draw is doubled. In a raid or robbery each dangerous NPC, in id order, betrays with hold / 2 % (Mansion hold / 4) until one does. Raid: dead = 2 × the number for its severity, no lives saved. Robbery: 150 % of the loss, never more than the stock. The stream is `camp-betray:<week>:<npcId>`.
11. **Calls (G2)** live in `camp.call`, planned after the NTR step and only if it planned nothing for her. They never use today's `encounter`: no venue scene, Peek, print, wear, Lust or Arousal. `ANSWER_CALL { npcId, answer: 'stop' | 'follow' }` costs 1 action point; `follow` opens today's confrontation for the lane `leader`. A meeting that happened gives Live +6 and hold +5. No NTR rule of today ever plans an encounter for the lane `leader`.
12. **Treatment (G2).** Accepted Talk, Gift, Date and Intimacy lower the hold at once, at most 5 a week together, counted in `healed`. A patient cannot be posted, dated or be intimate, keeps her bed and pays no post; one patient for each level of an operating Hospital. The Hospital needs no NPC; one in the lead makes it faster. A week the Purse cannot pay treats nobody and the letter says so.
13. **No Force in treatment (G2).** While `raiders.hold` is above 0 the Force option is refused with `NOT_OFFERED`, and the screen names the reason before the press.
14. **Switched off.** While `enabled` is false End Week plans no kidnap. Everything else runs, so tests and the prepared guard bot start from a camp built in a fixture. G3 sets it to true.
15. **Scars** are never written into `life.beauty`. `npcBeauty(npc)` = max(0, `life.beauty` − 5 × scars) is the one function that the price, the date and the sheet read. A worn out NPC counts as not working, by the same test as an exhausted one, and keeps her post.
16. **Upgrade 23 → 24.** `camp` empty, `raiders` null for each NPC. A v23 save that carries either is refused and its text stays.

## Files

| PR | New | Changed |
|---|---|---|
| G1 | `core/src/camp/{types,catalog,rules,invariants}.ts`, `core/src/data/npc-camp.json`, `npc-camp-text.json`, `simulation/src/{camp-move,camp-week,camp-command}.ts`, `persistence/src/upgrade-v23.ts` | core: `data/validate.ts`, `index.ts`, `world/npc.ts`, `character/validate.ts`, `ntr/{types,invariants}.ts`, `trial/{crime,society}.ts`; simulation: `character-life-command.ts`, `character-life-observation.ts`, `crime-week.ts`, `order-week.ts`, `npc-acquisition.ts`, `world-npc.ts`, `tile-trial-apply.ts`, `index.ts`; persistence: `character-life-save.ts`, `session-records.ts` |
| G2 | `simulation/src/camp-home.ts` | `camp/*`, `camp-week.ts`, `camp-command.ts`, `crime-week.ts`, `npc-interaction-command.ts`, `npc-ntr-week.ts`, `npc-life-week.ts`, `order-week.ts`, `core/src/interaction/*` (consent) |
| G3 | `ui/src/{CampPanel,RescuePanel,LeaderCard,NpcRecovery}.svelte`, `camp-view.ts`, `camp-text.json` | `npc-camp.json` (`enabled`), `CharacterLifeCity.svelte`, `NpcSheet.svelte`, `NpcActionsPanel.svelte`, `npc-ntr-view.ts`, `report-letters.ts` |

Step 0 of each PR confirms this list or names what is missing.

## PR G1: taken, held, rescued

- [ ] **Step 0.** A local trial of the whole PR on TUF, nothing pushed. Packet: files, every existing test that must change and why, size, measured End Week and download. Claude repeats it in the cloud and asks the owner once.

### Task G1.1: state, data, upgrade
**Produces:** `NPC_CAMP`, `emptyCamp()`, `isCamp(raw, city, npcs)`, ruleset 24.
- [ ] RED: a v23 save with 100 NPCs loads with `camp` = `emptyCamp()` and `raiders` null; a v23 save with an own `camp` is refused and its text stays; an NPC in both lists, three held who have not joined, scouting 4, more soldiers sent than the Barracks has, and a held NPC without a profile are each refused; 30 weeks without anyone in a Retainers' Hall equal `main`.
- [ ] GREEN, run, commit.

### Task G1.2: she is taken
**Produces:** `kidnapPercent(crime, security)`, `planKidnap`, `takeNpc`, `CAMP_GUARD`.
- [ ] RED: `kidnapPercent(20, 40)` is 4, `(0, 100)` is 1, `(100, 0)` is 10; guarded, moved to the Mansion or posted in the Barracks she stays; taken, her post has the best helper as lead, her items are in storage, her bed is counted, her wage is not paid; each open card of Review Focus 1 is closed; nobody is planned while the gang is quiet, before week 12, or while `enabled` is false.
- [ ] GREEN, run, commit.

### Task G1.3: a week in the camp
**Produces:** `holdRise(relationship)`, `runCampWeek`, `CAMP_ANSWER` for word and scout.
- [ ] RED: `holdRise(39)` is 8, `(40)` is 6, `(70)` is 4; word takes 6 from the hold and 2 from the lane, never below Core; a week of `men` gives hold 12, Stress 20 and one bruise and one scar, the fourth adds no scar; no camp event changes Lust, Arousal, Sex-exp, any body part or its record; three scars take 15 from Beauty in her price and on her sheet; `slip` only from a relationship of 60; the event that runs is the one announced a week before; at hold 100 she has joined and her bed is free; with one joined the chance of a crime event is 5 points higher.
- [ ] GREEN, run, commit.

### Task G1.4: the rescue and the ransom
**Produces:** `rescueFacts(session, answer)`, `returnNpc`, `CAMP_ANSWER` for ransom and attack.
- [ ] RED: at Crime 20, 4 guards give 26 %, 4 trained 42 %, 8 trained 74 %, at Crime 60 with three scoutings 40, 56 and 88 %; combat 80 adds 15; won at 74 % costs 1 less the lives saved; lost with 8 sent costs 4 less 2; the workers, garrison, workforce and population add up after both; soldiers who are out do not count in Security or in a raid of that week; a lost attack sets scouting to 0; the NPC who led comes home with Stress 100 or is held; after a ransom she is home with her hold and strength is 3 higher, 4 weeks later 2; who had joined comes back with Trust 5, hold 70 and a relationship from the start; without a bed she is sold for half; mistreated once, she works again in her third week at home and not before; `SOLDIERS_OUT` for the three city commands.
- [ ] GREEN, run, commit.

### Task G1.5: bot and proof
- [ ] The guard bot knows `CAMP_GUARD` and `CAMP_ANSWER`; `GUARD_BOT_CAMP=1` starts with a held NPC, a Barracks and `enabled` true. The ordinary bot keeps every draw.
- [ ] **Before G5, at the exact final head:** ordinary bot 500 seeds × 2 difficulties × 104 weeks; camp bot 500 seeds × 2 × 104 weeks; sameness 40 seeds × 30 weeks against `main`; End Week on TUF and in the cloud against `main`; save size; first download.

### Clarifications after G1 Step 0

**Approval:** the owner (Tân), 2026-12-30, verbatim: "Duyệt file và test G1". It covers the files of `carry-over/p7g-g1-local/step-0/files.tsv` (mailbox `5e88793e`), every change of an existing test in `changed-assertions.md` there, the texts below, one PR of about 2,300 changed lines instead of 2,000, and points 1 to 7.

1. **One PR.** G1 is not split. A first half would take NPCs with no way to bring them back.
2. **First download.** The trial left 90 B below the limit. The rules of `core/src/data/validate.ts` ship with the game although only the build reads them. `"sideEffects": false` in the `package.json` of core, simulation, persistence and content lets the bundler drop them: 249,918 → 247,982 B in the cloud, with 6,846 unit tests and the full smoke of 777 green. No code moves.
3. **G2 starts by making room.** `CharacterProfile` (about 7,000 B) and `PotionPanel` (about 3,100 B) become panels that load when they are opened, as the others do. G2 Step 0 names the tests this touches.
4. **Worn out** is one function, `isWornOut(npc, week)`, in `core/src/camp/`, read by every place that asks today.
5. **The NPC who leads an attack** does no post or Mansion work that week. Her ordinary weekly life runs, with the Stress of a working week.
6. **Money** was measured in a town whose workers were first released to fit today's workforce rule. Levy 10 % brings about 6.4 Money a week, 20 % about 11.3. The first ransom (60) needs 4 to 5 weeks; the Hospital (12 a week) costs more than either Levy brings. The numbers stay TRIAL.
7. **Guard bot:** the lane `leader` is allowed only for an NPC with `raiders`.

8. **Lockfile.** The required CI of #172 stopped at `npm audit`: GHSA-p9q2-3w37-w9wr, moderate, `minimatch` 11.0.0 to 11.0.24, a development dependency of ESLint that `main` has too. Owner (Tân), 2026-12-30, verbatim: "Cho cập nhật minimatch trong PR #172". Only `package-lock.json` changes: `minimatch` 11.0.25, `@isaacs/nonrecursive-glob-match` 1.1.13, `brace-expansion` 5.1.6.

9. **Fix-1 after the review TASK-73** (FAIL, eight findings, all correct). In the scope of G1; no number, text or approved expectation changes. How the open cases are decided:
   - What she wears goes to storage only when all of it fits. Otherwise it stays with her, as `items.equipped` of a captive, and comes home with her. If she is sold, the rule for a departing NPC applies. Nobody can take it off her while she is away.
   - The attack is fought with the chance the Player was shown: strength, force and losses come from the opening of End Week, not from the Crime of the new week.
   - An NPC with an open renewal notice, or a servant in the last week of her contract, cannot lead (`NPC_BUSY`).
   - An unposted leader has the Stress of a working week too (point 5).
   - A captive always has the lane `leader`; an NPC without `raiders` never has it. Dates in the future, an answer without its action point in the log and a sale of someone who has not joined are refused in a save.
   - Found by the Orchestrator at `b4637d67`: a captive who has joined holds no bed, so the Mansion check never saw her room, role and training, and no check saw a captive's age. A wrong value loaded and stopped End Week on her return. The row of every captive is now checked for them.
   - The test of the camp bot over twenty weeks gets the time limit of its sibling in `guard-bot.test.ts`, 20 seconds. It takes over 5 on a busy machine. What it checks stays the same.
   - That a ransom was paid cannot be proved from a save without a new field. It stays as it is: whoever edits a save can edit the Purse as easily.

10. **Fix-2 after the review TASK-74** (FAIL at `fc744c53`: one new finding and a rest of finding 7), a HOLD under AGENTS §4. Owner (Tân), 2026-12-30, verbatim: "Cho sửa lượt 3 G1", for these four faults in six product files and one test file. No rule, number or text changes.
   - **Names (P1).** A woman met in the city may get no name of a captive, joined or not. A save where a known woman has such a name is refused, from a file and from the store.
   - **The week of the log (P2, rest of 7).** A guard, word or scout, in the answer, in the plan or only in the action log, needs a log of the city week. The old allowance for a log of another week stays for saves without camp actions.
   - **Her bed in the Master Suite** (found by the Orchestrator). A captive who has not joined comes back to her own room whatever role the others there have, also when her role ended with her contract. The plan promises her the bed; the code gave it only when nobody shared her role. Who joined gets no bed in the Suite.
   - **No boundary for the leader** (found by the Orchestrator). `NTR_BOUNDARY` on his lane is `UNKNOWN_LANE`, not an execution error. In G2 the same holds for the answer `allow` to a confrontation about him.

11. **Fix-3 after the review TASK-75** (FAIL at `9b7267f2`: both findings of TASK-74 closed, two others), a HOLD under AGENTS §4. Owner (Tân), 2026-12-30, verbatim: "Cho sửa lượt 4 G1", for these two faults in four product files and one new test file. No rule, number or text changes.
   - **Bonds of residents and captives together (P1).** The bonds in the city and those carried by all captives must be one valid list: no pair twice, no second lover, no more bonds than the rule allows. A save that breaks this is refused, from a file and from the store. Bonds with somebody who left stay as they were.
   - **An open refusal comes first (P2).** Guard, word and scout cost an action point, so with a refusal still open they answer `REFUSAL_OPEN`, as the other actions do. Ransom and attack cost none and do not wait.

12. **Fix-4 after the review TASK-76, and the bar for the reviews of PR #172** (FAIL at `741ece32`: both findings of TASK-75 closed, three others, all only in edited saves), a HOLD under AGENTS §4. Owner (Tân), 2026-12-30, verbatim: "Sửa lượt 5 và đặt mốc". Three product files and one new test file. No rule, number or text changes.
   - **No event at her door (P1).** Her capture ends it, so a held row with a `doorstep` is refused.
   - **No warning beside a captive (P2).** The camp plans nobody while it holds one who has not joined, or while the places of those who joined are full. A save with such a plan is refused. The camp also looks at its limit again before it takes anybody.
   - **The log of this week (P2).** Guard, word and scout answer `STALE_COMMAND` when the action log is of another week, as going out does. Ransom and attack write no entry and do not ask for it.
   - **The bar, from the next review of this PR on.** The owner chose it from this offer, verbatim: "**Vẫn chặn merge:** lỗi gặp được khi chơi bình thường, hoặc lỗi làm mất hay hỏng save." and "**Ghi lại để sửa sau, không chặn:** lỗi chỉ xảy ra khi sửa tay file save và không làm mất save gốc." In English: a fault that ordinary play can reach, or that loses or damages a save, blocks the merge. A fault that needs a save edited by hand and loses no original save is written down for later work and does not block. It is for PR #172 only. LAW-06 stands.

**Texts of G1** (`npc-camp-text.json`), besides the two in the spec: the table in `step-0/texts.md`, with its two later wordings: sold "{name} was sold at half her value.", nextMen "His men plan a day of hard labour for {name} next week.". `guardedMissing` reads "She had already left. Nobody was taken."

## PR G2: home again

- [ ] **Step 0** as in G1.

### Task G2.1: two treatments
- [ ] RED: Talk, Gift, Date and an agreed Intimacy take 1, 1, 3 and 4 from the hold, 5 a week at most; a refusal heals nothing; Force is refused while her hold is above 0; Discipline adds 3; a Hospital takes 8, with medical 80 in the lead 11; a level 2 Hospital has two places; without Money nobody is treated and nothing is paid; a patient has no post bonus and refuses Date and Intimacy; Haunted ends below 20; surgery on a scar costs today's price, removes one and gives back 5 Beauty.
### Task G2.2: calls and betrayal
- [ ] RED: a call is announced one week before, can be stopped, or followed and confronted; it changes no Lust, Arousal, body record, print or scent; none in the Mansion, for a patient, for one kept inside or without a leader; no betrayal in her first week home or without a letter before it; a serious raid with a betrayal kills 4 where 2 died and saves nobody; a robbery takes 150 %; without a dangerous NPC every crime draw equals `main`.
### Task G2.3: the leader
- [ ] RED: the chance is 10 + 10 × scouting + 2 × (force − strength) between 5 and 60; the three answers give 16, 12 and 8 quiet weeks and their effects; caught or jailed he calls nobody and plans nothing; after the quiet weeks a new leader has a new name, the ransomed one the old; an open card at End Week keeps him in the cells and changes nothing.
### Task G2.4: bot and proof
- [ ] The same gate list as G1.5, with the new commands and a prepared start with two NPCs at home with a hold. Also: 200 recoveries played by the bot rules with and without the Hospital; the share of betrayals in a raid is reported beside the model of the spec (8 to 29 %).

### Clarifications after G2 Step 0

**Approval:** the owner (Tân), 2026-12-31, verbatim: "Duyệt file và test G2". It covers the 49 files of `carry-over/p7g-g2-local/step-0/measurements/files.tsv` (mailbox `d3a367e0`), 35 of them outside the table above; the new set-up of three existing tests, one of them with the call window `[2,3]`/`4` instead of `[1,2]`/`3`; the texts; points 1 to 7; one PR of about 1,200 changed lines.

1. **The leader's card must be answered before End Week.** End Week is refused with `CARD_PENDING`, "Decide what happens to the bandit leader first.", after a crisis card and a robbery and never in a fallen city. This replaces the line "an open card at End Week keeps him in the cells and changes nothing" of Task G2.3: whoever never answered had a quiet gang for ever, free of charge. The screen names the reason in G3.
2. **Discipline** raises the hold by 3 only while it is above 0. A recovered NPC stays recovered.
3. **Patients:** a patient keeps her post reserved, without its bonus. When the Purse cannot pay for all patients, nobody is treated and nothing is paid that week; they stay admitted. A jail that cannot be paid gives no bonus that week.
4. **Execute:** +5 on the Security the city moves toward while the gang is quiet; it does not add up week by week. The executed man's name stays in `camp.leader` until his successor comes, so no new save field is needed.
5. **After Let her go** the Player can still follow her call and confront the leader. The answer `allow` about him is `UNKNOWN_LANE`.
6. **Hold 100 at home:** taken again she joins at once if the gang has a place, else her hold is 99.
7. **Corrections of the trial** (Tester check, mailbox `reviews/P7G-G2-step0-tester.md`): a resting Hospital lead does not treat; a Hospital that did not operate, and a patient who had to leave it, get a line; Keep her inside does not touch the outside route, so her consent and the plans of the following week stay as they are today; an admission refused for training or for leading the attack names that reason; patients are ordered by id with `<`. New lines: "The Hospital did not operate this week. Nobody was treated.", "{name} had to leave the Hospital.", "She is training or leading the attack this week."
8. **Set-up of a fourth existing test.** `camp-sale-markets.test.ts` leaves the leader's card open over End Week; with point 1 it answers `execute` first. Its assertions stay. The Orchestrator decided this as a set-up change that follows from point 1.
9. **Numbers stay.** With Crime held, the share of recoveries with a betrayal in a raid is 7 % at Crime 20 and 21 % at Crime 60 (model 14 and 29 %) with the Player's own time, and 45 and 79 % after 30 weeks without treatment. Looked at again after the owner has played. A patient cannot betray, so the model's 8 and 17 % for the Hospital are void.
10. **Not in G2:** an edited `cohorts[].id` that loads and stops End Week is on `main` too; its own task. G3 starts with about 360 B below 249,000 and makes room first.
11. **Fix-1 after TASK-78** (FAIL, eight findings, all reproduced; `reviews/TASK-78.md`). The owner (Tân), 2026-12-31, verbatim: "Duyệt sửa G2 và đặt mốc". It covers:
    - the correction of all eight findings, the three that need an edited save included;
    - two more product files: `packages/simulation/src/npc-lipstick-command.ts` (an away scene never picks the leader; `main` has the fault too) and `packages/ui/src/npc-ntr-view.ts` (a card of the leader);
    - two texts: a card of the leader reads "Meeting" instead of "Harassment", and `hospitalIdle` becomes "{name}'s Hospital did not operate this week. She was not treated.", one line for each patient (this replaces the line of point 7);
    - **the review bar for PR #174, as for PR #172:** a finding blocks when ordinary play can reach it or when it loses or damages a save. A finding that needs a save edited by hand and loses no original save is written down for later.

    A discharge is kept in her recent history and repeated in the next letter, so no new save field is needed. First download of the trial: 249,021 B (limit 250,000 B).

12. **Fix-2 after TASK-79** (FAIL, three blocking findings, all reproduced; `reviews/TASK-79.md`). The discharge line failed review twice, so the Orchestrator stopped under AGENTS §4 and asked. The owner (Tân), 2026-12-31, verbatim: "Cho sửa lượt 2 G2". It covers:
    - **a Hospital that closes no longer sends its patient home at once.** She stays a patient, with every limit of one, until End Week. End Week lets her go before the camp acts, writes "{name} had to leave the Hospital." once, and only then may she be taken. A Hospital that is open and staffed again before End Week keeps and treats her. This replaces the last paragraph of point 11: nothing is kept in her history;
    - a patient who is released in Planning gets no line, because she was not discharged;
    - admission after a scene that was answered this week; only an open scene blocks it;
    - the approved test "a Hospital closure discharges her" becomes "keeps her until End Week", the discharge tests of fix-1 are replaced, and tests for the three findings are added. No new file and no text change.

    **For later** (edited saves, no original save lost): an attack leader with `life.working` false loads (also on `main`); `inside` reset by hand allows a second paid Keep her inside; `healed` lowered by hand passes the weekly cap; `patient` set by hand to a tile that cannot hold a Hospital hides her from a betrayal for one week; `letGo` set by hand while a scene is unanswered stops the answer Follow (also on `main`).

## PR G3: the screens

- [ ] **Step 0** as in G1, with every text in a table for Claude to read.

### Task G3.1: camp panel and rescue screen
- [ ] RED (browser): each answer shows cost and result before the press and its reason when blocked; the chance on screen equals `rescueFacts`; keyboard and 375 px.
### Task G3.2: her sheet and the cards
- [ ] RED (browser): hold, Haunted, weeks left, the chance of a call and of a betrayal; Keep her inside, Admit, Guard; leader's card; every figure equals the End Week that follows.
### Task G3.3: letters
- [ ] RED: one letter for each step of spec §13; the line for `men` is one of the fixed plain lines about beating, hunger, confinement or labour.
### Task G3.4: switch on
- [ ] `enabled` true. The ordinary guard bot, balance and sameness runs are read anew: weeks before the first kidnap equal `main`.
- [ ] **Before G5, at the exact final head:** the gate list of G1.5; Claude plays a whole chain by hand in the browser (warned, taken, scouted, rescued, treated, called, leader taken) at desktop and 375 px.

## Not in this plan

Journeys on the outside map, a Black Market, several gangs, murder of NPCs, pictures.

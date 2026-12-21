# P7-E NTR Route Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** NPCs who live outside the Mansion and are close to the Player can be pulled toward named men of the city through harassment and encounters, tracked per man as Live/Core lanes, warned a week ahead, answered by Intervene/Watch, Confrontation, a Boundaries grid or Let her go, and recorded on a new Body history tab.

**Architecture:**
- **Data and state (E1):** one new data file `npc-ntr.json`; each NPC gets `ntr` and `body` (new last keys of `WorldNpc`); the Brothel becomes a buildable building. E1 defines the full v18 shape, so the ruleset moves once (17 → 18) with `upgrade-v17.ts`, and v14–v16 chain through it.
- **End Week (E2):** a new step `runNtrStep` inside `runInteractionWeek`, after the P7-D bond and arc steps, in spec §12 order; absences and the distracted cut read `ntr` where the post bonus is built.
- **Commands (E3):** `NTR_CHOOSE`, `NTR_CONFRONT`, `NTR_BOUNDARY`, `NTR_LET_GO`; the Corrupted and let-go rules hook into the existing consent, request, neglect and arc code; Date gains the Brothel venue.
- **UI (E4):** an "Outside" block on the NPC sheet, a Boundaries grid, a Body history tab, report lines and the Brothel in the build menu.

**Tech Stack:** TypeScript, Svelte 5, Vite, Vitest, Playwright, IndexedDB (DATA-01). No new dependencies.

**Spec:** `docs/superpowers/specs/2026-12-17-p7e-ntr-route-design.md` v0.5 on `docs/p7-npc-design` at `a005eb2`, G1 approved by Tân, 2026-12-17, verbatim: "Duyệt P7-E". Direction: `2026-11-17-p7-npc-direction.md` v0.5.

**Plan approval:** the owner (Tân) approved this plan on 2026-12-17, verbatim: "Duyệt plan, giao E1 (Recommended)". This includes the plan's own calls (Decisions 1–13, including 12 style from existing preference/flaw and 13 Brothel in E1, the one ruleset bump 17 → 18 in E1, the per-PR allowlist and Review Focus 1–5).

**Base:** `main` `d363679` (MAINT-01 #140).

---

## Global Constraints

- **LAW-02:** core and simulation stay pure TypeScript; the UI reads state and dispatches commands only.
- **LAW-03:** every draw uses `npcLifeRandom(worldSeed, <salt>)` with the salts in Decision 4; no existing stream changes; reload between commands gives the same next result; End Week for 100 NPCs stays under 50 ms per tick. A save with no NPC on the route gives byte-identical End Week results to `main` apart from the new keys.
- **LAW-04:** a refused or invalid command changes nothing; every stat and lane value is an integer in [0, 100]; the Decision 3 invariants hold after every command and every End Week.
- **LAW-06:** ruleset `tile-society-18`; a v17 save upgrades through `upgrade-v17.ts` with the Decision 5 defaults and no other change; v14–v16 saves chain through it in every load path that upgrades today; older checkpoints keep their current refusal.
- **Data:** every number TRIAL and in `npc-ntr.json` (Brothel cost in `buildings.json`), none in code; validator errors `npc-ntr.json#<path>: <rule>`; JSON imports use `with { type: 'json' }`.
- **Copy:** English only, ledger style, short and non-graphic; act labels short and clinical; public text never names other games; tiers have text labels, never colour alone.
- **UI:** PC first; e2e at 1280 and 1600; existing 320/375 tests keep passing; every new control has a keyboard path and a disabled reason; first download stays under 200,000 B gzip (new UI goes in the lazy NPC sheet and report chunks); the E09 focus-ring audit covers every new button.
- **Tests:** RED before product edits (Claude dry-runs RED at the base); no assertion, value, timeout or threshold loosened; a new per-test timeout is an owner decision.
- **Step 0:** every PR starts with a read-only preflight HOLD listing every existing test, fixture, pin, literal or file outside the allowlist it changes, file:line before → after, each line pinned with `git show origin/main:<file> | sed -n`.
- **Gates** at the exact head on a quiet machine: `git diff --check origin/main...HEAD`, lint, typecheck, `check:architecture`, `test:architecture`, `npm test`, build; then `CI=1 npm run test:smoke` in the same shell. Builder runs tests only through `_shared/haven-run.cjs`.
- **Evidence (AGENTS.md §6):** `docs/verification/p7e-e<N>-pr<M>/`; `SHA256SUMS.txt` covers every file except itself.
- **Merge:** rebase each PR onto the latest main and re-run gates and smoke at the rebased head before G5. Only dot or Tân merges.

## Decisions

1. **Data** `packages/core/src/data/npc-ntr.json`, validated by `validateNpcNtr` in `data/validate.ts`, exported as `NPC_NTR` from `core/src/ntr/catalog.ts`. Percent values are integers; a chance is drawn as `draw < percent / 100`.
   ```
   { "marker": "TRIAL",
     "gate": { "bondMin": 40 },
     "tiers": { "curious": 25, "willing": 50, "corrupted": 75 },
     "coreSharePercent": 25, "settlePerWeek": 2,
     "neglectThresholds": { "veryClose": [80, 4], "close": [60, 6], "warm": [40, 10] },
     "plan": { "tierPercent": { "pure": 10, "curious": 20, "willing": 30, "corrupted": 45 },
               "perNeglectWeekPercent": 3, "corruptionDivisor": 10, "arousalDivisor": 20, "capPercent": 70,
               "encounterPercent": { "pure": 0, "curious": 50, "willing": 70, "corrupted": 85 }, "laneWeightBonus": 10 },
     "regulars": { "max": 3, "familiarFacePercent": 30,
                   "classWeights": { "tavern": { "merchants": 3, "luminaries": 3, "free": 1, "makers": 1, "bound": 1 },
                                     "brothel": { "makers": 3, "bound": 3, "free": 1, "merchants": 1, "luminaries": 1 },
                                     "slum":    { "makers": 3, "bound": 3, "free": 1, "merchants": 1, "luminaries": 1 } },
                   "names": ["Aldric", "Bram", "Corwin", "Dagny", "Edric", "Fenn", "Garrett", "Halvard", "Ivo", "Jory",
                             "Kester", "Lorne", "Merrick", "Niall", "Osric", "Pell", "Quill", "Roald", "Sten", "Tobin"] },
     "intervene": { "basePercent": 70, "perTierPercent": 15, "trustDivisor": 5, "clamp": [10, 90], "successLive": -5 },
     "outcomes": { "harassment": { "live": 4, "neglectLive": 2, "pureStress": 3, "arousal": 10 },
                   "encounter":  { "live": 6, "sexExp": [5, 10], "lightShame": 5, "darkCorruption": 1, "cityCorruptionCapPerWeek": 3 } },
     "tierBehaviour": { "curious":   { "consent": -5,  "affectionPerWeek": -1, "respectPerWeek": 0 },
                        "willing":   { "consent": -10, "affectionPerWeek": -1, "respectPerWeek": 0, "jealousyPercent": 50 },
                        "corrupted": { "consent": -20, "refusePercent": 25, "affectionPerWeek": -2, "respectPerWeek": -1, "skipPercent": 25 } },
     "letGo": { "skipPercent": 35, "distractedBonusPercent": 70 },
     "style": { "publicMin": 50,
                "preference": { "novelty": 15, "roleplay": 10, "privacy": -20, "tenderness": -10 },
                "flaw": { "proud": -10, "impatient": 5, "greedy": 5, "jealous": 0, "lazy": 0 },
                "coverPercent": 20, "showOff": { "joy": 10, "stress": -10 } },
     "gossip": { "closenessMin": 60, "percent": 25 },
     "pleas": [10, 7, 5, 3], "confrontationsMax": 5,
     "venues": ["tavern", "brothel", "slum"],
     "body": { "parts": { "hand": ["handjob"], "mouth": ["kissing", "oral", "swallow"], "breast": ["groped", "breastPlay"],
                          "vagina": ["groped", "fingering", "sex", "creampie"], "ass": ["groped", "anal"] },
               "intimacyAct": { "hand": "handjob", "mouth": "oral", "breast": "breastPlay", "vagina": "sex", "ass": "anal" },
               "harassmentParts": { "mouth": "kissing", "breast": "groped", "vagina": "groped", "ass": "groped" },
               "extras": { "mouth": ["swallow", 30], "vagina": ["creampie", 30] },
               "labels": { "handjob": "Handjob", "kissing": "Kissing", "oral": "Oral", "swallow": "Swallow", "groped": "Groped",
                           "breastPlay": "Breast play", "fingering": "Fingering", "sex": "Sex", "creampie": "Creampie", "anal": "Anal",
                           "earlier": "Earlier" } },
     "text": { "warning": { "harassment": "Someone keeps lingering near {name} at the {venue}.", "encounter": "{name} seems restless about the {venue}." },
               "excuse": ["{name} said she was helping at the {venue} late.", "{name} said she lost track of time.", "{name} said a friend needed her."],
               "event": { "harassment": "A man bothered {name} at the {venue}.", "encounter": "{name} spent the night with {man} at the {venue}." },
               "tierUp": { "curious": "{name}: \"Some of the men here look at me differently now.\"",
                           "willing": "{name}: \"I don't need you to wait up for me.\"",
                           "corrupted": "{name}: \"You were never there. They were.\"" },
               "stranger": "a stranger", "letGo": "{name} is no longer yours to keep. She goes where she likes." } }
   ```
   `bondMin` reads the integer mean of `relationshipToPlayer.affection` and `.attraction`. Lanes are ordered `strangers`, `r1`, `r2`, `r3`. `venue` "slum" means any Slum-ring tile. The style preference and flaw values replace spec call 6 (Decision 12).
2. **Types** in `core/src/ntr/types.ts`:
   ```
   type LaneId = 'strangers' | 'r1' | 'r2' | 'r3';
   type NtrTier = 'pure' | 'curious' | 'willing' | 'corrupted';
   type NtrEventKind = 'harassment' | 'encounter';
   type NtrVenue = 'post' | 'tavern' | 'brothel' | 'slum';
   interface NtrLane { id: LaneId; live: number; core: number }
   interface NtrRegular { id: Exclude<LaneId, 'strangers'>; name: string; socialClass: 'free' | 'makers' | 'luminaries' | 'merchants' | 'bound' }
   interface NtrPlanned { week: number; kind: NtrEventKind; laneId: LaneId; venue: NtrVenue; part: SexPart; absent: boolean }
   interface NtrConfrontation { id: string; laneId: LaneId; kind: NtrEventKind; week: number }
   interface NpcNtr {
     lanes: NtrLane[]; regulars: NtrRegular[]; sharing: { live: number; core: number }; pleas: number;
     planned: NtrPlanned | null; choice: 'intervene' | 'watch' | null; discovered: LaneId[];
     confrontations: NtrConfrontation[]; letGo: boolean; boundaries: Partial<Record<LaneId, { harassment: boolean; encounter: boolean }>>;
     lastTier: NtrTier }
   type NpcBody = Partial<Record<string, Partial<Record<string, Partial<Record<string, number>>>>>>; // part → act → partner → count
   ```
   `WorldNpc` gains `ntr: NpcNtr; body: NpcBody` after `secret`. Partner keys are `player`, `strangers`, `r1`–`r3`. `planned.absent` is true when she will miss work that week (an encounter, a Corrupted skip or a let-go skip). `discovered` lists lanes whose stage the Player has seen.
3. **Invariants** in `core/src/ntr/invariants.ts` (`isNpcNtr(raw, week)`, `isNpcBody(raw)`), wired into `validNpcList`: lanes ordered, `strangers` always present, one lane per regular and none without; `live ≥ core`; all values integers 0–100; `regulars.length ≤ 3`; `planned` only with `week` = current week + 1 or current week, only for an NPC outside the Mansion; `choice` only with `planned`; `confrontations.length ≤ 5`, each for an existing lane; `letGo` only when some lane's Core ≥ `tiers.corrupted` or Live ≥ it — checked at command time, stored as boolean; `boundaries` keys are existing lanes; `body` parts and acts are keys of `body.parts` plus `earlier`, partner keys known, counts positive safe integers.
4. **Seeded salts:** plan `ntr-plan:<week>:<npcId>`; regular draw `ntr-regular:<week>:<npcId>`; intervene `ntr-intervene:<week>:<npcId>`; cover `ntr-cover:<week>:<npcId>`; gossip `ntr-gossip:<week>:<npcId>`; refusal `ntr-refuse:<week>:<npcId>:<seq>`; skip `ntr-skip:<week>:<npcId>`; body extras `ntr-extra:<week>:<npcId>`; excuse pick `ntr-excuse:<week>:<npcId>`.
5. **Ruleset and upgrade (E1).** `tile-society-17` → `18` in `trial/society.ts`, `data/tuning.json`, `data/validate.ts`. New `persistence/src/upgrade-v17.ts` shaped like `upgrade-v16.ts`: each NPC gets `ntr` = `{ lanes: [{ id: 'strangers', live: 0, core: 0 }], regulars: [], sharing: { live: 0, core: 0 }, pleas: 0, planned: null, choice: null, discovered: [], confrontations: [], letGo: false, boundaries: {}, lastTier: 'pure' }` and `body` built from her counters: for each part with `sex.<part>.outsider` > 0, `body[part].earlier.strangers` = that count; for each part with `sex.<part>.player` > 0 (if present), `body[part].earlier.player` = that count; the counters stay. `generateNpc` gives new NPCs the same `ntr` and `body` from their generated counters. The Brothel: a full building definition in `buildings.json` (name "Brothel", operation "society", terrain town, maxLevel 1, maxWorkers 0, cost gold 8000 / wood 4000 / iron 2000, upkeep 1500 milli) and `reserved: false` in its tier entry; the `brothel` entry leaves `reservedNames` in `ui/src/society-view.ts`.
6. **End Week (E2)** inside `runInteractionWeek`, after the P7-D arc and secret steps and before lock clearing, NPC id order: (a) gate (spec §4); (b) resolve this week's `planned` with `choice` (spec §7, §7.1, §9.1); (c) gossip (§9.2); (d) tier behaviour and settling (§8, §5.2), tier-up lines; (e) plan next week (§6), including Corrupted and let-go skips into `planned.absent`. The post bonus code (`trial/items.ts:192`, `simulation/workshop-operation.ts:15`) skips an NPC whose `planned.week` = this week and `absent`, and scales a let-go NPC's skills by `distractedBonusPercent` / 100 (rounded down) when she works.
7. **Report.** `InteractionReport` gains optional `ntr: { npcId: string; line: 'warning' | 'excuse' | 'event' | 'tierUp' | 'confrontation' | 'letGo'; text: string }[]`, omitted when empty, so weeks without NTR keep their bytes.
8. **Commands (E3)** in new `simulation/src/npc-ntr-command.ts`, routed by `character-life-command.ts`, with `expectedRevision`:
   - `NTR_CHOOSE { npcId, choice: 'intervene' | 'watch' }` — 1 action point; codes `UNKNOWN_NPC`, `NO_EVENT`, `ALREADY_CHOSEN`, `NO_ACTION_POINTS`, `LET_GO`, `STALE_COMMAND`.
   - `NTR_CONFRONT { npcId, confrontationId, answer: 'plead' | 'allow' }` — no point; `plead` lowers that lane's Live by `pleas[min(pleas, 3)]` (floor Core) and `pleas` +1; `allow` sets that lane × kind allowed; codes `UNKNOWN_NPC`, `NO_CONFRONTATION`, `STALE_COMMAND`.
   - `NTR_BOUNDARY { npcId, laneId, kind, allowed }` — no point; refused `PENDING` while a P7-C refusal or notice is open; `UNKNOWN_LANE`, `LET_GO`.
   - `NTR_LET_GO { npcId }` — no point; `NOT_CORRUPTED` when no lane Live ≥ 75; `ALREADY_LET_GO`; clears confrontations and choice.
   - `NPC_ACTION` date gains optional `venue: 'tavern' | 'brothel'` (default tavern); brothel needs a built Brothel (`NO_VENUE`); no hobby match at the Brothel.
9. **Hooks (E3).** Consent: `consentChance` adds the tier's `consent` term for date and intimacy; at Corrupted an intimacy action first draws `refusePercent` (salt `ntr-refuse`) and on a hit takes the P7-C refusal path. Let go: date and intimacy refused `LET_GO`; requests, `weeksNeglected`, jealousy over the Player and the arc step skip her. Player intimacy writes `body[part][intimacyAct[part]].player` +1 and the extra act on its draw. Approved events raise `sharing` (Live + amount, Core + share) instead of the lane.
10. **Guard bot.** `simulation/src/__tests__/guard-bot/` gains the four commands, the Decision 3 invariants and, in the 500-seed run, a per-seed count of NPCs reaching each tier by week 40 (report only, no threshold).
11. **E2 split.** If E2 Step 0 shows more than about 1,500 changed lines, E2 splits into E2a (gate, lanes, regulars, planning, warnings, outcomes, body record) and E2b (tier behaviour, style, cover, gossip, confrontations, absences, distracted cut); the split is a Step 0 decision for the owner.
12. **Style score (replaces spec call 6).** No new traits: the generator's draws stay unchanged. The score is Mind + the NPC's `household.will.preference` and `household.will.flaw` values from Decision 1 `style`. This needs the owner's approval with the plan.
13. **Brothel in E1 (replaces spec §15 placement).** The single ruleset bump carries the Brothel catalog change, so the Brothel is buildable from E1; it becomes a venue in E2 and a date venue in E3. This needs the owner's approval with the plan.

## File allowlist

```
PR E1  core: data/npc-ntr.json (new), data/validate.ts (validateNpcNtr, ruleset 18), data/tuning.json, data/buildings.json (brothel),
       ntr/catalog.ts, types.ts, invariants.ts, body.ts (new: bodyFromCounters, addBody), world/npc.ts (keys, validators),
       world/npc-generator.ts (ntr, body), trial/society.ts (ruleset), index.ts
       persistence: upgrade-v17.ts (new), upgrade-v16.ts (chain), session-records.ts, character-life-save.ts, world-session-save.ts, index.ts
       ui: character-life-session.ts, world-npc-session.ts, world-session.ts (accept v17), society-view.ts (brothel not reserved)
       tests: new; fixtures/society-v18 (new); golden + path diff; edits approved at Step 0
PR E2  core: ntr/rules.ts (new: tiers, gate, chances, style, regular draw), trial/items.ts (absent, distracted)
       simulation: npc-ntr-week.ts (new), npc-interaction-week.ts (order), workshop-operation.ts (absent, distracted), trial/types.ts (report)
       tests: new + guard-bot invariants and tier counts; edits approved at Step 0
PR E3  core: interaction/rules.ts (tier consent term)
       simulation: npc-ntr-command.ts (new), npc-interaction-command.ts (date venue, refusal draw, let-go, body record), npc-interaction-week.ts
       (let-go skips), npc-bonds-week.ts and npc-arcs-week.ts (let-go skips), character-life-command.ts (routing)
       tests: new + guard-bot commands; edits approved at Step 0
PR E4  ui: npc-ntr-view.ts (new), NpcOutsideBlock.svelte (new), NpcBoundariesGrid.svelte (new), NpcBodyHistory.svelte (new),
       NpcSheet.svelte, npc-sheet-view.ts (body tab replaces per-part counters), report-letters.ts, SoloWeekReport.svelte, build menu, date venue picker
       tests: new unit + tests/e2e/npc-ntr.spec.ts (new), npc-bonds.spec.ts E09 list; edits approved at Step 0
```

## Review Focus

1. **Moving an NPC into the Mansion with a planned encounter.** The event is cancelled at the next End Week (gate closed), no Live is gained, her Core is unchanged and the warning does not resolve as an event (E2).
2. **Selling or releasing an NPC with lanes, confrontations and a pending choice.** Her action point spent on Intervene is not refunded; nothing of hers remains in reports after the sale week; invariants hold on the next save (E3).
3. **A v17 save whose NPC history counters are empty or very large.** `body` gets only non-zero "Earlier" rows, and counts above 1,000,000 round-trip unchanged (E1).
4. **A regular lane at Live 100 while every other lane is 0.** Her level is Corrupted, Let her go is offered, and after it the Player's Date returns `LET_GO` with the state byte-identical (E3).
5. **An approved cell with a warned event.** Watch and Leave run it as approved (Sharing rises, no lane change, no confrontation); Intervene still stops it (E3).

---

## PR E1 — Data, state, Brothel, ruleset 18

### Task E1.0: Step 0 preflight (HOLD)
List every test, fixture, pin and literal E1 changes (`WorldNpc` key lists, ruleset 17 literals and `historicalSocietyRuleset`, v16/v15/v14 upgrade tests and path diffs, generator pins and hashes, building catalog pins and counts, reserved-building tests and UI labels, golden files, UI loaders), file:line before → after, plus any file outside the allowlist. Confirm that no existing generator draw changes. HOLD once.

### Task E1.1: Data file and validator
**Files:** `core/src/data/npc-ntr.json`, `data/validate.ts`, `ntr/catalog.ts`; test `core/src/ntr/__tests__/npc-ntr-data.test.ts` (new).
**Produces:** `NPC_NTR`, `validateNpcNtr(raw: unknown): NpcNtrCatalog`, type `NpcNtrCatalog`.
- [ ] **Step 1: RED:** the file passes; a pin for every number and string in Decision 1; each malformed field fails with `npc-ntr.json#<path>: <rule>` (tiers not ascending, a percent outside 0–100, `clamp` reversed, a class or venue not known, fewer than 3 names or a duplicate name, a part not in `SexPart`, an act missing a label, `intimacyAct` naming an act not listed for its part, `pleas` empty or not descending, a text missing `{name}`).
- [ ] **Step 2:** run, expect FAIL (module missing). **Step 3:** implement. **Step 4:** GREEN; commit `feat(core): npc ntr data and validator`.

### Task E1.2: State, invariants, body record, Brothel, ruleset 18 and upgrade
**Files:** per allowlist E1 except Task E1.1's; tests `core/src/ntr/__tests__/npc-ntr-state.test.ts` (new), `persistence/src/__tests__/upgrade-v17.test.ts` (new).
**Consumes:** `NPC_NTR`. **Produces:** the Decision 2 types and Decision 3 validators, `emptyNtr(): NpcNtr`, `bodyFromCounters(counters: Record<string, number>): NpcBody`, `addBody(body: NpcBody, part: SexPart, act: string, partner: string): void`, ruleset 18, `upgradeV17City`, `upgradeV17WorldSession`, `upgradeV17NpcWorldSession`, `upgradeV17Session(raw: unknown, week: number): CharacterLifeSessionState | null`, `V17_RULESET`.
- [ ] **Step 1: RED:**
  - `generateNpc` keeps every existing field byte-identical to `main` for 50 seeds × 3 sources and adds `ntr` = `emptyNtr()` and `body` = `bodyFromCounters(her counters)`;
  - each Decision 3 rule rejects its broken case (lanes out of order, missing `strangers`, a lane with no regular, Live below Core, 101, a fourth regular, `choice` without `planned`, a sixth confrontation, a confrontation for an unknown lane, an unknown body act or partner, a zero count);
  - the Brothel is buildable on a Slum tile with the Decision 5 cost and upkeep, and no longer shown as reserved;
  - a v17 save upgrades with only the Decision 5 fields added (path diff); v16, v15 and v14 saves with NPCs reach v18 through the chain; every load path accepts v17; a v13 save is still refused;
  - the round trip of 100 NPCs with 4 lanes, 5 confrontations and a full body record each is byte-identical and ≤ 1 MiB;
  - Review Focus 3.
- [ ] **Step 2:** run, expect FAIL. **Step 3:** implement; generate `society-v18/`; regenerate the golden once with the path diff (allowed: `npcs[*].ntr`, `npcs[*].body`, the brothel catalog entry, ruleset id).
- [ ] **Step 4:** GREEN; commit `feat(core): npc ntr state, body record, brothel and ruleset 18`.

### Task E1.3: E1 gates and evidence (Global Constraints).

---

## PR E2 — End Week

### Task E2.0: Step 0 preflight (HOLD): END_WEEK order tests and clone-count pins, interaction report shape tests, post bonus and workshop tests, tick budget test, guard-bot invariant list; decide the Decision 11 split.

### Task E2.1: Gate, lanes, planning, outcomes, body record
**Files:** `ntr/rules.ts`, `npc-ntr-week.ts`, `npc-interaction-week.ts`, `trial/types.ts`; test `simulation/src/__tests__/npc-ntr-week.test.ts` (new).
**Produces:** `ntrTier(live: number): NtrTier`, `npcLevel(ntr: NpcNtr): { tier: NtrTier; laneId: LaneId }`, `onRoute(session, npc): boolean`, `planChancePercent(session, npc): number`, `runNtrStep(session, input: { week: number; seed: number }): InteractionReport['ntr']`.
- [ ] **Step 1: RED:** gate at bond 39/40 and Mansion vs Retainers' Hall; a gate-closed NPC gets no plan and settles; tier edges 24/25, 49/50, 74/75; plan chance hand-computed for a fixture (tier + neglect × 3 + Corruption / 10 + Arousal / 20, cap 70) and the draw repeat on reload; one plan per NPC; harassment while all lanes Pure, encounter share by tier; lane pick by Live + 10; a regular appears at the 30 % draw only below 3, with class by venue weights and a seeded name; warning text never contains the man; Leave outcomes exact (harassment +4, +2 when neglected past her threshold 4/6/10, Stress +3 while Pure, Arousal +10; encounter +6, Arousal 0, intimacy met, Sex-exp in [5, 10], shame +5 Light, Corruption +1 Dark capped +3 per week); Core gains 25 % (rounded down); settling −2 toward Core with no event; body record: harassment adds Groped (or Kissing on Mouth) for the lane's partner, encounter adds the part's act and the extra at its draw; Review Focus 1; determinism; 100 NPCs × 60 weeks under the tick budget; a save with nobody on the route gives `main`'s End Week result.
- [ ] **Step 2:** RED. **Step 3:** implement. **Step 4:** GREEN; commit `feat(simulation): ntr lanes, planning and outcomes`.

### Task E2.2: Tier behaviour, style, discovery, absences
**Files:** `ntr/rules.ts`, `npc-ntr-week.ts`, `trial/items.ts`, `workshop-operation.ts`; test `simulation/src/__tests__/npc-ntr-behaviour.test.ts` (new).
**Produces:** `styleScore(npc: WorldNpc): number`, `isPublic(npc): boolean`.
- [ ] **Step 1: RED:** weekly affection and respect losses per tier, stopping at the bond gate; style score at 49/50 with each preference and flaw value; hidden events undiscovered unless Watch; Watch on a hidden event covered at the 20 % draw (excuse line, still undiscovered); public events always discovered; Watch on a public event adds Joy +10 and Stress −10; gossip from a friend at closeness 59/60 at 25 %; one confrontation per discovered unapproved event, capped at 5 (oldest dropped); none for undiscovered or approved events; encounter and Corrupted 25 % skip set `planned.absent`; an absent NPC gives no post skills that week; tier-up lines when the level rises; guard-bot invariants and per-seed tier counts.
- [ ] **Step 2:** RED. **Step 3:** implement. **Step 4:** GREEN; commit `feat(simulation): ntr tier behaviour, style and discovery`.

### Task E2.3: E2 gates and evidence.

---

## PR E3 — Commands, hooks, Brothel date

### Task E3.0: Step 0 preflight (HOLD): consent and refusal tests (P7-C), date command tests, request, neglect, jealousy and arc tests, command routing tests, guard-bot command list.

### Task E3.1: Player commands
**Files:** `npc-ntr-command.ts`, `character-life-command.ts`, `npc-ntr-week.ts`; test `simulation/src/__tests__/npc-ntr-command.test.ts` (new).
**Produces:** the four Decision 8 commands.
- [ ] **Step 1: RED:** each command's effects and each error code with the state byte-identical; Intervene costs 1 point and resolves at 70 % − 15 % per tier above Pure + trust / 5 within [10, 90] (edges at trust 0/5), success −5 Live and no event; Watch costs 1 point and discovers; pleas −10, −7, −5, −3, −3 and never below Core; Allow sets the cell; approved events raise Sharing only; Let her go only from Live 75; Review Focus 2, 4 and 5.
- [ ] **Step 2:** RED. **Step 3:** implement. **Step 4:** GREEN; commit `feat(simulation): ntr player commands`.

### Task E3.2: Hooks and the Brothel date
**Files:** `interaction/rules.ts`, `npc-interaction-command.ts`, `npc-interaction-week.ts`, `npc-bonds-week.ts`, `npc-arcs-week.ts`; test `simulation/src/__tests__/npc-ntr-hooks.test.ts` (new).
- [ ] **Step 1: RED:** consent terms −5/−10/−20 by tier on date and intimacy; at Corrupted the 25 % outright refusal uses the P7-C refusal path; a let-go NPC refuses date and intimacy with `LET_GO`, makes no request, gains no `weeksNeglected`, gives and takes no jealousy over the Player, and her arc does not advance; Talk, Praise, Discipline and Order rest still work on her; let-go skips at 35 % and her post skills at 70 % (rounded down); Player intimacy writes the body record; date at the Brothel needs a built Brothel (`NO_VENUE`) and has no hobby match; guard-bot command list and invariants after every command.
- [ ] **Step 2:** RED. **Step 3:** implement. **Step 4:** GREEN; commit `feat(simulation): ntr hooks and brothel date`.

### Task E3.3: E3 gates and evidence.

---

## PR E4 — UI

### Task E4.0: Step 0 preflight (HOLD): NpcSheet tests, History tab counter tests, report letter tests, build menu tests, date picker tests, first-download pins, E09 button list.

### Task E4.1: Outside block, boundaries grid, Body history, report lines
**Files:** per allowlist E4; tests `ui/src/__tests__/npc-ntr-view.test.ts` (new), `tests/e2e/npc-ntr.spec.ts` (new).
**Produces:** `npcNtrView(session, npcId): { level: string | null; lead: string | null; lanes: { name: string; live: number; core: number; tier: string }[]; sharing: { live: number; core: number; tier: string }; warning: string | null; choices: { choice: 'intervene' | 'watch'; enabled: boolean; reason: string | null }[]; confrontations: { id: string; text: string }[]; letGo: { offered: boolean; done: boolean } }`, `npcBodyView(session, npcId): { parts: { id: string; name: string; tier: string; recorded: number; acts: { label: string; count: number; partners: string[] }[] }[] }`.
- [ ] **Step 1: RED:** before discovery the block shows only the last warning or excuse; after discovery the level, lead man and lane bars with a Core mark; Sharing bar with its tier label; Intervene and Watch with disabled reasons (no points, already chosen, let go); confrontation cards with Plead and Allow; the Boundaries grid (who × Harassment / Encounter) toggles cells; Let her go only at Corrupted with a confirm dialog, then a "let go" label; Body history grid of five parts with tier and recorded count, details page with Back to grid, previous and next, acts with counts and partners ("You", regular names, "Strangers") or "No recorded partners", empty image frames that read well with no image; the History tab no longer shows per-part sex counters; report lines grouped under the NPC; the Brothel in the Slum build list and the date venue picker; keyboard path; 1280 and 1600; E09 covers the new buttons; first download under 200,000 B; one 1280 screenshot each of the Outside block, the grid and Body history.
- [ ] **Step 2:** RED. **Step 3:** implement. **Step 4:** GREEN; commit `feat(ui): ntr outside block, boundaries and body history`.

### Task E4.2: E4 gates and evidence.

---

## Corrections

### Correction 1 (2026-12-17): Watch becomes Peek (spec v0.6 §7.2)

Owner (Tân), 2026-12-17, verbatim: "Gộp vào P7-E (Recommended)" and "Arousal Player + có thể bị bắt gặp (Recommended)". Spec v0.6 replaces Watch with Peek. Approved with spec v0.6, verbatim: "Duyệt v0.6 (Recommended)".

- **Decision 1 data:** add
  `"peek": { "playerArousal": 15, "caughtPercent": 15, "caughtMax": 3, "coverPerCatchPercent": 10, "stylePerCatch": 10,
             "spots": { "post": "a gap in the storeroom door", "tavern": "the back room", "brothel": "the wagon behind the Brothel", "slum": "a boarded window in the alley" } }`
  and texts `"peeked": "You watched through {spot}."`, `"caught": "{name} saw you watching."`. The validator requires a spot for every venue in `venues` plus `post`.
- **Decision 2 types:** `choice: 'intervene' | 'peek' | null`; `NpcNtr` gains `caught: number` (0–3) after `pleas`.
- **Decision 3 invariants:** `caught` is an integer 0–`caughtMax`.
- **Decision 4 salts:** add catch `ntr-caught:<week>:<npcId>`.
- **Decision 5 upgrade:** `emptyNtr()` and the v17 upgrade set `caught: 0`.
- **Decision 8 commands:** `NTR_CHOOSE { choice: 'intervene' | 'peek' }`.
- **Peek resolution (E2):** Player `needs.arousal` +15 (clamped) on any peeked event; on a hidden unapproved event the cover roll uses 20 % + 10 % × `caught` for a Light NPC, then the catch roll (15 %) raises `caught` (capped); a Dark NPC's style score adds 10 × `caught`; a public event is never caught; report lines `peeked` and `caught` (Decision 7 `line` gains both).
- **UI (E4):** the Peek button replaces Watch; after a Peek, the scene line and an empty image frame for the spot; `npcNtrView` gains `peek: { spot: string; line: string } | null`.
- **Tests:** E1.1 pins the new data and the missing-spot error; E1.2 rejects `caught` 4; E2.2 adds Player Arousal +15, the catch at 15 % with cap 3, cover +10 per catch (Light), style +10 per catch (Dark), and no catch on public or approved events; E3.1 renames Watch to Peek.
- The Activity tab idea (owner screenshots) goes to the back of the queue, not into P7-E.

### Correction 2 (2026-12-17): five peek views (spec v0.7 §7.3)

Owner (Tân), 2026-12-17: decision 21 (spec §2, verbatim there) and "Duyệt v0.7 (Recommended)".
- **Decision 1 data:** `peek` gains `"clearPercent": 50`, `"views": { "shadow": { "clear": false, "identifies": false, "playerArousal": 5 }, "blur": { "clear": false, "identifies": false, "playerArousal": 10 }, "both": { "clear": true, "identifies": true, "playerArousal": 15 }, "him": { "clear": true, "identifies": true, "playerArousal": 10 }, "her": { "clear": true, "identifies": false, "playerArousal": 15 } }` and `"spotCover": { "post": "shadow", "tavern": "blur", "brothel": "blur", "slum": "shadow" }`; `playerArousal` 15 from Correction 1 is removed. Texts per view: `"view": { "shadow": "Only shadows moved behind {spot}.", "blur": "Two shapes, blurred through {spot}.", "both": "You saw {name} and {man} clearly.", "him": "You saw {man} clearly, and part of {name}.", "her": "You saw {name} clearly; the man stayed half hidden." }`. The validator requires every `spotCover` value to be an obscured view and at least one clear view.
- **Decision 2 types:** `NpcNtr` gains `lastView: string | null` after `caught`; `discovered` gains a lane only when the view identifies the man; an obscured or unidentified view adds the confrontation with `laneId` kept internally and shown as "a man".
- **Decision 3 invariants:** `lastView` is null or a key of `peek.views`.
- **Decision 4 salts:** view `ntr-view:<week>:<npcId>`.
- **Decision 5:** `emptyNtr()` and the v17 upgrade set `lastView: null`.
- **E2.2 tests:** clear 50 % at the draw edge; public always clear; spot cover picks Shadow or Blur; clear view equal thirds; Arousal per view; identify rules; the confrontation text "a man" for unidentified views.
- **E4:** the scene shows the view line and an empty image frame for venue × view; `npcNtrView.peek` becomes `{ spot: string; view: string; line: string } | null`.

### Correction 3 (2026-12-17): E1 Step 0 release

Owner (Tân), 2026-12-17, verbatim: "Dùng withPlayer (Recommended)" and "Duyệt 86 file, sang RED (Recommended)".
- **Decision 5 body mapping:** the Player's earlier counts come from the existing key `withPlayer.<part>` (written at `simulation/src/npc-interaction-command.ts:69`); `sex.<part>.player` is read only when `withPlayer.<part>` is absent; the two are never summed; a present `withPlayer.<part>` wins even at zero; zero entries are omitted; the original counters stay. Exact tests cover the precedence.
- **E1 allowlist:** the 86 paths in the Builder's Step 0 `allowlist.json` (22 plan product paths, 45 existing tests, 6 new tests and baselines, 10 v18 fixtures, 3 golden and proof paths) and the before → after rows in its `BEFORE-AFTER.md`, with Corrections 1 and 2 folded into the new files. No new per-test timeout.

### Correction 4 (2026-12-17): How it happened per part (spec v0.8)

Owner (Tân), 2026-12-17, verbatim: "thêm vào cùng tính năng tính số lần quan hệ đối với từng bộ phận". Marriage ("Thêm cơ chế hôn nhân") is a new idea queued after P7-E, not in this plan.
- **Decision 2 type:** `NpcBody = Partial<Record<string, { acts: Partial<Record<string, Partial<Record<string, number>>>>; how: { together: number; cheating: number; shared: number } }>>`; a part entry exists only when it has a non-zero act; `how` keeps zeros.
- **Decision 3 invariants:** for every part, `together + cheating + shared` equals the sum of all act counts on that part; all are safe non-negative integers.
- **Decision 5:** `bodyFromCounters` puts Player "Earlier" counts into `how.together` and outsider "Earlier" counts into `how.cheating`; `addBody(body, part, act, partner, how: 'together' | 'cheating' | 'shared')`.
- **Writers (E2/E3):** Player intimacy → together; unapproved harassment or encounter → cheating; approved → shared.
- **Tests:** E1.2 adds the sum invariant (a broken sum is rejected) and the migration split; E2/E3 assert the `how` bucket of each write; E4 asserts the bar labels and counts.
- **E4:** `npcBodyView` parts gain `how: { together: number; cheating: number; shared: number }`; the details page shows the bar with text labels and counts (not colour alone).

### Correction 5 (2026-12-17): Relationship tab (spec v0.9)

Owner (Tân), 2026-12-17, verbatim: "Tab Relationship riêng (Recommended)"; Journal, moods and profile text: "Xếp sau P7-E (Recommended)" (queued).
- **E4 only, no state or save change:** the "Outside" block becomes a new Relationship tab on the NPC sheet with one card per bar (Player bond, each lane, Sharing, style hidden/public), each card showing Live, Core and the tier label, plus the Boundaries line and button; the warned event, Peek scene, confrontation cards and Let her go stay on this tab. `NpcOutsideBlock.svelte` in the E4 allowlist is renamed `NpcRelationshipTab.svelte`; `npcNtrView` gains `bond: { live: number; tier: string }` and `style: 'hidden' | 'public'`.
- E1–E3 are unchanged.

### Correction 6 (2026-12-17): first-download budget raised to 250 KB

E1 GREEN measured 203,425 B gzip against 198,881 B at base, which is over the 200,000 B cap. Owner (Tân), 2026-12-17, verbatim: "Nâng giới hạn", then "250 KB".
- **Global Constraints (UI):** the first download stays under **250,000 B gzip**. Every PR reports its delta against its base. A PR that brings the first download to 250,000 B or more is a HOLD. The +300 B per-PR growth stop from the E1 GREEN brief is withdrawn.
- AGENTS.md §2.3 changes from "< 200KB gzip" to "< 250KB gzip" in the next roadmap docs PR. That PR also carries the post-P7-E queue order. The owner merges it.

### Correction 7 (2026-12-17): first-download test follows the 250 KB cap

Owner (Tân), 2026-12-17, verbatim: "Cho sửa, thêm vào E1 (Recommended)".
- The E1 allowlist gains `tests/e2e/first-download.spec.ts` (87 paths). Only lines 7, 8 and 49 change: 200 KB → 250 KB, `BUDGET = 200_000` → `250_000`, and "under 200,000 B gzip" → "under 250,000 B gzip". No other assertion changes.

### Correction 8 (2026-12-17): building-id pin in the observation test

Owner (Tân), 2026-12-17, verbatim: "Cho sửa, chạy tiếp (Recommended)".
- The E1 allowlist gains `packages/simulation/src/__tests__/character-life-observation.test.ts`, making 88 paths. Only one change is allowed: append `'brothel'` to the exact building-id array at line 227. Step 0 missed this pin.
- If the rerun finds any further missed pin, the Builder collects all of them, with file:line, before → after and the reason for each, into one HOLD. It does not stop once per pin.

### Correction 9 (2026-12-17): Astra round 1 fixes in E1

Astra round 1 on PR #141 at `3ef56c3` (T3 mcp:b47e9e2c-a51e-411f-9a88-7bb386eb2e16): FAIL, four P2 and one P3. Owner (Tân), 2026-12-17, verbatim: "Sửa cả 5, Astra lần 2 (Recommended)".
- **F1 (P2), `packages/persistence/src/upgrade-v17.ts`:** reject a v17 (or v14–v16 chained) city that already holds a v18-only building (`brothel`) on the detached historical snapshot, before its ruleset changes. Regression: the migration refuses that checkpoint and the source bytes stay unchanged.
- **F2 (P2), `packages/core/src/ntr/body.ts` `addBody`:** build the new partner map, acts map and `how` record as fresh objects, then assign the finished part to `body[part]` once. Regressions: two acts that share one partner map only change the act that was written, and the sum invariant still holds; a failure in the final write leaves the body unchanged.
- **F3 (P2), `packages/core/src/ntr/invariants.ts` `isNpcNtr`:** when `letGo` is true, `choice` must be `null` and the confrontation list must be empty; `planned` stays independently valid. Regressions: both invalid combinations are rejected through the save validator.
- **F4 (P2), `packages/core/src/data/validate.ts` spotCover check:** a reference must be an own key of `peek.views` with `clear === false`. Regression: `"toString"` gives the error at `npc-ntr.json#peek.spotCover.<spot>`.
- **F5 (P3), `packages/core/src/ntr/__tests__/npc-ntr-state.test.ts` S002:** compare against the committed `generator-v17.json`: strip only `ntr` and `body` from each generated NPC and compare the rest directly for all 150 rows, without calling production `secretFor`.
- **Scope:** each fix and its regression stay inside the 88 approved paths. A fix that needs any other path, or changes a fixture, golden or value pin, is a HOLD with file:line and the reason. Tests are written first and fail at `3ef56c3` before the fix. No timeout changes. Then gates 1–7, full `CI=1` smoke and the size check run again at the new head, followed by the Tester run and Astra round 2.

### Correction 10 (2026-12-17): Astra round 2 P3 moves to E2

Astra round 2 on PR #141 at `0b47ce4` (T3 mcp:c0c22aa4-a7b5-4cd5-b5e4-e7338a0bf7cb): PASS, one nonblocking P3. `packages/persistence/src/__tests__/upgrade-v17.test.ts:278` re-encodes `state` and compares it with the string it just encoded, so it cannot fail; line 279 still checks the exact rejection. Owner (Tân), 2026-12-17, verbatim: "Sửa ở đầu E2, E1 gửi merge (Recommended)".
- E1 merges at `0b47ce4` unchanged.
- **E2 first step:** replace line 278 with a positive control: the same pending-choice and pending-confrontation cases with `letGo = false` must round-trip successfully. `upgrade-v17.test.ts` joins the E2 allowlist for this change only.

### Correction 11 (2026-12-18): E2 Step 0 release, split into E2a and E2b

E2 Step 0 HOLD (Builder `mcp:1e9ae442`, `p7e-e2/STEP0-HOLD.md`, main `e762c9d`): estimated 2,420 changed lines (E2.1 about 1,200, E2.2 about 1,220). Owner (Tân), 2026-12-18, verbatim: "Duyệt cả 5 theo A (Recommended)".
1. **Split (Decision 11).** E2 becomes two PRs. **E2a** = Task E2.1 (gate, lanes, regulars, planning, warnings, outcomes, body record) plus Correction 10 first and the Mansion-move prerequisite. **E2b** = Task E2.2 (tier behaviour, style, cover, gossip, confrontations, absences, distracted cut), based on main after E2a merges, with its own short Step 0 for any new pin.
2. **Scope.** The E2 allowlist is the 21 paths of the Step 0 `allowlist.json`, including three paths the plan named wrongly or left out: `packages/core/src/interaction/types.ts` (the report type; `simulation/src/trial/types.ts` does not exist), `packages/core/src/index.ts` (public export of the rules), and `packages/simulation/src/mansion-command.ts` (a successful move into the Mansion clears `planned` and `choice`; a failed move changes nothing). This replaces the "next End Week cancels" timing for Mansion moves.
   - **E2a paths (13):** `packages/core/src/ntr/rules.ts`, `packages/core/src/interaction/types.ts`, `packages/core/src/index.ts`, `packages/simulation/src/npc-ntr-week.ts`, `packages/simulation/src/npc-interaction-week.ts`, `packages/simulation/src/mansion-command.ts`, and tests `npc-ntr-week.test.ts` (new), `npc-interaction-week.test.ts`, `npc-interaction-simple.test.ts`, `mansion-command.test.ts`, `persistence/src/__tests__/upgrade-v17.test.ts` (Correction 10 only), `fixtures/p7e-e2-main-baseline.json` (new), `fixtures/p7e-e2-path-diff.ts` (new).
   - **E2b paths:** the rest of the 21 (`trial/items.ts`, `workshop-operation.ts`, `npc-ntr-behaviour.test.ts` new, the five guard-bot files) plus any E2a path it needs again.
3. **No-route contract.** A quiescent no-route save (no NTR state change pending: empty NTR or no pending event; Mansion, Hall bond 39 and mixed rosters; old body and history included) gives main's End Week result byte for byte. The oracle is `p7e-e2-main-baseline.json`, captured once at `e762c9d` before any product edit. For a closed-gate save with historical Live above Core, or a pending plan, only the specified NTR settling and cancellation fields may differ; legacy fields, body and report stay exact.
4. **Absence and draws.** The E1 save shape stays. Skip-only absence (Corrupted 25 %, let-go) comes from the approved NTR skip stream through one shared pure post helper, even when `planned` is null; `planned.absent` is set only when a real event exists, and no event is invented after a failed plan roll. The week and draw positions in Step 0 `DETERMINISM.md` are binding: post harassment uses the existing Slum class weights and the real post or Hall name. No new salt, number, catalog field or save key.
5. **Performance.** The criterion stays the quiet, warmed median under 50 ms per full End Week dispatch with 100 NPCs on the route; p95, max and cold samples are reported. Measure pinned main first, then the candidate. The existing 600,000 ms replay case is extended with 100 on-route NPCs and keeps its old no-route variant; no new per-test timeout. A failed budget is a HOLD, not a licence to optimise.

### Correction 12 (2026-12-18): long contact for regulars (spec v0.10, E2b)

Owner (Tân), 2026-12-18, verbatim: "Thêm 'tiếp xúc lâu' vào E2b (Recommended)", then "Duyệt v0.10 (Recommended)" (spec §5.1.1, decision 24).
- **E2a unchanged:** it ships the flat familiar-face chance (30 %) and the venue class weights.
- **E2b adds:** familiar-face chance = 10 % + Strangers Live / 4, +15 % when the event is at her own post, capped at 60 %; a regular met at her post is drawn from the post's class weights, one met at a venue keeps the venue weights. All values are TRIAL in `npc-ntr.json` with validator rules (base, divisor, post bonus, cap in [0, 100]; post class weights cover every post building). No new save key and no new draw: it reuses the familiar-face draw and the regular-class draw at the same stream positions.
- **E2b allowlist gains** `packages/content/data/npc-ntr.json` (or its actual path), `packages/core/src/data/validate.ts` and the NTR data test file. The E2b Step 0 lists the exact paths and every pin of the 30 % value.

### Correction 13 (2026-12-18): E2a missed report pin (14th path)

E2a gate 6 at `7f3f844` (Builder `mcp:1e9ae442`, `p7e-e2/delivery/MISSED-PIN.json`): 4,500 passed, 1 failed. `packages/simulation/src/__tests__/npc-intents.test.ts:119` ("ranks Seek Player requests by score then id with an exact unasked remainder") pins the full week report; its fixture meets the NTR route gate, so the report now carries the specified `ntr` warning rows. The Step 0 inventory missed this file. Owner (Tân), 2026-12-18, verbatim: "Thêm file 14, sửa 2 kỳ vọng (Recommended)".
- `npc-intents.test.ts` joins the E2a allowlist (14 paths), for this change only.
- Exactly two expectations on line 119 change: the full report expectation gains the two observed `ntr` warning rows (values from `MISSED-PIN.json`), and the exact `Object.keys` order gains `ntr` last. No fixture, other assertion or product change.
- Gates 1–7, full `CI=1` smoke and the size check run again at the new head.

### Correction 14 (2026-12-18): Astra round 1 fixes in E2a

Astra round 1 on PR #142 at `1018fdf` (T3 mcp:b74c21c1-aa8a-494d-bc0c-2ad6d8c5d3ee): FAIL, 4 P2 + 1 P3; no-route oracle and 14-path scope held. Owner (Tân), 2026-12-18, verbatim: "Sửa cả 5, Astra lần 2 (Recommended)".
1. **Gate closes mid-week.** A successful command that drops an NPC below the route gate (e.g. declining a request, `household-week.ts:145`) clears that NPC's `planned` and `choice` before final validation; the command succeeds and applies its normal effects. Regression through the dispatcher: decline succeeds, affection loss applied, both fields cleared, input unchanged.
2. **Resolve before planning (spec §12).** The week uses the sorted roster in two passes: first resolve due events and settle lanes for every NPC, then plan against the final city state (Corruption included). Regression: two NPCs where a later NPC's Dark encounter moves the earlier NPC's plan chance across the roll.
3. **Skip-only absence (C11.4).** One shared pure predicate uses draw 1 of `ntr-skip:<workWeek>:<npcId>` with the existing Corrupted 25 % and let-go 35 % catalog values; a real plan mirrors it into `planned.absent`; an event-free week evaluates it with `planned === null`. Post bonus and distracted cut stay in E2b.
4. **Plan part matches kind.** The save validator rejects a planned part that the event kind's catalog does not allow; an already-accepted v18 save with an incompatible part recovers deterministically (the plan is dropped, no body act is invented). Regression: load then `END_WEEK`.
5. **Legacy RNG pin (P3).** Representative legacy stream calls and outputs are pinned to values captured at `e762c9d`, through the real dispatcher for an active event; the NTR planning-salt assertion stays.
- **Scope:** the E2a allowlist gains `packages/simulation/src/household-week.ts`, `packages/core/src/ntr/invariants.ts` and the test files that hold their regressions (Builder lists the exact paths before editing; any further path is a HOLD). Tests first, failing at `1018fdf`. No timeout change. Then quiet check, gates 1–7, full `CI=1` smoke, size and the 50 ms timing at the new head, followed by the Tester run and Astra round 2.
- **C14 scope note (Orchestrator, brief error):** item 4's load recovery cannot run after strict v18 validation, so it needs the loader. The C14 allowlist is exactly: `packages/simulation/src/household-week.ts`, `packages/core/src/ntr/invariants.ts`, `packages/persistence/src/character-life-save.ts` (narrow recovery on the decoded copy before strict validation: drop an incompatible `planned` and its `choice`, no body act, every other malformed shape still rejected) and the new test `packages/simulation/src/__tests__/npc-ntr-c14.test.ts`. E2a total: 18 paths.

### Correction 15 (2026-12-18): Astra round 2 fixes in E2a

Astra round 2 on PR #142 at `c193d31` (T3 mcp:f17ad0c4-d7d9-4c34-9e73-76047c5e508c): FAIL, 2 P2. C14 items 2, 3 and 5 held; items 1 and 4 are fixed on the reported routes but reachable through others. Owner (Tân), 2026-12-18, verbatim: "Sửa cả 2, Astra lần 3 (Recommended)".
1. **Gate closes on a forced refusal.** A successful `ANSWER_REFUSAL` force outcome on a servant can drop affection below the route gate (`npc-interaction-command.ts:146`) while `planned` stays, so final validation rolls the command back. Apply the same gate cleanup as C14.1 (shared helper, no copy) to the detached NPC before final validation. Regression through the dispatcher: Hall servant affection 40, attraction 40, pending plan, successful force on an intimacy refusal; asserts affection 35, refusal settled (`forced`), `planned` and `choice` cleared, input unchanged.
2. **Stored-slot v18 recovery.** `recordsToSession` (`session-records.ts:196`) validates a stored v18 NPC with `isWorldNpcList` before any recovery, so a checkpoint the JSON importer recovers is reported damaged. Reuse the C14.4 narrow recovery (same function, on a detached copy) in the record-loading path before the strict list check. Regression: a stored slot with an incompatible `harassment` part loads, then `END_WEEK` succeeds; only `planned` and `choice` are cleared; the source records are unchanged; a second malformed field still rejects.
3. **Sweep (no third miss).** Before editing, the Builder lists every command that can change a route-gate input (affection, attraction, household status, residence) and every path that loads a v18 session, and states for each whether it already clears or recovers. Each uncovered route beyond the two above is a HOLD with its file:line; no further path is added without the owner.
- **Scope:** the E2a allowlist gains exactly `packages/simulation/src/npc-interaction-command.ts`, `packages/persistence/src/session-records.ts` and `packages/persistence/src/__tests__/session-records.test.ts`; the dispatcher regression goes in `npc-ntr-c14.test.ts`. E2a total: 21 paths. Tests first, failing at `c193d31`. No timeout or threshold change. Then quiet check, gates 1–7, full `CI=1` smoke, size and the 50 ms timing at the new head, followed by the Tester run and Astra round 3.

### Correction 16 (2026-12-19): E2b Step 0 release, split into E2b.1 and E2b.2

E2b Step 0 HOLD (Builder on TUF, T3 thread `mcp:launch:a6a3e3a73661705d95dc27d4b59579025fed931d892bbd29b73a18cd668a4e24`, brief `52b8217`, output `docs/codex-handoff:docs/codex-handoff/carry-over/p7e-e2b-local/` at `8c25605`), base `main` `d1265edd` (E2a #142 merged). Five owner decisions. Owner (Tân), 2026-12-19, verbatim: "Duyệt cả 5 theo A".
1. **Scope.** The E2b allowlist is the 19 paths of the Step 0 `allowlist.json`, including `packages/core/src/ntr/catalog.ts` (its typed `familiarFacePercent` field must change). The frozen `p7e-e2-main-baseline.json` is excluded and never recaptured. No persistence, UI, CI, dependency or save-shape edit.
2. **Long-contact data (spec §5.1.1).** `regulars.familiarFacePercent` becomes `regulars.familiarFace = { basePercent: 10, liveDivisor: 4, postBonusPercent: 15, capPercent: 60 }`, plus `regulars.postClassWeights` with one row for each of the 16 manager buildings, keys ordered merchants, luminaries, free, makers, bound, using the Step 0 `DETERMINISM.md` table: basic posts free 1, bound 1; Makers posts makers 1; Merchants posts merchants 1; Luminaries posts luminaries 1; drug-store (staff `null`) uses the Slum clientele weights. The threshold reads Strangers Live before this event's gain or rerouting, with no rounding of Live / 4; the +15 applies only when `venue === 'post'` and her current post is a manager building. An unposted Hall resident keeps the Slum fallback and gets no post bonus. Validator: base, bonus and cap integers in [0, 100]; divisor integer in [1, 100]; each post row covers exactly the 16 buildings with nonnegative integer weights and a positive row sum. Class draws multiply these weights by the existing class populations; venue weights are unchanged. No new draw or draw position: familiar face, class and name stay draws 1, 2 and 3 of `ntr-regular`.
3. **Report text in data.** Add `text.unidentifiedMan = "a man"` and `text.confrontation = "{name} has an unanswered confrontation."` with catalog fields, validator rules and exact data pins. Gossip reuses the existing event template and report variants; no `gossip` variant.
4. **Timing.** Keep the `across60` case and its 600,000 ms timeout. Extend only its measurement helper to name `d1265edd` as the E2b comparison base, without changing the oracle's `MAIN`, `TREE` or hash, and add one bounded behaviour checkpoint (100 eligible NPCs with populated lanes and cards, high tiers, Peek choices and let-go controls, valid unique posts). Run the identical fixtures on pinned `d1265edd` and the candidate: cold, 32 warm-ups, 200 samples, median, p95, max. The warmed full-dispatch median stays strictly under 50 ms. No new per-test timeout.
5. **Split.** E2b becomes two PRs, each based on the latest `main` with its own Step 0 check, RED, gates, smoke, evidence, review and G5:
   - **E2b.1 — long contact** (item 2 only, about 350 lines). Paths (7): `packages/core/src/ntr/catalog.ts`, `packages/core/src/data/npc-ntr.json`, `packages/core/src/data/validate.ts`, `packages/core/src/ntr/__tests__/npc-ntr-data.test.ts`, `packages/core/src/ntr/rules.ts`, `packages/simulation/src/npc-ntr-week.ts`, `packages/simulation/src/__tests__/npc-ntr-week.test.ts`. Pins that change (Step 0 `BEFORE-AFTER.md`): the flat-30 data and catalog pins; the `regulars.familiarFacePercent` malformed-field rows (replaced by the new paths, divisor 0 rejected); `npc-ntr-week.test.ts:154–164` edge `0.299999/0.3` → `0.099999/0.1` (unposted, Live 0) with separate own-post `0.249999/0.25` and growing-Live cases; the `:235–244` description renamed to the unposted Hall fallback with its histogram unchanged; new actual-post class histograms in the same file. The 30 % extra-act edges (`npc-ntr-week.test.ts:197–201`, `npc-ntr.json:225,229`) are a different mechanic and stay. Timing: the existing `across60` gate runs unchanged (item 4 belongs to E2b.2); the 50 ms warmed median is reported at the head.
   - **E2b.2 — tier behaviour, style, Peek cover, gossip, confrontations, absences, distracted cut, guard bot** (items 3 and 4, about 1,280 lines): the remaining 12 paths plus any E2b.1 path it needs again, based on `main` after E2b.1 merges.
- Any pin or route the Step 0 did not list is a collected HOLD, not an automatic edit. Step 0 `SHA256SUMS.txt` and the housekeeping section were left as placeholders; the E2b.1 RED report replaces them with a real manifest.

### Correction 17 (2026-12-19): E2b.2 Step 0 check, timing base

E2b.2 Step 0 HOLD (Builder on TUF, T3 thread `mcp:launch:f90f1ff65c0f3fda2e0d270eeb559b50268832565aca7cc3e8385c21308a30c8`, brief `d9fb3b05`, output `docs/codex-handoff:docs/codex-handoff/carry-over/p7e-e2b2-local/` at `f753efe3`), base `main` `000cf9744f44da28df01acddae0e29151889d37e` (E2b.1 #144 merged).
1. **Timing base.** Owner (Tân), 2026-12-19, verbatim (relayed by T3 Claude on TUF): "A đi".
   - Correction 16 item 4 named `d1265edd` as the E2b comparison base. For E2b.2, the measurement helper instead names the E2b.1 merge `000cf9744f44da28df01acddae0e29151889d37e` (tree `3874891e8cffe9586fbbb1c42a69490280edc64f`), so the timing isolates the E2b.2 increment.
   - The rest of item 4 is unchanged: identical S1/S12 and bounded behaviour checkpoint inputs on base and candidate; cold, 32 warm-ups and 200 samples; median, p95 and max; warmed full-dispatch median strictly under 50 ms; the existing 600,000 ms timeout; no oracle change.
2. **Scope.** The 19-path union of Correction 16 item 1. E2b.1 already changed 7 of these paths; E2b.2 may change any of the 19, each with the reason given in Step 0 `BEFORE-AFTER.md`. No extra path.
3. **Size.** Step 0 estimate: 1,375 changed lines (305 product, 970 tests, 100 fixtures; range 1,200–1,500). No split. If the RED or GREEN range goes above about 1,500 lines, the Builder collects one HOLD for the owner.
4. **RED must compile.** Lesson from E2b.1 r4: the RED run includes `npm run typecheck`, which must exit 0. New exports are read through `unknown`, as in D003.

### Correction 18 (2026-12-21): E3 Step 0 release, split into E3a and E3b

E3 Step 0 HOLD:
- Builder on TUF, T3 thread "P7-E E3 Step 0".
- Brief `47bb3b20`.
- Output: `docs/codex-handoff:docs/codex-handoff/carry-over/p7e-e3-local/` at `ef814393`.
- Base: `main` `618a0e9372e9496bcb6b5d7858adf40031d12794` (E2b.2 #146 merged).

Five owner decisions. Owner (Tân), 2026-12-21, verbatim: "Duyệt theo A".

1. **Scope and save/log contract.** The E3 allowlist is the 24-path union of the Step 0 `allowlist.json`. It adds twelve paths beyond the PR E3 row; their reasons are in Step 0 `BEFORE-AFTER.md` §1.
   - `LogAction` gains `ntrChoose`. It is an action-log entry that charges the one action point of `NTR_CHOOSE`. It is omitted from the report's `actions` and is not refunded on sale or release.
   - `PlayerActionLog.pending` gains an optional date-only `venue` (`'tavern' | 'brothel'`). An old four-key pending record loads as Tavern.
   - `NPC_INTERACTION.history.date` gains a venue template.
   - The ruleset stays `tile-society-18`.
   - No new salt, numeric tuning value, body shape or dependency.
2. **Routes R01–R08 and draws** (Step 0 `BEFORE-AFTER.md` §4, `DETERMINISM.md`), as proposed. In short:
   - **Pending refusal.** `NTR_CHOOSE` returns `REFUSAL_OPEN` while a P7-C refusal is open. `NTR_LET_GO` returns `PENDING` while that NPC has a pending refusal. Confrontation Allow shares the grid's `PENDING` guard.
   - **Let go.**
     - Force and imported request acceptance return `LET_GO` for a let-go target.
     - Let go clears an existing request without its expiry penalty.
     - Imported residual let-go requests cannot be accepted or penalised.
     - A let-go NPC is excluded from attention in both directions, her neglect is frozen, and she is excluded from Player-jealousy rivalry.
   - **Body record.** One shared body append for every completed Player intimacy.
   - **Extras.** Player extras reserve `ntr-extra` draw 1 and use draw 2. Repeated same-week completions reuse that result.
   - **Sale or release.** After a paid choice, the entry is kept, no report row is written, and nothing of hers resolves later.
3. **Timing base.** The measurement helper's comparison base moves from `000cf974` / `3874891e` to the E2b.2 merge `618a0e9372e9496bcb6b5d7858adf40031d12794` / `a1132ace5cf36de7ed63fcad214ec5ec3c6b8628`. The rest of Correction 16 item 4 is unchanged:
   - the same `across60` case and 600,000 ms timeout;
   - identical S1/S12/B input bytes;
   - cold, 32 warm-ups, 200 samples;
   - warmed full-dispatch median strictly under 50 ms;
   - no oracle change.
4. **Split.** E3 becomes two PRs, each based on the latest `main` with its own RED, gates, smoke, evidence, review and G5. The Step 0 estimate is 1,820 lines (range 1,550–2,150).
   - **E3a: commands and let go** (about 1,265 lines). Contents:
     - the four Decision 8 commands (with Correction 1 names);
     - the action-log entry, its schema and label;
     - the complete let-go behaviour (weekly attention, request, neglect, jealousy and arc filters; imported Force and request guards);
     - guard-bot command generation and list pins;
     - sale, reload and Review Focus 2, 4 and 5 tests;
     - the timing metadata (item 3).

     Base: `main` `618a0e93`. Paths: the subset of the 24 that this content needs, fixed in the E3a RED report, with no path outside the 24.
   - **E3b: consent, refusal, body and Brothel date** (about 555 lines). Contents:
     - the tier consent terms;
     - the Corrupted 25 % refusal on the P7-C path;
     - the Player body record and extras;
     - the Brothel date with the pending venue and history template;
     - the exact old-test body and catalog pins.

     It is based on `main` after E3a merges, with a short Step 0 check that re-pins its base and timing metadata.
5. **Housekeeping.** The TUF worktree `p7e-e2b2` was removed (118,105,540 bytes reclaimed). `git branch -d` refused, because it compares with the docs checkout's HEAD. Since `cba2b674` is in `main`, the Builder may delete the local branch `feat/p7e-e2b2-ntr-behaviour` with `-D`, after checking `git merge-base --is-ancestor cba2b674 origin/main` exits 0. The five dangling workspace junctions stay; removing them is a separate owner decision.
- Any pin or route the Step 0 did not list is a collected HOLD, not an automatic edit.

### Correction 19 (2026-12-21): E4 Step 0 release, split into E4a and E4b

E4 Step 0 HOLD (Builder on TUF, T3 thread "P7-E E4 Step 0", brief `6a88830b`, output `docs/codex-handoff:docs/codex-handoff/carry-over/p7e-e4-local/` at `b792a3f1`). Base: `main` `f2f0227d15939bf5ff252e469b48282f17339d89` (E3b #149 merged).

Owner (Tân), 2026-12-21, verbatim: "Duyệt và dọn". This approves decisions 1–4 as option A and decision 5 as option B.

1. **Scope.** The E4 allowlist is the 21-path union of the Step 0 `allowlist.json`. The changed and protected pins are those of Step 0 `BEFORE-AFTER.md`, including the `npc-bonds.spec.ts` six-tab literal and the exact Una warning prefix. The Brothel build menu already ships from E1, so it is verified only, with no edit. No core, simulation, persistence, catalog, dependency, CI, save or golden path.
2. **UI contract** (Step 0 `VIEWS.md`). The NPC sheet has six tabs, in this order: Profile, Skills, 18+, Relationship, Body history, History.
   - `npcNtrView` takes an optional third, read-only report-context argument. The ordinary two-argument call is unchanged. The retained report is forwarded through the three parent components.
   - With no valid context, `peek` is `null` and no excuse is invented. A historical Peek scene is not rebuilt after reload, and no last-venue key is added.
   - The Player bond card uses `arcStageName` for its tier and shows "Core: not tracked".
   - Undiscovered lane bars and lead values stay hidden. Unidentified grid and card rows read "a man".
3. **Split.** E4 becomes two PRs. Each is based on the latest `main` and has its own RED, gates, smoke, evidence, review and G5. The Step 0 estimate is 1,860 lines (range 1,600–2,300).
   - **E4a — Relationship tab and Boundaries** (about 1,050 lines):
     - the NTR half of `npcNtrView`;
     - the Relationship tab with its cards, Peek scene, confrontation cards and Let her go dialog;
     - the Boundaries grid;
     - the report-context plumbing;
     - the matching unit, e2e and E09 tests, and the exact intermediate tab pins.

     Base `main` `f2f0227d`. Paths are the subset of the 21 that this content needs, fixed in the E4a RED report, with no path outside the 21.
   - **E4b — Body history, report lines, date venue** (about 900 lines):
     - `npcBodyView` and the Body history tab with the "how" bar;
     - History counter filtering;
     - report NTR grouping and the Una pin;
     - the Brothel date selector and the existing-menu e2e;
     - the final six-tab, E09 and reflow pins.

     It is based on `main` after E4a merges, with a short Step 0 re-pin before RED.
4. **Timing.** No separate paired timing run for the UI-only E4. The existing `across60` case and its 600,000 ms timeout stay inside `npm test` unchanged; there is no End Week, core or simulation change and no timing-helper edit. The first download is measured at GREEN against 209,620 B, with the cap strictly under 250,000 B.
5. **Housekeeping.** Approved: remove the TUF worktrees `p7e-e3a` and `p7e-e3b` and delete their local branches `feat/p7e-e3a-ntr-commands` and `feat/p7e-e3b-ntr-consent-body`. Step 0 found both clean, merged into `main`, with no untracked files, nested repositories or observed processes, and 236,612,743 B of regular files between them.
   - Re-check status and ancestry just before removal.
   - Run `git worktree remove` without `--force`.
   - Delete each branch with `-D` after `git merge-base --is-ancestor <branch> origin/main` exits 0.
   - Report the bytes reclaimed.
- Any pin or route the Step 0 did not list is a collected HOLD, not an automatic edit.

### Correction 20 (2026-12-21): E4b missed selector pin

The E4b GREEN HOLD (relay `06b3a866`) happened at full smoke on candidate `84250807`.
- The Step 0 pin inventory missed `tests/e2e/household.spec.ts:37`. That line looks up the tab with the non-exact selector `getByRole('tab', { name: 'History' })`.
- The approved new tab "Body history" also matches that selector, so Playwright's strict mode fails at 1280 and 1600.
- The product is correct: the real History tab is the one focused.

Owner (Tân), 2026-12-21, verbatim: "Duyệt thêm file".
1. The E4b scope gains `tests/e2e/household.spec.ts`: 16 E4b paths, and 22 paths in the E4 union.
2. The only edit on line 37 is to add `exact: true`. The focus assertion and its expected value do not change, and nothing else in the file changes.
3. Before the change, the Orchestrator searched every unit test and every `tests/e2e` file. This is the only non-exact "History" selector.

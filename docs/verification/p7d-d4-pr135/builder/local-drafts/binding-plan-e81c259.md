# P7-D NPC Intents, Bonds, Arcs and Hidden Truths Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Every NPC picks a weekly leisure intent with readable reasons, forms bonds with other NPCs, climbs a five-stage bond arc that ends in a lord road trait, and may hide one of four secrets that the Player answers when it comes out.

**Architecture:**
- **Data and state (D1):** one new data file `npc-bonds.json`; each NPC gets `intent`, `arc`, `secret` (new last keys of `WorldNpc`) and `interaction.lastRefusedWeek`; the NPC world state gets `bonds`; the Player gets `road`. D1 defines the full v17 shape, so the ruleset moves once (16 → 17) with `upgrade-v16.ts`, and v14/v15 chain through it.
- **End Week (D2, D3):** new steps inside `runInteractionWeek`, in spec §10 order; bond effects on work Stress live in `npc-life-week.ts` and read last week's bonds.
- **Commands (D3):** `ANSWER_SECRET`; lord trait effects hook into existing commands.
- **UI (D4):** NPC sheet rows, a secret card, a Homes marker, the profile trait and report lines.

**Tech Stack:** TypeScript, Svelte 5, Vite, Vitest, Playwright, IndexedDB (DATA-01). No new dependencies.

**Spec:** `docs/superpowers/specs/2026-12-12-p7d-intents-bonds-design.md` v0.1 on `docs/p7-npc-design` at `4881a19`, G1 approved by Tân, 2026-12-12, verbatim: "Duyệt P7-D, NPC-VOICE làm ngay sau P7-D". Direction: `2026-11-17-p7-npc-direction.md` v0.5.

**Plan approval:** the owner (Tân) approved this plan on 2026-12-12, verbatim: "Duyệt plan, giao D1". This includes the plan's own calls (Decisions 1–11, the one ruleset bump 16 → 17 in D1, the per-PR allowlist and Review Focus 1–5).

**Base:** `main` `c0061fe` (R-037 #130).

---

## Global Constraints

- **LAW-02:** core and simulation stay pure TypeScript; the UI reads state and dispatches commands only.
- **LAW-03:** every draw uses `npcLifeRandom(worldSeed, <salt>)` with the salts in Decision 4; reload between commands gives the same next result; End Week for 100 NPCs stays under 50 ms per tick. Existing NPC generation draws are unchanged: the secret uses its own salt.
- **LAW-04:** a refused or invalid command changes nothing; every stat is an integer in [0, 100]; the Decision 3 invariants hold after every command and every End Week.
- **LAW-06:** ruleset `tile-society-17`; a v16 save upgrades through `upgrade-v16.ts` with the Decision 5 defaults and no other change; v14 and v15 saves chain v14 → v15 → v16 → v17 in every load path that upgrades today; older checkpoints keep their current refusal.
- **Data:** every number TRIAL and in `npc-bonds.json` (or the existing `npc-interaction.json`), none in code; validator errors `npc-bonds.json#<path>: <rule>`; JSON imports use `with { type: 'json' }`.
- **Copy:** English only, ledger style, short and non-graphic; public text never names other games; bands have text labels, never colour alone.
- **UI:** PC first; e2e at 1280 and 1600; existing 320/375 tests keep passing; every new control has a keyboard path and a disabled reason; first download stays under 200,000 B gzip (new UI goes in the lazy NPC sheet and report chunks).
- **Tests:** RED before product edits (Claude dry-runs RED at the base); no assertion, value, timeout or threshold loosened; a new per-test timeout is an owner decision.
- **Step 0:** every PR starts with a read-only preflight HOLD listing every existing test, fixture, pin, literal or file outside the allowlist it changes, file:line before → after, each line pinned with `git show origin/main:<file> | sed -n`.
- **Gates** at the exact head on a quiet machine: `git diff --check origin/main...HEAD`, lint, typecheck, `check:architecture`, `test:architecture`, `npm test`, build; then `CI=1 npm run test:smoke` in the same shell. Builder runs tests only through `_shared/haven-run.cjs`.
- **Evidence (AGENTS.md §6):** `docs/verification/p7d-pr<N>/`; `SHA256SUMS.txt` covers every file except itself.
- **Merge:** rebase each PR onto the latest main and re-run gates and smoke at the rebased head before G5. Only dot or Tân merges.

## Decisions

1. **Data** `packages/core/src/data/npc-bonds.json`, validated by `validateNpcBonds` in `data/validate.ts`, exported as `NPC_BONDS` from `core/src/bonds/catalog.ts`. A factor contribution is `trunc(weight × factor / 100)`; every factor is an integer 0–100.
   ```
   { "marker": "TRIAL",
     "drives": { "needDecay": 10, "emotionEase": 5, "sadnessOnRefusal": 10 },
     "intents": {
       "rest":           { "enabled": true,  "base": 0,   "weights": { "stress": 100, "sadness": 60, "arousal": -40 } },
       "hobby":          { "enabled": true,  "base": 30,  "weights": { "lowStress": 40, "venueOpen": 20, "arousal": -30 } },
       "seekPlayer":     { "enabled": true,  "base": -20, "weights": { "arousal": 60, "affection": 40, "attraction": 30, "intimacyUnmet": 40,
                                                                       "resentment": -60, "fear": -40, "refusedRecently": -50 } },
       "socialise":      { "enabled": true,  "base": 10,  "weights": { "recognitionUnmet": 50, "friends": 30, "stress": -40 } },
       "seekNpcPartner": { "enabled": true,  "base": -40, "weights": { "loverLonely": 100, "loverCloseness": 30, "loverRivalry": -50 } },
       "seekMan":        { "enabled": false, "base": 0,   "weights": { "arousal": 0, "lust": 0, "mind": 0 } } },
     "outcomes": { "restStress": -8, "hobbyStress": -4, "hobbyJoy": 5, "socialiseRecognition": 10, "partnerArousalDivisor": 2, "partnerIntimacy": 50 },
     "factorLabels": { "stress": "high Stress", "sadness": "sad", "arousal": "high Arousal", "lowStress": "low Stress", "venueOpen": "a venue is open",
                       "affection": "fond of you", "attraction": "drawn to you", "intimacyUnmet": "longs for closeness", "resentment": "resents you",
                       "fear": "afraid of you", "refusedRecently": "you refused her", "recognitionUnmet": "wants to be noticed", "friends": "has friends here",
                       "loverLonely": "her lover is lonely too", "loverCloseness": "close to her lover", "loverRivalry": "quarrels with her lover",
                       "lust": "high Lust", "mind": "Dark Mind" },
     "venues": { "tavern": "music" },
     "bonds": { "maxPerNpc": 5, "newPerWeek": 1, "startCloseness": 10, "met": 2, "sharedHobby": 1, "notMet": -1,
                "rivalJealousy": { "jealousyMin": 50, "affectionMin": 60, "add": 2 }, "rivalMind": { "gap": 40, "add": 1 }, "rivalDecay": -1,
                "lovers": { "closenessMin": 80, "neglectMin": 3, "chancePercent": 10, "endBelow": 60 },
                "mindPull": { "closenessMin": 60, "step": 1 },
                "home": { "friendMin": 60, "friendDivisor": 2, "rivalMin": 60, "rivalAdd": 1 },
                "jealousyRival": { "rivalryMin": 60, "add": 2 },
                "bands": { "friend": 40, "closeFriend": 60, "rival": 60 }, "friendsFactorPerFriend": 25 },
     "arcs": { "templates": { "slave":    { "name": "Bound",    "stages": ["Wary", "Compliant", "Attached", "Devoted|Broken", "Yours"] },
                              "servant":  { "name": "Retainer", "stages": ["Stranger", "Trusted", "Confidant", "Loyal", "Sworn"] },
                              "lifelong": { "name": "Beloved",  "stages": ["Fond", "Close", "Intimate", "Beloved", "Bound for life"] } },
               "gates": [ { "any": [["familiarity", 20]], "weeks": 2, "road": false },
                          { "any": [["trust", 30], ["obedience", 40]], "weeks": 3, "road": false },
                          { "any": [["affection", 50], ["obedience", 60]], "weeks": 4, "road": false },
                          { "any": [["affection", 65], ["fear", 60]], "weeks": 4, "road": true },
                          { "any": [["affection", 75], ["obedience", 80]], "weeks": 5, "road": true } ],
               "road": { "lightMax": 40, "darkMin": 60 } },
     "lordTraits": { "tierMax": 3,
       "light": { "name": "Beloved Lord", "newNpcTrust": 5, "newNpcAffection": 5, "slowNeglectAtTier": 3,
                  "harshResentment": 2, "harshAffectionMin": 60 },
       "dark":  { "name": "Feared Master", "slaveConsent": 5, "slaveObedience": 1, "jealousyPerTierPercent": 50, "kindPerTierPercent": -10 } },
     "secrets": { "sharePercent": 15, "types": ["spy", "debtor", "noble", "thief"], "revealWeeks": 8,
                  "skill": { "fromWeek": 3, "trustMin": 40, "divisor": 4 },
                  "reveal": { "spy": "was a spy for a rival house.", "debtor": "fled a debt she cannot pay.",
                              "noble": "is a noble in hiding.", "thief": "has been stealing." },
                  "answers": {
                    "spy":    { "accept": { "trust": 10 }, "punish": { "fear": 10, "resentment": 10 }, "use": { "wages": 4, "resentment": 5, "mind": 3 } },
                    "debtor": { "accept": { "wages": -6, "trust": 15, "affection": 5 }, "punish": { "fear": 8, "resentment": 8 }, "use": { "obedience": 15, "resentment": 5 } },
                    "noble":  { "accept": { "trust": 10, "respect": 5 }, "punish": { "fear": 10, "resentment": 12 }, "use": { "wages": 8, "resentment": 10, "mind": 3 } },
                    "thief":  { "accept": { "trust": 8 }, "punish": { "fear": 8, "resentment": 8, "obedience": 5 }, "use": { "wages": 3, "mind": 5 } } } } }
   ```
   `wages` is a multiple of `wageMilli[0]` in `npc-generator.json` (1,000 milli today), applied to `player.purse.moneyMilli`. "Devoted|Broken" is the stage-4 name for the Light and Dark road. A lord-trait value is per tier (multiplied by tier). Each intent has exactly three weights except `seekPlayer` and the validator requires ≥ 3. Factor values: `stress`, `sadness`, `arousal`, `lust`, `affection`, `attraction`, `resentment`, `fear` as stored; `lowStress = 100 − stress`; `intimacyUnmet = 100 − needs.intimacy`; `recognitionUnmet = 100 − needs.recognition`; `venueOpen`, `refusedRecently`, `loverLonely` are 0 or 100; `friends = min(100, friendsFactorPerFriend × bonds with closeness ≥ bands.friend)`; `loverCloseness`, `loverRivalry` read the lover bond; `mind` is Mind.
2. **Types** in `core/src/bonds/types.ts`:
   ```
   type IntentId = 'rest' | 'hobby' | 'seekPlayer' | 'socialise' | 'seekNpcPartner' | 'seekMan';
   interface NpcIntent { id: IntentId; week: number; hobby: string | null; factors: [string, string, string] }
   interface NpcArc { stage: 0 | 1 | 2 | 3 | 4 | 5; stageWeek: number; road: 'light' | 'dark' | null }
   type SecretId = 'spy' | 'debtor' | 'noble' | 'thief';
   type SecretAnswer = 'accept' | 'punish' | 'use';
   interface NpcSecret { id: SecretId; sinceWeek: number; revealed: boolean; answer: SecretAnswer | null }
   interface NpcBond { a: string; b: string; closeness: number; rivalry: number; lovers: boolean; since: number }
   interface LordRoad { light: number; dark: number; trait: { road: 'light' | 'dark'; tier: 1 | 2 | 3 } | null }
   ```
   `WorldNpc` gains `intent: NpcIntent | null; arc: NpcArc; secret: NpcSecret | null` after `interaction`; `NpcInteraction` gains `lastRefusedWeek: number | null`; `NpcWorldSessionState` gains `bonds: NpcBond[]` after `npcs` (Character Life inherits it); `PlayerCharacter` gains `road: LordRoad` after `actions`.
3. **Invariants** in `core/src/bonds/invariants.ts` (`isNpcIntent`, `isNpcArc`, `isNpcSecret`, `isNpcBondList(raw, npcs)`, `isLordRoad`), wired into `validNpcList`, `isNpcWorldSessionState` and `isPlayerCharacter`: intent week ≤ current week and factors are known labels; stage 0–5, `stageWeek` ≤ current week, road non-null iff stage ≥ 4; secret `sinceWeek` ≤ current week, `answer` non-null only when revealed; bonds: both ids owned, `a < b`, unique pairs, closeness and rivalry 0–100 integers, `since` ≤ current week, ≤ `maxPerNpc` per NPC, ≤ 1 lover per NPC; road counts non-negative integers, trait null iff both counts 0, else tier = `min(tierMax, count[trait.road])` and that count > 0.
4. **Seeded salts** (`npcLifeRandom(worldSeed, salt)`): secret `<npcId>:secret`; intent tie `intent:<week>:<npcId>`; meeting shuffle `bond-meet:<week>`; lovers `lovers:<week>:<a>:<b>`; secret reveal `secret-reveal:<week>:<npcId>`. `secretFor(seed: number, npcId: string): SecretId | null`: first draw `< sharePercent / 100` → `types[floor(second draw × 4)]`, else null.
5. **Ruleset and upgrade (D1).** `tile-society-16` → `17` in `trial/society.ts`, `data/tuning.json`, `data/validate.ts`. New `persistence/src/upgrade-v16.ts` (`V16_RULESET`, `upgradeV16City`, `upgradeV16WorldSession`, `upgradeV16NpcWorldSession`, `upgradeV16Session(raw, week)`), shaped like `upgrade-v15.ts`: each NPC gets `intent: null`, `arc: { stage: 0, stageWeek: week, road: null }`, `secret` from `secretFor` with `sinceWeek: week`, `interaction.lastRefusedWeek: null`; the state gets `bonds: []`; the Player gets `road: { light: 0, dark: 0, trait: null }`. The v15 functions hand their v16 snapshot to the v16 functions the way the v14 functions use the v15 ones today; `session-records.ts`, `character-life-save.ts`, `world-session-save.ts` and the UI loaders (`ui/src/character-life-session.ts`, `world-npc-session.ts`, `world-session.ts`) accept v16 like v15. `generateNpc` gives new NPCs `intent: null`, arc stage 0 at the generation week, `secret` from `secretFor` with `sinceWeek` = generation week, `lastRefusedWeek: null`. New games start with `bonds: []` and the zero road.
6. **End Week (D2, D3)** inside `runInteractionWeek` (`simulation/src/npc-interaction-week.ts`, called at `character-life-command.ts:140`), in this order, NPC id order inside each step: (a) existing pending-refusal resolution, Order rest, jealousy (+ `jealousyRival.add` when a rival of hers got attention, from stored bonds), `weeksNeglected`, request expiry (sadness + `sadnessOnRefusal`); (b) drives (Decision 1 `drives`); (c) intents: score, choose, outcomes, `seekPlayer` → requests (cap `requests.perWeek` from `npc-interaction.json`, highest score then id; NPCs over the cap reported as `unasked`); (d) bonds: meetings, new bonds, drift, lovers start/end, removal, Mind pull; (e) arcs and lord road (D3); (f) secret reveals (D3); (g) existing lock clearing and the next week's log. The Stress-at-home effect is applied in `npc-life-week.ts:23` from the stored bonds.
7. **Requests.** `requests.arousalMin` and `requests.affectionMin` leave `npc-interaction.json` and its validator in D2; `ANSWER_NOTICE` decline sets `lastRefusedWeek = week` and sadness + `sadnessOnRefusal`. `refusedRecently` is 100 when `lastRefusedWeek ≥ week − 1`.
8. **Leaving.** Every path that removes an NPC (`household-week.ts:87`, `npc-acquisition.ts:135`) also removes her bonds (D2).
9. **Report.** `InteractionReport` gains optional `unasked: string[]`, `bonds: { a: string; b: string; kind: 'friend' | 'closeFriend' | 'rival' | 'lovers' | 'loversEnded' }[]` (a band first crossed this week), `arcs: { npcId: string; stage: number; road: 'light' | 'dark' | null }[]`, `trait: LordRoad['trait']` (only when it changed), `secrets: string[]` (revealed this week); each omitted when empty, so weeks without these events keep their bytes.
10. **Commands (D3).** `ANSWER_SECRET { npcId, answer: SecretAnswer }` in new `simulation/src/npc-secret-command.ts`, routed by `character-life-command.ts`, with `expectedRevision`. Codes `UNKNOWN_NPC`, `NO_SECRET` (none or not revealed), `ALREADY_ANSWERED`, `NO_MONEY` (debtor accept with `moneyMilli` below the cost), `STALE_COMMAND`. Effects per Decision 1, once; history counter `secret.<answer>` +1.
11. **Lord trait hooks (D3).** Light: `npc-acquisition.ts` adds `newNpcTrust × tier` and `newNpcAffection × tier` to a newly acquired NPC; at tier ≥ `slowNeglectAtTier`, `weeksNeglected` rises only on even weeks; Discipline and a force success add `harshResentment × tier` resentment to every other owned NPC with affection ≥ `harshAffectionMin`. Dark: `consentChance` adds `slaveConsent × tier` for slaves; every slave gains `slaveObedience × tier` obedience at End Week; jealousy gains × `(100 + jealousyPerTierPercent × tier) / 100`; Praise and Gift affection × `(100 + kindPerTierPercent × tier) / 100`; all rounded toward zero.

## File allowlist

```
PR D1  core: data/npc-bonds.json (new), data/validate.ts (validateNpcBonds, ruleset 17), data/tuning.json (ruleset),
       bonds/catalog.ts, types.ts, invariants.ts, secrets.ts (new), world/npc.ts (keys, validators), world/npc-generator.ts (new NPC fields),
       createNpcWorldSession in world/npc.ts (bonds), interaction/types.ts + rules.ts + invariants.ts (lastRefusedWeek),
       character/types.ts + character/validate.ts (road), trial/society.ts (ruleset), index.ts
       persistence: upgrade-v16.ts (new), upgrade-v15.ts (chain), session-records.ts, character-life-save.ts, world-session-save.ts, index.ts
       ui: character-life-session.ts, world-npc-session.ts, world-session.ts (accept v16)
       tests: new; fixtures/society-v17 (new); golden + path diff; edits approved at Step 0
PR D2  core: bonds/rules.ts (new: factor values, scores, bands), data/npc-interaction.json + validate.ts (drop request thresholds)
       simulation: npc-bonds-week.ts (new: drives, intents, bonds), npc-interaction-week.ts (order, requests), npc-life-week.ts (Stress at home),
       household-week.ts (decline: lastRefusedWeek, sadness; leaving drops bonds), npc-acquisition.ts (sell/release drop bonds), trial/types.ts (report)
       tests: new; edits approved at Step 0
PR D3  core: bonds/rules.ts (gates, road, trait), interaction/rules.ts (Dark consent term)
       simulation: npc-arcs-week.ts (new: arcs, road, reveals), npc-secret-command.ts (new), npc-interaction-week.ts, npc-interaction-command.ts (trait hooks),
       npc-acquisition.ts (Light new-NPC bonus), character-life-command.ts (routing)
       tests: new; edits approved at Step 0
PR D4  ui: npc-bonds-view.ts (new), NpcBondsPanel.svelte (new), NpcSecretCard.svelte (new), NpcSheet.svelte, npc-sheet-view.ts, Homes panel marker,
       CharacterProfile.svelte (trait), report-letters.ts, SoloWeekReport.svelte
       tests: new unit + tests/e2e/npc-bonds.spec.ts (new); edits approved at Step 0
```

## Review Focus

1. **Loading a v15 or v14 save with NPCs.** It upgrades straight to v17; every owned NPC gets the same secret as a fresh generation would give her id and seed, with `sinceWeek` = the load week, so no secret reveals at the first End Week (D1).
2. **A full Retainers' Hall.** With 20 NPCs at one home and empty bonds, one End Week creates at most one new bond per NPC, no NPC passes 5, and 100 NPCs × 60 weeks stays under the tick budget (D2).
3. **Selling an NPC who has a lover.** Her bonds go with her; her lover's `lovers` flag clears with the bond and the invariants hold on the next save (D2).
4. **Debtor accept with too little Money.** `ANSWER_SECRET` fails `NO_MONEY` and the state is byte-identical; with exactly enough Money it succeeds and the purse reaches 0 (D3).
5. **Status change mid-arc.** A servant at stage 3 who becomes lifelong keeps stage 3 and shows the Beloved stage name; a Dark NPC whose Mind returns to 50 stays at stage 4 and does not reach 5 (D3).

---

## PR D1 — Data, state, ruleset 17

### Task D1.0: Step 0 preflight (HOLD)
List every test, fixture, pin and literal D1 changes (`WorldNpc` key lists, `NpcInteraction` key lists, `NpcWorldSessionState` and `PlayerCharacter` key lists, ruleset 16 literals and `historicalSocietyRuleset`, v15/v14 upgrade tests and path diffs, generator pins and hashes, golden files, UI loaders), file:line before → after, plus any file outside the allowlist. Confirm that no existing generator draw or hash changes. HOLD once.

### Task D1.1: Data file and validator
**Files:** `core/src/data/npc-bonds.json`, `data/validate.ts`, `bonds/catalog.ts`; test `core/src/bonds/__tests__/npc-bonds-data.test.ts` (new).
**Produces:** `NPC_BONDS`, `validateNpcBonds(raw: unknown): NpcBondsCatalog`, type `NpcBondsCatalog`.
- [ ] **Step 1: RED:** the file passes; a pin for every number and string in Decision 1; each malformed field fails with `npc-bonds.json#<path>: <rule>` (unknown factor, intent with < 3 weights, a factor without a label, gates not 5, `lightMax` ≥ `darkMin`, `sharePercent` outside 0–100, secret types not exactly the four, an answer key outside accept/punish/use, a venue building or hobby that does not exist, `seekMan.enabled` true).
- [ ] **Step 2:** run, expect FAIL (module missing). **Step 3:** implement. **Step 4:** GREEN; commit `feat(core): npc bonds data and validator`.

### Task D1.2: State, invariants, secrets, ruleset 17 and upgrade
**Files:** per allowlist D1 except Task D1.1's; tests `core/src/bonds/__tests__/npc-bonds-state.test.ts` (new), `persistence/src/__tests__/upgrade-v16.test.ts` (new).
**Consumes:** `NPC_BONDS`. **Produces:** the Decision 2 types and Decision 3 validators, `secretFor`, ruleset 17, `upgradeV16City`, `upgradeV16WorldSession`, `upgradeV16NpcWorldSession`, `upgradeV16Session(raw: unknown, week: number): CharacterLifeSessionState | null`, `V16_RULESET`.
- [ ] **Step 1: RED:**
  - a new game has `bonds: []` and `player.road = { light: 0, dark: 0, trait: null }`;
  - `generateNpc` keeps every existing field byte-identical to `main` for 50 seeds × 3 sources (compare all keys except the four new ones) and adds `intent: null`, arc stage 0 at the generation week, `lastRefusedWeek: null`, and `secret` equal to `secretFor(seed, id)` with `sinceWeek` = week;
  - `secretFor` over 2,000 ids gives a share between 13 % and 17 % and all four types; the same (seed, id) always gives the same answer;
  - each Decision 3 rule rejects its broken case (stage 6, road with stage 3, stage 4 without road, answer on an unrevealed secret, a bond to an unknown NPC, `a > b`, a duplicate pair, a sixth bond, two lovers for one NPC, a trait with both counts 0, tier 2 with count 1);
  - a v16 save upgrades with only the Decision 5 fields added (path diff), secrets match `secretFor` with `sinceWeek` = the save week; a v15 and a v14 save with NPCs reach v17 through the chain; every load path (Character Life file, IndexedDB records, NPC world file, UI loaders) accepts v16; a v13 save is still refused;
  - the round trip of 100 NPCs with 250 bonds is byte-identical and ≤ 1 MiB;
  - Review Focus 1.
- [ ] **Step 2:** run, expect FAIL. **Step 3:** implement; generate `society-v17/`; regenerate the golden once with the path diff (allowed: `npcs[*].intent|arc|secret`, `npcs[*].interaction.lastRefusedWeek`, `bonds`, `player.road`, ruleset id).
- [ ] **Step 4:** GREEN; commit `feat(core): npc bonds state and ruleset 17`.

### Task D1.3: D1 gates and evidence (Global Constraints).

---

## PR D2 — Intents and bonds

### Task D2.0: Step 0 preflight (HOLD): END_WEEK order tests, request threshold tests and pins (P7-C C2), `ANSWER_NOTICE` decline tests, npc-life-week Stress tests, sell/release/leave tests, report shape tests, tick budget test.

### Task D2.1: Drives and intents
**Files:** `bonds/rules.ts`, `npc-bonds-week.ts`, `npc-interaction-week.ts`, `household-week.ts`, `data/npc-interaction.json`, `data/validate.ts`, `trial/types.ts`; test `simulation/src/__tests__/npc-intents.test.ts` (new).
**Produces:** `intentFactors(session, npc: WorldNpc): Record<string, number>`, `intentScores(session, npc): { id: IntentId; score: number; top: [string, string, string] }[]`, `runIntentStep(session, input: { week: number; seed: number }): { requests: string[]; unasked: string[] }`.
- [ ] **Step 1: RED:** drives (need −10 to the floor 0, joy and sadness 5 toward 0, sadness +10 on expiry and on decline); each intent's score on a fixture NPC equals the hand-computed `base + Σ trunc(weight × factor / 100)`; a not-working NPC always rests; a `consentLocked` NPC never takes seekPlayer; `seekMan` is never chosen; `seekNpcPartner` only with a lover; ties break by the `intent:<week>:<npcId>` draw and repeat on reload; top three factors by absolute contribution, ties in data order; the week's hobby is the venue hobby, else `hobbies[week % 2]`; each outcome's exact deltas; requests from seekPlayer with cap 3 (score then id), none while another notice is open, the rest in `unasked`; the old Arousal 80 / affection 40 rule no longer creates a request on its own; `lastRefusedWeek` set by decline and read as `refusedRecently` this week and next, not the week after.
- [ ] **Step 2:** RED. **Step 3:** implement. **Step 4:** GREEN; commit `feat(simulation): npc weekly drives and intents`.

### Task D2.2: Bonds
**Files:** `npc-bonds-week.ts`, `npc-life-week.ts`, `household-week.ts`, `npc-acquisition.ts`, `npc-interaction-week.ts`; test `simulation/src/__tests__/npc-bonds-week.test.ts` (new).
**Consumes:** intents from D2.1. **Produces:** `runBondStep(session, input: { week: number; seed: number }): InteractionReport['bonds']`, `bondBand(bond: NpcBond): 'friend' | 'closeFriend' | 'rival' | 'friendRival' | 'lovers' | null`, `dropNpcBonds(state: NpcWorldSessionState, npcId: string): void`.
- [ ] **Step 1: RED:** meeting by shared home, by same Hobby intent and hobby, by Socialise at the same home; a first meeting creates closeness 10; the 5-bond and 1-new-per-week caps with the seeded shuffle; drift +2 met, +1 shared hobby, −1 not met; rivalry +2 (jealousy 49/50, affection 59/60), +1 (Mind gap 39/40), −1 otherwise; removal at 0/0; lovers at closeness 79/80, neglect 2/3, the 10 % draw, one lover each, end below 60; Mind pull at closeness 59/60 using start values; Stress at home: friend halves, rival +1, from last week's bonds; rival jealousy +2; selling, releasing or a leaving servant drops her bonds; the report lists bands first crossed; Review Focus 2 and 3; determinism; 100 NPCs × 60 weeks under the tick budget.
- [ ] **Step 2:** RED. **Step 3:** implement. **Step 4:** GREEN; commit `feat(simulation): npc bonds week`.

### Task D2.3: D2 gates and evidence.

---

## PR D3 — Arcs, lord trait, secrets

### Task D3.0: Step 0 preflight (HOLD): consent tests (P7-C C2), Praise/Gift/Discipline/force effect tests, acquisition tests, jealousy and neglect tests, command routing tests.

### Task D3.1: Arcs and the lord road trait
**Files:** `bonds/rules.ts`, `interaction/rules.ts`, `npc-arcs-week.ts`, `npc-interaction-week.ts`, `npc-interaction-command.ts`, `npc-acquisition.ts`; test `simulation/src/__tests__/npc-arcs.test.ts` (new).
**Produces:** `arcTemplate(npc: WorldNpc): 'slave' | 'servant' | 'lifelong'`, `arcStageName(npc): string`, `nextGate(npc, week): { any: [string, number][]; weeksLeft: number; road: boolean } | null`, `runArcStep(session, input): { arcs: InteractionReport['arcs']; trait: InteractionReport['trait'] }`.
- [ ] **Step 1: RED:** every gate at its edge (19/20, 29/30 or 39/40, 49/50 or 59/60, 64/65 or 59/60, 74/75 or 79/80) and its week minimum; one stage per week; the road at Mind 40/41 and 59/60; stage 4 waits between 41 and 59; stage 5 needs the road to still hold; stages never fall; the template switches on lifelong with the stage kept; completion counts and trait replace; tier cap 3; each Decision 11 hook at tiers 1 and 3 (Light: new NPC trust and affection, even-week neglect at tier 3, harsh resentment on others at affection 59/60; Dark: slave consent, slave obedience, jealousy multiplier, Praise and Gift multiplier); Review Focus 5.
- [ ] **Step 2:** RED. **Step 3:** implement. **Step 4:** GREEN; commit `feat(simulation): bond arcs and lord road trait`.

### Task D3.2: Secret reveal and answer
**Files:** `npc-arcs-week.ts`, `npc-secret-command.ts`, `character-life-command.ts`; test `simulation/src/__tests__/npc-secrets.test.ts` (new).
**Produces:** `runSecretStep(session, input): string[]`, `ANSWER_SECRET` (Decision 10).
- [ ] **Step 1: RED:** reveal at 7/8 weeks from `sinceWeek`; skill reveal only from week 3 and trust 39/40, at chance `negotiation / 4` % from its salt, repeatable on reload; every answer's exact effects for all four secrets (Money by `wageMilli[0]` multiples); each error code with the state byte-identical; a second answer fails `ALREADY_ANSWERED`; history counter; Review Focus 4.
- [ ] **Step 2:** RED. **Step 3:** implement. **Step 4:** GREEN; commit `feat(simulation): hidden truths reveal and answer`.

### Task D3.3: D3 gates and evidence.

---

## PR D4 — UI

### Task D4.0: Step 0 preflight (HOLD): NpcSheet tests, Homes panel tests, profile tests, report letter tests, first-download pins.

### Task D4.1: Sheet rows, secret card, profile trait, report lines
**Files:** per allowlist D4; tests `ui/src/__tests__/npc-bonds-view.test.ts` (new), `tests/e2e/npc-bonds.spec.ts` (new).
**Produces:** `npcBondsView(session, npcId): { intent: { label: string; reasons: string[] } | null; arc: { template: string; stage: string; road: string | null; next: string | null }; bonds: { name: string; band: string; closeness: number; rivalry: number }[]; secret: { text: string; answered: string | null; choices: { answer: SecretAnswer; effect: string; enabled: boolean; reason: string | null }[] } | null }`.
- [ ] **Step 1: RED:** the sheet shows "This week: <intent>" with three reasons, the arc row with the next gate in words, up to 5 bond rows with band text, nothing about an unrevealed secret, a revealed one as a card with Accept, Punish, Use and their effects (debtor Accept disabled "Not enough Money"), an answered one as one line; the Homes panel marks an unanswered secret with icon and text; the profile shows the trait, tier, benefit, downside and road counts; the report's "With your household" section has stage ups, new bands, reveals and "Wanted you; did not ask." lines grouped by NPC; keyboard path; 1280 and 1600; first download under 200,000 B; one 1280 screenshot each of the sheet and the secret card.
- [ ] **Step 2:** RED. **Step 3:** implement. **Step 4:** GREEN; commit `feat(ui): npc intents, bonds, arc and secret on the sheet`.

### Task D4.2: D4 gates and evidence.

## Corrections

### Correction 1 — D1 Step 0 decisions (2026-12-12)

Owner (Tân), verbatim, 2026-12-12, on the D1 Step 0 HOLD: "Duyệt cả 5 theo A (Recommended)". The five decisions, all option A:

1. **Allowlist.** PR D1 also edits `core/src/character/session.ts` (Player road default), `simulation/src/character-life-command.ts` (carry `bonds` into the world projection and back; End Week order and effects unchanged), `simulation/src/world-npc.ts` and `simulation/src/world-npc-apply.ts` (require and carry `bonds`). Nothing else.
2. **Storage.** v17 bonds are stored in a new IndexedDB row `world:bonds` (schemaVersion 1, value = the bond array) in `session-records.ts`; required for v17; a missing or invalid row fails with `StoreRecordError.ref === 'world:bonds'`; historical records have no row and v14/v15/v16 upgrades supply `[]`.
3. **Generator baseline.** `core/src/bonds/__tests__/fixtures/generator-v16.json` freezes 150 base results (`generateNpc(seed, 7, source, 0, 0)`, seeds 0–49 × guild, auction-house, slave-market) generated by Claude at `c0061fe`; it stays byte-identical.
4. **Tests.** New tests stay in their owning packages: `simulation/src/__tests__/npc-bonds-imports.test.ts` and `ui/src/__tests__/v16-load.test.ts` join the D1 test files; the 45 existing test edits listed in the Step 0 byte inventory are approved, and no others.
5. **Formats.** No new portable format: World files stay city/outside only, Character Life files carry NPCs; NPC-world data is covered through `upgradeV16NpcWorldSession` and `prepareNpcWorldSessionLoad`; a World file with NPC-world keys is still refused.

### Correction 2 — D1 RED questions answered by the owner in T3 (2026-12-12)

The Builder asked four questions in its T3 thread during RED; the owner (Tân) answered each in T3, verbatim (the chosen option):

1. "Use run: for passing checks (Recommended)": checks expected to pass (typecheck, edited control files) run as `run:` phases, not `red:`.
2. "Defer those fixture/hash edits to GREEN (Recommended)": the existing-test edits that point to `society-v17/` fixtures and the new `SOCIETY_TRIAL` hash literal move to GREEN, when the fixtures exist; all other RED expectation edits stay in RED.
3. "Approve the 49→101 pin correction (Recommended)": `persistence/src/__tests__/upgrade-v15.test.ts:63` save growth 49 → 101 bytes (bonds 11 + road 41), an edit Step 0 missed; recorded as an inventory correction.
4. "Preserve the historical input shape (Recommended)": in `v14-load.test.ts:22` only the migrated live argument and the expected output gain `bonds`; the historical v14 loaded argument keeps its original three keys.

### Correction 3 — D1 GREEN HOLD at v16-load.test.ts (2026-12-12)

GREEN stopped at `run:green-ui` (1 passed / 3 failed: L001, L002, L004, "Compared values have no visual difference"). Claude's probe at the GREEN working tree: product key order is correct (`city, outside, npcs, bonds, player, profiles`, as S001 pins); the test helper `expected()` appends `bonds` last; and the existing loaders return null-prototype objects from `captureSaveData` (behaviour on `main`), which `toStrictEqual` rejects while the existing loader tests use `toEqual`. Owner (Tân), verbatim, 2026-12-12: "Sửa 2 chỗ test (Recommended)". The fix, test-only:

1. `expected()` in `ui/src/__tests__/v16-load.test.ts` inserts `bonds: []` directly after `npcs`.
2. L001, L002 and L004 compare loader results with `toEqual` on the full object plus exact `JSON.stringify` byte equality (value and key order). No product change; no other assertion, value or timeout changes.

### Correction 4 — D1 GREEN HOLD at upgrade-v15.test.ts (2026-12-12)

GREEN stopped at `run:green-ex-persistence-upgrade-v15` (3 passed / 1 failed). The RED-edited oracle `expectedV17` sets Player `road` before `actions`; the product writes `character, profile, purse, needs, actions, road` (Decision 2, S001). Both JSON strings are 17,893 bytes with no value difference; only key order differs. This is the second test-oracle key-order defect (Correction 3 was the first), so it went to the owner under the anti-loop rule. Owner (Tân), verbatim, 2026-12-12: "Cho sửa cả loại lỗi này (Recommended)". The fix, test-only:

1. In any D1-edited or D1-new test, an expected-value oracle may reorder keys so Player `road` follows `actions` and session `bonds` follows `npcs`. No value, assertion kind, name or timeout changes; exact JSON byte comparisons stay.
2. The Builder lists every such edit (file:line, before → after) in GREEN-REPORT.md; Claude re-checks each. Any failure of another kind is a HOLD.

### Correction 5 — D1 GREEN HOLD at character-life-command.test.ts (2026-12-12)

GREEN stopped at `run:green-ex-simulation-character-life-command` (15 passed / 21 failed). Step 0 missed two expectations: the legacy world projection at line 28 omits `bonds` (now required, Correction 1 item 1) and the sorted session-key pin at line 125 omits `'bonds'`. Owner (Tân), verbatim, 2026-12-12: "Sửa 2 dòng + cùng loại (Recommended)". The fix, test-only:

1. Line 28 adds `bonds: s.bonds`; line 125 adds `'bonds'` to the sorted key list.
2. Same class elsewhere: when an existing test fails only because a hand-built state, projection or exact key list lacks a D1 field (`bonds`, `player.road`), the Builder adds that field with the session's own value. No other value, assertion kind, name or timeout changes.
3. The Builder lists every such edit (file:line, before → after) in GREEN-REPORT.md; Claude re-checks each. Any failure of another kind is a HOLD.

### Correction 6 — D1 GREEN HOLD at end-week-checks.test.ts (2026-12-12)

GREEN stopped at `run:green-ex-simulation-end-week-checks` (14 passed / 1 failed): "End Week makes no extra copy" pins 15 `structuredClone` calls; D1 made 16 because `world-npc-apply.ts:20` clones `session.bonds` on its own. Owner (Tân), verbatim, 2026-12-12: "Sửa code, giữ test 15 (Recommended)". The fix is product-only: `world-npc-apply.ts` clones `npcs` and `bonds` together in one `structuredClone` call and returns both detached values; the test and its value 15 stay unchanged.

### Correction 7 — D1 GREEN HOLD at character-life-session.test.ts (2026-12-13)

GREEN stopped at `run:green-ex-ui-character-life-session` (61 passed / 2 failed): the two "fix2 F1: pending migration keeps saved B…" tests pin 7 stored records at line 308; D1 stores 8 because of the approved `world:bonds` row (Correction 1 item 2), which Step 0 missed. Owner (Tân), verbatim: "Sửa 7→8 + cùng loại (Recommended)". The fix, test-only:

1. `ui/src/__tests__/character-life-session.test.ts:308`: 7 → 8.
2. Same class elsewhere (the four e2e specs included): when an existing test fails only because the stored record count or record list now includes `world:bonds`, the Builder adds 1 to that count or adds `world:bonds` to that list. No other value, assertion kind, name or timeout changes.
3. The Builder lists every such edit (file:line, before → after) in GREEN-REPORT.md; Claude re-checks each. Any failure of another kind is a HOLD.

### Correction 8 — D1 GREEN HOLD at mansion-rooms.spec.ts (2026-12-13)

GREEN stopped at `run:green-e2e-mansion-rooms` (8 passed / 8 failed: "World session is invalid; nothing was changed." after Build room, "Checkpoint must contain a valid complete Character Life session in Planning." on Save and Export). Claude's probe: core and simulation accept the same state and run `BUILD_ROOM`; the defect is `ui/src/TileManagement.svelte`, which holds the session as five variables (`city`, `outside`, `npcs`, `player`, `profiles`) and drops `bonds` on every command, save, export and load. Step 0 missed this production file. Owner (Tân), verbatim: "Thêm file, mang bonds theo (Recommended)". The fix:

1. `packages/ui/src/TileManagement.svelte` joins the PR D1 allowlist, only to carry a `bonds` variable beside `npcs` wherever the session is read, rebuilt, dispatched, saved, exported or loaded. No other UI or behaviour change.
2. The Builder reads every other `.svelte` and UI `.ts` file for the same defect. Any other hit is a HOLD with its list; the Builder does not fix it on its own.

### Correction 9 — D1 GREEN HOLD at typecheck (2026-12-13)

Correction 8 passed (mansion-rooms 16/16, the four edited e2e specs 51/51; the Builder audited all 64 non-test UI files and found no other session rebuild losing `bonds` or `road`). Typecheck then failed with 2 errors in `ui/src/__tests__/world-npc-session.test.ts:28,42`: its fixture helper returns `{ city, outside, npcs }` without `bonds`, the Correction 5 class, in a file outside the allowlist. Owner (Tân), verbatim: "Thêm file + gom phần còn lại (Recommended)". The fix:

1. `packages/ui/src/__tests__/world-npc-session.test.ts` joins the PR D1 allowlist; the helper destructures and returns `bonds` as well (two lines). No other change.
2. The Builder then runs the whole unit suite once. Any other test file outside the allowlist that fails only by the Correction 5 or 7 class is collected, not fixed, and reported in one HOLD with every file:line and proposed edit, for one owner decision.

### Correction 10 — D1 GREEN HOLD at the full unit run (2026-12-13)

Correction 9 applied; typecheck 0 errors. `npm test`: 3,928 passed / 1 failed. The only failure, collected per Correction 9 item 2: `simulation/src/__tests__/npc-interaction-week.test.ts:83` (W015, "renewing a servant resets exactly the forced term counter") expects an interaction object without the D1 field `lastRefusedWeek: null`; the other five values match. The file is outside the allowlist. Owner (Tân), verbatim: "Thêm file, thêm trường (Recommended)". The fix: `packages/simulation/src/__tests__/npc-interaction-week.test.ts` joins the PR D1 allowlist; the expected object adds `lastRefusedWeek: null`; `toStrictEqual` and every other assertion stay.

### Correction 11 — D1 HOLD at gate 1 (2026-12-13)

Correction 10 applied; `npm test` 3,929/3,929; commit `d1-2` = `f8fce3859e0a3ea9179dae688487bbb41463efca`. Gate 1 (`git diff --check origin/main...HEAD`) failed: `packages/core/src/bonds/__tests__/npc-bonds-data.test.ts:193: new blank line at EOF` (from the RED file committed in D1.1). Owner (Tân), verbatim: "Xóa dòng trống, chạy lại (Recommended)". The fix: remove only that trailing blank line (one normal final newline stays), in a new commit; then quiet, gates 1–7, smoke and push from the new head.

### Correction 12 — D1 HOLD at the full smoke (2026-12-13)

Correction 11 committed (`6e1123bf199a6b7a56eff72d4c97569d09de17b5`); gates 1–7 pass; unit 3,929/3,929; architecture 154/154. Smoke: 505 passed / 1 failed. The only failure: `tests/e2e/storage.spec.ts:113` (`fix2 F1: recovered legacy A cannot replace B saved while migration was blocked`) expects 7 stored non-system records and receives 8; the eighth is the approved `world:bonds` row (the Correction 7 class). The file is outside the allowlist. Owner (Tân), verbatim: "Sửa 7→8, chạy lại (Recommended)". The fix: `tests/e2e/storage.spec.ts` joins the PR D1 allowlist; only `expect(before).toHaveLength(7)` becomes `toHaveLength(8)`; every other assertion stays. New commit, then quiet, gates 1–7, full smoke and push from the new head.

### Correction 13 — D1 HOLD during the full smoke (2026-12-13)

Correction 12 committed (`92b91f9ed01d91c5f57fbc91aebcbb37259e459f`, tree `8511d496aac89d06a44725b546b3615f405635af`); `tests/e2e/storage.spec.ts` 24/24; gates 1–7 pass at that head (unit 3,929/3,929, architecture 154/154). While `smoke:d1-smoke-3` ran, the Builder's edit of the out-of-repo GREEN-REPORT.md failed its patch context check (no file changed); under the no-retry rule the Builder stopped the smoke and did not push. No product or test defect. Owner (Tân), verbatim: "Chạy lại smoke rồi push (Recommended)". The fix: no source change; at the same head run a new quiet phase and a new full smoke label; if the smoke passes, push using the gates already passed at that head (`gates:d1-gates-3`); the report is updated only after the smoke ends.

### Correction 14 — D1 Astra round 1 fixes (2026-12-13)

Astra round 1 at `92b91f9`: FAIL (thread mcp:0be76526-dfe2-4193-b227-a2601326b978; report `astra-review/astra-round1.md`). Scope, determinism, state, UI carry and test edits pass. Owner (Tân), verbatim: "Builder sửa P1 + 2 P2 + P3 (Recommended)". The fixes, all in files already on the D1 allowlist (no new path):

1. **P1.** `persistence/src/session-records.ts`: when the stored slot is v14, v15 or v16, a `world:bonds` row is unexpected; reading rejects it with `StoreRecordError.ref === 'world:bonds'` before any default is added (the same rule `upgrade-v16.ts:62` applies to portable input). Test in `persistence/src/__tests__/upgrade-v16.test.ts` (U005): a historical v16 slot plus a nonempty `world:bonds` row is rejected with that ref, and the stored rows stay byte-identical.
2. **P2 (validate before clone).** `session-records.ts`: validate the original `world:bonds` value and its week bound first, then detach the accepted value; a value that cannot be cloned or is malformed reports `StoreRecordError('world:bonds')`, never a native clone error. Test in U005.
3. **P2 (portable tool).** `simulation/src/__tests__/fixtures/p7d-d1-path-diff.ts`: no hard-coded private path; the delivery copy is written only when the caller supplies a destination (argument or environment variable); verification mode on a clean checkout needs no outside directory.
4. **P3.** `ui/src/__tests__/v16-load.test.ts`: the current v17 load case uses a fixture with one valid bond and a nonzero valid road, keeping the full-result and JSON byte comparisons.

New commit(s), then quiet, gates 1–7, full smoke and push; then Astra round 2.

### Correction 15 — D1 Astra fix HOLD at typecheck (2026-12-13)

Correction 14 RED reproduced both persistence defects; GREEN passed 11/11 on the touched tests; the tool ran in verification mode with no destination. Typecheck then failed (TS2345) at `persistence/src/__tests__/upgrade-v16.test.ts:175–178`: the new U005 row's `schemaVersion: 1` widens to `number`, while `StoredRecord` requires the literal `1`. Owner (Tân), verbatim: "Sửa `1 as const`, đi tiếp (Recommended)". The fix: only `schemaVersion: 1` → `schemaVersion: 1 as const` at that line; no value or assertion changes.

### Correction 16 — D1 Astra round 2 fixes (2026-12-13)

Astra round 2 at `41f8d75`: FAIL (thread mcp:17c6f681-3d43-421d-a50b-23d653cbc98c; report `astra-review/astra-round2.md`, SHA-256 71bfffae…). P1 closed; both open findings are in the `world:bonds` reader of `persistence/src/session-records.ts` for direct in-memory callers. This is the second miss at the same place, so it went to the owner under the anti-loop rule. Owner (Tân), verbatim: "Sửa 2 P2 rồi review vòng 3 (Recommended)". The fixes, in files already on the D1 allowlist:

1. **P2 (week check outside the row boundary).** Every check of the original `world:bonds` value, including the saved-week bound, runs inside the row-specific error boundary; any exception there reports `StoreRecordError('world:bonds')` with the existing message. Test in `persistence/src/__tests__/upgrade-v16.test.ts` (U005): an array whose element access throws reports that exact class, ref and message.
2. **P2 (clone changes shape).** After the detached copy is made, it is validated against the same bond and saved-week contract before it is returned; a mismatch reports `StoreRecordError('world:bonds')`. Test in U005: a Date-backed object with a plain prototype and the six valid bond fields is rejected with that ref, and the original rows stay unchanged.

RED first, then one new commit; then quiet, gates 1–7, full smoke and push; then Astra round 3.

### Correction 17 — D2 Step 0 decisions (2026-12-13)

Base `main` `e74dc8f` (D1 #131 merged). Step 0 packet: `p7d-prD2/STEP0-HOLD.md` (SHA-256 `fdb7d923b71a7d5295701f750e7178cfcf9461733b10f8fb615349e2fd7d5c14`) and `STEP0-byte-inventory.json` (`d675d2a436cc9fcccf4e79c69ff2544624053b5efeb870cc745c490c8e8583b6`). Owner (Tân), verbatim, 2026-12-13: "Duyệt cả 9 theo A (Recommended)". The nine decisions, all option A as written in §0 of the packet:

1. **Scope and legacy oracles.** The 24 paths in packet §§10–11 are the PR D2 allowlist: production P01–P12 (adds `core/interaction/types.ts`, `core/index.ts`, `simulation/index.ts`, `simulation/character-life-command.ts`; `trial/types.ts` is not edited because `InteractionReport` already has the D2 fields), the ten existing test files with expectation rows E01–E20 exactly as listed, and the two new simulation tests. The old delegated-parity oracles in `character-life-command.test.ts` (E19) and `society-stock-integrity.test.ts` (E20) keep full equality and apply `runInteractionWeek` for the D2 layer. No other existing expectation changes.
2. **Rivalry and home stacking.** Jealousy and Mind-gap triggers add 2 + 1 = 3 together; decay −1 only when neither holds. At a home, any qualifying friend halves the positive work Stress rise once and any qualifying rival adds 1 once; no per-neighbour stacking; the −5 rest term is untouched. Order: Authority → lazy multiplier → friend division → rival addition → one final truncation and clamp.
3. **Rival jealousy.** +2 once to the base gain when any stored rival (rivalry ≥ 60) received completed attention, before the base cap 10, own-attention halving, trait scaling and the final truncation; affection ≥ 60 eligibility and no-attention decay stay.
4. **Expiry and unasked.** Decision 6 order is literal: expiry sadness +10 in (a), then emotionEase −5 in (b). Only a request decline stamps `lastRefusedWeek`. An NPC with an open renewal or lifelong notice is neither a request candidate nor in `unasked`; `unasked` lists eligible Seek Player candidates beyond cap 3.
5. **Meeting algorithm.** Unique (a, b) candidate pairs from home and hobby groups, sorted by ids, Fisher–Yates shuffled with only `bond-meet:<week>`, then admitted greedily while both endpoints have fewer than 5 bonds and no new bond this week. Candidate generation is O(N²) within a group (at most 4,950 pairs at 100 NPCs); the 50 ms tick budget is measured, and a miss is a HOLD.
6. **Imported fractional factors.** Factor reads use clamp(trunc(stored value)) and never rewrite the save; every written value is clamp(trunc(old + delta)).
7. **Report delivery.** D2 emits and freezes the optional report fields only; the `unasked` and bond lines are rendered in D4. UI code stays byte-identical in D2.
8. **Recovery and bands.** Intent relief that crosses `stressResume` 80 recovers a not-working NPC exactly once through the existing event helper and recovered report union. `bondBand` priority: lovers, friendRival (friend ≥ 40 and rival ≥ 60), rival, closeFriend, friend, null. Every threshold newly crossed in a tick is reported (friend, closeFriend, rival, then lovers/loversEnded), pairs in id order, no repeat on stable bands. Removal and lover end use post-drift values; Mind pull uses post-drift eligible bonds and start-of-step Minds.
9. **Post-Mansion recovery.** A narrow reconciliation in `character-life-command.ts` after the Mansion step resumes an NPC whose Stress reaches 80 there, once, through `recordNpcLifeEvent` and the sorted frozen recovered union (new test B034). No Mansion math or order change.

Packet note (B026, not applied by the Builder's failed evidence patch; binding here): `RELEASE_NPC` covers all three statuses; the renewal path `ANSWER_NOTICE → release` covers servants only, so no slave renewal fixture is used.

### Correction 18 — D2 RED B001 mock export (2026-12-13)

RED at `e74dc8f` (Builder report `p7d-prD2/delivery/RED-REPORT.md`; Claude's independent dry-run in the same worktree, `p7d-prD2/claude-dryrun-red.txt`): 77 failed / 219 passed over the 12 files, typecheck 0 errors; 76 failures match their Step 0 predictions. B001 fails for the wrong reason: `npc-bonds-week.test.ts:10` mocks `@haven/core` with `{ ...actual, npcLifeRandom }`, and reading the missing `bondBand` from that mock throws `[vitest] No "bondBand" export is defined on the "@haven/core" mock` before the §12.0 `typeof` assertion. Owner (Tân), verbatim, 2026-12-13: "Sửa dòng mock, chạy lại B (Recommended)". The fix, test-only: the mock factory at line 10 also returns the key `bondBand` with the actual module's value (undefined at base), so B001 fails with `Missing core export bondBand`; no assertion or value changes. Re-run file B at base before GREEN: 32 failed / 2 passed, B001 first failure `Missing core export bondBand`.

### Correction 19 — D2 GREEN HOLD at the full unit run (2026-12-13)

D2.1 committed (`8a1074cee2ea44a4bb895fb011f87c44edcb28e1`); D2.2 uncommitted, its 12 owning files 296/296 and typecheck 0 errors. `npm test`: 3,983 passed / 3 failed, all in `simulation/src/__tests__/mansion-week.test.ts:113` ("applies only funded Bedroom level … terms", cases [2, 50], [3, 50], [3, 100]), a file outside the allowlist that Step 0 missed. The NPC starts at Stress 10; P7-A rest −5 and the new D2 Hobby relief −4 leave 1, so funded Bedroom relief −2 hits the floor 0 and the relative assertion `funded = unfunded − 2` expects −1. Test-data defect, not a product defect. Owner (Tân), verbatim, 2026-12-13: "Thêm file, Stress 10→20 (Recommended)". The fix, test-only: `mansion-week.test.ts` joins the PR D2 allowlist (25 paths); in that one parameterised block only `s.npcs[0].life.stress = 10` becomes `= 20`; every assertion stays. Then the full unit run again, `commit:d2-2`, quiet, gates, smoke and push.

### Correction 20 — D2 Astra round 1 fixes (2026-12-13)

Astra round 1 at `71937da`: FAIL (thread mcp:b7681f04-65b8-40b3-b85e-448ba416389e; report `astra-review/astra-round1.md`, SHA-256 `325451bf…`). Scope, draws, rules, departures and test edits pass. Owner (Tân), verbatim: "Sửa P1 + P2 (1)(3) (Recommended)". P2 (2) (meeting pairs generated within home/hobby groups) is a speed change only; under the owner's no-perf-mid-WP rule it is done only if Claude's 100-NPC tick measurement misses 50 ms. The P3 notes are not changed. Every fix is in files already on the 25-path D2 allowlist; a new path is a HOLD.

1. **P1 (shared drive records).** Every End Week and every `ANSWER_NOTICE` decline gives each NPC it writes its own `character.needs` and `character.emotions` objects (shallow copies) before the first write to either, so a live roster whose NPCs share one needs or emotions object gives the same result as its JSON round trip. In End Week the copy happens once for every NPC right after the roster is cloned and before any step that writes needs or emotions (expiry sadness, drives, intents); in the decline path it happens for the answered NPC before the sadness write (`household-week.ts:145`). The command input stays unchanged. Tests in `npc-bonds-week.test.ts`: (a) End Week on two neutral Hall NPCs, both intimacy 100 and Hobby intent, the second sharing the first's `needs` object, equals End Week on `JSON.parse(JSON.stringify(input))` (each finishes at intimacy 90), and the input is deep-equal to a snapshot taken before the call; (b) the same with a shared `emotions` object; (c) a declined request whose NPC shares `emotions` with another NPC raises only the answered NPC's sadness.
2. **P2 (1) (report order).** The End Week report lists `npcLife.exhausted` and `npcLife.recovered` in ordinal id order, whatever the roster order; the state roster order is not changed. Test in `npc-bonds-week.test.ts`: two working Hall residents on distinct valid posts, both Stress 95, a stored rival bond at rivalry 60 with closeness below 60, neutral traits, no Authority reduction; End Week with the roster and profiles in id order and reversed gives the same `npcLife.exhausted` (both ids, ascending) and the same per-id state.
3. **P2 (3) (Authority wiring).** An additive public-command test in `npc-life-week.test.ts` after E15 (E15 unchanged): End Week where the opening and closing Authority differ, with the NPC's starting Stress high enough that neither value reaches the 0 floor, asserts the exact final Stress from the closing Authority and that it differs from the opening-Authority value (both numbers worked out in the test comment).

RED first: tests 1(a)–(c) and 2 fail at `71937da` for the stated reason; test 3 guards a regression and may pass (record it). Then GREEN, the full unit run, one commit, quiet, gates 1–7, full smoke and push; then Astra round 2.

### Correction 21 — D2 Astra round 2 fix: each NPC owns its records (2026-12-13)

Astra round 2 at `e3766f9`: FAIL (thread mcp:b98d66ad-c5d4-4d48-8593-e269d518be0a; report `astra-review/astra-round2.md`, SHA-256 `5011c927…`). Correction 20 items 2 and 3 are closed; item 1 closed only needs and emotions. New P1: two NPCs may share any nested record (`interaction`, `relationshipToPlayer`, `household`, experience), and a whole-session `structuredClone` keeps that sharing, so a write to one NPC reaches the other live but not after a save round trip (decline: `lastRefusedWeek` `[3, 3]` live vs `[3, null]` reloaded; End Week neglect `[2, 2]` vs `[1, 1]`). This is the second round on the same shared-record issue; under the anti-loop rule it went to the owner. Owner (Tân), verbatim: "Sửa tận gốc (Recommended)" — fix it at the clone points of End Week and the household command, so no NPC in the result shares a record with another NPC.

1. **End Week (`character-life-command.ts`).** Replace the Correction 20 needs/emotions copy loop (`:97–100`) with: on `END_WEEK`, every NPC in `next.npcs` is replaced by its own `structuredClone` before any weekly step, so no object is reachable from two NPCs. Roster order and every other field of `next` are unchanged.
2. **Household command (`household-week.ts`).** Both `ANSWER_NOTICE` clones (`:136` request branch, `:161` renewal/servant branch) produce a `next` in which each NPC is its own clone (no object reachable from two NPCs); the rest of the session is cloned as before. Remove the Correction 20 shallow copies at `:145–146`, now redundant. The command input stays unchanged; failure still returns the original session.
3. **Tests (`npc-bonds-week.test.ts`, additive; Correction 20 tests unchanged and must still pass).** Each dispatches the public command, compares the complete result with the same command on `JSON.parse(JSON.stringify(input))`, and checks the input is deep-equal to a snapshot taken before the call: (a) decline A's request where B shares A's `interaction` object (both `lastRefusedWeek` null) → A at the world week, B null; (b) decline where B shares A's `relationshipToPlayer` → B's affection unchanged; (c) accept A's request where B shares A's `needs` → B's intimacy unchanged; (d) End Week on two neutral NPCs sharing one `interaction` object, empty action log, `weeksNeglected` 0 → equal to the round trip.
4. **Out of scope, logged.** Other whole-session clones with the same pattern predate D2 and are not changed here: `npc-interaction-command.ts:116,163`, `world-npc.ts:31`, `mansion-command.ts:40`, `npc-acquisition.ts:117`. Claude logs them in `docs/verification/PLAYTEST-RISK-REGISTER.md` as a follow-up; they are not fixed in D2. A new path beyond the 25-path allowlist is a HOLD.

RED first: tests 3(a)–(d) fail at `e3766f9` for the stated reason (record each first failure). Then GREEN, the full unit run, one commit, quiet, gates 1–7, full smoke and push. Claude re-measures the 100-NPC End Week tick at the new head (median must stay under 50 ms; a miss is a HOLD to the owner), then Astra round 3.

### Correction 22 — D2 fix 2 HOLD: End Week clone-count pin (2026-12-13)

`run:fix2-green` held at `end-week-checks.test.ts:109` (`End Week makes no extra copy`): expected 18 to be 15. The four Correction 21 tests pass; the pin counts `structuredClone` calls, and the per-NPC clone of Correction 21 item 1 adds one per NPC (the fixture has 3). Step 0 missed this pin. Owner (Tân), verbatim: "Đổi ghim thành 15 + số NPC (Recommended)".

1. In `end-week-checks.test.ts` change only the assertion at `:109` to `expect(cloneCount).toBe(POST_TASK1_END_WEEK_CLONES + state.npcs.length);` with a one-line comment that Correction 21 clones each NPC once. `POST_TASK1_END_WEEK_CLONES` stays 15; the test stays exact, so any further copy still fails. This file is on the 25-path allowlist.
2. Then continue the fix 2 brief from GREEN: the five targeted files, typecheck, full unit run, one commit, quiet, gates 1–7, full smoke, push. Claude re-measures the 100-NPC End Week tick at the new head; a median at or above 50 ms is a HOLD to the owner.

### Correction 23 — D3 Step 0 decisions (2026-12-14)

Base `main` `5e9c776` (D2 #132 merged). Step 0 packet: `p7d-prD3/STEP0-HOLD.md` (SHA-256 `3b612c27ad9894c4498fe6d9d50b11266cfb5ad21d88f684fc0bd54dbac78849`) and `STEP0-byte-inventory.json` (`1b4c3472767c4f0893847e5e151c3aac7f3af8ec534a739b0f1f5820c0438e61`). Owner (Tân), verbatim, 2026-12-14: "Duyệt cả 6 theo A (Recommended)". The six decisions, all option A as written in §0 of the packet:

1. **Dark kind-action scale.** Praise has no affection effect (`npc-interaction.json`: `{ respect: 3, mind: -2 }`), so the Dark multiplier applies to Praise's Respect gain and Gift's affection gain; no new data or stat. Decision 11's "Praise and Gift affection" reads this way.
2. **Stage-zero name.** `arcStageName` returns `Not started` at stage 0; slave stage 4 is `Devoted` (Light) or `Broken` (Dark); all other names come from data.
3. **Hook timing.** `runInteractionWeek` uses the trait held on entry for its early hooks; Dark slave obedience runs in step (a); Light even-week neglect uses `input.week`. A trait awarded in step (e) applies from later commands and weeks, never retroactively in the same week.
4. **Reveal skill.** The skill reveal reads stored `player.character.skills.negotiation`; equipment does not change the chance (pinned in RED with a gear contrast).
5. **ANSWER_SECRET integration.** Scope adds `simulation/src/index.ts` (exports) and `simulation/src/character-life-observation.ts` (advertise `ANSWER_SECRET` in Planning only for an owned revealed, unanswered secret). The command costs no action point; an open refusal blocks it only when it would change that refusal's target; debtor payment respects `canSpendMoney`'s robbery reserve; messages and precedence as in packet §8.
6. **Legacy fixtures.** Only E01/E02 in packet §13: the two P7-C fixture helpers get a fresh stage-zero arc clock and no secret; every existing assertion stays byte-identical. The 100 NPC × 60 week test keeps real generated arcs and secrets.

The PR D3 allowlist is the 14 paths in packet §14 (P01–P10, T01–T02, E01–E02). No persistence, data, trial type, UI, e2e or ruleset change. Clone and stored-record pins stay as listed in packet §10.

### Correction 24 — D3 RED jealousy oracles (2026-12-14)

RED report: `p7d-prD3/delivery/RED-REPORT.md` (SHA-256 `e21153d8d06eb42a99f52c07b412ba863fa68d71de7bbe40a17e99bc098ae323`). Claude re-ran the four RED files at `5e9c776`: 53 failed, 56 passed, typecheck clean, matching the Builder. Three jealousy oracles in `npc-arcs.test.ts` were 5 too low: the contract assumed the weekly drive step eases Jealousy by `emotionEase` 5, but `runNpcDrives` eases Joy and Sadness only. Owner (Tân), verbatim, 2026-12-14: "Sửa 3 test, làm tiếp (Recommended)". Expected values only; no rule, data or plan value changes:

- **A024** (start 20, one other NPC's attention, Dark): tier 1 → 23, tier 3 → 25; no attention → 15; start 99 → 100.
- **A025**: rival add → tier 1 26, tier 3 30; own attention + `jealous` flaw strength 50 → 22 / 23; five other entries (cap 10) → 35 / 45.
- **A029**: first week with no trait on entry → 22.

### Correction 25 — D3 GREEN HOLD 1: secret reveal moves into D3.1 (2026-12-14)

GREEN report: `p7d-prD3/delivery/GREEN-REPORT.md` (SHA-256 `5804ca6ee67bdf8f8a63799cfaa482a599d782919b61fa161f192c3f0d422f32`). A032 in `npc-arcs.test.ts` asserts `report.secrets` after automatic reveals, so D3.1 alone could not pass its own file. Owner (Tân), verbatim, 2026-12-14: "Đưa bước lộ bí mật vào D3.1 (Recommended)". No test changes; still two commits:

- **D3.1** (`feat(simulation): bond arcs and lord road trait`): arcs, lord road and trait hooks, plus `runSecretStep` (End Week step (f)) and the report `secrets` field. `npc-arcs.test.ts` passes 32/32.
- **D3.2** (`feat(simulation): hidden truths reveal and answer`): `ANSWER_SECRET` in `npc-secret-command.ts`, routing in `character-life-command.ts`, advertising in `character-life-observation.ts`. `npc-secrets.test.ts` passes.

### Correction 26 — D3 GREEN HOLD 2: A014 Bedroom setup (2026-12-14)

GREEN report: `p7d-prD3/delivery/GREEN-REPORT.md` (SHA-256 `eb4d6c6ee5c6cd30ec35c1a2e1582df0a9ff95e8592cfcc066cb29d98f8a7c32`). `run:green-arcs` gave 31 passed / 1 failed: A014 `expected 49 to be 50`. The test places the NPC in `room-3`, which the shared helper (`core/src/__tests__/helpers/npcs.ts`, first `append('maids-quarters', 10)`) makes Maids' Quarters, so the Bedroom affection gain never applies. Owner (Tân), verbatim, 2026-12-14: "Sửa setup A014, làm tiếp (Recommended)". In A014's setup only, `room-3`'s `typeId` becomes `bedroom` before its existing level 3 assignment; no assertion, value, name or timeout changes. If A014 still fails, HOLD.

### Correction 27 — D3 GREEN HOLD 3: C033 whole-report oracle (2026-12-14)

GREEN report: `p7d-prD3/delivery/GREEN-REPORT.md` (SHA-256 `843bab5cdad57e4e0b1e9d324fd76092bab6bfdb4c163c18d009b4a922ed8b26`). D3.1 is committed at `7a8ff32`; the full unit run gave 4,051 passed / 1 failed. C033 in `npc-interaction-consent.test.ts` compares the whole `report.interactions`; after D3 it correctly also holds `arcs: [{ npcId, stage: 1, road: null }]` (stage-1 gate: familiarity ≥ 20 and 2 weeks). Step 0 missed this oracle. Owner (Tân), verbatim, 2026-12-14: "Thêm file, sửa C033 (Recommended)". `packages/simulation/src/__tests__/npc-interaction-consent.test.ts` joins the PR D3 allowlist (15 paths); in C033 only, the exact `arcs` row is appended to the existing whole-report expectation; full equality and every other byte stay.

### Correction 28 — D3 Astra round 1 fixes (2026-12-14)

Astra round 1 at `fa660ca`: FAIL (thread mcp:029f0317-7cff-45eb-82a1-a7f526175c40; report `astra-review/astra-round1.md`, SHA-256 `eeecf2f38b4e2cc3d5370a526455abe2eb6b2990ff14bf7e9c57240b3ed90c55`). Scope, commit split, arcs, road, reveal, answers, money and test edits pass. Two P1s, both a record shared within live state that a save round trip separates. Owner (Tân), verbatim, 2026-12-14: "Sửa cả 2 P1 (Recommended)". P3 notes (departure coverage, two extra roster sorts) are not changed (no perf fixes mid-WP). Every fix is in files already on the 15-path D3 allowlist; a new path is a HOLD.

1. **P1 (answer counter, `npc-secret-command.ts`).** `ANSWER_SECRET` copies the NPC's `life.history.counters` before the first effect write and increments `secret.<answer>` on that copy, so an effect on Trust or any other stat never reaches a counter. Test in `npc-secrets.test.ts`: a revealed spy secret, Trust 50, where `character.relationshipToPlayer` and `life.history.counters` are the same object; Accept gives `counters.trust` 50 and `counters['secret.accept']` 1, and the complete result equals the same command on `JSON.parse(JSON.stringify(input))`; the input is deep-equal to a snapshot taken before the call.
2. **P1 (Light bystander gate, `npc-interaction-command.ts`).** The Light trait chooses its bystanders from the command's input state (affection at or above `harshAffectionMin` before any write of this command); only those NPCs receive resentment. Test in `npc-arcs.test.ts`: Light tier 1, a successful forced Date on a slave target, a bystander sharing the target's `relationshipToPlayer`, both affection 59 at the start; the bystander's resentment with Light minus the same command with no trait is 0, live and after a save round trip. The legacy target-write aliasing (R-038) is not changed here.

RED first: both tests fail at `fa660ca` for the stated reason (record each first failure). Then GREEN, the full unit run, one commit `fix(simulation): D3 answer counter and Light gate read opening state`, quiet, gates 1–7, full smoke and push. Claude measures the 100-NPC End Week tick at the new head (median must stay under 50 ms; a miss is a HOLD to the owner), then Astra round 2.

### Correction 29 — D4 Step 0 decisions (2026-12-14)

Base `main` `f38a75e` (D3 #134 merged). Step 0 packet: `p7d-prD4/STEP0-HOLD.md` (SHA-256 `db6a9e2278c2c428504cddeb61b8bfcb1e88a39db579b434ab0ae73bcf001e23`) and `STEP0-byte-inventory.json` (`898af97ab677a50ea0339684c456f4b298e71c6e4d58e0ab0210a84911a37224`). HOLD 1 (read method) was released by the owner, verbatim: "Dùng git show + git grep, làm tiếp (Recommended)". Owner (Tân), verbatim, 2026-12-14: "Duyệt cả 5 theo A (Recommended)". The five decisions, all option A as written in §0 of the packet:

1. **Scope.** The PR D4 allowlist is the 14 paths in packet §11 (P01–P11, T01–T02, E01): the Homes marker goes in `CharacterLifeCity.svelte`; new pure `lord-trait-view.ts` for the Player profile; `TileManagement.svelte` captures closing NPC records (plus departed opening NPCs) for report context; `tests/e2e/npc-actions.spec.ts` E11 changes only as in packet §10. `npc-sheet-view.ts` stays byte-identical. No core, simulation, persistence, data, fixture, first-download test or dependency change.
2. **View contracts.** `npcBondsView(session, npcId)` returns the plan's object for a known NPC and `null` for an unknown id; pure `lordTraitView(road)`; the report helper's NPC context gains optional household, secret and intent metadata and keeps name-only callers working; `interactionTraitLine(report)` for the trait event.
3. **Report intents (spec §4.4).** The report shows an NPC's intent only when `intent.week === report.week + 1`; Hobby shows its stored hobby name; departed NPCs keep their names.
4. **Copy.** The exact English maps and fallbacks in packet §§1, 5, 6 and 12, including `Acquaintance`, `Friend and rival`, `Not started` and `Secret unanswered`. No gameplay number or effect changes.
5. **First download.** The `< 200,000 B` test stays unchanged. Measure a fresh base build through the shared runner before RED writes and again at GREEN; small eager Homes, profile and report-context code is allowed, cards, detailed bonds and report formatting stay lazy. Over budget is a HOLD with measured bytes; no threshold change and no unrelated performance work.

### Correction 30 — D4 RED setup fixes (2026-12-14)

RED report `p7d-prD4/delivery/RED-REPORT.md` (SHA-256 `d0825b4fe4e6d2fe8f54fd60cfc26b3d12ce53a29a37901af2c82773061a52ce`): 35 of 36 blocks in `npc-bonds-view.test.ts` failed; 32 at the predicted missing-export assertion, three in setup. Base first download measured at `f38a75e`: 197,880 B gzip (cap 200,000 B unchanged). Owner (Tân), verbatim, 2026-12-14: "Sửa setup 3 test, làm tiếp (Recommended)". Test-file-only fixes in `packages/ui/src/__tests__/npc-bonds-view.test.ts`; no product code, no assertion weakened:

1. **V007 (and every other slave fixture in the file).** Turning an NPC into a slave also sets `character.legalStatus = 'enslaved'` (world invariant: slave ⇔ `enslaved`).
2. **V016, V035.** The `npcLifeRandom` mock calls the real function during setup (real `END_WEEK`) and throws "A view must not draw random numbers." only while a view or report helper under test runs. The no-draw check stays exact.

### Correction 31 — D4 RED V007 slave fixtures (2026-12-14)

RED round 2 (`p7d-prD4/delivery/RED-REPORT.md`, SHA-256 `e3a6d7d2a480b051ee5decfcce524ce723048dd33e1e7b960f5828efe9e70442`): 34 failed / 2 passed; V035 passes as a control and V016 reaches the missing-export assertion. V007 still fails fixture validation: `populate` gives `guild` NPCs, and a `guild` NPC may only be a servant or lifelong; a slave comes from `slave-market` or `auction-house`, and the NPC id must agree with its source. Second failure on the same fixture, so it went to the owner. Owner (Tân), verbatim, 2026-12-14: "Nô lệ mua thật từ Chợ nô lệ (Recommended)".

Every slave fixture in `packages/ui/src/__tests__/npc-bonds-view.test.ts` uses an NPC bought through the real `slave-market` acquisition command (id, source, status and `legalStatus` as the game sets them) and passes the real codec. Test file only; no assertion loosened or removed; no product code. A further failure on this fixture is a HOLD to the owner.

### Correction 32 — D4 RED typecheck: training report rows (2026-12-14)

RED round 3 (`p7d-prD4/delivery/RED-REPORT.md`, SHA-256 `65af89b7f76ab4e51ab54596bf17525afa0f1e176d94f1bb600ce36f7fb2fc8f`): `npc-bonds-view.test.ts` 34 failed / 2 passed as predicted (V007 reaches the missing-export assertion after a real `slave-market` purchase). `run:red-typecheck` failed with two errors: V030 (:252) and V034 (:292) put `{ npcId: null, action: 'training', ... }` in `InteractionReport.actions`, whose `npcId` is `string` (`core/interaction/types.ts:19`; only the action log allows `null`). End Week never reports training (`npc-interaction-week.ts:24`), and `report-letters.ts:285` skips it by `action`. Owner (Tân), verbatim, 2026-12-14: "Đổi npcId null → 'a', làm tiếp (Recommended)".

In those two report fixtures only, the training row's `npcId` becomes `'a'`; every expected value stays byte-identical (the training row is still omitted). Test file only; no product code.

### Correction 33 — D4 Astra round 1: departed NPC names in the report (2026-12-14)

Astra round 1 at `d54da92` (`p7d-prD4/astra-review/astra-round1.md`, SHA-256 `079a9f5a65cc3ef692973f7924d2a5d3d9d62335b17d0becc019a6042f2d281d`, T3 thread `mcp:22613556-e12e-41b7-9584-51da05812291`): VERDICT FAIL. P1: an NPC sold or released during Planning (before End Week) is in neither roster that `TileManagement.svelte:111` captures, so her interaction letter heading reads "Unknown NPC", against Correction 29.3 ("departed NPCs keep their names"). Her id and name are still in the opening city's `society.acquisition.departures` (`core/trial/acquisition.ts:38`) for the current week. Owner (Tân), verbatim, 2026-12-14: "Fix it + add 1 test, C33 (Recommended)".

1. **Fix.** In `TileManagement.svelte` only, the report context also takes `{ id, name }` from the opening city's acquisition departures when `acquisition.week` equals the opening week, for ids not already in the closing or opening roster, as name-only context entries (C29.2 keeps name-only callers working). The "Unknown NPC" fallback stays for ids that are still unresolved. No core, simulation, data or other allowlist path changes; the allowlist stays the 14 paths of C29.1.
2. **Test.** Add one e2e test `E08c` in `tests/e2e/npc-bonds.spec.ts` (both widths, like E08a/b): a completed Talk on an owned NPC, then Release her and, in a second case or the same test, Sell an eligible slave bought through the real slave market (C31 pattern), then End Week. Assert the "With your household" heading shows each departed NPC's name (not "Unknown NPC"), her original action line is present in order, she has no closing-intent line, and the exported state after "Plan next week" equals `NEXT_WEEK` on the ended session. Run it first at `d54da92` and record that it fails on the heading before the fix. No other line of the RED-accepted test files changes; their new hashes are recorded.
3. **Evidence (P2).** `GREEN-REPORT.md` rows for CharacterLifeCity, CharacterProfile, report-letters, SoloWeekReport and TileManagement hashed the CRLF working-tree checkout while claiming zero CR bytes. Redo the byte check from git blobs (`git cat-file blob <commit>:<path>`) so sizes and SHA-256 match the committed LF bytes.
4. **P3 (note only).** The focus-ring clipping coverage gap at `npc-bonds.spec.ts:90` is recorded, not fixed in D4.

Then gates 1–7, CI=1 full smoke and the first-download size at the new head, as in D4.2; the size stays under 200,000 B or it is a HOLD.

### Correction 34 — D4 Tester gate 6: V035 time limit (2026-12-14)

Astra round 2 at `85b049f` (`p7d-prD4/astra-review/astra-round2.md`, SHA-256 `00dec66db660ec982ec649b85c349d246c2f67af92b6d1d5a53113d45808ce57`, T3 thread `mcp:c715835e-77dd-4d14-88b3-58d9019dc957`): VERDICT PASS. Claude Tester gates at `85b049f` (`p7d-prD4/claude-tester/claude-gates-85b049f.txt`, SHA-256 `5fd09dbc582d9c8ee21a65e8d530544f9cba015d65cf5878e9b11d5254ab8855`): gates 1–5 and 7 exit 0, smoke 554/554, gate 6 exit 1 — 4,089/4,090: V035 (`npc-bonds-view.test.ts:295`, "round trips every proposed imported fixture before rendering") timed out at 5,372 ms against vitest's default 5,000 ms under full-suite load; it takes 1,003 ms alone, and a gate 6 re-run passed 4,090/4,090. Owner (Tân), verbatim, 2026-12-14: "Give V035 a 20 s limit, C34 (Recommended)".

Test file only: V035's `it(...)` gets an explicit `20_000` ms timeout as its last argument, as the repo's other heavy tests do (for example `catalog-golden.test.ts:13`). No assertion, fixture or other test changes; no product code. Then gates 1–7, CI=1 full smoke and first-download size at the new head, as in D4.2.

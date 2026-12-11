# P7-C NPC ↔ Player Interactions Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** The Player spends 5 action points a week on his NPCs (Talk, Gift, Date, Intimacy, Praise, Discipline, Order rest); Date and Intimacy need her consent, a refusal can be accepted or forced, and End Week tracks her requests, jealousy and weeks without his attention.

**Architecture:**
- **Data and state (C1):** one new data file `npc-interaction.json`; the Player gets a week action log `player.actions`; each NPC gets `interaction` (last key of `WorldNpc`). C1 defines the full v16 shape, C2 fields included, so the ruleset moves once (15 → 16) with a v15 upgrade like `upgrade-v14.ts`.
- **Commands (C1, C2):** actions resolve at once inside the command (approach A). Every roll draws from `npcLifeRandom(seed, 'act:<week>:<seq>:<kind>')`, so reload cannot change a result.
- **End Week (C2):** one new step `runInteractionWeek` after `runHouseholdWeek`.
- **UI (C3):** an Actions panel on the NPC sheet, a refusal card, the request notice, the action counter in the shell header and a report section.

**Tech Stack:** TypeScript, Svelte 5, Vite, Vitest, Playwright, IndexedDB (DATA-01). No new dependencies.

**Spec:** `docs/superpowers/specs/2026-12-07-p7c-npc-player-design.md` v0.1, G1 approved by Tân, 2026-12-07, verbatim: "Duyệt P7-C". Direction: `2026-11-17-p7-npc-direction.md` v0.5.

**Plan approval:** the owner (Tân) approved this plan on 2026-12-07, verbatim: "Duyệt, giao C1". This includes the plan's own calls (Decision 4 `REFUSAL_OPEN` guard on sell, release and move; one ruleset bump in C1 for the full v16 shape; trait scaling in Decision 1).

**Base:** `main` `4f31c51` (ROADMAP-01 #124).

---

## Global Constraints

- **LAW-02:** core and simulation stay pure TypeScript; the UI reads state and dispatches commands only.
- **LAW-03:** every roll uses `npcLifeRandom(worldSeed, 'act:<week>:<seq>:consent' | 'act:<week>:<seq>:force')`, and every End Week draw a seeded stream; reload between commands gives the same next result; End Week for 100 NPCs stays under 50 ms per tick.
- **LAW-04:** a refused or invalid command changes nothing (the only state a refusal writes is listed in spec §6); entries never exceed the budget; every stat is an integer in [0, 100]; Gift removes exactly one storage item or nothing; a `lifelong` NPC is never forced.
- **LAW-06:** ruleset `tile-society-16`; a v15 save upgrades through `upgrade-v15.ts` with empty logs and zero counters and no other change; older checkpoints keep their current path (v14 → upgrade chain or refusal, unchanged).
- **Data:** every number TRIAL and in `npc-interaction.json`, none in code; validator errors `npc-interaction.json#<path>: <rule>`; JSON imports use `with { type: 'json' }`.
- **Copy:** English only, ledger style, short and non-graphic; public text never names other games; bands have text labels, never colour alone.
- **UI:** PC first; e2e at 1280 and 1600; existing 320/375 tests keep passing; every new control has a keyboard path and a disabled reason.
- **Tests:** RED before product edits; no assertion, value, timeout or threshold loosened; a new per-test timeout is an owner decision.
- **Step 0:** every PR starts with a read-only preflight HOLD listing every existing test, fixture, pin, literal or file outside the allowlist it changes, file:line before → after.
- **Gates** at the exact head on a quiet machine (record CPU and top processes first; ports 4173/4174 free; nothing else running): `git diff --check origin/main...HEAD`, lint, typecheck, `check:architecture`, `test:architecture`, `npm test`, build; then `echo "CI=$CI"` and `CI=1 npm run test:smoke` in the same shell. Builder runs tests only through `_shared/haven-run.cjs`.
- **Evidence (AGENTS.md §6):** `docs/verification/p7c-pr<N>/`; `SHA256SUMS.txt` covers every file except itself (nested manifests included), verified via `git -c core.autocrlf=false archive` + `sha256sum -c`.
- **Merge:** main's branch protection is strict; rebase each PR onto the latest main and re-run gates and smoke at the rebased head before G5. Only dot or Tân merges.

## Decisions

1. **Data** `packages/core/src/data/npc-interaction.json`, validated by `validateNpcInteraction`, exported as `NPC_INTERACTION` from `core/src/interaction/catalog.ts`:
   ```
   { "marker": "TRIAL", "actionPointsPerWeek": 5, "actionPointsMax": 12,
     "actions": {
       "talk":       { "familiarity": 3, "trust": 2 },
       "gift":       { "affectionByRarity": { "common": 2, "rare": 4, "epic": 6, "legendary": 8 } },
       "date":       { "affection": 5, "stress": -10, "mind": -1, "hobbyMatch": { "tavern": "music" }, "hobbyMultiplier": 2 },
       "intimacy":   { "lust": 2, "sexExp": [5, 10], "playerArousal": -25, "mindByPart": { "hand": 0, "mouth": 0, "breast": 0, "vagina": 1, "ass": 2 } },
       "praise":     { "respect": 3, "mind": -2 },
       "discipline": { "fear": 5, "resentment": 4, "obedience": 3, "mind": 2 },
       "orderRest":  { "stress": -15 } },
     "consent": { "base": 0, "clamp": [5, 95], "status": { "slave": 0, "servant": 5, "lifelong": 10 }, "action": { "date": 0, "intimacy": -15 },
                  "bands": { "likely": 70, "uncertain": 40 }, "acceptRefusalTrust": 2 },
     "force":   { "base": 10, "clamp": [5, 90],
                  "success": { "fear": 5, "resentment": 8, "trust": -5, "mind": 5, "servantAffection": -5 },
                  "failure": { "resentment": 12, "trust": -8, "obedience": -5 }, "renewalRefusedAt": 2 },
     "requests": { "arousalMin": 80, "affectionMin": 40, "perWeek": 3, "refuseAffection": -3, "expireAffection": -3 },
     "jealousy": { "affectionMin": 60, "perAction": 2, "weeklyCap": 10, "decay": 5 },
     "traits": { "privacy": { "mansionIntimacy": 10, "hallIntimacy": -10, "tavernDate": -10 }, "tenderness": { "kindMultiplier": 1.5, "resentmentMultiplier": 2 },
                 "novelty": { "repeatPenalty": -10 }, "roleplay": { "dateMultiplier": 1.5 }, "jealous": { "gainMultiplier": 2 },
                 "lazy": { "restMultiplier": 1.5, "workStressMultiplier": 1.5 }, "greedy": { "giftMultiplier": 2, "talkMultiplier": 0.5 },
                 "impatient": { "requestMultiplier": 2 }, "proud": { "praiseMultiplier": 1.5, "disciplineResentmentMultiplier": 2 } } }
   ```
   A trait effect scales by `strength / 100`: a multiplier `m` becomes `1 + (m − 1) × strength / 100`, a flat term `t` becomes `t × strength / 100`; every result is rounded toward zero to an integer.
2. **Types** in `core/src/interaction/types.ts`:
   ```
   type InteractionAction = 'talk' | 'gift' | 'date' | 'intimacy' | 'praise' | 'discipline' | 'orderRest';
   type LogAction = InteractionAction | 'training' | 'request';
   type ActionOutcome = 'done' | 'refused' | 'refusalAccepted' | 'forced' | 'forceFailed';
   interface PlayerActionLog { week: number;
     entries: { seq: number; action: LogAction; npcId: string | null; outcome: ActionOutcome }[];
     pending: { seq: number; npcId: string; action: 'date' | 'intimacy'; part: SexPart | null } | null }
   interface NpcInteraction { weeksNeglected: number; consentLocked: boolean; forcedThisTerm: number; orderedRest: boolean;
     lastActionWeek: Partial<Record<InteractionAction, number>> }
   ```
   `CharacterLifeSessionState.player.actions: PlayerActionLog`; `WorldNpc.interaction: NpcInteraction` (last key). `NpcHousehold.notice` becomes `'renewal' | 'lifelong' | 'request' | null`; a slave may hold only `'request'` or null. Validators `isPlayerActionLog`, `isNpcInteraction` in `core/src/interaction/invariants.ts`: `seq` strictly increasing from 0, entries ≤ `actionPointsPerWeek`, `pending.seq` equals the last entry's seq with outcome `refused`, every counter a non-negative integer.
3. **Rules** in `core/src/interaction/rules.ts`:
   - `actionPointsLeft(session: CharacterLifeSessionState): number` = `actionPointsPerWeek − player.actions.entries.length`.
   - `consentChance(session, npc: WorldNpc, action: 'date' | 'intimacy'): { percent: number; band: 'Likely' | 'Uncertain' | 'Unlikely'; factors: string[] }` per spec §6.1 plus the privacy and novelty terms; `factors` = the three largest absolute terms as plain words (for example `"high affection"`, `"Stress"`).
   - `forceChance(npc: WorldNpc): same shape` per spec §6.2. Mind is not an input.
   - `canForce(npc: WorldNpc): boolean` = status is `slave` or `servant`.
   - `actionRoll(seed: number, week: number, seq: number, kind: 'consent' | 'force'): number`, an integer 0–99; success when `roll < percent`.
   - `npcCityPostActive` (`mansion/rules.ts:24`) also returns false when `npc.interaction.orderedRest` is true, so P7-A rest Stress and the item post context follow it unchanged.
4. **Commands** in `simulation/src/npc-interaction-command.ts`, routed by `character-life-command.ts`, all with `expectedRevision`:
   - `NPC_ACTION { npcId, action: InteractionAction, itemId?: number, part?: SexPart }`. Codes: `UNKNOWN_NPC`, `NO_ACTION_POINTS`, `REFUSAL_OPEN`, `NPC_LOCKED` (date or intimacy on a locked NPC; nothing spent), `NO_TAVERN` (no operating Tavern, same operating test as the Counting House prerequisite), `NO_ITEM` (itemId not in storage), `BAD_PART` (part missing for intimacy or given for any other action), `NO_CITY_POST` (orderRest on an NPC without a city post), `REST_USED`, `STALE_COMMAND`. A consent action appends an entry and either applies the effects (`done`) or sets `pending` (`refused`). Every `done` or `forced` action sets `lastActionWeek[action] = week` (novelty reads it).
   - `ANSWER_REFUSAL { choice: 'accept' | 'force' }`. Codes `NO_REFUSAL`, `CANNOT_FORCE`. Accept: trust +2, entry `refusalAccepted`. Force: roll; success applies the action then the force costs (`forced`); failure applies the failure costs and sets `consentLocked` (`forceFailed`).
   - `SET_TRAINING` for the Player (existing, `mansion-command.ts:47`): setting a skill when `trainingSkill` is null appends a `training` entry or fails `NO_ACTION_POINTS`; clearing it removes nothing this week.
   - `ANSWER_NOTICE` (existing, `household-week.ts:102`) gains `part?: SexPart` and the request branch: `accept` needs `part`, a free point and an unlocked NPC (codes `NO_ACTION_POINTS`, `NPC_LOCKED`, `BAD_PART`), appends a `request` entry and applies Intimacy without a roll; `decline` costs affection 3 (×2 impatient), no point. `renew`/`release` on a request fail `WRONG_NOTICE`.
   - While `pending` is set, every other command that changes this NPC or spends a point fails `REFUSAL_OPEN` (including `SELL_NPC`, `RELEASE_NPC`, `MOVE_NPC_HOME` for her).
5. **Attention** this week = an entry for her with outcome `done` or `forced` and action in talk, gift, date, intimacy or praise, or a `request` entry.
6. **End Week** `runInteractionWeek(session: CharacterLifeSessionState, input: { week: number; seed: number }): { session; report: InteractionReport | undefined }` in `simulation/src/npc-interaction-week.ts`, called right after `runHouseholdWeek` in `character-life-command.ts:121`. An open `pending` is first resolved as Accept. Then, in NPC id order: Order rest −15 (lazy scaled) and `orderedRest = false`; jealousy (spec §9); `weeksNeglected`; open `request` notices expire (affection −3, ×2 impatient); new requests (spec §7, after renewal and lifelong notices, cap 3, highest Arousal then id); `consentLocked = false`; finally `player.actions = { week: <next week>, entries: training ? [{ seq: 0, action: 'training', npcId: null, outcome: 'done' }] : [], pending: null }`.
7. **Other End Week hooks (C2):** lazy work Stress ×1.5 (scaled) in `npc-life-week.ts:24`; in `runHouseholdWeek` a servant with `forcedThisTerm ≥ 2` at term end leaves (beside the P7-B reasons); renew and new terms set `forcedThisTerm = 0`; a term end replaces an open request with no penalty.
8. **Report** `interface InteractionReport { actions: { npcId: string; action: LogAction; outcome: ActionOutcome }[]; requests: string[]; expired: string[] }` as `TileTrialReport.interactions?`, omitted when empty so reports of weeks without actions keep their bytes. C1 fills `actions`; C2 adds `requests` and `expired`.
11. **Split of `runInteractionWeek`.** C1 creates it with the steps C1 needs: Order rest −15 and `orderedRest = false`, the report `actions`, and the next week's log. C2 adds the pending-refusal resolution, jealousy, `weeksNeglected`, request expiry and creation, and lock clearing, in the Decision 6 order.
9. **History** keys: `player.<action>` +1 per done or forced action, `withPlayer.<part>` per intimacy, `forcedByPlayer` per force success; one `recent` line per action, text from data.
10. **Ruleset and upgrade (C1).** `tile-society-15` → `16` in `trial/society.ts`, `data/tuning.json`, `data/validate.ts`. `persistence/src/upgrade-v15.ts` adds `player.actions = { week: <saved week>, entries: [], pending: null }` (plus a `training` entry when `trainingSkill` is set), and `interaction = { weeksNeglected: 0, consentLocked: false, forcedThisTerm: 0, orderedRest: false, lastActionWeek: {} }` to every NPC; `session-records.ts:202` chains v14 → v15 → v16.

## File allowlist

```
PR C1  core: data/npc-interaction.json (new), data/validate.ts (validateNpcInteraction, ruleset 16), data/tuning.json (ruleset),
       interaction/catalog.ts, types.ts, rules.ts, invariants.ts (new), world/npc.ts (interaction key), world/npc-household.ts (notice 'request'),
       character/types.ts + character/validate.ts (player.actions), mansion/rules.ts (npcCityPostActive), trial/society.ts (ruleset), trial/types.ts (report), index.ts,
       world/npc-generator.ts (new NPCs get the empty interaction)
       simulation: npc-interaction-command.ts (new), npc-interaction-week.ts (new, Decision 11 C1 part), character-life-command.ts (routing, End Week step),
       mansion-command.ts (Player SET_TRAINING point)
       persistence: upgrade-v15.ts (new), session-records.ts (chain)
       tests: new; fixtures/society-v16 (new); golden + p7c-path-diff; edits approved at Step 0
PR C2  core: interaction/rules.ts (consent, force)
       simulation: npc-interaction-command.ts (date, intimacy, ANSWER_REFUSAL), npc-interaction-week.ts (C2 steps), character-life-command.ts,
       household-week.ts (request notices, forcedThisTerm), npc-life-week.ts (lazy), npc-acquisition.ts + world-npc.ts (REFUSAL_OPEN guard)
       tests: new; edits approved at Step 0
PR C3  ui: NpcActionsPanel.svelte (new), npc-actions-view.ts (new), NpcSheet.svelte, npc-sheet-view.ts (jealousy band, weeks without attention),
       HouseholdNotice.svelte (request), CharacterLifeShell.svelte (Actions n/5), report-letters.ts, SoloWeekReport.svelte
       tests: new unit + tests/e2e/npc-actions.spec.ts (new); edits approved at Step 0
```

## Review Focus

1. **Reload between a refusal and its answer.** Save with a refusal open, load: the card is still there, no point refunded, and Force gives the same result as without the reload (C2).
2. **Last point and Training Yard.** With 0 points left, joining the Training Yard fails `NO_ACTION_POINTS` and nothing changes; leaving mid-week refunds nothing; next week starts at 4/5 (C1).
3. **Gift with storage holding one item.** Gift removes exactly that item; a stale `itemId` fails `NO_ITEM` with storage unchanged (C1).
4. **A locked NPC with an open request.** Accept on her request fails `NPC_LOCKED`; Talk still works; the request expires at End Week with its penalty and the lock clears (C2).
5. **Selling the NPC mid-refusal.** Selling, releasing or moving an NPC with a pending refusal fails `REFUSAL_OPEN`; jealousy and requests skip NPCs who left this week (C2).

---

## PR C1 — Action points and simple actions

### Task C1.0: Step 0 preflight (HOLD)
List every test, fixture, pin and literal C1 changes (`WorldNpc` key lists, `isNpcHousehold` notice rules, `player` key lists, ruleset 15 literals, golden, `npcCityPostActive` callers, `SET_TRAINING` tests), file:line before → after, plus any file outside the allowlist, and state which end of the existing need scale means "met". HOLD once.

### Task C1.1: Data, state, ruleset 16 and upgrade
**Files:** per allowlist C1 (core, persistence); tests `core/src/interaction/__tests__/npc-interaction-data.test.ts` (new), `persistence/src/__tests__/upgrade-v15.test.ts` (new).
**Produces:** `NPC_INTERACTION`, `validateNpcInteraction`, the Decision 2 types and validators, ruleset 16, `upgradeV15Session(state: unknown, week: number): CharacterLifeSessionState | null`.
- [ ] **Step 1: RED:** the data file passes and each malformed field fails with its exact message; pins for every number in Decision 1; a new game has `player.actions = { week: 1, entries: [], pending: null }` and every generated NPC the empty `interaction`; a slave with `notice: 'renewal'` is invalid, with `'request'` valid; a log with 6 entries, a gap in `seq` or a `pending` without a `refused` last entry is invalid; a v15 save upgrades to v16 with only those fields added (path diff); a v15 save with the Player training upgrades with one `training` entry; the round trip of 100 NPCs is byte-identical and ≤ 1 MiB.
- [ ] **Step 2:** RED. **Step 3:** implement; generate `society-v16/`; regenerate the golden once with the path diff (allowed: `player.actions`, `npcs[*].interaction`, ruleset id).
- [ ] **Step 4:** GREEN; commit `feat(core): npc interaction data, state and ruleset 16`.

### Task C1.2: Action points and the five simple actions
**Files:** `interaction/rules.ts`, `mansion/rules.ts`, `npc-interaction-command.ts`, `npc-interaction-week.ts`, `character-life-command.ts`, `mansion-command.ts`, `trial/types.ts`; tests `simulation/src/__tests__/npc-interaction-simple.test.ts` (new).
**Consumes:** C1.1 types. **Produces:** `actionPointsLeft`, `NPC_ACTION` for talk, gift, praise, discipline, orderRest; the Player `SET_TRAINING` point; `runInteractionWeek` (C1 part, Decision 11); `InteractionReport`.
- [ ] **Step 1: RED:** each action's exact deltas from Decision 1 on a fixture NPC, with clamps at 0 and 100; greedy, tenderness and proud at strength 0, 50 and 100; lazy Order rest relief scaled; a 6th action fails `NO_ACTION_POINTS` with the state byte-identical; 5 actions on one NPC succeed; orderRest twice fails `REST_USED`, on a Mansion NPC `NO_CITY_POST`; an ordered-rest NPC gets no item post effect, the P7-A rest Stress plus −15 at End Week, and works again next week; after End Week the log is empty (or holds the training entry) for the next week and points are 5 (or 4); the report lists the week's actions and is omitted when there were none; Review Focus 2 and 3; history keys per Decision 9; a stale revision fails `STALE_COMMAND`.
- [ ] **Step 2:** RED. **Step 3:** implement. **Step 4:** GREEN; commit `feat(simulation): action points and simple npc actions`.

### Task C1.3: C1 gates and evidence (Global Constraints).

---

## PR C2 — Consent, force, requests, jealousy, neglect

### Task C2.0: Step 0 preflight (HOLD) — END_WEEK order tests, household-week tests, `ANSWER_NOTICE` tests, npc-life-week Stress tests, sell/release/move tests, report shape tests.

### Task C2.1: Consent, refusal and force
**Files:** `interaction/rules.ts`, `npc-interaction-command.ts`, `npc-acquisition.ts`, `world-npc.ts`; tests `simulation/src/__tests__/npc-interaction-consent.test.ts` (new).
**Produces:** `consentChance`, `forceChance`, `canForce`, `actionRoll`, `NPC_ACTION` for date and intimacy, `ANSWER_REFUSAL`.
- [ ] **Step 1: RED:** `consentChance` at its clamps (5, 95) and band edges (39/40, 69/70); status and action terms; privacy (Mansion +, Hall −, Tavern −) and novelty (same action last week) at strength 0 and 100; `forceChance` at 5 and 90 and unchanged when only Mind changes; same seed, week and seq → same roll, different seq → independent roll; date without a Tavern fails `NO_TAVERN`; intimacy without part fails `BAD_PART`; done date: affection +5 (×2 with Music, roleplay scaled), Stress −10, Mind −1; done intimacy: her Arousal 0, Lust +2, Sex-exp 5–10 on the chosen part with level-up, Player Arousal −25, Mind by part; refusal sets `pending` and blocks other commands with `REFUSAL_OPEN`; Accept trust +2; Force on a lifelong NPC fails `CANNOT_FORCE`; force success applies the action and fear +5, resentment +8 (×2 tenderness), trust −5, Mind +5, servant affection −5 and `forcedThisTerm` +1; force failure resentment +12, trust −8, obedience −5, `consentLocked`; a locked NPC's date and intimacy fail `NPC_LOCKED` with nothing spent; Review Focus 1 and 5.
- [ ] **Step 2:** RED. **Step 3:** implement. **Step 4:** GREEN; commit `feat(simulation): consent, refusal and force`.

### Task C2.2: End Week: requests, jealousy, neglect, renewal
**Files:** `npc-interaction-week.ts`, `character-life-command.ts`, `household-week.ts`, `npc-life-week.ts`, `trial/types.ts`; tests `simulation/src/__tests__/npc-interaction-week.test.ts` (new).
**Consumes:** `runInteractionWeek` and `InteractionReport` from C1.2. **Produces:** the C2 steps of `runInteractionWeek` (Decision 11), the request branch of `ANSWER_NOTICE`.
- [ ] **Step 1: RED:** the Decision 6 order; request edges (Arousal 79/80, affection 39/40), cap 3 with Arousal then id order, slaves included, none while another notice is open; Accept costs a point and gives intimacy without a roll; decline −3 (−6 impatient); expiry −3 (−6 impatient); a term end replaces a request with no penalty and an unanswered request never makes her leave; jealousy at affection 59/60, +2 per attention action on others capped at 10, halved when she got attention, −5 otherwise, ×2 jealous scaled; `weeksNeglected` +1 and reset; consent locks clear; the next week's log is empty or holds the training entry; lazy work Stress ×1.5 scaled; a servant with `forcedThisTerm` 1 renews, with 2 leaves; renewal resets it; an open refusal at End Week resolves as Accept; Review Focus 4; report omitted when empty; determinism; 100 NPCs × 60 weeks under the tick budget.
- [ ] **Step 2:** RED. **Step 3:** implement. **Step 4:** GREEN; commit `feat(simulation): interaction week, requests and jealousy`.

### Task C2.3: C2 gates and evidence.

---

## PR C3 — UI

### Task C3.0: Step 0 preflight (HOLD) — NpcSheet tests, HouseholdNotice tests, shell header tests, report letter tests.

### Task C3.1: Actions panel, refusal and request cards, report
**Files:** per allowlist C3; tests `ui/src/__tests__/npc-actions-view.test.ts` (new), `tests/e2e/npc-actions.spec.ts` (new).
**Produces:** `npcActionsView(session: CharacterLifeSessionState, npcId: string): { left: number; budget: number; buttons: { action: InteractionAction; enabled: boolean; reason: string | null; band?: string; factors?: string[] }[]; refusal: { canForce: boolean; forceBand: string } | null }`.
- [ ] **Step 1: RED:** the shell shows "Actions 3/5" in Planning with a tooltip of the week's actions; the sheet's Actions panel has the seven buttons, each disabled with its reason (no points, locked: "She refuses you until the week ends", no Tavern, no item, Order rest used, no city post); Gift opens a storage picker; Intimacy lists Hand, Mouth, Breast, Vagina, Ass; Date and Intimacy show band and three factors; a refusal shows "She refuses." with **Accept her answer** and, for slaves and servants only, **Force her** with its band; the request notice shows **Accept (1 action)** with the part list and **Refuse**; Profile shows the jealousy band and "Weeks without your attention: N"; the report letter has a "With your household" section grouped by NPC; keyboard path; 1280 and 1600; one 1280 screenshot each of the panel, refusal card and request card.
- [ ] **Step 2:** RED. **Step 3:** implement. **Step 4:** GREEN; commit `feat(ui): npc actions panel, refusal and request cards`.

### Task C3.2: C3 gates and evidence.

---

## Plan corrections

### Correction 1 — PR C1 Step 0 (owner, 2026-12-07)

Owner (Tân), verbatim dialog answer: "Duyệt cả 8 (Recommended)". Source: C1 Step 0 HOLD (`local-drafts/p7c-prC1/STEP0-HOLD.md` §0, §13, §15, §16).
1. **Allowlist additions (C1):** `core/src/character/session.ts`, `persistence/src/character-life-save.ts`, `persistence/src/upgrade-v14.ts`, `persistence/src/index.ts`, `persistence/src/world-session-save.ts`, `ui/src/character-life-session.ts`, `ui/src/world-session.ts`, `ui/src/world-npc-session.ts`, `simulation/src/character-life-observation.ts`, `ui/src/mansion-view.ts` (the "Uses no action." text), `simulation/src/household-week.ts` and `ui/src/HouseholdNotice.svelte` (item 3 only), plus the existing tests, fixtures and pins listed in the Step 0 inventory.
2. **Needs scale:** `recognition = 100` and `intimacy = 100` mean met.
3. **Request notice in C1:** the state value only; `ANSWER_NOTICE` on a `request` fails `WRONG_NOTICE` ("Request notices are not available yet.") with bytes unchanged; `HouseholdNotice` shows a neutral "Request notice" / "Request responses are not available yet." Requests are created and answered in C2; the full card is C3.
4. **History text:** `npc-interaction.json` gains a validated `history` map keyed by the seven action ids (Step 0 §12 text); that text is the `recent` line, and the Decision 9 counter keys are incremented separately.
5. **Report:** `InteractionReport.actions[].npcId` stays `string`; Player training stays in `mansion.training`; a training-only week omits `interactions`.
6. **Existing digests:** the four generator sample digests and the craft no-order digests stay as they are, hashed with only the new fields removed (or the ruleset id restored to 15); the new fields are asserted exactly in new tests and the path diff.
7. **Tick budget (replaces the per-tick unit assertion in C1.2 test 27 and C2.2):** the unit test checks determinism only; End Week time for 100 NPCs is measured by an evidence script (median and max per tick, the cold first tick reported apart, raw samples kept); a tick over 50 ms is a HOLD for the owner.
8. **RED dry-run order:** the Builder writes the RED tests only (no product edit) and HOLDs; Claude runs them at base `4f31c51` and checks each fails for the predicted reason; only then the Builder implements.

### Correction 2 — PR C1 GREEN HOLD 4, test placement (owner, 2026-12-07)

Owner (Tân), verbatim dialog answer: "Chuyển test đúng package (Recommended)". Source: C1 GREEN HOLD 4 (`npm run typecheck` failed: TS6059, because the RED files import other packages' source files across `rootDir`; on main only `ui` tests do that).
1. **Import rule for tests:** a test in `core`, `simulation` or `persistence` imports only its own package's source, `@haven/core` (including `@haven/core/testing/npcs`) and other packages by package name (`simulation` tests may use `@haven/persistence`, as main already does). Only `ui` tests may import `simulation/src/__tests__/acquisition-fixture.ts` by relative path, as main already does.
2. **Moves:** tests in `core/src/interaction/__tests__/npc-interaction-data.test.ts` or `persistence/src/__tests__/upgrade-v15.test.ts` that need the simulation acquisition fixture move to `simulation/src/__tests__/npc-interaction-imports.test.ts` (new). Test 20 (`ordered rest forecasts use the same paid-wage opening as End Week`, which needs `ui` forecasts) moves to `ui/src/__tests__/npc-interaction-forecast.test.ts` (new). The rest stay where they are. Test names and assertions do not change; only imports, setup helpers and type annotations do.
3. **Typing:** RED files may add type annotations or `as const` so that `npm run typecheck` passes; no assertion changes.
4. **Dry-run:** from now on Claude's RED dry-run also runs `npm run typecheck` with the RED files in place and checks each RED fixture state with the current validators, because a base run only proves each test's first failing line.

### Correction 3 — PR C1 Astra round 1 FAIL (owner, 2026-12-08)

Owner (Tân), verbatim dialog answer: "Builder sửa cả 2 (Recommended)". Source: Astra round 1 on PR #125 at `f82ad74` (thread `mcp:40bda456-52ba-4dbd-9b8e-3659580daac5`): P1 and P2 below, both confirmed by Claude in the code.
1. **P1, Order rest recovery:** in `runInteractionWeek`, after the Order rest Stress relief, an NPC with `working` false and Stress at or below `P7A_TRIAL.stressResume` returns to work in the same End Week: `working` becomes true, one `recovered` event is recorded in her history with the same week number the P7-A step uses, and her id is in that week's `npcLife.recovered` report list (id order, no duplicate). Case: NPC with a city post, Stress 100, `working` false, Order rest → after End Week Stress 80, `working` true, one `recovered` event and report entry. An NPC still above the threshold stays as she is.
2. **P2, integer stats:** every value a C1 action writes (relationship stats, Mind, Stress) is a whole number: `clamp(Math.trunc(old + delta))`. Saved values, the v15 → v16 upgrade and the source save are unchanged. Case: an imported save with familiarity 50.5, neutral traits, Talk → 53.
3. **Order:** RED tests for both cases first (any failing run other than the expected RED is a HOLD), then the fix, as a fourth commit on `feat/p7c-c1-action-points`; then C1.3 (quiet, gates, smoke, push) at the new head, and Astra round 2.

### Correction 4 — Order rest then unassign, and C1 lessons for C2 (owner, 2026-12-08)

Owner (Tân), verbatim dialog answer: "Giữ nguyên (Recommended)". Source: open item from PR C1 (#125, merged `95b4a54`).
1. **Order rest then unassign in the same week:** the rest stays. The point is spent and at End Week the NPC gets the Order rest Stress relief (−15, lazy scaled) and `orderedRest = false`, whether or not she still holds a city post. No code change; C2 adds one regression test that pins this case.
2. **Whole numbers (C1 Astra P2):** every value a C2 action or End Week step writes is `clamp(Math.trunc(old + delta))`, including scaled trait terms, jealousy, request and expiry penalties and force costs.
3. **Cross-step effects (C1 Astra P1):** when a C2 step changes Stress, `working`, status or the household, the Step 0 lists every later P7-A, P7-B or Mansion step that reads it in the same End Week, and RED covers each pair.
4. **Merge check:** the repo is private on the free plan and branch protection is not enforced (owner: "giữ gói miễn phí, kiểm tra tay khi G5"); before G5 the branch is up to date with `main` and required CI is green at the exact head, checked by hand.

### Correction 5 — PR C2 Step 0 (owner, 2026-12-09)

Owner (Tân), verbatim dialog answers: "Làm tiếp Step 0 (Recommended)" (HOLD 1, unchecked path read); "Ghi từng phần + 1 lần thử lại (Recommended)" (HOLD 2, command line too long); "Duyệt cả 5 theo A (Recommended)" (Step 0 §0.1–§0.5). Source: C2 Step 0 packet (`local-drafts/p7c-prC2/STEP0-HOLD.md` §0, §13, §14, §15; `STEP0-byte-inventory.json`).
1. **Allowlist additions (C2):** `simulation/src/mansion-command.ts` (pending NPC training, move, role and the all-roster expired-role cleanup), `simulation/src/item-command.ts` (pending NPC equipment), `simulation/src/character-life-observation.ts` (`ANSWER_REFUSAL` advertised in Planning before `ANSWER_NOTICE`). Existing-test edits E1–E4 exactly as in the Step 0 inventory: E1/E2 `npc-interaction-simple.test.ts` (request placeholder replaced by the C2 choice rules), E3 `character-life-command.test.ts` (legacy End Week oracle adds `weeksNeglected`), E4 `npc-life-week.test.ts` (neutral flaw strength 0 in the history-reset block). No timeout, threshold, digest, data, schema or ruleset change.
2. **Sex-exp roll:** its own stream `npcLifeRandom(seed, 'act:<week>:<seq>:sexExp')`, gain = 5 + floor(draw × 6) (5–10 inclusive); voluntary, forced and request intimacy at the same week and seq get the same gain.
3. **Imported pending edge states:** Accept settles the last entry as `refusalAccepted`, clears `pending` and gives trust +2 only if the NPC still exists; Force on a locked, missing or part-less Intimacy fails `NPC_LOCKED` / `UNKNOWN_NPC` / `BAD_PART` with nothing changed; Date ignores a saved part; End Week can always auto-Accept. Validators stay as in v16.
4. **Attention on NPCs who left this week:** completed attention earlier in the week still counts as attention on others for the survivors' jealousy and keeps its report row; the departed NPC gets no weekly effects or requests.
5. **Jealousy order:** base = min(10, 2 × attention on others), then the self-attention half and the scaled jealous multiplier, then one truncation of the combined delta (five others: 10 / 15 / 20 at jealous 0 / 50 / 100).
6. **Builder tool errors:** an own tool error that changed no file may be retried once by a different method (smaller command, or path checked first); a second failure, or an error that changed a file, is a HOLD. Evidence files are written in parts, each command under about 8 KB.
7. **RED dry-run:** as Correction 1 item 8 and Correction 2 item 4: the Builder writes the RED tests only (76 named blocks, §15) and HOLDs; Claude runs them at base `95b4a54`, runs typecheck with them in place and checks each fixture with the current validators and the real codec before any product edit.

### Correction 6 — PR C2 GREEN decisions (owner, 2026-12-09)

All quotes are Tân's, verbatim, 2026-12-09. Head after GREEN: `7ed2d1d` (C2.1 `ad4ca99`, C2.2 `7ed2d1d`).

1. **Commit sequencing:** "Implement prerequisites before C2.1 commit (Recommended)". The weekly request and jealousy code that consent tests C033 and C037 need moved into the C2.1 commit; no test changed.
2. **C009 fixture:** "Sửa ca đó thành tắt + 0 người (Recommended)". The disabled-Tavern case now has 0 workers (`[[false,0],[true,1]]`), since a disabled building must have no workers (`trial/state.ts:60`). Every assertion is unchanged.
3. **W010 assertion:** "Ca training kiểm report bị bỏ (Recommended)". In the training-only case W010 now expects the report to be omitted (as W032 and Correction 1 item 5 require); every other case still expects `requests` to be `[]`.
4. **Routing fix:** "Builder sửa code (Recommended)". With no pending refusal, NPC assignment again calls `executeWorldNpcCommand(world, raw)` with two arguments; the target id is passed only while a refusal is pending. No test changed.
5. **Stock-integrity oracle:** "Thêm file vào phạm vi, sửa 1 dòng (Recommended)". `packages/simulation/src/__tests__/society-stock-integrity.test.ts` joins the C2 allowlist (17 paths). Its whole-NPC oracle gains one line, `interaction.weeksNeglected + 1`, as Decision 6 requires; the full equality stays.
6. **Unit timeout:** "Chạy lại 1 lần, không sửa (Recommended)". Core `npc.test.ts:46` timed out once at 5,365 ms on a loaded machine (suite 188 s); one unchanged re-run after a quiet check passed 3,841/3,841 (119 s). The timing goes to the deferred performance pass; no timeout changed.
7. **Lesson for Step 0:** whole-object oracles in tests outside the allowlist (`toEqual` on full NPCs after End Week) must be listed in the Step 0 inventory when a WP adds a weekly counter.

### Correction 7 — PR C2 smoke, first-download budget and quiet check (owner, 2026-12-09)

All quotes are Tân's, verbatim, 2026-12-09. Head after this correction: `0db894d` (C2.1 `ad4ca99`, C2.2 `7ed2d1d`, C2.4 `dc4cc29`, C2.5 `0db894d`, tree `1d0ae13`).

1. **Smoke at `7ed2d1d` went 470/474.** The first-download test measured 200,876 B gzip, over the 200,000 B budget; three other tests timed out.
2. **Diagnosis first:** "Claude phân tích trước (Recommended)". Claude attributed the main chunk with a source-map build: C2 code pushed the eager main chunk over budget, and `AcquisitionPanel` (about 10.4 KB raw) was the largest eager panel not yet lazy.
3. **Fix inside C2:** "Thêm vào C2 (Recommended)". New commit C2.4 `dc4cc29` makes `AcquisitionPanel` lazy through the existing `lazyPanel()` / `<LazyPanel>` pattern. Three files join the allowlist (20 paths): `packages/ui/src/lazy-panel.ts`, `packages/ui/src/InsideCity.svelte`, `tests/e2e/first-download.spec.ts` (PANELS gains `AcquisitionPanel`, seven panels). First download 200,876 → 198,037 B gzip. The budget value is unchanged.
4. **Assertion order:** the Builder asked in T3 and Tân answered there: "Move budget assertion after chunk checks (Recommended)", then in chat: "đã duyệt". The budget assertion now runs after the per-panel chunk checks, so a failing run still reports which panel stayed eager.
5. **Timeouts:** "Claude điều tra ngay". Claude re-ran the three timed-out tests alone at `7ed2d1d`: goods-stock 2/2 passed (1.1 min), society `mode=world` 1/1 passed (13.7 s). Cause: machine load during the full run. No timeout changed; the timings go to the deferred performance pass.
6. **Quiet check:** quiet-c24 failed after 12 rounds (mean 10.0 %, peak 20 %). "Chạy lại quiet rồi đi tiếp (Recommended)". The re-run passed in round 3 (mean 2.8 %, max 6 %); gates 1–7 then passed at `dc4cc29` (unit 3,841/3,841).
7. **Lesson for C3 Step 0:** first-download headroom is now about 2 KB. C3 Step 0 measures the first download at base and lists any new eager UI code with its gzip cost before GREEN.
8. **Focus after lazy load (HOLD 8):** smoke at `dc4cc29` went 472/474; `acquisition.spec.ts:33` (1280 and 1600 px) found the "Guild acquisitions" heading present but not focused, because `focusManage()` looked it up before the lazy panel resolved. Claude re-ran both tests alone: 2/2 failed the same way (not load). "Claude điều tra thêm trước", then "Chờ panel tải rồi focus (Recommended)". `packages/ui/src/CharacterLifeCity.svelte` joins the allowlist (21 paths); commit C2.5 makes `focusManage()` await `AcquisitionPanel.load()` and `tick()` before the lookup (enabled acquisition tile only; a load failure falls back to the management heading). No test changed. At `0db894d`: acquisition 6/6, first download 198,106 B gzip, quiet, gates 1–7 (unit 3,841/3,841) and smoke 474/474 passed; pushed.
9. **Lesson for lazy panels:** before making a panel lazy, grep every `getElementById` / `querySelector` / `.focus()` that targets an element inside it; such lookups must wait for the panel to load.

### Correction 8 — PR C2 Astra round 1 FAIL (owner, 2026-12-10)

Astra round 1 at `0db894d` (thread `mcp:621b1877-a5cf-45cc-9292-ac8c60786862`, report SHA-256 `949081ad…6e193`): FAIL with two P1 and three P2. Claude confirmed both P1. Owner (Tân), verbatim: "Builder sửa cả 2 P1 + 3 P2 (Recommended)". Fixes go in commit C2.6, inside the existing 21 paths; no new path.

1. **P1, pending refusal vs. acquisition:** an imported pending refusal may name an id that is still an open Guild offer or auction lot. `BUY_NPC`, or a bid that would make the player the leader, that admits the pending id fails `REFUSAL_OPEN` with nothing changed. Unrelated purchases and non-winning bids are unchanged. Pinned by a real-codec test.
2. **P1, byte scope:** `society-stock-integrity.test.ts` keeps its UTF-8 BOM; its diff against base is one insertion, zero deletions (Correction 6 item 5).
3. **P2, Player equipment:** the `REFUSAL_OPEN` guard in `item-command.ts` applies only to a roster NPC, never to the Player id.
4. **P2, focus after lazy load:** `focusManage(true)` moves focus after the load (success or failure) only if focus has not moved since the request.
5. **P2, Step 0 assertions:** C020 (other NPC renewal; pending target lifelong choices), C030 (allowed unequip on another NPC while pending), W019 (opening charge and upkeep) and W015 (new-recruit control without the fixture overwrite) gain the assertions Step 0 promised; existing assertions stay.
6. **Record:** Claude Tester at `0db894d`: gates 1–7 exit 0 and `CI=1` smoke 474/474 (46.5 min). Kept as a record; the exact-head Tester run repeats at the C2.6 head.

### Correction 9 — PR C2 Astra round 2 FAIL (owner, 2026-12-10)

Astra round 2 at `0fd54ab` (thread `mcp:12479d2f-0c56-43e9-a866-e4206f41ec6c`, report SHA-256 `da41aef0…26b8b650`): both P1 and two P2 of round 1 fixed; one P2 open. The focus continuation in `CharacterLifeCity.svelte` treated `document.body` as "focus unchanged", so a click on page text during the load still let the stale request move focus. The body exception came from Claude's C2.6 brief. Second iteration on the same finding (AGENTS.md §4), so it went to the owner. Owner (Tân), verbatim: "Builder sửa 2 dòng + 1 test (Recommended)".

1. **Fix C2.7:** on both the success and the failure path, focus moves only when `document.activeElement` is still the element saved before the load. The only allowed exception: the saved element was removed by the app's own re-render and focus is on body.
2. **Scope:** `tests/e2e/acquisition.spec.ts` joins the allowlist (22 paths) for one new e2e case that holds the panel chunk, moves focus to body and checks that the heading is not focused. Existing tests and assertions are unchanged.
3. **Record:** Claude Tester at `0fd54ab`: gates 1–7 exit 0 and `CI=1` smoke 474/474 (47.1 min). Kept as a record; the exact-head Tester run repeats at the C2.7 head.

### Correction 10 — PR C3 Step 0 (owner, 2026-12-10)

Owner (Tân), verbatim: "Ok bắt đầu C3 đi"; then "Duyệt cả 5 theo A (Recommended)" (Step 0 §0.1–§0.5). Source: C3 Step 0 packet (`local-drafts/p7c-prC3/STEP0-HOLD.md` §0–§12, `STEP0-byte-inventory.json`) at base `b4f9e6e`.

1. **First download:** the Actions panel and its view live inside the lazy NpcSheet chunk; no new lazy boundary. Before GREEN, the Builder measures the first download at base `b4f9e6e` with the existing `first-download.spec.ts` through the shared runner; the 200,000 B budget is unchanged. If the base or the C3 eager additions do not fit, that is a HOLD with options, not permission to move other code.
2. **Shared availability guards:** `simulation/npc-interaction-command.ts` and `simulation/household-week.ts` may export the read-only semantic guards they already apply (`npcActionAvailability`, `refusalAnswerAvailability`, `requestAnswerAvailability`, returning `null` or the existing `{code, message}`), used by both the dispatchers and the UI. Behaviour-preserving only: no change to math, rolls, effects, error precedence or saved state. The UI never recomputes these rules.
3. **Jealousy display band:** Low below 40, Moderate 40–69, High 70 and above, reusing `NPC_INTERACTION.consent.bands` (40 / 70); shown with the number. No new data field.
4. **Scope (18 paths):** the plan's C3 allowlist plus `ui/CharacterLifeCharacters.svelte`, `ui/CharacterProfile.svelte`, `ui/CharacterLifeCity.svelte`, `ui/TileManagement.svelte`, `ui/npc-request-view.ts` (new, eager request projection), the two simulation files of item 2, and `tests/e2e/character-life-navigation-accessibility.spec.ts` (one About paragraph). The Actions section sits below NpcSheet's four tabs; the report gains a separate "With your household" section; existing letters, caps and tabs are unchanged. Exact copy and payloads as in Step 0 §§3–9 and §12.
5. **Manifest:** the Step 0 SHA256SUMS covers the launcher reply as its observed empty snapshot; Claude regenerates the manifest after the reply is written.
6. **RED dry-run:** as Corrections 1, 2 and 5: the Builder writes the RED tests only (32 unit blocks A001–A032, 24 browser cases) and HOLDs; Claude runs them at base `b4f9e6e`, with typecheck, before any product edit.

### Correction 11 — PR C3 RED, GREEN and HOLDs 1–3 (owner, 2026-12-10/11)

Owner (Tân), verbatim, in order: "Sửa A016 + viết lại report, rồi GREEN (Recommended)"; "Sửa 2 test rồi đi tiếp (Recommended)"; "Giữ C3, xử lý trước P7-D (Recommended)"; "Builder sửa style nút (Recommended)"; "nghiên cứu nếu vượt thì xem điều kiện nó mang lại. Nếu tốt cho gameplay thì có thể cho phép vượt"; "Thêm file thứ 19, sửa 2 dòng (Recommended)".

1. **RED A016:** its fixture used affection 60.5, which the C1 codec rejects (integers only). A016 uses 61 and is renamed "keeps imported values and random streams untouched"; every other assertion is unchanged. Claude's dry-run at base `b4f9e6e`: 30 failed / 2 controls, each at its predicted missing-module or missing-field assertion; browser 24/24 failing on the missing UI.
2. **E06 / E07 oracles:** E06 re-exports after the in-game import (which raises `city.revision` by one), asserts that single difference and computes the Force result from the re-exported state. E07 asserts the exact number of mounted notices instead of "at least 3". No product change.
3. **First download:** 199,993 B gzip at C3 (7 B under 200,000 B, unchanged). Accepted for C3. Before P7-D a separate small WP creates headroom. If a future build goes over, Claude reports the overage, what it buys for gameplay and the cheaper alternative; the owner sets any new number before the test threshold changes.
4. **Counter contrast:** the new "Actions n/5" shell button reuses the existing `ledger-plaque` style (boundary ≥ 3:1). Tests and thresholds unchanged.
5. **Scope (19 paths):** adds `tests/e2e/character-life-navigation.spec.ts`. Only the two pins of the old About sentence change, to the approved B09 copy "Player work is not available yet."; Step 0 had missed them.

### Correction 12 — PR C3 Astra round 1 fixes and HOLDs 4–6 (owner, 2026-12-11)

Owner (Tân), verbatim, in order: "Builder sửa P1 + 4 P2 (Recommended)"; "Thêm file thứ 20, chỉ thêm 1 block (Recommended)"; "Cho vượt: mức mới 200.250 B (Recommended)"; "Sửa 2 assertion rồi đi tiếp (Recommended)".

1. **Astra round 1 (FAIL at `749ee1b`):** P1: `NPC_ACTION` and `ANSWER_NOTICE` re-read `npcId`, `itemId`, `choice` and `part` from the raw command after the shared guard had checked them. Both dispatchers now read each field once and reuse the checked value. P2: the available Date shows its venue "Tavern"; the blocked Part select stays keyboard-focusable (`aria-disabled`, value held, no native `disabled`); E07 takes its expected count from state, not the DOM; E12 covers the open pickers.
2. **Scope (20 paths):** adds `packages/simulation/src/__tests__/npc-interaction-consent.test.ts`, one appended Proxy-getter regression block for P1; no existing test changes.
3. **First download (21 paths):** the fix measured 200,123 B gzip, over 200,000 B. What the bytes buy: the P1 guard reuse and the four P2 accessibility fixes. The owner set the new cap to 200,250 B; `tests/e2e/first-download.spec.ts` changes only the constant and the test title. Measured at `e0cfcd5`: 200,126 B. The headroom WP before P7-D (Correction 11 item 3) stays.
4. **E08:** its two `toBeEnabled()` checks on the Part selects contradicted the `aria-disabled` fix (Playwright treats `aria-disabled` as disabled). They now assert `HTMLSelectElement.disabled === false`; every other E08 assertion is unchanged.

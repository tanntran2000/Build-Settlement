# P7-D D3.0 — Step 0 preflight HOLD

Date: 2026-12-14. Builder: gpt-6.1-sol, xhigh. This is a read-only preflight, not a RED/GREEN result. No repository file was edited, no test/build/install/server was run, and no branch, commit, push or PR was created.

## 0. Owner decisions, in one numbered section

The proposed RED contract in §15 assumes the recommended A choices below. These are proposals awaiting the owner; they are not claimed as approved.

1. **Praise's affected stat.** Plan Decision 11 says “Praise and Gift affection”, but `npc-interaction.json:8` defines Praise as `{ respect: 3, mind: -2 }`, and `npc-interaction-command.ts:183–187` writes Respect, Mind and recognition, not affection. **A (recommended):** Dark reduces Praise's existing Respect gain and Gift's affection gain; no new data/stat effect. B: follow the literal affection wording, so Dark leaves Praise unchanged and reduces Gift only. A changes the wording of Decision 11, not the data file.
2. **Public helper at stage zero.** `arcStageName(npc): string` has five data names for stages 1–5, with no stage-zero name. **A (recommended):** return `Not started` at stage 0. B: return the empty string. At slave stage 4 use `Devoted` for Light and `Broken` for Dark; all other names come directly from data.
3. **Weekly hook timing.** **A (recommended):** use the trait present on entry to `runInteractionWeek` for its early hooks; Dark obedience runs in (a), before drives/intents/bonds/arcs; Light neglect uses the closing `input.week` parity. A trait awarded in (e) affects subsequent commands/weeks, with no retroactive early effect. B: apply Dark obedience after arc awards (and consequently let the newly awarded trait affect the same week). Decision 6 fixes arcs after bonds but does not locate this extra obedience write.
4. **Reveal skill source.** **A (recommended):** read stored `player.character.skills.negotiation`, as the spec says Player skill. B: read equipped/effective negotiation, which would make gear change the chance. Pin A in RED, including a gear contrast. Neither option adds a random stream beyond the specified reveal salt.
5. **Command integration contract.** **A (recommended):** add the two production scope paths in §14; advertise `ANSWER_SECRET` in Planning only for an owned revealed/unanswered secret. The command is free of action points and is blocked by an open refusal only when it mutates that refusal's owned target. Debtor payment respects `canSpendMoney`'s robbery reserve. Use the exact new messages and precedence in §8. B: route the command without advertising it and allow answers on a pending target. A follows the existing target-mutation guard pattern and Money ownership rules.
6. **Legacy report fixtures.** **A (recommended):** make only E01/E02 in §13: give the two P7-C fixture helpers a fresh stage-zero clock and no secret; preserve every existing assertion. This prevents an incidental stage-up from invalidating their specifically empty/training-only report oracles. B: expand those old report expectations with D3 events, coupling them to D3. The independent 100-NPC/60-week test still uses real generated arcs/secrets under A.

## Preflight identity and method

Execution worktree: `C:/Users/Admin/.t3/worktrees/Build-Settlement/qa-g6-closeout-01`. HEAD and `origin/main` are `5e9c7760ddf411750584b7699532cba99f72f7ea`; tree `b7ae273b11eb712e7f8d77ce9c0eb75276fdf00f`; detached; `git status --porcelain` empty. Main CI 49174016235 and its 3,995 unit / 506 smoke totals are supplied context, not tests rerun here.

Bindings read: `binding-plan-e8cb3f1.md` SHA-256 `80315d36fde461bf1454e7a212c210c55dffc0f726ecbb9ea7233ee1c82792ef`; `binding-spec-4881a19.md` SHA-256 `93b6d4264f8ea4e98588826926e2f0a47d0a6db7eb99f36327448f53a065ecdf`; worktree AGENTS.md, including Hard Laws, §4 and §6. Corrections 1–22 are history; 19 and 20–22 directly inform fixture floors and ownership here.

Source pins below refer to `origin/main` at that SHA, not to a moving working copy. Reads used `git show origin/main:<path> | .../sed.exe --quiet '<first>,<last>p'` (`--quiet` is `-n`) and `git grep -n` across packages and tests/e2e. The installed codebase-memory skill was read; this brief's explicit plain-read/git restriction takes precedence over its graph workflow, so no graph-coverage claim is made. No external research was needed for this already specified mechanism.

One read-only metadata retry: `.Where({param($octet) ...})` did not bind the byte and incorrectly reported zero CRs. No file changed. Repeated the byte read with `.Where({$_ -eq 13}).Count`; the results agree with `git ls-files --eol` and are recorded in §13. No automatic variable was assigned. No runner phase or source edit was attempted.

## 1. End Week order and insertion points

`packages/simulation/src/character-life-command.ts:89` applies the city End Week first. Lines 95–97 rebuild the complete session, clone Player/profiles, then replace **each** NPC by its own `structuredClone` before weekly writes. Lines 110–129 handle Wife death and remove associated profiles/items/bonds. Lines 130–134 run P7-A with closing Authority and stored bonds, freezing sorted `npcLife` ids. Lines 137–143 run household wages/terms/departure cleanup. Line 144 is `const interactionWeek = runInteractionWeek(next, { week, seed });`; lines 145–151 merge recovered ids and attach its report. Lines 165–179 apply Mansion terms/week and reconcile recovery; levy, robbery, donation reset, purse report and acquisition follow at 181–187. Output validation/catch is at 194–197. D3 does not reorder those calls.

`packages/simulation/src/npc-interaction-week.ts` currently:

| Pin | Current text/operation | D3 |
|---|---|---|
| 12 | `acceptPendingRefusal(session);` | unchanged |
| 15–22 | ordinal NPC list, attention map, action report rows | unchanged |
| 24–34 | Order rest, relief/recovery event, clear orderedRest | unchanged |
| 36–46 | jealousy, stored rival attention +2, cap, halving, trait, decay | Dark multiplier before final truncation |
| 47–49 | `weeksNeglected = attention.has(...) ? 0 : trialSafe(... + 1)` | Light tier-3 parity condition |
| 50–57 | request expiry, affection loss, sadness +10, notice cleared | unchanged |
| proposed (a) | no Dark weekly obedience today | add +tier to slaves, using opening trait (§0.3) |
| 58 | `runNpcDrives(session);` | unchanged (b) |
| 59 | `runIntentStep(session, input)` requests/unasked | unchanged (c) |
| 60–66 | recovery after intent relief | unchanged |
| 67 | `const bonds = runBondStep(session, input);` including Mind pull | unchanged (d) |
| new after 67 | absent | (e) `runArcStep`, then (f) `runSecretStep` |
| 68–69 | clear consent locks; `createPlayerActionLog(input.week, training)` | unchanged (g) |
| 70–76 | omit all-empty report, optional unasked/bonds, freeze | add optional arcs/trait/secrets and include them in emptiness test |

Cross-step reads: Dark obedience must reach the same week's intent/arc gate; jealousy reaches the next consent and bonds; expiry and drives happen before the reveal trust check; bonds' Mind pull reaches arc road selection; arcs are **before Mansion**, so Bedroom affection cannot advance this week's arc; secret answers happen between weeks and their Trust/Mind affect subsequent steps. Dark/Light trait awarded at (e) is not applied retroactively to (a).

Pins/tests: `end-week-checks.test.ts:96–110` exact clone count; `:158` shared-life result `[41,41]`. `character-life-command.test.ts:54–62` legacy oracle already invokes the real interaction layer, `:126` exact session keys, `:337–346` frozen report. `npc-interaction-consent.test.ts:248–278` C033–C042 pin cross-step Date, force, Arousal and jealousy results. `npc-interaction-week.test.ts:50–142` W006–W033 pin term/expiry priority, recovery, Mansion ordering, overflow, report/log reset. `npc-intents.test.ts` and `npc-bonds-week.test.ts` pin drives → intents → bonds, post-Mansion recovery, live/round-trip ownership and sorted life report ids. New D3 tests below explicitly pin bonds → arcs → secrets → lock/log reset.

## 2. Consent

`core/interaction/rules.ts:46–64` reads affection, attraction/2, Lust/2, obedience/4, −Stress/2, −resentment, −shame, −jealousy/2, service status, action, privacy and novelty. Line 62 currently has `['service status', rules.consent.status[npc.household.status]]`. Add Dark `NPC_BONDS.lordTraits.dark.slaveConsent * tier` **inside this term only for slaves**; no separate factor label or force term. `chance` at 38–43 retains fractional terms until its final truncation, clamp [5,95], bands 70/40, stable three largest nonzero absolute factors. `forceChance` 67–73 and `canForce` 76–78 stay byte-identical; Mind and the lord trait do not enter force.

Existing pins all have trait null: `npc-interaction-consent.test.ts:65` C001 clamps/bands, `:71` C002 status/action shipped values, `:78` C003 factors, `:84` C004 streams, `:91` C005 force/Mind, `:97` C006 fractions, `:101` C007 privacy/novelty, `:261` C037 jealousy to consent. Their expectations remain byte-identical. `ui/__tests__/npc-actions-view.test.ts:56,113–121,218–219` delegates to core chances and keeps its current assertions. No UI formula is added.

## 3. Action hooks and arithmetic

`npc-interaction-command.ts:178–182` Gift reads rarity 2/4/6/8, applies greedy, writes affection and consumes one selected item. `:183–187` Praise applies tenderness/proud, writes Respect +3, Mind −2 and recognition 100. `:188–191` Discipline writes fear +5, resentment +4 (scaled), obedience +3, Mind +2. `:123–137` force success completes the action then fear +5, resentment +8, trust −5, Mind +5, servant affection −5; failure instead resentment +12, trust −8, obedience −5 and lock. Light's other-NPC resentment hook follows Discipline and **force success** only, per Decision 11 (spec's broader “any force” is narrowed by the approved plan).

The recipient condition is affection ≥60, excluding the acted-on NPC; +2 at tier 1, +6 at tier 3, clamp/truncation once. Dark Gift multiplier 0.9 / 0.7 and proposed Praise-Respect multiplier compose with greedy/tenderness/proud before rounding; do not multiply a delta that `interactionDelta` already truncated. That helper at `core/interaction/rules.ts:22–31` currently builds integer percentage factors and truncates once; add a compatible optional scale/helper without changing no-trait outputs. Every written stat is `clamp(Math.trunc(old + composedDelta))`.

Tests unchanged: simple `:136` all Gift rarities; `:157` Praise `[Respect+3,Mind−2,recognition100]`; `:166` Discipline; `:177` endpoints; `:208` greedy strengths; `:225` combined traits. Consent `:128–144` Date/Intimacy/Accept and counters; `:264–278` force success/failure/fractional writes. New tier-1/tier-3 tests use shipped data, including a multiplier-composition witness (§15 A017/A018).

## 4. Acquisition

`npc-acquisition.ts:43–79` draws offers/lots and their baseline prices with `generateNpc`. The common `admit` at 105–109 sets home/room and pushes NPC/profile. BUY_NPC at 148–154 generates the selected stock NPC, prices/checks it, deducts gold and admits; BID_NPC at 172–175 generates the lot NPC and admits only a winning Player bid. Sources are exactly guild, auction-house, slave-market; auction lots exist for the latter two. A normal item Market does not recruit NPCs. `acquisitionNpc` is a generation helper, not an extra admission command.

Apply Light +5/+15 Trust and affection in common `admit`, before publication, to the already detached generated NPC; cap at 100. Do not change `generateNpc`, offer/lot preview, rival budgets, pricing, non-winning bids or existing residents. The profile is unchanged. No trait means exact existing admission bytes.

`npc-acquisition.test.ts:45–51` compares the entire admitted NPC/profile with the generated baseline and exact gold/revision/offer status; `:87–107` sell/release/report; `:126–139` 100-NPC save/records; `:161–168` refusal atomicity. `npc-interaction-consent.test.ts:172–205` unrelated purchase and pending-id Guild/auction guards remain exact. Core generator tests `world/__tests__/npc-generator.test.ts:23–27` pin four complete old-field hashes (listed in §13), source ranges `:30–36` pin Trust/affection bands, and core acquisition replay at `trial/acquisition-replay.ts:12–13` reconstructs prices from generation. All stay unchanged. New tests cover all three stock sources plus both winning-lot sources.

## 5. Jealousy, neglect and obedience

`npc-interaction-week.ts:36–46`: affection ≥60; base `min(10, 2*otherAttention + (storedRivalAttention ? 2 : 0))`; own attention halves; jealous trait scales; final clamp/truncation. If nobody else received attention, decay is −5. Dark changes **positive gain**, never the −5 decay, by 1.5 at tier 1 or 2.5 at tier 3, after the existing cap/halving but before one final truncation. Drives then ease emotions by another 5 at line 58. Thus starting jealousy 20 plus one unhalved other attention finishes **18/20** for Dark tiers 1/3 (20+3−5 / 20+5−5), versus 17 without Dark. Do not mistakenly assert the pre-drive 23/25.

`weeksNeglected` at 47–49 currently increments every unattended week or resets on completed attention. Light tiers 1/2 retain that; tier 3 increments only when the closing `input.week` is even, while completed attention always resets. Odd weeks do not evaluate an overflowing increment. `trialSafe` still rejects overflow on an incrementing week.

No current weekly obedience write exists in this interaction step. Add +1/+3 to slaves at Dark tiers 1/3, with clamp/truncation; servants/lifelong unchanged. Under §0.3 A, this early write is available to this week's gates. It does not re-run household renewals already decided at `character-life-command.ts:137`.

Existing pins: C2 W008 `npc-interaction-week.test.ts:56` eligibility, halving/cap/decay; W009 `:60` scaling; W011 `:66` attention reset; W027 `:123` overflow; W031 `:135` next log; C037 `consent.test.ts:261` next consent; D2 bond tests pin stored rival +2. All no-trait expectations remain exact. D3 adds both trait tiers, closing-week parity, combined rival/jealous scaling, clamps, and same-week obedience→gate tests.

## 6. Arc data, templates and roads

`core/src/data/npc-bonds.json:27–40` already ships:

| Next stage | Any threshold (test below/exact independently) | Minimum elapsed weeks since stageWeek | Road |
|---|---|---:|---|
| 1 | familiarity 19/20 | 1/2 | false |
| 2 | trust 29/30 OR obedience 39/40 | 2/3 | false |
| 3 | affection 49/50 OR obedience 59/60 | 3/4 | false |
| 4 | affection 64/65 OR fear 59/60 | 3/4 | true |
| 5 | affection 74/75 OR obedience 79/80 | 4/5 | true |

`road: { lightMax: 40, darkMin: 60 }`: Mind 40 qualifies Light, 41 and 59 wait, 60 qualifies Dark. Stage 4 stamps road. Stage 5 requires the **same** road still holds: Dark with Mind 50 or 40 stays 4; Light with 50 or 60 stays 4. One stage maximum per tick; stamp stageWeek with closing week; never lower a stage. Stage 5 completion increments that road count once, replaces trait with the latest completion's road and tier `min(3,count)`. Process by ordinal NPC id, keep roster order. An imported already-stage-5 NPC with zero counts is not a new completion.

Names at 28–30: slave `Wary, Compliant, Attached, Devoted|Broken, Yours`; servant `Stranger, Trusted, Confidant, Loyal, Sworn`; lifelong `Fond, Close, Intimate, Beloved, Bound for life`. `arcTemplate` reads **current** household status; it never resets arc state. Review Focus 5: accepting a servant's lifelong offer preserves stage 3 and changes its display name to `Intimate`; later stage 4 uses the current template. Stage-zero name awaits §0.2.

D1 validator `data/validate.ts:1390–1410` validates all five gate tuples, threshold 0–100, positive week minima, road booleans and exact five names; `:1443–1448` validates road bounds and every trait field; `:1456` enforces Light < Dark. `bonds/invariants.ts:22–25,60–67` already validates arc/road state, including road iff stage≥4 and tier/count agreement. No catalog/validator/invariant/schema change is needed.

## 7. Secrets, Money and replay

`bonds/secrets.ts:6–8` `secretFor` uses `<id>:secret`, 15% share and a second draw for one of spy/debtor/noble/thief; unchanged. `world/npc-generator.ts:139` stamps its sinceWeek at generation; upgrades already stamp the load week. `npc-bonds.json:47–55` reveal is age **7/8** for automatic time, skill is age **2/3**, Trust **39/40**, chance `negotiation / 4` percent. Use exactly `secret-reveal:<closingWeek>:<npcId>` via `npcLifeRandom(seed,salt)`, one first draw only for eligible unrevealed secrets, no draw for automatic reveal. Iterate id order. Same save + seed + command sequence yields identical reveal after reload.

| Secret | Accept | Punish | Use |
|---|---|---|---|
| spy | Trust +10 | fear +10, resentment +10 | Money +4000, resentment +5, Mind +3 |
| debtor | Money −6000, Trust +15, affection +5 | fear +8, resentment +8 | obedience +15, resentment +5 |
| noble | Trust +10, Respect +5 | fear +10, resentment +12 | Money +8000, resentment +10, Mind +3 |
| thief | Trust +8 | fear +8, resentment +8, obedience +5 | Money +3000, Mind +5 |

Wages are data multiples of `P7B_TRIAL.wageMilli[0]`, currently 1000 (`data/npc-generator.json:526–529`); Money is `player.purse.moneyMilli`. `character/purse.ts:44` `canSpendMoney` reserves robbery excess: `moneyMilli - amount >= (robbery?.excessMilli ?? 0)`. Debtor 5999 fails, 6000 succeeds to zero absent robbery; with reserve 2000, 6000 fails and 8000 succeeds to 2000. Use that existing helper rather than inventing a second affordability rule.

`ANSWER_SECRET` applies once, sets secret.answer and increments `life.history.counters['secret.' + answer]` once. No new recent-history text is specified. Existing history validator accepts these keys (`world/npc-life.ts:67–71`), with safe counts; overflow must reject atomically. Revision increases one; week, action points, pending refusal and non-target records are preserved (except an explicit rejection under §0.5). All imported odd-but-valid states go through the real codec before dispatch in RED.

## 8. Routing, errors and observation

`character-life-command.ts:17–19` action union currently names NPC_ACTION/ANSWER_REFUSAL/ANSWER_NOTICE but not ANSWER_SECRET. `:31` `hasWeeklyKeys` checks weekly-only keys; `:34` reads the type descriptor; `:38–42` routes NPC interaction commands, `:43–60` items/purse/Mansion/acquisition/society, `:62` rejects unsupported types, `:67` routes ANSWER_NOTICE. Add the secret branch before unsupported rejection, preserving the live-state checks and other routing order. Capture validated npcId/answer/revision once; do not re-read an accessor to apply to a different NPC (P7-C C3 lesson).

Proposed exact result for any refusal is `{ success: false, error: { code, message } }`; no next/report field:

| Code | Exact message |
|---|---|
| INVALID_COMMAND | `Choose Accept, Punish or Use for a revealed secret.` |
| STALE_COMMAND | `The plan changed. Refresh the action before retrying.` |
| FORBIDDEN | `Read the report, then choose Plan next week.` |
| UNKNOWN_NPC | `Select a known NPC.` |
| REFUSAL_OPEN | `Answer the pending refusal first.` |
| NO_SECRET | `This NPC has no revealed secret.` |
| ALREADY_ANSWERED | `This secret has already been answered.` |
| NO_MONEY | `Not enough Money.` |
| EXECUTION_ERROR | `The action failed validation; the original session was preserved.` |

Precedence: existing outer invalid-state/fallen-city guard → shape → revision → Planning → owned target → matching pending target → secret exists/revealed → answer is null → funds/reserve → detach/effects/counter/revision/output validation. The plan specifies the five semantic codes, not their prose; §0.5 requests approval of this exact diagnostic contract before RED. Wrong answer/unknown target/stale combinations must pin this order. New command has no expectedWeek requirement and no point cost.

`character-life-observation.ts:113–125` currently returns NEXT_WEEK in report or the Planning list ending conditional RELEASE_NPC, NPC_ACTION, ANSWER_REFUSAL, ANSWER_NOTICE. Append conditional ANSWER_SECRET after ANSWER_NOTICE only for any revealed unanswered secret. Existing `planningActions` at observation test `:114` and no-secret tests `:239,287,305–324,355,367` stay exact; add new blocks for hidden/revealed/answered/zero-NPC/report cases. Consent C043 `:282` stays unchanged.

Whole-repo command search found no exhaustive UI/e2e command union needing extension: UI handlers pass string payloads to the Character Life dispatcher (`CharacterLifeCharacters.svelte:62–97`; TileManagement's command path). D3 adds no secret UI control; D4 owns that. Do not add ANSWER_SECRET unconditionally to all existing list pins.

## 9. Report and persistence

The optional fields already exist at **`core/interaction/types.ts:23–25`**, not as a new trial type: `arcs?: { npcId; stage; road }[]`, `trait?: LordRoad['trait']`, `secrets?: string[]`. `trial/types.ts:11,61` imports this and has `interactions?: Readonly<InteractionReport>`. No type/key/save change in D3.

Producer today: `npc-interaction-week.ts:70–76`; attachment `character-life-command.ts:151`. Add keys after optional unasked/bonds in the order arcs, trait, secrets; omit each when empty/no trait change; no new event means exact old bytes. Include new events in the all-empty decision, freeze arc rows/arrays, trait object and secret-id array as well as the report. A pair of completions that returns to the same final road/tier has no net trait change; counts still increase. Arc rows stay id-ordered.

Report consumers: `ui/report-letters.ts:277–288` `interactionReportGroups` currently groups only action/request/expiry rows; `SoloWeekReport.svelte:158–162` renders those groups; `TileManagement.svelte:47–48,109–111` stores the report and roster. D4 will render bonds/arcs/trait/secrets. D3 does not copy new fields into UI state or change letters. Persistence saves sessions, not the transient TileTrialReport (`character-life-save.ts`, `session-records.ts`); no report-schema validator or report row is added.

Exact report pins: simulation `npc-interaction-simple.test.ts:329–344,520`, week W010/W012/W032 at `:63,70,139`, `npc-bonds-imports.test.ts:78–91` I003; latter already stamps fresh arc and sinceWeek at `:16–17`, so no D3 event. Intent/bond tests compare full interaction fields and public command reports. `character-life-command.test.ts:54–62` and society-stock-integrity legacy oracle use runInteractionWeek, so they receive D3 too. UI report-letter/ledger/household tests keep their existing content, and historical report fixtures remain unchanged. No snapshot regeneration is proposed.

## 10. Ownership, clones and stored records

End Week's `character-life-command.ts:97` clones each NPC independently before any D3 write. `runArcStep` owns writes to arc.stage/stageWeek/road and Player road counts/trait; `runSecretStep` owns secret.revealed; early hooks own jealousy, neglect and obedience on those detached NPCs. Neither new weekly step makes another clone or calls a full-session validator. Input and roster order remain unchanged.

New ANSWER_SECRET must detach the session and independently clone roster NPCs (including the target) before changing relationship, life.Mind, obedience, history or secret. Verify live aliases against the JSON round trip and original bytes. Light's **new** other-NPC resentment writes in existing action handlers must copy each affected recipient's character/relationship record before writing, so adding the hook does not introduce cross-recipient alias effects. Generated acquisition NPCs are already owned.

R-038's five older clone sites stay out of scope: `npc-interaction-command.ts:116,163`, `world-npc.ts:31`, `mansion-command.ts:40`, `npc-acquisition.ts:117` (Correction 21 item 4). Do not turn this into a general clone refactor. Household's two independently cloned rosters (`household-week.ts:136–137,161–162`) already own all NPC records and need no D3 edit.

Clone pin: `end-week-checks.test.ts:96` constant 15; `:110` exact `POST_TASK1_END_WEEK_CLONES + state.npcs.length`. It stays unchanged. Validation-count pins in that file likewise stay unchanged: no extra step-level full validator. Stored-record pins stay **8** at `ui/__tests__/character-life-session.test.ts:308` and `tests/e2e/storage.spec.ts:113`; no new record beyond existing world:bonds. Exact session/Player/NPC keys stay unchanged (D1 tests, §13). Shared life result `[41,41]` at end-week-checks `:158` is unaffected by arcs/reveals.

## 11. Tick budget

`npc-interaction-simple.test.ts:387–455`, `preserves deterministic complete End Week for 100 NPCs across60 weeks`, uses exactly 100 NPCs, 60 weeks, two complete replays, and the existing **600000 ms** timeout. Its town/populate path does not use E01's helper, so real generated arcs/secrets participate. Population/cohorts, building caps and first Talk remain unchanged. It asserts complete final bytes/reports, 100-NPC validity and bond bounds; it has no per-tick threshold.

D2's approximately 44 ms / 6 ms headroom is supplied context, not a D3 measurement. D3 adds linear passes with data lookups, no pair enumeration, no extra End Week clones and no new validator pass. Reuse the id order inside the new arc/reveal module where practical. This is a cost argument, not proof of <50 ms. Claude must measure at the exact head using the established tick evidence script. A miss/slow test is a HOLD; no timeout, threshold or performance refactor is authorized by Step 0.

## 12. Determinism

Only new draw: eligible secret skill reveal via `npcLifeRandom(seed, 'secret-reveal:' + week + ':' + npcId)()`. `world/npc-life.ts:27–31` derives a fresh PRNG from seed and salt, not a shared cursor. No draw for automatic/revealed/answered/null secrets. Arcs, road counters and trait hooks draw nothing. Existing intent, meeting, lovers, generation, acquisition rival/name and interaction consent/force/sexExp salts are untouched; generation's secret salt `<id>:secret` remains untouched too.

Direct tests will observe exact requested salts and compare existing actionRoll and generator samples before/after reveal; public reload tests compare complete state/report bytes. Golden is NPC-free, so it remains byte-identical. Existing simulation outcomes with eligible NPC arcs/secrets intentionally change only the D3 state/report paths listed here; “all NPC output is identical” is not claimed.

## 13. Exact byte inventory

Machine-readable rows are in `STEP0-byte-inventory.json`. Existing source values quoted here are pins at 5e9c776. No fixture, digest, ruleset or old expectation literal is scheduled for regeneration/replacement. Only these two existing-test setup edits are proposed, subject to §0.6; all assertions and test names stay byte-identical:

**E01** `simulation/src/__tests__/npc-interaction-simple.test.ts:41`, immediately after the current `    npc.life.history.recent = [];` insert exactly (LF):
```ts
    npc.arc = { stage: 0, stageWeek: state.city.world.week, road: null };
    npc.secret = null;
```
The existing line remains. This helper is not used by the 100-NPC replay. Existing exact empty/training report assertions `:329–344,520` remain unchanged; new tests cover arc/reveal reports independently.

**E02** `simulation/src/__tests__/npc-interaction-week.test.ts:17`, replace this exact suffix on the existing single line:
```ts
n.interaction=core.createNpcInteraction();}
```
with this exact suffix (one physical line, LF retained):
```ts
n.interaction=core.createNpcInteraction();n.arc={stage:0,stageWeek:s.city.world.week,road:null};n.secret=null;}
```
This keeps W010's training omission, W012's exact report and W032's all-empty contract independent of acquisition age; no other setup or assertion changes.

| Existing inventory / pin | Before → after |
|---|---|
| Core interaction data test `:17–30` action effects, traits, requests | byte-identical; Praise data remains Respect 3, no added affection |
| Core npc-bonds-data test / npc-bonds.json / validateNpcBonds | byte-identical; all D3 values already shipped |
| Consent C001–C043 and C2.6/C3.3 regression blocks | byte-identical (all old lord traits null) |
| Simple action math, history, error strings, 100-NPC test, timeout 600000 | byte-identical assertions; E01 setup only |
| C2 W001–W033 requests, term order, emotions, lock/reset/report | byte-identical assertions; E02 setup only |
| D2 npc-intents / npc-bonds-week, mansion-week Stress=20, npc-life-week Authority | byte-identical |
| character-life-command `:54–62` and society-stock-integrity legacy full oracles | byte-identical; already call real runInteractionWeek |
| npc-bonds-imports I003 `:78–91` | byte-identical; fresh stageWeek/sinceWeek already set at :16–17 |
| observation `planningActions` :114, :239/287/305–324/355/367 | byte-identical; new conditional availability tested in new secrets file |
| NPC keys character,traits,postTileId,life,household,interaction,intent,arc,secret | byte-identical (core bonds state S001 and persistence U001) |
| Session keys city,outside,npcs,bonds,player,profiles; Player keys character,profile,purse,needs,actions,road | byte-identical (`npc-bonds-state.test.ts:51–52`, `upgrade-v16.test.ts:79–80`) |
| Ruleset literals / tuning / validation / migration chains / all society-v1…v17 files | byte-identical; tile-society-17 retained |
| Session projections / UI state holders / storage world:bonds | byte-identical; no new state key |
| Stored count ui character-life-session :308; e2e storage :113 | `8` → byte-identical `8` |
| End Week clone constant/count :96/:110 | `15 + state.npcs.length` → byte-identical |
| Existing validation counts / shared-life `[41,41]` / report freezes | byte-identical; no new whole-session validator in steps |
| report-letters, SoloWeekReport, ledger/household/e2e text/order/a11y | byte-identical; D4 renders new fields |
| First-download threshold and titles | byte-identical; no budget/timeout waiver requested |

Golden `packages/simulation/src/__tests__/fixtures/catalog-golden.json` current SHA-256 **b05f9c46dbd2882e84e828a9f4cf6d94e4c36485f9042139c3218bd2909daafd** → byte-identical. `make-catalog-golden.ts` runs NPC-free sessions; no D3 eligible NPC exists. Historical D1/C1 path-diff tools/proofs remain byte-identical, no regeneration is needed.

Frozen `core/src/bonds/__tests__/fixtures/generator-v16.json` SHA-256 **259bacf455ae0ea82bff710f40edcf9381826d380e59c7680e78e84e60672ebe** → byte-identical. Four generator hash pins (`npc-generator.test.ts:23–27`) stay exactly:
```
62ef6ef9bdffe9bb28e7b6b3b127837eac0fb1e1e641f9451f72e5749592bd19
7def8e1daa7a494016aefaa7ebbda1a8678407290b68cde3de727ae61c306bd9
4a2b44b7d0f7030ff41789452254b09afe7ee618d493c0ec62130f6eb2b4f5bf
636e1d72e36626fe8052f33f45ff3e99209c4640431b4dd69b1f0c94852f1184
```
NPC_GENERATOR_CATALOG digest (`npc-generator.test.ts:213`) `ad57befafbe267dd2d858310d530ac670c5eef8c4d90432be2f750803b37ca14` and SOCIETY_TRIAL digest (`catalog-data.test.ts:142`) `5969a25d359236baf5da3429dbca49c5ca478976b5c8dd3872c8df614e366291` → byte-identical. Admission bonuses do not change generation or catalog bytes.

Actual working-file CR counts, counted from bytes (all lack UTF-8 BOM): core bonds/rules 0; core interaction/rules 0; simulation interaction-week 0; interaction-command 0; acquisition 185; character-life-command 197; observation 149; index 11; simple test 0; week test 0. Preserve each existing file's LF/CRLF convention; the CRLF count naturally grows with added physical lines. New files/evidence use LF, no BOM, one final newline, no EOF blank line. Observation test was also checked (397 CR, no BOM) but is not proposed for edit.

## 14. Final proposed scope and UI carry audit

Fourteen repository paths total, conditional on §0 approvals:

- P01 core/src/bonds/rules.ts — pure arc/template/gate/road helpers.
- P02 core/src/interaction/rules.ts — Dark consent and combined-scale arithmetic, preserving old defaults.
- P03 simulation/src/npc-arcs-week.ts (new) — runArcStep and runSecretStep.
- P04 simulation/src/npc-secret-command.ts (new) — atomic ANSWER_SECRET.
- P05 simulation/src/npc-interaction-week.ts — hooks, ordered D3 calls, optional frozen report fields.
- P06 simulation/src/npc-interaction-command.ts — Light harshness and Dark kind-action effects.
- P07 simulation/src/npc-acquisition.ts — Light bonus at common admission.
- P08 simulation/src/character-life-command.ts — new command routing/type; weekly clone sites unchanged.
- **P09 simulation/src/index.ts (outside named PR D3 list)** — export runArcStep/runSecretStep for public tests and callers.
- **P10 simulation/src/character-life-observation.ts (outside named PR D3 list)** — conditional command advertisement.
- T01/T02 simulation/src/__tests__/npc-arcs.test.ts and npc-secrets.test.ts (new).
- E01/E02 the two existing fixture-only test paths above (edits require Step 0 approval).

All paths have `packages/` prefix in the JSON. No core barrel edit: `core/index.ts:65` already exports bonds/rules. No household, persistence, data, trial type, UI or e2e edit is needed.

UI search covered every non-test file matching CharacterLifeSessionState/NpcWorldSessionState/report.interactions: CharacterLifeApp, CharacterLifeCharacters, CharacterLifeCity, CharacterLifeShell, CharacterProfile, EquipmentView, HouseholdNotice, InsideCity, MansionPanel, NpcActionsPanel, NpcSheet, PotionPanel, SoloWeekReport, TileManagement, WorkshopPanel; modules character-life-session, world-npc-session, world-session, items-view, mansion-projection, mansion-view, npc-actions-view, npc-request-view, society-view, report-letters. TileManagement's split state already carries bonds (`:88,335`) and forwards Player road as part of player; other views forward complete session/result.next or read typed fields. Reports are passed whole, no exhaustive report reconstruction drops a new D3 field. Existing oncommand strings are generic. They all stay byte-identical; no .svelte scope addition is proposed.

## 15. RED contract for Claude's base dry-run

### 15.0 Harness, assertion and fixture contract

Two new owning-package simulation files only: `packages/simulation/src/__tests__/npc-arcs.test.ts` (A001–A032) and `npc-secrets.test.ts` (S001–S025). One `it` per ID; parameter sets run inside that block, so these are **57 blocks**, not a promise about parameterised Vitest case counts. Exact titles below become the test names.

Import existing core/simulation namespaces, existing acquisition fixture and the real persistence codec. Never import the absent new source file. Resolve proposed helpers with `Reflect.get` and first assert `expect(typeof value, 'Missing core export arcTemplate').toBe('function')` (substitute the exact symbol/namespace). Narrow to a local structural function type after that assertion. Simulation missing-export messages are `Missing simulation export runArcStep` and `Missing simulation export runSecretStep`. A mocked core namespace must explicitly include every probed new key with `Reflect.get(actual, name)` so Vitest cannot throw before the assertion. Base typecheck must pass. Full errors use strict whole-object equality, not substring or partial-match assertions.

Fresh neutral fixture: town/populate; homes valid and capacity sufficient; contracts 1000 weeks and funded food/gold; action week synchronized; no pending/notice/post/training unless a case specifies one; neutral will traits; Player road zero; NPC secret null and fresh stage 0; all gate stats zero unless set. Use valid generated statuses (slave from slave-market, servant from guild; lifelong through valid status/contract shape). Use distinct real ids/profiles. Before each imported odd state, assert serialize and deserialize success with the **real codec**, assert complete decoded state equality, and retain serialized bytes. Report-phase fixtures are reached by public END_WEEK and compared by JSON, not exported as Planning checkpoints. Build/equipment commands must succeed before the tested action; any setup/codec/mock/type failure is a mismatch and HOLD, not an expected RED.

Direct steps receive a detached owned closing session, `{week: currentWorldWeek, seed: worldSeed}`. Public End Week expected results account for city/P7-A/household/drives/intents, rather than assuming the starting values survive them. Missing helper first assertions deliberately precede the parameter loops in helper tests. For hook tests use existing commands/functions, so numeric changes fail explicitly at base. Trait fixtures satisfy isLordRoad (count 1 or 3 on the selected road); no hand-forged invalid tier.

### 15.1 Arcs and trait blocks — npc-arcs.test.ts

Base prediction abbreviation **MA** = exact assertion `Missing simulation export runArcStep` (undefined versus function); **MT/MN/MG** = corresponding `Missing core export arcTemplate/arcStageName/nextGate`. These are explicit assertions, not import errors.

| ID / exact title | Exact assertions and setup | Predicted first failure at 5e9c776 |
|---|---|---|
| A001 `selects arc templates from current household status` | slave/servant/lifelong map exactly to those three ids; helper leaves full input unchanged | MT |
| A002 `names all five stages and the two slave roads` | all 15 data stage names; slave 4 Light=Devoted, Dark=Broken; stage 0=`Not started` under §0.2 A | MN |
| A003 `projects the exact next gate and elapsed weeks` | stage 0 at week12/stageWeek11 → `{any:[['familiarity',20]],weeksLeft:1,road:false}`; stage4 at12/stageWeek10 → stage5 gate with weeksLeft3; at mature week weeksLeft0; stage5 null; full NPC and catalog stay unchanged | MG |
| A004 `checks every arc threshold below and at its shipped edge` | each row of §6, each OR branch independently with the other below: 19/20;29/30;39/40;49/50;59/60;64/65;59/60;74/75;79/80. Mature clock, road-qualified where needed. Below leaves exact arc/report empty, exact edge advances one and reports `{npcId,stage,road}` | MA |
| A005 `waits the exact minimum weeks at every gate` | gates1–5: elapsed 1/2,2/3,3/4,3/4,4/5 with qualifying stat; first unchanged, second +1 stage, stageWeek=closing week | MA |
| A006 `advances once stamps the week and never regresses` | stage0/all stats100/age50 → stage1 only; repeat same week no new stage; lower stats later no regression; whole arc exact after each | MA |
| A007 `chooses stage four roads at Mind40 and Mind60 only` | stage3/mature/affection65, Mind [40,41,59,60] → stages [4,3,3,4], roads [light,null,null,dark], exact ordered rows | MA |
| A008 `requires the stored road again before stage five` | Light4 Mind40 advances,41/59/60 wait; Dark4 Mind60 advances,59/50/40 wait; stageWeek unchanged on wait | MA |
| A009 `keeps stage three when a servant becomes lifelong` | public ANSWER_NOTICE lifelong acceptance preserves `{stage:3,stageWeek,road:null}`, template becomes lifelong, name Intimate; next valid stage uses Beloved; all unrelated state matches ordinary acceptance | MT (first helper assertion); acceptance itself is a control |
| A010 `counts completions once replaces the trait and caps tier three` | new Light completions count1/2/3/4 → tiers1/2/3/3; next Dark completion replaces with dark1 while Light count4 remains; next tick of same stage5 adds zero; exact road objects and trait report only on net trait change | MA |
| A011 `orders simultaneous completions by id without sorting the roster` | reversed roster with A Light and B Dark stage4 mature; arc rows A,B; final counts1,1/trait dark1; roster retains reversal; normal roster gives same per-id state/rows/road | MA |
| A012 `does not recount an imported completed arc` | real-codec stage5 with zero road counts remains counts0/traitnull on next step; no arc/trait event; exported bytes otherwise unchanged by direct arc step | MA |
| A013 `uses this weeks bond Mind pull before choosing a road` | integration: mature stage3/aff65, stored closeness61→eligible after drift, Mind41 with partner39 →40 then Light4; converse59 with61 →60 Dark4; compare 42 with40 →41 stays3. Assert full arc and post-pull Mind | MA first, then public End Week wiring |
| A014 `checks arc gates before the closing Bedroom affection gain` | integration stage2 mature affection49, funded Bedroom +1 after arcs: first week affection50 but stage2; following eligible week stage3. No secret, no request expiry/role/trait affection term. Assert before/after values and exact arc row only second week | MA |
| A015 `omits empty arc events and freezes populated report fields` | fresh no-event run has no arcs/trait/secrets keys; direct arc result empty arrays/undefined trait; public single stage-up gives exact `{actions:[],requests:[],expired:[],arcs:[{npcId,stage:1,road:null}]}` frozen report/row/array; completion adds exact frozen trait | MA |
| A016 `adds Dark slave consent inside the service status term` | neutral affection40/rest0/obed0: slave date/intimacy tiers1→45/30,3→55/40; servant45/30,lifelong50/35 unchanged; factors use service status, no fourth factor; clamp95; no input write | first slave date expected45, base40 |
| A017 `scales every Gift rarity once with the Dark tier` | affection10: common/rare/epic/legendary → [11,13,15,17] at tier1 and [11,12,14,15] at tier3; greedy strength25/common →12 at tier1 (2×1.25×0.9=2.25),11 at tier3; selected item removed once, all other storage/points/history as ordinary Gift; cap99→100 | expected common11, base12 |
| A018 `scales Praise Respect once with the Dark tier` | §0.1 A: Respect10 →12 at tiers1/3; affection unchanged, Mind50→48, recognition100. Tenderness50+proud50: Respect0 →4 at tier1 and3 at tier3 (3×1.25²×0.9/0.7); imported Respect10.5 +2.7 →13 and +2.1 →12, Number.isInteger true | first Respect expected12, base13 |
| A019 `adds Light harsh resentment only to affectionate other NPCs` | public Discipline, actor untouched beyond exact normal effects; other affection59/60 with resentment10 →10/12 tier1,10/16 tier3; cap98→100; every non-target recipient has its own relationship record; actor cannot receive its own +2/+6 | other affection60 expected12, base10 |
| A020 `adds Light harsh resentment after a successful force only` | force roll forced to0 with a valid pending action; exactly one ordinary forced action/cost/counter/log row and other affectionate NPC resentment10→12/16 at tiers1/3; actor matches no-trait force result except trait state; compare whole input snapshot/bytes unchanged | other expected12, base10 |
| A021 `keeps failed force and accepted refusal free of harsh resentment` | roll99 failure and Accept separately; other resentment10 stays10 at Light tiers1/3; all ordinary target/log/pending effects exact; forceChance unchanged for Mind0/50/100 | **control**, current failure/Accept do not change others |
| A022 `adds Light acquisition bonuses at every admission source` | stock guild/auction-house/slave-market and winning lots auction-house/slave-market; tier1 generated Trust/affection +5, tier3 +15, clamp100; compare complete NPC against generated baseline with only home/room and these two fields changed; exact old gold/offer/lot/profile effects | first admitted Trust expected baseline+5, base baseline |
| A023 `leaves previews prices and no trait actions unchanged` | snapshots of generated offers/rivals/prices and complete no-trait Talk/Gift/Praise/Discipline results; no bonus on existing residents, non-winning bid or preview; full no-trait effects same data values | **control**, existing admission/action rules already do this |
| A024 `scales only positive jealousy gain with the Dark tier` | direct full interaction step, jealous20/affection60, one other completed attention: tiers1/3 final jealousy18/20 after emotionEase5; no others final10 (−5 decay then −5 ease), unaffected by Dark; cap starting99 ends95 after gain clamp then ease | first expected18, base17 |
| A025 `combines rival halving and jealous trait before one rounding` | base2 plus rival2, no own attention: tiers1/3 final jealousy21/25 from20 (gain6/10 then ease5); own attention + jealous strength50 without rival: gains trunc(2/2×1.5×1.5)=2 and trunc(2/2×1.5×2.5)=3, final17/18; cap10 then Dark gain15/25 gives30/40 from20 | first expected21, base19 |
| A026 `slows Light tier three neglect on closing odd weeks only` | unattended old3, closing weeks3/4: Light1 →4/4; Light3 →3/4; completed attention →0 both weeks; tier2 remains4; MAX_SAFE count on odd tier3 stays max, even public End Week fails exact EXECUTION_ERROR unchanged | first tier3 odd expected3, base4 |
| A027 `raises only Dark slaves obedience each week` | direct full interaction step, old50 →51/53 at tiers1/3; servants/lifelong remain50; slave99→100; every result integer, no new action/history entry | first expected51, base50 |
| A028 `lets this weeks Dark obedience satisfy an arc gate` | public/direct integration, slave stage1 mature trust0, obedience39 Dark1 or37 Dark3 →40 and stage2 in the same interaction week; control38 Dark1→39 remains1 | MA first; numeric obedience also missing on base |
| A029 `does not apply a newly earned trait to earlier weekly hooks` | stage4 slave completion awarding dark1 starts obedience50 and ends50 that week; following week51; jealousy/neglect reflect opening trait, not the newly awarded one; exact final Player road | MA |
| A030 `keeps new arc secret and harsh writes on owned NPC records` | public End Week on roster sharing arc/secret/relationship records equals complete result of JSON round trip, input unchanged; two eligible NPCs each advance once; direct harsh recipient copy test leaves unrelated shared recipient below affection threshold unchanged | MA first; new-hook ownership checked after GREEN |
| A031 `rejects overflowing road completion atomically` | real-codec road count MAX_SAFE on the completing road with valid tier3, stage4 mature; public End Week returns exact EXECUTION_ERROR and identical input bytes/counters/arc/report absence | MA first, then public atomicity; base otherwise succeeds |
| A032 `preserves deterministic full weeks with generated arcs and secrets` | reuse existing 100-NPC/60-week scenario in its existing file, no new copy/timeout; in this new block use a small mature mixed-road roster for two identical public replays and compare complete bytes/reports plus exact id order and input snapshot | MA first; old long replay remains an independent unchanged control |

All helper tests explicitly request the proposed API first; hook-only tests do not hide behind a missing API. `A030` does not assert that every R-038 old target-write bug has been repaired: it checks new writes and the existing corrected End Week boundary. The 100-NPC replay is run through its owning file later, not duplicated inside A032.

### 15.2 Secret blocks — npc-secrets.test.ts

**MS** below means exact explicit `Missing simulation export runSecretStep`, undefined versus function. **UA** means the existing dispatcher returns exactly `{success:false,error:{code:'UNSUPPORTED_ACTION',message:'This action is not supported in Character Life.'}}`, rather than the new expected success/error. No case is expected to time out or fail setup.

| ID / exact title | Exact assertions and setup | Predicted first failure at 5e9c776 |
|---|---|---|
| S001 `reveals each secret at eight weeks but not seven` | all four ids, sinceWeek4, closing11/12, trust0/negotiation0: false at7, true at8; answer remainsnull; exact revealed-id array; no random call for automatic reveal | MS |
| S002 `requires the third week and Trust40 for skill reveal` | ages2/3 × Trust39/40; negotiation100, roll0: only age3/trust40 reveals. Other combinations false/no draw; all four ids covered | MS |
| S003 `uses negotiation divided by four percent without early rounding` | negotiation100: draw0.249999 succeeds,0.25 fails; negotiation1:0.00249999 succeeds,0.0025 fails; negotiation0 never reveals on skill even at draw0; no other stat/secret change | MS |
| S004 `uses the stored Player negotiation source` | §0.4 A: raw skill40 means10%; draw0.099999 succeeds,0.1 fails; a valid equipped skill bonus does not change those results; compare computed equipment skill only to prove the bonus is nonzero, not as the reveal oracle | MS |
| S005 `draws only the reveal stream in ordinal NPC order` | eligible ids A/B in reversed roster, seed42/week12/since9/trust40; exact calls `[42,'secret-reveal:12:A'],[42,'secret-reveal:12:B']` with real fixture ids substituted; roster unchanged; one draw each; exact id-ordered reveals | MS |
| S006 `skips absent revealed answered and automatic secrets without draws` | null, already revealed/unanswered, already answered, automatic age8; only automatic id returned; all answers preserved; mocked reveal draw count0 | MS |
| S007 `replays the same reveal after a real codec round trip` | seed42, age3/trust40/negotiation100, reveal-only mock draw0: live/decoded next bytes and reports equal, exactly that id appears once and next week does not repeat; also run unmocked seed42 on both branches and compare complete results against its actual keyed-roll threshold | MS |
| S008 `leaves every established seeded stream unchanged by reveals` | snapshot full generator samples, auction rivals, itemRandom, crimeRandom, homeRobberyRoll, actionRoll consent/force and sexExp own stream; run eligible reveal calls; exact snapshots equal and only new salt observed | MS |
| S009 `applies all twelve secret answers exactly once` | four ids × accept/punish/use, starting relevant stats50/Mind50/obedience50/Money10000. Effects exactly §7; final Money rows spy[10000,10000,14000],debtor[4000,10000,10000],noble[10000,10000,18000],thief[10000,10000,13000]. Full expected target built from original with only listed deltas, answer and counter; counter1, revision+1, no week/AP/report change; second call exact ALREADY_ANSWERED | first success expectedtrue, UA |
| S010 `refuses debtor payment below six wages and accepts exactly six` | Review Focus4: debtor revealed/unanswered, Money5999 → exact NO_MONEY/message §8 and byte-identical input; Money6000→success Money0/Trust65/affection55/answeraccept/counter1 | expected NO_MONEY, UA |
| S011 `keeps robbery Money reserved when accepting a debtor` | valid robbery card excess2000: Money6000 →NO_MONEY unchanged; Money8000→Money2000; robbery object preserved exactly; no city inventory gold spending | expected NO_MONEY, UA |
| S012 `refuses unknown absent hidden and answered secrets atomically` | unknown id →UNKNOWN_NPC; null or unrevealed →NO_SECRET; revealed with any nonnull answer →ALREADY_ANSWERED. Each exact full error/message and identical serializer output; stored rows untouched | expected UNKNOWN_NPC, UA |
| S013 `pins secret revision phase and error precedence` | stale known/unknown →STALE_COMMAND before target check; valid revision/report phase →FORBIDDEN; invalid answer with stale revision →INVALID_COMMAND; valid shape/current revision/unknown →UNKNOWN_NPC. Exact whole objects/bytes | expected STALE_COMMAND, UA |
| S014 `captures secret fields once through the public boundary` | plain invalid answers/missing or extra fields →exact INVALID_COMMAND; accessor-only command →existing outer plain-data diagnostic, getter not invoked; proxy with valid data descriptors whose npcId get changes A→B affects A only (or normal refusal), never B/throw, input unchanged | first plain invalid answer expected INVALID_COMMAND, UA |
| S015 `blocks only a pending refusal target secret answer` | imported pending targets owned A, revealed secrets on A/B: A →REFUSAL_OPEN unchanged; B succeeds free with pending/entries unchanged; orphan pending id is not a roster secret; no global AP lock | expected REFUSAL_OPEN, UA |
| S016 `answers a revealed secret with no action points left` | valid imported full5-entry log, pendingnull, NPC consentLockedtrue: spy accept still succeeds, exact five entries unchanged, Trust60, answeraccept, week unchanged, revision+1 | success expectedtrue, UA |
| S017 `advertises secret answers only when Planning has an unanswered reveal` | observe full list = baseline plus ANSWER_SECRET at the end for revealed/unanswered; baseline unchanged for zero NPCs/null/hidden/answered; report list exactly NEXT_WEEK. Include notice and pending list order | expected appended command, base missing ANSWER_SECRET |
| S018 `does not lock End Week for an unanswered revealed secret` | public End Week with fresh stage clock and revealed spy/unanswered; succeeds, secret remains revealed/unanswered, no repeat secrets report key, next Planning available | **control**, existing End Week already ignores unanswered secrets |
| S019 `clamps every secret stat write and preserves integer results` | all positive effects start99 or100 →100; imported fractional Trust50.5 spy accept →60, Respect50.5 noble accept →55, resentment50.5 punish spy →60; Number.isInteger for each written stat; other fractional stats untouched | success expectedtrue, UA |
| S020 `keeps the corrected End Week roster detachment contract` | shared arc/secret/interaction/needs/emotions/history inputs, no eligible stage/reveal; public result equals JSON-round-trip result; input unchanged, result records not shared between NPCs; original 15+N clone pin is run unchanged in owning file | **control**, Correction21 already owns NPC records |
| S021 `owns secret answer records independently of other NPCs` | imported/live A/B share secret/relationship/history-counter references; answer A spy accept: only A Trust60/answeraccept/counter1, B original50/null/no counter; complete live result equals JSON round trip; input snapshot/bytes unchanged | success expectedtrue, UA |
| S022 `refuses counter and Money overflow without partial effects` | target secret.accept counter MAX_SAFE →EXECUTION_ERROR; spy use Money MAX_SAFE →EXECUTION_ERROR; secret/Trust/Mind/purse/revision and stored rows remain exact original bytes | expected EXECUTION_ERROR, UA |
| S023 `reports reveals after arcs and omits empty optional fields` | same closing week advances a mature stage and automatically reveals spy; exact report keys/actions/requests/expired/arcs/secrets, no trait unless completion; freeze report/arcrow/arrays; no-event next week omits arcs/trait/secrets; roster id order stable | MS first, then integration fields |
| S024 `reads Trust and Mind from the completed earlier steps` | public request expiry lowers affection before arc gate (65→62, so stage3 waits), bond Mind pull chooses road before secret; accepted spy Trust30→40 makes skill reveal eligible on next closing age3 week; no stale pre-answer Trust read | MS first, then integration assertions |
| S025 `keeps complete debtor diagnostics and original stored bytes` | exact NO_MONEY object for5999 plus unchanged portable bytes, sessionToRecords JSON and MemoryGameStore row JSON; no partial Trust/affection/history/revision write. Diagnostic mutation probe described below must turn this test red | expected NO_MONEY, UA |

### 15.3 Mutation probe, controls and stop conditions

After GREEN, prove S025 diagnoses the right error: temporarily change only the debtor affordability error code `NO_MONEY` to `NO_SECRET`, run only S025 through a newly labelled runner phase, expect an assertion diff of the complete error object's code, then restore that exact source line and prove a clean diff. This is a planned later mutation probe, **not run in Step 0**, not a new script or loosened assertion. If the probe passes or fails in setup, HOLD.

Predicted new-file base controls: A021, A023, S018, S020. All other 53 blocks are predicted RED through the explicit missing helper or listed numerical/command assertion. This is a **prediction**, not measured test totals. E01/E02 legacy fixture-only edits are expected to leave their entire old files passing at base; use `run:` for passing controls/typecheck, `red:` only for predicted nonzero runs. No RED label should HOLD merely because a passing typecheck was put under red mode.

Claude dry-runs these tests before product work. Any mismatch, invalid fixture, ENOENT, mock exception, import/compile error, unapproved test change or slow-test timeout is a HOLD; do not turn it into an expected RED. Exact-head gates later use only `C:/Users/Admin/.t3/local-drafts/_shared/haven-run.cjs`, one new label per phase, no edits while smoke runs. Current task stops here; no implementation is authorized by this packet.

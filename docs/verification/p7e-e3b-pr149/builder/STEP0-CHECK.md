# E3b Step 0 check

Base: 2fdff2207835a671d79148fab1f1e50530054825, tree 94f8968bf71bfd3d7ce5ca95e748078d98d964fa. Fetch matches the brief; main has not moved from its expected tip. This tree equals tested E3a 32946978. Execution environment: TUF, existing main checkout plus the assigned new E3b worktree.

The binding E3 24-path union and Correction 18 are at plan 50ff8de5, docs/superpowers/plans/2026-12-17-p7e-ntr-route.md; spec v0.10 and original E3 Step 0 remain binding. E3a's four commands, log, complete LetGo, guards, lists and weekly filters are already present. They are protected controls, with no E3b product edits to those completed modules.

## Allowlist and reasons

The 15 exact paths in allowlist.json are a subset of the approved 24. Product entries are planned GREEN paths and remain untouched in this RED turn.

| Path | Reason |
|---|---|
| packages/core/src/interaction/rules.ts | Add the existing data-driven tier consent term while on route and not LetGo; preserve rounding, clamps and stable factors. |
| packages/simulation/src/npc-interaction-command.ts | Direct refusal stream, common completed-intimacy body append/extras, date venue/history and pending venue replay. |
| packages/core/src/interaction/types.ts | Optional date-only pending venue; no change to existing ntrChoose or seven InteractionAction values. |
| packages/core/src/interaction/invariants.ts | Validate optional date venue while preserving old four-key pending records and the paid-log rules. |
| packages/core/src/data/npc-interaction.json | Date history venue template only; no numeric catalog change. |
| packages/core/src/data/validate.ts | Require the date template's {venue} token with an exact diagnostic. |
| packages/core/src/interaction/__tests__/npc-interaction-data.test.ts | Approved exact catalog/template pins and optional-pending schema matrix. |
| packages/simulation/src/__tests__/npc-interaction-consent.test.ts | Independent exact body expectations in the existing completion helper, preserving full-state assertions. |
| packages/simulation/src/__tests__/npc-interaction-week.test.ts | W004's completed request body append, preserving Earlier/Strangers rows and every other expected field. |
| packages/simulation/src/__tests__/npc-ntr-c14.test.ts | Approved C15_F1 successful-force hand body pin only; all other route/stream cases stay. |
| packages/simulation/src/__tests__/npc-ntr-hooks.test.ts | Append E3b tier, refusal, body, extra, venue, reload and ownership tests; keep all E3a cases. |
| packages/simulation/src/__tests__/npc-ntr-command.test.ts | Add TASK-14 P3 E3B_RELOAD_PLEAS; no edit to E3a assertions. |
| packages/simulation/src/__tests__/guard-bot/commands.ts | Later GREEN date-venue generation for built Brothel; 52-command list unchanged. |
| packages/simulation/src/__tests__/guard-bot-self.test.ts | Date venue generation/schema control; preserve the E3a list, tapes and four-command assertions. |
| packages/simulation/src/__tests__/fixtures/p7e-e2-path-diff.ts | Comparison-base metadata only, 2fdff220/94f8968b. Oracle and checkpoint construction unchanged. |

## Every E3b before/after row re-pinned

All file/line references below are against the pinned base; short simulation paths are relative to packages/simulation/src/.

| Pin/route | Before at 2fdff220 | Approved after |
|---|---|---|
| Tier consent | core/src/interaction/rules.ts:58–78, terms end at privacy/repeat | on-route, non-LetGo Curious −5 / Willing −10 / Corrupted −20 on date and intimacy; outside ties factor; existing clamp/rounding/order retained. Boundary Live 24/25, 49/50, 74/75, highest regular, closed-gate and LetGo controls. |
| Corrupted refusal | npc-interaction-command.ts:194–197, only act:<week>:<seq>:consent | direct eligible Corrupted intimacy first uses ntr-refuse:<week>:<npcId>:<seq> draw 1, strict <0.25; hit appends the existing paid refused/pending transaction. Miss continues the existing consent stream. No draw for Date, request, Force/Accept, lower tiers, closed gate, LetGo or unavailable commands. |
| Common body completion R06 | npc-interaction-command.ts:44–74; callers :143, :196 and household-week.ts:142 | one independent body append per completed voluntary/forced/request intimacy; preserve XP, counters, history, needs and force costs; Accept/refusal/failed Force write no body. Every NPC remains independently detached. |
| Body mapping and extras | core/src/ntr/body.ts:29–41 already supports safe transactional addBody; data/npc-ntr.json:329–350 holds mapping/extras | hand→handjob, mouth→oral, breast→breastPlay, vagina→sex, ass→anal, partner player and how together. Mouth/vagina reserve ntr-extra draw 1 and use draw 2 with strict <0.3; no extra stream on other parts. Same-week completions intentionally reuse the same keyed draw. Base/extra overflow rolls back the complete action. |
| Brothel Date | npc-interaction-command.ts:49–53 always applies Tavern hobby; :114–116 requires an operating Tavern; :170–178 parses old fields only | optional date venue tavern/brothel; default Tavern behavior and NO_TAVERN stay exact. Brothel needs a built building (including disabled/zero-worker), NO_VENUE otherwise; no hobby match there, roleplay still applies. Unknown/inapplicable venue is INVALID_COMMAND. |
| Pending venue R05 | core/src/interaction/types.ts:11; invariants.ts:36–41; refusal completion npc-interaction-command.ts:143 | optional date-only venue; old four-key record is preserved byte-for-byte and semantically Tavern; Brothel refusal/Force retains Brothel through JSON/store reload. Answering an already-paid Date does not recheck the building (C032). |
| Date history/catalog | core/src/data/npc-interaction.json:29; validate.ts:1324–1325; interaction-data.test.ts:11,68,82,145 | history.date becomes You spent time together at the {venue}.; default output remains the old Tavern sentence, Brothel names Brothel. Require token with npc-interaction.json#history.date: expected {venue}. All other catalog values stay exact. |
| Existing completed-state pins | npc-interaction-consent.test.ts:119–125 shared expected helper, C014 :138–139 and C039 :267–268 | independently build the new body acts/how plus keyed extras in expected state; keep whole-state equality and every old field/cost. |
| Existing request pin | npc-interaction-week.test.ts:43–45 W004 | append ass.acts.anal.player and one together to the existing generated body; preserve Earlier/Strangers counts, no-roll check, action log and source bytes. |
| Existing force route pin | npc-ntr-c14.test.ts:67–94 C15_F1 | add exact handjob/player 1 and how together 1/cheating 0/shared 0, preserving affection35, route clearing and all prior expected effects. C14_F1 is Decline and remains unchanged. |
| Guard dates | guard-bot/commands.ts:346–355 | add optional date venue generation while preserving all 52 existing command types and budgets; new self-test covers built Brothel availability and successful generated application. |
| TASK-14 reload coverage | npc-ntr-command.test.ts:247–252 currently Allow-only, pleas remains 0 | append E3B_RELOAD_PLEAS with two cards, Plead then Allow, pleas=1 across portable/store reload and equal next resolution. Existing E3A_RELOAD is unchanged. |
| Timing metadata | fixtures/p7e-e2-path-diff.ts:216–217 currently 618a0e93/a1132ace | metadata only → 2fdff2207835a671d79148fab1f1e50530054825 / 94f8968bf71bfd3d7ce5ca95e748078d98d964fa. MAIN/TREE/oracle pins, S1/S12/B bytes, timers, 32/200 samples and 600000 timeout are unchanged. |

## Changed and missed pins/routes

E3a moved the direct consent call from old line188 to194 and inserted LetGo guards at availability/Force; R01–R04 and R07–R08 are already implemented. R05 and R06 remain the E3b work above. No further product path, save key, draw/suffix, numeric tuning value, body shape, dependency or ruleset change was found.

The only new coverage requested after the original Step 0 is TASK-14 P3. It exercises behavior already implemented in E3a/persistence, so E3B_RELOAD_PLEAS is explicitly a protected passing control in the RED inventory. The new E3b feature targets must fail; existing controls and new negative/unchanged-behavior controls must pass. No existing assertion is weakened or edited for that control.

The source graph p7e_e2b2_green is from 2026-12-19 and points to the removed E2b.2 checkout. Coverage reports every relevant production path missing and test subtrees excluded. These findings were therefore verified against source from the E3a worktree with the exact same tree as this base; no graph-completeness claim or reindex was used.

An initial exploratory lookup guessed a non-existent docs/p7-npc-design/PLAN.md path. The correct binding Plan path was discovered and read; this was not a brief/test/product failure and changed nothing.

## Estimate and decision

Updated central estimate: about 650 changed lines, range 520–850 (roughly 95 product, 550 tests and 4 timing metadata lines). The extra TASK-14/control/schema/edge coverage is included. This remains below the approximately1,500-line owner checkpoint.

No new owner decision is required by this source check. Continue to the assigned setup and RED only. No product change, commit, push, stash, reset, clean or deletion is authorized in this turn.

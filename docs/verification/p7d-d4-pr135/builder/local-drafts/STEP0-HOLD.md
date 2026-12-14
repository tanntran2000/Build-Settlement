# P7-D D4 — complete Step 0 preflight HOLD

## 0. Owner decisions before RED

These are proposed choices, not approvals inferred from this packet. Recommendation: A for each item. The repository has not been edited.

1. **Final scope.** A: approve the 14 paths in §11, including the concrete Homes file `CharacterLifeCity.svelte`, a small `lord-trait-view.ts`, `TileManagement.svelte` for report context, and the existing `npc-actions.spec.ts` E11 oracle. `npc-sheet-view.ts` remains allowed but byte-identical. B: keep the original named paths; omit the extra formatter and hold the report-context work for a revised design. A preserves the whole spec, including §4.4 intent reasons in the report.
2. **View contracts.** A: `npcBondsView(session,npcId)` returns the plan's object for a known NPC and null for an unknown id; add pure `lordTraitView(road)` for the Player; extend the report helper's NPC context with optional household/secret/intent metadata while preserving name-only callers. Add `interactionTraitLine(report)` for the global trait event. B: require full WorldNpc context in every report caller and a separate error result for an unknown id. A is compatible with existing C3 name-only tests.
3. **Historical intent context.** A: pass closing NPC records to the report, then append opening records for departed NPCs; display an intent only when `intent.week === report.week + 1`. Preserve old NPC names for departures. Render Hobby plus its stored hobby name, without claiming a historical Tavern visit. The saved factors contain labels even for zero contributions, so their presence cannot prove a venue was open. B: defer spec §4.4 report intents explicitly and retain the opening-roster-only context. A needs only UI changes and the E11 expectation edit in §10.
4. **Presentation copy.** A: approve the exact English maps and fallbacks in §§1,5,6,12, including `Acquaintance` for a bond below a named band, `Friend and rival`, `Not started`, and `Secret unanswered`. B: owner supplies alternate copy before RED. No gameplay number or effect changes under either option.
5. **Budget protocol.** A: keep the strict `< 200,000 B` test unchanged; measure a fresh base build through the shared runner before RED writes, capture its JSON annotation, then measure GREEN. Allow the small eager Homes/profile/context code while keeping cards, detailed bonds and report formatting lazy. Over budget is a HOLD with measured bytes and alternatives. B: require zero eager growth and revise the UI architecture before RED. A does not authorize a threshold change or unrelated performance work.

Owner authority retained verbatim: “Duyệt P7-D, NPC-VOICE làm ngay sau P7-D”; “Duyệt plan, giao D1”; “Giao Step 0 D4 đi”. HOLD 1 was released by “Dùng git show + git grep, làm tiếp (Recommended)”. No RED or GREEN permission is inferred from that read-method release.

## Evidence boundary and HOLD 1 history

Builder: **gpt-6.1-sol / xhigh**, 2026-12-14. Base HEAD and origin/main: `f38a75ec7919ad41f7e4a8f1ee72dfe904dc123c`; tree `2bc2d4834c56fd369a5402456f89d902ffe454fd`. Assigned worktree: `C:/Users/Admin/.t3/worktrees/Build-Settlement/qa-g6-closeout-01`, detached and clean. This is source inspection and a proposed RED contract, not test execution evidence.

Binding plan SHA-256 `b46ce4da689f1c1ea5762e44b38c62800184ad8c03827e34cf142f133b0502e4`; spec SHA-256 `93b6d4264f8ea4e98588826926e2f0a47d0a6db7eb99f36327448f53a065ecdf`. Read the plan, spec, corrections 1–28 and AGENTS.md. Source pins below use direct `git show origin/main:<file>` plus `git grep -n`; Unicode-bearing lines were cross-checked with literal UTF-8 reads. No sed, native text pipe or shell override was retried.

The former partial packet is preserved byte-identically as `STEP0-HOLD-1-released.md` (SHA-256 `4f47dd4f662fe6fbd917ece9ce5fb17d08149479242b4fb060d9eef4ba939263`), and its JSON as `STEP0-byte-inventory-HOLD1.json` (`a52e5dadacc91a945c33445c9f3055b7de5b89d0961b05a7b53d9b50de9ad70f`). It records the two failed shell-override reads and the Unicode pipe defect. There was no source change. The approved direct Git method worked. A search for the design plan on origin/main returned no matches: the binding plan is on the docs branch, so its supplied copy is the authority; this was a negative search, not a source pin.

One new read-only retry: final command `git rev-parse HEAD origin/main HEAD^{tree}` exited1 because PowerShell passed the brace expression incorrectly (`fatal: ambiguous argument 'dAByAGUAZQA='`). No file changed. Different method `git log -1 --format=%T HEAD` exited0 and returned the correct tree; a separate `git status --porcelain` exited0 with empty output. No second attempt at the brace expression was made. This is recorded rather than hidden; the two-attempt limit was not reached on this issue.

No branch, worktree, install, build, test, server, source/test edit, commit, push, PR or merge occurred. Only this D4 evidence folder was written. The codebase-memory skill was read; the task's plain-read/Git restriction governs this preflight, so no graph coverage claim is made.

## 1. Shipped shapes and presentation inputs

All paths below are relative to the repository. Each quoted source fragment is pinned at the base above.

| File:line | Current text / contract |
|---|---|
| core `bonds/types.ts:1–8` | IntentId = rest, hobby, seekPlayer, socialise, seekNpcPartner, seekMan; SecretId = spy, debtor, noble, thief; SecretAnswer = accept, punish, use. NpcIntent `{id,week,hobby,factors:[string,string,string]}`; NpcArc `{stage:0..5,stageWeek,road:light\|dark\|null}`; NpcSecret `{id,sinceWeek,revealed,answer}`; NpcBond `{a,b,closeness,rivalry,lovers,since}`; LordRoad `{light,dark,trait:{road,tier:1\|2\|3}\|null}`. |
| `packages/core/src/world/npc.ts:23–24` | WorldNpc keys are `character, traits, postTileId, life, household, interaction, intent, arc, secret`; NpcWorldSessionState adds `npcs` and `bonds`. |
| `packages/core/src/character/types.ts:34–35` | Player keys `character, profile, purse, needs, actions, road`; Character Life inherits the complete NPC-world session and adds player/profiles. |
| `packages/core/src/interaction/types.ts:18–25` | InteractionReport requires actions/requests/expired; optional unasked, bonds `{a,b,kind}`, arcs `{npcId,stage,road}`, trait and secrets (NPC ids). A bond report has no closeness values; an arc report has no template; a secret report has no secret type. |
| `packages/core/src/bonds/invariants.ts:13–39` | Intent factors are exactly three known label strings; even disabled intent ids are valid stored input. Arc road is null below stage 4 and required at 4/5. An answer requires revealed=true. |
| same `:42–69` | Both bond endpoints must be owned, pairs ordinal/canonical/unique, at most 5 per NPC and one lover. Lord trait describes its stored road, not necessarily the larger counter. |

`packages/core/src/data/npc-bonds.json:13–18` supplies the stored reason labels. The view copies `intent.factors` in stored order; it never calls intentScores, rolls, or the command dispatcher during rendering. Intent labels proposed: Rest; Hobby; Seek Player; Socialise; Seek NPC partner; Seek man in the city. Hobby becomes `Hobby — Music` for music, using NPC_HOBBIES names. A null intent produces no “This week” row. No fabricated reason or “no friends here” substitution replaces the actual stored labels.

`npc-bonds.json:28–41` gives templates and gates. Bound stages: Wary, Compliant, Attached, Devoted|Broken, Yours. Retainer: Stranger, Trusted, Confidant, Loyal, Sworn. Beloved: Fond, Close, Intimate, Beloved, Bound for life. `core/bonds/rules.ts:55–78` exports arcTemplate, arcStageName, nextGate, arcRoad and lordTraitTier. Use these helpers; stage 0 is `Not started`; stage 4 Bound is Devoted on Light and Broken on Dark; a lifelong stage 3 is Intimate. Do not advance a stage in the view.

`core/bonds/rules.ts:46–52` band precedence is lovers, friendRival, rival, closeFriend, friend, null. Display labels: Lover, Friend and rival, Rival, Close friend, Friend, Acquaintance. Show all saved bonds, including the null-band beginning at closeness 10. Sort rows by the other NPC's ordinal id, not locale/name order, and read both endpoint orientations.

The plan's known-NPC projection can be supplied entirely from main. Proposed clarifications are nullable unknown-id handling, human-readable road `Light`/`Dark`, no extra game state, and a separate Player projection. The report needs optional status/secret/intent metadata and its week; names alone are insufficient for stage/secret/intent text. §0 asks approval before any such signature or caller edit.

## 2. NPC sheet, placement and pinned oracles

`packages/ui/src/NpcSheet.svelte:9–16` receives npc, optional session/oncommand, age, description and notice. `:20` fixes tabs `['Profile','Skills','18+','History']`; `:25–36` handles Left/Right/Home/End and synchronous tab-button focus; `:42–65` implements linked tabs/panels. `:68–85` contains the existing Profile definition rows, attention line and description. `:167` mounts NpcActionsPanel with session/oncommand. `:171–191` already wraps text and tabs and sizes buttons to 44px.

Add NpcBondsPanel in the Profile panel after the existing identity/household/attention rows, outside their dl. It contains “This week”, “Bond arc”, “Bonds”, then NpcSecretCard. Keep the four tabs, tab order, old dl rows, Skills, 18+ and History unchanged. A null secret adds no heading, placeholder, marker or secret type to the DOM. The card receives the same full session and callback; it does not own a copy of business state.

`npc-sheet-view.ts:57,68–96` projects the old character/life/household/interaction fields. **Byte-identical**: put D4 projection in npc-bonds-view.ts instead of expanding the old whole-view shape.

Owning oracles, all unchanged except the explicitly proposed E11 edit in §10:

| File:line | Pinned expectation and impact |
|---|---|
| `packages/ui/src/__tests__/npc-sheet-view.test.ts:1–154` | Generated profile/household projection, life origin/hobbies/affection, five skills, Stress bands, Mind bands, five experience parts and grouped history. D4 uses a separate projection. |
| `packages/ui/src/__tests__/npc-actions-view.test.ts:183–191` | Jealousy bands, weeksNeglected and the remaining old view equality stay exact. |
| `tests/e2e/npc-sheet.spec.ts:85–244` | Desktop Profile values, Skills, 18+, twenty history events, one tab stop and linked keyboard panels. Add no tabs, adult controls or old-row replacements. |
| same `:245–276` | Three NPC-life report outcomes and complete report parity remain; D4 changes rendered interaction text only. |
| same `:332–418` | 1280/1600 accessibility, 320/375 long-text reflow and four existing screenshots remain. No threshold/timeout edit. |
| `tests/e2e/npc-actions.spec.ts:113–126` | E09 four tabs and old sheet fields; E10 held NpcSheet load does not steal focus. |
| `tests/e2e/character-life-boundary.spec.ts:59–65,247` | Identity dt/dd and roster count remain. New D4 sections stay outside the identity dl and roster nav. |
| `tests/e2e/character-life-navigation.spec.ts:1323–1324` | Exact identity row arrays remain. |

## 3. Secret card, dispatch and atomicity

`CharacterLifeCharacters.svelte:68–74` exposes `interact(type,fields)`: executeCharacterLifeCommand(session, `{type,expectedRevision:session.city.revision,...fields}`), show the selected NPC's error, call onapply(result.next) only on success, and return success. `:133–146` passes session and this callback through CharacterProfile; `CharacterProfile.svelte:84` passes it to the lazy NpcSheet. Dispatch exactly `oncommand('ANSWER_SECRET',{npcId,answer})`, with answer accept/punish/use. Do not supply a second revision, mutate the session, edit Money, or optimistically mark a secret answered.

`packages/simulation/src/npc-secret-command.ts:13–30` pins shape → revision → Planning → known NPC → target pending refusal → revealed secret → unanswered → Money checks. Current messages: `Select a known NPC.`, `Answer the pending refusal first.`, `This NPC has no revealed secret.`, `This secret has already been answered.`, and `Not enough Money.`. `:32–49` detaches session and each NPC, applies data effects, increments `secret.<answer>`, advances revision once and validates before publication. No simulation edit is proposed.

For an unanswered revealed card, the UI projection reads phase, pending npcId and existing `canSpendMoney`, in the same applicable order. It is a presentation precheck, never authority for an effect: the dispatcher revalidates. Availability reasons: report phase `Read the report, then choose Plan next week.`; pending target `Answer the pending refusal first.`; unaffordable debtor Accept exactly **`Not enough Money`**. Other pending NPCs, zero action points and consentLocked do not block this command. Unknown or hidden secrets have no card; answered secrets have no choices. Component without a callback is display-only, with reason `Actions unavailable.` if choices are shown.

`core/character/purse.ts:45–46` reads `purse.moneyMilli - amountMilli >= (purse.robbery?.excessMilli ?? 0)`. Cost is `-effects.wages * P7B_TRIAL.wageMilli[0]`; the shipped lowest wage is 1000 milli, so debtor Accept needs 6000 spendable milli. Test 5999/6000 and Money 8000 with a 2000 reserve; city Gold is irrelevant. NO_MONEY must preserve the exact serialized state. UI tests compare the entire post-command state with the public dispatcher, starting from the actual export after import (revision increments on re-import).

Card button names remain exactly Accept, Punish, Use. Effects are adjacent text, not part of those names. aria-disabled keeps blocked choices reachable; aria-describedby points to the exact reason; click/Enter/Space on a blocked choice dispatches nothing. On successful answer, focus a persistent card status paragraph synchronously before the reactive update removes the buttons. That paragraph remains as the answered line. No new async focus continuation is required.

Component contract for the new tests: NpcBondsPanel receives `{session,npcId,oncommand?}` and derives the pure view; NpcSecretCard receives `{npcId,name,secret,oncommand?}`, where secret is the non-null projected secret. The card never receives a mutable business-state writer. A missing callback makes it display-only with the reason above. The callback type is `(type:string,fields:Record<string,unknown>)=>boolean`; the existing Characters wrapper supplies expectedRevision. SSR tests use these exact props and check native/ARIA attributes and reason text; browser tests prove interaction and dispatch counts.

## 4. Homes marker

`packages/ui/src/CharacterLifeCity.svelte:51` derives residents from the current npcs and selected home. `:117–142` renders region `Home residents`, beds, the existing keyed li, name, notices and move controls. Add the marker immediately after the name at `:135`, inside that li: an aria-hidden icon plus visible **`Secret unanswered`**, only for `resident.secret?.revealed && resident.secret.answer === null`. It is not a button. Hidden/null/answered secrets add nothing. It updates through the existing root onapply path after an answer.

The actual Homes list is this file, not mansion-view.ts. `MansionPanel.svelte:74–102` separately lists residents by Mansion room; no duplicate marker there is necessary for the Homes region contract. Its rooms and all assignment controls stay byte-identical. `mansion-view.ts:133–166` supplies room choices and residents without D4 mutation.

`tests/e2e/npc-homes.spec.ts:6–57` pins 1280/1600 beds, existing li count, name, destination choices, Move keyboard behavior and report-phase reason. An inline marker preserves those counts. `mansion-view.test.ts:12–23` pins room tuples; `mansion-roles.spec.ts:13–42` pins room/role flow. None changes. New tests explicitly cover null, hidden, revealed-unanswered and answered markers, including clearing the visible marker after returning from the sheet.

## 5. Player profile

`CharacterProfile.svelte:56–80` contains Description, Identity dl, Attributes and Player-only Skills/History; `:84–85` selects the NPC lazy sheet versus Player description. `CharacterLifeCharacters.svelte:10,133` imports this component eagerly. Add a separate Player-only region `Lord road` after Identity, outside its dl. The existing core CharacterView, profileRows, WORLD_TRAITS and old CharacterProfile displays are unchanged. The Player is `session.player`; do not read an NPC's road or change CharacterView's keys.

Proposed pure `lordTraitView(road)` returns `{name,tier,benefit,downside,counts}`. Null trait yields `{name:'None',tier:null,benefit:null,downside:null,counts:'Road completions: Light 0 · Dark 0.'}` for zero counters. Otherwise use the stored trait's road and tier, not whichever count is larger. Template names/numbers come from `npc-bonds.json:42–45`. Exact strings at tiers 1 and 3:

| Road / tier | Name / tier | Benefit | Downside |
|---|---|---|---|
| Light 1 | Beloved Lord / 1 | `New NPCs: Trust +5 · Affection +5.` | `Discipline and successful Force: other NPCs with Affection ≥ 60 gain Resentment +2.` |
| Light 3 | Beloved Lord / 3 | `New NPCs: Trust +15 · Affection +15. Neglect rises on even weeks only.` | `Discipline and successful Force: other NPCs with Affection ≥ 60 gain Resentment +6.` |
| Dark 1 | Feared Master / 1 | `Slaves: Consent +5 · Obedience +1/week.` | `Jealousy gain +50%. Praise Respect and Gift Affection −10%.` |
| Dark 3 | Feared Master / 3 | `Slaves: Consent +15 · Obedience +3/week.` | `Jealousy gain +150%. Praise Respect and Gift Affection −30%.` |

DOM lines: `Lord trait: <name>`; `Tier <tier>` only when non-null; benefit; downside; `Road completions: Light <light> · Dark <dark>.` Tier 2 follows the same data terms. The Praise wording reflects shipped Correction 23 (Respect), not the older spec's generic “Praise affection”. No new rule, command, draw or saved field is introduced.

Profile oracles: `character-life-boundary.spec.ts:59–65` and `character-life-navigation.spec.ts:1323–1324` retain their exact Identity rows; `npc-sheet.spec.ts:88–116` retains NPC Profile text; the four-width navigation accessibility tests continue auditing all visible text. New unit/DOM tests cover no trait and Light/Dark tiers 1/3. There is no existing lord-trait profile expectation to replace.

## 6. Report text, grouping and context

Current source: `report-letters.ts:277–288` maps names, adds actions except training, requests and expired requests, then sorts group ids ordinally. Existing strings are `Talk · Done`, `Request made`, `Request expired`, etc. `SoloWeekReport.svelte:158–163` only mounts `With your household` when report.interactions and projected groups are nonempty. `TileManagement.svelte:111` currently sets `reportNpcs = report.npcLife || report.interactions ? npcs ?? [] : [];` **before** installing result.next at :120. This is an opening snapshot, so it cannot supply the newly chosen intent. The new context proposal is in §0.3.

Proposed group order: preserve actions → requests → expired; then unasked → bond events in report order → arc events → secret reveals → the matching closing intent. Sort groups by ordinal id. Add a bond event to both endpoints, naming the other; preserve separate events/duplicates rather than inventing a collapse. Existing name-only callers still work, with no intent row and explicit metadata fallbacks. Do not derive an event from closing values; render only event arrays, except the stored intent matched by week. No report/save mutation.

Exact additions:

| Event | Group line |
|---|---|
| unasked | `Wanted you; did not ask.` |
| friend with Sela | `Sela — now Friend.` |
| closeFriend with Sela | `Sela — now Close friend.` |
| rival with Sela | `Sela — now Rival.` |
| lovers with Sela | `Sela — now Lover.` |
| loversEnded with Sela | `Sela — no longer Lover.` |
| servant stage 3 | `Retainer — now Confidant.` |
| lifelong stage 3 | `Beloved — now Intimate.` |
| slave stage 4 Light / Dark | `Bound — now Devoted.` / `Bound — now Broken.` |
| spy reveal | `was a spy for a rival house.` |
| debtor / noble / thief reveal | `fled a debt she cannot pay.` / `is a noble in hiding.` / `has been stealing.` |
| unknown event id | group name `Unknown NPC`; unresolved other endpoint `Unknown NPC` |
| arc without status metadata | `Bond arc — now stage 3.` (stage interpolated) |
| reveal without secret metadata | `Secret revealed.` |

The NPC heading plus reveal line conveys the full sentence without repeating the name inside every li. A global trait event is separate from NPC groups: `Lord trait: Beloved Lord — Tier 1.` or `Lord trait: Feared Master — Tier 3.`; absent/null returns null. It must render even with zero NPC groups; it is never attributed to an arbitrary NPC.

Intent past-tense lines: `Rested: <three factors separated by comma-space>.`; `Pursued a hobby — <hobby name>: <factors>.`; `Wanted you: <factors>.`; `Socialised: <factors>.`; `Sought her NPC partner: <factors>.`; `Sought a man in the city: <factors>.`. A null Hobby uses `Pursued a hobby: <factors>.`. Only `intent.week === report.week + 1` is shown (the End Week caller passes next.city.world.week). This also works on a week with no InteractionReport, so SoloWeekReport must not gate the whole section solely on report.interactions.

Unchanged oracles: `npc-actions-view.test.ts:193–225` A027–A029 (old groups, all action/outcome labels, training omission, Unknown NPC, empty arrays); `report-letters.test.ts:89–145,346–545,556–563` (NPC-life rows, six-letter order/senders, optional letters, four-row cap, household upkeep); `r032-report-order-forecast.test.ts:20–36` (Curfew report vs next-Planning targets); `acquisition-view.test.ts` householdReportRows; `mansion-roles-view.test.ts`, `mansion-needs-view.test.ts`, `items-view.test.ts`, `crafting-view.test.ts`, `purse-view.test.ts`, `home-robbery-view.test.ts`. D4 does not change reportLetters/reportStamps/householdReportRows/purseReportRows/npcLifeReportRows or Details data.

Browser parity remains unchanged in ledger.spec.ts:78–122, household.spec.ts:23–61, npc-sheet.spec.ts:245–276 and character-life-navigation.helpers.ts:343–669. New text lives outside the sealed-letter row selectors and existing household/NPC-life lists. E11 in npc-actions.spec.ts:133–134 gains stored intent lines, with the exact edit in §10. No simulation whole-report expectation, golden or persisted byte changes.

## 7. First download and chunk ownership

`tests/e2e/first-download.spec.ts:8` is `const BUDGET = 200_000;`. `:11` PANELS has MansionPanel, MarketPanel, WorkshopPanel, NpcSheet, EquipmentView, RolePicker, AcquisitionPanel, SoloWeekReport. `:13` EAGER has CharacterCreation and CityFallen. `:16–27` counts module script/modulepreload/stylesheet assets linked by dist/index.html and sums gzipSync with its default level; `:51` annotates exact bytes; `:59` asserts strictly less than BUDGET. These constants, title, lists and every assertion stay byte-identical. The repository search of UI and e2e size literals found this governing byte threshold. AGENTS.md's 200KB guidance and the plan's 200,000B remain unchanged.

The brief's 189,321 B is **historical supplied context**, not a fresh measurement by this Builder at f38a75e. No build or size test is permitted in Step 0. Its implied 10,679B headroom must not be used as a verified margin. Require the base measurement in §0.5 and record the real annotation before RED writes; do not infer an exact total from Vite's rounded per-chunk output.

| Proposed change | Chunk, import-graph proof | Increment estimate (unmeasured) |
|---|---|---|
| npc-bonds-view, NpcBondsPanel, NpcSecretCard, NpcSheet integration | lazy NpcSheet; lazy-panel.ts:36 dynamically imports it; CharacterProfile:84 uses LazyPanel | roughly 1.5–3KB gzip lazy JS plus styles |
| report formatting and SoloWeekReport | lazy SoloWeekReport; lazy-panel.ts:40 and TileManagement:341; ReportLetter imports report type only | roughly 0.7–1.5KB gzip lazy JS |
| lord-trait-view + Player region | eager CharacterProfile, imported by CharacterLifeCharacters:10 | roughly 0.3–0.8KB gzip JS/markup |
| Homes marker | eager CharacterLifeCity imported by TileManagement | roughly 0.1–0.2KB gzip |
| closing/departed report context | eager TileManagement:111 | roughly 0.05–0.15KB gzip |
| new styles | Vite may extract component styles into the linked CSS; lazy JS does not prove CSS is absent at startup | allow roughly 0.1–0.4KB gzip; measure actual linked assets |
| tests / npc-sheet-view / lazy-panel / report-labels | tests do not ship; last three unchanged | zero proposed code delta |

These ranges are planning estimates, not gate results, and are not additive guarantees because gzip and shared chunks interact. Keep the small Player formatter separate: importing npc-bonds-view from eager CharacterProfile would defeat the intended lazy split. All new UI remains under the existing cap or stops at a measured HOLD; no dependency, new lazy-loader framework or other performance work is proposed.

## 8. State holders, refresh and focus audit

The whole UI tree was searched for CharacterLifeSessionState/NpcWorldSessionState, session projections, npcs/player/profiles, onapply and report assignments. Candidates read or pinned:

| Holder / caller | Source pin and treatment |
|---|---|
| CharacterLifeApp | :11–12 stores whole session/cachedCheckpoint; :34–39 creation, :45–47 continue, :49–62 import; passes whole initialLife. Unchanged. |
| TileManagement | :57–61 splits city/outside/npcs/bonds/player/profiles; command :90, next :120, save/export/load and child onapply :335 carry all six in that order. Only reportNpcs capture :111 changes. No Player rebuild loses road. |
| CharacterLifeCharacters | :13–15 receives full session/onapply; :64,72,82,91,101 publishes whole next state. Secret uses the generic :68–74 callback. Unchanged. |
| CharacterProfile / NpcSheet | receive current session + selected NPC and callback. D4 projections are reactive; don't memoize by id alone. Answered card, Money, selected NPC, Homes marker and profile all refresh from onapply. |
| CharacterLifeCity / InsideCity / MansionPanel | pass full session plus readonly display props/command callback; they do not rebuild Character Life. City adds display marker only. |
| EquipmentView | :17–20 dispatcher result → onapply(next), full session; unchanged. |
| PotionPanel / WorkshopPanel / FurnishPanel / NeedsPanel / RolePicker / AcquisitionPanel / OutsideCity | session or city/player/npcs display/command props, no Character Life projection to reconstruct; unchanged. |
| CharacterLifeShell | storageSession is full state; report and purse props are read-only projections; unchanged. |
| character-life-session.ts | :43–54 captures/validates and carries bonds with cloned full Player/profiles. No new fields, unchanged. |
| world-npc-session.ts / world-session.ts | :9–18 / :8–15 detach their respective complete layers; no D4 shape changes, unchanged. |
| SoloWeekReport / SocietyReport / ReportLetter | read report props; do not save or mutate them. D4 reads the matching closing roster plus departed-name fallback. |
| mansion-projection.ts, society-view.ts, items-view.ts, mansion-view.ts, acquisition-view.ts, npc-actions-view.ts, npc-request-view.ts, purse-view.ts | pure projections, no new D4 saved state; all unchanged. |

Focus matrix:

| Target | Existing behavior / D4 contract |
|---|---|
| sheet tab buttons | NpcSheet:25–36, synchronous targets in the already mounted sheet. No change. |
| acquisition heading | CharacterLifeCity:72–82 waits cached AcquisitionPanel.load + tick and exact saved-element equality. Unchanged. |
| report heading | TileManagement:170–186 has held-load destination/revision/report/equality checks and the base immediate report path. Unchanged; report context capture adds no focus lookup. |
| secret answered status | new local persistent element reference, focused synchronously after callback success; no network await or document.body exception. On failed callback keep the chosen button and existing error alert. |
| Homes marker / bond rows / profile trait | static text, no getElementById/querySelector/focus. |
| sheet lazy opening | existing LazyPanel mounting; D4 adds no post-load autofocus. Existing npc-actions E10 and new E11 in §13 retain moved-focus behavior. |

No new asynchronous focus continuation may move focus after the player leaves the saved element. None of the D4 modules introduces a body exception. No lazy-panel registry or loader behavior edit is needed.

## 9. Fixtures, imports, records and viewports

`tests/e2e/character-life-navigation.helpers.ts:9–30` exposes makeLife/makeLifeWithNpcs; :47–64 tabTo/keyActivate; :95–120 selectPerson/selectArea/selectNpcSheetTab; :137–168 importLife/exportLife use the real codec. Use those, with literal exact locators. Wait for the existing NPC sheet/Profile to mount before a new immediate count assertion; missing D4 UI then fails by an explicit assertion, not a timeout.

`packages/core/src/__tests__/helpers/npcs.ts:21–40` appends maids-quarters first, so **room-3 is Maids' Quarters**, not Bedroom. `simulation/src/__tests__/acquisition-fixture.ts:7–13,30–52` town/populate supplies a valid Mansion and Hall, unique ids/profiles and beds. Prefer Hall estate-2 for D4 fixtures; no room upgrade needed. Populate count c produces week c+1. Set player.actions.week to that week; use the helper's actual ids instead of invented players or duplicated generated ids.

Every new fixture must pass isCharacterLifeSessionState, serializeCharacterLifeSave, deserializeCharacterLifeSave and full state equality before testing D4. Reset generated secret/intent/arc fields explicitly when not under test. Do not forge historical keys or use an invalid sixth bond. For five bonds use six residents and five canonical a<b pairs; keep each degree ≤5 and only one lover. Revealed debtor without Money is a valid imported state; use Money 0 and then 6000, not city Gold. An answered secret must have revealed=true. A pending fixture must have its matching refused log entry; consentLocked is valid and should not block ANSWER_SECRET. Use `as const` for typed literal fields.

Stored row count stays **8** (`ui/__tests__/character-life-session.test.ts:308`, `tests/e2e/storage.spec.ts:113`). The End Week clone pin stays **15 + state.npcs.length** (`simulation/__tests__/end-week-checks.test.ts:96,110`). D4 changes no saved key, Player order, projection, ruleset, generator pin, golden, historical fixture or simulation expected output.

Existing four-width tests: npc-sheet.spec.ts:11–12,332–418 and character-life-navigation-accessibility.spec.ts:210–398. New desktop cases use 1280×900 and 1600×1000; new narrow reflow cases use 320/375×812. No timeout, retry, waitForTimeout or reduced threshold is proposed. Screenshots follow npc-sheet.spec.ts:363–368 and npc-actions.spec.ts:35: testInfo.outputPath + attach. New 1280 basenames: `npc-bonds-sheet-1280.png` and `npc-bonds-secret-1280.png`; their realized Playwright output paths and SHA-256 belong in GREEN evidence, not fabricated Step 0 artifacts.

## 10. Byte inventory and exact existing expectation edit

The JSON companion lists every proposed production/test path, base blob/SHA where applicable, chunks, changes and protected controls. All seven existing files proposed for editing were read as bytes: CR count **0**, no UTF-8 BOM. Preserve LF, no BOM, exactly one final newline and no blank line at EOF. New files use the same convention. Product after-hashes are not computable before implementation and are explicitly pending, not invented.

Only one existing test file changes, subject to §0 approval: `tests/e2e/npc-actions.spec.ts`, E11 at :133–134. Keep every name, fixture, action, code-path assertion and all other test bytes. Replace the three exact arrays as follows (expressions read the actual closing state; they do not call the production UI formatter):

```ts
// :133, first array before
['Talk · Done', 'Request made']
// after
['Talk · Done', 'Request made', 'Wanted you: ' + r.next.npcs[0].intent!.factors.join(', ') + '.']
// :133, second array before
['Date · Refusal accepted']
// after
['Date · Refusal accepted', 'Pursued a hobby — ' + core.NPC_HOBBIES[r.next.npcs[1].intent!.hobby!].name + ': ' + r.next.npcs[1].intent!.factors.join(', ') + '.']
// :134, solo array before
['Talk · Done']
// after
['Talk · Done', 'Pursued a hobby — ' + core.NPC_HOBBIES[only.next.npcs[0].intent!.hobby!].name + ': ' + only.next.npcs[0].intent!.factors.join(', ') + '.']
```

These are exact after-code bytes, with runtime labels sourced from the already independently tested simulation state. No score recomputation or UI-helper oracle is used. Predicted base failure is the first array: current actual has only Talk/Request lines. If a fixture produces a different intent, report the mismatch; do not repair the fixture or change the oracle during RED.

Everything else is **byte-identical**, including the files listed in §§2,4–6 and all: first-download test BUDGET/title/PANELS/EAGER; Identity rows and core CharacterView; sheet tabs/row arrays; reportLetters' sender/id/order/four-row cap, old interactions A027–A029 and training omission; request/renewal notice ids and mounted counts 2/2/3; NPC-life event rows/order; Mansion room/role/needs projections; clone count 15+N; storage count 8; action-type union and observation advertisement ANSWER_SECRET; key-order/legacy projections; core data/digests/generator fixtures; society-v1…v17 and golden; every simulation/persistence assertion and whole-report equality. They are protected controls, not unexamined expectations to update after failure. The whole-repo search included packages and tests/e2e, not just the proposed allowlist.

## 11. Final proposed allowlist and outside-path reasons

Paths below are relative to the repository, all under `packages/ui/src/` unless prefixed otherwise. Fourteen allowed paths; thirteen planned writes because npc-sheet-view stays byte-identical.

| ID | Path | Reason / scope |
|---|---|---|
| P01 | npc-bonds-view.ts (new) | Pure plan projection; imports shipped arc/band helpers and data. |
| P02 | NpcBondsPanel.svelte (new) | Static intent/arc/bond rows in lazy sheet. |
| P03 | NpcSecretCard.svelte (new) | Secret display, reason and command callback. |
| P04 | NpcSheet.svelte | Integrate new sections; keep old rows/tabs. |
| P05 | npc-sheet-view.ts | Original allowlist, **no change planned**. |
| P06 | CharacterLifeCity.svelte | Concrete file for the allowlist's unnamed Homes marker. |
| P07 | CharacterProfile.svelte | Separate Player Lord road section. |
| P08 | report-letters.ts | Extend interaction groups and global trait text only. |
| P09 | SoloWeekReport.svelte | Render new groups/trait, including intent-only weeks. |
| P10 | lord-trait-view.ts (new) | **Additional named path**: small pure eager formatter; prevents pulling detailed lazy NPC view into main. |
| P11 | TileManagement.svelte | **Additional path**: closing roster plus departed fallback for spec §4.4 report intents, one capture assignment. |
| T01 | __tests__/npc-bonds-view.test.ts (new) | Pure projections, report text, imports and exact-oracle diagnostics. |
| T02 | tests/e2e/npc-bonds.spec.ts (new) | Cards, keyboard, full-state parity, report, marker, profile, layout/screenshots. |
| E01 | tests/e2e/npc-actions.spec.ts | **Additional existing test path**: only the three E11 arrays in §10. |

No other file is necessary under option A. In particular no simulation guard extraction, data label addition, core export, persistence edit, lazy-panel.ts edit, first-download test edit, MansionPanel edit, new dependency or fixture is proposed. UI-only modules cannot remedy a missing gameplay API by adding one without a new HOLD.

Proposed root capture replacing TileManagement:111:

```ts
reportNpcs = [...result.next.npcs, ...(npcs ?? []).filter(npc => !result.next.npcs.some(nextNpc => nextNpc.character.id === npc.character.id))];
```

It captures closing survivors even without InteractionReport; departed opening NPCs retain names. It changes neither session nor report contents, dispatch order nor lazy focus/load behavior. New report text only reads the snapshot matching that report. Historical intent rows with a different week are omitted.

## 12. Copy and interaction contract

All text is English. Existing display lines are retained. New sheet text: `This week: <label>` with exactly three li reasons; `Bond arc: <template> — <stage> (<stage>/5) · Road: <Light|Dark|None>`; `Next: <gate>` or `Arc complete.`; `Bonds` with rows `<name> — <band> · Closeness <n> · Rivalry <n>`; empty list `No bonds yet.`. Stage 0 prints 0/5, not an invented first-stage completion.

Gate wording uses nextGate's copied alternatives and weeksLeft: `familiarity 20; 2 more weeks`; `trust 30 or obedience 40; 1 more week`; zero is `ready this week`. A road gate before stage4 appends `Mind ≤ 40 or ≥ 60`; a stage4 gate appends `stay on the Light road` or Dark. Keep terms ordered alternatives → road requirement when present → time. Example: `affection 65 or fear 60; Mind ≤ 40 or ≥ 60; 4 more weeks`.

Secret body is the data's reveal sentence, with heading `Secret revealed`. Buttons Accept/Punish/Use retain those exact accessible names. Answered copy: `Secret: <id> — you accepted it.` / `Secret: <id> — you punished her.` / `Secret: <id> — you used it.`. Answered projection retains the data text but has choices=[]; the DOM shows only its answered line. All twelve adjacent effect strings are pinned in §13.1.

Keyboard: navigate to Characters and NPC with existing helpers, Description → Profile; traverse the three secret buttons in data order accept/punish/use. Blocked choices remain Tab reachable, have aria-disabled=true and exact accessible description, and dispatch nothing on Enter/Space/click. Every successful answer dispatches once, advances revision once, changes no action point, replaces choices with the persistent status line and clears the Homes marker. Existing errors remain an alert; failed callbacks keep focus on the triggering choice. No new selector, modal, tab or bond navigation control.

Measurements: visible text contrast ≥4.5:1; button boundary and focus contrast ≥3:1; focus outline ≥3px, visible and unclipped; all new buttons at least 44×44; no horizontal document overflow at 1280/1600 or 320/375. Use existing control tokens rather than low-contrast opacity. Long names/reasons wrap with min-width:0 and overflow-wrap:anywhere; no fixed-width bond table. Capture raw JSON metrics with each new control focused and the two 1280 screenshots. Nothing has been measured or screenshotted during Step 0.

## 13. Exact proposed RED contract

### 13.0 Harness, fixtures and failure boundaries

No tests have been written or run. Claude dry-runs the approved tests at f38a75e before GREEN. New unit APIs are loaded with an eager `import.meta.glob('../npc-bonds-view.ts')` / `lord-trait-view.ts` namespace map and guarded unknown-to-function casts. Missing files must reach explicit assertions `npcBondsView export is required` / `lordTraitView export is required`, not a static import or type error. `interactionTraitLine` similarly has an explicit typeof check. Existing report helpers are imported normally. All fixtures use only existing core/simulation/persistence APIs, so base typecheck must pass under `run:`, not `red:`.

Fixture F(c=1): town(42), populate c residents at estate-2; set Gold/food/wheat/wood/iron and society stocks to 1,000,000. Keep generated ids/profiles; names in roster order Rhea,Sela,Tamar,Nora,Una,Vera,Wren,Ylva as needed. Clear posts/roles/rooms/training/notices; servant contract `{weeksLeft:100,wageMilli:1000,unpaidWeeks:0,stressHits:0}`; neutral will `{preference:{id:'privacy',strength:0},flaw:{id:'impatient',strength:0}}`. Set relationship values to 50, obedience40, Mind50, Stress20, working=true, Lust0/Arousal0, emotions0, intimacy/recognition100; preserve other required keys. Reset interaction with createNpcInteraction, intent=null, arc `{stage:0,stageWeek:currentWeek,road:null}`, secret=null, bonds=[], Player road zero and action log at currentWeek. Money10000, robbery=null. Imports pass the real codec and exact state equality before any D4 assertion. R(c) uses F(c), then only the case's listed mutations.

A pending case sets the matching refused date log entry and pending `{seq:0,npcId,action:'date',part:null}`; no orphan/invalid log is used. A slave or lifelong test also replaces status/contract consistently (non-servants contract=null). Five-bond fixtures use six residents, canonical endpoint order, since=currentWeek and one lover maximum. Report-phase unit fixtures come from a real END_WEEK and pass the live validator; they are not exported as Planning saves. Tests assert whole known projections, not partial objects.

Every unit and browser state must be serialized before and after pure rendering/read-only traversal and remain byte-identical. For in-game re-import, export immediately after import and assert only revision +1 relative to the original; compute expected command results from that actual baseline. Assertions on inputs, roster, Money, action entries and pending state stay exact.

### 13.1 All answer effects (exact adjacent text)

| Secret | Accept | Punish | Use |
|---|---|---|---|
| spy | Trust +10 | Fear +10 · Resentment +10 | Money +4 · Resentment +5 · Mind +3 |
| debtor | Money −6 · Trust +15 · Affection +5 | Fear +8 · Resentment +8 | Obedience +15 · Resentment +5 |
| noble | Trust +10 · Respect +5 | Fear +10 · Resentment +12 | Money +8 · Resentment +10 · Mind +3 |
| thief | Trust +8 | Fear +8 · Resentment +8 · Obedience +5 | Money +3 · Mind +5 |

Each revealed projection is exactly `{text:<data reveal>,answered:null,choices:[{answer:'accept',effect:<above>,enabled:true,reason:null},...punish,...use]}` when affordable/Planning/no pending target. Each answered projection is `{text:<same reveal>,answered:<§12 line>,choices:[]}`. Hidden/null → secret:null. Use these full values in tests; effect display order follows the data entry order.

### 13.2 Unit file — packages/ui/src/__tests__/npc-bonds-view.test.ts

Each row is one named it block; loops inside a block cover its listed table. 36 blocks: predicted **34 RED / 2 controls**. These are predictions, not executed totals. For rows marked `V`, first base failure is the explicit missing npcBondsView assertion; `L` means missing lordTraitView. Existing report helper failures are called out separately.

| ID | Exact test name | Exact assertions / fixture | Predicted base first failure |
|---|---|---|---|
| V001 | projects a fresh household without inventing an intent | F1 whole output: intent null; arc Retainer/Not started/road null/next `familiarity 20; 2 more weeks`; bonds[]; secret null | V |
| V002 | names all six stored intents and preserves three reasons | Each id from §1 with factors `[high Arousal,fond of you,longs for closeness]`, currentWeek; exact label map and same ordered reasons | V |
| V003 | names the stored hobby without inventing a venue visit | hobby music → `Hobby — Music`; current Tavern absent; label never adds Tavern; hobby null → Hobby | V |
| V004 | copies stored factor labels without rescoring them | factors `[high Arousal,high Stress,sad]`; change current Stress after storage; reasons remain that exact array; input bytes unchanged | V |
| V005 | writes every next gate and singular plural and ready time | stage0..4 alternatives from data; weeksLeft 2/1/0; strings in §12; stage3 road requirement and stage4 stored-road requirement exact | V |
| V006 | switches the current template without resetting the stage | stage3 servant → Retainer/Confidant; lifelong → Beloved/Intimate; same stageWeek, no input mutation | V |
| V007 | distinguishes Devoted from Broken on the Bound arc | slave stage4 Light/Dark → Bound/Devoted or Bound/Broken, correct road/next | V |
| V008 | completes each five-stage arc without another gate | stage5 servant Sworn, slave Yours, lifelong Bound for life; next null; stored road displayed | V |
| V009 | uses shipped bond band boundaries and precedence | (39,59,false)Acquaintance; (40,59)Friend; (60,59)Close friend; (39,60)Rival; (40,60)Friend and rival; lovers true → Lover, all exact rows | V |
| V010 | shows five bonds in other-id order from either endpoint | F6 five valid pairs touching Rhea; scrambled input list; full sorted name/band/closeness/rivalry array, no sixth row | V |
| V011 | returns null for an unknown NPC id | F1 unknown id → null, state unchanged | V |
| V012 | hides absent and unrevealed secrets completely | null and each of four revealed=false/answer=null inputs → secret:null | V |
| V013 | exposes all twelve answer effects in data order | four revealed inputs, full secret objects from §13.1; Accept/Punish/Use ordering | V |
| V014 | uses spendable Money at the exact debtor boundary | Money5999: only Accept disabled/reason `Not enough Money`; Money6000: all enabled; city Gold changes do not alter output | V |
| V015 | reserves robbery Money when displaying debtor Accept | valid robbery fixture with excess2000: Money7999 disabled,8000 enabled; full choices arrays | V |
| V016 | matches phase and target refusal precedence for secret choices | report phase all choices blocked with Planning reason; Planning pending target all refusal reason; pending other NPC all enabled | V |
| V017 | does not charge points or reuse the consent lock for secrets | five spent actions and consentLocked=true, revealed spy: all choices enabled; full state unchanged | V |
| V018 | replaces all answered cards with one exact sentence | four ids × accept/punish/use, exact answered strings §12 and choices[] | V |
| V019 | reads frozen NPC records without drawing or mutating | recursively frozen F6, two view calls fully equal and independent output arrays; npcLifeRandom mock throws if invoked by the view; no command callback exists in this pure API | V |
| V020 | shows no lord trait and exact zero road counts | full null-trait projection from §5 | L |
| V021 | describes the Light trait at tiers one and three | Light counts1/3, dark0; full §5 strings and counts | L |
| V022 | describes the Dark trait at tiers one and three | Dark counts1/3, light0; full §5 strings and counts | L |
| V023 | honors the stored trait road and preserves both counters | `{light:5,dark:3,trait:{road:'dark',tier:3}}` → Feared Master/3 and `Road completions: Light 5 · Dark 3.` | L |
| V024 | names arc events from their stage and current status | opening servant stage0 plus event stage3→Confidant, lifelong→Intimate, slave4 Light/Dark→Devoted/Broken; name-only context fallback exact | groups are [] instead of arc rows |
| V025 | writes every bond event for both named endpoints | each of five report kinds in §6, scrambled names/ids; exact symmetric group arrays and ordinal order | groups are [] |
| V026 | reports all secret reveals without exposing hidden records | report.secrets controls output; four exact data texts and missing-metadata fallback; unlisted hidden NPC produces no reveal line | groups are [] |
| V027 | says Wanted you did not ask without inventing a request | unasked Rhea alone → one Rhea group with `Wanted you; did not ask.`; requests remains[] | groups are [] |
| V028 | keeps a changed lord trait global and omits absent events | interactionTraitLine absent/null→null; Light1/Dark3 exact §6 strings; zero NPC groups remain[] | explicit missing interactionTraitLine export |
| V029 | reports only the closing week intent including intent-only weeks | report.week=2, Rhea.intent.week=3 rest factors `[high Stress,sad,high Arousal]` → `Rested: high Stress, sad, high Arousal.` even without interactions; weeks1/2/4/null omitted | groups are [] |
| V030 | appends new report rows without disturbing old categories | exact fixture/array below, frozen input and names; all reportLetters/reportStamps bytes unchanged | first Rhea array lacks new rows |
| V031 | formats every stored report intent without leaking a hidden secret | six ids, matching week, exact past-tense map §6; hidden secret never adds a row; Music label from data; null hobby fallback | groups are [] |
| V032 | renders codec-valid imported late-stage and answered states | stage5 + Light road, lifelong stage3, answered slave debtor, consentLocked pending target; full outputs match earlier explicit tables; codec roundtrip first | V |
| V033 | does not offer secret commands in a display-only sheet | card's absent-callback display path uses `Actions unavailable.` and dispatch count0, tested by the component's rendered choice props/SSR plus pure projection; no session mutation | explicit missing NpcSecretCard module assertion |
| V034 | preserves all existing action request and expiry report rows | name-only context, actions b Talk done/a Date refusalAccepted, requests c/b, expired a: exact three-group array specified below; training omitted | CONTROL: existing grouping already supports it |
| V035 | round trips every proposed imported fixture before rendering | all Planning fixture families serialize/deserialize, exact session bytes, validator true, canonical bonds and reserved Money valid; report-phase inputs come from END_WEEK and use the live validator, never the Planning codec | CONTROL: no D4 API needed |
| V036 | proves the exact debtor oracle catches an enabled-choice mutation | load V014 projection at5999, compare full expected object; mutate only Accept.enabled=true in a detached output, run the same assertion, require caught AssertionError and its exact actual/expected objects; original bytes unchanged | V; mutation proof runs after API exists |

V030 mixed fixture: ids a=Rhea (servant), b=Sela (servant), c=Tamar; no intent metadata. actions b Talk done, a Date refusalAccepted, training done with npcId null; requests[c,b]; expired[a]; unasked[c]; bonds[{a,b,kind:friend}]; arcs[{npcId:a,stage:3,road:null}]; secrets[b] with b.secret.id=spy/revealed=true; trait Light1. Exact groups:

```json
[
 {"npcId":"a","name":"Rhea","lines":["Date · Refusal accepted","Request expired","Sela — now Friend.","Retainer — now Confidant."]},
 {"npcId":"b","name":"Sela","lines":["Talk · Done","Request made","Rhea — now Friend.","was a spy for a rival house."]},
 {"npcId":"c","name":"Tamar","lines":["Request made","Wanted you; did not ask."]}
]
```

Global trait line is `Lord trait: Beloved Lord — Tier 1.` and is not in any group. V034 uses only the old categories from this fixture, so its Rhea lines are Date/expired, Sela lines Talk/request, Tamar line request. Synthetic report payloads are pure report-helper inputs, not forged portable saves; imported state tests use generated real ids. Robbery fixture in V015: `{id:'home-robbery-w'+week,week,excessMilli:2000}` and Money7999/8000, with all other purse fields from F.

### 13.3 Browser fixture families

All new browser cases live in **tests/e2e/npc-bonds.spec.ts** and import only existing APIs/helpers. Each case title below gains ` at <width>px`. E04 also substitutes secret/answer into its title. No timeout extension. Test each new DOM region with an immediate exact count after the existing sheet/region has mounted; then use Playwright exact text assertions. Missing product UI is not allowed to consume the timeout as its RED reason.

R-sheet: F6; Rhea.intent `{id:'hobby',week:7,hobby:'music',factors:['low Stress','a venue is open','high Arousal']}`; Rhea.arc `{stage:1,stageWeek:5,road:null}` → trust30/obedience40,1 week left. Five Rhea bonds to Sela,Tamar,Nora,Una,Vera, with closeness/rivalry/lovers respectively (64,0,false),(0,61,false),(10,0,false),(50,60,false),(80,0,true); canonical pairs and since7. The expected id order is these names in fixture-generated id order, even when the input bond array is reversed. Secret null unless specified.

R-card: F1; revealed one of four secret types, sinceWeek1, answer null. All relationship stats50, obedience40, Mind50 and Money10000. Each answer has its hand-derived delta from §13.1, no clamping at these values; assert exact history counter+1, revision+1, unchanged actions, and full dispatcher next-state equality. Money after Use spy14000/noble18000/thief13000; debtor Accept4000. For the blocked case set Money0, not Gold; later import Money6000 and use actual post-import export as the baseline.

R-report: F8 at week9. Default all familiarity0/obedience0/secret null; empty action log, Arousal/Lust0, no posts and no notice. Rhea servant arc4 Light/stageWeek4, Mind0, affection100; secret spy sinceWeek1 unrevealed. Sela arc0/stageWeek8, familiarity20. Tamar/Nora share reading/gardening and an existing canonical bond closeness39/rivalry0/loversfalse/since1. Other arcs stage0/stageWeek9. End Week passes input week10 to D3: Rhea→Sworn/Light and trait Light1; Sela→Stranger; Tamar/Nora→Friend (42 closeness); Rhea secret reveals. Other newly created bonds start10, so no extra band events. Each remaining NPC also has one closing intent row. Assert these report event arrays exactly before DOM assertions; a setup mismatch is a HOLD.

R-unasked: F4 at week5; all familiarity0/obedience0, Arousal100/Lust0/Stress0/workingtrue, affection100/attraction100/fear0/resentment0, intimacy0/recognition100, no notice/secret, no pending. Equal Seek Player scores give requests to the first three ordinal ids, unasked fourth. Every stored reason tuple is `[high Arousal,fond of you,longs for closeness]`. New bonds start10 and no arc passes familiarity0. Verify full exact request/unasked arrays before checking the four groups. No slave renewal fixture or invalid pending is introduced.

### 13.4 Browser cases, exact assertions and base failures

| ID | Exact test name (before width suffix) | Assertions | Predicted first failure on base |
|---|---|---|---|
| E01 | shows the stored intent and next arc gate without changing the sheet tabs | R-sheet, region `Bonds for Rhea` count1; `This week: Hobby — Music`; reason li exactly low Stress/a venue is open/high Arousal; `Bond arc: Retainer — Stranger (1/5) · Road: None`; `Next: trust 30 or obedience 40; 1 more week`; four old tabs unchanged; before/after full export equality | region count0 vs1 |
| E02 | shows all five bond bands with exact numbers and id order | R-sheet, `[data-npc-bond]` count5; rows `Sela — Close friend · Closeness 64 · Rivalry 0`, `Tamar — Rival · Closeness 0 · Rivalry 61`, `Nora — Acquaintance · Closeness 10 · Rivalry 0`, `Una — Friend and rival · Closeness 50 · Rivalry 60`, `Vera — Lover · Closeness 80 · Rivalry 0`; no state change | bond row count0 vs5 |
| E03 | keeps an unrevealed secret absent from sheet and Homes | R-card with revealed=false for all four ids, separate imported cases; secret region count0, reveal text count0, marker count0, no answer buttons; bytes unchanged | CONTROL: base has no secret UI |
| E04 | answers <secret> with <answer> once through the command boundary | 12 distinct cases per width from R-card; secret region `Secret for Rhea` count1, heading Secret revealed, exact data text/effect array, button names Accept/Punish/Use; keyboard activate selected answer, check hand-derived deltas and full dispatcher next state; exact answered sentence, buttons count0, action log unchanged, persistent status focused; second Enter cannot answer twice | secret region count0 vs1 |
| E05 | keeps debtor Accept discoverable while Money cannot pay | R-card debtor Money0; secret region count1; Accept aria-disabled=true/native button.disabled=false/accessDescription `Not enough Money`; Tab to it, Enter/Space/click preserve full export; Punish/Use remain enabled; import Money6000, baseline revision+1 only, Accept enabled and exact next Money0/trust65/affection55, full next-state equality | secret region count0 vs1 |
| E06 | marks only a revealed unanswered secret in Homes and refreshes after answering | F3 secrets hidden spy / revealed debtor / answered thief; Home residents count and names unchanged; marker count1 beside Sela with aria-hidden icon and `Secret unanswered`; keyboard navigate to her sheet and Use, full expected state, return Homes marker count0 | marker count0 vs1 |
| E07 | shows the stored lord trait tier benefits downsides and road counts | Player Description `Lord road` region count1; no-trait then Light1/3 and Dark1/3 imports; full §5 text array; Identity rows unchanged; choosing NPC does not show Player trait region; bytes unchanged | Lord road region count0 vs1 |
| E08a | groups new arc band and secret events with the closing intents | R-report; execute End Week independently and verify the exact event arrays described below; click End Week; wait report heading; household group count8; names in ordinal id order; exact full group line arrays = known event prefixes below plus one independently formatted stored intent; global trait separate; Plan next week and export equals full dispatcher NEXT_WEEK result | group count0 vs8 (base ignores all these events) |
| E08b | distinguishes requests from the NPC who wanted you but did not ask | R-unasked; verify requests first3/unasked fourth; End Week then report heading; groups count4, first3 `[Request made,Wanted you: high Arousal, fond of you, longs for closeness.]`, fourth `[Wanted you; did not ask.,Wanted you: high Arousal, fond of you, longs for closeness.]`; full next-state parity | group count3 vs4 |
| E09 | keeps every secret choice visible with measured keyboard contrast | R-sheet plus revealed spy; first secret region count1; Tab each Accept/Punish/Use; exact names/effects; collect raw text/control/boundary/focus/reflow metrics with thresholds §12; capture sheet and card only at1280; bytes unchanged | secret region count0 vs1 |
| E10 | reflows bonds secret and lord trait | Runs only320/375, R-sheet plus debtor; first Bonds for Rhea count1; all five rows, three choices and reasons wrap with no clipping/overflow; Player trait long downside also wraps; state unchanged | bonds region count0 vs1 |
| E11 | keeps focus where the player moved it while the NPC sheet loads | Hold `**/assets/NpcSheet-*.js`, select Rhea/Description, move focus to an existing eager roster button while held; release; existing npc-sheet visible and saved control still focused; do not add a D4-presence assertion to this control | CONTROL: existing lazy sheet has no D4 continuation |

Desktop expansion: E01,E02,E03,E05,E06,E07,E08a,E08b,E09,E11 plus 12 E04 answer cases = 22 per width, 44 desktop tests. Add two narrow E10 tests = **46 new browser tests**, predicted **42 RED / 4 controls** (E03/E11 at each desktop width). Keep each answer separately named so one failure is diagnostic and no twelve-import answer loop consumes a shared test budget. E07's five profile imports are static rendering only; if slow, HOLD instead of adding time.

E08a exact event preconditions: arcs `[{npcId:RheaId,stage:5,road:'light'},{npcId:SelaId,stage:1,road:null}]`; bonds `[{a:TamarId,b:NoraId,kind:'friend'}]` using canonical generated id order; secrets `[RheaId]`; trait `{road:'light',tier:1}`. Rhea prefix `['Retainer — now Sworn.','was a spy for a rival house.']`; Sela `['Retainer — now Stranger.']`; Tamar `['Nora — now Friend.']`; Nora `['Tamar — now Friend.']`; Una/Vera/Wren/Ylva prefixes[]. Append each matching stored closing intent with the exact map in §6. The independent test formatter reads result.next.intent and hobby data, never interactionReportGroups or npcBondsView. Group headings contain the names, so no redundant prefix is expected in the li text. Persisted states and complete reports are compared separately; a UI-only feature must not alter them.

If an explicit expected RED assertion instead fails at fixture import, typecheck, setup, a missing helper, or timeout, record that mismatch and HOLD; do not repair the oracle without release. Existing passing checks use `run:`; expected RED uses `red:`. Every phase label is unique. Suggested phases after a RED release: fresh base-build/base-first-download-json (controls), red-view, red-bonds-e2e, red-existing-e11, red-typecheck (run), red-status. Each owning file runs separately; no product edit in RED.

### 13.5 Later verification and evidence boundary

GREEN must run the new unit and e2e files, existing npc-actions-view/npc-sheet-view/report-letters/r032 report tests, npc-sheet/npc-homes/household/ledger and four-width navigation accessibility, plus Character Life boundary/navigation, then typecheck/unit/build and the unchanged first-download spec through the shared runner. Gates and smoke run at the exact tested commit on a quiet machine. No new timeout, threshold, retry, skip, simulation correction or broad test rewrite is authorized by this Step 0 packet. A failure outside the approved edits is reported with evidence.

The V036 detached-output mutation must be rejected by the same full V014 oracle; record the caught diagnostic, actual/expected values and the unchanged live input. This is the required diagnostic mutation proof, not a claim that a probe has already run. The two1280 screenshots and raw contrast/reflow JSON are generated only in future browser runs. Their paths/hashes and base/after first-download annotations belong in exact-head evidence under AGENTS.md §6 before G5; local Step 0 files alone do not satisfy G5.

**Final status: Step 0 complete; HOLD for §0 decisions and a separate RED brief.** The repo remains at the base with no product/test changes. No test, performance, size or screenshot result is claimed as PASS. The complete packet and history are covered by SHA256SUMS.txt.

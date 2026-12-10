# P7-C C2.0 Step 0 — HOLD: unchecked-path read error

## 0. Owner decision required (one numbered decision section)

**0.1 Resume the read-only preflight after this tool-error HOLD.**

- **A — Recommended:** release this HOLD and let the Builder finish the remaining source audit and exact RED/byte inventory, with `Test-Path` or `git ls-files` before every potentially absent path. Retain these files as the audit record. No implementation, tests, branch operations or gates are authorized by this option.
- **B:** leave C2 on HOLD pending an Orchestrator review of the partial evidence.

Reason: the earlier instruction says, “Any tool error of your own is also a HOLD,” and the later path rule says, “before reading a path that may not exist, check it with `Test-Path` (or `git ls-files`/`git status`) and read only if it exists.” I attempted `Get-Content -Encoding UTF8 -LiteralPath 'packages/core/src/mansion/terms.ts'` without that check. PowerShell returned `ObjectNotFound` / `PathNotFound,Microsoft.PowerShell.Commands.GetContentCommand`. The encompassing command exited 0 because subsequent reads succeeded; that exit code does not erase the read error. No retry was made. Source inspection stopped at this point.

**This is an incomplete preflight, not the C2 RED contract. Claude must not start RED from this document.** Further scope questions will be consolidated here only after the audit is complete; the observations below are not new owner approvals.

## Evidence identity and limits

- Builder/model: gpt-6.1-sol; reasoning effort: xhigh.
- Date: 2026-12-08, Asia/Bangkok.
- Worktree: `C:/Users/Admin/.t3/worktrees/Build-Settlement/qa-g6-closeout-01`.
- Observed HEAD: `95b4a544a229e2608cf0c3ddf414f57d860bd068`.
- Observed tree: `9b163c847ceaf14fd832550e6858b7b15d60b3ee`.
- Observed worktree status before the failing read: empty `git status --porcelain`; detached HEAD retained.
- Binding plan: `binding-plan-74e9807.md`, SHA-256 `6a27736427ee681d1119dc15ecf0b113cb22d0f11c707a4efe886960f7ac6add`. Read fully across bounded reads, including Corrections 1–4.
- Binding spec: `binding-spec-75bee8f.md`, SHA-256 `385d59625d7e384cc9d880a9beb8618942f79f71d0e4f3f68b3f4e24115e2014`. Read fully. AGENTS.md read.
- Main CI `48094151746` and totals 3,765 unit / 185 files, 474 smoke, 154 architecture are supplied by the brief, not independently rerun or queried here.
- No product/test file changed; no branch/worktree creation or switch, dependency installation, build, test, server, commit, push, PR or merge. No scripts created or executed. No persistent REPL state used. No stash operation.
- Plain reads and git inspection only before HOLD. Evidence writes and their hashes are the only intended filesystem changes.
- Source anchors below are at this HEAD. Findings are source evidence, not empirical test results. “Expected” means proposed behavior from binding documents, not observed GREEN.

## 1. Consent and force inputs — source audit collected

`packages/core/src/world/npc.ts:21` currently declares `WorldNpc` with `character`, `traits`, `postTileId`, `life`, `household`, `interaction`. `:30` uses a finite [0,100] numeric guard for character statistics; `:76` additionally requires integer affection. Thus imported trust, attraction, resentment, shame and jealousy may be fractional; affection must be integer.

| Read | Current field / text | Range and representation |
| --- | --- | --- |
| Affection, attraction, resentment, trust | `character.relationshipToPlayer` (`core/src/domain/relationship.ts`, numeric Relationship8D fields; `world/npc.ts:30–45` validates) | finite [0,100]; affection integer; the others may be fractional |
| Shame, jealousy | `character.emotions.shame`, `.jealousy` (`core/src/domain/character.ts:46`, emotions interface; `world/npc.ts:30–45`) | finite [0,100], fractional allowed |
| Lust, Stress | `life.lust`, `life.stress` (`world/npc-life.ts:53`, `isNpcLife`) | safe integer [0,100] |
| Obedience/status | `household.obedience`, `.status` (`world/npc-household.ts`, `NpcHousehold` / `validHousehold`) | integer [0,100]; slave / servant / lifelong |
| Scaled traits | `household.will.preference` and `.flaw`, each `{ id, strength }` | catalog id; integer strength [0,100]; not the separate `npc.traits` array |
| Privacy | `household.home`; Mansion id `estate-1` (`core/src/mansion/rules.ts:7`) | Mansion versus a valid Retainers’ Hall; Date venue is Tavern |
| Novelty | `interaction.lastActionWeek` (`interaction/invariants.ts:13–20`) | partial map of seven action ids → nonnegative safe integer |
| Explicit exclusion | `life.mind` | not read by force chance; only changed by outcomes |

Spec §6.1: consent = clamp(base + affection + attraction/2 + lust/2 + obedience/4 − Stress/2 − resentment − shame − jealousy/2 + statusTerm + actionTerm + preferenceTerm, 5,95). Status = 0/5/10; Date = 0, Intimacy = −15. Bands: <40 Unlikely; 40–69 Uncertain; ≥70 Likely. Novelty compares the completed action week with current week − 1. Privacy flat terms are +10 Mansion Intimacy, −10 Hall Intimacy and −10 Tavern Date, scaled by strength.

Spec §6.2: force = clamp(10 + obedience/2 + (affection + trust)/4 − shame/2 − resentment/2 − Stress/4, 5,90). Mind is excluded by the owner’s explicit “Mind không ảnh hưởng”.

`core/src/interaction/rules.ts:20–29` currently computes multiplier effects with integer basis-point numerators, combines all matched preference/flaw terms and truncates only the final delta. New writes must use `clamp(Math.trunc(old + delta))`, including fractional imported values. `factors` must be the three largest absolute signed terms in plain words. Exact factor wording, zero-term policy and tie order still need to be fixed in the completed RED contract; none is claimed approved here.

## 2. Rolls and stream isolation — source audit collected

`core/src/world/npc-life.ts:28–32`: `npcLifeRandom(seed: number, salt: string): () => number`; FNV-style hash starts at 2166136261, folds every salt character with `Math.imul(...,16777619) >>> 0`, then creates a fresh seeded generator from `(seed ^ hash ^ 0x4e504c31) >>> 0`.

Current independent salts include the NPC id `npc_w<week>_<source>_<slot>` (`npc-generator.ts:90–91`), collision-name salts `:name:<attempt>` and auction `npc_w<week>_<source>_lot:rivals` (`trial/acquisition.ts:67`). Item streams and crime/home-robbery use their own generators; there is no shared mutable NPC random cursor to advance.

C2 action streams are exactly `act:<week>:<seq>:consent` and `act:<week>:<seq>:force`, with integer roll 0–99 and success iff roll < percent. Requests (threshold, cap and ordering) and jealousy (counted attention) require no random draw. Therefore no weekly request/jealousy stream is proposed unless the remaining audit finds a binding random rule. A separate deterministic Sex-exp draw is required for 5–10; its exact salt and byte-isolation test remain to be finalized. No roll probe was run in Step 0.

## 3. Consent commands, Tavern, Sex-exp and pending — source audit collected

- `simulation/src/npc-interaction-command.ts:8,22–25`: current simple-actions list excludes Date/Intimacy; unsupported actions fail `INVALID_COMMAND` / `Choose a supported NPC action and its fields.` Any supplied part currently fails `BAD_PART` / `Choose a valid part only for Intimacy.`
- `character-life-command.ts:16–18,37–40`: union/routing includes NPC_ACTION; ANSWER_REFUSAL is absent and currently reaches `UNSUPPORTED_ACTION` / `This action is not supported in Character Life.`
- `tile-trial-apply.ts:91–92`: the Counting House prerequisite tests a tile of the required type, `building.enabled`, and `building.workers === buildingWorkerCap(typeId, level)`. Date uses this same operating predicate for Tavern. It is not the later funded-upkeep test used by Mansion weekly Tavern relief.
- `core/src/data/buildings.json`, Tavern: cost `{ gold:4000, wood:3000, iron:0 }`, maxLevel 2, maxWorkers 2, upkeep 500; staff `basic`. A RED fixture must fund BUILD and have enough basic workers before testing Date.
- `core/src/world/npc-life.ts:12`: SexPart ids are hand, mouth, breast, vagina, ass.
- `core/src/mansion/furniture.ts:145–156`: existing `growFurnitureSexExp` selects the lowest part, adds gain, subtracts the completed cap while promoting novice → professional → expert, then caps Expert. C2 needs the same promotion math on the Player-selected part, without changing the furniture helper’s recipient selection. Caps 100/200/300 are in P7A data. Additional source: P7-A spec on `docs/p7-npc-design` says “Novice 0/100 → Professional 0/200 → Expert 0/300”.
- `core/src/mansion/types.ts:17`: Player needs are `{ lust, arousal, graceEndsWeek, trainingSkill }`; Intimacy writes `player.needs.arousal` −25, not character.emotions or NPC life fields.
- `interaction/invariants.ts:23–40`: log ≤5, dense entries, seq equals index; pending matches the last entry’s seq/npcId/action and outcome refused. It permits imported locked+pending, date+nonnull part, intimacy+null part and a missing roster target. These remain validator-valid; C2 must handle rather than tighten the saved shape.

Completed Date: affection +5, Music ×2, roleplay multiplier scaled, Stress −10, Mind −1, intimacy need =100. Completed Intimacy: Arousal=0, intimacy need=100, Lust+2, chosen-part exp +5–10, Player Arousal−25, Mind [0,0,0,+1,+2]. History counters: player.date/player.intimacy, withPlayer.<part>, forcedByPlayer on successful force; recent text stays the C1 data map. Exact imported-invalid-pending handling is still unresolved, not silently designed here.

## 4. REFUSAL_OPEN surface — source audit collected

| Path at HEAD | Current behavior requiring coverage |
| --- | --- |
| `npc-interaction-command.ts:28` | already blocks all C1 actions while pending, exact `REFUSAL_OPEN` / `Answer the pending refusal first.` |
| `mansion-command.ts:42–54` | only Player null→skill joining checks pending at :48; NPC training, Player switching/clearing and other Mansion commands do not have a general guard |
| `household-week.ts:102–131` | ANSWER_NOTICE mutates the target’s notice/status/contract or releases her; no pending guard |
| `npc-acquisition.ts:113–143` | SELL_NPC and RELEASE_NPC remove NPC/profile/equipment, possibly Gold; no pending guard |
| `npc-acquisition.ts:144 onward` | BUY_NPC/BID_NPC admit a different NPC; WITHDRAW_BID changes auction state; no action points |
| `world-npc.ts:12–55` | ASSIGN_NPC / UNASSIGN_NPC / MOVE_NPC_HOME mutate target; world session has only city/outside/npcs, so it cannot read player.actions by itself |
| `world-npc-apply.ts:17–19` | REPLACE or loss of a manager slot clears a post indirectly |
| `mansion-command.ts:76–90` | SET_ROLE normalizes roles for all NPCs at :85, then can turn a servant Wife lifelong and clear her contract/notice |
| `mansion-command.ts:20–28,92–97` | MOVE_TO_ROOM / movement helper changes home, room and post, sometimes training |
| `item-command.ts`, EQUIP_ITEM / UNEQUIP_ITEM | change equipment associated with a named NPC; target-effect guard policy must be explicit |

Plan Decision 4 controls: commands that change the pending NPC or spend a point are blocked; END_WEEK resolves Accept. Other NPC commands that spend no point are not automatically globally blocked. A central Character Life guard is required because the lower-level three-key world state has no action log. Guard placement must preserve existing malformed/stale/phase taxonomy.

Existing diagnostic pins inspected: `npc-acquisition.test.ts:73–108` STORAGE_FULL / NOT_A_SLAVE / NO_BUILDING; `npc-homes.test.ts:188–196` home / stale / report refusals; `world-npc.test.ts:61–90` LOCKED_POST / POST_OCCUPIED / ALREADY_ASSIGNED / UNKNOWN_NPC / STALE_COMMAND / FORBIDDEN; `household-week.test.ts` NOTICE_MISSING, NOTICE_CHOICE and STALE_COMMAND; `npc-interaction-simple.test.ts:365–379` payload/stale/phase refusals. Existing expectations must remain exact for non-pending inputs. The exhaustive guard RED table is incomplete.

## 5. End Week order — source audit collected

Current `character-life-command.ts`:

1. :74–85 wages → opening Mansion terms / Player penalty → city tick with the paid-wage opening item context.
2. :101 onward wife sacrifice removal, profiles/equipment and Player health handling from city crime report.
3. :120–125 P7-A runNpcLifeWeek with new absolute world week and closing city Authority; freeze optional npcLife.
4. :126–132 P7-B runHouseholdWeek, departures/profile filtering/equipment settlement.
5. :133–140 runInteractionWeek; merge C1 rest recovery ids into frozen npcLife; attach interactions if present.
6. :141–154 market/household report composition and freezes.
7. :155–158 recompute closing Mansion terms if roster/role changed; runMansionWeek with report.week.
8. :159–165 levy → home robbery → donation reset → next-week acquisition draw.
9. :172 validate final live session.

Inside `tile-trial-week.ts`: operations, tax/goods/society/immigration → increment world week / report phase → order/law promise/crime/crisis → items/crafting/storage expiry → home upkeep → frozen city report. Those steps precede the new NPC hooks and must not move.

Current `npc-life-week.ts:21–35`: +4 work (halve to2 at Authority/affection70), or −5 rest; exhaust at100 / resume≤80; Arousal +floor(Lust/10); history and birthdays.

Current `npc-interaction-week.ts:11–29`: capture nontraining actions → in NPC-id order apply existing ordered rest and C1 recovery → clear flag → reset next-week log → omit report if no actions; otherwise frozen `{ actions, requests:[], expired:[] }`.

C2 Decision 6 insertion order: resolve pending as Accept first; ordered rest; jealousy; neglect; expiry; new requests by highest Arousal then id (cap3); unlock; reset log. Decision 7 adds lazy scaling inside P7-A and forced renewal refusal inside P7-B. No existing outer step is reordered.

## 6. Cross-step effects — partial dependency matrix

| Writer | Later same-End-Week readers | Required paired regression |
| --- | --- | --- |
| lazy work Stress in P7-A | its working transition/history; P7-B atStressLimit, stressHits, obedience and term departure | work at96 with lazy100 →100/exhausted, household hit increments once; compare a non-threshold control |
| C2 forcedThisTerm term-end departure | profile/equipment filtering; interactions iterate survivors; closing Mansion role/furniture/comfort/training; home-robbery closing terms; next acquisition names | forced counter1 vs2 at weeksLeft1, including an active Mansion role; departed target never receives jealousy/request |
| rest relief / recovery | existing recovery merge; later Mansion applies furniture/room Stress to current value | 100/notworking/post/rest →80/working with one recovered event; rest then unassign still applies and clears flag (Correction4) |
| jealousy | later request selection does not read jealousy; later Mansion does not consume jealousy; next Planning consent does | jealousy update → consent reads the new stored emotion; no cached pre-week estimate |
| request expiry affection loss | new request threshold; Mansion affection increment and light-role threshold80 | old request at affection40 →37 and cannot regenerate; Concubine at80 →77 before light-role calculation, subject to paid room affection |
| creation/expiry/replacement of notices | Mansion roleContractEnded / npcTrainingSkill / mansionResidentRole and closing furniture selection | request remains active role; renewal makes the role inactive; term replacement does not incur expiry penalty |
| neglect, lock clear, log reset | final codec/validation and next Planning actions | no attention increments, attention resets, lock clears, training reserves seq0 next week |

This table is not yet exhaustive. In particular the completed audit must specify imported pending whose target departs before interaction processing, pending role cleanup by a command on another NPC, and Date lowering Stress during Planning before the P7-A work/recovery decision. These are unresolved boundaries, not permission to reorder End Week.

## 7. Requests and notice priority — source audit collected

`household-week.ts:110` currently rejects every request response with WRONG_NOTICE / `Request notices are not available yet.` `HouseholdNotice.svelte:12–14,27–28` has no request choices and displays `Request notice` / `Request responses are not available yet.` Full UI controls belong to C3, not C2.

`household-week.ts:53–60` leaves on an existing renewal and clears an unanswered lifelong offer. At :69–81 term end creates renewal before lifelong eligibility. At :83 any truthy servant notice is currently put in household.notices (names); C2 request ids also have their own interactions arrays, so expiry/current-notice report semantics still need an exact contract. A term end overwrites request with renewal before interaction expiry; that replacement must avoid the −3 penalty. Slaves accept only null/request; historical household validation excludes request. No validator change is needed.

Known existing edit: `npc-interaction-simple.test.ts:454–467` is the C1 placeholder test; it currently loops servant/slave/lifelong and accept/decline/renew/release expecting WRONG_NOTICE. C2 must replace that obsolete behavior with its approved request assertions. Exact replacement text/rows remain to be approved in the completed inventory; no test is changed now.

## 8. Servant renewal — source audit collected

`household-week.ts:69–77` currently leaves only for unpaidWeeks≥3 or stressHits≥3; otherwise renewal. Add forcedThisTerm≥2 beside those reasons. `:120–123` renews for20 weeks, wage ceil(old×1.25/1000)×1000, unpaid/stress counters0. `forcedThisTerm` is currently not reset there. New NPC interaction already starts at0 (`interaction/rules.ts:6–7`). C2 must reset on a new term.

Existing `household-week.test.ts`: term boundary cases (unpaid2/3, hits2/3); reaching100 once; lifelong affection74/75 and obedience49/50; cooldown10; wage1000→2000 and2000→3000; renewal notice/missing/choice/stale diagnostics; two concurrent term ends beside crisis. Existing non-forced results should stay the same; new forced1/2 and renewal-reset controls belong in the new weekly file.

## 9. Lazy work Stress — source audit collected

`npc-life-week.ts:23–24` currently computes `work = halved ? Math.floor(rules.stressWork / 2) : rules.stressWork` and adds it when npcCityPostActive, else −rules.stressRest. Existing rule intentionally charges a still-posted exhausted NPC work Stress; `npcCityPostActive` does not read working. Preserve that behavior.

Use the shipped lazy multiplier1.5 at strengths0/50/100: unhalved work4 →4/5/6; halved work2 →2/2/3. Combine scaling before the single delta truncation; apply final integer-clamped old+delta. Existing `npc-life-week.test.ts:45–77,168 onward` pins4,2,100 and recovery80. Its generated trait values need to be audited before deciding whether a neutral-trait fixture edit is necessary; no unverified claim that all pins pass.

## 10. Reports and byte pins — source audit collected

`core/src/interaction/types.ts` already declares `{ actions, requests:string[], expired:string[] }`; `TileTrialReport` already has optional interactions. `npc-interaction-week.ts:26–29` currently omits when actions is empty and freezes the object, arrays and action rows. C2 must omit only when all three arrays are empty, and freeze request/expiry arrays too. Training remains in Mansion report only (Correction1 item5).

Known pins: `npc-interaction-simple.test.ts:329–343` exact actions/report key addition/empty/training omission and freezes; `:505–508` empty-property control. `character-life-observation.test.ts:59–62` pins the narrower VisibleReport keys, not the full TileTrialReport; report UI expansion is C3. `npc-acquisition.test.ts:110–117` and `npc-life-week.test.ts:219 onward` pin no-NPC delegated bytes. These no-NPC paths should remain byte-identical.

## 11. Save shape / ruleset — source conclusion, validation not executed

Expected **no new saved field and no ruleset bump**. Ruleset remains tile-society-16. All counters, locks, notices, novelty map, pending parts and outcomes are already represented and serialized by C1. `character/validate.ts:91–94,136` validates the existing action log and training count, without a pending-to-roster or lock cross-check. C2 must support validator-valid imports using the real codec. Upgrade/validators/source fixture bytes are not proposed for change. If the unfinished audit discovers a genuine new-field requirement, this remains HOLD and needs a separate owner decision.

## 12. Determinism and timing — source audit collected

`npc-interaction-simple.test.ts:387–452` has the existing full command replay:100 NPCs, first Talk,60 weeks, two replays with exact final serialized bytes/reports; timeout600000 is owner-approved. Keep its setup, assertions and timeout. Add C2 action/refusal/request coverage without weakening this control; exact scenario design is unfinished.

Existing Claude script: `C:/Users/Admin/.t3/local-drafts/p7c-prC1/claude-tester/p7c-c1-tick.mjs`, read, not executed. It loads immutable commit source through git, verifies two fixed100-NPC fixtures, measures plain/actions cases and a60-week chain, keeps raw samples, median/max/p95 and separate cold-first samples. Claude owns C2 timing; Correction1 item7 replaces a per-tick unit threshold. No new timing unit test, timeout, runner or wrapper is authorized here. Prior C1 timing acceptance is not silently extended to new C2 results.

## 13. Existing changes / byte inventory — INCOMPLETE

Confirmed candidates only:

- `character-life-command.test.ts:31–49`: the independent legacy End Week oracle currently resets the Player log and updates Arousal/contracts but not weeksNeglected. It will need the exact C2 neglect update (initial0 →1 after first close →2 after second) and any applicable jealousy update; generated defaults start jealousy0 (`domain/character.ts:122–131`), so no-attention decay stays0. Full oracle audit is unfinished.
- `npc-interaction-simple.test.ts:29,454–467`: obsolete request-placeholder message/test must change; exact replacements still pending.
- `character-life-observation.ts:117–125`: NPC_ACTION is advertised only with NPCs; ANSWER_NOTICE only with a notice; ANSWER_REFUSAL is absent. Adding conditional ANSWER_REFUSAL likely requires an allowlist addition plus new observation assertions.
- `npc-life-week.test.ts`: generated traits must be checked before deciding fixture isolation for existing fixed Stress pins.
- `catalog-golden.json`: generated scenario creates no NPCs (`fixtures/make-catalog-golden.ts:11–13`, no acquisition in its command sequence). Expected byte-identical; not regenerated. Current digest not yet captured in this preflight.
- `society-v16/` portable fixtures, old fixture trees, generator sample/craft digests, data/tuning/ruleset literals: expected unchanged; the exhaustive path list and individual hashes have not yet been completed. Do not treat an expected classification as a verified full inventory.

Machine-readable companion records these as unresolved entries, with no fabricated after-digests.

## 14. Outside PR C2 allowlist — INCOMPLETE

Potential additions to consolidate after audit: `simulation/src/character-life-observation.ts` (advertise ANSWER_REFUSAL); `simulation/src/mansion-command.ts` (pending-target training/move/role guard, including all-roster role cleanup); possibly `item-command.ts` if equipment guards cannot live at Character Life routing. Existing test edits require Step0 approval. `core/src/index.ts` already star-exports interaction/rules.ts at :58, so new rule exports do not require an index edit. UI request controls remain C3. No addition is assumed approved.

## 15. RED contract — NOT COMPLETE / NOT RELEASED

Intended new files are `simulation/src/__tests__/npc-interaction-consent.test.ts` and `simulation/src/__tests__/npc-interaction-week.test.ts`, importing only own-package helpers, @haven/core and @haven/persistence per Correction2. Missing APIs must fail an explicit typeof-function assertion, not an unexplained import/typecheck failure. All failure objects and known final values must use exact assertions; every denied Planning command must compare serialized bytes before/after through the real codec. Claude’s later dry-run also checks typecheck and fixture validity. No RED run occurred here.

Coverage already identified, still requiring exact named rows and first-failure contracts:

- Consent clamps5/95, bands39/40/69/70; status0/5/10; Intimacy−15; privacy strengths0/100; novelty prior-week match; top-three factors and tie order.
- Force clamps5/90 and Mind independence; keyed rolls, seq isolation and reload refusal/answer equivalence.
- Date NO_TAVERN and exact +5/×2 Music/roleplay, Stress−10/Mind−1/need100; Intimacy BAD_PART and all five chosen-part outcomes, exp tier carries and Player−25.
- Refusal spends exactly one point, keeps lastActionWeek/history unchanged until done/forced; accept trust+2; lifelong force CANNOT_FORCE; exact force success/failure costs, tenderness0/50/100, servant counter, locks; imported locked+pending and malformed semantic pending.
- All pending guard paths and non-pending original diagnostic controls; mutation probe for one exact diagnostic (to be specified, not executed in Step0).
- Request Arousal79/80 and affection39/40; cap3, descending Arousal/id ties, slaves; renewal/lifelong priority; accept no roll and one point; decline/expiry−3/−4/−6 at impatient0/50/100; term replacement no penalty; unanswered request never treated as unanswered renewal.
- Jealousy affection59/60,2 per other attention/cap10/self half/decay5/jealous scaling; exact interaction order with expiry changing eligibility and Mansion role relief; neglect increment/reset and departed-NPC exclusion.
- Lazy4/5/6 and halved2/2/3; forced term counters1/2; new-term reset; pending autoAccept before log reset; lock clear; empty/request-only/expiry-only reports, freezes, training-only omission.
- Correction4 control: assigned NPC Stress50, neutral lazy, Order rest then UNASSIGN in the same week → P7-A rest45 then extra relief30; orderedRest false, post null, point remains spent, history retains action and post-cleared; expected to pass already at base. This is a control, not a missing-feature RED.
- Existing100×60 determinism retained; additional C2 sequence and runtime fixture validation need precise setup before any run.

This list is an audit checkpoint only. It is intentionally not represented as the exact test-name/assertion/failure table requested by C2.0; that deliverable remains unfinished because of the HOLD.

## Resume checklist / untouched work

After release: locate the actual Mansion terms implementation using git ls-files before reading; finish exact source anchors, cross-step matrix, complete test/fixture/digest inventory and outside-allowlist list; settle remaining semantics against source; replace §15 with precise RED rows, values, expected first failure and controls; update byte inventory and all hashes. Preserve the bindings and this error record. Do not implement or run tests during that completion pass.

## Evidence finalization addendum — manifest incomplete

The first manifest capture also encountered a tool error: `Get-FileHash` could not read `builder-step0-reply.txt` because another process was using it (`FileReadError,Get-FileHash`). A following `.Hash.ToLowerInvariant()` on the missing hash produced a null-expression error. No hash retry was made and the locked file was not altered. The enclosing PowerShell process still exited0; neither error is reported as success.

`SHA256SUMS.txt` hashes the six readable input/evidence files and explicitly identifies the locked reply as UNHASHED. It does not meet the requested all-files coverage and must be refreshed after the capturing process releases that file. The existing HOLD remains in force. Section0.1 optionA also permits completing this evidence capture after the lock is gone; it does not authorize reading a locked file repeatedly.

UTF-8 strict decoding succeeded for the four generated files and all have LF only. There are no U+FFFD replacement characters. The single ASCII question mark in the report is the intentional TypeScript optional-field spelling `interactions?`, not a substituted Vietnamese character. The repository status and diff-stat checks after evidence writing were both empty.

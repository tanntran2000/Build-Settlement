# P7-F F2 local trial — Step 0

## Changed expected values and assertions — owner decision needed before the implementation brief

| File | Existing test | Old | New in trial | Rule |
| --- | --- | --- | --- | --- |
| tests/e2e/crime.spec.ts | assassination clears checkpoint, Continue refuses and New Game works | Crime events: 10% a week | Crime events: 7% a week | F2 clarification 17: forecast the same crime chance as End Week, after weekly Order changes |
| tests/e2e/character-life-navigation.spec.ts | NPC Work uses the displayed post and reports stale choices locally | Option contains “Unavailable” | Exact “Food Processor · Every place there is taken.” | F2.1: full buildings last, with their reason |
| tests/e2e/character-life-navigation.spec.ts | NPC Work uses the displayed post and reports stale choices locally | Only “Manager — Farm (field-1)” offered | “Farm · 1 of 2 places free · helps · output +0 %”; full Processor row retained | F2.1: places, role and marginal part |
| tests/e2e/character-life-navigation.spec.ts | NPC Work uses the displayed post and reports stale choices locally | Outside Farm names Luriel Saffronpath (first NPC) | Outside Farm names “Resident field-1 · 1 helping” (the actual lead) | Step 0 §7: name the lead outside, as inside |
| tests/e2e/character-life-navigation.spec.ts | NPC Work uses the displayed post and reports stale choices locally | No-free combobox count 0 | Count 1; exact Farm/Processor full rows, both disabled | F2.1: full buildings stay in the list |
| tests/e2e/character-life-navigation.spec.ts | F2 manager assignment — keyboard, 1280 and 375 | No-free combobox count 0 | Count 1; exact full Farm/Processor rows, every option disabled | F2.1: full buildings stay in the list |
| tests/e2e/character-life-navigation.spec.ts | unapplied drafts survive navigation with committed-only resolution | Read hidden post selector value “plain-1” while Reports is open | Hidden selector count 0; the unchanged draft “plain-1” is still checked after reopening Work | F2.2: new cards load when opened; hidden Work is unmounted |
| tests/e2e/world-npc-session.spec.ts | only built manager tiles are offered; a low-stat Hall resident can take the Farm slot | Manager — Farm (field-1); Manager — Food Processor (plain-1); Manager — Market (spec-1) | Farm · 2 of 2 places free · leads · output +0 %; Food Processor · 2 of 2 places free · leads · output +0 %; Market · 2 of 2 places free · leads · item discount +2 % | F2.1: free places, role and marginal part |
| tests/e2e/world-npc-session.spec.ts | only built manager tiles are offered; a low-stat Hall resident can take the Farm slot, after the Farm assignment | Manager — Farm (field-1); Manager — Food Processor (plain-1); Manager — Market (spec-1) | Farm · 1 of 2 places free · helps · output +0 %; Food Processor · 2 of 2 places free · leads · output +0 %; Market · 2 of 2 places free · leads · item discount +0 % | F2.1; independent NPC skills in logs/fixture-stats.txt |

These three existing test files are the only existing tests edited. The complete assertion diff is in trial.patch. No underlying simulation expected number, digest, timeout, threshold or refusal assertion is loosened. The forecast percentage changes exactly as listed, because the screen now uses the actual weekly rules. The hidden-DOM assertion is replaced because Work is deliberately lazy; the original post-draft value and keyboard/disabled checks remain after opening it.

Existing failures whose assertions remain unchanged:

| File | Test / check | Observed failure | Trial resolution |
| --- | --- | --- | --- |
| tests/e2e/character-life-navigation.spec.ts | pending load error is visible in active window: Information; Player; Population (three cases) | Each timed out during the shared stale-post/Work-error setup in the incomplete initial browser run | Keep an actionable stale draft for core refusal and retain the per-NPC error across Work remounts; all three pass with the original assertions |
| tests/e2e/character-life-navigation.spec.ts | same-id load resets UI only after publication: Continue | Marked x while the initial browser run was being stopped; that run is killed/incomplete, not a pass | The same shared setup fix; original assertions pass in focused and full selected runs |
| packages/ui/src/__tests__/report-letters.test.ts | approved letter contracts and ordering > exposes the Decision 8 types | Typecheck rejected the changed reportLetters function signature | Restore the exact one-argument signature; add reportLettersWithPosts as a separate wrapper |
| packages/simulation/src/__tests__/lipstick-guard.test.ts | L2 decision 7: prepared-start random play accepts all three new commands under guard checks | 10,000 ms timeout in a concurrent whole-unit run | No code/assertion/timeout change for this case; focused and isolated final whole-unit runs pass |

## Identity and delivery

Base: c1b2e54464e4045b6ee85da7afe7b9322218353f; base tree 9760af0b4b6d5c349aa0d3713093dc6906e1d283. Final local head: 751414446ab0e94b790564728e79de13925142c8; final tree: b6a66234c392f1887d7a1a70bbe40ab425a94db0. Plan/spec source eae47dcff9cb8abbda554b73312e632430d06b51. Brief 08e5617f; HOLD-1 release 8e5b1906. Ruleset remains tile-society-23. trial.patch is git diff --binary against the base, and includes the new files because they are committed locally. The separate bot-proposal.patch is a proposal and is not in trial.patch.

Only the existing p6c-c1 worktree is used, on feat/work-slots-screens-trial. feat/work-slots-rules stays at 1acc80addb9ada5a297bd9b2849a9822526fb4c0. No push, PR, install, extra clone/worktree, merge, reset, clean, stash, amend or force operation. Both pre-existing environments are retained to preserve work; reclaimed storage: 0 B.

Paths and user names in shared evidence are replaced with &lt;local-path&gt; / &lt;local-user&gt;; email addresses are redacted. Raw execution output is preserved locally outside this packet. logs/ contains short, redacted output with the original exit and identity. execution-inventory.csv hashes the raw originals. No trace archive, full JSON test report, or file above 5 MB is included. SHA256SUMS.txt uses UTF-8 without BOM and LF.

## Trial implementation and test-first evidence

F2.0 first and alone: 18 new cases; proper RED 16 failed / 2 passed (after the missing-module check and an empty stub), green 18/18, then 6,660/6,660 whole units. F2.1: RED 20 new unit cases, RED 2 browser cases after correcting one new fixture, then green 55 focused cases and 2 browser cases; 6,680 whole units. F2.2: RED 6 new view cases, plus report and rival edge cases; green 7 Barracks view cases and the original 5 browser cases. New regressions were subsequently written RED for paused-post assignment, stale-full-post error persistence and map summaries including zero helpers; the data audit also went RED before moving the last inline new labels into data. Final new unit total: 18 training + 23 posts + 7 Barracks = 48. Final work-slots browser file: 7 tests.

Each screen number comes from shared rules: teamBonus/teamContributions/postPart/outputPart, buildItemWeekContext, securityTarget/orderFacts and the actual weekly crime snapshot, garrisonTrainingTerms/trainingWeeksLeft/trimGarrison/raidLosses. The next-volunteer preview dispatches END_WEEK on the immutable input and reads its report rather than reproducing recruitment logic. The original reportLetters(report) signature is retained; a separate wrapper supplies names for new leads.

Existing failures found and retained in the ledger: old picker text/count assertions in the two files at the top; lost Work error lifetime and stale draft handling (product fixes); hidden Work DOM (assertion above); reportLetters one-parameter type pin (product wrapper fixed it, no test change). A concurrent whole-unit run timed out in lipstick-guard.test.ts, L2 decision7 prepared-start random play, at its unchanged 10,000 ms limit. A focused run passed and the final whole-unit rerun is recorded below. The first selected browser run was explicitly killed after the shared stale-full-post setup blocked navigation; it is incomplete, never a pass. No failing case is skipped.

## Files outside the F2 allowlist

| File | Reason | Alternative without it |
| --- | --- | --- |
| packages/ui/src/posts-summary-text.json | Keep eager map summaries and building-lock reasons in data, using named imports | Inline new copy or eagerly import the complete lazy-card copy |
| tests/e2e/crime.spec.ts | The weekly forecast assertion above; underlying simulation result is unchanged | Leave the prior opening-state percentage assertion failing |
| packages/simulation/src/craft-week.ts | Read craft steps through shared postPart | Retain a second formula; conflicts with the brief |
| packages/simulation/src/workshop-operation.ts | Read output through shared outputPart | Retain a second formula; conflicts with the brief |
| packages/ui/src/items-view.ts | Craft forecast reads shared postPart, as End Week does | Retain a second formula; conflicts with the brief |
| packages/ui/src/LazyPanel.svelte | Opt-in retry after a failed dynamic import | A separate retry wrapper/component with more code |
| packages/ui/src/posts-text.json | Store every approved new line and clearly marked proposals as data | Inline copy; conflicts with the plan |
| packages/ui/src/raid-text.json | Keep the two approved raid lines in a small eager data chunk | Eagerly import all card copy, increasing first download |
| packages/ui/src/__tests__/posts-view.test.ts | RED/green unit comparisons for all 16 types, relations, paused posts and marginal bonuses | Only browser coverage, losing direct shared-rule comparisons |
| packages/ui/src/__tests__/barracks-view.test.ts | RED/green preview, lost training and report rows | Only browser coverage, losing deterministic edge checks |
| tests/e2e/character-life-navigation.spec.ts | Existing expectations above; retain atomic refusal, draft lifetime, keyboard and load checks | Leave old labels/hidden DOM assumptions failing |
| tests/e2e/world-npc-session.spec.ts | Existing expectations above | Leave the old picker labels failing |

Other new test files named explicitly by Tasks F2.0–F2.2 remain within that task scope. No persistence, dependency, ruleset, fixture helper, golden digest or architecture-check file changed.

## Size and first download

Changed lines mean additions plus deletions, JSON excluded, counted against the F1 base. The stage counts include both product and tests; they are cumulative, not estimates.

| Stage | Tree | First download B gzip | Delta from F1 B | Product lines | Test lines | Total |
| --- | --- | --- | --- | --- | --- | --- |
| F2.0 | 385d0c35116e23a3773f11fa033e625f7829f586 | 238704 | 882 | 97 | 119 | 216 |
| F2.1 | a05299696d634e2d24db2d9872d7436744d4a7c4 | 238694 | 872 | 313 | 203 | 516 |
| F2.2 | b6a66234c392f1887d7a1a70bbe40ab425a94db0 | 239774 | 1952 | 473 | 359 | 832 |

F2.2 total 832 lines is below the 2,000-line review threshold, so no split is proposed. JSON copy files are excluded from that requested line count and remain visible in trial.patch. First download is the sum of gzip sizes of the production HTML's module scripts, modulepreloads and stylesheets: final JS 233,915 B + CSS 5,859 B = 239,774 B. F1 was 237,822 B by the same method. The final increase is 1,952 B, 48 B below the 2,000 B ceiling, and total is 10,226 B below 250,000 B. This margin is small; copy or import changes need a new measurement. New PostTeam and BarracksCard chunks load when opened; a failed import can be retried, tested with an intercepted failed request. No dependency was added.

## Final checks

Final checks run at 751414446ab0e94b790564728e79de13925142c8, tree b6a66234c392f1887d7a1a70bbe40ab425a94db0. Unit summary: Tests  6690 passed (6690). Browser summary: 172 passed (7.2m). Lint, full typecheck (0 errors / 0 warnings), check:architecture (no violations/cycles/errors), test:architecture (154/154), production build and git diff --check all exit 0. The selected browser run uses --trace off and covers work-slots plus existing navigation, accessibility, character-life, world NPC, society, outside, garrison, crime and first-download specs. It is not the full smoke; that remains the cloud Tester's task under this Step 0 brief. The 500-seed bot/full smoke of the release plan is not claimed by this local trial.

## Sameness, first F1 week and people

At final head: 40 seeds × 30 weeks = 1,200 full result/state comparisons equal F1 with no NPC in the Barracks or Watch House; the city does contain staffed examples of both. A valid F1 guard-filled Barracks with a working NPC starts training at its next END_WEEK. Removing only the newly created training labels and report rows leaves a deep-equal first-week result; nothing else moves differently.

Random run: 200 towns with distinct world seeds 1–200, 2,400 commands, 200 End Weeks, 200 forced raids, 200 workforce releases. Accepted: SET_WORKERS 292, REPLACE 411, END_WEEK 200, NEXT_WEEK 200, SET_ENABLED 413, ANSWER_NOTICE 400, UPGRADE 92. After every command/week/raid/release, guards + recruits + soldiers = workers; city cohort population and Named NPC departures obey their separate budgets. Training creates no person. Upgrades preserve labels, close/replace delete labels, refusals leave the input unchanged. The report-phase oracle uses the live validator; checkpoint validation is also required in Planning, matching core/world/session.ts. No invariant was relaxed.

A controlled 52-week crime experiment at Crime 60 has 85 identical RNG draws and identical event selections in F1/F2, including 2 raids. The same enabled garrisons have 12 trained soldiers in F2; each of these raids kills 2 in F1 and 0 in F2. Full-year gameplay events may differ when changed Security or NPC staffing changes a branch, as clarification 16 permits. Training itself adds no draw.

## Security and Crime for 52 weeks

Full 624-row series is tables/security-52.csv (2 levels × no lead / combat 50 / combat 70 × Drill off/on × 52). [Interactive chart and six captures](review.html) lets the reader switch Drill on/off. Cohort population stays 110 and the one-person Named NPC roster stays unchanged; “no lead” leaves that NPC unposted. These are fed, funded towns, with four wall rings, one fully staffed non-Watch slum facility, no tuning change. The NPC is naturally exhausted in 6 later weeks; the title stays and bonus/training pauses. No raid occurs in these 12 town runs; the separate controlled crime experiment covers raids.

| Level | Lead combat | Drill | First all soldiers | Security W1 | W5 | W7 | W8 | W12 | W52 | Crime W52 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | none | no | none | 33 | 33 | 33 | 33 | 33 | 23 | 0 |
| 1 | none | yes | none | 35 | 37 | 37 | 37 | 37 | 27 | 0 |
| 1 | 50 | no | 8 | 33 | 33 | 35 | 36 | 37 | 27 | 0 |
| 1 | 50 | yes | 8 | 35 | 37 | 39 | 40 | 41 | 31 | 0 |
| 1 | 70 | no | 5 | 35 | 37 | 39 | 39 | 39 | 29 | 0 |
| 1 | 70 | yes | 5 | 35 | 41 | 43 | 43 | 43 | 33 | 0 |
| 2 | none | no | none | 35 | 44 | 44 | 44 | 44 | 34 | 0 |
| 2 | none | yes | none | 35 | 52 | 52 | 52 | 52 | 42 | 0 |
| 2 | 50 | no | 12 | 35 | 44 | 46 | 47 | 51 | 42 | 0 |
| 2 | 50 | yes | 12 | 35 | 52 | 54 | 55 | 59 | 50 | 0 |
| 2 | 70 | no | 7 | 35 | 48 | 52 | 54 | 54 | 44 | 0 |
| 2 | 70 | yes | 7 | 35 | 55 | 60 | 62 | 62 | 52 | 0 |

Spec §8 models only the Barracks component: L1 guards 11/15 with Drill, trained 15/19; L2 guards 22/30, trained 30/38. The real town adds base 10 + walls 20 − floor(110/20)=5 − slum penalty 3 = 22. Combat 70 adds another 2 while working; combat 50 adds 0. The target is approached by the existing 5-point weekly drift. New soldiers add Security from the next week. Player need/Stress penalty rises from 0 to 10 later in the year; that explains the 10-point late drop even with unchanged population and soldiers. For example L2 trained, Drill, combat 70: 38 + 22 + 2 − 10 = target 52 at week 52. The shared facts table verifies the decomposition; no values were tuned. Crime drifts from 10 to 0 by week 2 and stays there in these fed towns. All-soldier dates 8/5 and 12/7 exactly match the model when a lead is present; without one it never starts.

## Fed-town balance — prices first

The exact Tester source is retained with its provenance in scripts/balance-fed-town-source.cjs; it comes from docs/verification/p7f-f1-pr170/tester/balance/balance-fed-town.cjs at eae47dcf. The original invocation was absent. FREE=1500, MK=1000, FOOD=5000000, SEEDS=1,2,3,4,5 reproduces all ten committed F1 rows exactly. Defaults FREE=500/MK=100 cannot fund that fixture's assigned workforce. This invocation was inferred by matching the supplied evidence, not by tuning gameplay. Only engine wiring and the already-v23 clone replace the old upgrade step. The original source and adapted harness are both included.

Means over 5 seeds, 30 NPCs, 52 weeks:

| Version | Layout | Item price share | Market discount % | Security | Gold gained | Goods revenue | Goods served |
| --- | --- | --- | --- | --- | --- | --- | --- |
| F1 | one each | 0.9304 | 6.96 | 22.86 | 35832.8 | 395 | 208 |
| F1 | teams | 0.8644 | 13.56 | 29.48 | 36115.2 | 395 | 208 |
| F2 | one each | 0.9304 | 6.96 | 44.16 | 36768.2 | 395 | 208 |
| F2 | teams | 0.8644 | 13.56 | 50.74 | 36999.8 | 395 | 208 |

The three-NPC all-100 Market's shared rule reaches the approved 20% discount; this town's skills, working time and layouts produce the averages above. F2 changes no prices relative to F1. Its mean Security gain is +21.30 for one each and +21.26 for teams; mean Gold gain is +935.4 / +884.6. Materials are identical between F1 and F2 for each layout. Mean net materials (one each / teams): wheat +1040/+1040, food −257920/−257920, wood +505.4/+513, iron +320/+320, stone +300/+300, wool +649.8/+624, cloth −417/−417, herbs −91.4/−104. Initial food is 5,000,000, so the town eats throughout; cohort population stays 4,500 and happiness averages 98.9. No starvation-equality shortcut is used.

## Guard bot proposal

The unchanged bot in 20 seeds × 2 difficulties × up to 104 weeks: 0/40 teams, 0/40 staffed/full/training Barracks, 50 assignments and 0 lead changes, 0 violations. A policy-only occupied-post preference produced 3/40 teams, but no Barracks; the new-game economy often has 0–1 NPC and never builds one in that sample. A test start is needed to exercise the feature reliably.

Smallest working proposal observed: an opt-in preparedPosts start (3 unposted eligible NPCs at combat 100/80/60, a zero-worker L1 Barracks, Free 120 and supplies), plus prefer free Barracks places then existing teams, select unposted residents, give ready ASSIGN_NPC / SET_POST_LEAD / SET_WORKERS weight 12 instead of 3, and put Barracks first among build goals. The fixture supplies neither a team nor filled workers nor training labels. The commands must create them. Default startSession remains unchanged. This is a coverage fixture and focused command selection, not an economic AI claim. The separate proposal patch changes only guard-bot/commands.ts and run.ts; no production change.

Exploratory 40-game prepared trial: teams 40/40, staffed Barracks 40/40, full Barracks 40/40, training 40/40; 701 accepted assignments, 394 lead changes, 0 violations. Final-head 20-seed normal trial: mode=focused; seeds=20; games=20; targetWeeks=104; teamGames=20; BarracksGames=20; fullBarracksGames=20; trainingGames=20; assignments=359; leadChanges=219; violations=0; exit=0. The final CSV records each actual weeksPlayed and any legitimate fall; 104 is the target, not a fabricated completion count. This proposal has been executed through the property harness as a bundled experiment; it has not been applied to tracked bot files or their pinned tests/typecheck.

## End Week alone

- F1: median 28.577 ms; p95 31.920 ms; max 33.433 ms.
- F2: median 27.863 ms; p95 31.704 ms; max 32.076 ms.
- 100 posted NPC save bytes=398721; posted=100; full training Barracks=3; exit=0

One process, no concurrent test/build/bot/browser job. Three full Barracks each begin with 8 recruits; all 100 NPCs are posted in full teams. Cloning is outside the timed execute call. Eight warmups per engine, 100 paired samples with alternating F1/F2 order. The median threshold is unchanged at 50 ms; raw samples are in tables/timing.csv and the summary above is also in logs/complete-timing.txt. The 100-NPC save is also below 1,048,576 B.

## Keyboard, layout, blocked controls and pictures

The running trial names the actual lead and number helping both inside and outside. Make lead returns focus to the team heading. Cancel/Confirm close the dialog and return focus to the original Pause or Replace control; Cancel preserves state and revision. Blocked controls have text reasons and aria-describedby; full options retain their explicit reason. A stale full draft can still be submitted to the authoritative atomic refusal, with that reason visible before the press and its alert retained across tab remounts. New tests cover this path rather than hiding it behind a disabled button.

At 375 px with a three-NPC team and 100 NPCs, document width is exactly 375 px, text is not clipped, and sampled controls are at least 24 × 24 px. The new active text contrast minimum is 9.7626:1, control boundary minimum 5.3654:1 at both widths. These samples contain no inactive control; “Infinity” means no sample, not a contrast claim. The existing accessibility suite supplies its independent checks.

Six new captures from the final running trial, panels and text only; no old fixture/golden/screenshot needs regeneration:

| Capture | Panel |
| --- | --- |
| [picture](pictures/01-work-free-1280.png) | Work with free places, 1280 px |
| [picture](pictures/02-team-rivals-1280.png) | Team, rivals and Make lead, 1280 px |
| [picture](pictures/03-barracks-training-1280.png) | Barracks training, 1280 px |
| [picture](pictures/04-close-question-1280.png) | Close question, 1280 px |
| [picture](pictures/05-team-375.png) | Three-person team, 375 px |
| [picture](pictures/06-barracks-375.png) | Barracks training, 375 px |

## Text and open points — one owner question, no decision made here

All 14 approved strings (Lead and Helper counted separately) are byte-for-byte in posts-text.json and raid-text.json; no approved line is missing. The text audit confirms 14/14. New UI requires the following lines absent from the plan. Each row gives the provisional text stored under proposed or in posts-summary-text.json and one plain English proposal for the owner, not an editorial approval. The recruit-row proposal avoids the trial's “1 recruits” / “1 weeks” grammar; it is not silently applied. The summary data also reuses Building team, Barracks training and Try again from the same proposals:

| Data key | Trial text | Proposal |
| --- | --- | --- |
| team | Building team | Building team |
| makeLead | Make lead | Make lead |
| total | Team total | Team total |
| working | Working this week. | Working this week. |
| exhausted | Exhausted. | Exhausted. |
| resting | Resting by order. | Resting by order. |
| training | In training this week. | In training this week. |
| surgery | In surgery this week. | In surgery this week. |
| away | Away this week. | Away this week. |
| full | Every place there is taken. | Every place there is taken. |
| planning | Plan next week to change the lead. | Plan next week to change the lead. |
| workLock | Plan next week to change posts. | Plan next week to change posts. |
| refusal | Answer the pending refusal first. | Answer the pending refusal first. |
| disabled | This building is paused. | This building is paused. |
| upkeep | Upkeep is unfunded this week. | Upkeep is unfunded this week. |
| assign | Assign | Assign |
| unassign | Unassign | Unassign |
| postLabel | Manager post for {name} | Manager post for {name} |
| none | No free manager post. Build a Farm, Processor, Logging Camp, Mine, Workshop or Market. | No free manager post. Build a Farm, Processor, Logging Camp, Mine, Workshop or Market. |
| sum | The team sum is rounded down once. | The team sum is rounded down once. |
| output | output | output |
| discount | item discount | item discount |
| security | Security | Security |
| authority | Authority | Authority |
| orders | orders | orders |
| places | {building} · {free} of {places} places free · {role} · {unit} +{addition}{suffix} | {building} · {free} of {places} places free · {role} · {unit} +{addition}{suffix} |
| fullPost | {building} · {reason} | {building} · {reason} |
| retry | Try again | Try again |
| barracks | Barracks training | Barracks training |
| guards | Guards | Guards |
| soldiers | Soldiers | Soldiers |
| recruits | Recruits | Recruits |
| weeksLeft | {count} recruits · {weeks} weeks left | Recruits: {count} · Weeks left: {weeks} |
| nextVolunteers | Next volunteers: {count} | Next volunteers: {count} |
| ready | Training can advance this week. | Training can advance this week. |
| losses | Fewer workers sends home {guards} guards, {recruits} recruits and {soldiers} soldiers. | Fewer workers sends home {guards} guards, {recruits} recruits and {soldiers} soldiers. |
| question | Close the Barracks? | Close the Barracks? |
| cancel | Cancel | Cancel |
| confirm | Confirm | Confirm |
| reportTitle | Barracks | Barracks |
| reportRegion | Barracks report | Barracks report |
| summary.tileLock | Plan next week to manage this building. | Plan next week to manage this building. |
| summary.resume | Resume this building before assigning workers. | Resume this building before assigning workers. |
| summary.helping | helping | helping |

Additional contradictions/choices for the same owner decision:

| Point | Proposal |
| --- | --- |
| Approved paused line says nobody is there even when a present lead cannot train because upkeep is unpaid. The card uses a precise reason; the report keeps the approved line. | Use “Training is paused. The recruits keep what they learned.” for a general pause; keep precise causes on the card. |
| The same approved “Everyone goes home…” loss sentence is used before replacing and closing; proposed question currently says “Close the Barracks?” for both. | Use “Replace the Barracks?” as the replacement question, keeping the approved count sentence. |
| Legacy Society overview calls all garrison workers “Soldiers”; the new Barracks card reserves “Soldiers” for trained workers. | Rename the legacy total to “Garrison workers”; keep trained counts on the Barracks card. |
| The NPC combat contribution in a zero-worker paid Watch House remains the F1 bonus; the building adds no worker-based Security. | Keep Decision 6 and clarify “of its own” in spec §8 as the worker-based building contribution. |
| Full-selector rows remain visible and disabled; stale selected drafts still reach core refusal to preserve atomic and load-intent behavior. | Approve this local-trial handling and the exact existing-test assertion table at the top. |
| The first-download margin is only 48 B under the allowed increase. | Keep lazy cards and rerun this measurement for every owner-approved copy/import change. |

Choices I made within the local trial: use the approved plan over the spec; reuse one weekly forecast snapshot for Order and crime chance; keep reportLetters(report)'s original type contract; make paused free posts assignable with an explicit +0 current-week warning because the command permits them; use the actual End Week result for next volunteers; keep the bot proposal separate; infer the fed-town invocation only after exact F1 replay. The live/checkpoint validation distinction follows the existing core contract. All are reviewable in this packet.

The final copy audit also caught the new retry label and Barracks report labels still inline. They now read data. Moving copy initially exceeded the first-download increase; sharing map summaries fixed the first occurrence. After the last labels, replacing the keyed retry with a stored promise was the first size fix and still exceeded it; using one await block for either the cached component value or the loading promise was the second fix and passed. Cached values render synchronously; pending/rejected promises keep the existing loading/error states and retry test. This affects no game rule.

Script/fixture corrections, not game-rule iterations: incomplete no-op patch contexts from HOLD 1; exact-line CRLF replacement; quoted git tree syntax and concrete rg roots; one new raid fixture Crime 100→50 to request two rather than three deaths; new browser bond fields and generator salt limit; retry interception held closed until the retry click; fed-town workforce parameters and report-phase oracle; proposal patch normalized LF to avoid a whole-file CRLF diff; a git path was issued from the UI directory and corrected from the root, and a truncated measurement pipe was rerun without the pipe. No rejected no-op edit is counted as a failed product fix. No real unresolved fault has consumed two unsuccessful fixes; AGENTS §4 remains in force.

Packet-verifier correction: after verifying the patch tree it accidentally queried the deleted temporary index for status. The real index was checked separately and was clean; no worktree file was removed or changed by that mistake.

The Orchestrator can ask Tân once to approve the expected/assertion changes, out-of-list files, missing-copy proposals and open points together. This packet is the Step 0 trial, not approval to publish or a release-completion claim. Stop here and wait for the next brief.

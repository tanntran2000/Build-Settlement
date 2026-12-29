# P7-F F1 fix-2 delivery

Pushed head **1acc80addb9ada5a297bd9b2849a9822526fb4c0**, tree **9760af0b4b6d5c349aa0d3713093dc6906e1d283**, branch feat/work-slots-rules. Base 73ec00aa3d04655fdc469fd3f9075d0fc82344fc. Fix base f9111b4825e47cf3882b4d9e1b6ed960f01d0bdc. Origin matches; worktree clean. PR 170; no merge or approval by Builder.

1. TASK-68: both findings addressed in exactly five approved files: four product files and appended tests in upgrade-v22.test.ts. Existing assertions, other test files, game rules, numbers and texts are unchanged. upgradeV22Session is strict by default; only deserializeCharacterLifeSave explicitly opts into recovery for an envelope whose own version is v22. The v22 record path retains its owned recovery; v14-v21 file/record behaviour stays strict as on main. On any character-loop refusal, an earlier bad collected row is named first, without a lead requirement on that prefix. The complete roster is checked before a missing-player refusal and before acquisition proof. Valid loads still build one city index and check one complete roster. Owner approval d555b307 and brief b9b59100 bind this fix. changed-files.txt lists the full base diff; extra-existing-tests.md records all later approvals for existing test changes.

Commits for fix-2:

```text
f4cae375bb6df8624b178a263041cb3cb64b4fd6 test(persistence): pin strict v21 loads and first row errors
1acc80addb9ada5a297bd9b2849a9822526fb4c0 fix(persistence): scope recovery and preserve first row errors
```

2. RED **9 failed / 25 passed**, exit 1: the v21 file and all eight mixed-fault cases failed for the stated reasons; the v21 record case already refused correctly. GREEN targeted **34/34**, workspace typecheck and lint passed. Both index tests still count one build for 100 rows (current and v22); source rows remain unchanged. Historical fix-1 mutation A failed exactly three same-post End Week cases and mutation B exactly the Mine test at the next draw (0.8630074122920632 versus 0.7006645577494055). Their exact restored source hashes still match this head. Those logs are retained under earlier-head-f9111b48 as regression-test evidence, not reused long-run acceptance results. No open HOLD.

At this final head, gates 1-7 all exit 0; **6642/6642 unit tests**, architecture **154/154**, svelte-check 0 errors/0 warnings. Full **CI=1 smoke 767/767**, exit 0. Since original base: 164 changed files, **2383 changed lines excluding /fixtures/**. The extra lines after the original cut are the approved browser corrections and TASK-67/TASK-68 regression coverage and fixes; no feature expansion.

3. Guard: **500 seeds x 2 difficulties, 104-week target, 1000 runs, 0 violations**; 91038 actual weeks and 294 existing terminal-fallen games. Eight lower-priority processes allow browser work to progress. SET_POST_LEAD coverage is in guard-summary.txt. Sameness: 40x30 weeks for Farm/Barracks/Watch House and a separate 40x30 for all 16 post types, exact result/state/report equality after removing only v23 metadata and mapping ruleset 23 to 22. Schema proof preserves frozen v22 data and confirms metadata-only fixture changes.

4. End Week was measured alone after all other jobs finished. Clone outside timer; 32 warmups, 200 alone samples per variant, 200 AB/BA pairs. The two P7-H towns retain their protocols; known-women fixture uses past encounters at week 2. Full teams: 100 posted women, 250 bonds and three Barracks with valid imported labels. Main comparator retains all women/buildings/bonds and unposts helpers. Values are median / p95, milliseconds.

| Town | F1 posted | Bonds | Main alone | F1 alone | Main alternating | F1 alternating | Save B |
|---|---:|---:|---:|---:|---:|---:|---:|
| P7-H guild | 0 | 0 | 25.555 / 29.157 | 25.653 / 29.164 | 24.969 / 28.425 | 24.947 / 28.050 | 395293 |
| P7-H city | 0 | 0 | 28.041 / 31.771 | 29.121 / 32.625 | 28.082 / 31.362 | 28.586 / 32.178 | 430514 |
| Full teams | 100 | 250 | 28.827 / 32.788 | 29.677 / 33.219 | 28.729 / 32.201 | 29.318 / 33.135 | 419420 |

All F1 alternating medians are below 50 ms and saves below 1048576 B. Independent cloud speed comparison remains the Tester's task.

Market prices first: common 5000, rare 15000, epic 40000 milli; all item rows are in balance.txt. Balance follows F1.3: 30 women, funded level-2 town, 52 weeks, one per building versus filled teams, public commands, no retuning. Equal totals below describe this fixture only.

| Layout | GoldMilli | GoodsMilli | ServedMilli | Goods revenueMilli | Security |
|---|---:|---:|---:|---:|---:|
| one per building | 986886930 | 40000 | 208000 | 395200 | 0 |
| full teams | 986886930 | 40000 | 208000 | 395200 | 0 |

5. First download **237822 B gzip**, below 240000; 2391 B above the supplied TUF reference 235431 (base UI was not rebuilt). Catalog 846 B raw / 380 B gzip. Eager JS/CSS method matches first-download.spec.ts. Engine source heads/trees/hashes are recorded.

Earlier heads are preserved and marked STOPPED, not counted: earlier-head-9661b2f9 has guard 864/1000 and browser 196/767; earlier-head-f9111b48 has guard 293/1000 and browser 19/767. No stopped run is called a pass. Their gates, full F1 RED, browser corrections and fix-1 logs remain historical evidence. The new head's measurements above are separate. No amend/reset/stash/clean/force-push, install, new worktree, merge or external message. Retain p6c-c1 for the Tester; reproducible root drafts removed: 113746 B (logical file sizes); archive moves reclaim 0 B.

Every file, including archived logs and scripts, is scanned. Machine paths become <local-path>/<worktree>, local username <local-user>, email <redacted-email>; hygiene.txt names additional replacements. Full guard JSON test reports are reduced to counts. No secret, trace archive or file over 5 MB. Root SHA256SUMS.txt covers all actual packet bytes recursively; the archived old manifest is historical.

Next action (1 minute): relay this packet and head to the Orchestrator for the independent Tester pass.

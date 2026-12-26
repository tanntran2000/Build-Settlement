# Lipstick L3 release delivery

Status: pushed feat/lipstick-screens at 3dd4d932be587a9350dd87376faae9441db5a6b4. Remote SHA verified by ls-remote; no PR opened. Local gates and targeted browser checks passed. Push output and exit are in push.txt and push-exit.json.

## Authority and source

- Plan: docs/p7-npc-design at 02532da24c2d141014ae192cb072d897921f613e, section Decision on the L3 Step 0 packet.
- Owner, verbatim: "Duyệt kế hoạch son môi" and "Duyệt cả 4 điểm L3".
- Release brief: docs/codex-handoff at 8aa2045c, carry-over/briefs/lipstick-l3-red-green-tuf.md.
- Delivery stays in the assigned local draft folder for the Orchestrator to relay. No docs branch or PR was pushed.

## Revisions

| Revision | SHA |
|---|---|
| Base | f017c90aca4c2feecb12281ba915e36e31eb9482 |
| Base tree | dcb70ba5747ff58b506ff67d57416a405cb0e496 |
| Final head | 3dd4d932be587a9350dd87376faae9441db5a6b4 |
| Final tree | f5fb882b69828bd344b8e498b2a40ee58e5c624a |
| Preserved trial | d8b3c69a6f45897135abbc4687f96ca1342c3ebd |
| Preserved trial tree | a7cf6e7a34ea0a6fe4883300b8531907f9567a80 |

Commits, in order:

- ca3966cc021b74bbb013559afe8d16cea5c298c1 test(ui): cover lipstick and clue screens
- e116d8f9b96638139bc94436d95465f63dca7eff feat(ui): lipstick and prints
- 0aea9f33b0e94e94b9c94d6941f2967ff2090192 feat(ui): clue scenes
- 3dd4d932be587a9350dd87376faae9441db5a6b4 test(ui): open Body before scene lipstick application

## Tests and ordered gates

The first browser attempt on the original GREEN tree passed 30/32. Both failures came from the new E08 test remaining on Profile while the gift panel belongs to Body. The one permitted test-start correction adds one openBody call, passes 2/2 focused browser cases, and is preserved as a separate fourth commit because amend is forbidden. No product code changed. All seven gates and both browser files are rerun at the final test-corrected head; attempt-1 retains the original output.

| Check | Passed | Failed | Total |
|---|---:|---:|---:|
| RED targeted unit, including approved existing tests | 42 | 17 | 59 |
| RED new unit only | 1 | 14 | 15 |
| RED new browser | 2 | 19 | 21 |
| Additional RED against trial Lips/prints projection | 5 | 2 | 7 |
| Final all unit | 6170 | 0 | 6170 |
| Final new unit | 15 | 0 | 15 |
| Final new lipstick browser | 21 | 0 | 21 |
| Final unchanged first-download browser | 11 | 0 | 11 |
| Final targeted browser total | 32 | 0 | 32 |
| Architecture tests | 154 | 0 | 154 |

The Letters unit case and two End Week browser cases already pass on the base; they are retained checks of existing behavior. All 19 other browser cases failed before product code; the two new smear browser cases timed out waiting for the absent scene card. The extra RED run against the trial projection isolated the Grape wording and cherry-to-Peach smear failures before their fixes. RED was run on the base with the test-only working diff, then that exact test content was committed as the RED commit. See execution-notes.md.

| Gate | Command | Exit |
|---|---|---:|
| 1 | git diff --check origin/main...HEAD | 0 |
| 2 | npm run lint | 0 |
| 3 | npm run typecheck | 0 |
| 4 | npm run check:architecture | 0 |
| 5 | npm run test:architecture | 0 |
| 6 | npm test -- --maxWorkers=2 --reporter=default --reporter=json --outputFile=<delivery>/gate-6-results.json | 0 |
| 7 | npm run build | 0 |

Gates ran sequentially at the exact final head/tree. Gate 6 includes every unit test, with two workers to reduce load; no timeout or assertion was relaxed. Each GREEN commit also passed the full workspace typecheck at its identical staged tree, recorded by indexTree in green1-typecheck.txt and green2-typecheck.txt. Both checks found 0 errors and 0 warnings. The final browser command follows gate 7 and uses --trace off. No standalone bot run or full browser smoke was run on TUF, as the release brief assigns the full browser run to the cloud Tester. The cloud result of 685/685 belongs to the preserved trial, not this release head.

## Existing tests changed

| File and case | Old expectation | New expectation | Approved rule |
|---|---|---|---|
| packages/core/src/lipstick/__tests__/catalog.test.ts, L1.1 numbers | scene.enabled false | true; title follows; all other numbers identical | Decision point 1 and L3.2 |
| packages/simulation/src/__tests__/lipstick-scene-block.test.ts, L2.3 shipped switch | shipped false, no scene | shipped true; isolated catalog explicitly false still opens no scene | Decision point 1 |
| packages/ui/src/__tests__/npc-gift-view.test.ts, C4_V10 | non-shop returns goods [], shelf null | also lipsticks [] | Decision point 1 |

No other existing test changed. The isolated switch-off test mocks only the catalog data; the command dispatcher and scene path remain real. No fixture, golden file, baseline screenshot or pin needs regeneration: none. The new PNGs are review evidence.

## Files against the plan

| Approved extra file | Reason | Alternative without it |
|---|---|---|
| packages/ui/src/scene-text.json | Deferred exact scene copy | Eager text or text embedded in component; approved separate data is retained |
| packages/ui/src/CharacterLifeShell.svelte | One reminder beside the shared End Week control | Cannot meet the approved all-pages reminder in the original L3 list |
| packages/ui/src/__tests__/lipstick-view.test.ts | Unit coverage of lipstick projections | Mix new behavior into an existing suite |
| packages/ui/src/__tests__/scene-view.test.ts | Unit coverage of scene text and actual command availability | Mix new behavior into an existing suite |

All other product files are in the L3 list. The three existing test files are approved separately above. Complete changed-file inventory:

| File | Added | Removed | Kind |
|---|---:|---:|---|
| packages/core/src/data/npc-lipstick.json | 1 | 1 | product |
| packages/core/src/lipstick/__tests__/catalog.test.ts | 2 | 2 | tests |
| packages/simulation/src/__tests__/lipstick-scene-block.test.ts | 16 | 4 | tests |
| packages/ui/src/CharacterLifeCharacters.svelte | 9 | 2 | product |
| packages/ui/src/CharacterLifeShell.svelte | 5 | 1 | product |
| packages/ui/src/DrugStorePanel.svelte | 1 | 0 | product |
| packages/ui/src/LordPrints.svelte | 22 | 0 | product |
| packages/ui/src/NpcBodyMap.svelte | 2 | 0 | product |
| packages/ui/src/NpcGiftPanel.svelte | 5 | 2 | product |
| packages/ui/src/NpcSheet.svelte | 3 | 1 | product |
| packages/ui/src/SceneCard.svelte | 41 | 0 | product |
| packages/ui/src/TileManagement.svelte | 2 | 2 | product |
| packages/ui/src/__tests__/lipstick-view.test.ts | 72 | 0 | tests |
| packages/ui/src/__tests__/npc-gift-view.test.ts | 1 | 1 | tests |
| packages/ui/src/__tests__/scene-view.test.ts | 45 | 0 | tests |
| packages/ui/src/items-view.ts | 15 | 2 | product |
| packages/ui/src/lazy-panel.ts | 3 | 0 | product |
| packages/ui/src/npc-body-map-view.ts | 4 | 0 | product |
| packages/ui/src/npc-descriptions.json | 2 | 1 | product |
| packages/ui/src/npc-gift-view.ts | 10 | 6 | product |
| packages/ui/src/npc-sheet-view.ts | 5 | 1 | product |
| packages/ui/src/scene-text.json | 56 | 0 | product |
| packages/ui/src/scene-view.ts | 30 | 0 | product |
| tests/e2e/lipstick.spec.ts | 174 | 0 | tests |

Changed lines, excluding fixtures: product 235 (216 added, 19 removed); tests 317 (310 added, 7 removed). Total 552, below the 1,500-line review signal.

## Delta from the approved trial

1. Grape shows: Lust +1 a week · Stress +2 a week while her Mind is below 40 · 4 weeks. The threshold comes from NPC_BONDS.arcs.road.lightMax.
2. Shell shows the exact approved reminder on every page and after reload while an unanswered scene is in planning. aria-describedby connects End Week to the line; no new command, disabled condition or dialog was added.
3. Body-map smear colour comes from her stored smeared scene when present, otherwise her worn lipstick. The existing current-week smear condition ends it at End Week. A door scene may retain the prior encounter week; the projection does not mistake that for an expired current-week smear. Another NPC uses her own lipstick.
4. Only the three approved existing test expectations changed; new unit/browser coverage was added for the decisions.
5. LordPrints emits no empty list when prints are absent.

Core/simulation product diff is only scene.enabled false to true. Their full subtrees also include the two approved existing test changes. See core-simulation.diff and refs.json for full diff and subtree hashes; no rule or number changed. changes-vs-trial.diff contains every difference against the trial.

## First download

Method: gzipSync default for index.html plus the JS/CSS it directly loads, after the normal production build. first-download.spec.ts also verifies startup asset loading.

| Measurement | Bytes gzip |
|---|---:|
| Base measured on TUF | 239066 |
| Preserved trial on TUF | 239811 |
| Final release on TUF | 240080 |
| Increase from trial on TUF | 269 |
| Increase on TUF | 1014 |
| Limit | 250000 |
| Remaining | 9920 |

| Initial file | Bytes | Gzip |
|---|---:|---:|
| index.html | 708 | 409 |
| assets/index-C3Vwvvqy.js | 733506 | 233806 |
| assets/index-DoJjWli4.css | 28059 | 5865 |

The brief gives a cloud base of 238,603 B; the same-host comparison above uses the TUF base build and includes HTML. Raw file sizes and SHA256 values are in base-download.json and final-download.json; compressed HTML artifacts are included. SceneCard, LordPrints and their component styles load through lazy-panel.ts only when visible/needed. Scene narrative copy stays in deferred scene-text.json; the existing core npc-lipstick-text.json remains part of the initial download. No build folders are included.

## Review pictures and remaining work

PNG evidence is in pictures/: scene open and answered at 1280, open at 375, End Week reminder at 1280 and 375, gift, Lord prints, and shop. Frames contain no artwork. Colours and prints are named in text; existing panel contrast tokens are retained. Tests cover keyboard focus after Talk/Gift/Order rest/Date, answer-result focus, reload without heading focus theft, Escape retaining the scene, refusal/no-point reasons, stored departed names and mobile overflow.

Questions: 0. Contradictions requiring a new decision: none. HOLD: none. Full cloud browser testing and opening the PR remain with the Orchestrator/Tester.

The auxiliary worktree is retained for this branch and its reproducible build; the trial branch and all older branches are unchanged. No worktree was added or removed; storage reclaimed: 0 B.

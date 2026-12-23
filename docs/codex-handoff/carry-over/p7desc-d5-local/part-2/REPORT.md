# P7-DESC D5 part-2

Status: PART 2 COMPLETE
UTC: 2026-12-23T06:48:03.385Z
Model: gpt-6.1-sol; effort: xhigh; runtime: T3 Code through Codex harness.

Head: bce10e6dbb77e3893feb7c399ecb62361588b2f3
Tree: 4795dfc9ebfd1419c7c0d7b9863bf9f67126c92d
Base: 89fe94f86ff8a074f2e4f21164c1aca559af3141
Base tree: 9b4c46b38304236a1f3019ef24b2f31ea28650c5
Mailbox source: 410a564f8f82f227f2d95b01e58978d50c1baa79
Remote ref: refs/heads/feat/p7desc-d5 = bce10e6dbb77e3893feb7c399ecb62361588b2f3

RED: six expected failing files; 3 failed, 5,363 passed, 5,366 collected, exit 1. Three suites cannot load new modules. Typecheck expected exit 2; no RED build. RED tree including added tests: 83cea4051d57df0c15b4d2df9612d4276aed866d.
GREEN: 5387/5387 in 230 files; exit 0.
Gates 1–7: all seven exit 0 at the committed head.
Smoke: 632/632, CI=1, one worker, retries 0, exit 0.
Focused artifact capture: 2/2 unchanged D5_E10 cases replayed after the full suite to save the body-only raw focus attachments; 1280 px: 24 records, minimum contrast 3.1935518827914526; 1600 px: 24 records, minimum contrast 3.1935518827914526. This is evidence collection, not a failure retry.
First download: 220476 B gzip < 250000 B; D4 219857 B; delta 619 B.

One final feature commit; no RED commit. Product differences from supplied patches: zero. The only extra source changes are two unit tests and one browser test at each desktop width. Final diff: 33 files, 843 insertions, 140 deletions.
Test-fixture repairs: 0. Evidence/packaging-script repairs: 1 (read-only progress observer ENOENT race; see REPAIRS.md). No failed-suite retry. Unit ran at RED, GREEN and mandatory committed-head gate 6; full smoke ran once. No changed limits or timeouts. Raw acceptance logs are included.

# P7-DESC D5 independent patch review

Base: `89fe94f86ff8a074f2e4f21164c1aca559af3141`, tree `9b4c46b38304236a1f3019ef24b2f31ea28650c5`.
Mailbox source: `410a564f8f82f227f2d95b01e58978d50c1baa79`.
Authority: approved plan D5.1–D5.3, specification sections 12–13, and Corrections 6–7. The task-specific one-commit, shared-runner and two-part delivery flow governs this execution.

## Criterion-to-test comparison

| Requirement | Evidence test |
|---|---|
| Thirteen sections in fixed order, stable rendering | `npc-descriptions.test.ts` D5_T01, T04, added T10 |
| Every appearance catalog value fills a one- or two-sentence template | D5_T02; `clean` checks braces, undefined, doubled spaces, sentence limit and punctuation |
| Every wear part and level has at least two distinct variants | D5_T03; added T10 actually renders every part, level and permanent variant, checks exact filled text, stability and sentence count |
| Every scent and outfit state fills templates | D5_T05, T06; added T11 checks all four natural scents, both perfumes, rags/nothing, separate pieces, full casual, work and lewd, and verifies the source session is preserved |
| Two NPCs in the same state have different texts over twenty IDs | D5_T04 requires more than ten distinct outputs over twenty IDs |
| Outfit names actual worn pieces, rags or nothing | D5_T05, core D5_C01, browser D5_E06 and existing observation tests |
| Marks add exactly one sentence only in their region | D5_T07 |
| Figure sizes read approved boundary values and missing measurements | D5_T08 |
| Banned graphic and youth words absent | D5_T09; every JSON template also read manually |
| Player descriptions remain unchanged | Existing exact Player short/long text test in core `describe.test.ts`; NPC override is passed only for NPC views |
| Eight map regions, five with wear and three without | `npc-body-map-view.test.ts` D5_M01; browser D5_E02 |
| Permanent warning counts from worn week 1 | D5_M02; D5_E01 |
| Disabled actions show actual game reasons, each Hospital separately | D5_M04, M05; D5_E05 |
| Map reads and action previews preserve source state | D5_M06; all browser state exports |
| Body tab, empty first map, one hover card, leave closes | D5_E01; migrated sheet and NTR tests |
| Click/Enter pin, focus moves, Escape restores dot, second click releases | D5_E01, E03 |
| Tab reaches eight dots in data order; shape and number distinguish all levels | D5_E02 |
| Tap pins and releases at 375 px | D5_E07; existing 320/375 reflow tests |
| Genital card has neutral Cover image slot; all frames empty | D5_E03; E4B_E01 |
| Details and Back preserve original records and focus | D5_E03; E4B_E01–E04 and REFLOW |
| Ointment updates current card and restores focus after last item vanishes | D5_E04 |
| Every region, ointment and detail reachable without hover; focus rings on every new control | D5_E02–E06 and added D5_E10 at 1280/1600: all eight dots, all three ointments, both perfumes, both Hospital buttons including disabled state, and Open details; existing E09 audits detail navigation |
| Basic set Take off/Put on controls beside inventory slots | Existing `items.spec.ts` D3_E01; `items-view.test.ts` basic-set test |
| Header badges Naked, Braless, Pantieless | D5_M03 checks all combinations; D5_E06 checks integrated header; shared undressedBadges is used by the sheet |
| Weekly effect beside missing pieces | D5_V01; existing basic-set browser flow |
| Shop card weakest condition and scent without clothes | D5_P01; acquisition browser golden card text |
| Named body report rows and household harassment grouping | Existing `report-letters.test.ts` D2_UI01; renderer already groups body rows, so no product change required |
| Old ruleset Casual notice once; re-saved current game has none | D5_L01 (legacy and record stores, versions 14–18); D5_E08 title/in-game imports and re-save |
| First download below 250,000 B gzip; lazy sheet assets | Existing `first-download.spec.ts`, full smoke, separate raw size measurement after push |

## Step 0: existing tests changed

| Files and base locations | Before → after | Authority |
|---|---|---|
| `npc-sheet.spec.ts:9`, `npc-bonds.spec.ts:131`, `npc-actions.spec.ts:119`, `npc-ntr.spec.ts:10`, `character-life-navigation.helpers.ts:137` | Body history → Body | Spec 13 |
| `npc-ntr.helpers.ts`, `npc-ntr.spec.ts` E4B_E01/E05/REFLOW | Grid → map; dot pins card; card opens unchanged details; Back to map; tier/count asserted in details | Spec 13 |
| `acquisition.spec.ts:90–98,119`, `acquisition-view.test.ts:9` | One new condition/scent line; other pinned values unchanged | D5.3 |
| `character-life.spec.ts:259`, `character-life-observation.test.ts:136,254,264` | Actual rags replace job-derived imaginary outfit | Spec 12 |
| `npc-care-command.test.ts` D4_S08 | Three new level-2-first Hospital rows below 2,000 Herbs; full/idle checks select supplied Hospital | TASK-33 and Correction 6 |
| `describe.test.ts`, `items-view.test.ts`, `v18-load.test.ts` | Add D5_C01, D5_V01 and D5_L01 | D5.1/D5.3; existing expected rules unchanged |

Supplied total: 33 paths, 925 changed lines. Added tests remain in the two already-listed new test files. No product, approved number, rule, limit, save key, dependency, timeout, CI or workflow change beyond the supplied patch.

## Critical reading

Both complete patches and all 118 JSON lines were read. Templates describe adult condition only, contain no act and keep all image frames empty. Seeded text selection has its own fixed id/section stream. `careActions` asks the existing dispatcher, whose care command clones the session; UI effects dispatch commands. WeakSet bookkeeping for the upgrade notice is outside the save. Actual clothing naming is also supplied to the observation adapter, preserving the browser comparison. The three approved additional product paths are TileManagement.svelte, items-view.ts and character-life-observation.ts.

The graph generation was `2026-12-22T14:38:43Z`; changed dispatcher metadata, missing new modules and excluded test subtrees were read directly. No exhaustive claim relies on graph absence.

## Differences from supplied patches

1. D5_T10: fill the gap between checking variant-array length and proving each wear-part variant renders correctly.
2. D5_T11: fill missing sentence/placeholder checks for every scent and outfit state, and prove rendering does not mutate the session.
3. D5_E10, two desktop sizes: fill the focus coverage gap for the three mark-only dots and all new care controls. Existing E09 covers the five original wear dots and detail navigation.

Product differences: zero. Test-fixture repairs: zero. After the push, one read-only progress observer repair was used; see REPAIRS.md. The full smoke was not restarted.

## Retained environments

| Environment | Retained for |
|---|---|
| `C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p7e-e4b` | Reused D4 environment; now the tested D5 branch and its review |
| `D:/Thong_Tin/Build-Settlement` (also reached through the supplied Desktop path) | Existing main checkout with unrelated `docs/worktree-storage-rules` work |
| `C:/Users/ADMIN/.t3/worktrees/Build-Settlement/feat-city-navigation-windows` | Existing unrelated `feat/goods-stock-buffer` work |

No environment was created or removed. Reclaimed storage: 0 B.

## Final measurement evidence

The first full CI=1 smoke completed 632/632 with exit 0 at the committed head. The list reporter does not retain body-only attachments, so the two unchanged D5_E10 cases were replayed once with an evidence reporter to persist their arrays. Both passed: 24 records at 1280 px and 24 at 1600 px; minimum focus contrast 3.1935518827914526 in each. This was initial raw evidence collection, not a failed-test retry or a fixture/script repair. No source, assertion, timeout, worker or runner changed.

First-download measurement at that head: 220,476 B gzip, cap 250,000 B; same method as the existing first-download test. Raw per-file byte sizes, production index HTML, scripts and browser metrics are included in Part 2.


## Delivery and retention

Part 1: C:/Users/ADMIN/.t3/local-drafts/p7desc-d5/part-1/
Part 2: C:/Users/ADMIN/.t3/local-drafts/p7desc-d5/part-2/
Worktree retained: C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p7e-e4b on feat/p7desc-d5, for the Orchestrator's review. Other worktrees untouched. Storage reclaimed: 0 B. No PR or merge.
Selected body-map/focus/contrast artifacts: 20. Full raw browser outputs retained locally at C:/Users/ADMIN/.t3/local-drafts/p7desc-d5-smoke-artifacts/. No trace archive included.

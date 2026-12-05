# R-033 Builder delivery — completed

Date: 2026-12-05 UTC. Local tester: Builder (Codex). Branch: perf/r033-first-download. PR not opened under this brief; Claude owns subsequent Tester measurements, sleep check, independent review, PR and git evidence preparation before G5.

- Tested and pushed HEAD: 5ea6aa064fecab2616e6bf2aacf7060798983997
- Tested tree: d57faa1308a4d0c672d42d04d73f47074a90eb5a
- Base: c840dd6ac433c7ee9969a8adaa0b061c8beab8c3
- Fix commit: 5ea6aa064fecab2616e6bf2aacf7060798983997, on top of 4f841ed9f17dcd45dbc551f73c477cb502281fa3
- Gates → full smoke → regular push completed at the same HEAD. Remote SHA verified in runner/push.txt.

## Authority and owner decisions

Owner (Tân), verbatim, 2026-12-04: "R-033 code-split"; "Lần tải đầu"; "Cách A"; "Duyệt thiết kế"; "Duyệt G1" (including D6). Release decisions, verbatim: "Duyệt sửa 1 dòng"; "Duyệt, làm tiếp"; "Cách A". Owner, verbatim, 2026-12-05, Correction 2: "Cách A".

Binding initial WP: docs/superpowers/plans/2026-12-04-r033-first-download.md at docs/r033-code-split 53f7b0252e6a57c808b95ca2377a5507091acd1f. Correction 1: 6bcce7c6ddda2a89a5a36004353499045a1f4c16. Correction 2: c08a42310451b5b4222bdb14f80235e3b4e98db4; local copy SHA-256 201bdb797a9e0f2ccc2dafe3a4af30ecacfecbd546d13683f2054d44d1cf7eae, verified before implementation. Shared runner SHA-256 e6bbf3954d698480fd44ca10549f310d6f2f1ef71ccafd539f7176792b5df4f9 verified unchanged. No runner, runner config, helper script, dependency or line-ending setting was edited.

## Final scope and Step 0

Original Step 0: 11 components, 13 importing sites, no parent bind: or bind:this; all import/mount lines and conditions are in [step0/sites.json](step0/sites.json). Owner corrections retain 9 lazy components at 10 sites: SoloWeekReport, MansionPanel, MarketPanel, WorkshopPanel (2 sites), NpcSheet, EquipmentView, RolePicker, CharacterCreation and CityFallen. OptionsDialog (2 sites) and AcquisitionPanel stay static. Report content retains the D3 seen flag. D6 remains approved and unchanged by Correction 2.

Correction 2 changed exactly InsideCity.svelte and lazy-panel.ts (3 insertions, 3 deletions); AcquisitionPanel lines in InsideCity match origin/main. Both new committed blobs have 0 CR bytes. Previous changed blobs had also been checked for 0 CR bytes. Credential-pattern scan clear across all changed committed files. Total diff vs origin/main: 13 files, 241 insertions, 22 deletions; raw output in runner/delivery-stat-r4.txt.

## Results

| Check | Result | Evidence |
|---|---|---|
| Task 1 RED | Expected missing-module failure; command 1, runner 0 | task1/red.txt |
| Accepted Task 2 RED | 4 failed, 1 passed; test 2 passed; test 1 Received 205838 | task2/red.txt |
| Targeted GREEN-r4 | 83 passed, 0 failed; acquisition focus at 1280 and 1600 passed | task2/green.txt |
| UI unit-r4 | 793 passed / 40 files, exit 0 | runner/t2-unit-r4.txt |
| Gates 1–7 | Each command exit 0; architecture 154 passed; full unit 3719 / 179 files | runner/gates-r4.txt |
| Quiet checks | Both passed on round 1; ports free | runner/quiet-gates-r4.txt; runner/quiet-smoke-r4.txt |
| Full smoke, CI=1 | 474 passed, 0 failed, 40.1m, exit 0; clean at same HEAD afterward | runner/smoke-r4.txt |
| Push | Regular push exit 0; ls-remote exit 0; remote equals tested HEAD | runner/push.txt |

All 50 runner phases, with each command exit, are summarized in [runner-exits.json](runner-exits.json). Raw runner logs retain full output, commands, UTC times, HEAD and tree. Historical failed runs are retained and explained in [test-summary.md](test-summary.md), [task-notes.md](task-notes.md) and [README-history-before-completion.md](README-history-before-completion.md). HOLD-1.txt through HOLD-4.txt and raw failure traces/context remain preserved. No current HOLD.txt exists after the owner release and successful runs.

## Test 1 first download from t2-green-r4

| File | gzipSync default bytes |
|---|---:|
| assets/index-62LtLq2U.js | 171033 |
| assets/index-77hfIeQI.css | 5602 |
| Total | **176635** |

Test 1 passed the unchanged < 200000 B budget. Source measurement script: approved tests/e2e/first-download.spec.ts v2, preserved at red/first-download.v2.spec.ts; SHA-256 4cd0b79e35884069e32618597e63ac7bc29bd5a650c92be8b2e31a4011afae7b. The prescribed list reporter omits successful annotations, so [task2/first-download-r4.json](task2/first-download-r4.json) records the D1 arithmetic and asset hashes from the same build; [task2/build-index-r4.html](task2/build-index-r4.html) is the raw artifact. All five first-download cases passed again during exact-head smoke-r4. Bundle delta and measurements beyond test 1 remain Claude's task.

## Retained environment and evidence

Assigned worktree C:/Users/Admin/.t3/worktrees/Build-Settlement/qa-g6-closeout-01 retained with all three implementation commits and build/test outputs for handoff. No worktree or clone created or removed. No cleanup performed; storage reclaimed by cleanup: 0 bytes. perf/r026-end-week was not modified.

This is local Builder delivery evidence. Before G5, Claude imports exact-head evidence and independent review verdicts into the WP docs branch under docs/verification/r033-pr<N>/ per AGENTS.md §6. No claim of independent review, PR CI or merge is made here.

All text evidence is UTF-8. SHA256SUMS.txt uses LF and covers every regular file in this delivery folder except itself, including historical logs and raw artifacts.

## Release 5 — WP Correction 3 after Astra round 1

Owner (Tân), verbatim, 2026-12-05: "Cách A"; "Cách A1". Binding WP Correction 3 at docs/r033-code-split d35f48701597f6a645a22588c60af52868ae25fc; local SHA-256 258353a3072c81190793bd14e6e361c607e889326265ecb81c4269d690791716 verified. Source patch SHA-256 b92d76415801846bd13fab0b09e4db2cdcf13e40c9674a22c64852a6d93d73b1 verified and applied through shared runner. c3-main-diff output empty: TileManagement.svelte and CharacterLifeApp.svelte match origin/main. Only their approved restoration and three loader export removals were applied. Copied approved first-download spec v4; source and destination SHA-256 98efef2f39e281b8c9515969522478c6af8b4f64ea64d5e25d9cb893252d1ca9. No other source/test edits. D2 now 6 components: MansionPanel, MarketPanel, WorkshopPanel, NpcSheet, EquipmentView, RolePicker. D3 withdrawn. Report, Character Creation and City Fallen stay static so a failed chunk cannot trap the player. Astra round 1 FAIL at 5ea6aa0 and Claude dry-run c3-red/c3-green are recorded in Correction 3; no independent PASS is claimed. Existing logs preserved.

Release 5 commit: 1b2c5bda39ae3a4a9bb41be84099e2da90c071e9; tree 7ce69163974a4f6d433620a7a770d301f07d965d. Exactly 4 approved files changed (25 insertions, 30 deletions); all 4 blobs 0 CR bytes; restored screens byte-equal origin/main; v4 committed hash verified; credential-pattern scan clear. UI unit-r5 793/793 in 40 files. Diff vs origin/main: 11 files, 230 insertions, 16 deletions. quiet-gates-r5 passed round 4 after three busy CPU samples, with mean 1.6%, max 5%, ports free. gates-r5 all seven commands exit 0 at this exact HEAD/tree: architecture tests 154/154; full units 3719/3719 in 179 files; final build passed; worktree clean at end. Full smoke and push pending.

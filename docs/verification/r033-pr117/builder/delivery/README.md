# R-033 Builder Release 5 delivery — completed

Date: 2026-12-05 UTC. Local tester: Builder (Codex). Branch: perf/r033-first-download. Builder checks and regular push are complete; Claude owns subsequent Tester measurements, sleep check, independent review refresh, PR and evidence in git before G5.

- Tested and pushed HEAD: 1b2c5bda39ae3a4a9bb41be84099e2da90c071e9
- Tested tree: 7ce69163974a4f6d433620a7a770d301f07d965d
- Base: c840dd6ac433c7ee9969a8adaa0b061c8beab8c3
- New fix is a commit on top of 5ea6aa064fecab2616e6bf2aacf7060798983997.
- Gates → full smoke → regular push completed at this same HEAD. Remote SHA was verified at 2026-12-05T04:00:15.826Z in runner/push-r5.txt.

## Authority and owner decisions

Owner (Tân), verbatim, 2026-12-04: "R-033 code-split"; "Lần tải đầu"; "Cách A"; "Duyệt thiết kế"; "Duyệt G1" (including D6). Earlier releases, verbatim: "Duyệt sửa 1 dòng"; "Duyệt, làm tiếp"; "Cách A". Owner, verbatim, 2026-12-05: "Cách A" (Correction 2); "Cách A" and "Cách A1" (Correction 3).

Binding initial WP: docs/superpowers/plans/2026-12-04-r033-first-download.md at 53f7b0252e6a57c808b95ca2377a5507091acd1f on docs/r033-code-split. Latest Correction 3: d35f48701597f6a645a22588c60af52868ae25fc; local WP SHA-256 258353a3072c81190793bd14e6e361c607e889326265ecb81c4269d690791716. Approved code patch SHA-256 b92d76415801846bd13fab0b09e4db2cdcf13e40c9674a22c64852a6d93d73b1. Shared runner SHA-256 e6bbf3954d698480fd44ca10549f310d6f2f1ef71ccafd539f7176792b5df4f9. All were verified before implementation; no runner/config/helper script/dependency or line-ending setting was edited.

Astra round 1 at 5ea6aa0 was FAIL. Correction 3 addresses that approved scope; this delivery does not claim a new independent PASS. The correction and Claude dry-run evidence remain in red/ and the owner's WP.

## Final scope and Step 0

Original Step 0 PASS: 11 components, 13 import sites; no parent bind: or bind:this. Original lines, conditions and bindings remain in [step0/sites.json](step0/sites.json). After owner Corrections 1–3, D2 is six panels at seven sites: MansionPanel, MarketPanel, WorkshopPanel (two sites), NpcSheet, EquipmentView and RolePicker. OptionsDialog, AcquisitionPanel, SoloWeekReport, CharacterCreation and CityFallen remain static. D3 is withdrawn; the Report mounts as on main. D6 is retained.

Release 5 changed exactly CharacterLifeApp.svelte, TileManagement.svelte, lazy-panel.ts and first-download.spec.ts: 25 insertions and 30 deletions. Both restored screens are byte-identical to origin/main. All four new committed blobs have 0 CR bytes; v4 source, copied file and committed blob SHA-256 match 98efef2f39e281b8c9515969522478c6af8b4f64ea64d5e25d9cb893252d1ca9. Credential-pattern scan clear across all changed committed files. Overall diff vs origin/main: 11 files, 230 insertions, 16 deletions (runner/delivery-stat-r5.txt).

## Results

| Check | Result | Evidence |
|---|---|---|
| Task 1 RED | Expected missing-module failure; command 1, runner 0 | task1/red.txt |
| Original accepted Task 2 RED | 4 failed, 1 passed; test 2 passed; test 1 Received 205838 | task2/red.txt |
| Claude v4 RED dry-run | 1 failed, 3 passed at 5ea6aa0; not rerun by Builder | red/c3-red.txt |
| GREEN-r5, seven files | 84 passed, 0 failed | task2/green-r5.txt |
| UI unit-r5 | 793 passed / 40 files, exit 0 | runner/t2-unit-r5.txt |
| Gates 1–7 at committed HEAD | Each command exit 0; architecture 154 passed; full unit 3719 / 179 files | runner/gates-r5.txt |
| Quiet waits | Gates round 4; smoke round 2; valid sampling commands all exit 0 | runner/quiet-gates-r5.txt; runner/quiet-smoke-r5.txt |
| Full smoke, CI=1 | 473 passed, 0 failed, 40.1m; same HEAD and clean afterward | runner/smoke-r5.txt |
| Push | Regular push 0; ls-remote 0; remote equals tested HEAD | runner/push-r5.txt |

All 65 runner phases and every command exit, including historical failures, are recorded in [runner-exits.json](runner-exits.json). Raw logs retain full outputs, UTC times, HEAD and tree. Original aliases such as task2/green.txt remain unchanged for audit; the current GREEN is task2/green-r5.txt. Previous README and summary are preserved in README-history-before-release5-completion.md and test-summary-through-r4.md; earlier historical snapshots also remain. See [test-summary.md](test-summary.md) and [task-notes.md](task-notes.md) for releases and rerun reasons. All HOLD records and failed-run traces/context are retained.

## Test 1 first download from t2-green-r5

| File | gzipSync default bytes |
|---|---:|
| assets/index-CpXir2hx.js | 182646 |
| assets/index-DHDjUTPV.css | 6674 |
| Total | **189320** |

Test 1 passed the unchanged < 200000 B budget. Measurement script: approved first-download spec v4 in red/first-download.v4.spec.ts. The prescribed list reporter omits successful annotations, so [task2/first-download-r5.json](task2/first-download-r5.json) records D1 arithmetic and hashes from the same build used by t2-green-r5; [task2/build-index-r5.html](task2/build-index-r5.html) is the raw artifact. All four v4 cases passed again during exact-head smoke-r5. They check six separate panel files excluded from the first download and start-up requests, absence of separate critical-screen files, open-time loading, one logged failure and real End Week / Plan next week progress. Measurements beyond test 1 remain Claude's task.

## Retained environment and next stage

Assigned worktree C:/Users/Admin/.t3/worktrees/Build-Settlement/qa-g6-closeout-01 retained with all four implementation commits and outputs for Tester/reviewer handoff. No worktree or clone created or removed; no cleanup performed; storage reclaimed by cleanup 0 bytes. perf/r026-end-week was not modified.

This is local Builder evidence, not a G5 submission. Claude prepares exact-head evidence and independent verdicts on the WP docs branch under docs/verification/r033-pr<N>/ before G5. No PR CI, independent approval or merge is claimed here.

All text is UTF-8. SHA256SUMS.txt uses LF and covers every regular file under this delivery folder except itself, including raw artifacts and historical logs.

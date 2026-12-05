# R-033 Builder handoff — HOLD at full smoke

Date: 2026-12-04 UTC. Builder: Codex. PR not opened under the brief.

Tested HEAD: 4f841ed9f17dcd45dbc551f73c477cb502281fa3. Tested tree: 261a227d1b2cb0e23a76a450f62ed64940b55d7d. Base: c840dd6ac433c7ee9969a8adaa0b061c8beab8c3. Branch: perf/r033-first-download.

Owner (Tân), verbatim, 2026-12-04: "R-033 code-split"; "Lần tải đầu"; "Cách A"; "Duyệt thiết kế"; "Duyệt G1". Release decisions, verbatim: "Duyệt sửa 1 dòng"; "Duyệt, làm tiếp"; "Cách A". Correction 1: docs/r033-code-split 6bcce7c6ddda2a89a5a36004353499045a1f4c16; local WP SHA-256 6f25197e788f27b0698a575283cec3f726eaaf5f224236bac3393f601abae47d.

| Check | Result |
|---|---|
| Step 0 | Original 11 components / 13 sites, no parent binding; Correction 1 retains 10 lazy components / 11 sites and makes both Options sites static |
| Task 1 RED | Expected missing-module exit 1; runner exit 0 |
| Accepted Task 2 RED | 4 failed, 1 passed; test 2 passed; test 1 Received 205838 |
| Task 2 GREEN-r3 | 77 passed, exit 0 |
| Task 2 UI unit-r3 | 793 passed / 40 files, exit 0 |
| Gates 1–7 | All exit 0; architecture tests 154 passed; full unit suite 3719 passed / 179 files |
| Quiet gates / quiet smoke | Both passed on round 1 |
| Full CI=1 smoke | HOLD: 472 passed, 2 failed, exit 1, 39.4m |
| Push | Not run after smoke HOLD |

First-download script: approved tests/e2e/first-download.spec.ts v2 (copy in red/first-download.v2.spec.ts); source, copied file and committed blob SHA-256 4cd0b79e35884069e32618597e63ac7bc29bd5a650c92be8b2e31a4011afae7b. GREEN-r3 D1 total: **173779 B gzip**, files assets/index-DEQwVydk.js (168321) and assets/index-ju48aOfv.css (5458). Same-build D1 arithmetic is in task2/first-download-r3.json, raw index in task2/build-index-r3.html; the prescribed list reporter omits successful annotations.

All 13 changed committed blobs have 0 CR bytes; credential-pattern scan clear; diff vs origin/main is 13 files, 243 insertions, 24 deletions. Runner command outputs, exits, times, head and tree are retained in runner/*.txt. runner-exits.json summarizes every runner phase and each command exit. No runner/config/script file modified; no line-ending setting changed.


## HOLD — full smoke

At tested HEAD 4f841ed9f17dcd45dbc551f73c477cb502281fa3, tree 261a227d1b2cb0e23a76a450f62ed64940b55d7d, full CI=1 smoke exited 1: 472 passed, 2 failed (474 total, 39.4m). Both failures: acquisition.spec.ts:26, acquisition panels, keyboard bids and real report rows at 1280px and 1600px. Assertion acquisition.spec.ts:33 expected the Guild acquisitions heading to be focused after keyActivate; it was inactive, timeout 5000ms. Full output in runner/smoke.txt; raw error contexts and traces copied to smoke/. Runner generated runner/HOLD.txt at 2026-12-04T16:18:17.673Z. Stopped immediately: no further command, test, fix or push. Gates 1–7 had all passed at the same head (architecture 154/154; unit 3719/3719). Task 2 GREEN-r3 77/77 and UI unit-r3 793/793 had passed. Test 1 GREEN-r3 first download 173779 B from assets/index-DEQwVydk.js (168321) and assets/index-ju48aOfv.css (5458).

Assigned worktree retained with both commits and build/test artifacts for owner review; no new environment created or cleanup performed; storage reclaimed 0 bytes. Claude owns subsequent Tester measurements, sleep check, independent review and PR. Local evidence is not a G5 submission; later git evidence belongs on the WP docs branch under AGENTS.md §6.

## Historical evidence and releases

# R-033 Builder evidence

Owner (Tân), verbatim, 2026-12-04: "R-033 code-split"; "Lần tải đầu"; "Cách A"; "Duyệt thiết kế"; "Duyệt G1" (G1 includes the D6 test edit).

Binding WP: docs/superpowers/plans/2026-12-04-r033-first-download.md at 53f7b0252e6a57c808b95ca2377a5507091acd1f. Local SHA-256: 53fa008f78302a7e234e5acad7d2c7400a5ef1335847afbde57730c04822feab.

Shared runner verified: e6bbf3954d698480fd44ca10549f310d6f2f1ef71ccafd539f7176792b5df4f9. Logs in runner/. Step 0 in step0/sites.json. Laptop power/lid/keep-awake preconditions supplied by owner brief.

## Current result: HOLD

HOLD release 1: owner (Tân), verbatim, 2026-12-04: "Duyệt sửa 1 dòng". One-line test double fix approved; original failure retained in runner/HOLD-1.txt and t1-typecheck.txt.

Task 1 committed HEAD: 06515d0b6b46ade4885dbe998b7eb4439bb6b1a6; tree: 8dc99f8313df1cf4657b1d9b4332521f327e3e8c. UI rerun: 793 tests / 40 files passed; workspace typecheck: 0 errors, 0 warnings; committed blobs: 0 CR bytes.

Task 2 RED baseline mismatch: required test 1 Received 205794; actual Received 205838. Totals: 4 failed, 1 passed; test 2 passed. Runner exit 0 because RED command exit was 1. No further attempt.

Step 0 PASS: 11 components, 13 imports, no parent bindings. Task 2 spec source/destination SHA-256 verified c93f2032bbdf7c1b803743cf6b8ba6f1809d7403ec3e12dd5fddb3f8d246227b. No Task 2 GREEN measurement, full smoke, gates or push performed.

All runner output remains under runner/. This is local Builder handoff evidence; Claude owns later docs-branch evidence and PR creation. No post-HOLD commands were executed.

## HOLD release 2

Owner (Tân), verbatim, 2026-12-04: "Duyệt, làm tiếp". Claude retained the second HOLD as runner/HOLD-2.txt. Accepted Task 2 RED baseline: 4 failed, 1 passed; test 2 passed; test 1 Received 205838. Claude confirmed the +44 B versus main comes from the approved D5 catalog line in index-*.js; LazyPanel is not bundled yet. No code change made for this release. Continue with D2/D3, D6 and the original remaining sequence.

## HOLD at t2-green

Runner t2-typecheck: exit 0, 0 errors/warnings; t2-lint: exit 0; t2-build: exit 0. t2-green: exit 1; 76 passed, 1 failed (77 total, 3.3m). Failed case: error-log.spec.ts weekly throw dispatcher failure never records or renders arbitrary error data; 60000ms timeout in go(page, reports), Options dialog intercepted click on #life-nav-report. All 5 first-download cases passed; error-log 10/11; title 36/36; mansion-rooms 15/15; mansion-furniture 10/10.

Test 1 same-build D1 gzip: 171650 B; files: assets/index-Dpu9cF1C.js, assets/index-HRsJDfyM.css. Exact arithmetic and asset hashes in task2/first-download.json; raw index.html and failure trace/context preserved. No further test or command run after HOLD. No implementation fix attempted. Task 2 edits uncommitted; committed HEAD remains 06515d0b6b46ade4885dbe998b7eb4439bb6b1a6 (tree 8dc99f8313df1cf4657b1d9b4332521f327e3e8c). t2-unit, commit:t2, quiet gates, gates, quiet smoke, smoke and push not run.

## HOLD release 3 — WP Correction 1

Owner (Tân), verbatim, 2026-12-04: "Cách A". Binding correction at docs/r033-code-split 6bcce7c6ddda2a89a5a36004353499045a1f4c16; local WP SHA-256 6f25197e788f27b0698a575283cec3f726eaaf5f224236bac3393f601abae47d verified. Claude retained HOLD-3.txt. OptionsDialog remains static: CharacterLifeShell.svelte and TitleScreen.svelte restored to HEAD; each git diff HEAD is empty (runner logs r3-shell-diff and r3-title-diff). Deleted only OptionsDialog loader export from lazy-panel.ts. Copied approved first-download v2, source and destination SHA-256 4cd0b79e35884069e32618597e63ac7bc29bd5a650c92be8b2e31a4011afae7b. Other 10 D2 components, Report seen flag and D6 retained. Original logs preserved.

## HOLD release 4 — WP Correction 2

Owner (Tân), verbatim, 2026-12-05: "Cách A". Binding correction at docs/r033-code-split c08a42310451b5b4222bdb14f80235e3b4e98db4; local WP SHA-256 201bdb797a9e0f2ccc2dafe3a4af30ecacfecbd546d13683f2054d44d1cf7eae verified. Shared runner SHA-256 verified unchanged. Claude retained HOLD-4.txt; prior logs preserved. Started clean at 4f841ed9f17dcd45dbc551f73c477cb502281fa3. Correction restores static AcquisitionPanel import and direct mount inside its existing key in InsideCity.svelte, and deletes only its loader export in lazy-panel.ts. All other code and tests unchanged; remaining D2 list is 9 components, with OptionsDialog and AcquisitionPanel static. New commit required on top of 4f841ed after the r4 checks.

## Correction 2 execution progress

Fix commit 5ea6aa064fecab2616e6bf2aacf7060798983997; tree d57faa1308a4d0c672d42d04d73f47074a90eb5a. Only the two approved files changed. GREEN-r4 83/83; UI unit-r4 793/793; gates-r4 all 7 exits 0 (full unit 3719/3719, architecture 154/154). Both new blobs 0 CR bytes. Test 1 GREEN-r4 D1 gzip 176635 B: assets/index-62LtLq2U.js 171033 B, assets/index-77hfIeQI.css 5602 B. Full smoke and push pending.

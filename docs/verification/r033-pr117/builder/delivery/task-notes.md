# SDD ledger — plan: docs/superpowers/plans/2026-12-04-r033-first-download.md

Ruling: use the mandated external delivery folder for the ledger, and execute only the supplied runner — the brief overrides skill workspace scripts. Claude owns Tester measurement and final review.

Pre-flight: Task 1 produces PanelLoader constants and a prop-forwarding LazyPanel consumed by Task 2; D4 matches both. No interface conflict.

Step 0: PASS; 11 components, 13 importing sites, no binding, D3 exceptions only. Node v24.19.0; npm ci exit 0 (esbuild allow-scripts warning recorded). Base clean c840dd6.

Task 1: in progress. Tests catch repeated loads after success, caching of failed attempts/missing logging, and duplicate pending attempts. Mocked errorLog.record side effects: store updates/localStorage/timers; tests verify only the loader logging contract.

## HOLD release 1 — AGENTS.md §4 iteration 1 of 2

Owner (Tân), verbatim, 2026-12-04: "Duyệt sửa 1 dòng". Claude retained HOLD.txt as runner/HOLD-1.txt. Original logs preserved. Approved one-line fix at lazy-panel.test.ts:8:

```diff
-const Fake: Component = () => {};
+const Fake: Component = () => ({});
```

No other implementation line changed for this release. Re-run labels: t1-green-rerun and t1-typecheck-rerun.

Task 1: complete at 06515d0b6b46ade4885dbe998b7eb4439bb6b1a6 (tree 8dc99f8313df1cf4657b1d9b4332521f327e3e8c). UI 793/793; workspace typecheck 0 errors/warnings; all four committed blobs 0 CR bytes. Original failed typecheck retained; approved reruns both exit 0.

Task 2: in progress. Approved first-download spec copied unchanged; source and destination SHA-256 both c93f2032bbdf7c1b803743cf6b8ba6f1809d7403ec3e12dd5fddb3f8d246227b.

Task 2: HOLD at required RED output check. Task 2 RED baseline mismatch: required test 1 Received 205794; actual Received 205838. Totals: 4 failed, 1 passed; test 2 passed. Runner exit 0 because RED command exit was 1. No further attempt.

No D2/D3 mount-site changes or D6 test edits made. No Task 2 commit, gates, full smoke or push. Only first-download.spec.ts remains added after Task 1 commit. No runner or config modified.

## HOLD release 2

Owner (Tân), verbatim, 2026-12-04: "Duyệt, làm tiếp". Claude retained the second HOLD as runner/HOLD-2.txt. Accepted Task 2 RED baseline: 4 failed, 1 passed; test 2 passed; test 1 Received 205838. Claude confirmed the +44 B versus main comes from the approved D5 catalog line in index-*.js; LazyPanel is not bundled yet. No code change made for this release. Continue with D2/D3, D6 and the original remaining sequence.

D2/D3 implementation: replaced all 13 imports at the nine approved parent files with shared loader constants and LazyPanel. Existing props, callbacks, conditions and keys retained; RolePicker callback explicitly retains MansionRole | null typing. Report and both Options sites use monotonic seen flags. D6 implementation: JS files with zero dispatcher matches pass through unchanged, nonzero matches retain the per-file assertion, and each affected test asserts exactly one patched file before checking the Options panel. Existing other assertions retained. Diff reviewed in runner/t2-diff-review.txt.

## HOLD at t2-green

Runner t2-typecheck: exit 0, 0 errors/warnings; t2-lint: exit 0; t2-build: exit 0. t2-green: exit 1; 76 passed, 1 failed (77 total, 3.3m). Failed case: error-log.spec.ts weekly throw dispatcher failure never records or renders arbitrary error data; 60000ms timeout in go(page, reports), Options dialog intercepted click on #life-nav-report. All 5 first-download cases passed; error-log 10/11; title 36/36; mansion-rooms 15/15; mansion-furniture 10/10.

Test 1 same-build D1 gzip: 171650 B; files: assets/index-Dpu9cF1C.js, assets/index-HRsJDfyM.css. Exact arithmetic and asset hashes in task2/first-download.json; raw index.html and failure trace/context preserved. No further test or command run after HOLD. No implementation fix attempted. Task 2 edits uncommitted; committed HEAD remains 06515d0b6b46ade4885dbe998b7eb4439bb6b1a6 (tree 8dc99f8313df1cf4657b1d9b4332521f327e3e8c). t2-unit, commit:t2, quiet gates, gates, quiet smoke, smoke and push not run.

## HOLD release 3 — WP Correction 1

Owner (Tân), verbatim, 2026-12-04: "Cách A". Binding correction at docs/r033-code-split 6bcce7c6ddda2a89a5a36004353499045a1f4c16; local WP SHA-256 6f25197e788f27b0698a575283cec3f726eaaf5f224236bac3393f601abae47d verified. Claude retained HOLD-3.txt. OptionsDialog remains static: CharacterLifeShell.svelte and TitleScreen.svelte restored to HEAD; each git diff HEAD is empty (runner logs r3-shell-diff and r3-title-diff). Deleted only OptionsDialog loader export from lazy-panel.ts. Copied approved first-download v2, source and destination SHA-256 4cd0b79e35884069e32618597e63ac7bc29bd5a650c92be8b2e31a4011afae7b. Other 10 D2 components, Report seen flag and D6 retained. Original logs preserved.

Correction 1 GREEN: t2-typecheck-r3 exit 0 (0 errors/warnings), t2-lint-r3 exit 0, t2-build-r3 exit 0, t2-green-r3 exit 0: 77/77 cases passed, including all 5 first-download tests and the previous weekly throw timeout case. Same-build test 1 D1 total: 173779 B gzip; assets/index-DEQwVydk.js 168321 B and assets/index-ju48aOfv.css 5458 B. Raw D1 evidence: task2/first-download-r3.json and build-index-r3.html; full GREEN copied to task2/green-r3.txt.

Task 2: complete at 4f841ed9f17dcd45dbc551f73c477cb502281fa3 (tree 261a227d1b2cb0e23a76a450f62ed64940b55d7d). UI unit-r3: 793/793 across 40 files. Commit allowlist check passed; all 13 changed committed blobs have 0 CR bytes; approved v2 blob SHA matches; credential-pattern scan clear. Worktree clean after commit. Diff vs origin/main: 13 files, 243 insertions, 24 deletions. Quiet-gates passed round 1: mean CPU 4.4%, max 9%, ports free. Gates 1–6 exit 0; architecture tests 154/154; full unit suite 3719/3719 across 179 files. Gate 7 build in progress.

Task 3: gates 1–7 all exit 0 at 4f841ed9f17dcd45dbc551f73c477cb502281fa3 / tree 261a227d1b2cb0e23a76a450f62ed64940b55d7d. Final clean-head check passed. Quiet-smoke passed round 1: CPU mean 2.0%, max 6%, no listeners. Full CI=1 smoke started 2026-12-04T15:38:48Z; push pending its result.

## HOLD — full smoke

At tested HEAD 4f841ed9f17dcd45dbc551f73c477cb502281fa3, tree 261a227d1b2cb0e23a76a450f62ed64940b55d7d, full CI=1 smoke exited 1: 472 passed, 2 failed (474 total, 39.4m). Both failures: acquisition.spec.ts:26, acquisition panels, keyboard bids and real report rows at 1280px and 1600px. Assertion acquisition.spec.ts:33 expected the Guild acquisitions heading to be focused after keyActivate; it was inactive, timeout 5000ms. Full output in runner/smoke.txt; raw error contexts and traces copied to smoke/. Runner generated runner/HOLD.txt at 2026-12-04T16:18:17.673Z. Stopped immediately: no further command, test, fix or push. Gates 1–7 had all passed at the same head (architecture 154/154; unit 3719/3719). Task 2 GREEN-r3 77/77 and UI unit-r3 793/793 had passed. Test 1 GREEN-r3 first download 173779 B from assets/index-DEQwVydk.js (168321) and assets/index-ju48aOfv.css (5458).

## HOLD release 4 — WP Correction 2

Owner (Tân), verbatim, 2026-12-05: "Cách A". Binding correction at docs/r033-code-split c08a42310451b5b4222bdb14f80235e3b4e98db4; local WP SHA-256 201bdb797a9e0f2ccc2dafe3a4af30ecacfecbd546d13683f2054d44d1cf7eae verified. Shared runner SHA-256 verified unchanged. Claude retained HOLD-4.txt; prior logs preserved. Started clean at 4f841ed9f17dcd45dbc551f73c477cb502281fa3. Correction restores static AcquisitionPanel import and direct mount inside its existing key in InsideCity.svelte, and deletes only its loader export in lazy-panel.ts. All other code and tests unchanged; remaining D2 list is 9 components, with OptionsDialog and AcquisitionPanel static. New commit required on top of 4f841ed after the r4 checks.

Correction 2 targeted validation: t2-typecheck-r4 exit 0 (0 errors/warnings), t2-lint-r4 exit 0, t2-build-r4 exit 0, t2-green-r4 exit 0: 83/83 cases passed, including both acquisition keyboard-focus cases at 1280 and 1600 px and all 5 first-download cases. Test 1 same-build D1 total 176635 B gzip: assets/index-62LtLq2U.js 171033 B and assets/index-77hfIeQI.css 5602 B. Raw artifact and arithmetic retained in task2/build-index-r4.html and task2/first-download-r4.json; full GREEN copied to task2/green-r4.txt.

Correction 2 committed at 5ea6aa064fecab2616e6bf2aacf7060798983997, tree d57faa1308a4d0c672d42d04d73f47074a90eb5a. Commit changed exactly InsideCity.svelte and lazy-panel.ts; both blobs have 0 CR bytes. All other source and test files unchanged by this fix; credential-pattern scan clear. UI unit-r4 793/793 (40 files). quiet-gates-r4 passed round 1: mean CPU 2.0%, max 9%, ports free. gates-r4: gates 1–7 all exit 0 at this exact head; full unit 3719/3719 (179 files), architecture tests 154/154, build passed, worktree clean at end. Diff vs origin/main: 13 files, 241 insertions, 22 deletions. Full smoke and push pending.

Task 3: complete. quiet-smoke-r4 passed round 1 (CPU mean 4.0%, max 8%, no port listeners). Full CI=1 smoke-r4: 474/474 passed, 40.1m, exit 0; completed 2026-12-05T01:25:18.636Z. Runner verified unchanged HEAD/tree and clean worktree afterward. push:push gates-r4 smoke-r4 exited 0; git push and ls-remote both exit 0. Remote perf/r033-first-download equals 5ea6aa064fecab2616e6bf2aacf7060798983997; verified 2026-12-05T01:25:28.668Z. No PR opened under Builder scope. Assigned worktree retained for Claude Tester/reviewer handoff; no new worktree or clone; cleanup storage reclaimed 0 bytes.

## Release 5 — WP Correction 3 after Astra round 1

Owner (Tân), verbatim, 2026-12-05: "Cách A"; "Cách A1". Binding WP Correction 3 at docs/r033-code-split d35f48701597f6a645a22588c60af52868ae25fc; local SHA-256 258353a3072c81190793bd14e6e361c607e889326265ecb81c4269d690791716 verified. Source patch SHA-256 b92d76415801846bd13fab0b09e4db2cdcf13e40c9674a22c64852a6d93d73b1 verified and applied through shared runner. c3-main-diff output empty: TileManagement.svelte and CharacterLifeApp.svelte match origin/main. Only their approved restoration and three loader export removals were applied. Copied approved first-download spec v4; source and destination SHA-256 98efef2f39e281b8c9515969522478c6af8b4f64ea64d5e25d9cb893252d1ca9. No other source/test edits. D2 now 6 components: MansionPanel, MarketPanel, WorkshopPanel, NpcSheet, EquipmentView, RolePicker. D3 withdrawn. Report, Character Creation and City Fallen stay static so a failed chunk cannot trap the player. Astra round 1 FAIL at 5ea6aa0 and Claude dry-run c3-red/c3-green are recorded in Correction 3; no independent PASS is claimed. Existing logs preserved.

Correction 3 targeted validation: t2-typecheck-r5 exit 0 (0 errors/warnings); lint-r5 and build-r5 exit 0; t2-green-r5 exit 0: 84/84 cases passed across seven files, including v4 tests 1–4 and both smoke.spec.ts cases. First-download D1 arithmetic from that build: 189320 B gzip, assets/index-CpXir2hx.js 182646 B and assets/index-DHDjUTPV.css 6674 B. Raw index and asset hashes in task2/build-index-r5.html and task2/first-download-r5.json. Current GREEN copied to task2/green-r5.txt; prior logs and task2/green.txt retained unchanged.

Release 5 commit: 1b2c5bda39ae3a4a9bb41be84099e2da90c071e9; tree 7ce69163974a4f6d433620a7a770d301f07d965d. Exactly 4 approved files changed (25 insertions, 30 deletions); all 4 blobs 0 CR bytes; restored screens byte-equal origin/main; v4 committed hash verified; credential-pattern scan clear. UI unit-r5 793/793 in 40 files. Diff vs origin/main: 11 files, 230 insertions, 16 deletions. quiet-gates-r5 passed round 4 after three busy CPU samples, with mean 1.6%, max 5%, ports free. gates-r5 all seven commands exit 0 at this exact HEAD/tree: architecture tests 154/154; full units 3719/3719 in 179 files; final build passed; worktree clean at end. Full smoke and push pending.

Release 5 complete at 1b2c5bda39ae3a4a9bb41be84099e2da90c071e9, tree 7ce69163974a4f6d433620a7a770d301f07d965d. quiet-smoke-r5 passed round 2 (mean CPU 1.6%, max 3%, ports free), after one valid but busy sample. Full CI=1 smoke-r5 passed 473/473 (469 existing + 4 new), 40.1m, exit 0, at the exact committed HEAD; post-run HEAD/tree and worktree-clean checks passed. Completed 2026-12-05T04:00:04.640Z. push:push-r5 gates-r5 smoke-r5: regular push and ls-remote both exit 0; remote perf/r033-first-download equals 1b2c5bda39ae3a4a9bb41be84099e2da90c071e9, verified 2026-12-05T04:00:15.826Z. No new independent review verdict is claimed; Claude owns review refresh after Astra round 1 FAIL. Assigned worktree retained with all four implementation commits and artifacts; no new worktree/clone or cleanup, storage reclaimed by cleanup 0 bytes.

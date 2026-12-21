# SDD ledger — plan: docs/superpowers/plans/2026-12-17-p7e-ntr-route.md

Execution scope: E4a housekeeping checks, setup, baseline and RED only, brief 04f68879. No product edits or commits.

Steps 1–3 complete: fetched origin refs, pinned main f2f0227d / tree df062e6d, read Correction 19 and complete brief, checked both E3 environments without deleting, wrote 15-path subset/config.

Pre-flight shared interface: E3 commands/state → E4a NTR projection and UI controls; E4 Step 0 VIEWS.md defines fields and optional report context. Intermediate tab contract has five tabs. E4b-only body/report/date work is excluded.

Ruling: explicit relay overrides cleanup in C19/brief, requires no deletion and first-failure HOLD. Shared runner is used for installation/tests; skill scaffolding/extra checks/commits are superseded by this brief's exact scope. Cost if wrong: cleanup remains pending, with all prior environments preserved.

Step 4 partial: created feat/p7e-e4a-ntr-relationship at the assigned p7e-e4a path from f2f0227d; HEAD/tree match and status is empty. git ls-files --eol reports i/lf w/crlf for the frozen oracle. HOLD: the prescribed repair starts with Remove-Item, conflicting with this turn's explicit delete-nothing rule. No repair, install, baseline, test edit, typecheck, lint or RED command ran. Do not re-run the completed worktree creation transition.

Resume: relay explicitly released the one-file r4 repair. Remove-Item and the exact checkout each exited 0 once; oracle now i/lf w/lf and SHA-256 010BB061277F8E605B58BE59C5A67B2F909A307BBE10A7A092E4956382070834. E3 housekeeping remains check-only.

Steps 4–5 complete: shared runner e4a-install exit 0; e4a-baseline exit 0 with all 7 existing sheet unit cases passed.

Ruling: npc-actions-view.ts joins the E4a subset (16 of the approved 21) only to omit Date/Intimacy after LetGo per spec §9.3; selected-venue work remains E4b. Cost if wrong: a single additional already-approved UI path is reserved; no product edit occurred in RED.

Step 6 complete: new NTR unit/e2e/helper files plus five existing test/helper pin edits. Product files unchanged. Original committed blobs, BOM and working CRLF were recorded/preserved for existing files.

Step 7 complete: e4a-red-typecheck exit 0, Svelte 0 errors/0 warnings; e4a-red-lint exit 0.

Step 8 unit RED: underlying Vitest exit 1, shared red runner exit 0; 38 total, 31 intended E4A_TARGET failures and 7 protected passes, 0 unexpected. Raw report delivery/red-vitest.json. No assertion changed after this run.

Ruling: run one shared-runner npm run build as the browser asset prerequisite for Playwright's two preview servers in the new worktree. Cost if wrong: one additional build and reproducible ignored outputs; no product/test/threshold or timing change. e4a-red-browser-build exited 0; selected CI=1 e2e batch is running.

Step 8 browser RED complete: 110 cases, 34 intended feature failures and 76 protected passes; 0 skipped/flaky, no global browser error and no additional unexpected result. All new browser fixtures reach the explicit missing Relationship-tab target after their codec/dispatcher preconditions. The run-kind command exits 1 and creates runner/HOLD.txt; stop, no retry.

Steps 9–10: exactly 8 test/helper files, no product or outside-allowlist edit. Existing diff 25 additions/7 deletions plus 461 new-file lines = 493 changed lines. Required reports, edit inventory and patch including new files are prepared; prior setup HOLD preserved, browser artifacts retained and hashed. No commit, push, worktree/branch/mailbox cleanup or assertion edit after RED. Final status RED_COMPLETE_HOLD.
GREEN release: f8bb8b4e plus explicit runner corrections. Step 1 pins passed: main/HEAD f2f0227d, branch correct, eight frozen RED hashes match, nothing staged. Accepted RED files archived and runner HOLD moved once. Ruling: shared runner and the brief supersede skill scaffolding, extra verification/review, workspace cleanup and branch finishing; no extra checks, delegation or PR. Unit uses run kind; commit uses approved message file. No assertion or threshold change.

GREEN HOLD: source inspection exited 1 on an assumed packages/ui/src/theme.css path. No product/test edit or GREEN execution. Stop at first failure; exact error in delivery/GREEN-HOLD.md. Preflight and RED archival are complete and must not be repeated. The two runner-syntax corrections remain accepted.

Source-inspection HOLD released. Relay clarifies that exploratory read/search errors are not release-step failures. Resume step 2; first failure of a brief/runner step still stops execution. No repeated RED archival transition.

GREEN implementation complete in eight product paths. Existing product BOM/CRLF and base blobs recorded by one-time author helper. Typecheck exit 0 with Svelte 0 errors/0 warnings; lint exit 0; focused unit 38/38, 0 failures/skips; build exit 0. Focused CI browser 110-case batch running under e4a-green-e2e. Frozen RED files unchanged; no extra tests or thresholds. Do not repeat completed helper or test phases.

GREEN browser HOLD: runner e4a-green-e2e exited 1; 94/110 passed, 16 failed, no skips/flaky/global errors. Fourteen failures follow exportLife navigation to Session before another Relationship assertion; two E06 failures are Tab containment at line 99. No fix, assertion edit or rerun after failure. Existing 88 browser cases pass. Relationship 1280 screenshot preserved; Boundaries capture not reached. Evidence closeout only: 16 files, 790 additions/13 deletions including new; GREEN.patch includes all new files; traces and exact runner output retained. No commit/gates/full smoke/size/push. Await bounded repair release.

GREEN r1 release 56fa05245ca19aa2152aade4e35d59173fbdfbf5. Step 1 passed: pinned HEAD/branch, unstaged 16 allowlisted paths, complete current patch byte-identical to the prior HOLD snapshot. Runner HOLD and prior GREEN report moved once per brief. Only the two supplied scripts may edit tests/product. No assertion/expected-value changes. Resume with byte-exact script copy and hashes.

GREEN r1 scripts copied byte-exact with cmd git-show redirection; both supplied SHA-256 digests match. Parse and one-time applies each exit 0, including exact pre/post source hashes. r1 typecheck 0 with Svelte 0 errors/0 warnings, lint 0, unit 38/38, build 0. Focused browser running as e4a-green-r1-e2e; no hand edits and no assertion/value changes. Do not repeat either script.

GREEN r1 browser passed 110/110, zero skipped/flaky/global errors. Both required 1280 screenshots and all 51 focused browser artifacts copied to delivery and visually checked. Size: 16 files, 803 additions/13 deletions, 816 changed lines. Commit runner exit 0: f10b82d57c34663c4caa4abffed76b2290cded10, tree bb9e0ca51b4228ddc101ff1cfbcc9a18c0ec34c3; exactly 16 allowlisted paths, clean after commit. No timing run. Proceed gates, then full smoke, size, push.

Gates complete: e4a-gates all 7 commands exit 0 at f10b82d57c34663c4caa4abffed76b2290cded10 / bb9e0ca51b4228ddc101ff1cfbcc9a18c0ec34c3, clean before/after. Architecture tests 154/154; full unit 4825/4825 in 213 files; build 0. Full CI smoke running as e4a-smoke (exec session 89296), started 2026-12-21T08:56:59Z. Do not rerun completed labels. Next after success: run:e4a-size with first-download spec JSON, then push:e4a-push e4a-gates e4a-smoke. Final stat and patch are in delivery/FINAL-DIFF-STAT.txt and FINAL.patch.

Full smoke complete: e4a-smoke exit 0; 576 passed (26.8m), same tested HEAD/tree and clean afterward. No retries. Summary and exact log retained. Proceed first-download size and regular branch push.

Task complete: full smoke 576/576 exit 0; first-download spec 11/11 exit 0 and 209716 B gzip; push:e4a-push exit 0, remote refs/heads/feat/p7e-e4a-ntr-relationship verified at f10b82d57c34663c4caa4abffed76b2290cded10. Tree bb9e0ca51b4228ddc101ff1cfbcc9a18c0ec34c3. Final reports, complete patch, both 1280 screenshots, raw outputs and manifests preserved. No timing run, force, PR or further source edit. Retain assigned worktree for review; T3 Claude relays add/overwrite only.

TASK-16 fix-1 release fd68499134665b4b169b35c7f0b6b739680902ab. Clean baseline f10b82d57c34663c4caa4abffed76b2290cded10 checked; PR 150 linked. Added E4A_FIX1_CARD unit regression, E06 visible-sheet moved absence checks plus retained Talk and open-form removal target, and E09 focused tab/Back/blocked no-AP+notice fixture audit. Existing secret controls and all thresholds retained. Product files still unchanged. Run RED before the two approved product fixes.

Fix-1 RED: unit file 31 total, 30 passed, only E4A_FIX1_CARD failed at the exact unidentified Strangers label assertion; boundaries label control passed first. RED build exit 0. Browser RED is active as e4a-fix1-red-e2e (exec session 81126), expecting only two E06 selector-removal target failures, with moved button checks and E09 audit separately classified. Product unchanged; prepared apply-fix1-product.cjs must only parse/apply after RED is confirmed. New evidence lives in delivery/fix1/. Existing successful E4a evidence remains historical. Shared runner config/base unchanged.

Fix-1 RED confirmed: browser 108 passed/2 target E4A_FIX1_FORM selector-removal failures; precondition and moved E06 actions steps pass at both widths. Strengthened E09 passes both widths with 28 metrics each (Relationship twice, Back once). 55 browser artifacts preserved. Product helper parsed/applied once, exit 0: only npc-ntr-view.ts disclosure label and NpcSheet.svelte keyed actions panel; BOM and LF/CRLF preserved. Typecheck active as e4a-fix1-typecheck (session 22379). Do not rerun the product transition.

Fix-1 GREEN so far: typecheck exit 0, Svelte 0 errors/0 warnings; lint exit 0; focused two-file unit 39/39, 0 failed/skipped; build exit 0. Browser GREEN active as e4a-fix1-e2e (exec session 22187), expects 110/110. RED artifacts and exact regression-step classification preserved in delivery/fix1/. Product/test files must remain unchanged unless a subsequent runner failure is released.

Fix-1 focused GREEN complete: typecheck/lint/build 0, unit 39/39, browser 110/110 with zero skipped/flaky/global errors. Both strengthened E06 cases and E09 pass. 51 GREEN browser artifacts and both dedicated 1280 captures preserved. Commit:e4a-fix1-commit exit 0: 23e22cd02dc0015c4944e10e80686a2933f8fd60, tree 919ead50e5ced1819d3164f688499e1176b1efc4; exactly 5 allowlisted paths, +57/-5, clean afterward; NpcActionsPanel unchanged. Start fix1 gates then full smoke, size and regular push. PR 150 already linked; link it again immediately after push per runtime rules.

Fix-1 gates complete at 23e22cd02dc0015c4944e10e80686a2933f8fd60 / 919ead50e5ced1819d3164f688499e1176b1efc4: all 7 commands exit 0, clean before/after; full unit 4826/4826 in 213 files and architecture 154/154. Start e4a-fix1-smoke, then size and fast-forward push. No timing run. Do not repeat completed labels.

Fix-1 full smoke active: e4a-fix1-smoke, exec session 64932, started 2026-12-21T10:14:16Z. Gates already complete; committed delta and full PR patches/stats preserved in delivery/fix1/. Next on smoke success: run:e4a-fix1-size with first-download JSON, then push:e4a-fix1-push e4a-fix1-gates e4a-fix1-smoke. Immediately after push call link_pull_request for https://github.com/tanntran2000/Build-Settlement/pull/150. No new PR or watch requested. Finalize reports and SHA manifests after successful push.

Preserved the prior f10b82d5 top-level delivery reports, patches and summaries under delivery/before-fix1/ before final fix-1 metadata replaces current pointers. No product/test edit or deletion. Fix-1 smoke remains active in exec session 64932.

Fix-1 full smoke complete: e4a-fix1-smoke exit 0, 576 passed (26.8m), same tested HEAD/tree, clean afterward. Proceed first-download size then fast-forward push and immediate PR-150 link. No source changes.

Fix-1 complete and pushed: size spec 11/11, 209716 B gzip; push:e4a-fix1-push exit 0, fast-forward f10b82d5..23e22cd0 and remote refs/heads/feat/p7e-e4a-ntr-relationship verified at 23e22cd02dc0015c4944e10e80686a2933f8fd60. Tree 919ead50e5ced1819d3164f688499e1176b1efc4. PR 150 linked immediately after push (alreadyLinked=true). Final reports, RED/Green proofs, full smoke 576/576, gates 4826 units and 154 architecture passes, full/fix patches and both PNGs preserved. Parent pointers updated; prior f10 delivery is retained in before-fix1/. No new PR, force, timing run or further source change. Assigned worktree retained for re-review.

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

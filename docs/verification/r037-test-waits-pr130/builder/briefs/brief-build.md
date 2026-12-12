R037-TEST-WAITS Builder: new test-only WP. Step 0, edits, verify, one commit, push, open the PR.

Binding WP: C:/Users/Admin/.t3/local-drafts/r037/binding-wp-cd558f6.md (SHA-256 89e6e682e69a3fe6eb711455141dc38db71b3053f00f14a07fb3ffcf42237486) = docs/superpowers/plans/2026-12-12-r037-test-waits.md on branch docs/r037-test-waits at cd558f6. Read it fully; it is the contract. Owner (Tân), verbatim: "WP test nhỏ cho R-037" and G1 "Duyệt WP R-037 (Recommended)".

Runner: node C:/Users/Admin/.t3/local-drafts/_shared/haven-run.cjs with the NEW config C:/Users/Admin/.t3/local-drafts/r037/delivery/runner/r037-run.json (SHA-256 522402a6521fe2e27d92bbcbb8c6894a7a18eaef800c043e47926faa6e76fb5b; base 3de5dac, branch test/r037-lazy-report-waits, 3-path allowlist). Check the hash first. Delivery and logs go to C:/Users/Admin/.t3/local-drafts/r037/delivery/. Same worktree as before (qa-g6-closeout-01, clean, currently on feat/headroom-01-report-on-demand at 83b409a, which is merged into main as 3de5dac). Fetch origin, then create test/r037-lazy-report-waits from origin/main 3de5dac with a normal checkout -b. No reset, stash, clean, amend, rebase or force-push. Read files with single literal Get-Content calls. Keep LF endings and no BOM.

1. Step 0 (WP §5.1): check the three base blob ids, line counts and CR counts in WP §3, and the cited lines (accessibility 21–22 and 318–319, ledger 133, first-download 195–256 and helpers startGame/keyActivate/go/failed; SoloWeekReport.svelte 19, 28, 166). Any mismatch is a HOLD.
2. Edits A and B exactly as WP §4 (three waits; A.2 splits line 318 so the wait sits between the End Week activation and `await capture();`). Run the accessibility and ledger specs (build first).
3. Edit C: the two new 1280 px cases in first-download.spec.ts, as WP §4 C.1 and C.2, reusing the existing helpers and route-hold pattern. Find the Information nav button and dialog by role and name as the accessibility spec does (`nav.getByRole('button', { name: 'Information', exact: true })`, dialog `name: 'Information'`). Run first-download.spec.ts. No RED phase: these cover existing behaviour. If a C case fails, HOLD with actual vs expected; do not change the oracle and do not touch product code.
4. typecheck; npm test. `commit:` message `test(e2e): wait for the lazy week report in audits; cover held loads`, body quoting both owner lines above. Write tested-head.json.
5. quiet, gates 1–7, `CI=1` full smoke (expect 506), push the branch, open a PR to main titled `R-037: tests wait for the lazy week report` whose body names the WP, the owner quotes, the 3 paths and your results. Write delivery/REPORT.md.

Any failing phase is a HOLD; no retry; never weaken, skip or re-time a test; no timeout, retry or waitForTimeout.

Reply with the model and effort used, the phase table, unit and smoke totals, the pushed remote head and the PR URL (or the HOLD).

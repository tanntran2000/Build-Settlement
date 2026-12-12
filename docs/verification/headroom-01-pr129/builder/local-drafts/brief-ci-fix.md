HEADROOM-01 Builder: PR #129 follow-up. Required CI failed on a test race; the owner approved a 12th path. One commit on top of 637e91d, then re-verify and push.

PR #129 at 637e91d: your gates + smoke 504/504 locally; Astra round 1 PASS (P2: ledger samples the report before it mounts). Required CI run 48919582911 failed: smoke 502/504, household.spec.ts:23 at 1280 and 1600 px, character-life-navigation.helpers.ts:377 "Needs and services" heading not found. Cause: `expectReport()` collects the closed letters to open right after End Week; on the slower CI runner the lazy report is not mounted yet, so no letter is opened and the later heading checks fail. The game is correct.

Owner (Tân), verbatim, 2026-12-12: "Thêm file 12, chờ báo cáo hiện (Recommended)". Recorded as WP Correction 7. Binding WP: C:/Users/Admin/.t3/local-drafts/headroom-01/binding-wp-4a40db9.md (SHA-256 c0e895e9b550c27f7894f997d338c1913178538e8d3a42cd91abd587461b332b) = the WP at 4a40db9 on docs/headroom-01.

Runner config is updated to 12 paths (adds tests/e2e/character-life-navigation.helpers.ts): SHA-256 d6064b64a55ee2b99c2e4571325716edd64dda1ada8a8127c9d137c72c003a91 (the 11-path copy is kept as runner-config-11paths-d606beac.json). Check it first. New labels only (for example ci1-…). Read files with single literal Get-Content calls. Keep line endings, no BOM. Keep 637e91d; no amend, reset, rebase or stash.

1. Edit tests/e2e/character-life-navigation.helpers.ts, `expectReport()` only: before the loop that collects closed letters, `await expect(panel.getByRole('heading', { name: /^Week .* report$/ })).toBeVisible();` (the same locator the helper already uses a few lines later). Nothing else; no assertion removed, changed or loosened; no timeout added.
2. Edit tests/e2e/ledger.spec.ts: (a) in the B3 empty-report test, before the two `toHaveCount(0)` checks (lines 67–68), `await expect(reportRegion(page).getByText('No resolved week yet', { exact: true })).toBeVisible();` (b) after the End Week click at line 82 and before the `evaluateAll` / `allTextContents` sampling at lines 84–85, wait for `panel.getByRole('heading', { name: /^Week .* report$/ })` to be visible. Every other line byte-identical. If the empty-state text or heading is not what the base SoloWeekReport renders, HOLD; do not guess.
3. RUN build; then (one label each) household, ledger, first-download, home-robbery, mansion-rooms, character-life-navigation, character-life-navigation-accessibility, items, mansion-needs; typecheck; npm test.
4. `commit:` message `test(e2e): wait for the lazy report before reading it`, body quoting "Thêm file 12, chờ báo cáo hiện (Recommended)". Update tested-head.json.
5. quiet, gates, `CI=1` full smoke (expect 504), push, GREEN-REPORT.md addendum with the first-download measured at the pushed head.

Any failing phase is a HOLD; no retry; never weaken, skip or re-time a test.

Reply with the model and effort used, the phase table, unit and smoke totals, the first-download size and the pushed remote head (or the HOLD).

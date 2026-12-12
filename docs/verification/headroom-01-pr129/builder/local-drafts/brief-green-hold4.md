HEADROOM-01 Builder: GREEN HOLD 4 released by the owner. Fix the robbery-answer focus, then finish GREEN (brief-green.md steps 3–6 and brief-green-hold3.md still bind).

Cause (Claude, from your code): `focusLifeReport()` now always goes through `focusLoadedReport()`. After Pay, it saves the Pay button as previous focus; the robbery card is removed before the check, so the exact-equality guard fails and `#life-reports-heading` is never focused. Step 0 §4 says the robbery-answer path keeps base behavior and needs no network wait.

Owner (Tân), verbatim, 2026-12-11: "Dừng, xem lại toàn bộ"; then "A đi". Recorded as WP Correction 5. Binding WP: C:/Users/Admin/.t3/local-drafts/headroom-01/binding-wp-17e0fcb.md (SHA-256 2ee4d975447faee7b3ff50f87e5f7cfc6f71c10bf21d65556f84334777a09488) = the WP at 17e0fcb on docs/headroom-01.

1. Rename delivery/runner/HOLD.txt to HOLD-4-green-robbery-focus-released.txt (keep its content). New labels only (for example green3-…).
2. Edit only packages/ui/src/TileManagement.svelte, function `focusLifeReport()` only:
   ```ts
   async function focusLifeReport(): Promise<void> {
     if (activeWindow !== 'information' && !reportOpened) { await focusLoadedReport(); return; }
     await tick();
     const id = activeWindow === 'information' ? 'life-window-heading' : 'life-reports-heading';
     document.getElementById(id)?.focus();
   }
   ```
   The last three lines are the base body byte for byte. No other edit; no test edit. Keep line endings, no BOM.
3. RUN run:green3-build -- npm run build ; RUN run:green3-home-robbery (8/8) ; RUN run:green3-first-download (9/9) ; then the suites not yet run: household, character-life-navigation, character-life-navigation-accessibility, autosave, error-log (one label each); also re-run ledger, items, mansion-needs (new labels) because the build changed; then typecheck and npm test.
4. Then brief-green.md steps 4–6: commit (body adds "Dừng, xem lại toàn bộ" and "A đi"), tested-head.json, quiet, gates, `CI=1` smoke (expect 504), push, GREEN-REPORT.md with the first-download measured through a runner phase.

Anti-loop: home-robbery failing again is the second failure on this issue: HOLD, no further edit. Any other failing phase is a HOLD; no retry; no git stash; never weaken, skip or re-time a test.

Reply with the model and effort used, the phase table, the first-download size, unit and smoke totals and the pushed remote head (or the HOLD).

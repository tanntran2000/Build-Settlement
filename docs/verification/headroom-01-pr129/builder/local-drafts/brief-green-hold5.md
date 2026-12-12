HEADROOM-01 Builder: GREEN HOLD 5 released by the owner. One-line fix on top of your local commit 380834d, then re-verify and push. brief-green.md steps 4–6 still bind.

Cause (Claude, re-ran twice at 380834d: deterministic): Open Report is a first opening, so it still goes through `focusLoadedReport()`. The saved focus is the Open Report button; the City destination is then hidden, focus falls to body, and the equality check fails.

Owner (Tân), verbatim, 2026-12-12: "A2: focusLifeReport về đúng code cũ (Recommended)". Recorded as WP Correction 6 (supersedes Correction 5 §3). Binding WP: C:/Users/Admin/.t3/local-drafts/headroom-01/binding-wp-b7e9701.md (SHA-256 c7b15eeddf9d5302d36dcf76b4dba539e79ee0d67ed9a5832d2f96b7ce12f27a) = the WP at b7e9701 on docs/headroom-01.

1. Rename delivery/runner/HOLD.txt to HOLD-5-green-open-report-focus-released.txt (keep its content). New labels only (for example green4-…). Keep commit 380834d; do not amend, reset or rebase.
2. Edit only packages/ui/src/TileManagement.svelte: delete the line `if (activeWindow !== 'information' && !reportOpened) { await focusLoadedReport(); return; }` inside `focusLifeReport()`. The function body must then equal base ca6afd9 lines 164–166 byte for byte; check with a runner phase. No other edit; no test edit.
3. RUN build; then (one label each) mansion-rooms.spec.ts, home-robbery, first-download (9/9), character-life-navigation, character-life-navigation-accessibility, household, ledger, items, mansion-needs, autosave, error-log; typecheck; npm test.
4. `commit:` a second commit on top of 380834d, message `fix(ui): keep base focus when the report opens from the city`, body quoting "A2: focusLifeReport về đúng code cũ (Recommended)". Update tested-head.json.
5. quiet, gates, `CI=1` full smoke (expect 504), push, GREEN-REPORT.md with the first-download measured through a runner phase at the pushed head.

Anti-loop: any focus failure again is a HOLD with no further edit. Any other failing phase is a HOLD; no retry; no git stash; never weaken, skip or re-time a test.

Reply with the model and effort used, the phase table, the first-download size, unit and smoke totals and the pushed remote head (or the HOLD).

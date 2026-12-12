HEADROOM-01 Builder: RED HOLD released, then GREEN, gates, smoke and push.

Claude's independent dry-run at base ca6afd9 (fresh build, your RED file in place, SHA-256 f7e3c04cd98f0a839f19e7bc7cd2ad863076af92a74effc442eaf7bda58ff984): 7 failed / 2 passed, every failure at its predicted assertion (H001 lines 55 and 59 with 200123; H003 line 82; H005 line 127; H006–H009 line 215, received 0). Controls H002 and H004 pass. Matches your RED-REPORT exactly. Recorded as WP Correction 3.

Owner (Tân), verbatim, 2026-12-11: "Cho làm GREEN (Recommended)".

Binding WP (read §4 and Corrections 1–3 fully): C:/Users/Admin/.t3/local-drafts/headroom-01/binding-wp-a17d396.md (SHA-256 35fdb0ff5774d090d58708ecd7e1747f7a1ca4195c2821ff4d8fd7a8ba320be7) = docs/superpowers/plans/2026-12-11-headroom-01-report-on-demand.md at a17d396 on docs/headroom-01. Your STEP0-HOLD.md §§3–7 and §10 (after-images) is the design.

Same runner and config (SHA-256 d606beacb57ade20532ef326a2472ae55992322dcba38c8adc6bf5d21d1dec45, 11 paths). Labels never reused. Read files with single literal `Get-Content -LiteralPath … -Encoding UTF8` calls, as the owner allowed. PowerShell: never assign to automatic variables ($error, $input, $args, $_, $host, $matches …). Write large files in parts, each command under about 8 KB. Keep each touched file's line endings and no BOM (count CR bytes before and after).

1. GREEN within the 11 paths of Correction 1 only: lazy SoloWeekReport through lazyPanel; report-labels.ts with homeRobberyReportText, signedMilli and the robbery-outcome map (report-letters imports signedMilli back; no copied code, no text change); `locked` stays display-only, `onnextweek` and the button leave SoloWeekReport; Plan next week lives in the eager shell with the same label, enabled rule, `event.detail < 2` and focus target; mount on first open of the reports destination, then stay mounted; a rejected load is cached and logged once; held-load focus moves to `#life-reports-heading` only if focus is still exactly on the saved element and destination/revision/report still match, no body exception. The three e2e files change only the Plan next week locator. No simulation, core, persistence or content change; no new dependency.
2. RUN run:green-build -- npm run build ; RUN run:green-first-download -- npx playwright test tests/e2e/first-download.spec.ts --reporter=line → 9/9 must pass; record gzip (Step 0 measured 188,892 B) and the delta from 200,123 B. If over 200,000 B: HOLD with the breakdown, move nothing else.
3. RUN run: (one label each) ledger.spec.ts, items.spec.ts, mansion-needs.spec.ts, home-robbery.spec.ts, household.spec.ts, character-life-navigation.spec.ts, character-life-navigation-accessibility.spec.ts, autosave.spec.ts, error-log.spec.ts; then `npm run typecheck`; then `npm test`. All must pass. No test edit beyond the 11 paths.
4. `commit:green` with message `feat(ui): load the week report on first open`, body quoting every owner decision of Corrections 1–3 and this brief verbatim. Write delivery/runner/tested-head.json (head, tree, base ca6afd9, branch).
5. Then quiet, gates, smoke (`CI=1`, expect 504), push at that head, as in earlier WPs. Any failing phase is a HOLD; no retry; no `git stash`; never weaken, skip or re-time a test.
6. GREEN-REPORT.md: diff stat per file, the moved-code diff for report-letters → report-labels, first-download before/after, phases with exits, unit and smoke totals, pushed remote head.

Anti-loop: 2 failed attempts on the same thing is a HOLD; a queued message never overrides a HOLD.

Reply with the model and effort used, the phase table, the first-download size, unit and smoke totals and the pushed remote head (or the HOLD).

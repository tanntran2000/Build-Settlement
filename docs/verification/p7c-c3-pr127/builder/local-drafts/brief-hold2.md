P7-C C3 Builder: release of HOLD 2 at run:green-nav (6 passed / 10 failed, every failure "control boundary below 3: Actions 5/5").

Claude reads this as a real product defect: the new shell counter button's boundary contrast is under 3:1 (WCAG non-text contrast), at 320, 375, 1280 and 1600 px. The tests and thresholds are right.

Owner (Tân), verbatim, 2026-12-10: "Builder sửa style nút (Recommended)". The option he chose reads: change only the counter button's CSS in CharacterLifeShell.svelte to match the existing header button style (border/ring at least 3:1); no test or threshold change; re-measure the first download (10 B headroom; if the extra CSS goes over, HOLD); then re-run nav and continue.

Same runner and config. Labels never reused. PowerShell: never assign to automatic variables.

1. Rename runner/HOLD.txt to HOLD-2-green-nav-released.txt.
2. In packages/ui/src/CharacterLifeShell.svelte only: style the counter button like the existing header buttons (reuse their existing class or CSS custom properties if one exists, so the CSS cost stays minimal); boundary and focus ring at least 3:1 against the header background. Nothing else.
3. RUN run:green-build-2 -- npm run build ; RUN run:green-first-download-2 -- npx playwright test tests/e2e/first-download.spec.ts --reporter=line (must stay under 200,000 B; record gzip). Over budget = HOLD with the measured size.
4. RUN run:green-nav-2 -- npx playwright test tests/e2e/character-life-navigation-accessibility.spec.ts --reporter=line (all 16 must pass), then run:green-e2e-3 for tests/e2e/npc-actions.spec.ts (24/24; the counter is pinned there).
5. Continue the GREEN brief from step 5 (the remaining targeted suites, typecheck, npm test), step 6 (commit c3-1, body adds this quote), step 7 (quiet, gates, smoke, push) and step 8 (GREEN-REPORT with the CSS diff and the new size). Any failing phase is a HOLD; no retry; no `git stash`.

Reply with the phase table, first-download size, unit and smoke totals and the pushed remote head (or the HOLD).

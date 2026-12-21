# E4a GREEN browser HOLD

First failed release/runner step: e4a-green-e2e, exit 1, at 2026-12-21T08:31:33.608Z. Runner HOLD.txt remains active. No fix or rerun has occurred.

Command:

```text
CI=1 PLAYWRIGHT_JSON_OUTPUT_FILE=C:/Users/ADMIN/.t3/local-drafts/p7e-e4a/delivery/green-playwright.json
node C:/Users/ADMIN/.t3/local-drafts/_shared/haven-run.cjs C:/Users/ADMIN/.t3/local-drafts/p7e-e4a/p7e-e4a-run.json run:e4a-green-e2e -- npm run test:smoke -- tests/e2e/npc-ntr.spec.ts tests/e2e/npc-sheet.spec.ts tests/e2e/npc-actions.spec.ts tests/e2e/npc-bonds.spec.ts --reporter=list,json
```

Exact complete output: runner/e4a-green-e2e.txt, preserved without edits. Raw results: green-playwright.json. Extracted errors and locations: GREEN-BROWSER-AUDIT.json. The command returned 94 passed, 16 failed, 0 skipped and 0 flaky out of 110.

Two observed groups:

1. Fourteen failures query Relationship controls after exportLife() navigates to Session and does not restore Characters. First failure: E02 Intervene disabled-state assertion; expected aria-disabled=true, locator not found within 5000 ms. The helper's navigation behavior is visible in its source. Any frozen-test edit requires the Orchestrator's release.
2. Two E06 failures at npc-ntr.spec.ts:99:146: dialog.contains(document.activeElement) expected true, received false after Tab. Native dialog behavior alone did not meet the explicit containment requirement. A product repair remains pending.

Typecheck exit 0 (Svelte 0 errors/0 warnings), lint exit 0, unit 38/38 and build exit 0 preceded this failure. No commit, gates, full smoke, size measurement or push ran. HEAD/tree remain the base; all changes are uncommitted in the assigned E4a worktree.

The 1280 Relationship screenshot is retained at npc-ntr-relationship-1280.png. E05 failed before the Boundaries screenshot; that file does not exist. GREEN-REPORT.md and GREEN-RESULTS.json give the full status and diff evidence; GREEN.patch includes every current new file.

Next action: relay this delivery and release the bounded dialog repair and post-export navigation-precondition resolution. Preserve frozen assertions unless their specific navigation correction is released.

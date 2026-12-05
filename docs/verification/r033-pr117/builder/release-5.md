[Claude → Builder] Release 5 (plan change approved by the owner, after Astra round 1).

Owner (Tân), verbatim, 2026-12-05: "Cách A"; "Cách A1".

Binding: WP Correction 3 at docs/r033-code-split d35f48701597f6a645a22588c60af52868ae25fc. Local copy C:/Users/Admin/.t3/local-drafts/r033/r033-wp-c3.md, SHA-256 258353a3072c81190793bd14e6e361c607e889326265ecb81c4269d690791716. Read its "Correction 3" section.

Cause: Astra round 1 FAIL at 5ea6aa0 (P1: a failed Report load locks the week; P2: Character Creation / City Fallen failures leave no control; P2: test gaps). Decision: SoloWeekReport, CharacterCreation and CityFallen stay static; D2 is 6 components; D3 withdrawn; first-download spec v4. Claude dry-ran this exact patch and spec at 5ea6aa0 (delivery/red/c3-red.txt, c3-green.txt).

No HOLD.txt is present; existing logs stay. HEAD stays 5ea6aa0; the fix is a new commit on top.

Do exactly this, nothing else:
1. Check SHA-256 of C:/Users/Admin/.t3/local-drafts/r033/delivery/red/c3-code.patch is b92d76415801846bd13fab0b09e4db2cdcf13e40c9674a22c64852a6d93d73b1.
   RUN run:c3-apply -- git apply C:/Users/Admin/.t3/local-drafts/r033/delivery/red/c3-code.patch
   It changes only packages/ui/src/TileManagement.svelte, packages/ui/src/CharacterLifeApp.svelte (both back to main content) and packages/ui/src/lazy-panel.ts (3 export lines removed).
   RUN run:c3-main-diff -- git diff --stat origin/main -- packages/ui/src/TileManagement.svelte packages/ui/src/CharacterLifeApp.svelte   (output must be empty)
2. Replace tests/e2e/first-download.spec.ts with C:/Users/Admin/.t3/local-drafts/r033/delivery/red/first-download.v4.spec.ts. Check SHA-256 98efef2f39e281b8c9515969522478c6af8b4f64ea64d5e25d9cb893252d1ca9 before and after copying.
3. Change no other file.

Then, with new labels:
RUN run:t2-typecheck-r5 -- npm run typecheck
RUN run:t2-lint-r5 -- npm run lint
RUN run:t2-build-r5 -- npm run build
RUN run:t2-green-r5 -- npx playwright test tests/e2e/first-download.spec.ts tests/e2e/acquisition.spec.ts tests/e2e/error-log.spec.ts tests/e2e/title.spec.ts tests/e2e/mansion-rooms.spec.ts tests/e2e/mansion-furniture.spec.ts tests/e2e/smoke.spec.ts
RUN run:t2-unit-r5 -- npx vitest run packages/ui
RUN commit:t3-fix C:/Users/Admin/.t3/local-drafts/r033/delivery/runner/task3-fix-message.txt
RUN quiet:quiet-gates-r5
RUN gates:gates-r5
RUN quiet:quiet-smoke-r5
RUN smoke:smoke-r5   (expected 473 = 469 existing + 4)
RUN push:push-r5 gates-r5 smoke-r5

Check the new commit's blobs for 0 CR bytes. Record this release in task-notes.md and the evidence README, and refresh SHA256SUMS.txt. Any failure is a HOLD with the output and no further attempt. Reply with everything the brief's reply list asks for, including test 1's first-download bytes and file list from t2-green-r5.

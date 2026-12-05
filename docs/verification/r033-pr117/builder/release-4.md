[Claude → Builder] HOLD release 4 (plan change approved by the owner).

Owner (Tân), verbatim, 2026-12-05: "Cách A".

Binding: WP Correction 2 at docs/r033-code-split c08a42310451b5b4222bdb14f80235e3b4e98db4. Local copy C:/Users/Admin/.t3/local-drafts/r033/r033-wp-c2.md, SHA-256 201bdb797a9e0f2ccc2dafe3a4af30ecacfecbd546d13683f2054d44d1cf7eae. Read its "Correction 2" section.

Cause of HOLD 4: CharacterLifeCity.focusManage(true) looks up `acquisition-panel-<tile>` at once; with AcquisitionPanel lazy the heading is not in the page yet, so focus falls back to the management heading (acquisition.spec.ts:33, 1280 and 1600 px). Decision: AcquisitionPanel stays a static import.

Claude renamed delivery/runner/HOLD.txt to HOLD-4.txt. Existing logs stay. HEAD stays 4f841ed; the fix is a new commit on top.

Do exactly this, nothing else:
1. packages/ui/src/InsideCity.svelte:
   - add back `import AcquisitionPanel from './AcquisitionPanel.svelte';`
   - change the lazy import to `import { MarketPanel, WorkshopPanel } from './lazy-panel.js';`
   - inside the `{#key}`, replace `<LazyPanel panel={AcquisitionPanel} ... />` with `<AcquisitionPanel {state} {npcs} {source} tileId={selectedId} {locked} {managementError} {oncommand} />` (the main line).
   Check: `git diff origin/main -- packages/ui/src/InsideCity.svelte` shows no AcquisitionPanel line changed.
2. packages/ui/src/lazy-panel.ts: delete only the `export const AcquisitionPanel = lazyPanel(...)` line.
3. Change no other file. MarketPanel, WorkshopPanel, the other D2 components, D3 and D6 stay as they are.

Then, with new labels:
RUN run:t2-typecheck-r4 -- npm run typecheck
RUN run:t2-lint-r4 -- npm run lint
RUN run:t2-build-r4 -- npm run build
RUN run:t2-green-r4 -- npx playwright test tests/e2e/first-download.spec.ts tests/e2e/acquisition.spec.ts tests/e2e/error-log.spec.ts tests/e2e/title.spec.ts tests/e2e/mansion-rooms.spec.ts tests/e2e/mansion-furniture.spec.ts
RUN run:t2-unit-r4 -- npx vitest run packages/ui
RUN commit:t2-fix C:/Users/Admin/.t3/local-drafts/r033/delivery/runner/task2-fix-message.txt
RUN quiet:quiet-gates-r4
RUN gates:gates-r4
RUN quiet:quiet-smoke-r4
RUN smoke:smoke-r4
RUN push:push gates-r4 smoke-r4

Check the new commit's blobs for 0 CR bytes. Record this release in task-notes.md and the evidence README, and refresh SHA256SUMS.txt. Any further failure is a HOLD with the output and no further attempt. Reply with everything the brief's reply list asks for, including test 1's first-download bytes and file list from t2-green-r4.

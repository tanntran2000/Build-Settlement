[Claude → Builder] HOLD release 3 (plan change approved by the owner).

Owner (Tân), verbatim, 2026-12-04: "Cách A".

Binding: WP Correction 1 at docs/r033-code-split 6bcce7c6ddda2a89a5a36004353499045a1f4c16. Local copy C:/Users/Admin/.t3/local-drafts/r033/r033-wp-c1.md, SHA-256 6f25197e788f27b0698a575283cec3f726eaaf5f224236bac3393f601abae47d. Read its "Correction 1" section.

Cause of HOLD 3: lazy OptionsDialog calls showModal() only after its chunk loads; go() checks dialog:modal once without waiting; injectDispatcher slows every chunk. Decision: OptionsDialog stays a static import.

Claude renamed delivery/runner/HOLD.txt to HOLD-3.txt. Existing logs stay.

Do exactly this to the uncommitted Task 2 work, nothing else:
1. packages/ui/src/CharacterLifeShell.svelte and packages/ui/src/TitleScreen.svelte: back to their committed content (`git restore` both). Check `git diff HEAD -- <file>` is empty for each.
2. packages/ui/src/lazy-panel.ts: delete only the `export const OptionsDialog = lazyPanel(...)` line.
3. tests/e2e/first-download.spec.ts: replace with C:/Users/Admin/.t3/local-drafts/r033/delivery/red/first-download.v2.spec.ts. Check SHA-256 4cd0b79e35884069e32618597e63ac7bc29bd5a650c92be8b2e31a4011afae7b before and after copying.
4. Keep the other 10 D2 components, D3 for Report content, and D6 as they are.

Then, with new labels:
RUN run:t2-typecheck-r3 -- npm run typecheck
RUN run:t2-lint-r3 -- npm run lint
RUN run:t2-build-r3 -- npm run build
RUN run:t2-green-r3 -- npx playwright test tests/e2e/first-download.spec.ts tests/e2e/error-log.spec.ts tests/e2e/title.spec.ts tests/e2e/mansion-rooms.spec.ts tests/e2e/mansion-furniture.spec.ts
RUN run:t2-unit-r3 -- npx vitest run packages/ui
RUN commit:t2 C:/Users/Admin/.t3/local-drafts/r033/delivery/runner/task2-message.txt
then brief steps 7–11 (quiet-gates, gates, quiet-smoke, smoke, push).

Record this release in task-notes.md and the evidence README. Any further failure is a HOLD with the output and no further attempt. Reply with everything the brief's reply list asks for, including test 1's first-download bytes and file list from t2-green-r3.

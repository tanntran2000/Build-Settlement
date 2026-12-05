[Claude → Builder] HOLD release 1 (AGENTS.md §4 iteration 1 of 2).

Owner (Tân), verbatim, 2026-12-04: "Duyệt sửa 1 dòng".

Claude renamed delivery/runner/HOLD.txt to HOLD-1.txt (kept as evidence). Existing logs stay as they are.

Allowed fix, exactly one line, in packages/ui/src/__tests__/lazy-panel.test.ts line 8:
  from: const Fake: Component = () => {};
  to:   const Fake: Component = () => ({});
Change nothing else in any file.

Then continue the brief, with new labels for the re-run:
1. RUN run:t1-green-rerun -- npx vitest run packages/ui
2. RUN run:t1-typecheck-rerun -- npm run typecheck
3. RUN commit:t1 C:/Users/Admin/.t3/local-drafts/r033/delivery/runner/task1-message.txt
4. Continue from brief step 6 (Task 2) to step 11 unchanged.

Record this release and the one-line diff in task-notes.md. Any further failure is a HOLD with the output and no further attempt. Reply with everything the brief's reply list asks for.

R-033 Builder brief (Claude, Orchestrator). You are the Builder for a UI code-split in Haven (tanntran2000/Build-Settlement). Follow AGENTS.md.

Owner (Tân), verbatim, 2026-12-04: "R-033 code-split"; "Lần tải đầu"; "Cách A"; "Duyệt thiết kế"; "Duyệt G1" (G1 includes the D6 test edit).

Binding WP: docs/superpowers/plans/2026-12-04-r033-first-download.md on branch docs/r033-code-split at 53f7b0252e6a57c808b95ca2377a5507091acd1f.
- Local copy: C:/Users/Admin/.t3/local-drafts/r033/r033-wp.md, SHA-256 53fa008f78302a7e234e5acad7d2c7400a5ef1335847afbde57730c04822feab.
- Design: C:/Users/Admin/.t3/local-drafts/r033/r033-design.md, which is docs/superpowers/specs/2026-12-04-r033-code-split-design.md at c274874.

Read both first. The WP is binding: Global Constraints, Decisions D1–D6, File allowlist, Review Focus, Step 0 HOLD gate and RED-first steps.

Environment:
- Work in this worktree (C:/Users/Admin/.t3/worktrees/Build-Settlement/qa-g6-closeout-01). It is clean on perf/r026-end-week at afcfa57 (PR #116, merged). Do not change that branch.
- No new worktree or clone.
- Laptop plugged in, lid open, keep-awake on.

Shared runner, mandatory. Run every command through it; do not write, copy or edit any script, runner or config.
- RUN = `node C:/Users/Admin/.t3/local-drafts/_shared/haven-run.cjs C:/Users/Admin/.t3/local-drafts/r033/delivery/runner/r033-run.json`.
- Runner SHA-256 e6bbf3954d698480fd44ca10549f310d6f2f1ef71ccafd539f7176792b5df4f9; check it first.
- `red:<label>` passes only on a non-zero exit. Any runner failure writes HOLD.txt. Stop at once and report; no further attempt.

Do, in order, one command at a time:
1. RUN run:fetch -- git fetch origin
2. RUN run:switch -- git switch -c perf/r033-first-download origin/main   (main c840dd6ac433c7ee9969a8adaa0b061c8beab8c3)
3. RUN run:ci -- npm ci
4. Step 0.2 (read-only): write C:/Users/Admin/.t3/local-drafts/r033/delivery/step0/sites.json. For each D2 component, record:
   - every importing file and line;
   - the mount condition;
   - whether the parent uses `bind:` or `bind:this` on it.

   HOLD exactly as WP 0.2 says. Do not change the list yourself.
5. Task 1:
   - Write `packages/ui/src/__tests__/lazy-panel.test.ts` (WP Task 1 Step 1).
   - RUN red:t1-red -- npx vitest run packages/ui/src/__tests__/lazy-panel.test.ts
   - Implement D4 and D5.
   - RUN run:t1-green -- npx vitest run packages/ui
   - RUN run:t1-typecheck -- npm run typecheck
   - RUN commit:t1 C:/Users/Admin/.t3/local-drafts/r033/delivery/runner/task1-message.txt
6. Task 2:
   - Copy C:/Users/Admin/.t3/local-drafts/r033/delivery/red/first-download.spec.ts to tests/e2e/first-download.spec.ts. Check its SHA-256 is c93f2032bbdf7c1b803743cf6b8ba6f1809d7403ec3e12dd5fddb3f8d246227b before and after copying.
   - RUN run:t2-build-red -- npm run build
   - RUN red:t2-red -- npx playwright test tests/e2e/first-download.spec.ts
   - Read t2-red.txt. It must show exactly: 4 failed, 1 passed; test 1 Received 205794; test 2 passed. Claude's dry-run log is delivery/red/red-main.txt. Any other outcome: stop and report (HOLD).
   - Implement D2 and D3 (all 11 components, every static import replaced), then D6 (error-log.spec.ts, D6 only).
   - RUN run:t2-typecheck -- npm run typecheck
   - RUN run:t2-lint -- npm run lint
   - RUN run:t2-build -- npm run build
   - RUN run:t2-green -- npx playwright test tests/e2e/first-download.spec.ts tests/e2e/error-log.spec.ts tests/e2e/title.spec.ts tests/e2e/mansion-rooms.spec.ts tests/e2e/mansion-furniture.spec.ts
   - RUN run:t2-unit -- npx vitest run packages/ui
   - RUN commit:t2 C:/Users/Admin/.t3/local-drafts/r033/delivery/runner/task2-message.txt
7. RUN quiet:quiet-gates
8. RUN gates:gates
9. RUN quiet:quiet-smoke
10. RUN smoke:smoke   (sets CI=1 itself; about 45 minutes)
11. RUN push:push gates smoke   (regular push of the new branch, never force; it checks the remote equals the tested HEAD)

The commit steps commit only allowlisted files and refuse anything else.
- Messages come from the given files; do not edit them.
- Check the committed blobs for 0 CR bytes.
- Do not set core.autocrlf or any line-ending option.

Not yours:
- Bundle delta and first-download measurement beyond test 1: Claude's.
- Sleep check: Claude's.
- Windows event-log queries: do not run any.
- Opening the PR: do not open it.

Evidence: C:/Users/Admin/.t3/local-drafts/r033/delivery/. Include:
- README.md quoting the owner verbatim;
- step0/;
- the runner logs;
- task notes;
- an LF SHA256SUMS.txt covering every file except itself.

Any setup, check, test, gate or smoke failure, or any file outside the allowlist, is a HOLD with the output. No further attempt. A queued message never overrides a HOLD.

Reply with:
- Step 0 sites summary;
- head and tree;
- `git diff --stat origin/main HEAD`;
- RED and GREEN results (t1-red, t2-red, t2-green), with test 1's first-download bytes and file list from t2-green;
- every runner exit code;
- unit and smoke totals;
- push result;
- the evidence path.

[Claude → Builder] New small task in this thread: R-033 P3 (test precision). Approved by the owner (G1).

Owner (Tân), verbatim, 2026-12-05: "Sửa P3 ngay"; "Duyệt G1".

Binding WP: docs/superpowers/plans/2026-12-05-r033-p3-test-precision.md on branch docs/r033-p3 at 9c1f1a7b9927ede64ec5045ce6c101e72b602b50. Local copy C:/Users/Admin/.t3/local-drafts/r033p3/r033p3-wp.md, SHA-256 44bbb12a15cc55cf6a40fa3ef6c74b5b0de73b3b3a03c9ec3de15452cccf75a7. Read it first.

R-033 (PR #117) is merged at main c3c8b1c. Its delivery folder C:/Users/Admin/.t3/local-drafts/r033/delivery/ is final: do not change it. The new delivery folder is C:/Users/Admin/.t3/local-drafts/r033p3/delivery/ (runner config runner/r033p3-run.json, commit message runner/p3-message.txt, Claude's dry-run in red/).

Use only the shared runner: node C:/Users/Admin/.t3/local-drafts/_shared/haven-run.cjs C:/Users/Admin/.t3/local-drafts/r033p3/delivery/runner/r033p3-run.json <kind>:<label> [-- command]. Same worktree as before (qa-g6-closeout-01, now on perf/r033-first-download at 1b2c5bd, clean). Do not create a worktree or clone.

Do exactly this, nothing else:
1. RUN run:p3-fetch -- git fetch origin
   RUN run:p3-status -- git status --porcelain   (must be empty)
   RUN run:p3-switch -- git switch -c test/r033-p3-precision c3c8b1c3f2ef0e31e8bb09de2076f154cc4067a2
2. Check SHA-256 of C:/Users/Admin/.t3/local-drafts/r033p3/delivery/red/first-download.v5.spec.ts is f63e8d679a40cc2ca6980d1d06d58c056b18c09c37d0202c4837d8bc8523d87c, copy it over tests/e2e/first-download.spec.ts, check the SHA-256 again after copying. Change no other file.
   RUN run:p3-diff -- git diff --stat   (1 file, 4 insertions, 3 deletions)
3. RUN run:p3-build -- npm run build
   RUN run:p3-typecheck -- npm run typecheck
   RUN run:p3-lint -- npm run lint
   RUN run:p3-green -- npx playwright test tests/e2e/first-download.spec.ts --reporter=list   (4 passed)
4. RUN commit:p3 C:/Users/Admin/.t3/local-drafts/r033p3/delivery/runner/p3-message.txt
5. RUN quiet:quiet-gates-p3
   RUN gates:gates-p3
   RUN quiet:quiet-smoke-p3
   RUN smoke:smoke-p3   (expected 473 passed)
   RUN push:push-p3 gates-p3 smoke-p3

Check the new commit's blob for 0 CR bytes. Write delivery/README.md (owner quotes verbatim, head, tree, base, results table), delivery/runner-exits.json (every phase, exit, UTC, HEAD) and delivery/SHA256SUMS.txt. Any failure is a HOLD (write runner/HOLD.txt via the runner's own behaviour, reply with the output) and no further attempt. Do not open a PR or merge.

Reply with: model and effort used, every runner phase with its exit code, the commit SHA and tree, unit and smoke totals, the remote branch SHA, and the README path.

DEPS-01 Builder brief (Claude, Orchestrator). You are the Builder for a lockfile-only security update in Haven (tanntran2000/Build-Settlement). Follow AGENTS.md.

Owner (Tân), verbatim: "Mở PR deps riêng".

Binding WP: docs/superpowers/plans/2026-12-01-deps-01-cross-spawn.md on branch docs/deps-01 at 9f613354491e438ab95719c7acf8d8375b527f32.
Local copy: C:/Users/Admin/.t3/local-drafts/mansion-r4/deps-01-wp-9f61335.md, SHA-256 39d4f5f3dc8474ba6cd8b870b24306c3ba61bc22d3798c0102a7cf97bfb0f9c0. Read it first; it is binding.

Environment: this worktree (C:/Users/Admin/.t3/worktrees/Build-Settlement/qa-g6-closeout-01). It is currently on feat/mansion-furniture at 4f0c3935 (Mansion R4 PR #113, clean). Do not change that branch. Create the new branch here: `git fetch origin && git switch -c chore/deps-01-cross-spawn origin/main` (main 3c956f790bfd2e16ddfb5e8cf8cfba616b5cdaa9). No new worktree or clone.

Do, in order (WP steps 0–4):
0. Preflight: base, clean tree, advisory not withdrawn. HOLD if withdrawn.
1. `npm update cross-spawn --package-lock-only --ignore-scripts`. `git diff` must be exactly the three lines in the node_modules/cross-spawn entry (version/resolved/integrity 7.0.6 → 7.1.2), and package.json unchanged; anything else is a HOLD. Then `npm ci` and `npm audit --audit-level=moderate` (exit 0 expected).
2. Commit: `chore(deps): bump cross-spawn to 7.1.2 for GHSA-ghv9-86vm-4v8m`.
3. Quiet-machine record (same rule as before: 5 samples, mean ≤10 %, max ≤15 %, ports 4173/4174 free; re-check every 5 minutes, HOLD after 60 minutes), gates 1–7 in order at the exact head, full `CI=1 npm run test:smoke`. From the build output, state the bundle is unchanged apart from the build SHA literal.
4. Regular push of chore/deps-01-cross-spawn (new branch, no force). Do not open the PR; I open it.

Evidence: C:/Users/Admin/.t3/local-drafts/deps-01/delivery/ (README quoting the owner verbatim, the diff, the audit output, gate and smoke logs as .txt with HEAD and tree at the top, LF SHA256SUMS.txt).

Any setup, gate, audit or smoke failure is a HOLD with the output; no further attempt. A queued message never overrides a HOLD.

Reply with head, tree, the diff, the audit result, gate exits, unit and smoke totals, the push result and the evidence path.

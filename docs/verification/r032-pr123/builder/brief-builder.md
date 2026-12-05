R-032 Builder brief (Claude, Orchestrator). You are the Builder for a UI fix in Haven (tanntran2000/Build-Settlement). Follow AGENTS.md.

Owner (Tân), verbatim, 2026-12-05/06: "Dependabot trước rồi tới R-032"; "b đi"; "B"; "Duyệt G1".

Binding WP: docs/superpowers/plans/2026-12-06-r032-report-order-forecast.md on branch docs/r032 at 8cbf8fd862505b2f32c5eed6806c6c07af67ed9a.
- Local copy: C:/Users/Admin/.t3/local-drafts/r032/r032-wp.md, SHA-256 743641d8df01a7d710c4aa94296c289916cb868c1e905a827349040b65d3b073. Read it first; Scope, Steps and the HOLD rule are binding.
- Claude's dry run: C:/Users/Admin/.t3/local-drafts/r032/delivery/red/ (r032.patch and gate logs).

Environment:
- Work in this worktree (C:/Users/Admin/.t3/worktrees/Build-Settlement/qa-g6-closeout-01). It is clean, detached at 73694fd (main, PR #120 merged).
- No new worktree or clone. Laptop plugged in, lid open.

Shared runner, mandatory. Run every command through it; do not write, copy or edit any script, runner or config.
- RUN = `node C:/Users/Admin/.t3/local-drafts/_shared/haven-run.cjs C:/Users/Admin/.t3/local-drafts/r032/delivery/runner/r032-run.json`.
- Runner SHA-256 e6bbf3954d698480fd44ca10549f310d6f2f1ef71ccafd539f7176792b5df4f9; check it first.
- Any runner failure writes HOLD.txt. Stop at once and report; no further attempt.
- Inspect only with plain file reads, `git` commands and the runner. Do not keep REPL or script state across calls. Any tool error of your own is also a HOLD: write delivery/runner/HOLD.txt with the reason, stop, report.

Do, in order, one command at a time:
1. RUN run:fetch -- git fetch origin
   RUN run:status -- git status --porcelain   (must be empty)
   RUN run:switch -- git switch -c fix/r032-report-order-forecast 73694fdae8c08db7e19f4148131d658c7b248ebb
   RUN run:ci -- npm ci
2. Check SHA-256 of C:/Users/Admin/.t3/local-drafts/r032/delivery/red/r032.patch is b72ba11051d98cbcf99b0392eabc2a8ee2d525a45ee1e1345095c0d9bce7053c.
   RUN run:apply-test -- git apply --include=packages/ui/src/__tests__/r032-report-order-forecast.test.ts C:/Users/Admin/.t3/local-drafts/r032/delivery/red/r032.patch
   RUN red:red -- npx vitest run packages/ui/src/__tests__/r032-report-order-forecast.test.ts
   The red log must show 1 failed test and the Security target received `10`, expected `20`. Any other failure reason is a HOLD.
3. RUN run:apply-fix -- git apply --include=packages/ui/src/society-view.ts C:/Users/Admin/.t3/local-drafts/r032/delivery/red/r032.patch
   RUN run:blobs -- git hash-object packages/ui/src/society-view.ts packages/ui/src/__tests__/r032-report-order-forecast.test.ts   (must print cf12e1bcbede1ec74add343728cfedcf1668cab6 then 668ab5854861a7e4f3003018e354e578570707ed)
   RUN run:diff -- git diff --stat   (society-view.ts +7/−1; the new test file is untracked)
   RUN run:green -- npx vitest run packages/ui/src/__tests__/r032-report-order-forecast.test.ts packages/ui/src/__tests__/mansion-order-forecast.test.ts   (8 passed)
4. RUN commit:r032 C:/Users/Admin/.t3/local-drafts/r032/delivery/runner/commit-message.txt
   RUN run:committed-tree -- git rev-parse HEAD^{tree}   (must be 67c76db693e6c0c85d411f626c73d09f6edbc08f)
   RUN run:committed-diff -- git diff --stat origin/main HEAD   (2 files, 42 insertions, 1 deletion)
   Check both committed blobs have 0 CR bytes and the LF SHA-256 values in the WP (from `git cat-file blob HEAD:<path>`). Do not set core.autocrlf or any line-ending option.
5. RUN quiet:quiet-gates
   RUN gates:gates
   RUN quiet:quiet-smoke
   RUN smoke:smoke   (sets CI=1 itself; expected 473 passed, about 40 minutes)
   RUN push:push gates smoke   (regular push of the new branch, never force)

Not yours: sleep check, Windows event-log queries, opening the PR, merging.

Evidence: C:/Users/Admin/.t3/local-drafts/r032/delivery/. Include README.md quoting the owner verbatim (head, tree, base, results table), runner-exits.json (every phase, exit, UTC, HEAD), the runner logs, and an LF SHA256SUMS.txt covering every file except itself.

Any setup, check, test, gate or smoke failure, a lint warning, a tool error, or any file outside the allowlist, is a HOLD with the output. No further attempt. A queued message never overrides a HOLD.

Reply with: model and effort used, every runner phase with its exit code, the RED failure line, the commit SHA and tree, `git diff --stat origin/main HEAD`, unit and smoke totals, the remote branch SHA, and the README path.

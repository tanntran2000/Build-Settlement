DEPS-03 Builder brief (Claude, Orchestrator). You are the Builder for a CI configuration change in Haven (tanntran2000/Build-Settlement). Follow AGENTS.md.

Owner (Tân), verbatim, 2026-12-05: "Dependabot trước rồi tới R-032"; "b đi"; "Duyệt G1".

Binding WP: docs/superpowers/plans/2026-12-05-deps-03-dependabot.md on branch docs/deps-03 at 1bc55d6efea3a79e5506627a9d92f027b370f9d1.
- Local copy: C:/Users/Admin/.t3/local-drafts/deps03-dependabot/deps03-wp.md, SHA-256 c5ab59c36208be484d3240fffcd30001ac0adbcb8274673547094f0a7d8be970. Read it first; Scope, Steps and the HOLD rule are binding.
- Claude's dry run: C:/Users/Admin/.t3/local-drafts/deps03-dependabot/delivery/red/ (dependabot.yml, d.patch, dryrun.txt).

Environment:
- Work in this worktree (C:/Users/Admin/.t3/worktrees/Build-Settlement/qa-g6-closeout-01). It is clean on chore/deps-02b-drop-minimatch-override at 1687631 (PR #119, merged). Do not change that branch.
- No new worktree or clone. Laptop plugged in, lid open.

Shared runner, mandatory. Run every command through it; do not write, copy or edit any script, runner or config.
- RUN = `node C:/Users/Admin/.t3/local-drafts/_shared/haven-run.cjs C:/Users/Admin/.t3/local-drafts/deps03-dependabot/delivery/runner/deps03-run.json`.
- Runner SHA-256 e6bbf3954d698480fd44ca10549f310d6f2f1ef71ccafd539f7176792b5df4f9; check it first.
- Any runner failure writes HOLD.txt. Stop at once and report; no further attempt.
- Inspect only with plain file reads, `git` commands and the runner. Do not keep REPL or script state across calls. Any tool error of your own is also a HOLD: write delivery/runner/HOLD.txt with the reason, stop, report.

Do, in order, one command at a time:
1. RUN run:fetch -- git fetch origin
   RUN run:status -- git status --porcelain   (must be empty)
   RUN run:switch -- git switch -c ci/deps-03-dependabot 96e9432ef18ebcdc5f74a0fdb0eb6f0562646be4
   RUN run:ci -- npm ci
2. Check SHA-256 of C:/Users/Admin/.t3/local-drafts/deps03-dependabot/delivery/red/d.patch is 7d8204cfa240f2473f0afd76cc9b94dd454640adcd82ca1fb0537b88c4bf7d1d.
   RUN run:apply -- git apply C:/Users/Admin/.t3/local-drafts/deps03-dependabot/delivery/red/d.patch
   RUN run:blob -- git hash-object .github/dependabot.yml   (must print 1ca071bd33d02ad4190d5456bb9a1e111713a4c1)
   RUN run:status-after -- git status --porcelain   (only `?? .github/dependabot.yml`)
3. RUN commit:deps03 C:/Users/Admin/.t3/local-drafts/deps03-dependabot/delivery/runner/commit-message.txt
   RUN run:committed-tree -- git rev-parse HEAD^{tree}   (must be c21a22858274a0c57945e209d23f0ff1652fa6e0)
   RUN run:committed-diff -- git diff --stat origin/main HEAD   (1 file, 35 insertions)
   Check the committed blob has 0 CR bytes and SHA-256 2e377ca4d05174f488f304f012f57b79c65a6a8305636bd44f55d4f680897ecd (from `git cat-file blob HEAD:.github/dependabot.yml`). Do not set core.autocrlf or any line-ending option.
4. RUN quiet:quiet-gates
   RUN gates:gates
   RUN quiet:quiet-smoke
   RUN smoke:smoke   (sets CI=1 itself; expected 473 passed, about 40 minutes)
   RUN push:push gates smoke   (regular push of the new branch, never force)

Not yours: bundle comparison, sleep check, Windows event-log queries, opening the PR, merging, any repository setting.

Evidence: C:/Users/Admin/.t3/local-drafts/deps03-dependabot/delivery/. Include README.md quoting the owner verbatim (head, tree, base, results table), runner-exits.json (every phase, exit, UTC, HEAD), the runner logs, and an LF SHA256SUMS.txt covering every file except itself.

Any setup, check, test, gate or smoke failure, a lint warning, a tool error, or any file outside the allowlist, is a HOLD with the output. No further attempt. A queued message never overrides a HOLD.

Reply with: model and effort used, every runner phase with its exit code, the commit SHA and tree, `git diff --stat origin/main HEAD`, unit and smoke totals, the remote branch SHA, and the README path.

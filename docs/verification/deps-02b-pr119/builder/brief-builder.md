DEPS-02B Builder brief (Claude, Orchestrator). You are the Builder for a dev-dependency update in Haven (tanntran2000/Build-Settlement). Follow AGENTS.md.

Owner (Tân), verbatim, 2026-12-05: "DEPS-02 cách B"; "Duyệt G1".

Binding WP: docs/superpowers/plans/2026-12-05-deps-02b-drop-minimatch-override.md on branch docs/deps-02b at c421a2c7083f87d54b6015bebd57e0f9fa75f12d.
- Local copy: C:/Users/Admin/.t3/local-drafts/deps02b/deps02b-wp.md, SHA-256 cca89732ec876530f4242bdce9ec3638df3c447b68ff11b85be3f33ad750dc85. Read it first; Scope, Steps and the HOLD rule are binding.
- Claude's dry run: C:/Users/Admin/.t3/local-drafts/deps02b/delivery/red/ (b.patch, dryrun.sh, dryrun.txt, lock-changes.txt).

Environment:
- Work in this worktree (C:/Users/Admin/.t3/worktrees/Build-Settlement/qa-g6-closeout-01). It is clean on test/r033-p3-precision at edb9af6 (PR #118, merged). Do not change that branch.
- No new worktree or clone. Laptop plugged in, lid open.

Shared runner, mandatory. Run every command through it; do not write, copy or edit any script, runner or config.
- RUN = `node C:/Users/Admin/.t3/local-drafts/_shared/haven-run.cjs C:/Users/Admin/.t3/local-drafts/deps02b/delivery/runner/deps02b-run.json`.
- Runner SHA-256 e6bbf3954d698480fd44ca10549f310d6f2f1ef71ccafd539f7176792b5df4f9; check it first.
- Any runner failure writes HOLD.txt. Stop at once and report; no further attempt.

Do, in order, one command at a time:
1. RUN run:fetch -- git fetch origin
   RUN run:status -- git status --porcelain   (must be empty)
   RUN run:switch -- git switch -c chore/deps-02b-drop-minimatch-override a00a1a0db5e7d2fb26997731831687e0905a039e
   RUN run:audit-base -- npm audit --audit-level=moderate   (0 vulnerabilities)
   RUN run:versions -- npm view eslint@10.16.0 @typescript-eslint/parser@8.74.0 version   (record only; the pins are exact, so a newer upstream release is not a HOLD)
2. Check SHA-256 of C:/Users/Admin/.t3/local-drafts/deps02b/delivery/red/b.patch is 0902146d6efc79e30aafd1dbe497942c2edbbc61151d38d1be32ffb164b9b450.
   RUN run:apply -- git apply C:/Users/Admin/.t3/local-drafts/deps02b/delivery/red/b.patch
   Check SHA-256 of package.json is faa4d5ba9310b3f25b40515a2e9cca08d6ad7d08b319f6cc77af21d4d8661c92 and of package-lock.json is 10c246327326df2c39e52e865deb362d3cf7dded7f63b994e0a16af98b52f3cf, and both have 0 CR bytes. Anything else: HOLD.
   RUN run:diff -- git diff --stat   (2 files, 55 insertions, 52 deletions)
3. RUN run:ci -- npm ci
   RUN run:minimatch -- npm ls minimatch --all   (one minimatch@11.0.10, not "overridden")
   RUN run:audit -- npm audit --audit-level=moderate   (0 vulnerabilities)
   RUN run:lint -- npm run lint
   RUN run:typecheck -- npm run typecheck
   RUN run:unit -- npm test
4. RUN commit:deps02b C:/Users/Admin/.t3/local-drafts/deps02b/delivery/runner/commit-message.txt
   Check the committed blobs have 0 CR bytes and the SHA-256 values above; `git diff --stat origin/main HEAD` is 2 files, 55 insertions, 52 deletions. Do not set core.autocrlf or any line-ending option.
5. RUN quiet:quiet-gates
   RUN gates:gates
   RUN quiet:quiet-smoke
   RUN smoke:smoke   (sets CI=1 itself; expected 473 passed, about 40 minutes)
   RUN push:push gates smoke   (regular push of the new branch, never force)

Not yours: bundle comparison, sleep check, Windows event-log queries, opening the PR, merging.

Evidence: C:/Users/Admin/.t3/local-drafts/deps02b/delivery/. Include README.md quoting the owner verbatim (head, tree, base, results table), runner-exits.json (every phase, exit, UTC, HEAD), the runner logs, and an LF SHA256SUMS.txt covering every file except itself.

Any setup, check, test, gate or smoke failure, a lint warning, or any file outside the allowlist, is a HOLD with the output. No further attempt. A queued message never overrides a HOLD.

Reply with: model and effort used, every runner phase with its exit code, the commit SHA and tree, `git diff --stat origin/main HEAD`, audit result, unit and smoke totals, the remote branch SHA, and the README path.

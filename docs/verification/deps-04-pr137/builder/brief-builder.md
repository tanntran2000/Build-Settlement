DEPS-04 Builder: semver lockfile security update for Haven (tanntran2000/Build-Settlement). Follow AGENTS.md. Reply in English.

Binding WP (G1 approved): `docs/superpowers/plans/2026-12-16-deps-04-semver.md` on branch `docs/deps-04` at `9a3c00dfa2f801d06ab741e4f34e8ff5dcbfafc6` (local copy C:/Users/Admin/.t3/local-drafts/deps-04/binding-wp-9a3c00d.md). Owner (Tân), verbatim: "Mở DEPS-04 nhỏ: chỉ nâng semver lên 7.8.6 trong lockfile (Recommended)". Do exactly the WP steps 0–4; anything that differs from the WP is a HOLD for the owner. No further attempt after a failure.

Environment:
- Worktree: C:/Users/Admin/.t3/worktrees/Build-Settlement/qa-g6-closeout-01 (shared; currently `feat/a1-guard-bot` at d642dda, pushed). Do not create a new worktree or clone. Create the new branch with `git switch -c chore/deps-04-semver 2878e4d486afef1f4e3367dc7b40839ae58ce6e6` after `git fetch origin`; confirm `origin/main` is still 2878e4d (if not, HOLD).
- Do not delete or edit anything under test-results/ or any file outside package-lock.json.
- Use only the shared runner: `node C:/Users/Admin/.t3/local-drafts/_shared/haven-run.cjs C:/Users/Admin/.t3/local-drafts/deps-04/delivery/runner/deps04-run.json <phase>`. Labels are never reused. No sed or native text pipes for file edits; no ad-hoc scripts.

Phases (in order):
1. run:d4-preflight-status -- git status --porcelain=v1 ; run:d4-preflight-advisory -- gh api advisories/GHSA-rfgr-cjwv-66j6 --jq .withdrawn_at  (must print null)
2. run:d4-update -- npm update semver --package-lock-only --ignore-scripts
3. Verify the working package-lock.json SHA-256 is 42a2d1327620f023af706a5aff3c507a573fc91833318991ae5d6ea0dc0397e5 and has 0 CR bytes (record with run: phases using node -e or certutil; any mismatch = HOLD)
4. run:d4-ci -- npm ci ; run:d4-audit -- npm audit --audit-level=moderate
5. commit:d4-commit <message file containing exactly `chore(deps): bump semver to 7.8.6 for GHSA-rfgr-cjwv-66j6`>; then record `git diff --stat origin/main HEAD` (1 file, 4+/4−) and `git rev-parse HEAD:package-lock.json` (= e53161b3b1e70cf31df8f8c830331140468b9f5c)
6. quiet:d4-quiet ; gates:d4-gates ; smoke:d4-smoke
7. push:d4-push d4-gates d4-smoke ; then verify `git ls-remote origin chore/deps-04-semver` and the remote tree.

Write C:/Users/Admin/.t3/local-drafts/deps-04/delivery/BUILDER-REPORT.md (UTF-8, LF): head, tree, every phase with exit code, the owner quote, and the report's SHA-256. End your turn with HOLD and the report path. Do not open a PR.

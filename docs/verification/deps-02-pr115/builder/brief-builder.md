DEPS-02 Builder brief (Claude, Orchestrator). You are the Builder for a small security update in Haven (tanntran2000/Build-Settlement). Follow AGENTS.md.

Owner (Tân), verbatim: "Duyệt cách A".

Binding WP: docs/superpowers/plans/2026-12-02-deps-02-minimatch.md on branch docs/deps-02 at 23bf0c73186ef1164e77befa2483fbb897e0c870.
Local copy: C:/Users/Admin/.t3/local-drafts/deps-02/deps-02-wp.md, SHA-256 c194901fe1036896b463392cce24fa3bc1341a35ab96b5c43e886d5fdd7fecf4. Read it first; it is binding, including the expected diff and "Lessons applied".

Environment: this worktree (C:/Users/Admin/.t3/worktrees/Build-Settlement/qa-g6-closeout-01). It is on feat/mansion-furniture at 11f6813 (PR #113, already merged; clean). Do not change that branch. Create the new branch here: `git fetch origin && git switch -c chore/deps-02-minimatch origin/main` (main 78b663228a977c623943fb7466db5d30ac4ba6a3). No new worktree or clone.

Do, in order (WP steps 0–4):
0. Preflight: base, clean tree, all three advisories not withdrawn (`gh api advisories/<id> --jq .withdrawn_at`). HOLD if any was withdrawn.
1. In the root package.json change only `"minimatch": "11.0.3"` to `"minimatch": "11.0.10"` inside "overrides". Run `npm install --package-lock-only --ignore-scripts`. `git diff` must equal the WP's expected diff exactly (package.json 1 line; package-lock.json 8 lines in node_modules/minimatch and node_modules/@isaacs/nonrecursive-glob-match, with the integrity values in the WP); anything else is a HOLD. Then `npm ci` and `npm audit --audit-level=moderate` (exit 0 expected).
2. Do not set core.autocrlf or any line-ending option. Write the message to a file and `git commit -F <file>`: `chore(deps): bump minimatch override to 11.0.10 for GHSA-cf2h-pxjq-68xw`. Then check the COMMITTED result and record all four: `git diff --stat origin/main HEAD` is 2 files, 9 insertions, 9 deletions; `git diff origin/main HEAD` equals the expected diff; `git show HEAD:package.json` and `git show HEAD:package-lock.json` contain 0 CR bytes; `git log -1 --format=%s` equals the message.
3. Quiet-machine record (5 samples, mean ≤10 %, max ≤15 %, ports 4173/4174 free; re-check every 5 minutes, HOLD after 60 minutes of waiting), gates 1–7 in order at the exact head, full `CI=1 npm run test:smoke`. Do not run Windows event-log queries or your own baseline-build comparison; Claude Tester does the sleep check and the bundle comparison.
4. Regular push of chore/deps-02-minimatch (new branch, no force). Do not open the PR; I open it.

Evidence: C:/Users/Admin/.t3/local-drafts/deps-02/delivery/ (README quoting the owner verbatim, the diff, the audit output, the four step 2 checks, gate and smoke logs as .txt with HEAD and tree at the top, LF SHA256SUMS.txt covering every file except itself).

Any setup, check, gate, audit or smoke failure is a HOLD with the output; no further attempt. A queued message never overrides a HOLD.

Reply with head, tree, the diff, the four step 2 checks, the audit result, gate exits, unit and smoke totals, the push result and the evidence path.

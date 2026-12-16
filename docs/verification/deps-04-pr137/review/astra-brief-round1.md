DEPS-04 PR #137 independent review, round 1 (Astra). You are the independent Reviewer for Haven (tanntran2000/Build-Settlement), PR #137 (branch chore/deps-04-semver). Follow AGENTS.md. Read-only: do not edit, commit, push, install, build or run tests or scripts. Use git object commands only (git fetch, git show / git diff / git cat-file on commits) plus file reads; the working tree is in use by the Tester. Read-only `gh` GETs on this repository and `npm view` registry reads are allowed. Do not comment on any PR, change any setting, run WMI/process queries or read skills.

Head 004cd4a6bc83751d5c6fc198a4a495e35390f0af (tree 016613f2af868eab3a50bf03121bdfb9fac943e1), base main 2878e4d486afef1f4e3367dc7b40839ae58ce6e6. Run `git fetch origin` first.
Binding WP: docs/superpowers/plans/2026-12-16-deps-04-semver.md on docs/deps-04 at 9a3c00d. Owner (Tân), verbatim, 2026-12-16: "Mở DEPS-04 nhỏ: chỉ nâng semver lên 7.8.6 trong lockfile (Recommended)".
Builder report: C:/Users/Admin/.t3/local-drafts/deps-04/delivery/BUILDER-REPORT.md (two HOLDs were Claude's brief errors: the gh null check and the CRLF working-file check; both corrected by Claude, WP unchanged).

Check and report:
1. The diff is exactly the WP scope: package-lock.json only, 4+/4−; node_modules/semver 7.8.5 → 7.8.6 with the WP's resolved URL and integrity; the packages/ui devDependencies vite line `^6.4.6` → `6.4.6` matches packages/ui/package.json on main; committed blob e53161b3b1e70cf31df8f8c830331140468b9f5c, 0 CR bytes; commit subject exactly `chore(deps): bump semver to 7.8.6 for GHSA-rfgr-cjwv-66j6`; no other file.
2. semver 7.8.6 is the patched version for GHSA-rfgr-cjwv-66j6, its registry integrity matches the lockfile, publisher/maintainers and engines are consistent with 7.8.5, and every dependant's declared range accepts 7.8.6 (no duplicate semver copies introduced).
3. The vite line: confirm it is metadata only (installed vite stays 6.4.6) and say whether keeping it is acceptable.
4. Any risk the WP missed. Name issues as P1 (blocks merge) / P2 (should fix) / P3 (note); no scope growth.

Context (not for you to re-run): Builder at 004cd4a: npm ci, npm audit 0 vulnerabilities, gates 1–7 exit 0 (unit 4,090), smoke 554/554. Claude Tester run in progress.

Write the verdict to C:/Users/Admin/.t3/local-drafts/deps-04/astra-review/astra-round1.md: first line `VERDICT: PASS` or `VERDICT: FAIL`, then findings by severity with evidence and the commands you ran. Reply with the verdict and the file's SHA-256.

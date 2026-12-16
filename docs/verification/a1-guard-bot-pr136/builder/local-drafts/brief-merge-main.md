A1 Builder: update PR #136 from main (owner decision). Follow AGENTS.md; reply in English.

Facts: CI `quality-gate` at d642dda failed only at npm audit (GHSA-rfgr-cjwv-66j6, semver 7.8.5). DEPS-04 PR #137 fixed it and is merged: main is now 0669f7447851b7bc4cee6ba4d5601c0effdf42a9 (tree 016613f2af868eab3a50bf03121bdfb9fac943e1), which differs from the A1 base 2878e4d only in package-lock.json (blob e53161b3b1e70cf31df8f8c830331140468b9f5c). A re-run of the old CI reuses the old checkout, so the branch needs main merged in.
Owner Tân, verbatim, 2026-12-16: "Merge main vào nhánh A1, chạy lại kiểm tra (Recommended)".

Do exactly this, with the shared runner and the NEW config C:/Users/Admin/.t3/local-drafts/a1-guard-bot/delivery/runner-merge/a1-merge-run.json (allowlist: package-lock.json only; labels never reused; no sed or native text pipes; no ad-hoc scripts):
1. `git fetch origin` (plain run: phase), then `git switch feat/a1-guard-bot` and confirm HEAD = d642dda2e649e425a6e1a3ebd7b6cd3952ea0b25, clean worktree, and origin/main = 0669f74 (otherwise HOLD). The worktree is currently on chore/deps-04-semver (merged; leave that branch alone).
2. run:m-merge -- git merge --no-ff --no-commit origin/main   (must stage only package-lock.json; any conflict or other path = HOLD, then `git merge --abort` is NOT allowed without asking — just stop).
3. commit:m-commit C:/Users/Admin/.t3/local-drafts/a1-guard-bot/delivery/runner-merge/merge-message.txt   (the runner commits the merge; check after: HEAD has two parents d642dda and 0669f74; `git diff --stat d642dda HEAD` = package-lock.json only, 4+/4−; `git diff --stat origin/main HEAD` = only the 8 A1 paths, +1,981/−0; `git rev-parse HEAD:package-lock.json` = e53161b3…9f5c).
4. run:m-ci -- npm ci ; run:m-audit -- npm audit --audit-level=moderate (exit 0).
5. quiet:m-quiet ; gates:m-gates ; smoke:m-smoke.
6. push:m-push m-gates m-smoke (regular push, no force), then verify remote head and tree.
If smoke fails: stop with HOLD, copy the failing test folder(s) from test-results/ to delivery/runner-merge/smoke-failure/ BEFORE anything else, and do not rerun.
Write C:/Users/Admin/.t3/local-drafts/a1-guard-bot/delivery/MERGE-REPORT.md (UTF-8, LF): head, tree, parents, every phase with exit code, the owner quote, and the report SHA-256. End with HOLD and the report path. Do not open or edit any PR.

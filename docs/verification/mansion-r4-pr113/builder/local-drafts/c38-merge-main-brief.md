Mansion R4 correction 38, step 2 (Claude, Orchestrator). Merge main into the PR #113 branch.

Owner (Tân), verbatim: "Mở PR deps riêng" (correction 38), then "Dot đã merg và xanh" (DEPS-01 PR #114 merged; main CI green).

Binding plan is now correction 38: C:/Users/Admin/.t3/local-drafts/mansion-r4/binding-plan-391796e.md
= docs/superpowers/plans/2026-11-28-mansion-rooms.md at 391796e54402e2ed66766231df7942e737b7ea76 on docs/mansion-design. Read "### Correction 38"; it is binding.

State: main is now 27ea1c99f37add27c1a33168bcf88e32891a7091 (merge of PR #114; versus the old base 3c956f7 it changes only the three cross-spawn lines in package-lock.json, 7.0.6 → 7.1.2). This worktree is on chore/deps-01-cross-spawn (merged; leave it).

Do:
1. `git fetch origin`, then `git switch feat/mansion-furniture`; confirm HEAD 4f0c3935e365ab8d3f4ab607bb9719e170807fc7 and a clean tree.
2. `git merge --no-ff origin/main` with the message file content: `Merge main (DEPS-01 cross-spawn update) into feat/mansion-furniture`. Do not override core.autocrlf or any line-ending setting.
3. Check BEFORE anything else and record: no conflict; `git diff 4f0c393 HEAD` is exactly the three cross-spawn lines in package-lock.json; the merge tree equals de2ba9e372320c0ace3f4b0b37d728f896da747a (orchestrator's `git merge-tree` dry run); the merge commit's parents are 4f0c393 and 27ea1c9; the committed lockfile blob has zero CR bytes.
4. `npm ci`, `npm audit --audit-level=moderate` (exit 0 expected).
5. Regular push of feat/mansion-furniture (fast-forward from 4f0c393; no force). Do not touch the PR. No gates or smoke this step: the Claude Tester runs them next at the new head.

Evidence in C:/Users/Admin/.t3/local-drafts/mansion-r4/delivery/c38-merge/ (README quoting correction 38 and the owner verbatim, the step 3 checks, audit and push output as .txt, LF SHA256SUMS.txt).

Any setup, conflict, check, audit or push failure is a HOLD with the output; no further attempt.

Reply with head, tree, the step 3 checks, the audit result, the push result and the evidence path.

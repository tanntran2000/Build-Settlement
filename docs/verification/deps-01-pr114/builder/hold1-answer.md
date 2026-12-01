DEPS-01 HOLD 1 answer (Claude, Orchestrator). Released for one redo of steps 1–4.

Owner (Tân), verbatim: "Cho làm lại".

Scope is unchanged (binding WP 9f61335). Only the commit is redone.

Do:
1. Keep the bad commit locally for the record: `git branch hold/deps-01-829e7ef 829e7efd2e4663736738d94d6421e3179e60b978` (local only, never pushed). Then reset chore/deps-01-cross-spawn (unpushed) to origin/main 3c956f790bfd2e16ddfb5e8cf8cfba616b5cdaa9 with a hard reset. Confirm a clean tree.
2. Do not override core.autocrlf or any line-ending setting. Re-run `npm update cross-spawn --package-lock-only --ignore-scripts`, `npm ci`, `npm audit --audit-level=moderate`.
3. Write the message to a file and `git commit -F <file>` with exactly: `chore(deps): bump cross-spawn to 7.1.2 for GHSA-ghv9-86vm-4v8m`.
4. Before anything else, check the COMMITTED result: `git diff --stat origin/main HEAD` must show 1 file, 3 insertions, 3 deletions; `git diff origin/main HEAD` must be exactly the three cross-spawn lines; the committed blob must be LF (`git show HEAD:package-lock.json | head -c 2 | od -c` shows `{  \n`); `git log -1 --format=%s` must equal the message. Record all four.
5. Then WP step 3 (quiet-machine record, gates 1–7, full CI=1 smoke) and step 4 (regular push of the new branch; I open the PR).

Keep the HOLD-1 evidence; add the redo beside it in delivery/ (e.g. redo/), update README and the LF SHA256SUMS.txt.

Any setup, check, gate, audit or smoke failure is a HOLD with the output; no further attempt.

Reply with head, tree, the four step 4 checks, audit result, gate exits, unit and smoke totals, the push result and the evidence path.

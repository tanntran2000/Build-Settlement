P7-C C1 Builder: C1.2c (d283e53) accepted by Claude: the dispatcher merge, the two fixes and the timeout are correct. C1.3 at the new head is released. PR and merge are still not allowed (PR #125 already exists; Claude handles it).

Tested head must be d283e53854a8712476379f893fda5768615feb98, tree 532ed4e628d134ff066fcbecbb7f93cfa501f1a4 (delivery/runner/tested-head.json already says so). Config unchanged.

Do, through the shared runner only, in this order, with labels new where the runner requires it:
1. quiet
2. gates   (§6 gates 1–7 at the tested head)
3. smoke   (CI=1 npm run test:smoke; about 40 minutes)
4. push    (fast-forward push of feat/p7c-c1-action-points; checks gates.txt and smoke.txt)
5. Any failing phase is a HOLD; do not retry. Do not edit any file. No force-push.
6. Add a C1.3b section to GREEN-REPORT.md: each phase, exit codes, unit and smoke totals, durations, the remote head. Do not use `git stash`.

Reply with a table of the four phases (child exit, runner exit, result), unit and smoke totals, and the pushed remote head.

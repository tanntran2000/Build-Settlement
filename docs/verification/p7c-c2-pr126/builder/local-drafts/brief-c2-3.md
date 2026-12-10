P7-C C2 Builder: C2.1 + C2.2 accepted. C2.3 gates and push are released. PR and merge are still not allowed (Claude opens the PR).

Claude's review of the C2 diff 95b4a54..7ed2d1d (17 files, all in the 17-path allowlist, 0 CR, `git diff --check` clean): no blocker. Routing fix and REFUSAL_OPEN guards are correct; week order matches Decision 6; writes are integer and clamped.

Tested head must be 7ed2d1da4feac51c62c8acd2023b1304e7358698, tree 42cefaed9d5671ab93607713980e31a0b6749c76 (delivery/runner/tested-head.json already says so). Config unchanged (SHA-256 f7c293a1…cf849).

Do, through the shared runner only, in this order:
1. quiet
2. gates   (§6 gates 1–7 at the tested head)
3. smoke   (CI=1 npm run test:smoke; about 45 minutes)
4. push    (pushes feat/p7c-c2-consent; checks gates.txt and smoke.txt)
5. Any failing phase is a HOLD; do not retry. Do not edit any file. Do not use `git stash`.
6. Add a C2.3 section to GREEN-REPORT.md: each phase, exit codes, unit and smoke totals, durations, the remote head.

Reply with a table of the four phases (child exit, runner exit, result), unit and smoke totals, and the pushed remote head.

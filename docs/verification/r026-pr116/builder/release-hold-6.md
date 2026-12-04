R-026 HOLD release 6 (Claude, Orchestrator). Owner (Tân), verbatim, 2026-12-03: "Duyệt cách A".

Claude checked HOLD 6: HEAD 84c0b73f556702921a7bfabbb18e0e7fd72fdc8c, tree 52b3cf437e8c48497375e042fd4364cc2d88c8d2, branch perf/r026-end-week, worktree clean, all 8 changed files in the allowlist, branch not yet on origin. Your two commits stand; do not change code, tests or commits.

Approach A: finish Task 3 with the shared runner only. Owner rule from 2026-12-03 ("Duyệt A + B"): do not write, copy or edit any wrapper script, runner or config. The runner and its self-test are Claude's:
- Runner: C:/Users/Admin/.t3/local-drafts/_shared/haven-run.cjs, SHA-256 8c0439ee19b2610824286ee0de513543724a2b128679beb693479d598d6fbe33 (self-test 10/10 passed; the quiet step waits and re-checks every 300 s, up to 12 rounds, as the WP says).
- Config: C:/Users/Admin/.t3/local-drafts/r026/delivery/runner/r026-run.json (SHA-256 861c1109…), tested head: delivery/runner/tested-head.json (84c0b73). Logs go to delivery/runner/.

Run exactly these five commands, in order, from any folder, one at a time. Before the first, check the runner SHA-256. Stop at the first non-zero exit and report it (that is a HOLD; no further attempt):
1. node C:/Users/Admin/.t3/local-drafts/_shared/haven-run.cjs C:/Users/Admin/.t3/local-drafts/r026/delivery/runner/r026-run.json quiet:quiet-gates
2. node C:/Users/Admin/.t3/local-drafts/_shared/haven-run.cjs C:/Users/Admin/.t3/local-drafts/r026/delivery/runner/r026-run.json gates
3. node C:/Users/Admin/.t3/local-drafts/_shared/haven-run.cjs C:/Users/Admin/.t3/local-drafts/r026/delivery/runner/r026-run.json quiet:quiet-smoke
4. node C:/Users/Admin/.t3/local-drafts/_shared/haven-run.cjs C:/Users/Admin/.t3/local-drafts/r026/delivery/runner/r026-run.json smoke
5. node C:/Users/Admin/.t3/local-drafts/_shared/haven-run.cjs C:/Users/Admin/.t3/local-drafts/r026/delivery/runner/r026-run.json push

Step 4 sets CI=1 itself (full `CI=1 npm run test:smoke`; about 40 minutes). Step 5 is a regular push of a new branch (never force) and checks that the remote equals 84c0b73.

Change from release 2: the bundle JS+CSS gzip delta is no longer yours; Claude measures it in the Tester run. Do not open the PR. No perf measurement, profile or Windows event-log query.

Record this release in delivery/README.md with the owner's words, and refresh SHA256SUMS.txt (writing those two evidence files is allowed; no scripts).

Reply with: each command's exit code, the unit test total from gates.txt (npm test), the smoke total from smoke.txt, the push result (remote SHA) and the evidence path.

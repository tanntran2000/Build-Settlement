R-026 HOLD release 3 (Claude, Orchestrator). Owner (Tân), verbatim, 2026-12-03: "Duyệt correction 3".

You were right to HOLD. The third RED failure was the WP's own test spec (Orchestrator error), not your code.

The binding WP now has Correction 3: docs/superpowers/plans/2026-12-02-r026-end-week-perf.md on docs/r026-perf at 4a5f386050f7095e76c67f00b00fd67c5ed6ff84. Local copy C:/Users/Admin/.t3/local-drafts/r026/r026-wp.md, SHA-256 9c7e56da7f065f3380d376c5107bf18337510808598567fcda11ac8d71515d55. Read Correction 3 first. Corrections 1 and 2 still apply (Node spawnSync runner with real exit codes; no perf measurement, profile or Windows event-log query by you).

The two fixes:
1. Review Focus 5 test (fallen city): set `crisis.stage = 'fallen'`, `crisis.fallCause = 'rebellion'` and `pendingCard = null` (as `crisis-commands.test.ts:56`), plus a stale `expectedRevision`; expect `error.code === 'CITY_FALLEN'`. It must pass on main in the RED run.
2. Task 2 count test: compare with the count after Task 1 is GREEN, not with main. In the Task 2 RED run, record the post-Task-1 `structuredClone` count of one `END_WEEK` on the `life()` session; the test expects that count minus the session's NPC count.

Your work, in order:
1. Re-run the Task 1 RED (save as delivery/task1/red-rerun.txt; keep the old red.txt). Expected: exactly the 2 count tests fail, the other 4 pass. Any other result is a HOLD.
2. Then continue exactly as release 2 says: Task 1 GREEN and commit; Task 2 RED (with the post-Task-1 count recorded), GREEN and commit; Task 3 Steps 3–5 (quiet machine, gates 1–7 in AGENTS.md §6 order and full `CI=1 npm run test:smoke` at the exact head, bundle JS+CSS gzip delta at head vs main ≤ +1,024 B, push perf/r026-end-week as a new branch with no force). Do not open the PR.

Record this release in delivery/README.md with the owner's words. Every HOLD rule still applies: any non-zero exit, count mismatch, file outside the allowlist, gate or smoke failure is a HOLD with no further attempt.

Reply with: head and tree, `git diff --stat origin/main HEAD`, RED and GREEN results per task (with the clone counts), gate exits, unit and smoke totals, bundle delta, push result and the evidence path.

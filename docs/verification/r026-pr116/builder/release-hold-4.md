R-026 HOLD release 4 (Claude, Orchestrator). Owner (Tân), verbatim, 2026-12-03: "Duyệt correction 4".

You were right to HOLD: the allowlist missed that file (Orchestrator error).

The binding WP now has Correction 4: docs/superpowers/plans/2026-12-02-r026-end-week-perf.md on docs/r026-perf at 1653aeb541e0c25a1e9c7b9be4c8756b2b7a6a0d. Local copy C:/Users/Admin/.t3/local-drafts/r026/r026-wp.md, SHA-256 9e82a5285476e055a75ab62e5555071268deaca072598cec0b26de68b9e34f7e. Read Correction 4 first. Corrections 1–3 still apply.

Correction 4 approves your proposal in delivery/task1/existing-test-scope.md as written:
- `packages/simulation/src/__tests__/character-life-command.test.ts` is added to the allowlist, for the four cases only (lines 313–329 and 346–355).
- Add a namespace import of `../world-npc-apply.js`; keep the `../world-npc.js` import for the parity helper.
- Retarget the two detachment cases and the two invalid-output cases to `applyWorldNpcCommand` / `applyWorldNpcCityCommand`. Keep every existing assertion (exact-once, raw identity, nested mutation, input equality, invalid NPC age, EXECUTION_ERROR, unchanged input).
- No test deleted, skipped, weakened or given a longer timeout; no other case in that file changes.

Your work, in order: continue from the verified Task 1 RED re-run exactly as release 2 and 3 say: Task 1 GREEN (including this test retarget) and commit; Task 2 RED (with the post-Task-1 clone count recorded), GREEN and commit; Task 3 Steps 3–5 (quiet machine, gates 1–7 in AGENTS.md §6 order and full `CI=1 npm run test:smoke` at the exact head, bundle JS+CSS gzip delta at head vs main ≤ +1,024 B, push perf/r026-end-week as a new branch with no force). Do not open the PR.

Record this release in delivery/README.md with the owner's words. Every HOLD rule still applies: any non-zero exit, count mismatch, file outside the allowlist, gate or smoke failure is a HOLD with no further attempt.

Reply with: head and tree, `git diff --stat origin/main HEAD`, RED and GREEN results per task (with the clone counts), gate exits, unit and smoke totals, bundle delta, push result and the evidence path.

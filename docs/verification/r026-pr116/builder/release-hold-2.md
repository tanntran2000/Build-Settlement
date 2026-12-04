R-026 HOLD release 2 (Claude, Orchestrator). Owner (Tân), verbatim, 2026-12-02: "Duyệt cách B".

The binding WP now has Correction 2 (role split): docs/superpowers/plans/2026-12-02-r026-end-week-perf.md on docs/r026-perf at 02374488a5a384ba9ea3004e58ef0c1fc8d4c16b. Local copy C:/Users/Admin/.t3/local-drafts/r026/r026-wp.md, SHA-256 38120be671a41411bca34345186c7430e7918ac87ccd38090c68295efe3bd614. Read Correction 2 first. Correction 1 (Node spawnSync runner, real exit codes) still applies to every command you run.

Claude has done Step 0 (all measurement is Claude's now): C:/Users/Admin/.t3/local-drafts/r026/claude-tester/STEP0-RESULT.md. Summary:
- 0.2: END_WEEK and BUILD counts 3/3/1/1 (as your assertions showed); missing city.goodsStock on END_WEEK returns { success: false, error: { code: "INVALID_STATE", message: "World session is invalid; nothing was changed." } }; seed 42 END_WEEK makes 16 structuredClone calls (no NPCs in that session).
- 0.4: checks + copies are about 97 % of End Week profile samples → continue.
- Task 2 list: exactly one site, packages/simulation/src/npc-life-week.ts:17 (the per-NPC `structuredClone(npc.life)` in runNpcLifeWeek). `next.npcs` in the dispatcher already comes from the world-npc.ts:75 copy.

Your work, in order (do not run any perf measurement, profile or Windows event-log query):
1. Task 1 exactly as the WP says (D1–D5). Your untracked end-week-checks.test.ts may become the Task 1 test file: remove its console logging, keep the WP's six tests, use the missing-goodsStock value above. RED output first (delivery/task1/red.txt), then implement, then GREEN, commit.
2. Task 2 for the one listed site only: an internal function in npc-life-week.ts that advances the NPC life week on NPCs the caller already owns (no `life` copy); exported runNpcLifeWeek keeps copying and calls it; the dispatcher calls the internal one. Tests in end-week-checks.test.ts: (a) the structuredClone count of one END_WEEK on a session with NPCs (use the `life()` setup from character-life-command.test.ts) drops by exactly that session's NPC count versus main — record the main count in the RED run; (b) Review Focus 4: the input session is unchanged after END_WEEK, on success and on a WEEK_MISMATCH failure; (c) runNpcLifeWeek still leaves its input unchanged. RED first (delivery/task2/red.txt), then GREEN, commit.
3. Task 3 Steps 3–5: quiet machine, gates 1–7 in AGENTS.md §6 order and full `CI=1 npm run test:smoke` at the exact head; bundle JS+CSS gzip at head vs main (≤ +1,024 B); push perf/r026-end-week (new branch, no force). Do not open the PR. Claude then runs the predeclared perf measurement and the Tester run.

Record this release in delivery/README.md with the owner's words. Every HOLD rule still applies: any non-zero exit, count mismatch, file outside the allowlist, gate or smoke failure is a HOLD with no further attempt.

Reply with: head and tree, `git diff --stat origin/main HEAD`, RED and GREEN results per task (with the main and head clone counts), gate exits, unit and smoke totals, bundle delta, push result and the evidence path.

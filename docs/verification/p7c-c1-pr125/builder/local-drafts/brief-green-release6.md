P7-C C1 Builder: GREEN HOLD 6 (run:green-simple-2) released. Push, PR and merge are still not allowed.

Owner (Tân), verbatim, 2026-12-08, first answer: "Cho đo thêm rồi quyết (Recommended)" (Claude may run one more timing probe before he decides). Second answer, after the probe: "Tăng timeout test (Recommended)". The option he chose reads: the Builder adds a 120000 ms timeout to this one test only (the repo already has 15000 ms precedents), changes no setup and no assertion, runs it at most 2 times, then commits C1.2. Ticks over 50 ms are judged later by the C1.3 tick script.

Claude's diagnosis (throwaway probe, deleted; worktree unchanged, 15 status lines, HEAD 3648acd): your new setup is correct; the test passes when given time. One replay of 60 weeks takes about 17-25 s because it runs about 610 commands and every command costs about 26-34 ms with 100 NPCs, including old commands (BUILD median 28.9 ms, UPGRADE 29.2 ms). END_WEEK median 32.9 ms, first 55.5 ms, max 104.1 ms. The test runs two replays. Your C1.2 code is not implicated.

Claude renamed HOLD.txt to HOLD-6-green-simple-2-released.txt. Runner and config unchanged (config SHA-256 bf58618e…).

Do:
1. In packages/simulation/src/__tests__/npc-interaction-simple.test.ts, add `, 120000` as the timeout argument of `it('preserves deterministic complete End Week for 100 NPCs across60 weeks', ...)` only. Change nothing else in the file. Keep it LF.
2. RUN run:green-simple-4 -- npx vitest run packages/simulation/src/__tests__/npc-interaction-simple.test.ts
3. If it fails on a timeout again, RUN run:green-simple-5 (same command) once. Any other failure, or a failure of green-simple-5, is a HOLD.
4. When the simple file passes: continue brief-green.md step 4 onward (run:unit-all, a new typecheck label, commit:c1-2, green-status, green-log), then step 6 (GREEN-REPORT.md: HOLD 6, both owner quotes, Claude's timing numbers above, the one-line diff, new hashes).
5. Do not use `git stash`. Keep the existing recovery stash and list it in the report.

Reply as brief-green.md asks, plus the one-line diff and the test's duration.

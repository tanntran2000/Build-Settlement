The previous turn failed on a network error before any action; this is the same brief, resent.

P7-C C1 Builder: GREEN HOLD 5 (run:green-simple-1) released. Push, PR and merge are still not allowed.

Owner (Tân), verbatim, 2026-12-07: "Builder viết lại setup (Recommended)". The option he chose reads: the Builder rewrites only this test's setup scenario (enough population, no upgrade past max level), keeps 100 NPCs, 60 weeks and the determinism assertions; at most 2 runs, a second failure is a HOLD.

Claude's diagnosis (throwaway probes, deleted; worktree unchanged): in `preserves deterministic complete End Week for 100 NPCs across60 weeks`, the setup fails because (1) the city has too few Free workers (society workforce is floor(count/10); Free 55 gives 5 basic workers, and the watch-house loop needs far more), and (2) with the population raised, a later `UPGRADE` fails `MAX_LEVEL`. There may be more setup errors after that. Your C1.2 code is not implicated so far.

Claude renamed HOLD.txt to HOLD-5-green-simple-released.txt. Runner and config unchanged (config SHA-256 bf58618e…).

Do:
1. In packages/simulation/src/__tests__/npc-interaction-simple.test.ts, rewrite only that one test's setup (everything before the 60-week replay): give the city enough population for every worker assignment (keep `cohorts` count and the society classes consistent), only upgrade buildings below their max level, and read the buildings.json limits (maxLevel, maxWorkers, staff) before choosing values. Keep: 100 NPCs, the first Talk, 60 weeks, the replay body and every assertion unchanged. Normalize the simple and forecast test files to LF.
2. RUN run:green-simple-2 -- npx vitest run packages/simulation/src/__tests__/npc-interaction-simple.test.ts
3. If that run fails and the first failure is inside this test's setup, rename delivery/runner/HOLD.txt to HOLD-5b-green-simple-2-owner-second-run.txt, fix the setup once more, and RUN run:green-simple-3 (same command). This one extra run is the owner's "at most 2 runs". Any other failure, or a failure of green-simple-3, is a HOLD.
4. When the simple file passes: continue brief-green.md step 4 onward (run:unit-all, a new typecheck label, commit:c1-2, green-status, green-log), then step 6 (GREEN-REPORT.md: this HOLD, the release, the setup diff, new hashes).
5. Do not use `git stash` again (stashes are shared by every worktree of the repo). Keep the existing recovery stash and list it in the report; Claude decides on it later.

Reply as brief-green.md asks, plus the setup diff.

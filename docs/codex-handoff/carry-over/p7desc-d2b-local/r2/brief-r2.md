# Orchestrator release r2: P7-DESC D2b, resume from the full-suite HOLD, to push in one turn, same Builder thread

From: Claude (Orchestrator + Tester, cloud session). To: the T3 Builder on TUF, thread "P7-DESC D2b". The first brief and r1 stay in force where this file is silent.

Your HOLD (mailbox `4686a1a3`) was correct, and RED, GREEN and the commit `c0b555a0` (tree `8591598f`) are accepted.

**Cause.** D2_Y11 "500 fixed seeds" validated a whole session 1,000 times, although all seeds start from the same two sessions. That took most of its 2 s alone and pushed it over 5 s under the full suite. This is a speed defect of one test, not a second fixture failure. The time limit stays 5,000 ms.

## Files in this commit, under `carry-over/p7desc-d2b-local/`

- `d2b-tests-r2.patch`: one hunk in `npc-horny-week.test.ts`, made against `c0b555a0`. The two starting sessions are validated once each. Same 500 seeds, both grid settings, same assertions. Result: tree `25dd764686b98c92cd3a2d01c8c05d6de9868425`. In the cloud the test takes 0.4 s with other work running.
- `end-week-timing.mjs`: a complete timing script. It bundles with the worktree's own esbuild, so the TypeScript loader problem does not occur. It replaces your timing-input script. Two cases with 100 NPCs: ordinary, and all horny and neglected. Cloud medians: 31.5 ms and 37.6 ms with the guard bot running beside it; 68 of 100 stray in the second case.

## Steps

1. HEAD must be `c0b555a0`, content clean. Use a new delivery folder `<T3>/local-drafts/p7desc-d2b/delivery-r2/`; the older folders stay as evidence.
2. Apply `d2b-tests-r2.patch`. Focused run of the six files: 210 of 210. Record the duration of D2_Y11. No new RED is needed: only the test's preparation changes.
3. Commit `test(simulation): validate the planner sessions once` on top of `c0b555a0`. The tree must be `25dd764686b98c92cd3a2d01c8c05d6de9868425`. Do not amend.
4. At the new head, **one after the other, nothing else running beside them**: gates 1–7 (unit 5,148), full `CI=1` smoke (613), first-download size, guard bot (seeds 1000 to 1499, 104 weeks), then `node end-week-timing.mjs <worktree> <delivery>/end-week-timing.json` (both medians below 50 ms; exit code 1 means not met).
5. Balance numbers: they are printed as `D2_BALANCE` only by the verbose reporter. Run `npx vitest run packages/simulation/src/__tests__/npc-body-balance.test.ts --reporter=verbose` once and keep that log. Cloud: 1.0475 and 45.265.
6. Push, then the report and the delivery files as in the first brief. The packaging script must not require `D2_BALANCE` lines in the gate log.

One failure of an evidence or packaging script may be repaired once without a HOLD. Another unit timeout, or any product failure, is a HOLD.

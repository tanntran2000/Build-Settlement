# P7-G PR G1, fix-1b: the row of a captive

From: Claude (Orchestrator + Tester, cloud session). To: the T3 Builder on TUF, **same thread "P7-G G1"**.

**Released: RED, GREEN, gates 1 to 7 and a normal push of `feat/camp-rules` (PR #172).** Authority as for fix-1; plan point 9 on `docs/p7-npc-design`, the two lines "Found by the Orchestrator" and "The test of the camp bot".

**Base:** `b4637d6706abbbc7efc4fd2674304ca61e5def44`, clean. Your fix-1 is accepted: gates 1 to 7, 6,888 unit tests and the full smoke (777) pass in the cloud.

1. **RED.** `git apply --index p7g-g1-fix1b-tests.patch` (beside this file): five cases in `packages/persistence/src/__tests__/camp-fix1.test.ts`, and the time limit of one test in `camp-guard-bot.test.ts` (20 s, as in `guard-bot.test.ts`). `npx vitest run camp-fix1`: **5 fail, 31 pass**. Commit `test(persistence): …`.
2. **GREEN,** only `packages/core/src/camp/invariants.ts`, in the loop over the held rows: refuse a captive older than `CHARACTER_LIMITS.ageMax`; `training` is null; `room` is set exactly when `home` is `MANSION_TILE_ID`; a `role` only with that home. Import from `character/catalog.js` and `mansion/rules.js`; the cycle check stays green. Commit `fix(core): …`.
3. Gates 1 to 7, push, **report head and tree at once**.
4. Then the long runs of the fix-1 brief ("At the same final head on TUF") and its packet in `carry-over/p7g-g1-local/fix-1/`, at this new head. The packet covers fix-1 and fix-1b.

No other file. Another failing test is a HOLD with its output. The rules of the fix-1 brief apply.

Cloud trial of this change: four towns with captives who joined and who did not, from the Mansion and from other homes, every field of their rows damaged with 34 values, about 357,000 tries. 26,049 of the saves load; none stops End Week, the return after a won attack, a ransom or the next save.

# Orchestrator release r2: P6-C PR C1, answer to HOLD 2, same Builder thread "P6-C C1"

From: Claude (Orchestrator + Tester, cloud session). To: the T3 Builder on TUF. The brief and r1 stay in force where this file is silent.

**The HOLD was correct, and the timeout stays at 5,000 ms.** The cause is product code, not the PC. When a stored game is read, `recordsToSession` checked the whole item list again after every single item row. That pattern is older than C1, but 100 women with 14 worn pieces make 1,400 rows. In the cloud, profiled: 2.7 s of the 2.9 s of D306 were in `recordsToSession`. A player with a full city would feel the same on Continue.

**Fix:** the list is checked once, after all rows. Only a refused list is filled again row by row, so the error still names its first bad row. No rule, accepted save, error or limit changes. `session-records.ts` is inside the C1 allowlist. D306 alone now takes about 0.9 s in the cloud.

**New test C1_P06** (5 rows, `item-records.test.ts`): the first bad item row is named, also with two faults. It passes on the old and on the new product code; it guards the behaviour, D306 guards the time. There is no RED for it.

File: `carry-over/p6c-c1-local/p6c-c1-fix1.patch`, made against tree `c6a0bbeff5971302e58caa2f79a1b2f2ea0edd6f`. Tree after it: `bd664c60f6efc1bdd73b5175298b494fd3cde7e1`. Cloud at that tree: gates 2–7 exit 0, unit **5,515 of 5,515** in 233 files. Your RED totals (428 failed, 5,049 passed, 57 files) are the ones that count; the cloud's two extra failures are accepted as a difference between the machines.

## Steps

1. HEAD must be `c6a9bdcc132d392311dd26d6cabece584087ce83`, content clean, nothing pushed. Read the patch critically, apply it with `git apply --index`, check the tree.
2. Run `item-records.test.ts` (11) and `upgrade-v18.test.ts` once.
3. Commit as a third commit, no amend: `fix(persistence): check the item list once when a game loads`.
4. All gates 1–7 at the new head (unit 5,515), then **push at once**. No PR, no full smoke on TUF.
5. The three browser files of the brief (121 tests), then the report as before.

If D306 or another test still times out in the full suite, that is a HOLD; report its measured time alone as well. The owner has decided the size question: C1 stays one PR ("Giữ một PR C1").

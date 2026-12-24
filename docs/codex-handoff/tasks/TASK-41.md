# TASK-41 · review · PR #161 · P6-C C2 after fix-1

- **Kind:** review, the official independent G4 re-review under protocol v1.6. A review task never authorises a merge.
- **PR:** https://github.com/tanntran2000/Build-Settlement/pull/161, branch `feat/p6c-c2`.
- **Commit to inspect:** `3eaeeb2c00ff1d59b58deb992463769be1ec538e`, tree `163e55926a16de267816da47984427733f65e896`: two commits on the head of TASK-40 (`531be758`), two product files +17 / −17, four test files +23 / −2.
- **Base:** `main` `c19d4a1889cac0bcc6ce1a8e4c21889c3ec77004`.
- **Binding documents:** those of TASK-40; your report `reports/TASK-40.md` at `1b7c0b58`; the answer `reviews/TASK-40.md`; the release `carry-over/briefs/p6c-c2-fix1-tuf.md`.
- **Thread:** the same thread as TASK-40 (`6b2cb27b-db38-83ee-952b-d311c9db10bc`).
- **Time budget:** 20 min.
- **Output:** `docs/codex-handoff/reports/TASK-41.md`.

## Context

All three findings of TASK-40 were confirmed and fixed. The owner approved the changed expected value (C2_W08, week 6 to week 5), verbatim: "Duyệt đổi test C2_W08". Claude wrote the fix and its tests; the Builder checked and committed them.

Results at this head: Tester gates 7/7, unit 5,577; full cloud smoke 635 of 635; Builder gates 7/7 on Windows, RED 3 failed / 290 passed. End Week with 14 pieces each: 44 and 47 ms on TUF, 48 and 47 ms in the cloud. First download 226,370 B.

`settleDepartingEquipment` in `household-week.ts` also gives one week too many. That line is older than P6-C and is a separate work package that the owner has approved; it starts after this PR is merged. It is not a finding for this PR.

## Checks

1. **F1.** A piece she takes off in closed week N can be claimed in planning weeks N+1, N+2 and N+3 and is gone after that, as for found and crafted items. The same holds for the Casual pieces of a bored NPC. The room check still refuses as before.
2. **F2.** End Week goes on from a loaded count at the limit and one below it; the bot check is right there and as strict as before everywhere else.
3. **F3.** One list for each NPC, built before anything is taken off. Is there a path in which the list is out of date when it is read, for example through the NPC who acted before her?
4. **Nothing else changed:** same order of steps, same salts and draws, same public behaviour of `gearWeek` without the new argument.
5. Anything in the whole PR that TASK-40 could not see because of these three defects.

The review is read-only on code. You may run unit tests, typecheck, lint and build; no full smoke and no 500-seed guard bot. Report findings with `file:line`, reproduction and fix. The last line is `VERDICT: PASS` or `VERDICT: FAIL`.

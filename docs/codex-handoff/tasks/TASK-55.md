# TASK-55 · review · PR #165 after fix-1 · lipstick L1

- **Kind:** review under protocol v1.6. A review task never authorises a merge.
- **PR:** https://github.com/tanntran2000/Build-Settlement/pull/165, branch `feat/lipstick-state`.
- **Commit to inspect:** `225725f566c70895d34c0b9946b9d6f06d609c2c`, tree `cb5e16ff1369cd556a11811a68cb3cf8c4dbe954`.
- **Base of this round:** `66b0f15760b4c7b9213cdfcb8b28f4cacf1d97a7`, the head of TASK-54: three commits, 8 files, +90 / −10. The verdict covers the whole PR against `main` `49a294090c3bef92bfc2778b3f812ea4ab4c9601`.
- **Thread:** resume the thread of TASK-54, `6b2e7ec9-697c-83ee-b2b4-52ebf2c69082`.
- **Read first:** `reviews/TASK-54.md`, `carry-over/briefs/lipstick-l1-fix1-tuf.md`, `carry-over/lipstick-l1-local/delivery-fix-1/`.
- **Time budget:** 20 min.
- **Output:** `docs/codex-handoff/reports/TASK-55.md`.

## Context

All four findings of TASK-54 were confirmed and fixed. Gates 1 to 7 pass at this head on TUF and in the cloud (unit 6,024). Claude tried 127 states (six colours, print on the Lord, print on an NPC, worn lipstick, from one week too early to 500 weeks too late) through the core guard, Import and the detached rows: the last valid week passes, every other week is refused, and the three ways always agree. The full cloud smoke and GitHub CI are running.

## Checks

1. Each finding of TASK-54 is closed: weeks of prints and worn lipstick, the Lord's prints in the detached rows, the golden test, the type of the v20 guard.
2. The limits come from `npc-lipstick.json` and follow Decision 4: a print lasts 1 week (Peach 2), worn lipstick 4 weeks (Strawberry 2), counted with the week it starts. No state that L2 can reach is refused, a lovers' print that starts at the open week included.
3. The guard bot's own oracle has the same limits without calling the product.
4. Nothing else changed: no existing assertion, no approved number, no file outside the eight.
5. Anything new in these 8 files, and anything of severity P2 or higher that TASK-54 missed in the PR. Please look for all of it in this round.

The review is read-only on code. No full smoke and no 500-seed guard bot. Report findings with `file:line`, severity, reproduction and fix; say so when `main` has the same. The last line is `VERDICT: PASS` or `VERDICT: FAIL`.

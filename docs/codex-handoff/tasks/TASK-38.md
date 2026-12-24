# TASK-38 · review · PR #160 · P6-C C1 fix-2, re-review after TASK-37

- **Kind:** review. Independent G4 re-review under protocol v1.6. A review task never authorises a merge.
- **PR:** https://github.com/tanntran2000/Build-Settlement/pull/160, branch `feat/p6c-c1`.
- **Commit to inspect:** `6250e5155c6e822dec4c1ad733cd4b60fa58f44b`, tree `c9975d0874be9349ab0720d5241069e3dddad7e5`. One commit on the head of TASK-37 (`dc59bc2e`): 10 files, +80 / −9.
- **Base:** `main` `e83a1512ce24fe08d85aaab5c0a4754d6d46a748`.
- **Binding documents:** plan `docs/superpowers/plans/2026-12-24-p6c-adult-items.md` at `435c6ba8` on `docs/p7-npc-design`, now with Correction 2; my marks on your findings in `reviews/TASK-37.md`; the release `carry-over/briefs/p6c-c1-fix2-tuf.md`.
- **Thread:** resume the Codex Cloud thread of TASK-37.
- **Time budget:** 20 min.
- **Output:** `docs/codex-handoff/reports/TASK-38.md`.

## Context

Owner decision (Tân, 2026-12-24), verbatim: "Duyệt thêm 2 file" (`simulation/src/npc-body-week.ts`, `core/src/world/npc.ts` join C1).

Results at this head: Tester gates 7/7, unit 5,530; Builder gates 7/7 on Windows, RED 14 failed on the old product code. The full cloud smoke is running when this task is written; a failure is reported to you before any merge. **Disclosure:** Claude wrote the fix and its tests; the Builder checked and committed them.

## Checks

1. **P1.** Your three imports, and any mix of them, now end the week. Is every stored value that ends by week covered, also for an NPC who leaves, is sold or strays that week? Does the step change anything for a normal game?
2. **Old saves.** Your three files are refused, from file, local storage and records, for every ruleset 14 to 19. Is any save that the game itself could write under those rulesets refused now? The 33 ids in `NEW_ITEMS` against the catalog; keys and texts in old item states that could match one by accident.
3. **Shelf.** Every shelf that `drawDrugShelf` can give, and every rest of it after purchases, is accepted. Your two examples are refused.
4. **Gear record.** The check also runs for upgraded saves, detached records and a roster without a city state. Nothing that the game can write is refused.
5. **Validators.** Both Hospital lists.
6. **Declined finding.** I kept one P2 without a change: a save changed by hand can hold and sell new items. Reason in `reviews/TASK-37.md`. If you still see a path without a changed file, or a harm that adding Money by hand does not already allow, show it. Otherwise please state that it does not block.
7. **Load.** The second whole-list check is skipped for a list that already passed. Any input that slips through?

The review is read-only on code. You may run unit tests, typecheck, lint and build in the cloud; do not run the full smoke or the 500-seed guard bot. Report P1/P2/P3 findings with `file:line`, reproduction and fix. The last line is `VERDICT: PASS` or `VERDICT: FAIL`.

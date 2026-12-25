# TASK-48 · review · PR #163 · P6-C C4 after fix-2

- **Kind:** review, the official independent G4 re-review under protocol v1.6. A review task never authorises a merge.
- **PR:** https://github.com/tanntran2000/Build-Settlement/pull/163, branch `feat/p6c-c4`.
- **Commit to inspect:** `d3641ba290030cecdfddf97a5fba1d52d68b29f4`, tree `1d913236875ef593be7821d8c810b280a533e94a`: two commits on the head of TASK-47 (`0af216d5`), two product files and three C4 test files, +65 / −16.
- **Base:** `main` `c2611a75fe41a795b359fbc83963e7454a068d58`.
- **Binding documents:** those of TASK-47, with the plan now at `9b089a4cdf8b30560e19b7a396ee3db7cb678e0a` (Correction 12); your report `reports/TASK-47.md` at `df699462`; the answer `reviews/TASK-47.md`; the releases `carry-over/briefs/p6c-c4-fix2-tuf.md` and `p6c-c4-fix2-resume-tuf.md`.
- **Thread:** the same thread as TASK-46 and TASK-47 (`6b2df1ea-cfcc-83ee-95cf-bbcfc28210b8`).
- **Time budget:** 15 min.
- **Output:** `docs/codex-handoff/reports/TASK-48.md`.

## Context

Both findings of TASK-47 were confirmed. The owner was asked under AGENTS §4 and decided, verbatim: "Duyệt sửa lượt 2 C4" and, for one comparison in the new test C4_E17, "Duyệt sửa test C4_E17".

- **F1** is answered by the text, not by a shared calculation (Correction 12.1): wages, home, the Lord's traits, outfit, gear and boredom all move obedience before the roll, so the screen says "about". The exact end-of-week number is not promised any more and is no finding by itself.
- **F2:** the kept shelf rows hold the world seed. Seed and week decide the whole shelf.

The Builder wrote both. Results at this head: Tester gates 7/7, unit 5,735; full cloud smoke 668 of 668, no retry; Builder gates 7/7 on Windows (`carry-over/p6c-c4-local/delivery/fix-2/`); first download 232,369 B gzip; lowest text contrast 5.37, on disabled buttons.

## Checks

1. **F1.** Every place that shows the chance says "about"; the number is `takeOffPercent` at her obedience now; no other text of C4 promises an exact roll.
2. **F2.** Load of another world, of an older save of the same world, and of a save with an empty shelf, with the shop left open. Ordinary purchases keep their Sold rows.
3. **C4_E17 and C4_V21** prove what they claim. The one JSON pass in E17 hides no difference of content.
4. Nothing else changed since TASK-47.

The review is read-only on code. You may run unit tests, typecheck, lint and build; no full smoke and no 500-seed guard bot. Report findings with `file:line`, reproduction and fix. The last line is `VERDICT: PASS` or `VERDICT: FAIL`.

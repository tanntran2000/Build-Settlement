# TASK-47 · review · PR #163 · P6-C C4 after fix-1

- **Kind:** review, the official independent G4 re-review under protocol v1.6. A review task never authorises a merge.
- **PR:** https://github.com/tanntran2000/Build-Settlement/pull/163, branch `feat/p6c-c4`.
- **Commit to inspect:** `0af216d54d085cdbd114dfedc3a895fd422be8cc`, tree `81c1c26251317edb4ceb01d0a7105c86363f14a0`: four commits on the head of TASK-46 (`d0071a2d`), eight product files +81 / −36, 11 files in all +231 / −47.
- **Base:** `main` `c2611a75fe41a795b359fbc83963e7454a068d58`.
- **Binding documents:** those of TASK-46, with the plan now at `eed90b3bb5158751956c5600e83e644ca2ee27d3` (Correction 11); your report `reports/TASK-46.md` at `aef6ca50`; the answer `reviews/TASK-46.md`; the releases `carry-over/briefs/p6c-c4-fix1-tuf.md` and `p6c-c4-fix1b-tuf.md`.
- **Thread:** the same thread as TASK-46 (`6b2df1ea-cfcc-83ee-95cf-bbcfc28210b8`).
- **Time budget:** 20 min.
- **Output:** `docs/codex-handoff/reports/TASK-47.md`.

## Context

All six findings of TASK-46 were confirmed and fixed. The owner approved one more product file and new expected values in tests that C4 itself added, verbatim: "Duyệt sửa 6 lỗi C4". No assertion that is on `main` changed. This time the Builder (gpt-6.1-sol) wrote the code and the tests; the Orchestrator wrote Correction 11 and read every line. Fix-1b takes the held-Money note off a sold offer; the Tester found it in a browser.

Results at this head: Tester gates 7/7, unit 5,734; full cloud smoke 666 of 666, no retry; Builder gates 7/7 on Windows (`carry-over/p6c-c4-local/delivery/fix-1/`); first download 232,338 B gzip; lowest text contrast 5.37, on disabled buttons.

## Checks

1. **F1.** Every card and line asks by the item itself: inventory, storage and worn. The number before equipping equals the number after it.
2. **F2.** The combined line equals `gearWeek` and the one roll of End Week: caps, rounding for a Light NPC, obedience, underwear only, Dark, no piece. The single lines say "Alone".
3. **F3.** Repeated and quick clicks, by pointer and by keyboard, on one offer and on neighbours. Sold rows stay, the index sent is always the right one, also with two equal offers, after another command, after End Week, after another tile, another Drug Store or a loaded save. Focus and heading count.
4. **F4 and fix-1b.** The text of a refused button always holds the refusal of the command. The held-Money note never appears on a sold offer.
5. **F5.** One Escape closes one layer: tip by focus, by hover and by both; card with and without focus inside; open dialog; report phase, where the counter is not on the page. The listener in the shell takes no Escape that belongs to something else.
6. **F6.** Wear 73, 74 and 80, the third and the fourth week, and regions without wear.
7. Anything in the whole PR that TASK-46 could not see because of these defects.

The review is read-only on code. You may run unit tests, typecheck, lint and build; no full smoke and no 500-seed guard bot. Report findings with `file:line`, reproduction and fix. The last line is `VERDICT: PASS` or `VERDICT: FAIL`.

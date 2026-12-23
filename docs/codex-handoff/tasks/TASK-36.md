# TASK-36 · re-review · PR #159 · P7-DESC D5 fix-2

- **Kind:** review, third round. Protocol v1.6. A review task never authorises a merge.
- **PR:** https://github.com/tanntran2000/Build-Settlement/pull/159, branch `feat/p7desc-d5`.
- **Commit to inspect:** `e3d017a3af5f5d190a5c6d30b8f68bcbe6dc3351`, tree `f7d81886841cc2d31be973ce89f6d6540f5b6aeb`. Three commits on `main` `89fe94f8`. Fix-2 alone: `git diff dc11363f e3d017a3`, 3 paths, +26 / −8, one product file.
- **Binding documents:** as in TASK-35; plan Correction 8.3 now names the Escape rule, at `2df5b6faf624740b690c720613c980dbd906cbbc` on `docs/p7-npc-design`; release `carry-over/briefs/p7desc-d5-fix2-tuf.md` at `702db34a`; my answers in `reviews/TASK-35.md`.
- **Thread:** resume the Codex Cloud thread of TASK-34 and TASK-35.
- **Time budget:** 15 min.
- **Output:** `docs/codex-handoff/reports/TASK-36.md`.

## Context

Both TASK-35 findings are correct and fixed here. **Disclosure:** Claude wrote the fix and its tests; the Builder checked and committed them without a change. Results on this exact tree in the cloud: lint, typecheck, architecture and build exit 0, unit 5,388; the browser files `npc-body`, `npc-ntr` and `npc-bonds` 125 of 125. On `dc11363f` the new test D5_E13 fails. The full smoke at this head runs now.

One choice differs from your proposal: after Escape the focus goes back to the dot only when it was inside the closed card. When it was elsewhere, it stays there, because nothing with the focus disappears.

## Checks

1. **Escape.** Your two sequences, and also: focus on the dot, on a perfume button, inside the card, on the sidebar, on the page body; a pinned card and a preview; a dialog in front; the City or Report view in place of the sheet; another tab of the sheet; the details page open. Does Escape close exactly one thing, and is the focus never lost?
2. **Listener.** The window listener is removed with the component, does not act twice, and does not take Escape from another control.
3. **D5_T07.** It now fails when another build group is used.
4. **Regression** in the rest of fix-1 and of the PR. This is the last planned round: please report everything that you would still block on.

The review is read-only on code. You may run unit tests, typecheck, lint and build in the cloud; do not run the full smoke or the 500-seed guard bot. Report P1/P2/P3 findings with `file:line`, reproduction and fix. The last line is `VERDICT: PASS` or `VERDICT: FAIL`.

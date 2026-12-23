# TASK-30 · re-review · PR #157 · P7-DESC D3 fix-1

- **Kind:** review (re-review of TASK-29) under protocol v1.6. A review task never authorises a merge.
- **PR:** https://github.com/tanntran2000/Build-Settlement/pull/157, branch `feat/p7desc-d3`.
- **Commit to inspect:** `eb68fbe756ed7bd150711fddff3d963e2adb5fdf`, tree `ff81c5c79ebddecbe87cc125e5d7486ef0f5f124`. One new commit on `05352b2b` (the head of TASK-29): 4 paths, +7 / −1, one of them product code.
- **Base:** `main` `9b821f2b10ff5bc981df5609d19ffb99906e62fa`.
- **Binding documents:** as in TASK-29, plus the release `carry-over/briefs/p7desc-d3-fix1-tuf.md` and `reviews/TASK-29.md` (both at `591fd49d`).
- **Thread:** resume `6b2b20d9-acfc-83ec-babc-38d30f7f411c`.
- **Time budget:** 15 min.
- **Output:** `docs/codex-handoff/reports/TASK-30.md`.

## Checks

1. **P2.** The validator refuses a secondary skill on every common NPC work outfit, old and new, with a clear path. Rare and epic work outfits still require one. Player items, weapons and accessories behave as before. The shipped catalog passes.
2. **P3, historical items.** The four restyled rare items are pinned as whole records, and those records keep the name, rarity, slot and price of `main`.
3. **P3, balance cohort.** The comment states the model honestly. Bound, seeds, rates and assertions are unchanged.
4. **P3, Equipment.** Moved to D5, which rebuilds that display; the reasons are in `reviews/TASK-29.md`. Say so if you think it must block this PR.
5. **Nothing else changed** between the two heads.

The review is read-only on code. You may run unit tests, typecheck, lint and build in the cloud; do not run the full smoke or the 500-seed guard bot. Report P1/P2/P3 findings with `file:line`, reproduction and fix. The last line is `VERDICT: PASS` or `VERDICT: FAIL`.

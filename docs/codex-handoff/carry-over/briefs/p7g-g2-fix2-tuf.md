# P7-G PR G2, fix-2 after TASK-79

From: Claude (Orchestrator + Tester, cloud session). To: the T3 Builder on TUF, **same thread "P7-G G2"**.

**Released: RED, GREEN, gates 1 to 7 and a normal push to `feat/camp-home` (PR #174).** This also ends the AGENTS §4 HOLD on the discharge line.

**Authority.** Tân, 2026-12-31, verbatim: "Cho sửa lượt 2 G2". Recorded in the plan on `docs/p7-npc-design` at `45827d67584064d9e4426642ee97b5607aca82fa`, "Clarifications after G2 Step 0", point 12.

**Read:** `docs/codex-handoff/reports/TASK-79.md` and `reviews/TASK-79.md`. **Base:** the head of the PR, `8b6494043fb988815bfc6645bf9ebe1829a91fc8`.

## Steps

1. Stop your own long runs at `8b649404` (your recorded PID and its children). Keep what they wrote, marked as superseded.
2. **RED**, commit `test: …`: apply `docs/codex-handoff/carry-over/briefs/p7g-g2-fix2-tests.patch` (sha256 `b6e4d8e16fd2016416bfdb4e60576285e3ccfb6acb893eed3eb06b4139b25856`, LF). At the base nine cases fail: eight in `camp-home-fix1.test.ts` and one in `camp-home.test.ts`. Everything else passes.
3. **GREEN**, commit `fix: …`, four product files and no other:
   1. `character-life-command.ts`: a command no longer sends patients home. Remove that call and its import.
   2. `camp-week.ts`: the camp's week lets go every patient without a bed right after the betrayal line, before the camp's answers, the kidnap and the calls. So the discharge line stands before "taken". Until then she counts as a patient, also in the crime draw of that week.
   3. `camp-home.ts`: a discharge clears her bed and writes its line, nothing else. The history entry, the search for last week's entries and the week argument go. `runCampHomeWeek` still lets go whoever has no bed when it is called alone.
   4. `core/src/camp/home.ts`: a saved patient needs a tile that has a building, not an open Hospital with room. The other limits stay. A scene stops the save only while it is unanswered.
4. Texts, numbers and draws do not change. Another failing existing test is a HOLD with its output.
5. Gates 1 to 7 in order at the exact final head (the cloud counted 7,024 unit tests in 297 files), first download below 250,000 B (the cloud trial: 248,805 B), then push.
6. Browser list of Step 0 at the final head, `--trace off`. Then the long runs again, detached, with the timing last and alone, and `LONG-RUNS-DONE.txt` at the end.

## Delivery

`docs/codex-handoff/carry-over/p7g-g2-local/delivery-fix2/` as before, short. Long runs in `long-runs/` for the final head.

## Rules

As in the last brief. AGENTS §4: two failed rounds on one subject is a HOLD.

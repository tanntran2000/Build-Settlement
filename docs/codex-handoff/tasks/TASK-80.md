# TASK-80 · re-review · PR #174 · P7-G G2, fix-2

- **Kind:** review, the official independent G4 review under protocol v1.6. A review task never authorises a merge.
- **PR:** https://github.com/tanntran2000/Build-Settlement/pull/174, branch `feat/camp-home`.
- **Commit to inspect:** `9f586f7822dd9c072bb8a71cc5049f85b0ae5fbc`, tree `f10fa6615d8049177f2557f829bcdad7573be1ce`. Two commits (`6db395f2` tests, `9f586f78` fix) since your last review (`8b649404`).
- **Base:** `main` `e7391919c1433bbe0f2f6e55b4f3d56c31b1d022`.
- **Tester at this head (cloud):** gates 1 to 7 exit 0, 7,024 unit tests in 297 files, first download 248,818 B (limit 250,000 B). The full browser smoke is running and is not claimed here.
- **Binding documents** on `docs/p7-npc-design` at `45827d67584064d9e4426642ee97b5607aca82fa`: the plan, now with point 12 of "Clarifications after G2 Step 0", and the spec v0.4.
- **Owner,** 2026-12-31, verbatim: "Cho sửa lượt 2 G2".
- **Answer to your report:** `reviews/TASK-79.md`; brief `carry-over/briefs/p7g-g2-fix2-tuf.md`.
- **Thread:** resume the thread of TASK-78 and TASK-79 (same PR).
- **Time budget:** 30 min.
- **Output:** `docs/codex-handoff/reports/TASK-80.md`.

## The bar (plan point 11, unchanged)

A fault that ordinary play can reach, or that loses or damages a save, blocks. A fault that needs a save edited by hand and loses no original save is reported under its own heading and does not block. The verdict stays yours.

## Checks

1. **The three findings of TASK-79.** Closed, or open with a reproduction. Nine cases failed before the fix.
2. **The new rule (plan point 12).** A patient whose Hospital closed, lost its workers, was replaced or opened again: every command on her, Release, another Hospital, her own time, a call, a betrayal, a kidnap, an attack, a full Hospital, two such patients, and a building lost during End Week itself. One discharge line, in the right letter, and never a patient without a bed after it.
3. **Saves** made between the closure and End Week load and close their week.
4. **The whole PR in ordinary play,** as in check 4 of TASK-79, and no difference from `main` while the camp is switched off.
5. **Content limits** and **scope:** four product files and two test files change; no text, number, dependency or CI file.

The verdict covers the whole PR at the commit above. The last line is `VERDICT: PASS` or `VERDICT: FAIL`.

# TASK-44 · review · PR #162 · P6-C C3 after fix-2

- **Kind:** review, the official independent G4 re-review under protocol v1.6. A review task never authorises a merge.
- **PR:** https://github.com/tanntran2000/Build-Settlement/pull/162, branch `feat/p6c-c3`.
- **Commit to inspect:** `e82abda49006c22b8aae8a50ff0ef36e7ef86a7a`, tree `806da2a0784cbcbdc89a2d9b62069a56f425a962`: two commits on the head of TASK-43 (`81539a03`), five product files +21 / −34, two test files +28.
- **Base:** `main` `560dc75337c1ee9612b3f0593b41c92fa31bdf20`.
- **Binding documents:** those of TASK-43, with the plan now at `91fcd04b10a1644977445663ab705bf137d73113` (Corrections 7 and 8); your report `reports/TASK-43.md`; the answer `reviews/TASK-43.md`; the release `carry-over/briefs/p6c-c3-fix2-tuf.md`.
- **Thread:** the same thread as TASK-42 and TASK-43 (`6b2cfa4d-b970-83ee-a53d-fe2d303670b8`).
- **Time budget:** 20 min.
- **Output:** `docs/codex-handoff/reports/TASK-44.md`.

## Context

R1, R2 and R3 were confirmed and fixed. No product file outside the approved list, no existing assertion, expected value or limit changed. Claude wrote the fix and its tests; the Builder checked and committed them. Because R1 and R2 repeat subjects of TASK-42, the Builder's session stopped under AGENTS §4 and asked the owner whether fix-2 may run; he answered there, verbatim: "ok".

Results at this head: cloud Tester gates 1-7 exit 0, unit 5,712 of 5,712 in 237 files, full smoke 635 of 635; required CI `quality-gate` and `claude-review` success; Builder RED 3 failed / 164 passed, GREEN 167 / 167, gates 1-7 exit 0. First download 229,625 B gzip (limit 250,000). End Week with 14 worn pieces: TUF 43.4 and 47.9 ms; the two cloud runs 52.7 and 50.8 ms, above 50; in alternating cloud rounds `main` 42.8 / 43.1 / 40.4 and this head 41.9 / 39.0 / 43.9 ms, same game result. The owner was asked and decided, verbatim: "Lấy TUF làm chuẩn" (Correction 8): the 50 ms limit counts on TUF, and in the cloud the head must not be slower than `main` when measured alternately.

## Checks

1. **R1.** The public dispatcher takes one plain copy, before key validation and routing, and every handler gets that copy. Your proxy case for `defId` at 1,000 and at 100,000 milli, and the care helper with a different type in the payload. Deliberate limit: city commands and the three post commands (`ASSIGN_NPC`, `UNASSIGN_NPC`, `MOVE_NPC_HOME`) still pass the caller's own object on, because `character-life-command.test.ts` pins that identity; they read it as on `main`. Is there a case in which that is worse than on `main`?
2. **R2.** `hasWeeklyKeys` without the third argument is the text of `main`, also for changing proxies and for a sparse list.
3. **R3.** Next-week planning, 20 book lines, birthday and the other closing events, a post that End Week clears. The Lust Book still settles in its own week, the list never exceeds 20 and a new line always stays.
4. **F1 to F7 of TASK-42** are still closed.
5. Anything in the whole PR that the earlier findings hid.

The End Week limit is settled by Correction 8 and measured as stated above; a slower review host is not a finding by itself.

The review is read-only on code. You may run unit tests, typecheck, lint and build; no full smoke and no 500-seed guard bot. Report findings with `file:line`, reproduction and fix, and say for each whether normal play can reach it. The last line is `VERDICT: PASS` or `VERDICT: FAIL`.

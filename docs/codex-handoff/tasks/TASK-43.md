# TASK-43 · review · PR #162 · P6-C C3 after fix-1

- **Kind:** review, the official independent G4 re-review under protocol v1.6. A review task never authorises a merge.
- **PR:** https://github.com/tanntran2000/Build-Settlement/pull/162, branch `feat/p6c-c3`.
- **Commit to inspect:** `81539a039b4e46feca0d186ae8ed136cd3dabd7c`, tree `bf41881160fa034bc040d7e4b232e91a252015ec`: two commits on the head of TASK-42 (`3557d60a`), ten product files +85 / −52, two test files +52 / −1.
- **Base:** `main` `560dc75337c1ee9612b3f0593b41c92fa31bdf20`.
- **Binding documents:** those of TASK-42, with the plan now at `b9a9f92d6288e3ce044dbd75e4965e95713c6951` (Correction 6); your report `reports/TASK-42.md` at `7ecd23e3`; the answer `reviews/TASK-42.md`; the release `carry-over/briefs/p6c-c3-fix1-tuf.md`.
- **Thread:** the same thread as TASK-42 (`6b2cfa4d-b970-83ee-a53d-fe2d303670b8`).
- **Time budget:** 20 min.
- **Output:** `docs/codex-handoff/reports/TASK-43.md`.

## Context

All seven findings of TASK-42 were confirmed and fixed. The owner approved three more product files, verbatim: "Duyệt thêm 3 file". No existing assertion, expected value or limit changed. Claude wrote the fix and its tests; the Builder checked and committed them.

Results at this head: Tester gates 7/7, unit 5,709; full cloud smoke 635 of 635; Builder gates 7/7 on Windows, RED 7 failed / 157 passed, GREEN 164 / 164. End Week with 14 pieces each: 37.3 and 37.6 ms on TUF, 31.5 and 32.3 ms in the cloud. First download 229,632 B gzip. The bot that gives goods every week: 120 runs on the same tree, 58,783 commands, 0 failures. The 500-seed run is in progress at this head.

## Checks

1. **F1.** Nothing in End Week reads the affection of a Love Potion: wages, posts, route, absence, plans, household, mansion, interactions, bonds. A failed End Week leaves the input as it was. The game without a Love Potion is the same as before.
2. **F2.** Plain data get the same answer as on `main`, and both of your examples are refused. A second look with `Object.keys` instead of `Reflect.ownKeys`: is there a plain object for which the answer differs?
3. **F3 and F4.** Buy, shelf, gift, care, perfume and surgery: one read of each field, no getter runs, the button and the command agree in every case, also at the largest exact numbers.
4. **F5.** Both ways to an act and the decline of a request.
5. **F6.** Every writer of recent history uses `addRecent`; the list never grows over 20, stays in order, and no other line is lost earlier than before when no book was read this week. A save with 20 book lines still works.
6. **F7.** Legal saves still load: a condom sold, destroyed or used while the refusal is open, and older saves without the field.
7. Anything in the whole PR that TASK-42 could not see because of these defects.

The End Week limit (below 50 ms) is measured on TUF and in the cloud Tester run, see above; a slower review host is not a finding by itself.

The review is read-only on code. You may run unit tests, typecheck, lint and build; no full smoke and no 500-seed guard bot. Report findings with `file:line`, reproduction and fix. The last line is `VERDICT: PASS` or `VERDICT: FAIL`.

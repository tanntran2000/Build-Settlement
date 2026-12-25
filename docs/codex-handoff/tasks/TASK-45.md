# TASK-45 · review · PR #162 · P6-C C3 after fix-3

- **Kind:** review, the official independent G4 re-review under protocol v1.6. A review task never authorises a merge.
- **PR:** https://github.com/tanntran2000/Build-Settlement/pull/162, branch `feat/p6c-c3`.
- **Commit to inspect:** `2acd4b30f548c72386c65413a8cda2bc9201aa22`, tree `cfd0fd1a3561db192dc678c1dc7c854ad5846f9d`: two commits on the head of TASK-44 (`e82abda4`), one product file +6 / −5, two test files +24 / −1.
- **Base:** `main` `560dc75337c1ee9612b3f0593b41c92fa31bdf20`.
- **Binding documents:** those of TASK-44, with the plan now at `ffaa789704605fa26d13ae4c81915d4e7f0b7696` (Corrections 8 and 9); your report `reports/TASK-44.md`; the answer `reviews/TASK-44.md`; the release `carry-over/briefs/p6c-c3-fix3-tuf.md`.
- **Thread:** the same thread as TASK-42 to TASK-44 (`6b2cfa4d-b970-83ee-a53d-fe2d303670b8`).
- **Time budget:** 20 min.
- **Output:** `docs/codex-handoff/reports/TASK-45.md`.

## Context

The finding of TASK-44 was confirmed. Work stopped under AGENTS §4 and the owner was asked whether C3 may be fixed at the root, including one changed check in an old test. He answered, verbatim: "Sửa tận gốc C3". The identity exception of Correction 7.2 is gone: the dispatcher copies a command once and every step gets that copy. `character-life-command.test.ts` now compares the delegated command by content; no other existing assertion changed.

Results at this head: cloud Tester gates 1-7 exit 0, unit 5,714 of 5,714 in 237 files. Full smoke: the first run with four workers had 633 of 635 passed and two 60 s timeouts (`npc-bonds.spec.ts:251` at 1280 and 1600 px) on a slow cloud host; that file alone passed 48 of 48, and a second full run with three workers passed 635 of 635 with unchanged limits. Required CI `quality-gate` (smoke 635 of 635) and `claude-review` success. Builder RED 2 failed / 89 passed, GREEN 91 / 91, gates 1-7 exit 0. First download 229,646 B gzip (limit 250,000). End Week with 14 worn pieces on TUF: 42.8 and 42.4 ms (limit 50, counts on TUF).

## Checks

1. **One read.** After `plainFields(command)` nothing uses the caller's object. The lobby of a law vote, the only nested command value, is copied too. Your `REPLACE` case gives `REFUSAL_OPEN`, and replacing an unrelated tile still works.
2. **C3_F12** is a real test: all 59 command types, the same answer as for the plain command, and a second look throws.
3. **Plain commands** give the same results and error codes as on `main`, also a missing or odd lobby, a null prototype and extra fields.
4. The findings of TASK-42 to TASK-44 are closed.
5. Anything in the whole PR that the earlier findings hid.

The End Week limit is settled by Correction 8 (it counts on TUF); a slower review host is not a finding by itself.

The review is read-only on code. You may run unit tests, typecheck, lint and build; no full smoke and no 500-seed guard bot. Report findings with `file:line`, reproduction and fix, and say for each whether normal play can reach it. The last line is `VERDICT: PASS` or `VERDICT: FAIL`.

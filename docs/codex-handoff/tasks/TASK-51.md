# TASK-51 · review · PR #164 · faster End Week, root fix

- **Kind:** review, the official independent G4 re-review under protocol v1.6. A review task never authorises a merge.
- **PR:** https://github.com/tanntran2000/Build-Settlement/pull/164, branch `feat/end-week-speed`.
- **Commit to inspect:** `5d60c358b847333ffe2fbc00851ba5b1e6974f41`, tree `bd36d552a4ab4ccf2e0977bda6fe51d5f605638c`: two commits on the head of TASK-50 (`2c8cf904`). The whole PR is three product files and two test files, +272 / −36.
- **Base:** `main` `49a294090c3bef92bfc2778b3f812ea4ab4c9601`.
- **Binding documents:** plan `docs/superpowers/plans/2026-12-25-end-week-speed.md` at `666f38070732c99c91f6fa3b4eb8c674846fe7a2` on `docs/p7-npc-design`, with Corrections 1 to 3; your reports `reports/TASK-49.md` and `reports/TASK-50.md`; the answers in `reviews/`; the release `carry-over/briefs/end-week-speed-fix2-tuf.md`.
- **Thread:** the same thread as TASK-49 and TASK-50 (`6b2e4687-791c-83ee-bfe3-48251112208d`).
- **Time budget:** 20 min.
- **Output:** `docs/codex-handoff/reports/TASK-51.md`.

## Context

Both findings of TASK-50 were reproduced. Because the subject had come back, work stopped under AGENTS §4 and the owner chose the root fix, verbatim: "Sửa tận gốc PR 164". `world-npc-apply.ts` and `world-npc.ts` are the text of `main` again: `structuredClone` copies everything that enters a command and refuses a `Proxy`. `copyData` is used only inside End Week, on what that clone made.

Correction 2, point 3, is the complete list of accepted differences from `main`: the check `hasWeeklyKeys` alone judges a changing key list by its first answer, and a record that stands in two places inside `society` or inside one NPC's `life` plays End Week as after a save and a load. Only something outside that list is a finding on this subject.

The owner also accepted the speed, verbatim: "Nhận mức 19%" (19.0 to 23.7 % on TUF).

Results at this head: Tester gates 7/7, unit 5,759; full cloud smoke 668/668, no retry; GitHub CI green (run 51783393444); Builder gates 7/7 on Windows (`carry-over/end-week-speed-local/delivery/fix-2/`). Every hostile case of TASK-49 and TASK-50 answers as on `main` in the Tester's own run. Equal result hashes in all timing runs; no difference on 400,000 random values for the key check and 100,000 for the copy. The 500-seed guard bot is running at this head.

## Checks

1. The two entry files equal `main`. Every caller of `copyData` gets only what `structuredClone` made in the same call, also the projections of the UI (`mansion-projection.ts`, `society-view.ts`).
2. All cases of TASK-49 and TASK-50, and close variants: `Proxy` in the city, the outside map, NPCs, bonds, player and profiles, on every city command and End Week: the same refusal as on `main`, input unchanged.
3. Single read in `hasWeeklyKeys`: no command field or import that passes on its first answer and is read differently afterwards with an effect.
4. Shared records inside `society` and inside `life`: the same `next` and report as the JSON round trip.
5. The tests of fix-2 fail on the head of TASK-50 for the right reason; no test of an earlier round lost its meaning.
6. Anything in the whole PR that the earlier rounds could not see.

The review is read-only on code. You may run unit tests, typecheck, lint and build; no full smoke and no 500-seed guard bot. Report findings with `file:line`, reproduction and fix. The last line is `VERDICT: PASS` or `VERDICT: FAIL`.

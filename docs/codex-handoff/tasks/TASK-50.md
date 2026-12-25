# TASK-50 · review · PR #164 · faster End Week after fix-1

- **Kind:** review, the official independent G4 re-review under protocol v1.6. A review task never authorises a merge.
- **PR:** https://github.com/tanntran2000/Build-Settlement/pull/164, branch `feat/end-week-speed`.
- **Commit to inspect:** `2c8cf904d7e96c606678fc0d3246a022aa095c6c`, tree `95ac4f560e2a37d337634b771a05c4c0869620a2`: two commits on the head of TASK-49 (`9bdf30d2`), three product files and two test files, +110 / −11.
- **Base:** `main` `49a294090c3bef92bfc2778b3f812ea4ab4c9601`.
- **Binding documents:** plan `docs/superpowers/plans/2026-12-25-end-week-speed.md` at `272e57923888062e7329473862ed4f7bb715fd1e` on `docs/p7-npc-design`, with **Correction 1**; your report `reports/TASK-49.md` at `c2087675`; the answer `reviews/TASK-49.md`; the release `carry-over/briefs/end-week-speed-fix1-tuf.md`.
- **Thread:** the same thread as TASK-49 (`6b2e4687-791c-83ee-bfe3-48251112208d`).
- **Time budget:** 20 min.
- **Output:** `docs/codex-handoff/reports/TASK-50.md`.

## Context

All three findings of TASK-49 were reproduced. The two P1 are fixed. **The P2 is a difference that the owner chose to keep** (Correction 1, point 4): `main` refuses End Week for a state with a shared record, but plays the same state after a save and a load; the head gives that second result in both cases. 183 states made by the game held no shared record. He approved this, the extra product file `world-npc.ts` and the limit of 20 % on TUF, verbatim: "Duyệt sửa PR 164".

Correction 1, point 5, lists every accepted difference from `main`. Only something outside that list, a wrong or shared result that leaves a command, or a changed input is a finding on this subject.

Results at this head: Tester gates 7/7, unit 5,754; full cloud smoke 668 of 668, no retry; Builder gates 7/7 on Windows (`carry-over/end-week-speed-local/delivery/fix-1/`). End Week on TUF 27 to 29 % below `main`; in the cloud 15 to 22 %, faster in all eight pairs of each case; equal result hashes. Old and new key check agree on 400,000 random plain values, `copyData` and `structuredClone` on 100,000. The 500-seed guard bot is running at this head.

## Checks

1. **Finding 1.** `executeWorldNpcCityCommand` with a `Proxy` or an accessor in the city, the outside map, the NPCs or the bonds, at any depth, for every kind of city command and End Week: the same refusal as on `main`, input unchanged.
2. **Finding 2.** `copyData` calls nothing of its input. Every city command and End Week through `executeCharacterLifeCommand` returns only new objects, or refuses.
3. **Finding 3.** The state with a shared record and its JSON round trip give the same `next` and the same report, also when an NPC holds the shared record.
4. **Key check.** The index loop answers as on `main` for ordinary values in both modes: order, repeated expected names, a list with a hole, own `__proto__`.
5. **Errors in `copyData`.** Each throw ends as the refusal of the command, never as a half-made state or an uncaught error, for every caller: `applyWorldNpcCityCommand`, `runNpcLifeWeek`, `resolveTraining`, `resolveDebt`, `resolveSocietyWeek`.
6. Anything in the whole PR that TASK-49 could not see because of these defects.

The review is read-only on code. You may run unit tests, typecheck, lint and build; no full smoke and no 500-seed guard bot. Report findings with `file:line`, reproduction and fix. The last line is `VERDICT: PASS` or `VERDICT: FAIL`.

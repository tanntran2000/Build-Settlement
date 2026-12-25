# TASK-52 · review · PR #164 · faster End Week, final form

- **Kind:** review, the official independent G4 re-review under protocol v1.6. A review task never authorises a merge.
- **PR:** https://github.com/tanntran2000/Build-Settlement/pull/164, branch `feat/end-week-speed`.
- **Commit to inspect:** `d92716669556efa19f679caec40ef5899620df2c`, tree `d579bbd75f7343046a8cadaa4b58f6d228c144be`: two commits on the head of TASK-51 (`5d60c358`). The whole PR is three product files and two test files, +205 / −28.
- **Base:** `main` `49a294090c3bef92bfc2778b3f812ea4ab4c9601`.
- **Binding documents:** plan `docs/superpowers/plans/2026-12-25-end-week-speed.md` at `27c981834825f21483542e3e1896221f8dc6d6eb` on `docs/p7-npc-design`; **Corrections 4 and 5 win over everything earlier**; your reports TASK-49 to TASK-51 and the answers in `reviews/`.
- **Thread:** the same thread as TASK-49 to TASK-51 (`6b2e4687-791c-83ee-bfe3-48251112208d`).
- **Time budget:** 20 min.
- **Output:** `docs/codex-handoff/reports/TASK-52.md`.

## Context

All three findings of TASK-51 were reproduced. The fast copy (`copyData`) is gone, because measured alone it brought no speed. What is left: one key read in `hasWeeklyKeys`, a command that is copied once in `executeWorldNpcCommand` before anything reads it, and a roster that is copied entry by entry in `world-npc-apply.ts`. `npc-life-week.ts` and `society-week.ts` are the text of `main`.

**Accepted by the owner, not a finding** (complete list, Correction 4 point 7 and Correction 5 point 1):

- (a) `hasWeeklyKeys` judges an object whose key list changes between reads by its first answer;
- (b) two cases where `main` accepted a damaged command or changed its input are now refused or detached;
- (c) an object handed to a command in memory whose answers change between two reads of the same command may be judged by one answer and used with another. `main` does the same at another read. The Builder's audit found it, Claude reproduced it on both versions (one of seven positions each, for SET_WORKERS and END_WEEK), and a cure at the entry costs the whole gain. The owner saw this and answered, verbatim: "Chấp nhận, làm tiếp".

**Still a finding:** a changed input, an object shared between input and result where `main` has none, any difference for plain data, or a hostile object that gets **more** on this head than the same kind of object gets on `main`. For a hostile case please run it on `main` as well, with the switch at each read, and report both.

Results at this head: Tester gates 7/7 and unit 5,760 in the cloud; Builder gates 7/7 on Windows (`carry-over/end-week-speed-local/delivery/fix-3/`); TUF timing 15.8, 16.1 and 18.7 % below `main`, 25.2 to 34.1 ms, equal hashes (`fix-3-timing/`). The full cloud smoke is running; the 500-seed guard bot follows. Their results go into the evidence before any merge.

## Checks

1. The three findings of TASK-51 and all cases of TASK-49 and TASK-50: refused, or detached, as Correction 4 says; the input is unchanged.
2. `executeWorldNpcCommand` reads the caller's command only for the first key check and the one copy. Every command type gives the same result and the same error code as on `main` for plain input, also with missing, extra, symbol, non-enumerable and accessor fields.
3. The roster copy: order, count, errors and `next` equal `main` for plain input, also for an empty roster and a sparse or oversized array.
4. `dataRecordKeys` and `hasWeeklyKeys`: the same answer as `main` for every plain value.
5. The changed and new tests (S_F03, S_F06, S_F07) test what Correction 4 says; "End Week makes no extra copy" is the text of `main`; no other test lost its meaning.
6. Anything in the whole PR that the earlier rounds could not see.

The review is read-only on code. You may run unit tests, typecheck, lint and build; no full smoke and no 500-seed guard bot. Report findings with `file:line`, reproduction and fix. The last line is `VERDICT: PASS` or `VERDICT: FAIL`.

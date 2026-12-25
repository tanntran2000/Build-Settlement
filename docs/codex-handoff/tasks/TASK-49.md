# TASK-49 · review · PR #164 · faster End Week (core, simulation)

- **Kind:** review. This is the official independent G4 review under protocol v1.6. A review task never authorises a merge.
- **PR:** https://github.com/tanntran2000/Build-Settlement/pull/164, branch `feat/end-week-speed`.
- **Commit to inspect:** `9bdf30d2d7facc684d7d331793ac87e53e635bd9`, tree `a02bd4b8c48edbc163d4d28e0dd2c0f358639885`. Two commits on `main`, four product files and two test files, +144 / −40.
- **Base:** `main` `49a294090c3bef92bfc2778b3f812ea4ab4c9601`.
- **Binding document:** plan `docs/superpowers/plans/2026-12-25-end-week-speed.md` at `47946f8edb51cc29dba0f7caaefae5e60c0323a5` on `docs/p7-npc-design`. Release: `carry-over/briefs/end-week-speed-tuf.md`.
- **Thread:** a new Codex Cloud thread for this PR (one thread per PR).
- **Time budget:** 20 min.
- **Output:** `docs/codex-handoff/reports/TASK-49.md`.

## Context

**Disclosure:** Claude (Orchestrator) wrote the plan and tried the idea in a scratch copy; the Builder wrote code and tests.

**Decided by the owner, so not a finding by itself** (Tân, verbatim: "Duyệt tăng tốc End Week"): an object whose key list changes between reads, or a `Proxy` inside a session, is judged and copied by its first answer. The plan section "What changes in behaviour" says so. It is a finding when this lets a wrong state out of a command, changes the caller's own state, or is reachable without a hostile object.

Results at this head: Tester gates 7/7, unit 5,743, full cloud smoke 668 of 668 without a retry; Builder gates 7/7 on Windows; first download 232,499 B. End Week medians fall by 21 to 26 % in eight alternating cloud pairs and by 38 to 40 % on TUF, with equal result hashes. Old and new key check agree on 400,000 random plain values, `copyData` and `structuredClone` on 100,000. The 500-seed guard bot is running at this head.

## Checks

1. **Scope.** Only the six files of the plan. Only C3_F02, the first half of C3_F09 and "End Week makes no extra copy" changed among the existing tests. No dependency, CI, timeout or threshold change.
2. **Key check.** For ordinary values the same answer as on `main` for every caller and both modes: symbols, getters, hidden keys, null prototypes, integer-like names, repeated names in the expected list, a list with a hole, own `__proto__`.
3. **Commands.** Every place that reads a command or an import after `hasWeeklyKeys`: can one read instead of two or three let a value through that a later step then reads differently, with a partial change as the result (LAW-04)?
4. **Copies.** Nothing of `next` is shared with the input after End Week or any other city command. Shared references inside the old state, records without a prototype from a loaded save, `-0`, `undefined`, key order (LAW-03: the saved text must stay the same).
5. **Failure in the middle.** A throw inside a copy or a weekly step still returns the refusal and leaves the original as it was.
6. **Tests.** S_C01 to S_C04, S_K01 and S_K02 fail for a wrong implementation, not only for a missing one.

## Report

Findings with severity (P1, P2, P3), file and line, a way to reproduce, and the smallest fix. State what you ran and what you did not. Finish with one line: `VERDICT: PASS` or `VERDICT: FAIL`.

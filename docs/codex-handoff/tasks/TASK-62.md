# TASK-62 · review · PR #168 · P7-H H1 after fix-2

- **Kind:** review, the official independent G4 re-review under protocol v1.6. A review task never authorises a merge.
- **PR:** https://github.com/tanntran2000/Build-Settlement/pull/168, branch `feat/wander-rules`.
- **Commit to inspect:** `73982a60892eda286e60483e9c0fd25d1ce3b97e`, tree `23e6a1f28282d691c0b1e08c12449aa8de81b343`: two commits on the head of TASK-61 (`3ffe95ff`), 2 product files and 2 test files of this PR.
- **Base:** `main` `b8a2b5a38ed1a0c9625798bfe205a02992ff04a3`.
- **Binding documents** on `docs/p7-npc-design` at `97983bdae51294f2e5d08f4abb90ff40c61f86d1`: the plan, with point 23 corrected; the spec as before.
- **Answer to your findings:** `docs/codex-handoff/reviews/TASK-61.md`. **Release:** `docs/codex-handoff/carry-over/briefs/p7h-h1-fix-2-tuf.md`.
- **Thread:** the same thread as TASK-60 and TASK-61.
- **Time budget:** 20 min.
- **Output:** `docs/codex-handoff/reports/TASK-62.md`.

## What was decided

Both findings of TASK-61 are confirmed. Your fix for the second one, settlement by the closing week, was not taken. A log of another week together with a known woman, an open meeting, or a `goOut`, `visit` or `persuade` entry is now refused at load, because no save before version 22 can hold any of these. End Week therefore never sees that state. Other saves with such a log load as on `main`, and the five commands answer `STALE_COMMAND` before a roll or a cost.

Results at this head: Tester (cloud) gates 7/7, unit 6,477, full smoke 709/709 without a retry; Builder (TUF) gates 7/7, 20 bot games without a violation, first download 248,474 B (limit 250,000). Two fuzz runs in the cloud found no `EXECUTION_ERROR` in 71,845 commands on 3,696 accepted saves: `p7h-h1-fuzz-2.test.ts.txt` (built saves with logs of other weeks and drawn commands) and `p7h-h1-fuzz-3.test.ts.txt` (saves from played games with one to three edited values), both in `carry-over/briefs/`. GitHub CI is running.

## Checks

1. Your reproductions of both findings at this head, on all three readers.
2. Is the claim true that no save before version 22, and no normal play in version 22, holds a log of another week together with one of these things? Think of every place that writes the log's week, and of saves made in the report phase.
3. Is there an edited save left that is accepted and then ends in `EXECUTION_ERROR` for one of the five commands, or for End Week because of the wandering state? Say for each whether `main` fails in the same way: a defect of `main` is worth a note, but it is not a finding against this PR.
4. The rest of TASK-60 and TASK-61 only where fix-2 touches it.

The review is read-only on code. You may run unit tests, typecheck, lint and build; no full smoke and no 500-seed guard bot. Report findings with `file:line`, severity, reproduction and fix; say whether normal play reaches it and whether `main` has it too. The last line is `VERDICT: PASS` or `VERDICT: FAIL`.

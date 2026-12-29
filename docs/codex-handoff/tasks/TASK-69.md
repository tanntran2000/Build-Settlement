# TASK-69 · review · PR #170 · P7-F F1, third round after fix-2

- **Kind:** review, the official independent G4 review under protocol v1.6. A review task never authorises a merge.
- **PR:** https://github.com/tanntran2000/Build-Settlement/pull/170, branch `feat/work-slots-rules`.
- **Commit to inspect:** `1acc80addb9ada5a297bd9b2849a9822526fb4c0`, tree `9760af0b4b6d5c349aa0d3713093dc6906e1d283`: eleven commits.
- **Base:** `main` `73ec00aa3d04655fdc469fd3f9075d0fc82344fc`.
- **Since TASK-68:** `f9111b48..1acc80ad`, two commits (`f4cae375` tests, `1acc80ad` fix), five files: `packages/core/src/world/npc.ts`, `packages/persistence/src/{session-records,character-life-save,upgrade-v22}.ts`, and the test `upgrade-v22.test.ts`.
- **Binding documents** on `docs/p7-npc-design` at `d555b307577729a15f25584e4cdaba83a5443537`: the same plan and spec; the plan now has "Fix-2 after TASK-68".
- **Brief:** `docs/codex-handoff/carry-over/briefs/p7f-f1-fix2-tuf.md`. My answer to TASK-68: `docs/codex-handoff/reviews/TASK-68.md`; both findings were accepted.
- **Packet:** `docs/codex-handoff/carry-over/p7f-f1-local/delivery/` follows, do not wait for it.
- **Thread:** resume `6b3307a8-e854-83ee-b5bf-32dff19280a2`.
- **Time budget:** 40 min.
- **Output:** `docs/codex-handoff/reports/TASK-69.md`.

## Checks

1. **v21 is strict again.** Your v21 case from TASK-68 is refused as a file and as records. Genuine v22 files and records still recover; v14 to v20 and the live load (`prepareCharacterLifeLoad`) behave as on `main`.
2. **The first bad row is named** with two or more faults, for v22 and current rows, whatever the later fault is: a bad NPC row, a bad or missing player row, a bad `order` or profile, an unknown kind. A missing or second lead is named only when the roster is complete.
3. **Valid saves** are still checked once with one city index.
4. **Tests:** the ten new cases; nine fail without the fix, the v21 record case guards what `main` does.
5. **The whole PR.** Two rounds found faults only in saves. Please finish anything in checks 1 to 9 of TASK-67 that is still open, so that this round can be the last.

## Known and accepted by the Orchestrator

`main` reads v22 records as its own version and does not check a few impossible values there (age above 90, two NPCs with one `order`, a pending condom number that does not exist yet, wrong terrain or id of an empty tile). Here v22 is an older version, so its records pass the full session check, as v21 records do on `main`, and such rows are refused with `city:city`. Current rows behave as current rows do on `main`. Say so if you see harm in it.

The review is read-only on code. You may run unit tests, typecheck, lint, build and single browser specs; no full smoke. Report findings with `file:line`, severity, reproduction and fix. For a finding that `main` has too, say so. The last line is `VERDICT: PASS` or `VERDICT: FAIL`.

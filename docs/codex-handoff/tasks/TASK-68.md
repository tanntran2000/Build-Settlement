# TASK-68 · review · PR #170 · P7-F F1, second round after fix-1

- **Kind:** review, the official independent G4 review under protocol v1.6. A review task never authorises a merge.
- **PR:** https://github.com/tanntran2000/Build-Settlement/pull/170, branch `feat/work-slots-rules`.
- **Commit to inspect:** `f9111b4825e47cf3882b4d9e1b6ed960f01d0bdc`, tree `5c434b90482ece628dadedd1daf1e77b9cf369aa`: nine commits.
- **Base:** `main` `73ec00aa3d04655fdc469fd3f9075d0fc82344fc`.
- **Since TASK-67:** `9661b2f9..f9111b48`, three commits (`e506c48a` tests, `1c77e811` fix, `f9111b48` one line for rows of v1 to v13), five files: `packages/core/src/world/npc.ts`, `packages/persistence/src/{session-records,upgrade-v22}.ts` and the tests `upgrade-v22.test.ts` and `post-teams.test.ts`, which this PR added.
- **Binding documents** on `docs/p7-npc-design` at `5c55b3a998ca2078ab635844edfa8050c8f7f369`: the same plan and spec as in TASK-67; the plan now has "Fix-1 after TASK-67".
- **Briefs** in `docs/codex-handoff/carry-over/briefs/`: `p7f-f1-fix1-tuf.md`, `p7f-f1-hold4-release-tuf.md`, `p7f-f1-hold5-release-tuf.md`. My answer to TASK-67: `docs/codex-handoff/reviews/TASK-67.md`; all four findings were accepted.
- **Packets:** `docs/codex-handoff/carry-over/p7f-f1-local/hold-4/` and `hold-5/`; `delivery/` follows, do not wait for it.
- **Thread:** resume the thread of TASK-67, `6b3307a8-e854-83ee-b5bf-32dff19280a2`.
- **Time budget:** 40 min.
- **Output:** `docs/codex-handoff/reports/TASK-68.md`.

## Checks

1. **v22 saves with a recoverable plan** load from file and from records with the plan and the choice cleared, as on `main`. A second bad field is still refused; source text and rows stay unchanged; v14 to v21 behave as on `main`.
2. **The refusal names the bad row**, first in the order of the records: wrong room, one name twice, full home, one room twice, too many NPCs at one building. No lead or two leads names an NPC of that building. A helper before her lead still loads. The roster check comes before the acquisition proof.
3. **The v22 record path no longer calls `upgradeV22Session`.** It checks each row, then the roster once, then a written list of the remaining checks (`session-records.ts`, the block after the clue and lip print checks). Compare that list with `isCharacterLifeSessionState`: is any check of the whole session lost for v22 records?
4. **Tests.** The Mine test fails when a building rolls once per NPC; the End Week test fails when the flags of the same post do not arrive; the new save tests fail without the fix.
5. **One index per load.** The number of index builds does not grow with the number of NPCs.
6. **The rest of the PR** where fix-1 touches it, and anything in checks 1 to 9 of TASK-67 that you did not finish then.

The review is read-only on code. You may run unit tests, typecheck, lint, build and single browser specs; no full smoke. Report findings with `file:line`, severity, reproduction and fix. For a finding that `main` has too, say so. The last line is `VERDICT: PASS` or `VERDICT: FAIL`.

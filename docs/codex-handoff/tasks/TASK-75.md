# TASK-75 · re-review · PR #172 · P7-G G1, fix-2

- **Kind:** review, the official independent G4 review under protocol v1.6. A review task never authorises a merge.
- **PR:** https://github.com/tanntran2000/Build-Settlement/pull/172, branch `feat/camp-rules`.
- **Commit to inspect:** `9b7267f297325fab4073f472a0743692857173a5`, tree `1ce2a0b7034395db0cbb03b3d5833787963646df`. Four commits since your last review (`fc744c53`): six product files, one new test file.
- **Base:** `main` `1c407ef5fab1cb376277cdc62371ad4fa2e4dcab`.
- **Binding documents** on `docs/p7-npc-design` at `0f2484b0700460bb31bcb3a89e112f0b7aa397a5`: the plan, now with point 10 of "Clarifications after G1 Step 0", and the spec v0.3.
- **Owner,** after the HOLD under AGENTS §4, 2026-12-30, verbatim: "Cho sửa lượt 3 G1".
- **Answer to your report:** `reviews/TASK-74.md`; brief `carry-over/briefs/p7g-g1-fix2-tuf.md`.
- **Thread:** resume the thread of TASK-73 and TASK-74 (same PR).
- **Time budget:** 30 min.
- **Output:** `docs/codex-handoff/reports/TASK-75.md`.

## Checks

1. **The two findings of TASK-74.** Say for each: closed, or open with a reproduction. Tests: `packages/simulation/src/__tests__/camp-fix2.test.ts`; 14 of 16 cases failed before the fix.
2. **The two faults the Orchestrator found:** her bed in the Master Suite, and a boundary for the leader. Is the new rule of the bed right for every role, for a role that ended with her contract, for a room that was moved, sold or rebuilt while she was away, and for one who joined?
3. **Everything else that happens while someone is away.** Any command or weekly step that makes a name, a place, a bond, a count or a role without the captives, and fails when they return.
4. **New limits.** Is there a state that real play reaches and that the validators now refuse? The week of the log at each phase, a guard whose plan is over, a captive met this week. Old saves: the proof runs only for records of ruleset 22 and later.
5. **Order of the checks.** `isCamp` now runs before the profile checks in both session validators. Does a hostile or damaged value still give a refusal and never an exception?
6. **Scope.** No number, text, approved expectation, existing test, lockfile or CI file changes in fix-2.

Items closed in TASK-74 need no second look unless fix-2 touches them. The verdict covers the whole PR at the commit above.

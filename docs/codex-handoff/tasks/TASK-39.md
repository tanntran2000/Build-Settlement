# TASK-39 · follow-up · PR #160 · P6-C C1, the P2 of TASK-38

- **Kind:** follow-up to `reports/TASK-38.md`, same PR, same head. It never authorises a merge.
- **PR:** https://github.com/tanntran2000/Build-Settlement/pull/160, branch `feat/p6c-c1`.
- **Commit to inspect:** `6250e5155c6e822dec4c1ad733cd4b60fa58f44b`, tree `c9975d0874be9349ab0720d5241069e3dddad7e5`. Unchanged since TASK-38.
- **Base:** `main` `e83a1512ce24fe08d85aaab5c0a4754d6d46a748`.
- **Read:** `reviews/TASK-38.md` on this branch.
- **Thread:** resume the Codex Cloud thread of TASK-37 and TASK-38.
- **Time budget:** 15 min.
- **Output:** `docs/codex-handoff/reports/TASK-39.md`.

## Question

Your P2 is correct as behaviour. New evidence says that it is older than this PR and has no caller in the product:

1. On `main`, `executeWorldNpcCityCommand` with `END_WEEK` already returns an invalid roster for a `perfume` or a `marks` row with `untilWeek` equal to the current week. Both come from normal play.
2. Its only callers are test files. `character-life-command.ts` calls `applyWorldNpcCityCommand` and settles the NPCs itself. The two UI files that share the NPC-world name only prepare loads.

Please check both statements yourself, on both revisions, and try to refute them: is there any route from the running game to the standalone End Week? Then decide whether the P2 still blocks this PR, or is an older gap to repair separately. If it blocks, name the harm that this PR adds. If not, say so, and give the verdict for the whole PR at this head, taking TASK-37 and TASK-38 together. Your judgement is independent: a FAIL with reasons is as welcome as a PASS.

The review is read-only on code. The last line is `VERDICT: PASS` or `VERDICT: FAIL`.

# TASK-22 · review · PR #152 · re-review after fix-1 (TASK-21 findings)

- Kind: review. This is the official independent G4 re-review under protocol v1.6. A review task never authorises a merge.
- PR: https://github.com/tanntran2000/Build-Settlement/pull/152, branch `feat/p7desc-d1a-condition-data`.
- Commit to inspect: `f2d7ef36a29942bbd0e8bc7ee30486216addb443`, tree `20de3b763215721c27fd126a8cc599f8f7492331`. This is the PR head: one fix commit on top of `59f64f51`, the head you reviewed in TASK-21. It changes 2 paths, +24 / −7.
- Base: `main` `2d9baa377966e9c58cd86803076b909b25f4686d`.
- Binding: the same as TASK-21, plus the fix release `carry-over/briefs/p7desc-d1a-fix1-tuf.md` (`9b35d1a7`).
- Thread: the PR #152 thread (resume).
- Time budget: 30 min.
- Output: `docs/codex-handoff/reports/TASK-22.md`.

## Context

TASK-21 (`78f5bcea`) returned FAIL with two P2 findings. Claude reproduced both (`reviews/TASK-21.md`). Fix-1 ran under the owner's standing approval, verbatim: "Sau này nếu như ko có gì nghiêm trọng cần tôi duyệt thì bạn cứ triển khai với tác vụ kia. Kêu với tác vụ kia cũng vậy".
1. The shared `object()` helper in `data/validate.ts` passes `undefined` for a key the record does not own.
2. `template()` checks each token in the original text and replaces removed tokens with a space.
3. New tests D110 (joined placeholders) and D111 (getter and value on `Object.prototype`).

Claude's Tester run at this head is in progress while you review; its result goes into the PR evidence.

## Checks

1. **Scope.** `git diff --stat 59f64f51 f2d7ef36` shows exactly those two files. No existing assertion changed.
2. **Finding 1 closed.** Your TASK-21 reproduction is refused with zero getter reads and `npc-condition.json#wear.rest: expected integer >= 0`, for a getter and for a value.
3. **Finding 2 closed.** `{pa{name}rt}` and `{name} {pa{name}rt}` are refused with `missing placeholder {part}`. Look for any other text that passes without every token intact.
4. **Shared helper.** `object()` serves every catalog. For ordinary records, required and optional fields behave exactly as before.
5. **No regression.** Every TASK-21 check that passed still holds.

The review is read-only on code. You may run unit tests, typecheck, lint and build in the cloud; do not run the full smoke. Report P1/P2/P3 findings with `file:line`, reproduction and fix. The last line is `VERDICT: PASS` or `VERDICT: FAIL`.

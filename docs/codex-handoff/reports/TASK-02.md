# TASK-02 · Protocol v1 check

- Code commit inspected — none requested
- Handoff head read — `7c28edca8d686a56f2e620f3d260e475a6fd8c3b`
- Handoff tree — `54d36729321d833455cac0e289397d5783809637`
- UTC date — 2026-12-18
- Model — GPT-6 (Codex Cloud)
- Start — automatic by Claude according to the received prompt

> Do the newest open task in branch docs/codex-handoff (fetch origin docs/codex-handoff; read docs/codex-handoff/README.md first and follow protocol v1). Started automatically by Claude, not by the owner.

## Results

| Check | Evidence |
| --- | --- |
| Task selection | `git fetch origin docs/codex-handoff` and `git show FETCH_HEAD:docs/codex-handoff/README.md` exited 0. The branch contained tasks 01 and 02 and only report 01. |
| Governance | Read AGENTS.md §§1 and 4. `git diff HEAD FETCH_HEAD -- AGENTS.md` exited 0 with no differences at the pinned checkout. Verified “Quy Tắc Chống Lặp Vô Hạn” in UTF-8. |
| Isolation | Detached report checkout at the handoff head. The pinned checkout stayed at `e762c9d0ca3025347f17b38caba02ae9addec0d8`. |
| Push to `docs/codex-handoff` | Yes. The dry run returned “Everything up-to-date” (exit 0). The evidence for write access is this report commit reaching the remote branch. |

## Findings

No blocking conflict for TASK-02.

### P2 · Separate inspection from publication

`docs/codex-handoff/README.md:21,35` and the detached checkout rule under “Rules for Codex Cloud”. If a task names a code SHA outside the handoff history, committing there can produce a non-fast-forward push. Rebasing that history could bring code commits into the mailbox. AGENTS.md §5 also limits auxiliary worktrees.

Suggested wording — “Inspect the requested SHA detached. Reuse the clean auxiliary checkout at the latest handoff tip for publication. Commit only the report there. On conflict, fetch again, stop if the report already exists, otherwise replay only the report commit and push HEAD:refs/heads/docs/codex-handoff.”

### P3 · Define metadata for protocol checks

`docs/codex-handoff/README.md:43` and `docs/codex-handoff/tasks/TASK-02.md:4`. A task specifying no commit cannot supply an inspected code SHA or tree.

Suggested wording — “When no code revision is requested, report the fetched mailbox SHA and tree and mark code inspection N/A. Skip the code checkout.”

## Limits

The launch attribution comes from the prompt. Cloud cannot independently verify the laptop command. No code tests, build or smoke ran because TASK-02 checks only the handoff. The report cannot include the result of its own push before it is committed. Verify delivery on the remote branch.

VERDICT: PASS

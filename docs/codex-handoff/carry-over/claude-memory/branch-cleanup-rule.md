---
name: branch-cleanup-rule
description: Tân's standing rule for branches, 2026-12-22; delete merged ones at every branch check, keep those needed later
metadata:
  type: feedback
---
Tân 2026-12-22, verbatim: "ok nhớ mỗi lần check các branch nếu đã merg và ko quan trọng thì xóa. Nếu nó có liên quan về sau để lấy ra sửa lại thì giữ".

**How to apply:** at every branch check (at the latest at each G6):
1. A branch may go without asking only when its PR is merged, its head is an ancestor of `main`, and no worktree or running task uses it. Delete with the expected SHA (`--force-with-lease=refs/heads/<name>:<sha>`).
2. Keep `main`, branches with commits that are not on `main` (all `docs/*` working branches), branches with an open PR, and anything a later fix may need.
3. In doubt: keep it and ask him.
4. The rule covers branches only. Worktree folders, mailbox files and other files still need his OK.
5. The cloud session cannot delete remote branches (HTTP 403, 2026-12-22). T3 Claude on TUF does it from a list with SHAs.
6. Tell him which branches went and which stayed.

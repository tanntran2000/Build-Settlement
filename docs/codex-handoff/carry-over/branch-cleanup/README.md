# Branch cleanup (2026-12-21)

Owner (Tân), verbatim: "tiến hành xóa các branches ko xài tới đi ưu tiên xóa tối đã chỉ đề các branches quan trọng thôi"

The cloud session cannot delete branches: its GitHub proxy refuses ref deletes with HTTP 403. T3 Claude on TUF runs the script instead.

**Plan:** 81 branches → 6 kept.

Kept:
- `main`
- `docs/codex-handoff`
- `docs/p7-npc-design`
- `docs/codex-orchestrator-handoff`
- `docs/playtest-risk-register`
- `dependabot/npm_and_yarn/npm-minor-patch-92756f99f4` (open PR #147)

Removed, 75 branches:
- **44 deleted.** Each tip is already in `main`, so nothing is lost.
- **31 archived, then deleted.** The tip is not in `main`: mostly old evidence and design branches, including P8 designs. Each is first pushed as the tag `archive/<branch>` at the same SHA, so every commit stays reachable. The repo already uses `archive/...` tags.

**Script:** `branch-cleanup.cjs`, SHA-256 `f765db9d6c36da0e58fa86c52c8646ed59abc2725fe8ae626c31bc857cc69dc6`.
- The expected SHA of every branch is pinned in the script.
- Each delete uses `--force-with-lease` on that SHA, so a branch that has moved is skipped, never lost.
- An existing tag with a different SHA is skipped.
- With no flag it is a dry run. `--apply` executes.

To restore an archived branch: `git push origin refs/tags/archive/<branch>:refs/heads/<branch>`.

Known effect: links that name a deleted branch (for example `tree/docs/deps-04/...`) stop working. Links that use a commit SHA keep working, because the archive tags keep those commits reachable.

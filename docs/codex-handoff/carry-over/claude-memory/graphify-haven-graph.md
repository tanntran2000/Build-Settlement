---
name: graphify-haven-graph
description: "Where Haven's graphify code graph lives, how to rebuild it, and the anyio fix"
metadata:
  node_type: memory
  type: reference
  originSessionId: e7d04773-dfa7-4a71-9bc5-09bb6a13d94b
  modified: 2026-11-24T08:52:06.090Z
---

Tân installed graphify on 2026-11-24 and asked that it be used to support Haven work.

- **Use the worktree graph, not the main checkout's.** `C:/Users/Admin/.t3/worktrees/Build-Settlement/qa-g6-closeout-01/graphify-out/graph.json` is built from current main code (code-only AST, `.graphifyignore` = `docs/`). At 9582183 (B3) it had 2,631 nodes and 200 communities.
- The main checkout's `graphify-out/` is stale. That checkout sits on the docs branch with P6-era code, and its graph is full of evidence scripts.
- **Hidden from git:** `graphify-out/` and `.graphifyignore` are listed in the shared `.git/info/exclude`, so the Builder's `git status` stays empty. In the main checkout, the `.gitignore` line that the graphify install added is an uncommitted local change; never commit it.
- **Rebuild** (free, about 1 minute), from the worktree folder: `graphify extract . --code-only`, then `graphify cluster-only .`.
- **Queries** (run from the worktree folder): `graphify explain "<symbol>"`, `graphify affected "<symbol>"`, `graphify query "<q>"`, `graphify path A B`, `graphify god-nodes`.
- **anyio fix:** `query`, `explain` and `affected` crashed until `anyio` was installed into graphify's uv environment (`uv pip install --python C:/Users/Admin/AppData/Roaming/uv/tools/graphifyy/Scripts/python.exe anyio`, approved by Tân). A `uv tool upgrade` may drop it again.

**How to apply:** use `affected` / `explain` for Step 0 briefs and reviews, for example to list the callers of a function a PR changes. Rebuild the graph after each merge.

Related: [[p7b-acquisition-status]], [[t3-orchestrator-role]].

---
name: playwright-rerun-clears-artifacts
description: "Running Playwright in the shared worktree wipes test-results/, deleting a failed smoke's trace and error-context evidence"
metadata:
  node_type: memory
  type: feedback
  originSessionId: f9ccac61-cd05-4788-99ba-a55055c5cb09
  modified: 2026-12-15T11:16:08.032Z
---

Any Playwright run in the shared worktree (qa-g6-closeout-01) clears `test-results/`. On 2026-12-15 my targeted rerun of a failing A1 smoke spec deleted the Builder's trace.zip and error-context.md before they were archived.

**Why:** evidence for a failed smoke must survive for the README and for Tân's decision.

**How to apply:** before any rerun after a smoke failure, copy `test-results/<failing dir>` into the WP's delivery folder, or run with `--output=<scratch dir>`. Related: [[evidence-in-git-mandatory]]

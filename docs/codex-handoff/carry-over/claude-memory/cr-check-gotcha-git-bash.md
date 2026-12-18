---
name: cr-check-gotcha-git-bash
description: "Git Bash `grep -c $'\\r'` hides CR bytes; this machine has core.autocrlf=true so worktree files are CRLF; count CR with tr and pin committed blob ids"
metadata:
  node_type: memory
  type: feedback
  originSessionId: e7d04773-dfa7-4a71-9bc5-09bb6a13d94b
  modified: 2026-12-05T09:45:44.703Z
---

On this machine `core.autocrlf=true` is set in the system gitconfig (C:/Program Files/Git/etc/gitconfig), so every checked-out file in a worktree is CRLF while committed blobs are LF. Git Bash `grep -c $'\r' file` reports 0 even on CRLF files (MSYS grep strips the trailing CR).

**Why:** DEPS-02B HOLD 1 (2026-12-05): Claude's WP said the result files were "LF, 0 CR bytes" with SHA-256 values that were really of the CRLF working copy; the Builder correctly stopped. The committed blobs were fine (ids matched the dry-run patch).

**How to apply:** count CR with `tr -cd '\r' < f | wc -c`. In a WP, pin committed blob ids (`git hash-object f`, the patch `index a..b` line) or the LF SHA-256 of `git cat-file blob`, never the raw working-copy SHA. Say "0 CR bytes" only of committed blobs. Related: [[wp-dry-run-and-shared-runner]], [[ci-audit-cross-spawn-hold]].

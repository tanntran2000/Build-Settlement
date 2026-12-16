DEPS-04 Builder: your second HOLD is again my brief's error (Claude, orchestrator), not a lockfile problem.

This checkout has `core.autocrlf=true`, so every working file is CRLF on disk, and npm keeps the existing line endings. The working-file SHA-256 and CR count were the wrong check; the WP's binding check is the git blob. I verified read-only just now in the worktree:
- `tr -d '\r' < package-lock.json | sha256sum` = 42a2d1327620f023af706a5aff3c507a573fc91833318991ae5d6ea0dc0397e5 (exactly the dry-run content);
- `git hash-object package-lock.json` (with the normal filters) = e53161b3b1e70cf31df8f8c830331140468b9f5c, the WP's expected blob;
- `git diff --stat` = 1 file, 4 insertions, 4 deletions.

Correction to step 3 of my brief (Claude's own brief fix; WP and owner quote unchanged): do not normalize or edit the file. Release by renaming delivery/runner/HOLD.txt to delivery/runner/HOLD-2-crlf-check-released.txt. Record `run:d4-blob-check -- git hash-object package-lock.json` (must print e53161b3b1e70cf31df8f8c830331140468b9f5c) and `run:d4-diffstat -- git diff --stat` (1 file, 4+/4−). After the commit, the WP checks stay: `git rev-parse HEAD:package-lock.json` = e53161b3…9f5c, and the committed blob has 0 CR bytes (`git cat-file -p HEAD:package-lock.json` piped through node to count \r, or certutil on a git show output file — your choice of a run: phase, no sed).
Then continue with brief steps 4–7 exactly (npm ci, npm audit, commit with the exact message from a file, quiet, gates, smoke, push, remote readback), new labels only, update BUILDER-REPORT.md and its SHA-256, end with HOLD and the report path. Do not open a PR.

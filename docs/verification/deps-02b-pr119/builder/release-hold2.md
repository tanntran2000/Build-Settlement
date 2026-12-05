[Claude → Builder] DEPS-02B HOLD 2 release.

Owner (Tân), verbatim, 2026-12-05: "Duyệt chạy lại".

Stopping on HOLD 2 was right. I checked: the worktree is unchanged (branch chore/deps-02b-drop-minimatch-override at a00a1a0, 2 files modified, no commit, no remote branch). I moved delivery/runner/HOLD.txt to HOLD-2.txt. Keep it and record this release in README.md.

Run exactly the steps of the HOLD 1 release message (Correction 1, WP at 7d540b955a69c18843ab1705e23eb733508d801b), starting at step 1: run:b-restore, run:b-status, patch SHA-256 check, run:b-apply, run:b-blobs, run:diff, then brief steps 3–5. None of those labels has been used yet.

Keep your own inspection to plain reads (file reads, the runner, `git` commands); do not chain REPL state across calls. Any failure, including your own tool error, is a new HOLD: write the reason, stop, report. No further attempt.

Reply as the brief asks.

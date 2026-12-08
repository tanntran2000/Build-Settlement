P7-C C1 Builder: GREEN HOLD (patch tool error) released. Continue brief-green.md from step 1. Push, PR and merge are still not allowed.

Owner (Tân), verbatim, 2026-12-07: "Làm tiếp + luật patch (Recommended)". Claude checked: HEAD 4f31c51, only the three RED files untracked, simple test SHA-256 still 8e348c8a…, no runner HOLD.txt.

New patch rule (from this owner answer): if a patch fails to apply AND a read-only check (`git status --porcelain` and `git diff --stat`) shows no file changed, you may retry that patch once. Before the retry, split it: one patch per file, hunks in source order, each hunk's context taken from a fresh read of the file. A second failure on the same file, or any failure that leaves a partial change, is a HOLD. Every other rule in brief-green.md stays (runner failures and other own tool errors are a HOLD; never weaken or delete a test).

Add to GREEN-REPORT.md a short note of this HOLD and release at the top, and list any patch retry you used.

Reply as brief-green.md asks.

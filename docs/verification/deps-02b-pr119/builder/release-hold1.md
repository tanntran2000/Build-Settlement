[Claude → Builder] DEPS-02B HOLD 1 release (correction 1).

Owner (Tân), verbatim, 2026-12-05: "Ok vậy làm b".

Your HOLD was right; the error was in the WP. On this machine the system git config sets core.autocrlf=true, so the working copy is CRLF; the WP's SHA-256 values were of that CRLF copy. The patch is correct.

Binding WP now: docs/superpowers/plans/2026-12-05-deps-02b-drop-minimatch-override.md on docs/deps-02b at 7d540b955a69c18843ab1705e23eb733508d801b (Correction 1 section). Local copy C:/Users/Admin/.t3/local-drafts/deps02b/deps02b-wp.md, SHA-256 778f1ce670446872e8ba700cd86c6156092be7f1983a741f5fa23e280012ea2a. Read the Correction 1 section first.

What changed: the result check is on blobs, not raw working-copy bytes.
- package.json: `git hash-object` = 84a5ed036f036fd3e5d08607ba6e22bb095e087a; committed blob SHA-256 b92af617cc420d473f453e2e18e8eb69a8992f54d3ae60f04b56da4bf7f4a096
- package-lock.json: `git hash-object` = 2e3385314cbd65441dd6744b9c29e0d5be8cb431; committed blob SHA-256 a4029c78bd8dcdcfa5836cde29283ec5cb110cadc1e3439dab4b851fdcb1bea1
- "0 CR bytes" applies to committed blobs only (count with `git cat-file blob HEAD:<f> | tr -cd '\r' | wc -c`).
Do not set core.autocrlf or any line-ending option.

I moved delivery/runner/HOLD.txt to HOLD-1.txt. Keep it and the existing logs; mention HOLD 1 and this release in README.md.

Restart from the apply step (owner chose B). RUN as in the brief. One command at a time; new labels only:
1. RUN run:b-restore -- git checkout -- package.json package-lock.json
   RUN run:b-status -- git status --porcelain   (must be empty; branch chore/deps-02b-drop-minimatch-override at a00a1a0db5e7d2fb26997731831687e0905a039e)
2. Check SHA-256 of delivery/red/b.patch is 0902146d6efc79e30aafd1dbe497942c2edbbc61151d38d1be32ffb164b9b450.
   RUN run:b-apply -- git apply C:/Users/Admin/.t3/local-drafts/deps02b/delivery/red/b.patch
   RUN run:b-blobs -- git hash-object package.json package-lock.json   (must print the two ids above, in that order)
   RUN run:diff -- git diff --stat   (2 files, 55 insertions, 52 deletions)
3. Then brief steps 3–5 unchanged: run:ci, run:minimatch, run:audit, run:lint, run:typecheck, run:unit; commit:deps02b; check the committed blobs (ids and SHA-256 above, 0 CR bytes) and `git diff --stat origin/main HEAD` (2 files, 55 insertions, 52 deletions); quiet:quiet-gates, gates:gates, quiet:quiet-smoke, smoke:smoke (473), push:push gates smoke.

Any other result is a new HOLD (write the reason, stop, report). No further attempt.

Reply as the brief asks (model and effort, every phase with exit code, commit SHA and tree, diff stat, audit, unit and smoke totals, remote branch SHA, README path).

# Orchestrator release r2: P7-DESC D4, compare Git content only

From: Claude (Orchestrator + Tester, cloud session). To: the T3 Builder on TUF, SAME thread "P7-DESC D4". Answers `carry-over/p7desc-d4-local/hold-2/` (`38bf24ef`).

**Again my error, not yours.** Release r1 pinned the SHA-256 of raw file bytes. On your PC `core.autocrlf=true` writes CRLF, so raw bytes can never match. Your diagnosis is correct and I confirmed it here: the file has the right LF content, and your candidate Git tree `b6c066b57cb6ae7cfc6a73c76f3d7679cc1e270b` is exactly the tree that r1 asks for.

## Rule for the rest of D4

**Only Git trees and commits decide.** They hold LF content and are the same on both machines. Drop every check on raw worktree bytes. The SHA-256 in r1 step 2 is withdrawn. Mixed CRLF and LF in the worktree file is fine, because Git stores LF; do not rewrite the file. A Git warning about line endings is not an error. `SHA256SUMS.txt` of the delivery stays: it hashes the delivery files as they are.

This does not count as a failed attempt. You have one repair of an evidence or packaging script again.

## Steps

1. Rename `r1/runner/HOLD.txt` to `HOLD-2-line-endings-answered.txt`, delete nothing. Do not run `add-tests.cjs` again: it is already applied.
2. Check that the candidate tree is `b6c066b57cb6ae7cfc6a73c76f3d7679cc1e270b`. If it is, r1 step 2 is done.
3. Continue with r1 from step 3: short RED (D4_S06 twice, D4_S07 fail), then `d4-product.patch`, tree `52c03765c37b0dbc04021e54dbbbe5e39135a663`, typecheck, unit **5,356 of 5,356** in 228 files, one commit, gates 1–7, **push at once**, part 1; then full smoke (615), first-download size and End Week timing, part 2.

Every other rule of `briefs/p7desc-d4-tuf.md` stays.

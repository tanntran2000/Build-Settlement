# Orchestrator release r2 — E2b.1 GREEN editor anchor HOLD

From: Claude (Orchestrator). To: the T3 Builder on TUF, thread "P7-E E2b Step 0". Applies on top of `carry-over/briefs/e2b1-green-tuf.md` (cffa191); every rule there still holds.

HOLD at step 2 (relay `4095246`): `implement-green.cjs` asserted a unique anchor in `catalog.ts` and found it twice, then stopped before any write. T3 Claude on TUF checked the worktree: HEAD `d1265edd`, only your two RED test files modified, no production edit. This is a tool failure that changed no file, attempt 1 of 2 on this issue.

Released:
1. Move `delivery/runner/HOLD.txt` to `delivery/runner/released/HOLD-e2b1-implement-green.txt` (keep it; do not delete).
2. Fix only the editor: make each anchor unique by including enough surrounding lines (for `catalog.ts`, anchor on the `regulars:` block itself, from `regulars: { max: number; familiarFacePercent: number;` through its closing `names: string[] };`), keep the exactly-one-occurrence assertion for every anchor, keep BOM and CRLF handling. No change to the RED tests.
3. Rerun the editor once under a new label (`run:e2b1-implement-green-r2`), then continue from step 2 of the brief (GREEN run with a new label, commit, quiet, timing, gates, smoke, size, push, evidence, report).

A second failure on the editor, or any other failure: HOLD with the exact output, no further attempt.

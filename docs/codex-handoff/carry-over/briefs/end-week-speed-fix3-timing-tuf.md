# End Week speed fix-3: timing only (PR #164)

**Authority (Tân, 2026-12-25, verbatim):** "Chấp nhận, làm tiếp". Recorded in plan `docs/superpowers/plans/2026-12-25-end-week-speed.md`, "Correction 5", at `27c981834825f21483542e3e1896221f8dc6d6eb` on `docs/p7-npc-design`. The case of your HOLD is accepted there. The rest of the audit is not needed.

**Release:** the timing that fix-3 left out. Builder thread "End Week speed". No commit, no push, no file of the repository changes.

1. **Order:** lipstick L1 uses the worktree now. Start when L1 has pushed `feat/lipstick-state` and the worktree is clean, or at a HOLD of L1 with its work committed locally. Then `git switch feat/end-week-speed`, head `d92716669556efa19f679caec40ef5899620df2c`. Switch back to the L1 branch at the end.
2. The unmodified C3 script, twice, nothing else running on the PC, against the two baseline runs on `main` that you kept (`baseline-1`, `baseline-2`). If the PC was restarted or its load differs from then, run `main` twice again as well, in turn with the head.
3. Report per case: the two medians, the pooled median, the percentage below `main`, the result hash against the baseline. Acceptance: at least 15 % below `main` and below 50 ms in each case, equal hashes. Report the numbers also when a case misses it.

Delivery to `docs/codex-handoff/carry-over/end-week-speed-local/delivery/fix-3-timing/` with `SHA256SUMS.txt`. The other rules of the first release stay.

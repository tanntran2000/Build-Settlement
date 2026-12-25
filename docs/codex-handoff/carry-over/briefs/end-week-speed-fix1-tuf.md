# End Week speed fix-1: three findings of TASK-49 (PR #164)

**Release:** RED, GREEN, gates, timing and push in one turn. Same Builder thread "End Week speed", same worktree, on top of `9bdf30d2d7facc684d7d331793ac87e53e635bd9` (tree `a02bd4b8c48edbc163d4d28e0dd2c0f358639885`).
**Read first:** `reports/TASK-49.md` at `c2087675`; plan `docs/superpowers/plans/2026-12-25-end-week-speed.md` at `272e57923888062e7329473862ed4f7bb715fd1e` on `docs/p7-npc-design`, section "Correction 1". Correction 1 wins over the fixes that the report suggests.
**Authority (Tân, 2026-12-25, verbatim):** "Duyệt sửa PR 164".
**Allowed files:** product `packages/core/src/domain/canonical-state.ts`, `packages/simulation/src/world-npc-apply.ts`, `packages/simulation/src/world-npc.ts`, `packages/simulation/src/npc-life-week.ts`, `packages/simulation/src/society-week.ts`; tests `packages/core/src/domain/__tests__/canonical-state.test.ts`, `packages/simulation/src/__tests__/end-week-checks.test.ts`. Existing tests that may change: only those of the first release. Anything else is a HOLD.

## Steps

1. **RED:** the tests of Correction 1, point 7, with the code of the report for S_F01 to S_F03. S_F03 may already pass at this head; say so, and show that it fails on `main`. Commit `test: three findings of TASK-49`.
2. **GREEN:** points 1 to 3. Then the two test files, all `core` and `simulation` tests, gates 1–7. Commit `fix: copy game data without trusting its input`. **Push at once.** A push that stops on the network may be repeated; then check the remote head.
3. **Timing** at the pushed head twice, nothing else running, with the same script and compared with your two baseline runs on `main`. The three hashes must equal the baseline.

Speed matters here, so some hints from the cloud trial: read an entry with `Object.getOwnPropertyDescriptor`, use plain index loops instead of `every` and `map` with closures, and in `hasWeeklyKeys` compare `ownKeys[i]` with `keys[i]` first and search only when they differ (mind the list with a hole). The trial with these gave the same hashes. If a case on TUF is less than 20 % below `main`, still push, and report the numbers; the Orchestrator then asks the owner.

Delivery to `carry-over/end-week-speed-local/delivery/fix-1/`. The other rules of the first release stay.

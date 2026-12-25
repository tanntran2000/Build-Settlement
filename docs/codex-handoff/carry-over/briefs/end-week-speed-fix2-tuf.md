# End Week speed fix-2, the root fix after TASK-50 (PR #164)

**Release:** RED, GREEN, gates, timing and push in one turn. Same Builder thread "End Week speed", same worktree, on top of `2c8cf904d7e96c606678fc0d3246a022aa095c6c` (tree `95ac4f560e2a37d337634b771a05c4c0869620a2`).
**Read first:** `reports/TASK-50.md` at `23840f20`; plan `docs/superpowers/plans/2026-12-25-end-week-speed.md` at `c5c417e6fb7dd4efec77a77a514973d12ac90254` on `docs/p7-npc-design`, section "Correction 2". It wins over Correction 1 and over the fixes that the report suggests.
**Authority (Tân, 2026-12-25, verbatim, asked under AGENTS §4):** "Sửa tận gốc PR 164".
**Allowed files:** product `packages/simulation/src/world-npc-apply.ts` and `packages/simulation/src/world-npc.ts` (both back to the text of `main` `49a29409`; `git diff 49a29409 -- <file>` must be empty), and only if you find a real need `canonical-state.ts`, `npc-life-week.ts`, `society-week.ts`; tests `packages/core/src/domain/__tests__/canonical-state.test.ts`, `packages/simulation/src/__tests__/end-week-checks.test.ts`. Existing tests that may change: only those of the first release. Anything else is a HOLD.

## Steps

1. **RED:** the tests of Correction 2, point 4. Commit `test: findings of TASK-50`.
2. **GREEN:** point 2. Then the two test files, all `core` and `simulation` tests, gates 1–7. Commit `fix: keep the fast copy behind the entry of a command`. **Push at once.** A push that stops on the network may be repeated; then check the remote head.
3. Check every caller of `copyData`: what it gets was made by `structuredClone` in the same command, or the caller is a test. List the callers in the report. If a caller can get outside data, stop and report (HOLD).
4. **Timing** at the pushed head twice, nothing else running, with the same script, against your two baseline runs on `main`. The three hashes must equal the baseline. If a case is less than 20 % below `main`, still push, and report the numbers; the Orchestrator then asks the owner.

Delivery to `carry-over/end-week-speed-local/delivery/fix-2/`. The other rules of the first release stay.

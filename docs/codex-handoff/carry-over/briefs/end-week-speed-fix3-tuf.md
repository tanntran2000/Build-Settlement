# End Week speed fix-3, after TASK-51 (PR #164)

**Release:** RED, GREEN, gates, timing and push in one turn. Builder thread "End Week speed", on top of `5d60c358b847333ffe2fbc00851ba5b1e6974f41` (tree `bd36d552a4ab4ccf2e0977bda6fe51d5f605638c`).
**Lipstick L1:** if its Step 0 is running, let it reach a point where it can commit its trial locally on `feat/lipstick-l1` (no push), then use the same worktree for this fix, and go back afterwards. The two never run at the same time in one worktree.
**Read first:** `reports/TASK-51.md` at `63edb5e8`; plan `docs/superpowers/plans/2026-12-25-end-week-speed.md` at `200b4526aa27f2eef8a56764e858bac2fdbcca14` on `docs/p7-npc-design`, section "Correction 4". It wins over all earlier corrections and over the fixes that the report suggests.
**Authority (Tân, 2026-12-25, verbatim, asked under AGENTS §4):** "Duyệt sửa PR 164 lượt 3".
**Allowed files:** product `packages/core/src/domain/canonical-state.ts`, `packages/simulation/src/world-npc.ts`, `packages/simulation/src/world-npc-apply.ts`; back to the text of `main` `49a29409`: `packages/simulation/src/npc-life-week.ts`, `packages/simulation/src/society-week.ts`; tests `packages/core/src/domain/__tests__/canonical-state.test.ts`, `packages/simulation/src/__tests__/end-week-checks.test.ts`. Anything else is a HOLD.

## Steps

1. **RED:** S_F06, S_F07 and the new S_F03 of Correction 4, point 6. S_F06 and S_F07 fail for the reason of the report. Commit `test: findings of TASK-51`.
2. **GREEN:** points 1 to 4, with the tests of `copyData` removed and "End Week makes no extra copy" back to `main`. `git diff 49a29409 -- packages/simulation/src/npc-life-week.ts packages/simulation/src/society-week.ts` is empty and `git grep copyData` finds nothing. Then the two test files, all `core` and `simulation` tests, gates 1–7. Commit `fix: drop the fast copy and detach commands at the entry`. **Push at once**, then check the remote head.
3. **Audit, reading only:** every production caller that checks a command or a session with `hasWeeklyKeys` and then reads the same object again. For each: can an answer that changes after the check lead to a success with another meaning than on `main`? List file, line and reason. A real case outside the allowed files is a HOLD with the case, not a fix.
4. **Timing** at the pushed head twice, nothing else running, same script, against the two baseline runs on `main`. The three hashes equal the baseline. If a case is less than 15 % below `main`, still push and report.

Delivery to `carry-over/end-week-speed-local/delivery/fix-3/`. The other rules of the first release stay.

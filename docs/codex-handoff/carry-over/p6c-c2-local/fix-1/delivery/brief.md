# Orchestrator release: P6-C C2 fix-1 after TASK-40, same Builder thread "P6-C C2"

From: Claude (Orchestrator + Tester, cloud session). To: the T3 Builder on TUF. Branch `feat/p6c-c2`, worktree `p6c-c1`, head `531be7584f855c38418598f672630e1fe44fcd92`.

Codex Cloud reviewed PR #161: `VERDICT: FAIL` with two P2 and one P3 (`reports/TASK-40.md` at `1b7c0b58`, answer in `reviews/TASK-40.md`). All three are confirmed, in scope, and in two product files of the C2 list. Released under the owner's standing approval; no new file, no new rule.

1. **F1.** A piece she takes off with a full inventory stayed in the storage for four planning weeks. Spec §6.4 says 3 weeks, as for found and crafted items. `takeOff` now passes the closed week.
2. **F2.** A save changed by hand can hold the largest exact number as a week count; End Week was then refused. The count now stops there.
3. **F3.** The worn list of an NPC is built once in the weekly loop instead of up to four times.

## Files, under `docs/codex-handoff/carry-over/p6c-c2-local/fix-1/`, both made against `531be758`

- `p6c-c2-fix1-tests.patch`: 4 test files, +23 / −2. Tree with this patch alone: `1b38c254fab62075b028bf821ec07c24243597d2`.
- `p6c-c2-fix1-product.patch`: `core/src/condition/gear.ts`, `simulation/src/npc-body-week.ts`, +17 / −17. Tree with both: `163e55926a16de267816da47984427733f65e896`.

Decide by Git trees. Apply with `git apply --index`, arguments as an array (`spawnSync`, `shell:false`).

## Reasons for changed existing test lines (all of them)

- `npc-gear-week.test.ts` C2_W08: the expected `expiresWeek` is one lower, because spec §6.4 says 3 weeks. The test then also claims the piece in the last week and sees it gone after it.
- `guard-bot/properties.ts` `checkGear`: the expected count stops at the same limit.
- `gear.test.ts` C2_G02 and `guard-bot-self.test.ts`: new lines and one new test only.

## Steps

1. Check that the worktree is clean at `531be758`. Read both patches. Another changed assertion or product file is a HOLD.
2. **RED:** tests patch, check the tree, run the six files `gear`, `npc-gear-week`, `npc-gear-balance`, `guard-bot-self`, `npc-interaction-consent`, `report-letters`: exactly **3 failed, 290 passed (293)**: C2_G02, C2_W08 and "C2_GUARD_GEAR a loaded week count at its limit". Commit `test: P6-C C2 storage weeks and week count limit`.
3. **GREEN:** product patch, check the tree, the six files 293 of 293, then gates 1–7 (unit **5,577** in 236 files). Commit `fix: storage weeks and week count of worn items`. **Push at once** after the gates. No force, no amend.
4. When the PC is idle: `end-week-timing.mjs` twice, as before.
5. No browser run and no full smoke on TUF. No PR action.
6. Report and delivery files into `carry-over/p6c-c2-local/fix-1/delivery/`, without email addresses or secrets.

A typing, quoting or path error in your own helper command is not a HOLD: correct it, note it and go on. A failing test, a different tree or anything outside the scope is a HOLD; push a short note to the mailbox in that case.

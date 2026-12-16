A1 Builder: owner decision on the fix3 smoke HOLD.

Facts (Tester, Claude):
- Your smoke phase `fix3-smoke` finished on its own: 553 passed, 1 failed, exit 1, UTC end 2026-12-16T00:49:08Z (2.2 h, machine slow; normal is ~48 min). The runner wrote delivery/runner/HOLD.txt.
- Failed test: tests/e2e/outside.spec.ts:23:48 `invalid clearing draft "" stays local` — 60 s timeout on the Start screen at setInputFiles. A1 changes no UI file.
- I copied its error-context.md and trace.zip to tester/fix3-smoke-failure-copy/ before any rerun.
- My targeted rerun at d642dda (CI=1, --repeat-each=5, separate --output): 15/15 passed, exit 0. Log: tester/fix3-targeted-repeat5.txt.

Owner Tân, verbatim: "Chạy riêng test 5 lần, rồi chạy lại smoke 1 lần (Recommended)"

Do exactly this, nothing else:
1. Confirm HEAD is still d642dda2e649e425a6e1a3ebd7b6cd3952ea0b25 with a clean worktree. Do not touch test-results/ contents yourself.
2. Release the HOLD by renaming delivery/runner/HOLD.txt to delivery/runner/HOLD-4-fix3-smoke-released.txt.
3. Run `smoke:fix3-smoke-r2` once (full smoke). Do not run any other smoke attempt.
4. If it passes (exit 0): `push:fix3-push fix3-gates fix3-smoke-r2`, then verify the remote head and tree.
5. If it fails: stop with HOLD. Do not rerun.
6. Finish FIX3-REPORT.md: record the first smoke (553/1, the failed test, the lost-wait tool errors), my copy and targeted 15/15 result, the owner quote above, the r2 smoke result, push readback, and the final report SHA-256. Then end your turn with HOLD and the report path.

If your wait tool fails again, do not stop the smoke: read the runner log file only after the runner process has exited, and report what you saw.

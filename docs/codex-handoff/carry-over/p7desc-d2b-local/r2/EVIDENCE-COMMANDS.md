# Evidence commands

All recorded commands used the unchanged shared haven-run.cjs and p7desc-d2b-r2-run.json. run: encloses the standard gates/smoke/push kinds so their built-in committed-head checks remain in force. commit: used commit-d2b-r2.txt (UTF-8 LF,no BOM).

1. Focused six-file Vitest run with JSON reporter; then new commit and exact-tree check.
2. run:d2b-r2-gates -> gates:d2b-r2-gates-inner; run:d2b-r2-smoke -> smoke:d2b-r2-smoke-inner (CI=1 set by the shared runner).
3. run:d2b-r2-size -> node r2-size.cjs.
4. The local guard command used GUARD_BOT_SEEDS=500, GUARD_BOT_FIRST_SEED=1000, GUARD_BOT_WEEKS=104 and absolute GUARD_BOT_OUT, then npx vitest run packages/simulation/src/__tests__/guard-bot.test.ts --reporter=verbose. It was stopped per r2a; those environment variables were removed on command exit.
5. run:d2b-r2-timing -> node end-week-timing.mjs <worktree> <delivery>/end-week-timing.json; then run:d2b-r2-balance -> npx vitest run packages/simulation/src/__tests__/npc-body-balance.test.ts --reporter=verbose.

After source/evidence checks, run:d2b-r2-push enclosed push:d2b-r2-push-inner with the exact passing inner gates/smoke labels. No force flag or PR creation command was used. Full arguments, UTC times and exits are in runner/.

# Orchestrator release — E2a gate 3 typecheck HOLD (test-file typing only)

Cause (verified by Orchestrator):
- 60 x TS6059: packages/simulation/src/__tests__/npc-ntr-week.test.ts:10 uses `typeof import('../../../core/src/world/npc-life.js')`. A type-level import of a core source file pulls core src into simulation's program. House pattern (difficulty-week.test.ts:8, npc-bonds-week.test.ts:10) types the loader with `typeof import('@haven/core')`.
- 1 x TS2339: packages/simulation/src/__tests__/fixtures/p7e-e2-path-diff.ts:70-71: `assert.equal(result.success, true)` narrows `result` to the success type, so `result.error` on the next line is `never`.

Released edits (exactly these two, nothing else; no assertion or behaviour change):
1. npc-ntr-week.test.ts line 10: replace `load<typeof import('../../../core/src/world/npc-life.js')>()` with `load<typeof import('@haven/core')>()`. The vi.mock target path on line 9 stays unchanged.
2. p7e-e2-path-diff.ts apply(): delete the line `assert.equal(result.success, true);`. The next line `if (!result.success) throw Error(result.error.message);` still fails on any unsuccessful result.

Then:
3. Run `npm run typecheck` once; must exit 0. Run the targeted E2a suite once; must be 186/186 with the frozen oracle SHA unchanged.
4. Commit as `test(simulation): fix e2a test typing` (2 paths, both inside the 13-path allowlist).
5. Continue as already authorized at the new head: quiet phase (same limits), gates 1-7, full CI=1 smoke, first-download size base e762c9d0 vs head (cap 250,000 B), push to origin feat/p7e-e2a-ntr-week (no PR), update GREEN-REPORT.md.
6. Any failure: HOLD with the exact output. No other edit or retry.

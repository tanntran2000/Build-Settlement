A1 Builder: your runner HOLD 2 (run:red-typecheck) is released. Owner (Tân), verbatim, 2026-12-15: "Mở 2 hàm ra, làm tiếp (Recommended)". It is recorded as plan Correction 2.

Binding plan (new copy, read Correction 2): C:/Users/Admin/.t3/local-drafts/a1-guard-bot/binding-plan-c19cc9e.md (SHA-256 7524d65917d5589698e32c09bd1cc740938fb94da8f68f12720923f0a7fac332) = plan at c19cc9e on docs/a1-guard-bot.
Runner config changed: allowlist gains packages/core/src/index.ts (7 paths). New config SHA-256 bd83e723eea85b43cfe9e37a11ed7bac66707ec29a0b050ea03815acb887a32e; check it first. Claude renamed delivery/runner/HOLD.txt to HOLD-2-red-typecheck-released.txt.

Still RED only in this turn; no bot code and no edit to core/src/index.ts yet (that is GREEN).
1. Edit only guard-bot-self.test.ts: remove the two relative imports from ../../../core/src/...; read `deepFreeze` and `createSeededRandom` from the `@haven/core` namespace with `Reflect.get(core, 'deepFreeze')` / `Reflect.get(core, 'createSeededRandom')`, each guarded by an explicit `expect(typeof …).toBe('function')` with a message, before use. No other change to the tests; keep every assertion.
2. RUN red:red-self-2 -- npx vitest run packages/simulation/src/__tests__/guard-bot-self.test.ts
   RUN run:red-typecheck-2 -- npm run typecheck
   RUN run:red-status-2 -- git status --porcelain   (only the new test file untracked)
3. HOLD with RED-REPORT.md updated in parts: per-test rows (predicted vs observed first failure), the file's new byte SHA-256, the diff of step 1, runner phases with exit codes; keep the HOLD 1 and HOLD 2 records. Claude then runs the test at base before GREEN.

Everything else in brief-red.md stands (shared runner only, labels never reused, runner failure = stop, anti-loop 2 attempts, no sed or native text pipes). Reply with model and effort, runner phases with exits, pass/fail counts and the report path.

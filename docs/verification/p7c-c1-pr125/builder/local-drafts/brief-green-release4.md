P7-C C1 Builder: GREEN HOLD 4 (run:green-typecheck-1) released. Push, PR and merge are still not allowed.

Owner (Tân), verbatim, 2026-12-07: "Chuyển test đúng package (Recommended)". Recorded as plan Correction 2, commit 71af311 on docs/p7-npc-design. New binding plan copy: C:/Users/Admin/.t3/local-drafts/p7c-prC1/binding-plan-71af311.md (SHA-256 63233bca0fa9d1c8a5e6847a407b47e3610c59f1fe4b5103ac36e5c1e65b08ee). Read its "Correction 2" section; it is binding.

Claude's changes: the runner config allowlist gains `packages/simulation/src/__tests__/npc-interaction-imports.test.ts` and `packages/ui/src/__tests__/npc-interaction-forecast.test.ts` (nothing else). New config SHA-256 bf58618e0905c7db4a34fc3ae2dbbde5b497b01d75395a40571609ed02c104cb; runner SHA-256 unchanged (e6bbf395…). HOLD.txt renamed to HOLD-4-green-typecheck-released.txt.

Claude's typecheck reading (worktree as you left it): core has your 4 errors at data/validate.ts:1294–1297 plus TS6059 from the core test's simulation import; persistence has TS6059 from upgrade-v15.test.ts's simulation import plus literal-type errors at lines 32, 65, 139, 159, 182, 206; simulation has TS6059 from npc-interaction-simple.test.ts's ui imports (test 20) plus a literal-type error at line 365.

Do:
1. Fix the 4 product typing errors in `checkInteractionData` (core/src/data/validate.ts).
2. Apply Correction 2 to the RED files: move each test that needs the simulation acquisition fixture (from the core data file and from upgrade-v15.test.ts) to `simulation/src/__tests__/npc-interaction-imports.test.ts`; move test 20 to `ui/src/__tests__/npc-interaction-forecast.test.ts`; keep the rest in place. Keep each moved test's name and every assertion unchanged; change only imports, setup helpers and type annotations (`as const` etc.). Fix the literal-type errors the same way.
3. In GREEN-REPORT.md add: this HOLD and release at the top; a table of every moved test (old file → new file, name); for every RED-file change a short reason; and the new SHA-256 of all five test files. Before writing the table, check that the count of `it(` blocks across the five files equals 32.
4. RUN (new labels): green-data-3, green-upgrade-3, green-imports-1, green-forecast-1 (one vitest run per file, each file on its own), then green-typecheck-2 (`npm run typecheck`). All must pass.
5. Continue brief-green.md from the C1.1 commit through step 6, with `npm run typecheck` again before the C1.2 commit (new label). Put the moved test files into the commit where their tests' code is implemented (the forecast test goes with C1.2).

Any failing run is a HOLD. If a failure looks like a RED-test defect, say so in the report with your evidence; do not change the test until released.

Reply as brief-green.md asks, plus the moved-test table and the five test-file hashes.

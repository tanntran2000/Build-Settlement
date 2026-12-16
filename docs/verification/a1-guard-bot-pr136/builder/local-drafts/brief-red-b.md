A1 Builder: your runner HOLD 1 (run:red-pattern) is released by Claude. Cause: my brief pointed at a pattern "used in P7-D RED" without saying where; it lives in the UI tests, not in simulation, so your lookup found nothing. Not a scope change. Claude renamed delivery/runner/HOLD.txt to HOLD-1-red-pattern-released.txt.

The pattern to copy, at origin/main: packages/ui/src/__tests__/npc-bonds-view.test.ts:24–26 and packages/ui/src/__tests__/npc-actions-view.test.ts:17–18, for example
  const modules = import.meta.glob<{ npcBondsView(s: S, id: string): View | null }>('../npc-bonds-view.ts', { eager: true });
then an explicit assertion that the module and each export exist (typeof ... === 'function') before use. In guard-bot-self.test.ts use relative globs such as './guard-bot/run.ts', './guard-bot/properties.ts', './guard-bot/commands.ts', './guard-bot/types.ts' is type-only (do not glob it; declare the types the test needs locally in the test file or import them with `import type` only if typecheck passes at base without the file — if it does not, declare locally).

Read files with plain reads; do not add lookup phases to the runner. Continue the RED brief (C:/Users/Admin/.t3/local-drafts/a1-guard-bot/brief-red.md) from step 2, with new labels only (labels are never reused): write the test file, then
   RUN red:red-self -- npx vitest run packages/simulation/src/__tests__/guard-bot-self.test.ts
   RUN run:red-typecheck -- npm run typecheck
   RUN run:red-status -- git status --porcelain
and HOLD with RED-REPORT.md as before (update it in parts; keep the HOLD 1 record). Everything else in brief-red.md stands.

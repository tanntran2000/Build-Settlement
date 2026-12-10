P7-C C2 Builder: release of C2.3 HOLD 6 (smoke 470/474).

Claude's diagnosis:
- The three 60 s timeouts are machine load. Claude re-ran them alone at 7ed2d1d (output in Claude's scratch, worktree untouched): goods-stock.spec.ts 2/2 passed (1.1 min), society.spec.ts "mode=world" 1/1 passed (13.7 s). Neighbouring tests in your run were normal; the full smoke took 77 min against about 45.
- First download 200,876 B gzip: the main chunk carries AcquisitionPanel.svelte (~10.4 KB raw, ~3.9 KB gzip alone), which renders only when an Auction House or Slave Market tile is selected (InsideCity.svelte:60–64). Loading it like the six R-033 panels saves about 3–4 KB.

Owner (Tân), verbatim, 2026-12-09: "Claude phân tích trước (Recommended)", "Claude điều tra ngay", then "Thêm vào C2 (Recommended)". The option he chose reads: add three files to the scope (lazy-panel.ts, InsideCity.svelte, first-download.spec.ts, adding AcquisitionPanel to the PANELS list); the Builder makes a C2.4 commit with its test, then re-runs gates and the full smoke.

Runner config changed by Claude: allowlist now 20 paths (added packages/ui/src/lazy-panel.ts, packages/ui/src/InsideCity.svelte, tests/e2e/first-download.spec.ts). New config SHA-256 f1d49a63d95851e0f40f9de5eca6a94135c721bf367eaea3e28efb43750c93c9 (old one kept as runner-config-before-hold6.json). Check it first.

1. Rename HOLD.txt to HOLD-6-smoke-released.txt.
2. RED first: in tests/e2e/first-download.spec.ts add 'AcquisitionPanel' to PANELS (and its comment). Nothing else in that file. Run only that spec under a `red:` label (build first if the spec needs a fresh dist); expected failure: "AcquisitionPanel has its own file".
3. GREEN: add `export const AcquisitionPanel = lazyPanel('AcquisitionPanel', () => import('./AcquisitionPanel.svelte'));` to lazy-panel.ts and render it in InsideCity.svelte through `<LazyPanel panel={AcquisitionPanel} ...same props... />` inside the existing `{#key}`, the way MarketPanel is used. No other change. Rebuild and run first-download.spec.ts under `run:` (all its tests must pass; record the new gzip from the annotation), then any UI unit tests that touch InsideCity/acquisition, `npm test`, typecheck.
4. `commit:c2-4`, message `perf(ui): load the acquisition panel on demand`, body with the quotes above. Update delivery/runner/tested-head.json to the new head and tree.
5. Then C2.3 again at the new head: quiet, gates, smoke, push. Any failing phase is a HOLD; no retry; no `git stash`.
6. Add a C2.4 section to GREEN-REPORT.md (RED/GREEN results, old and new gzip size, phases, totals, pushed remote head).

Reply with the phase table, the new first-download size, unit and smoke totals, and the pushed remote head.

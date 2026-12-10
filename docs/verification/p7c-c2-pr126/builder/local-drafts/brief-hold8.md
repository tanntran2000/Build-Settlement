P7-C C2 Builder: release of HOLD 8 (smoke-c24-2 472/474; acquisition.spec.ts:33 at 1280 and 1600 px).

Claude's diagnosis (checked):
- Since C2.4 the AcquisitionPanel loads on demand. Keyboard-activating a Guild tile calls TileManagement.openLifeCity(true) -> `await tick()` -> CharacterLifeCity.focusManage(true) (CharacterLifeCity.svelte:72-75), which looks up `acquisition-panel-${selectedId}` synchronously. On the first open the panel chunk has not resolved yet, so the lookup returns null and focus goes to the management heading.
- Claude re-ran the two tests alone at dc4cc29 (worktree untouched, still clean): 2/2 fail the same way; the h4 is present but never focused. Not machine load.
- Other focus lookups (npc-slot-*, report and navigation headings) target eagerly loaded files; only this flow is affected.

Owner (Tân), verbatim, 2026-12-09: "Claude điều tra thêm trước", then "Chờ panel tải rồi focus (Recommended)". The option he chose reads: add CharacterLifeCity.svelte to the C2 scope (21 files); focusManage() waits for AcquisitionPanel.load() + tick() before looking up the heading. About 3 lines, no test change, keeps 198,037 B. The Builder fixes it (commit C2.5), runs these 2 tests first, then quiet, gates, smoke, push.

Runner config changed by Claude: allowlist now 21 paths (added packages/ui/src/CharacterLifeCity.svelte). New config SHA-256 8a54e96493c0f6e3ad3e964a2621d2651b20c5dac8819b34305a8962b8d0432d (old one kept as runner-config-before-hold8.json). Check it first.

1. Rename HOLD.txt to HOLD-8-smoke-c24-released.txt.
2. Fix in packages/ui/src/CharacterLifeCity.svelte only: make focusManage async; when fromTile is true, first `await AcquisitionPanel.load()` (import { AcquisitionPanel } from './lazy-panel.js'; catch a load failure and fall back to the management heading) and `await tick()`, then do the existing lookup. Keep the fromTile=false path and every caller behaviour otherwise unchanged; callers that do not await stay valid. Only load when the selected tile is an acquisition source if that is a one-line check; otherwise loading unconditionally on fromTile is fine (it is cached). No test change, no other file.
3. Rebuild and run tests/e2e/acquisition.spec.ts under `run:` (all its tests must pass), then tests/e2e/first-download.spec.ts under `run:` (must pass; record gzip, must stay < 200,000 B), then typecheck and `npm test`.
4. `commit:c2-5`, message `fix(ui): focus the acquisition heading after its panel loads`, body with the quotes above. Update delivery/runner/tested-head.json to the new head and tree.
5. Then quiet, gates, smoke, push at the new head. Any failing phase is a HOLD; no retry; no `git stash`.
6. Add a C2.5 section to GREEN-REPORT.md (diff, run results, gzip, phases, totals, pushed remote head).

Reply with the diff, the phase table, the first-download size, unit and smoke totals, and the pushed remote head.

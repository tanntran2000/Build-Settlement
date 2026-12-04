# R-033 First-Download Budget: Load Panels When Opened — Design

- **Status:** draft for owner approval, 2026-12-04.
- **Risk:** R-033 in `docs/verification/PLAYTEST-RISK-REGISTER.md` (branch `docs/playtest-risk-register`).
- **Base:** `main` `c840dd6ac433c7ee9969a8adaa0b061c8beab8c3` (R-026 merged).
- **Owner (Tân), verbatim, in order:** "R-033 code-split"; budget meaning "Lần tải đầu"; approach "Cách A".

## Why

AGENTS.md §2.3 sets a UI budget of under 200 KB gzip so the game opens fast on a low-end laptop. Since Mansion R4 the UI ships as one JS file and one CSS file. Together they are 205,794 B gzip at `c840dd6` (JS 197,281 + CSS 8,513). The owner accepted that overshoot for R4 only and did not raise the budget (Mansion plan correction 25). R-033 stays open until the budget is met again.

## What the budget measures (owner decision)

The owner chose "Lần tải đầu": the 200 KB budget counts the **first download**, not the sum of every file.

- **First download** = the JS and CSS files that `packages/ui/dist/index.html` loads: the entry script, every `modulepreload` link and every stylesheet link.
- It is measured as gzip bytes with `node:zlib` `gzipSync` default options, the same method as the R-026 bundle delta. Fonts and HTML are excluded, as before.
- **Pass:** the first download is under 200,000 B at the exact head.
- **Loophole closed:** a file loaded later counts as "not first download" only if it loads when the player opens something. A file fetched automatically while the title or game screen starts still counts as first download, even when it is a separate chunk.
- The total of all files is reported for information. It has no budget.

## Approaches considered

| | What loads first | What loads later | First download (estimate, not measured) | Trade-off |
|---|---|---|---|---|
| **A — per panel (chosen, "Cách A")** | Title, game screen with its always-visible parts | Each panel the player opens: report, Mansion, market, workshop, acquisition, NPC sheet, equipment, options, Character Creation… | about 160–170 KB | More edit sites. The budget still covers the main game screen, so later growth there is still caught. A first open can lag slightly (local file, tens of ms). |
| B — one split at the game screen | Title and Character Creation | The whole game screen on Continue or New Game | about 100 KB | One import changes, but Continue waits for about 100 KB and the budget almost stops guarding the game. |
| Vendor chunk (Svelte runtime separate) | — | — | no gain | The title screen needs the runtime too, so the first download does not shrink. Dropped. |

## Design

1. **Which components become lazy.** A component becomes lazy only if all of these hold:
   - it is mounted only after a player action (selecting a tile, opening a tab, area or dialog, pressing New Game);
   - its parent does not call it through `bind:this`.

   Starting list, which Step 0 confirms by measuring and by reading the mount conditions:
   - Report tab content: `SoloWeekReport` with `SocietyReport`, `ReportLetter`, `report-letters.ts`.
   - Mansion: `MansionPanel` with `FurnishPanel`, `mansion-view.ts`.
   - City buildings: `MarketPanel`, `WorkshopPanel`, `AcquisitionPanel` with `acquisition-view.ts`.
   - Characters: `NpcSheet`, `EquipmentView` (with `ItemCard`), `RolePicker`.
   - Dialogs and rare screens: `OptionsDialog` with `ErrorLog`, `CharacterCreation`, `CityFallen`.

   Always-mounted parts stay in the first download: `CharacterLifeShell`, `CharacterLifeCity`, `CharacterLifeCharacters`, `InsideCity`, `OutsideCity`, `PotionPanel`, `CrisisCard`, `PursePanel` and similar. Step 0 may drop a candidate whose split saves under 1 KB gzip, or whose mount timing would change behaviour.

2. **Report tab.** The tabs are mounted together today and hidden with `hidden`. The report content therefore mounts at its first open, which is the player pressing Report or the game opening the report after End Week. After that it stays mounted, as today, so its local state is kept.

3. **How it loads.** Use a Svelte `{#await import('./X.svelte')}` or a small shared wrapper; the Builder decides in the plan, using the same pattern at every site. Each lazy site has:
   - a short "Loading…" text while the file loads;
   - an error state: "Could not load this panel." plus one error-log entry through the existing `errorLog` (a new catalog code if needed). The game keeps running and no state changes.

   Props, callbacks, `{#key}` blocks and the order of user-visible effects stay as they are.

4. **Scope.** Only `packages/ui/src` and, if needed, `packages/ui/vite.config.ts`. No change to core, simulation, persistence, content, saves, the ruleset or `.github/`. No new dependency.

## Goals

- The first download is under 200,000 B gzip at the exact head, with no loophole: no lazy file is requested before the player opens its panel.
- Every panel looks and behaves as before once loaded, including keyboard and focus behaviour.

## Non-goals

- Shrinking the total of all files. Total size is reported for information only.
- Prefetching lazy files in idle time.
- An automatic budget check in CI. That needs a `.github/` edit and the owner's approval, so it would be a separate follow-up.
- Mobile layout. Per the "PC first, mobile later" decision, it is out of scope.

## Anti-goals (a failure even if the number passes)

- A lazy file is fetched automatically at start-up, so it is really part of the first download.
- A panel loses typed input or selection because it mounts at a different time.
- An existing smoke or unit test is changed, weakened, skipped or given a longer timeout to pass. Any existing test that needs a change is a HOLD for the owner.
- Simulation results change. LAW-03: this is UI-only, so End Week digests must equal `main`.

## Acceptance (for the WP)

- Gates 1–7 exit 0 and the full smoke `CI=1 npm run test:smoke` passes, with existing tests unchanged.
- Claude Tester measures the first download and total from the exact-head build against `main`. It also runs a network check: open the title screen, continue to the game screen and wait idle, then confirm no lazy file was requested; open each lazy panel once and confirm it loads.
- A forced load failure for one lazy panel shows the error text, writes one error-log entry, and the game still works.
- Astra independent review PASS.
- Evidence goes under `docs/verification/r033-pr<N>/` per AGENTS.md §6.

## Left to the Builder (through the WP)

- The exact lazy-site pattern: inline `{#await}` or a wrapper component.
- The error-log code name.
- Small markup changes needed to mount the report content on first open.

Any change to the component list after Step 0 goes back to the owner.

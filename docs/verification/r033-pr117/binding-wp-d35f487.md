# R-033 First-Download Budget Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Status:** approved by the owner (G1), 2026-12-04, including the D6 test edit. Owner (Tân), verbatim: "R-033 code-split"; "Lần tải đầu"; "Cách A"; "Duyệt thiết kế"; "Duyệt G1".

**Goal:** Panels that the player opens load their own file on open, so the first download (JS + CSS that `index.html` loads) is under 200,000 B gzip. Every panel behaves as before.

**Architecture:**
- One shared loader (`lazy-panel.ts`) and one wrapper component (`LazyPanel.svelte`) replace the static import at each listed mount site.
- The loader caches a loaded component and never caches a failure. On failure it writes one error-log entry and the wrapper shows a short message.
- Vite splits each `import()` into its own chunk by default; no build-config change.

**Tech Stack:** Svelte 5 (components in the existing legacy `export let` style), Vite 6.4.5, Vitest, Playwright (Chromium), Node 24.

**Spec:** `docs/superpowers/specs/2026-12-04-r033-code-split-design.md` on `docs/r033-code-split` (`c274874`).

**Base:** `main` `c840dd6ac433c7ee9969a8adaa0b061c8beab8c3` (tree `8a220bcbfdd2a088d12e9ea483dc1fcb6f7454af`).
**Branch:** `perf/r033-first-download`.
**Roles:** Builder Codex Sol 6.1 xhigh (new T3 thread, shared runner `_shared/haven-run.cjs` only); Reviewer Astra 6.2 high; Claude Tester; only dot or Tân merges.

## Global Constraints

- UI only. No change to `packages/core`, `packages/simulation`, `packages/persistence`, `packages/content`, saves, the ruleset (`tile-society-15`), fixtures or golden files. LAW-02, LAW-03 and LAW-06 hold by construction.
- No new dependency and no `package.json` or lockfile change. No `vite.config.ts`, `.github/` or CI change.
- LAW-08: no existing test is weakened, skipped or given a longer timeout. The only existing test edited is D6, which needs the owner's approval at G1. Any other existing test that fails: HOLD.
- The budget is not raised: under 200,000 B gzip for the first download (design "What the budget measures").
- UI text in English. Loading text is `Loading…`; failure text is `Could not load this panel.`
- AGENTS.md §2.1: split by responsibility.

## Decisions

| # | Decision | Why |
|---|---|---|
| D1 | **First download** is the JS and CSS under `/assets/` that `packages/ui/dist/index.html` loads through `<script type="module">`, `<link rel="modulepreload">` and `<link rel="stylesheet">`, summed as `gzipSync` (default options) bytes. Pass: `< 200000`. This is test 1 of `tests/e2e/first-download.spec.ts`. | Design; at `main` it reads 205,794 B (Claude dry-run). |
| D2 | **Lazy list** (design §1): `SoloWeekReport`, `MansionPanel`, `MarketPanel`, `WorkshopPanel`, `AcquisitionPanel`, `NpcSheet`, `EquipmentView`, `RolePicker`, `OptionsDialog`, `CharacterCreation`, `CityFallen`. **Every** static import of a listed component is replaced. `WorkshopPanel` is also imported by `PotionPanel`, and `OptionsDialog` by both `CharacterLifeShell` and `TitleScreen`. Children of a lazy component (`FurnishPanel`, `SocietyReport`, `ReportLetter`, `ItemCard`, `ErrorLog`) stay static inside it and go into its chunk. | A component imported statically anywhere stays in the first download. |
| D3 | **Mount timing.** A site already behind a condition (tile selected, area, `{#if}`) keeps that condition. Two always-mounted, hidden sites mount at first open and then stay mounted through a `seen` flag set once and never cleared: the Report content in `TileManagement` (first time `destination === 'reports'`) and `OptionsDialog` in `CharacterLifeShell` and `TitleScreen` (first time the dialog is opened). | Design §2. The dry-run showed `OptionsDialog` already handles `open = true` at mount (`OptionsDialog.svelte:12`). |
| D4 | **Loader**, in `packages/ui/src/lazy-panel.ts`: `export type PanelLoader = { readonly name: string; load(): Promise<Component<any>>; current(): Component<any> \| undefined }` and `export function lazyPanel(name: string, load: () => Promise<{ default: Component<any> }>): PanelLoader`. `load()` shares one promise while pending; after success `current()` returns the component; after failure the promise is dropped (the next `load()` calls the loader again) and `errorLog.record('RUNTIME', 'PANEL_LOAD_FAILED')` runs once for that attempt. **Wrapper** `LazyPanel.svelte`: prop `panel: PanelLoader`, every other prop forwarded to the loaded component. It renders `current()` synchronously when loaded; otherwise `<p role="status">Loading…</p>`, then the component, or `<p role="alert">Could not load this panel.</p>` on failure. One `PanelLoader` constant per component, exported from `lazy-panel.ts`. | A cached component re-renders without a Loading frame after `{#key uiEpoch}` remounts, so focus and keyboard flows keep today's timing. |
| D5 | **Error code.** Add to `CATALOG` in `error-log.ts`: `PANEL_LOAD_FAILED: ['exception', 'A game panel could not be loaded. Reload the game or download this log for review.']`. | The existing log, panel and download paths carry it unchanged. |
| D6 | **Existing test edit (owner approval needed).** In `tests/e2e/error-log.spec.ts`, `injectDispatcher` routes every `assets/*.js` and requires exactly one matching function **per file**. Once a lazy chunk loads, the weekly `throw` and `unknown` cases fail with "Expected length: 1, Received length: 0" (Claude probe, below). New rule: a file with no matching function is fulfilled unchanged. The test counts patched files and asserts the count is exactly 1 before it checks the Options panel. Every other assertion stays byte-identical. | Keeps the check's strength (one dispatcher patched in the whole app) without assuming a single JS file. |

## File allowlist

- **Create:** `packages/ui/src/lazy-panel.ts`, `packages/ui/src/LazyPanel.svelte`, `packages/ui/src/__tests__/lazy-panel.test.ts`, `tests/e2e/first-download.spec.ts` (exact bytes from Claude's dry-run, SHA-256 `c93f2032bbdf7c1b803743cf6b8ba6f1809d7403ec3e12dd5fddb3f8d246227b`; copy at `delivery/red/first-download.spec.ts`).
- **Modify (mount sites only):**
  - `packages/ui/src/TileManagement.svelte`, `CharacterLifeApp.svelte`, `CharacterLifeCity.svelte`;
  - `packages/ui/src/InsideCity.svelte`, `PotionPanel.svelte`;
  - `packages/ui/src/CharacterLifeCharacters.svelte`, `CharacterProfile.svelte`;
  - `packages/ui/src/CharacterLifeShell.svelte`, `TitleScreen.svelte`.
- **Modify (other):** `packages/ui/src/error-log.ts` (D5 only); `tests/e2e/error-log.spec.ts` (D6 only).
- Any other file: HOLD.

## Review Focus

1. **Remount after a command.** A panel inside `{#key uiEpoch}` (Mansion, Acquisition) remounts after a command and must render at once with no Loading frame, so keyboard focus tests keep passing. Covered by the Task 1 cache test and the existing Mansion keyboard smoke at 1280 and 1600.
2. **Reopen after a failure.** A panel that failed to load must try again when reopened, not stay broken for the whole session. Covered by the Task 1 retry test.
3. **Report after End Week.** The Report opened automatically after End Week must show the week's report. Covered by the existing smoke flows (`smoke.spec.ts`, `error-log.spec.ts` advance) that click End Week then read the report.
4. **Hidden start-up load.** A lazy file must not be fetched at start-up (the loophole). Covered by e2e test 2.
5. **First open of Options.** The first opening of Options, from the title and from the game, must open the modal with focus as today. Covered by existing `title.spec.ts`; all 36 cases passed in Claude's probe with `OptionsDialog` lazy.

---

### Step 0: Preflight (HOLD gate)

- [ ] **0.1 Preflight.** Worktree clean at `origin/main` `c840dd6`; `npm ci`; Node 24; laptop plugged in, lid open, keep-awake on. Shared runner only, with quiet wait before gates and smoke. Any failure: HOLD.
- [ ] **0.2 Mount sites.** For each D2 component, record in `delivery/step0/sites.json` every importing file and line, the mount condition, and whether the parent uses `bind:` or `bind:this` on it. If a listed component is bound by its parent or always mounted outside the two D3 sites: HOLD. Do not change the list yourself.

### Task 1: Loader, wrapper and error code

**Files:** create `lazy-panel.ts`, `LazyPanel.svelte`, `__tests__/lazy-panel.test.ts`; modify `error-log.ts`.

**Interfaces:** Produces D4 `PanelLoader`, `lazyPanel`, the per-component loader constants, and `LazyPanel.svelte` (`panel` prop plus forwarded props).

- [ ] **Step 1: Write the tests** in `lazy-panel.test.ts`. Mock `../error-log.js` with `vi.mock` (`errorLog.record` as `vi.fn`).
  - `caches a loaded component`: loader resolves `{ default: Fake }`. Two `load()` calls run the loader once. Afterwards `current()` returns `Fake` and `record` was not called.
  - `does not cache a failure and logs it once`: loader rejects once, then resolves. The first `load()` rejects, `record` was called once with `('RUNTIME', 'PANEL_LOAD_FAILED')`, and `current()` is `undefined`. The second `load()` resolves, the loader ran twice, and `record` is still at 1 call.
  - `shares one pending load`: two `load()` calls before resolution run the loader once.
- [ ] **Step 2: Run and see them fail.** `npx vitest run packages/ui/src/__tests__/lazy-panel.test.ts` (via runner `run:t1-red`). Expected: FAIL, module not found. Save as `delivery/task1/red.txt`.
- [ ] **Step 3: Implement D4 and D5.**
- [ ] **Step 4: Run** `npx vitest run packages/ui` and `npm run typecheck` (runner `run:t1-green`, `run:t1-typecheck`). Expected: all PASS, exit 0.
- [ ] **Step 5: Commit** `feat(ui): shared lazy panel loader with load-failure message`. Write the message from a file and check the committed blobs for 0 CR bytes.

### Task 2: Load panels when opened

**Files:** the D2 and D3 mount sites, `tests/e2e/first-download.spec.ts`, and the D6 edit to `tests/e2e/error-log.spec.ts`.

**Interfaces:** Consumes Task 1 `LazyPanel.svelte` and the loader constants.

- [ ] **Step 1: Add the spec** `tests/e2e/first-download.spec.ts` with the exact bytes of D1's file (hash check).
- [ ] **Step 2: Run RED.** Run `npm run build`, then `npx playwright test tests/e2e/first-download.spec.ts`. Expected, as in Claude's dry-run at `main`:
  - `the first download is under 200,000 B gzip` FAIL (205,794);
  - `the game screen requests no file beyond the first download…` PASS;
  - `opening a panel loads its own file` FAIL;
  - `New Game loads Character Creation when pressed` FAIL;
  - `a panel that fails to load…` FAIL.

  Save as `delivery/task2/red.txt`. Any other outcome: HOLD.
- [ ] **Step 3: Implement D2 and D3.** Replace each static import with a `LazyPanel` that uses the component's loader. Keep every prop, callback, `{#key}` and condition.
- [ ] **Step 4: Apply D6** to `error-log.spec.ts`, and only D6.
- [ ] **Step 5: Run GREEN.** Run `npm run build`, then `npx playwright test tests/e2e/first-download.spec.ts tests/e2e/error-log.spec.ts tests/e2e/title.spec.ts tests/e2e/mansion-rooms.spec.ts tests/e2e/mansion-furniture.spec.ts`. Expected: all PASS. Record test 1's annotation (first-download bytes and file list) in `delivery/task2/green.txt`.
- [ ] **Step 6: Commit** `perf(ui): load panels when the player opens them (R-033)`.

### Task 3: Gates, smoke and delivery

- [ ] **Step 1:** Run gates 1–7 in AGENTS.md §6 order at the exact head, then `CI=1 npm run test:smoke` (469 existing + 5 new). Quiet machine first, through the runner (`gates`, `smoke`). Any failure: HOLD.
- [ ] **Step 2:** Push `perf/r033-first-download` (runner `push`). In `delivery/`: Step 0, RED/GREEN logs, gates, smoke and `SHA256SUMS.txt`. Do not open the PR. Claude opens it after the Tester run.

## Claude Tester (after push)

- Gates 1–7 and the full smoke at the exact head.
- `bundle-delta` at head vs `main`, reporting the first download (D1) and the total of all JS + CSS. The total is information only.
- Sleep check.
- Astra independent review against the design, this WP and Review Focus.
- Exact-head evidence under `docs/verification/r033-pr<N>/` before G5 (AGENTS.md §6).

## Claude dry-run (rule A, 2026-12-04, worktree at the `main` tree `8a220bc`)

- **RED at `main`:** `delivery/red/red-main.txt` (4 failed, 1 passed, as Task 2 Step 2 expects; first download 205,794 B).
- **Probe** (`probe-options.patch`, reverted): only `OptionsDialog` made lazy at its 2 sites.
  - `title.spec.ts`: 36/36 passed.
  - `error-log.spec.ts`: 9 passed and 2 failed — the D6 cases, with "Expected length: 1, Received length: 0".
  - First-download saving: `OptionsDialog` alone saves about 0.8 KB of the first download (its chunk is 2.47 KB gzip on its own). Separate chunks compress less well, so the saving is smaller than a component's own size. The 160–170 KB in the design is an estimate; test 1 decides.

## Lessons applied

- Shared runner only; quiet-machine wait before gates and smoke; laptop plugged in, lid open, keep-awake on. RED steps use the runner's `red:<label>` kind (passes only on a non-zero exit; runner SHA-256 `e6bbf3954d698480fd44ca10549f310d6f2f1ef71ccafd539f7176792b5df4f9`, self-test 13/13).
- Commit messages from a fresh file per commit (G6 2c25cda reused a stale message file); committed blobs checked for 0 CR bytes.
- When a WP moves a code path, grep existing tests that depend on the old shape and name them up front (R-026 correction 4; here D6).
- Every GREEN step runs `npm run typecheck`, not only the tests (R-026 HOLD 7).
- AGENTS.md §4: two fix rounds at most; any extra round, re-run or deviation needs the owner's words.

## Risks

- If test 1 still fails after D2, HOLD with the measured bytes. Adding components beyond D2 needs the owner.
- `smoke.spec.ts` compares production and regression asset hashes. With several chunks it is expected to keep passing; a failure is a HOLD.

## Correction 1 (2026-12-04, during Builder run)

Owner (Tân), verbatim: "Duyệt sửa 1 dòng"; "Duyệt, làm tiếp"; "Cách A".

- **HOLD 1 (t1-typecheck):** the Builder's test double `const Fake: Component = () => {};` failed svelte-check. Released for a one-line fix to `() => ({})`; re-run labels `t1-green-rerun`, `t1-typecheck-rerun`. Task 1 committed 06515d0.
- **HOLD 2 (t2-red check):** the brief expected test 1 "Received 205794", measured on main before Task 1. Task 1's D5 catalog line sits in the main chunk (+44 B), so the RED baseline is **205838** (4 failed, 1 passed, test 2 passed). Claude's brief error; no code change.
- **HOLD 3 (t2-green):** `error-log.spec.ts:91` timed out. With OptionsDialog lazy, the dialog calls `showModal()` only after its chunk loads; `go()` in `character-life-navigation.helpers.ts` checks `dialog:modal` once without waiting, and `injectDispatcher` slows every chunk, so the dialog opened after that check and blocked the nav click. Five e2e files open Options and act right after.
  - **Decision (Cách A):** OptionsDialog stays a static import. D2 is now **10** components (OptionsDialog removed); D3 covers Report content only. `CharacterLifeShell.svelte` and `TitleScreen.svelte` return to their main content; `lazy-panel.ts` drops the `OptionsDialog` export.
  - Cost: about 2.8 KB more first download (OptionsDialog chunk 2,482 B js + 353 B css gzip). Measured at HOLD 3 with 11 lazy: 171,650 B.
  - `tests/e2e/first-download.spec.ts` v2 drops one line from test 3: `expect(loaded(requested, 'OptionsDialog')).toBe(true);`. New SHA-256 `4cd0b79e35884069e32618597e63ac7bc29bd5a650c92be8b2e31a4011afae7b` (copy at `delivery/red/first-download.v2.spec.ts`, 0 CR bytes). Test 3 still opens Options and checks the Error log region.

## Correction 2 (2026-12-05, during Builder run)

Owner (Tân), verbatim: "Cách A".

- **HOLD 4 (smoke at 4f841ed):** 472 passed, 2 failed: `tests/e2e/acquisition.spec.ts:33` at 1280 px and 1600 px. The "Guild acquisitions" heading did not get keyboard focus. `CharacterLifeCity.focusManage(true)` looks up `acquisition-panel-<tile>` at once; with AcquisitionPanel lazy, that heading is not in the page yet, so focus falls back to the management heading. A real keyboard-focus regression, not a test issue.
  - **Decision (Cách A):** AcquisitionPanel stays a static import. D2 is now **9** components (OptionsDialog and AcquisitionPanel removed). `InsideCity.svelte` imports `AcquisitionPanel` statically again and renders `<AcquisitionPanel ... />` directly inside its `{#key}`; MarketPanel and WorkshopPanel stay lazy. `lazy-panel.ts` drops the `AcquisitionPanel` export.
  - Cost: about 4.1 KB more first download (AcquisitionPanel chunk 3,763 B js + 363 B css gzip). Measured at HOLD 4: 173,779 B. Budget stays < 200,000 B.
  - No test file changes. The fix lands as a new commit on top of 4f841ed; gates 1–7 and the full smoke re-run at the new head.

## Correction 3 (2026-12-05, Astra round 1)

Owner (Tân), verbatim: "Cách A" (fix the Astra findings), then "Cách A1" (after the Try again dry-run failed).

- **HOLD 5:** Astra round 1 FAIL at 5ea6aa0 (thread mcp:516c0fc4, verdict SHA-256 0e37c1ef6775489e033ad5bc0a29d275a66d37a2232e591d63c3f4aaaa15d9bb).
  - **P1:** a Report whose file fails to load once stays failed, and Plan next week lives inside it, so the week is stuck.
  - **P2:** a failed Character Creation or City Fallen file leaves no in-app control.
  - **P2:** test 5 passes even if End Week does nothing.
  - **P2:** tests 2 and 3 accept a lazy panel listed as `modulepreload`.
- **First fix tried and dropped (Claude dry-run):** a Try again button that re-runs the load in place. Chromium keeps a failed dynamic `import()` per URL, so Try again sends no request and the panel stays failed (spec v3 tests 6–7 failed with the fix). A page reload is not safe because autosave is optional.
- **Decision (Cách A1):**
  - **SoloWeekReport, CharacterCreation and CityFallen stay static imports.** These are the screens a failed load would trap the player on.
  - **D2 is now 6 components:** MansionPanel, MarketPanel, WorkshopPanel, NpcSheet, EquipmentView, RolePicker. When one of them fails, the player can still leave it and play on, as test 4 shows.
  - **D3 is withdrawn.** The Report mounts as on main.
  - **Code:** `TileManagement.svelte` and `CharacterLifeApp.svelte` return to their main content. `lazy-panel.ts` drops the three exports. Exact patch: `delivery/red/c3-code.patch`, SHA-256 `b92d76415801846bd13fab0b09e4db2cdcf13e40c9674a22c64852a6d93d73b1`.
  - **Spec v4:** `tests/e2e/first-download.spec.ts` v4, SHA-256 `98efef2f39e281b8c9515969522478c6af8b4f64ea64d5e25d9cb893252d1ca9` (`delivery/red/first-download.v4.spec.ts`, 0 CR bytes):
    - **test 1:** the file list is not empty; each of the 6 panels has its own file and none is in the first download; the 3 kept screens have no file of their own;
    - **test 2:** none of the 6 panel files is requested at start-up;
    - **test 3:** MansionPanel's file is absent before the open and requested after it; the Report part is removed;
    - **old test 4 removed:** "New Game loads Character Creation" no longer applies;
    - **test 4 (was 5):** after End Week, the "Week 1 · Year 1 report" heading shows, Plan next week works and End Week returns.
  - **Smoke total:** 469 existing + 4 = 473.
  - **Cost:** first download **189,320 B** gzip, measured at the dry-run build (index js 182,646 + css 6,674). Main is 205,794 B; the budget is < 200,000 B.
- **Claude dry-run (rule A) at 5ea6aa0:**
  - **RED (spec v4 only):** 1 failed, 3 passed. Test 1 failed with "SoloWeekReport has no file of its own" (`delivery/red/c3-red.txt`).
  - **GREEN (with the patch):** typecheck, lint and build exit 0; ui unit 793 passed; first-download + acquisition + error-log + title + mansion-rooms + mansion-furniture + smoke: 84 passed, exit 0 (`delivery/red/c3-green.txt`).

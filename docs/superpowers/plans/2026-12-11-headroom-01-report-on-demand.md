# HEADROOM-01: load the week report on demand (first-download headroom)

**Status:** G1 approved by the owner on 2026-12-11 (Tân, verbatim: "Ok duyệt"). **Base:** `main` `ca6afd9410df451b68a6904d62a14ff9e5c6b85d` (ROADMAP-02 #128, docs only; product code identical to `70f7fa9`, after P7-C C3 #127). **Author:** Claude (Orchestrator). **Date:** 2026-12-11.

## 1. Goal

Make room in the first download before P7-D adds UI. After P7-C C3 the first download is 200,126 B gzip, 124 B under the temporary 200,250 B cap. This WP moves the week report's content into its own file that loads when the report is shown, and returns the cap to 200,000 B. No gameplay, rule, save or text change.

## 2. Owner decisions (Tân, verbatim)

| Date | Decision | Quote |
|---|---|---|
| 2026-12-10 | Make headroom before P7-D | "Giữ C3, xử lý trước P7-D (Recommended)" |
| 2026-12-10 | Budget rule | "nghiên cứu nếu vượt thì xem điều kiện nó mang lại. Nếu tốt cho gameplay thì có thể cho phép vượt" |
| 2026-12-11 | What to split | "Tải sau màn báo cáo (Recommended)" |
| 2026-12-11 | Cap after this WP | "Trả về 200.000 B (Recommended)" |
| 2026-12-11 | Keep the next-week control outside the lazy part (after Claude found R-033 Correction 3) | "Tải sau + giữ nút ở ngoài (Recommended)" |

## 3. Why the report was eager, and what changes

R-033 plan Correction 3 (`docs/superpowers/plans/2026-12-04-r033-first-download.md`, commit `d35f487`, owner "Cách A1") kept `SoloWeekReport` eager: **Plan next week** lives inside it, and Chromium keeps a failed dynamic `import()` per URL, so a report file that fails to load once would stop the player from leaving the report phase. This WP removes that trap instead of keeping the report eager:

- **Plan next week** moves out of `SoloWeekReport.svelte` into the eager reports snippet of `TileManagement.svelte`, with the same class, label, `aria-disabled` rule and double-click guard. It works whether the report content loaded, is loading, or failed.
- The report content (`SoloWeekReport`, `SocietyReport`, `ReportLetter`, `report-letters.ts`) loads through the existing `lazyPanel()` pattern (`lazy-panel.ts`), as the seven current panels do.
- While it loads, and if it fails, the reports area shows the existing panel message ("Could not load this panel." on failure, as the other panels) and the error log records `PANEL_LOAD_FAILED` once; Plan next week stays usable.
- The eager users of `report-letters.ts` stop importing it: `INTERACTION_LABELS` and `INTERACTION_OUTCOMES` (used by `CharacterLifeShell.svelte`, `NpcActionsPanel.svelte`) and `homeRobberyReportText` (used by `TileManagement.svelte`) move to a new small eager module, `packages/ui/src/report-labels.ts`; `report-letters.ts` imports them from there where it uses them. If `homeRobberyReportText` needs other report-letters helpers, Step 0 lists them and HOLDs. Exact values and text unchanged.

Measured at the base (Claude, sourcemap attribution of the main chunk, `local-drafts/headroom-01/measure/attribution-70f7fa9.txt`): `SoloWeekReport.svelte` 20,388 B raw, `report-letters.ts` 14,065 B, `SocietyReport.svelte` 10,183 B; standalone gzip about 6.4 + 5.0 + 2.5 KB. Expected saving in the first download: about 8–11 KB gzip. Step 0 measures it exactly.

## 4. Scope (draft allowlist; Step 0 confirms or HOLDs)

1. `packages/ui/src/lazy-panel.ts`: one new export `SoloWeekReport` (lazyPanel).
2. `packages/ui/src/TileManagement.svelte`: the reports snippet mounts the lazy report and holds Plan next week; imports `homeRobberyReportText` from `report-labels.ts`.
3. `packages/ui/src/SoloWeekReport.svelte`: drops the Plan next week button and its `locked`/`onnextweek` props only.
4. `packages/ui/src/report-letters.ts`: the three moved exports come from `report-labels.ts`.
5. `packages/ui/src/report-labels.ts` (new).
6. `packages/ui/src/CharacterLifeShell.svelte`, `packages/ui/src/NpcActionsPanel.svelte`: import path only.
7. `tests/e2e/first-download.spec.ts`: `BUDGET` back to `200_000` and its title; `SoloWeekReport` moves from `EAGER` to `PANELS`; one new case (below).
8. UI unit tests that import the moved names or mount `SoloWeekReport` with the dropped props: path or prop changes only, listed by Step 0.

Out of scope: any other lazy split, CharacterCreation and CityFallen (they stay eager), any copy, style, rule, save or report-content change, performance work beyond this split (owner, 2026-12-08: performance work waits for one combined pass).

## 5. Invariants

- LAW-02/03/04: no simulation, core or persistence file changes; the report shows the same content in the same order (R-032 report-order tests unchanged and passing).
- Plan next week behaves exactly as on base: same label, enabled only when `locked`, one call per click (`event.detail < 2`), same focus target after the next week starts.
- Keyboard focus: when the player opens the reports destination, focus goes to the report heading after the content loads, using exact saved-element equality and no `body` exception (C2.7 lesson); if the player moved focus during the load, it stays where they put it.
- A failed report load never blocks End Week, Plan next week, saving or leaving the reports destination.

## 6. Acceptance tests

- **First download** (`first-download.spec.ts`): under 200,000 B gzip; `SoloWeekReport` has its own file, absent from the first download and not requested at start-up; requested when the report first shows; the eager list is CharacterCreation and CityFallen.
- **New e2e case:** the report file fails to load (route abort) → the panel failure message shows, `PANEL_LOAD_FAILED` is logged once, Plan next week starts the next week, End Week works again.
- Existing report, R-032 order, household report (P7-C C3 E-cases), robbery report and navigation/accessibility suites pass unchanged except for the listed path/prop edits.
- Gates 1–7 and `CI=1` full smoke at the exact head.

## 7. Process

Step 0 (Builder, read-only): measure the base first download; build a throwaway patch outside the repo to measure the expected saving; list every importer and test touched; HOLD with the numbers and the final allowlist. → Claude checks → owner approves the Step 0 packet → RED (tests first: first-download v-next and the failure case) → Claude dry-run at base → GREEN → gates and smoke → PR → Claude Tester → §6 evidence → Astra → G5 (dot or Tân) → G6. Any HOLD goes to the owner. Two failed iterations on the same issue stop the work for the owner.

## 8. Risks

- Focus regressions around a lazy mount (seen in C2): covered by the focus invariant and existing accessibility suites.
- The saving may be smaller than estimated (shared code stays in the main chunk). If Step 0 measures less than 2 KB of headroom under 200,000 B, it HOLDs for the owner instead of widening the scope.

## Correction 1 — Step 0 HOLD 1 (owner, 2026-12-11)

Owner (Tân), verbatim, in order: "Cho làm tiếp, sửa nháp gọn hơn (Recommended)"; "Chuyển luôn signedMilli (Recommended)"; "Giữ locked, chỉ bỏ onnextweek (Recommended)"; "Thêm 3 file, chỉ đổi chỗ tìm nút (Recommended)".

1. **HOLD 1:** the Builder measured the base first download at 200,123 B gzip (193,480 JS + 6,643 CSS; 123 B over 200,000 B), then its throwaway draft-edit script failed its own precondition before writing any tracked file. Released for a second, smaller draft attempt; another failure is a HOLD.
2. **report-labels.ts content:** `homeRobberyReportText` needs `signedMilli` and the private robbery-outcome map. Both move with it; `report-letters.ts` imports `signedMilli` back. No copied code, no text change.
3. **SoloWeekReport props:** `locked` stays as a display-only prop (it still drives "Previous report · Planning is active." and the planning-week line); only `onnextweek` is removed, with the button. §4 item 3 is read this way.
4. **Scope (11 paths):** adds `tests/e2e/ledger.spec.ts`, `tests/e2e/items.spec.ts`, `tests/e2e/mansion-needs.spec.ts`. Only the locator that finds Plan next week changes; ledger's last-child check reads the eager reports destination (still `BUTTON`). Every content, order and state assertion stays byte-identical.
5. **Mount guard (Step 0 finding):** every destination snippet is mounted behind `hidden`, so the lazy report must not mount until the reports destination is first opened, and stays mounted after that (keeps details state, avoids repeated failed imports). Report focus targets the eager shell heading `life-reports-heading`.

## Correction 2 — Step 0 packet and RED contract (owner, 2026-12-11)

Owner (Tân), verbatim, in order: "Sửa hợp đồng test trước"; then "Focus chỉ ở 1280px (Recommended)".

1. **Measured saving (Builder Step 0, throwaway draft, worktree restored clean at `ca6afd9`):** first download 200,123 B → 188,892 B gzip, a saving of 11,231 B; 11,108 B under 200,000 B. The lazy SoloWeekReport JS + CSS is 12,759 B. Packet: `local-drafts/headroom-01/STEP0-HOLD.md` (SHA-256 `12b80cf5c3c01bd06332461553efe2d370fec0cb053e17ad67c262b65b569778`).
2. **Scope:** exactly the 11 paths of Correction 1; no further file.
3. **RED contract:** all in `tests/e2e/first-download.spec.ts`, as Step 0 §8 with one change: the held-load focus cases run at 1280 px only (H006–H009); the four 1600 px copies (H010–H013) are dropped. Total 9 cases: H001 budget and lists, H002 start-up requests (control), H003 report loads on first open, H004 Mansion failure (control, unchanged), H005 report file fails (one log entry across weeks, Plan next week, save and End Week keep working), H006–H009 held-load focus (steady, moved control, body after success, body after failure). Expected at base: 7 RED, 2 controls. Full smoke after GREEN: 504.
4. **Held-load rule:** focus moves to the eager `#life-reports-heading` only if focus is still exactly on the saved element and the reports destination, revision and report still match; no `body` exception; a rejected load is cached so it is logged once.

## Correction 3 — RED recorded and checked at base (Claude, 2026-12-11)

Owner (Tân), verbatim, in order (HOLD 2 release and the read method): "Mở HOLD, đọc file trực tiếp (Recommended)"; "Cho dùng Get-Content (Recommended)".

1. **HOLD 2:** the Builder's `run:red-contract` read phase failed from PowerShell quoting (child/runner 1/1, before any repository edit). Released; the Builder then read files with single literal `Get-Content -LiteralPath … -Encoding UTF8` calls only. Its HOLD is kept as `runner/HOLD-2-red-contract-released.txt`.
2. **RED (Builder):** branch `feat/headroom-01-report-on-demand` at base `ca6afd9410df451b68a6904d62a14ff9e5c6b85d` (tree `5ee600386e3f92b593e396980b17987d97cb63dc`), not committed. Only `tests/e2e/first-download.spec.ts` changed (168 insertions, 9 deletions; LF, no BOM; SHA-256 `f7e3c04cd98f0a839f19e7bc7cd2ad863076af92a74effc442eaf7bda58ff984`); `BUDGET = 200_000`. Typecheck passes (svelte-check 0 errors, 0 warnings). Report: `local-drafts/headroom-01/delivery/RED-REPORT.md`.
3. **Claude dry-run (independent rebuild at base, 2026-12-11 14:45–14:46 UTC):** 7 failed, 2 passed, the same as the Builder's run and as Correction 2 §3 predicts. Each failure is at its predicted assertion:
   - H001: "SoloWeekReport has its own file" expected true, received false (line 55); soft budget check expected < 200000, received 200123 (line 59).
   - H003: loaded(SoloWeekReport) expected true, received false (line 82).
   - H005: report-destination alert "Could not load this panel." not found (line 127), after the import, Autosave-off, End Week and reports-destination steps passed.
   - H006–H009: `expect.poll(() => reportRequests)` expected 1, received 0 (line 215), at 1280 px.
   - H002 and H004 (controls) pass.
   No compile error, fixture error or whole-test timeout. Log: `local-drafts/headroom-01/claude-dryrun/dryrun-ca6afd9.txt`.
4. **Next:** GREEN within the 11 paths of Correction 1, after the owner releases it. Full smoke after GREEN: 504.

## Correction 4 — H005 request count (owner, 2026-12-11)

Owner (Tân), verbatim: "Đếm 'không tải lại' (Recommended)".

1. **GREEN HOLD:** `run:green-first-download` 8 passed / 1 failed. H005 found the expected "Could not load this panel." alert, then failed at `expect(reportRequests).toBe(1)` (line 128): received 2. Nothing committed or pushed.
2. **Cause (Claude, from the H005 trace):** one load attempt. The Vite preload helper inserts `<link rel="modulepreload" href="/assets/SoloWeekReport-….js">` for the chunk and then runs `import()`; both hit the aborted route, 27 ms apart. The chunk is in its own `__vite__mapDeps` list (as every lazy panel is). The RED contract's count of 1 was wrong for an aborted load; the base dry-run could not show it because base never requests the file. Not a product defect.
3. **Contract change, `tests/e2e/first-download.spec.ts` only (already in scope):** at line 128, record `const firstLoadRequests = reportRequests` and assert it is greater than 0; at line 187 (after Plan next week, saving and the second End Week), assert `reportRequests` equals `firstLoadRequests`. This keeps the intent (a rejected load is cached and never retried) without depending on how Vite preloads. Every other assertion is unchanged. H006–H009 keep `toBe(1)`: there the route is held, not aborted, and the import reuses the preloaded response (they pass).

## Correction 5 — robbery-answer focus (owner, 2026-12-11)

Owner (Tân), verbatim, in order: "Dừng, xem lại toàn bộ"; then "A đi".

1. **GREEN HOLD 4:** `run:green2-home-robbery` 6 passed / 2 failed at `home-robbery.spec.ts:63` (`#life-reports-heading` expected focused, received inactive; normal at 1280 px and easy at 1600 px). Payment row and Money were correct. first-download 9/9, ledger 8/8, items 20/20, mansion-needs 7/7. First download 189,013 B gzip (JS 183,148 + CSS 5,865), 10,987 B under 200,000 B. Nothing committed or pushed.
2. **Cause (Claude, from the code):** GREEN routed `focusLifeReport()` (called after a successful robbery answer) through the held-load rule. It saved the Pay button as the previous focus; the robbery card is removed before the check, so focus is no longer on the saved element and the heading is not focused. Step 0 §4 says the robbery-answer path keeps its base behavior and needs no network wait. This is an implementation slip; the test is unchanged.
3. **Fix, `packages/ui/src/TileManagement.svelte` only (already in scope):** `focusLifeReport()` uses `focusLoadedReport()` only when the report has not been opened yet (`!reportOpened`) and no Information window is open. Otherwise it behaves exactly as base: `await tick()`, then focus `#life-window-heading` when the Information window is open, else `#life-reports-heading`. No test edit. Another home-robbery failure is a HOLD.

## Correction 6 — report-focus callers go back to base (owner, 2026-12-12)

Owner (Tân), verbatim: "A2: focusLifeReport về đúng code cũ (Recommended)".

1. **GREEN HOLD 5:** after Correction 5, everything passed (targeted browser 152/152, unit 3,876/3,876, gates 1–7, first download 189,048 B gzip at local commit `380834d`, tree `f9e6a5d`), except full smoke 503/504: `mansion-rooms.spec.ts:73`, Open Report from the Mansion, `#life-reports-heading` expected focused, received inactive. Claude re-ran it twice at `380834d`: deterministic. Not pushed.
2. **Cause:** Open Report is a first opening, so Correction 5 still sent it through the held-load rule. The saved focus is the Open Report button; the City destination is then hidden, focus falls to `body`, and the exact-equality check fails. The Step 0 focus matrix asked for held-load on "city onopenreports"; that row was wrong because the opener does not stay visible. This is the second failure in `focusLifeReport()`, so it went to the owner.
3. **Fix, `packages/ui/src/TileManagement.svelte` only:** `focusLifeReport()` is the base body exactly (`await tick()`; focus `#life-window-heading` when the Information window is open, else `#life-reports-heading`). Open Report and the robbery answer focus the eager heading at once, as on base. The report body still loads on first open through the `$:` mount guard. The held-load rule stays for End Week and the shell's Report button (H006–H009 unchanged). No test edit. Supersedes Correction 5 §3.

## Correction 7 — tests wait for the lazy report (owner, 2026-12-12)

Owner (Tân), verbatim: "Thêm file 12, chờ báo cáo hiện (Recommended)".

1. **PR #129 at `637e91d`:** Builder gates 1–7 and `CI=1` smoke 504/504 locally; Astra round 1 PASS (no P1; P2: four ledger cases sample the report right after End Week and can read an unmounted report under a slow first load; two P3 notes). Required CI run 48919582911 **failed**: smoke 502/504, `household.spec.ts:23` at 1280 and 1600 px, `character-life-navigation.helpers.ts:377` heading "Needs and services" not found.
2. **Cause:** the shared helper `expectReport()` collects the closed letters to open right after End Week. On the slower CI runner the lazy report has not mounted yet, so no letter is opened; the later heading checks inside the closed letters then fail. The game is correct; the test samples too early. Same class as Astra's P2. `expectReport()` is used in 24 e2e files, so the fix belongs in the helper.
3. **Scope: 12 paths.** Adds `tests/e2e/character-life-navigation.helpers.ts`.
   - Helper: in `expectReport()`, wait for the existing report heading (`/^Week .* report$/`) to be visible **before** collecting the closed letters. No assertion removed, changed or loosened; no timeout added.
   - `ledger.spec.ts` (already in scope): before the letter/stamp sampling after End Week (lines 82–85), wait for the report heading; before the two zero-count checks of the empty report (lines 67–68), wait for the existing empty-state text "No resolved week yet". Every content, order and state assertion stays byte-identical.
   - No product change.
4. **Re-verification:** Builder runs build, the affected suites, typecheck, unit, gates 1–7 and full `CI=1` smoke (504) at the new head and pushes; required CI must pass; Claude Tester re-runs; Astra round 2 on the delta.

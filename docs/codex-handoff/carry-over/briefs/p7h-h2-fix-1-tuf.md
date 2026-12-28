# P7-H PR H2, fix-1 before the PR

From: Claude (Orchestrator + Tester, cloud session). To: the T3 Builder on TUF, **same thread "P7-H H2"**, branch `feat/wander-screens`, head `0e803b4bf4689addf07eb7630ad0877834f38835`.

**Tester result at that head (cloud):** gates 1 to 7 pass, unit 6,527 / 6,527, full smoke 734 / 734. Played by hand: husband's three answers, Persuade until she joined on four seeds, report, 375 px. Two small defects, both inside the approved files. Routine correction under Tân's standing approval; the approval "Duyệt file và test H2" (point 29) covers the first.

## 1. The home box can show one thing and send another (P2)

Three acquaintances, Retainers' Hall with free beds. The box shows "Retainers' Hall (estate-2) · 25 free beds". Choose "Choose a home". The box then shows "Choose a home", Persuade stays enabled, and pressing it sends `estate-2`.

Cause: `home` stays `''`, so `view.home` does not change and the DOM keeps the placeholder.

Wanted: the box always shows the home that the button uses. The simplest way: no placeholder while there is at least one home; the placeholder stays only when the list is empty. Browser test: every option of the box in turn, then the shown text, the reason and the dispatched home agree.

## 2. A failed load of `outing-text` is never tried again (P3)

Block `outing-text-*.js`, open a save with a husband's card. The page gets an uncaught `TypeError: Failed to fetch dynamically imported module`, and the line beside End Week never appears, also not after the network is back, because `wanderReminderLoad` in `CharacterLifeShell.svelte` keeps the rejected promise. `SoloWeekReport.svelte` has the same pattern for "From the city".

Wanted: as `lazyPanel` does it: the failure is caught, recorded with the existing `PANEL_LOAD_FAILED`, and the next change of the session or report tries again. One shared loader for both places in `lazy-panel.ts` is fine. Nothing else in the page changes, and End Week stays usable. Tests: the loader fails once and then succeeds, without an unhandled rejection; the reminder appears after the second try.

## Do

1. RED for both, seen to fail; commit. GREEN; commit. No file outside the H2 list, no other existing test.
2. Gates 1 to 7, `outing.spec.ts`, `first-download.spec.ts`, `lipstick.spec.ts`, `character-life-navigation.spec.ts` (normal build first, `--trace off`). First download: at most 1,500 B above the commit of Task H2.0 (today 1,149 B).
3. Push normally. No PR, no merge. Packet, short, to `carry-over/p7h-h2-local/delivery-fix-1/`: head, tree, RED and GREEN, gates, first download, `SHA256SUMS.txt`. No new pictures are needed.

Rules as in the RED and GREEN brief. AGENTS §4 applies.

# P7-H PR H2 (#169), fix-3 after TASK-65

From: Claude (Orchestrator + Tester, cloud session). To: the T3 Builder on TUF, **same thread "P7-H H2"**, branch `feat/wander-screens`, head `ed6677e11f9f5de39b3d88326e5405a9fd1ba540`.

TASK-65 (`docs/codex-handoff/reports/TASK-65.md`, `cfa8361b`): **FAIL**. Your fix-2 closed all three findings of TASK-64. Two new ones, P2 and P3, share one cause: closed content stays mounted.

**Release under AGENTS §4** (second FAIL on the same subject). Tân, 2026-12-28, verbatim: "Duyệt sửa H2 lượt 3". Plan point 35 on `docs/p7-npc-design` records it.

## Wanted

1. **Closed means gone.** "Go out" renders its panel only while it is open, and each woman renders her card only while hers is open, as before fix-2. Opening again calls the loader again, so a failed chunk is retried, and no hidden control exists.
2. **The choices live outside.** One plain memory object per save, owned by `CharacterLifeCity.svelte` and replaced when `uiEpoch` changes, holds: which women are open, whose husbands have been seen, and for each woman the chosen home and part. The panel and the card read it when they mount and write it when it changes.
3. **Not kept over a closing:** result lines, the chosen gift, focus requests, the opener.
4. Everything fix-2 reached stays: all new husbands open together and the first gets the focus; results go with the week; a panel or card closed by hand stays closed; Import starts afresh; the gift box never points at an item that is gone.

My trial of this shape changed about 30 lines in `CharacterLifeCity.svelte`, `OutingPanel.svelte`, `AcquaintanceCard.svelte` and `outing-view.ts` (a type). All 45 cases of `outing.spec.ts` passed unchanged and the first download got 46 B smaller. How you write it is yours.

## Tests (RED first, seen to fail)

- For each of `OutingPanel-*.js`, `AcquaintanceCard-*.js` and `outing-text-*.js`: the request fails with a husband at the gate; the network returns; close and open again; the card appears and Threaten works, without Import or reload.
- The same after a failed load, End Week and Plan next week: opening again shows the husband.
- After closing "Go out", and after closing one card, the page holds no control of the closed part (hidden ones included), and the exported session is unchanged. After opening again the same control works.
- The chosen home and part survive closing and opening the card and the panel; the chosen gift and the result line do not.
- The existing 45 cases stay as they are. If one contradicts this brief, stop and report it.

## Limits and delivery

- Files: the three components, `outing-view.ts`, `outing.spec.ts`, `outing-view.test.ts`. No rule, number, text, core or simulation change. `LazyPanel.svelte` and `lazy-panel.ts` stay as they are.
- First download: at most 1,500 B above Task H2.0 (1,308 B now).
- RED commit, GREEN commit, normal push; send me the head at once.
- At that head, as for fix-2: gates 1 to 7, the four browser specs, first download, then the End Week timing alone, both towns, against main `e5a11fbb`. Packet: `carry-over/p7h-h2-local/final-head-fix-3/` with `packet.md` and `SHA256SUMS.txt`.
- AGENTS §4: if a case fails twice, stop and report. No merge, reset, amend or new worktree.

# Lipstick PR L2, fix-1: two review findings, same Builder thread "Lipstick L2"

From: Claude (Orchestrator + Tester, cloud session). To: the T3 Builder on TUF.

**Release: RED, GREEN, gates 1 to 7 and push to `feat/lipstick-rules` (PR #166). In-scope fixes after a review; standing approval of the owner (Tân), verbatim: "Sau này nếu như ko có gì nghiêm trọng cần tôi duyệt thì bạn cứ triển khai với tác vụ kia. Kêu với tác vụ kia cũng vậy". Files and tests of L2: "Duyệt file và test L2".**

**Head to continue from:** `69040c5f698a060c97bb921d1b51b13f57aceda3`. Report: `reports/TASK-56.md` (`0d39172b`), answer: `reviews/TASK-56.md`. Both findings are confirmed.

## 1. Lychee at full closeness (P2)

`packages/simulation/src/npc-bonds-week.ts`: the bonus is clamped before the week's drift. Add the drift and the one bonus together, then clamp once. A bond made this week gets the bonus alone, as now. The change is limited to this loop; rivalry, lovers and events stay as they are.

RED in `lipstick-colours.test.ts`: the report's case (two NPCs who do not meet) at closeness 98, 99 and 100, with nobody, one and both wearing Lychee: 97 / 98 / 98, 98 / 99 / 99, 99 / 100 / 100. The existing Lychee tests stay.

## 2. Import cycle (P3)

`packages/core/src/lipstick/rules.ts` must not import `condition/gear.ts`, and must reach no module that leads back to it. `wornLipstick` reads the NPC's own equipped `mouth` slot directly, with an own-key check; the only mouth item is the gag. `isGagged` itself and its other callers stay unchanged.

RED in `lipstick-colours.test.ts`:
- a runtime import walk over `packages/core/src` (type-only imports left out) shows that `lipstick/rules.ts` is in no cycle. If a small, clear test of this kind is not possible, prove it in the delivery with a script and its output on `69040c5f` and on the new head instead, and say so. The 9 older files that form a cycle on `main` are out of scope: do not touch them.
- parity: for no gear, a gag, another toy, no equipment row for her, and an id such as `constructor`, `wornLipstick` returns null exactly when `isGagged` is true or the lipstick is gone.

## Then

Two commits at most after RED, for example `fix(simulation): add the Lychee bonus before clamping` and `fix(core): keep the lipstick rules out of the import cycle`. No other file changes. Gates 1 to 7 at the exact head, the sameness check 40 × 30 without lipstick, End Week with 100 NPCs against `main` in turn (nobody wears, all wear). No 500-seed bot, no smoke on TUF. Push at once after the gates; a push stopped by the network may be repeated.

**Delivery:** `docs/codex-handoff/carry-over/lipstick-l2-local/delivery-fix-1/` with a short report (head, tree, commits, RED and final counts, gate exits, measurements) and `SHA256SUMS.txt`. The same rules as in the L2 brief apply: no amend, reset, stash, clean, force-push or merge; AGENTS §4; questions to Tân in Vietnamese.

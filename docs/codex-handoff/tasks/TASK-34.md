# TASK-34 · review · PR #159 · P7-DESC D5, body map, descriptions, badges, shop card, Casual notice (ui, core text, simulation view)

- **Kind:** review. This is the official independent G4 review under protocol v1.6. A review task never authorises a merge.
- **PR:** https://github.com/tanntran2000/Build-Settlement/pull/159, branch `feat/p7desc-d5`.
- **Commit to inspect:** `bce10e6dbb77e3893feb7c399ecb62361588b2f3`, tree `4795dfc9ebfd1419c7c0d7b9863bf9f67126c92d`. This is the PR head: one commit on `main`, 33 paths, +843 / −140.
- **Base:** `main` `89fe94f86ff8a074f2e4f21164c1aca559af3141`.
- **Binding documents:**
  - plan `docs/superpowers/plans/2026-12-22-p7desc-body-outfits.md` at `e9cb1c7c` on `docs/p7-npc-design`: Tasks D5.1 to D5.3, Correction 7, Correction 2.6 (figure sizes), Correction 6.4 (Herbs refusal beside the button), Review Focus, Global Constraints;
  - spec `docs/superpowers/specs/2026-12-22-p7desc-body-outfits-design.md` v0.2, same branch: §5, §6, §12 and §13. Where they differ, the plan wins;
  - the release `carry-over/briefs/p7desc-d5-tuf.md` at `410a564f`, with its Step 0 table.
- **Thread:** a new Codex Cloud thread for this PR (one thread per PR).
- **Time budget:** 30 min.
- **Output:** `docs/codex-handoff/reports/TASK-34.md`.

## Context

All NPCs are adult women (18+). Texts describe condition only: no act, nothing graphic, nothing youth-coded. **Disclosure:** Claude (Orchestrator) wrote the product code AND the tests; the Builder checked them, added three tests (D5_T10, D5_T11, D5_E10) and committed. So this review is the only independent look at either. Please do not treat the released tests as proof by themselves.

Results at this head: Tester gates 7/7, unit 5,387; full cloud smoke 632; first download 220,057 B (limit 250,000 B). One card with five care buttons costs about 31 ms to compute with 19 NPCs (cloud, Node).

Owner decisions (Tân), verbatim: "Duyệt spec v0.2"; "Duyệt plan, giao D1"; "Duyệt thêm 3 file" (`TileManagement.svelte`, `items-view.ts`, `character-life-observation.ts`).

## Checks

1. **Scope.** Only the plan's D5 list, the three added files and the Step 0 tests. No rule, number, save key, ruleset, dependency, CI, timeout or threshold change.
2. **Texts.** Read every text in `npc-descriptions.json`: spec §12, 1 to 2 sentences (one more for marks), grammar after each slot is filled, no graphic or youth-coded word. Does any text state something untrue for some state, for example about clothes, build or skin?
3. **What she wears.** `wornOutfitPhrase` over every mix of set, top, bottom, shoes, rags and nothing, against `npcOutfit`. The Player's own text and the character creation preview must not change.
4. **Figure.** `figureSize` at the edges of Correction 2.6, and without measurements.
5. **Body map.** Hover, click, second click, Enter, Escape, Tab, touch, and moving between them: one card at most, focus never lost, the card survives a care action, nothing stale after a week ends or another NPC is chosen. The details page returns to the right dot.
6. **Care buttons.** Every refusal reason equals the command's own message. Two Hospitals, one without Herbs. A pending refusal, the last item used, not enough Money, a report still open. Is the cost of asking the game acceptable with 100 NPCs?
7. **Hidden information.** Does a card, a badge, the shop card or a description reveal something that the game hides from the Player elsewhere (secrets, undiscovered partners)?
8. **Casual notice.** Ruleset 14 to 18, from the title screen, from a file during a game, from local storage and from the legacy copy. Once per opened old save, never for a current one, and no stored byte changes.
9. **Shop card and weekly line.** Level edges 24/25, 49/50 and 74/75, scent without clothes, and the weekly line against `outfitWeek`.
10. **Changed tests.** Go through the Step 0 table: is each change caused by an approved rule, and did any assertion get weaker? The E4b grid tests lost some checks on the cards; are they all checked elsewhere?
11. **Accessibility and size.** Names, roles, focus rings, 44 px targets, 320 px width. The description data must stay out of the first download.

The review is read-only on code. You may run unit tests, typecheck, lint and build in the cloud; do not run the full smoke or the 500-seed guard bot. Report P1/P2/P3 findings with `file:line`, reproduction and fix. The last line is `VERDICT: PASS` or `VERDICT: FAIL`.

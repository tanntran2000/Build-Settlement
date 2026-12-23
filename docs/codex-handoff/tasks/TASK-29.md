# TASK-29 · review · PR #157 · P7-DESC D3, outfits, exposure, scent, basic set (core, simulation, ui)

- **Kind:** review. This is the official independent G4 review under protocol v1.6. A review task never authorises a merge.
- **PR:** https://github.com/tanntran2000/Build-Settlement/pull/157, branch `feat/p7desc-d3`.
- **Commit to inspect:** `05352b2b1365ad6ae1a0426a5416c96447a9879c`, tree `8ca5866e667464f442f28464d43aa5975064affd`. This is the PR head: one commit on `main`, 46 paths, +1,210 / −139 (16 product paths; 523 added lines are item and recipe data).
- **Base:** `main` `9b821f2b10ff5bc981df5609d19ffb99906e62fa`.
- **Binding documents:**
  - plan `docs/superpowers/plans/2026-12-22-p7desc-body-outfits.md` at `995e5622` on `docs/p7-npc-design`: Tasks D3.1 to D3.4, Decisions 1, 9 and 10 (`SET_BASIC` only), Review Focus, Global Constraints;
  - spec `docs/superpowers/specs/2026-12-22-p7desc-body-outfits-design.md` v0.2, same branch: §6, §7 and §8. Where they differ, the plan wins;
  - the release `carry-over/briefs/p7desc-d3-tuf.md` at `3288b078`, with its Step 0 table and the nine rules the plan leaves open.
- **Thread:** a new Codex Cloud thread for PR #157 (one thread per PR).
- **Time budget:** 30 min.
- **Output:** `docs/codex-handoff/reports/TASK-29.md`.

## Context

All NPCs are adult women (18+). Mechanics only, nothing graphic. **Disclosure:** Claude (Orchestrator) wrote the product code AND the tests this time; the Builder committed both unchanged. So this review is the only independent look at either. Please do not treat the released tests as proof by themselves: a wrong reading of the plan would be in the code and in its test alike.

Results at this head or tree: Tester gates 7/7, unit 5,287; full cloud smoke 614; guard bot 1,000 runs, 1,106,075 steps, 0 failures.

Owner decisions (Tân), verbatim: "Duyệt spec v0.2"; "Duyệt plan, giao D1"; "bộ cơ bản đc quyền tháo ra / Player đc toàn quyền tháo outfit của NPC".

## Checks

1. **Scope.** Only the plan's D3 allowlist and the Step 0 tests. Nothing of D4 or D5: no care items, surgery, sale value, body map or one-time notice. No save key, ruleset, dependency, CI, timeout or threshold change.
2. **Catalog.** Compare every one of the 21 NPC sets (18 work, 3 lewd) and 9 casual pieces, and the 12 recipes, with your own table made from Decision 9. The old ids, prices, slots and recipes stay. Each malformed outfit is refused with a clear path.
3. **Work groups.** The set bonus counts only at a post of its group, at every caller: weekly production, workshop, managers, training or any other reader of skills. Look for a caller that passes no post, or the wrong one.
4. **Exposure and scent.** Build your own truth table over set, top, bottom, rags, bra and panties, and over Mind, mean wear, permanent parts and a lewd set, and compare it with the code at every edge.
5. **`SET_BASIC`.** Every refusal leaves the state byte-identical. Planning phase, revision, pending refusal, unknown, dismissed, dead or let-go NPC. Can taking off and putting on be used for a gain inside one week?
6. **Weekly effects.** Every cell of spec §7.4, added once and clamped once, in the stated order against wear, harassment and straying. Lifelong loss once. The report names the right state, one row per NPC.
7. **Action effects.** Date beauty, consent bonuses and the +2 affection against your own calculation, for accepted, refused and forced acts, with and without roleplay.
8. **Determinism and saves.** No existing random stream gains, loses or moves a draw. The old replay pins read the old item pool through `fixtures/legacy-outfits.ts`: does that hide a change it should show? A v19 save with old items loads, plays and saves.
9. **Changed tests.** Go through the Step 0 table: is each change caused by an approved rule, and did any assertion, bound or rate get weaker?
10. **Balance.** Repeat D3.4 with your own script: at most 5 points at the Corruption of a new game (50). Claude measured 4.27 there, and 5.10 at Corruption 100. Is any outfit or basic-set choice always best, or a trap that the Player cannot see from the screen?

The review is read-only on code. You may run unit tests, typecheck, lint and build in the cloud; do not run the full smoke or the 500-seed guard bot. Report P1/P2/P3 findings with `file:line`, reproduction and fix. The last line is `VERDICT: PASS` or `VERDICT: FAIL`.

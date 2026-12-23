# TASK-31 · review · PR #158 · P7-DESC D4, ointments, perfume, surgery, sale value (core, simulation, ui)

- **Kind:** review. This is the official independent G4 review under protocol v1.6. A review task never authorises a merge.
- **PR:** https://github.com/tanntran2000/Build-Settlement/pull/158, branch `feat/p7desc-d4`.
- **Commit to inspect:** `1178bfef180ea08cff769d62b10ebd4f2aca35d5`, tree `673a6444a08356176082abdb60d4d208529118a3`. This is the PR head: one commit on `main`, 25 paths, +561 / −33.
- **Base:** `main` `238da0e74dd0e2854265969c37d5a853b8b60cd7`.
- **Binding documents:**
  - plan `docs/superpowers/plans/2026-12-22-p7desc-body-outfits.md` at `d9f5373d` on `docs/p7-npc-design`: Tasks D4.1 and D4.2, Decision 10, Correction 4, Review Focus, Global Constraints;
  - spec `docs/superpowers/specs/2026-12-22-p7desc-body-outfits-design.md` v0.2, same branch: §10 and §11. Where they differ, the plan wins;
  - the release `carry-over/briefs/p7desc-d4-tuf.md` at `b2fedd67` (corrected by `briefs/p7desc-d4-r1-tuf.md` and `briefs/p7desc-d4-r2-tuf.md`, with its Step 0 table.
- **Thread:** a new Codex Cloud thread for PR #158 (one thread per PR).
- **Time budget:** 30 min.
- **Output:** `docs/codex-handoff/reports/TASK-31.md`.

## Context

All NPCs are adult women (18+). Mechanics only, nothing graphic. **Disclosure:** Claude (Orchestrator) wrote the product code AND the tests; the Builder checked them, added three tests (D4_S06 twice, D4_S07) and committed. So this review is the only independent look at either. Please do not treat the released tests as proof by themselves: a wrong reading of the plan would be in the code and in its test alike.

Results at this head or tree: Tester gates 7/7, unit 5,356; full cloud smoke 615. The guard bot ran 1,000 random plays (1,133,595 steps) on the same product code with 0 failures, but **none of its 9,428 tries of `SURGERY` was accepted**, because a random city rarely has a staffed and supplied Hospital plus 20 Money. Please look at `SURGERY` with special care.

Owner decisions (Tân), verbatim: "Duyệt spec v0.2"; "Duyệt plan, giao D1"; "Tăng đẹp bộ Lewd" (lewd beauty 2 / 5 / 10).

## Checks

1. **Scope.** Only the plan's D4 allowlist and the Step 0 tests. No Body tab, treatment button or one-time notice of D5. No save key, ruleset, dependency, CI, timeout or threshold change.
2. **Catalog.** Prices, tiers, recipes and upgrades of the five items against Decision 10. No potion turns into an ointment or back. Do the new items appear anywhere they should not: Market offers, rewards, rival or random draws, the Player's potion use?
3. **Commands.** Every refusal of `BUY_CARE`, `APPLY_CARE` and `SURGERY` leaves the state byte-identical, in the documented order. Payloads with missing, extra or malformed fields. Planning phase, revision, dead, dismissed or let-go NPC, inherited property names as part or item id.
4. **Treatment.** Build your own table over wear 0 to 100, permanent or not, for the three ointments and surgery, and compare. Limits by part, by week, by NPC and by Hospital, also after a save and load.
5. **Surgery week.** She misses the post bonus and everyday harassment in that week only, for each kind of post (city post, workshop manager, special post). Does the forecast on screen match the result of End Week? What happens when she is sold, let go or dies in that week?
6. **Hospital capacity.** Building, upgrading, demolishing, losing staff or supplies between two operations of one week. Can the Player gain free operations?
7. **Sale value.** Your own calculation at every wear edge and scent. Rounded once. Perfume must not help the sale. Buying prices, offers, lots and rivals unchanged. Is there a profitable loop of buying, treating and selling?
8. **Determinism and saves.** No random stream gains, loses or moves a draw. An old save loads and plays.
9. **Changed tests.** Go through the Step 0 table: is each change caused by an approved rule, and did any assertion, bound or rate get weaker?
10. **Screen.** The Drug Store lists: names, prices, refusals in plain words, keyboard, 320 px width.

The review is read-only on code. You may run unit tests, typecheck, lint and build in the cloud; do not run the full smoke or the 500-seed guard bot. Report P1/P2/P3 findings with `file:line`, reproduction and fix. The last line is `VERDICT: PASS` or `VERDICT: FAIL`.

# TASK-27 · review · PR #156 · P7-DESC D2b, horny rule, silent straying, balance and speed (core, simulation)

- **Kind:** review. This is the official independent G4 review under protocol v1.6. A review task never authorises a merge.
- **PR:** https://github.com/tanntran2000/Build-Settlement/pull/156, branch `feat/p7desc-d2b-horny-rule`.
- **Commit to inspect:** `0c57d0d6a260e349d98b7c181cab8458d9656001`, tree `25dd764686b98c92cd3a2d01c8c05d6de9868425`. This is the PR head: two commits on `main`, 17 paths, +452 / −48 (8 product paths, +90 / −41).
- **Base:** `main` `3e628b3e88464cf55ec9478abfb1e091379ca79b`.
- **Binding documents:**
  - plan `docs/superpowers/plans/2026-12-22-p7desc-body-outfits.md` at `995e5622` on `docs/p7-npc-design`: Tasks D2.3 and D2.4, the Decisions they use (7 above all), Correction 3, Global Constraints;
  - spec `docs/superpowers/specs/2026-12-22-p7desc-body-outfits-design.md` v0.2, same branch: §9 and §15. Where they differ, the plan wins;
  - the releases `carry-over/briefs/p7desc-d2b-tuf.md` (`0862ca5b`), `p7desc-d2b-r1-tuf.md` (`0be91bda`), `p7desc-d2b-r2-tuf.md` (`b4f2f27e`) and `p7desc-d2b-r2a-tuf.md` (`f2f701ef`).
- **Thread:** a new Codex Cloud thread for PR #156 (one thread per PR).
- **Time budget:** 30 min.
- **Output:** `docs/codex-handoff/reports/TASK-27.md`.

## Context

All NPCs are adult women (18+). Mechanics only. **Disclosure:** Claude (Orchestrator) wrote the product code as a trial patch; the Builder reviewed it and committed it unchanged. The Builder wrote the tests; Claude corrected six defects in them, added one test (stray before harassment) and made one test faster. So this review is the first independent look at the product design. Please do not treat the released tests as proof by themselves.

Builder results at this head: gates 7/7, unit 5,148, smoke 613, End Week median 28.5 ms with 100 NPCs. Claude's Tester run and the 500-seed guard bot at the same tree are running in the cloud.

Owner decisions (Tân), verbatim: "Duyệt plan, giao D1"; "Ok theo A đi" (Correction 3); "Tự đi tìm đàn ông: Ko cần có cảnh báo nhưng sẽ biểu thị trên lịch sử".

## Checks

1. **Scope.** Exactly the 17 released paths. Nothing of D3 to D5. No data, save key, ruleset, command, dependency, CI, timeout or threshold change.
2. **Refactor of the Encounter outcome.** With your own trace, base against head: a planned Encounter gives the same state, report, draw order and draw count, for Light and Dark, with and without the extra act, shared and cheating, new and full regulars, and with the weekly Corruption cap reached.
3. **Straying.** Chance by neglected week against your own table; all exclusions (Mansion, Let her go, resolved Encounter; a stopped or cancelled one does not exclude); four draws whether it happens or not; one act, load 2, right part, lane, History entry and counters; nothing in reports, confrontations, discoveries or absence. An event and warning already planned for next week stay.
4. **Requests.** Order loyal, asks, normal, with the old score and id order inside a band; at most 3; open notices, locked and let-go NPCs skipped; intent and `intent:` draws unchanged. What happens to an ignored request of a loyal NPC over many weeks?
5. **Protection above 80.** Read before the weekly tier loss; an unapproved Encounter becomes a harassment by the same lane; five draws; an allowed lane still allows it; an Encounter planned earlier still resolves. Look at the grid defaults and at a lane that appears between planning and resolution.
6. **Gate and clearing.** `onRoute`, the saved-state check and the guard-bot oracle agree for `strayed` at every bond, never in the Mansion. Clearing needs every lane below 25 and completed attention. No command, move, dismissal or Let her go may leave a state that the validator refuses. Check save and load at each step.
7. **Affection floor.** The weekly tier loss never raises affection, for strayed NPCs and for bonds at, above and below the gate.
8. **State safety.** No write into the input session, also through shared `body` or `condition` objects. Counter overflow aborts the whole command.
9. **Play.** Over a long seeded run with your own script, with a caring, an average and a neglectful Player: how often do NPCs stray, do they recover, does city Corruption run away through Dark strays, and does any NPC get stuck in a state the Player cannot leave?
10. **Test integrity.** N005 and N019 follow the approved rule. The balance test runs the real rule. No check is vacuous.

The review is read-only on code. You may run unit tests, typecheck, lint and build in the cloud; do not run the full smoke or the 500-seed guard bot. Report P1/P2/P3 findings with `file:line`, reproduction and fix. The last line is `VERDICT: PASS` or `VERDICT: FAIL`.

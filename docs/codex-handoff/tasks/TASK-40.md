# TASK-40 · review · PR #161 · P6-C C2, weekly rules of worn items (core, simulation)

- **Kind:** review. This is the official independent G4 review under protocol v1.6. A review task never authorises a merge.
- **PR:** https://github.com/tanntran2000/Build-Settlement/pull/161, branch `feat/p6c-c2`.
- **Commit to inspect:** `531be7584f855c38418598f672630e1fe44fcd92`, tree `709d595c5b3f08ce76ab44be87d27d1b1488d754`. This is the PR head: two commits on `main`, ten product paths, +154 / −25.
- **Base:** `main` `c19d4a1889cac0bcc6ce1a8e4c21889c3ec77004`.
- **Binding documents:**
  - plan `docs/superpowers/plans/2026-12-24-p6c-adult-items.md` at `287ff483` on `docs/p7-npc-design`: Tasks C2.1 to C2.3, Decisions 3, 4, 7, 8 and 9, Review Focus 1 and 5, Global Constraints, Corrections 1 to 4;
  - spec `docs/superpowers/specs/2026-12-24-p6c-adult-items-design.md`, same branch: §5 and §6. Where they differ, the plan wins;
  - the release `carry-over/briefs/p6c-c2-tuf.md` (reasons for changed tests).
- **Thread:** a new Codex Cloud thread for this PR (one thread per PR).
- **Time budget:** 30 min.
- **Output:** `docs/codex-handoff/reports/TASK-40.md`.

## Context

All NPCs are adult women (18+). This PR holds weekly numbers and short, non-graphic lines: no shop, no command, no screen. **Disclosure:** Claude (Orchestrator) wrote the product code AND the tests; the Builder checked and committed them. So this review is the only independent look at either. Please do not treat the released tests as proof by themselves.

Results at this head: Tester gates 7/7, unit 5,576; full cloud smoke 635 of 635; Builder gates 7/7 on Windows; first download 226,338 B. Guard bot 500 seeds: 1,000 runs, 0 failures; again with pieces given to NPCs every week: 1,000 runs, 0 failures.

Known and accepted: the new items cannot be obtained before C3; the Lust Book and `potion` lines come with C3 (Correction 3, point 7); the standalone `executeWorldNpcCityCommand` End Week is a separate later task (TASK-38, TASK-39).

Owner decisions (Tân), verbatim: "Duyệt spec P6-C"; "Duyệt plan, làm C1"; "Duyệt thêm 1 file" (`household-week.ts`); "Tăng tốc ở đầu C3" (End Week).

## Checks

1. **Scope.** Only the plan's C2 list and `household-week.ts`, and tests with a named reason. No dependency, CI, timeout or threshold change.
2. **Numbers.** `condition/gear.ts` against spec §5 and §6: rounding for a Dark and another NPC, the cap of 8, Mind exactly 39, 40, 59 and 60, the week in which a piercing grows, Stress caps, the gag at each post of every work group, the order of clamps.
3. **Weeks in a row.** Take off and on, swap for another piece of the same kind, move a piece to another NPC, sale, release, crime, a save in the middle of the week, an upgraded save with a record but no piece. Can a count survive a full week without the piece, or be lost without one?
4. **Taking off (LAW-04).** Inventory and storage free, one place left, both full, several pieces at once. No item lost, doubled or given a new id; owners and pieces keep a valid order; two NPCs who take off in one week compete for the last place in a fixed order.
5. **Shared data.** `returnItems` now copies lists instead of cloning. Can any caller (sale, release, crime, care) change the input state, or keep a list that two states share and later write to?
6. **Long wear.** Never above 74 by an item, never a step towards permanent, no rest while worn, people's use counted as before, each slot on its own part.
7. **Lust and pheromone.** Drift never below her base, no drift in a week with stimulation, +1 once a week, the rise measured against `lustOpen`, exactly two opened weeks, renewal while it still runs, the scent order.
8. **Random streams (LAW-03).** Without any new item, the head and `main` give the same game except for Lust drift and pheromone. New rolls use only the salts `takeoff`, `bored` and `pheromone`. One NPC's gear never changes another NPC's rolls.
9. **Gag.** Every way to start a Talk or an Intimacy with the mouth: action, pending answer with force and with accept, her request, the extra act that the game draws itself. Is an accepted pending refusal still possible, so that nothing is stuck?
10. **Boredom is off.** No path gives its effects or draws its roll while the switch is false.
11. **Bot check.** Does `checkGear` really catch a wrong record, or does it copy the product logic?
12. **Budgets.** End Week with 100 NPCs and 14 pieces each: 44 to 45 ms on TUF, 45 to 58 ms in the shared cloud, where `main` has 45 to 52 ms. The owner decided on this (Correction 4), so the number is not a finding by itself; a needless cost that this PR adds is one. First download below 250,000 B gzip.

The review is read-only on code. You may run unit tests, typecheck, lint and build in the cloud; do not run the full smoke or the 500-seed guard bot. Report P1/P2/P3 findings with `file:line`, reproduction and fix. The last line is `VERDICT: PASS` or `VERDICT: FAIL`.

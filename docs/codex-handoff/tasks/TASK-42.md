# TASK-42 · review · PR #162 · P6-C C3, Drug Store, potions, books and condoms (core, simulation)

- **Kind:** review. This is the official independent G4 review under protocol v1.6. A review task never authorises a merge.
- **PR:** https://github.com/tanntran2000/Build-Settlement/pull/162, branch `feat/p6c-c3`.
- **Commit to inspect:** `3557d60a5d36a8edce3823d46c26b86d5dfb43a0`, tree `8f316e4940b6428bf0fd767eb54cfc5c26dce5c7`. This is the PR head: two commits on `main`, 19 product files, +786 / −103 (444 lines are recipe rows).
- **Base:** `main` `560dc75337c1ee9612b3f0593b41c92fa31bdf20`.
- **Binding documents:**
  - plan `docs/superpowers/plans/2026-12-24-p6c-adult-items.md` at `240c8342` on `docs/p7-npc-design`: Tasks C3.0 (Correction 4) to C3.3, Decisions 1 to 9, Review Focus 2, 3 and 4, Global Constraints, Corrections 1 to 5;
  - spec `docs/superpowers/specs/2026-12-24-p6c-adult-items-design.md`, same branch. Where they differ, the plan wins;
  - the release `carry-over/briefs/p6c-c3-tuf.md`.
- **Thread:** a new Codex Cloud thread for this PR (one thread per PR).
- **Time budget:** 30 min.
- **Output:** `docs/codex-handoff/reports/TASK-42.md`.

## Context

All NPCs are adult women (18+). This PR holds rules, numbers and short, non-graphic lines; the new screens come in C4. **Disclosure:** Claude (Orchestrator) wrote the product code AND the tests; the Builder checked and committed them. So this review is the only independent look at either. Please do not treat the released tests as proof by themselves.

Results at this head: Tester gates 7/7, unit 5,702; full cloud smoke 635 of 635; Builder gates 7/7 on Windows; first download 229,342 B. On the same tree: guard bot 200 runs, 233,281 commands, 0 failures; a bot that gives goods every week 240 runs, 5,121 gifts, 0 failures. The 500-seed run is in progress at this head.

Known and accepted (Correction 5, point 9): the text "Select an item in storage." and the group name "Brew" at the Smithy stay until C4. The standalone `executeWorldNpcCityCommand` End Week and the extra storage week for an NPC who leaves (`settleDepartingEquipment`) are separate later tasks.

Owner decisions (Tân), verbatim: "Duyệt spec P6-C"; "Duyệt plan, làm C1"; "Tăng tốc ở đầu C3"; "Duyệt file và test C3" (three extra product files, twelve existing test files).

## Checks

1. **Scope.** Only the plan's C3 list and the three files of Correction 5; each changed existing assertion has its rule in the table of point 10. No dependency, CI, timeout or threshold change.
2. **Speed-up.** `hasWeeklyKeys` accepts and refuses exactly what it did on `main`, for every caller: symbols, getters, hidden keys, null prototypes, proxies, repeated key names. The ordered form equals the old second walk. The two sets in `trial/items.ts` change no answer.
3. **All or nothing (LAW-04).** `BUY_DRUG`, `BUY_SHELF`, `GIVE_ITEM`, `NPC_ACTION`, `ANSWER_REFUSAL` and `ANSWER_NOTICE`: a refused or failing command never changes the input state, not even a shared list or nested record; Money, items and materials are never negative, lost or doubled; every limit of the inventory, the consumables and 999 of a material holds.
4. **Input.** Wrong types, extra keys, own keys such as `__proto__` or `constructor`, a good that is not for sale, a wrong or fractional shelf index, a shop that is off, unstaffed or without herbs, a stale revision, the wrong phase, a fallen city.
5. **Buttons.** `careAvailability` and `giftAvailability` give the command's own refusal in every case, copy nothing, and change nothing.
6. **Potions.** The numbers of Decision 3 and their clamps. Love: what is added, what is taken back after a fight, a gift, a date, a save and a load in the same week; the lifelong question; wages and every reader of affection in End Week. Berserker: exactly two closed weeks at every place that reads combat, the +10 before the item bonus, Stress and line once. Mindbreak and who may refuse it.
7. **Books.** One a week. **Found by the Orchestrator after the push, not fixed yet:** the line in her recent history is the only sign of the Lust Book, and that list keeps 20 lines. About 20 changes of her post in the same week push the line out, and her Lust then falls by 1 at End Week. It loses nothing else. Please rate it, look for any easier way to the same loss, and name the smallest fix without a new state key. It will be fixed together with your findings, or in C4 when there are none.
8. **Condoms.** Every way to an act: success, forced, accepted refusal, her request, the extra act that the game draws itself, the brothel venue. An item id reused, sold or destroyed while a refusal is open. A save with an open refusal and a condom (persistence).
9. **Steel and random streams (LAW-03).** No other find, market or shelf changes against `main` for the same seed. One roll for each Mine with a working NPC.
10. **Recipes.** The rows against spec §9 and Decision 2; no profit from making and selling; workshops, fees, at most one finished item as input.
11. **Boredom on.** A Dark NPC in every kind of clothes and underwear; nothing for the others.
12. **Bot check.** Do the new bot commands reach the new rules, and does no product logic check itself?
13. **Budgets.** End Week with 100 NPCs and 14 pieces each below 50 ms (cloud 37.5 to 44.0 ms, TUF 35.3 and 35.1 ms). First download below 250,000 B gzip.

The review is read-only on code. You may run unit tests, typecheck, lint and build in the cloud; do not run the full smoke or the 500-seed guard bot. Report P1/P2/P3 findings with `file:line`, reproduction and fix. The last line is `VERDICT: PASS` or `VERDICT: FAIL`.

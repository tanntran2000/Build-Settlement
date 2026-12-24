# TASK-37 · review · PR #160 · P6-C C1, new items, NPC gear state and ruleset 20 (core, persistence, simulation, ui)

- **Kind:** review. This is the official independent G4 review under protocol v1.6. A review task never authorises a merge.
- **PR:** https://github.com/tanntran2000/Build-Settlement/pull/160, branch `feat/p6c-c1`.
- **Commit to inspect:** `dc59bc2e7ab82c5f52279f54d91aefca8d9a5d75`, tree `bd664c60f6efc1bdd73b5175298b494fd3cde7e1`. This is the PR head: three commits on `main`, 26 product paths, 1,353 added and 273 removed lines without fixtures.
- **Base:** `main` `e83a1512ce24fe08d85aaab5c0a4754d6d46a748`.
- **Binding documents:**
  - plan `docs/superpowers/plans/2026-12-24-p6c-adult-items.md` at `28615c53` on `docs/p7-npc-design`: Tasks C1.1 and C1.2, Decisions 1 to 6, Review Focus 4, Global Constraints, Correction 1;
  - spec `docs/superpowers/specs/2026-12-24-p6c-adult-items-design.md`, same branch: §3, §5, §9, §11 and §13. Where they differ, the plan wins;
  - the releases `carry-over/briefs/p6c-c1-tuf.md`, `p6c-c1-r1-tuf.md` (twelve reasons for changed tests) and `p6c-c1-r2-tuf.md` (load time).
- **Thread:** a new Codex Cloud thread for this PR (one thread per PR).
- **Time budget:** 30 min.
- **Output:** `docs/codex-handoff/reports/TASK-37.md`.

## Context

All NPCs are adult women (18+). This PR holds item names, numbers and empty state only: no weekly effect, no shop, no command, no text about an act. **Disclosure:** Claude (Orchestrator) wrote the product code AND the tests; the Builder checked and committed them. So this review is the only independent look at either. Please do not treat the released tests as proof by themselves.

Results at this head: Tester gates 7/7, unit 5,515; full cloud smoke 635 of 635; Builder gates 7/7 on Windows; first download 224,646 B (limit 250,000 B); the 100-NPC save with maximal state is 712,379 B. RED was 428 failed of 5,477 on TUF.

Owner decisions (Tân), verbatim: "Duyệt spec P6-C"; "Duyệt plan, làm C1"; "Giữ một PR C1" (size above about 1,500 lines).

## Checks

1. **Scope.** Only the plan's C1 list and tests with one of the twelve reasons. No dependency, CI, timeout or threshold change.
2. **Data.** The 33 definitions against the table of Decision 1, the numbers against Decision 3, fees and brew list against Decision 2. Does the validator refuse each broken form, and does it still accept every old recipe rule?
3. **Not obtainable.** Can any new item reach a Player in C1: Town Market, weekly find, Legendary reward, Mine or Herb Garden drops, recipes, sale, an imported save? Correction 1 defers the recipe rows.
4. **Random streams (LAW-03).** Same seed on `main` and on the head: Town Market, weekly finds, drops, world and NPC generation are equal. The shelf uses only its own stream.
5. **Shelf.** Drawn for the right week in a new game, at End Week and in an upgrade of any old version. The same seed and week always give the same shelf. A stored shelf that could never be drawn is refused.
6. **Upgrade (LAW-06).** Rulesets 14 to 19, from file, local storage and records, with report open, mid-week, with full storage. `upgrade-v18.ts` now finishes through v19: is any old shape accepted or refused differently than on `main`? A failed upgrade leaves the source unchanged.
7. **Invariants (LAW-04).** `isNpcCondition` and `isItemsState` for every new field. Compare `gear` with what she wears: can a valid save hold a state that later code cannot trust?
8. **Returned gear.** `returnItems` with free inventory, exactly full, one place left in each, and both full, for sale, release, crime and death. All or nothing, no item lost or doubled, no id reused.
9. **Load time change** (`session-records.ts`, commit `dc59bc2e`). The list is checked once, and row by row only when refused. Is there an input that the old code refused and the new code accepts, or one that names another row? Is the source row list left unchanged?
10. **Projected digests.** `npc-figure`, `craft-week-replay` and `p7e-e2-path-diff` remove the new keys before hashing. Do they remove anything else?
11. **Budgets.** 100-NPC save below 1,048,576 B, End Week median below 50 ms, first download below 250,000 B gzip.

The review is read-only on code. You may run unit tests, typecheck, lint and build in the cloud; do not run the full smoke or the 500-seed guard bot. Report P1/P2/P3 findings with `file:line`, reproduction and fix. The last line is `VERDICT: PASS` or `VERDICT: FAIL`.

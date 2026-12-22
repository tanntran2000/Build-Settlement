# TASK-26 · review · PR #155 · P7-DESC D2a, weekly body wear, marks and everyday harassment (core, simulation, one report row)

- **Kind:** review. This is the official independent G4 review under protocol v1.6. A review task never authorises a merge.
- **PR:** https://github.com/tanntran2000/Build-Settlement/pull/155, branch `feat/p7desc-d2a-body-week`.
- **Commit to inspect:** `27186bccb1d64e316f77042e32812d4b7ce4a89d`, tree `e5a63e957b246ab799d275efb9ba880e2c94ac76`. This is the PR head: one commit on `main`, 14 paths, +526 / −28.
- **Base:** `main` `0f302a91df67a86387c4622d06b5c8dcf6055d7c`.
- **Binding documents:**
  - plan `docs/superpowers/plans/2026-12-22-p7desc-body-outfits.md` at `995e5622` on `docs/p7-npc-design`: Tasks D2.1 and D2.2, Decisions 1, 4, 5, 6 and 8, Correction 3, Global Constraints;
  - spec `docs/superpowers/specs/2026-12-22-p7desc-body-outfits-design.md` v0.2, same branch: §5.3 to §5.5, §8, §15. Where they differ, the plan wins;
  - the releases `carry-over/briefs/p7desc-d2a-tuf.md` (`a3152db8`) and `p7desc-d2a-r1-tuf.md` (`7051af8c`).
- **Thread:** a new Codex Cloud thread for PR #155 (one thread per PR).
- **Time budget:** 30 min.
- **Output:** `docs/codex-handoff/reports/TASK-26.md`.

## Context

All NPCs are adult women (18+). Mechanics only. **Disclosure:** Claude (Orchestrator) wrote the product code as a trial patch; the Builder reviewed it and committed it unchanged. The Builder wrote the tests; Claude repaired four fixtures in them. So this review is the first independent look at the product design. Please do not treat the released tests as proof by themselves.

Claude's Tester run at this head: gates 1–7 exit 0, unit 5,111, architecture 154; the full cloud smoke is running.

Owner decisions (Tân), verbatim: "Duyệt plan, giao D1"; "Ok theo A đi" (Correction 3).

## Checks

1. **Scope.** Exactly the 14 released paths. Nothing of D2b: no horny band, self-relief, straying, gate or affection-floor change. No data, save key, ruleset, command, dependency, CI, timeout or threshold change.
2. **Wear.** Compare `applyWearWeek` with plan Decision 4 using your own table: load, harassment, rest week, the floor of 75, the four-week count, and an already permanent part, which must never warn or turn permanent again.
3. **Who worked.** The set comes from the opening of the week. Try: exhausted or recovered during that End Week, ordered rest, training, NTR absence and skip, paused, demolished, replaced, no staff, no materials, two NPCs whose posts change, an NPC who leaves that week. `ntrPostAbsent` is not rolled twice.
4. **Random streams.** With your own trace, base against head: for the same events no existing stream gains, loses or moves a draw. The three new names clash with none. Draw counts match the release.
5. **Tally.** `runNtrStep` behaves as before for existing callers; stopped and cancelled events add nothing; the weekly Corruption cap is unchanged.
6. **State safety.** No command writes into the input session, also through a `condition` that two NPCs share. An overflow of a counter or load aborts the whole command. The saved state is valid after every End Week, also at the last week of a mark or perfume, and after a save and load in the middle of a week.
7. **Report.** `body` is absent when empty, frozen, and in a stable order. The Letters helper puts "Household" first and never mixes it with an NPC. Check long lists of names.
8. **Play.** Over a long seeded run with your own script: does wear settle at reasonable values for working NPCs who are left alone, and can the Player always understand a Stress change from the report?
9. **Test integrity.** The five changed cases follow the approved rules and calculate the mark without product helpers. No check is vacuous.

The review is read-only on code. You may run unit tests, typecheck, lint and build in the cloud; do not run the full smoke. Report P1/P2/P3 findings with `file:line`, reproduction and fix. The last line is `VERDICT: PASS` or `VERDICT: FAIL`.

# TASK-24 · review · PR #154 · P7-DESC D1c, an NPC's figure fits her build (core)

- **Kind:** review. This is the official independent G4 review under protocol v1.6. A review task never authorises a merge.
- **PR:** https://github.com/tanntran2000/Build-Settlement/pull/154, branch `feat/p7desc-d1c-figure`.
- **Commit to inspect:** `3d6e032922eb8ea468fe1ad7c29f1b36b1f8a99c`, tree `962f514d7053b42a1df6272576f696ac79c6447b`. This is the PR head: one commit on `main`, 6 paths, +272 / −57.
- **Base:** `main` `3bd5b84cf37014a1f41f80f71c6d64d154655430`.
- **Binding documents:**
  - plan `docs/superpowers/plans/2026-12-22-p7desc-body-outfits.md` at `b5529139` on `docs/p7-npc-design`: Correction 2 (data tables, rules 1 to 6, tests) and Global Constraints;
  - the release `carry-over/briefs/p7desc-d1c-tuf.md` at `6751e346`.
- **Thread:** a new Codex Cloud thread for PR #154 (one thread per PR).
- **Time budget:** 30 min.
- **Output:** `docs/codex-handoff/reports/TASK-24.md`.

## Context

All NPCs are adult women (18+). Mechanics only. **Disclosure:** Claude (Orchestrator) wrote the tests and the product code as trial patches (`carry-over/p7desc-d1c-local/`); the Builder checked and committed them unchanged. So this review is the only independent look at the design of both. Please do not treat the released tests as proof by themselves.

Claude's Tester run at this head: gates 1–7 exit 0, unit 5,014, architecture 154; the full cloud smoke is running.

Owner decisions (Tân), verbatim: "Thêm PR vóc dáng"; "Duyệt số vóc dáng".

## Checks

1. **Scope.** The diff is exactly the 6 paths. No save key, ruleset, upgrade, UI, dependency, CI, timeout or threshold change. No unused size read-back function.
2. **Data.** Every number equals the two tables of Correction 2.
3. **Generator.** With your own code, not the released tests: generate a large set on base and head and compare them field by field. Only height, weight and measurements may differ. Height, body mass and waist follow the build; bust and hips are independent of the build and of each other; the shares are close to 30 / 45 / 25.
4. **Random streams.** The main stream makes the same number of draws in the same order. `<npcId>:figure` clashes with no existing stream name.
5. **Validator.** Unknown, missing, inherited, symbol and accessor keys are refused at each new level without reading a getter. Try your own mutations: can a malformed `figure` pass and give an invalid profile?
6. **Consumers.** No other code reads the removed `appearance` fields. Existing saves load as before, and the profile still hides the numbers.
7. **Test integrity.** The three changed pins follow the approved rules and are not loosened. The D1C04 hashes match the base generator. No check is vacuous.

The review is read-only on code. You may run unit tests, typecheck, lint and build in the cloud; do not run the full smoke. Report P1/P2/P3 findings with `file:line`, reproduction and fix. The last line is `VERDICT: PASS` or `VERDICT: FAIL`.

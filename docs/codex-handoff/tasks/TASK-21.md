# TASK-21 · review · PR #152 · P7-DESC D1a condition data and validator (core)

- **Kind:** review. This is the official independent G4 review under protocol v1.6. A review task never authorises a merge.
- **PR:** https://github.com/tanntran2000/Build-Settlement/pull/152, branch `feat/p7desc-d1a-condition-data`.
- **Commit to inspect:** `59f64f5109c278fb449e4daa5fbff26fa94323e9`, tree `97e08a18a2bde7805ef762856c5302e8bede3235`. This is the PR head: one commit on `main`, 6 paths, +481 / −0.
- **Base:** `main` `2d9baa377966e9c58cd86803076b909b25f4686d`.
- **Binding documents:**
  - plan `docs/superpowers/plans/2026-12-22-p7desc-body-outfits.md` at `17de581a` on `docs/p7-npc-design`: Global Constraints, Decisions 1 and 2, Task D1.1, Correction 1;
  - spec v0.2 in the same tree, `docs/superpowers/specs/2026-12-22-p7desc-body-outfits-design.md`;
  - the contract: `carry-over/p7desc-d1-local/CONTRACTS.md` (sections "Decision 2" and "Task D1.1") and `TEST-PLAN.md` (D101–D109);
  - the release `carry-over/briefs/p7desc-d1a-tuf.md`. Builder delivery: `carry-over/p7desc-d1a-local/`.
- **Thread:** a new Codex Cloud thread for PR #152 (one thread per PR).
- **Time budget:** 45 min.
- **Output:** `docs/codex-handoff/reports/TASK-21.md`.

## Context

P7-DESC gives each NPC a body condition, outfits, care and descriptions. D1a ships only the data, the types and the validator. Nothing reads the data yet. D1b adds the saved state and the ruleset 19 upgrade.

All NPCs are adult women (18+). Mechanics only.

Claude's Tester run at this head: gates 1–7 exit 0, unit 4,886, architecture 154, full smoke 610 / 610.

Owner decisions (Tân), verbatim: "Duyệt plan, giao D1"; "Duyệt cả 4 theo A" (Correction 1).

## Checks

1. **Scope.** The diff is exactly the 6 paths of the release. No change to `WorldNpc`, `NpcNtr`, the ruleset id, the generator, simulation, persistence, UI, dependencies, CI, timeouts or thresholds.
2. **Data.** `npc-condition.json` equals Decision 1 in every key, number and string. The types equal Decision 2.
3. **Validator.**
   - Unknown, missing, inherited, symbol and accessor keys are refused at every level, sparse arrays too, without reading a getter.
   - Each documented rule refuses its broken case with the exact path and message.
   - The legitimate negative values (obedience, trust, affection) are accepted.
   - Try your own mutations: is there a malformed catalog that passes and would break D2 to D5?
4. **Work groups.** Every id of `NPC_MANAGER_BUILDING_TYPES` occurs exactly once across the six groups.
5. **Structure.** No runtime import cycle between `data/validate.ts` and `condition/catalog.ts`. LAW-02 holds. `NPC_CONDITION` is deep-frozen.
6. **Test integrity.** The expected value is an independent literal. No check is vacuous. The test file is the same as in `RED.patch`.
7. **Bundle.** First download 211,868 B gzip, cap 250,000 B.

The review is read-only on code. You may run unit tests, typecheck, lint and build in the cloud; do not run the full smoke. Report P1/P2/P3 findings with `file:line`, reproduction and fix. The last line is `VERDICT: PASS` or `VERDICT: FAIL`.

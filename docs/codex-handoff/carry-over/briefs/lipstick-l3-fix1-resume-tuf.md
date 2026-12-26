# Lipstick L3 fix-1: resume after the HOLD on L3_F02

**Owner approval, verbatim (Tân, 2026-12-26):** "Ok làm đi", to the question whether Codex may correct L3_F02 a third time with `plain-1` in place of `field-1`. Recorded in the plan at `f928b66103f00d8514388ca6ac53dc4976989be7` on `docs/p7-npc-design`.

**Cause.** `field-1` is fertile ground and only `farm` has that terrain in `buildings.json`. The select offers all outside buildings, but the command refuses every other one there. Another choice at `field-1` would fail as well.

**The change, in `tests/e2e/lipstick.spec.ts`, L3_F02 only:**

1. Her post is `plain-1`, and the test sets that building to `{ typeId: 'processor', level: 1, workers: 0, enabled: true }`.
2. Both "Select field-1" become "Select plain-1".
3. The replacement is `workshop`, and the last assertion reads `plain-1` and expects `workshop`.

Every other assertion of F02 stays: Unassign and Replace blocked with the reason, Assign workers and Pause usable, the save unchanged, Replace works after "Say nothing". `controlFixture` stays.

**The product patch is accepted as it stands** (`trial.patch`, read in full, no finding). Do not change it. In the cloud your patch with this one change gives: lint, typecheck, architecture and build exit 0, unit 6,199/6,199, full browser suite 709/709, first download 239,801 B. That trial tree is `95d9a2a3856bd8a6e1a9aee50a099aa5fc2082c9`; small differences in the wording of the test are fine.

**Then finish as the first brief says:** the F02 correction and your other fixture corrections of the new tests may go into the GREEN commit or a `test(ui)` commit of their own; gates 1–7 at the final head; the browser files of `browser-files.json`; push `feat/lipstick-screens` as a fast-forward; delivery at `carry-over/lipstick-l3-local/fix-1/delivery/` with `report.md`, logs, the four pictures and sums. If F02 fails again, stop and report. No review launch: the Tester pass comes first.

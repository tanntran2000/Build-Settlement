# TASK-58 · review · PR #167 · lipstick L3: screens for lipstick, prints and clue scenes

- **Kind:** review, the official independent G4 review under protocol v1.6. A review task never authorises a merge.
- **PR:** https://github.com/tanntran2000/Build-Settlement/pull/167, branch `feat/lipstick-screens`.
- **Commit to inspect:** `3dd4d932be587a9350dd87376faae9441db5a6b4`, tree `f5fb882b69828bd344b8e498b2a40ee58e5c624a`: four commits, 17 product files, 7 test files, +526 / −26.
- **Base:** `main` `f017c90aca4c2feecb12281ba915e36e31eb9482`.
- **Binding documents** on `docs/p7-npc-design` at `02532da24c2d141014ae192cb072d897921f613e`: plan `docs/superpowers/plans/2026-12-25-lipstick.md` (Global Constraints, Review Focus, Decisions, the "Decision on the L3 Step 0 packet", Tasks L3.1 and L3.2, the section Text); spec `docs/superpowers/specs/2026-12-24-lipstick-design.md` v0.2. Where they differ, the plan wins.
- **Release and delivery:** `docs/codex-handoff/carry-over/briefs/lipstick-l3-red-green-tuf.md` (`8aa2045c`), and at the root of this branch `carry-over/lipstick-l3-local/step-0/` (`85e3f135`; the approved texts stand in `step-0.md`, table "Text missing from the plan") and `carry-over/lipstick-l3-local/delivery/` (`291a55c6`).
- **Thread:** a new thread for this PR.
- **Time budget:** 30 min.
- **Output:** `docs/codex-handoff/reports/TASK-58.md`.

## Context

L3 shows what the merged rules of L2 already do, and switches clue scenes on. In core and simulation only `scene.enabled` changes. The picture frames are empty on purpose.

The owner approved, verbatim: "Duyệt kế hoạch son môi" and, for four files outside the plan's list, three changed existing test files, the texts, the reminder beside End Week and the colour of a smear, "Duyệt cả 4 điểm L3".

Results at this head: Tester (cloud) gates 7/7, unit 6,170, full smoke 689/689 without a retry; Builder (TUF) gates 7/7, unit 6,170. First download 239,380 B (limit 250,000). GitHub CI is running.

## Checks

1. **Truth of the screen.** Every number, chance and reason on screen comes from the same rule that the command uses: `truthPercent`, `answerSceneAvailability`, `batheAvailability`, `applyLipstickAvailability`, the lipstick lines from `npc-lipstick.json`. Is there a state where a button looks usable and is refused, or the other way round?
2. **Scenes switched on.** Every way in which a scene opens leads to a card that the Player can find and answer, also after a save and reload, with a pending refusal, without action points, and while the week is locked. Is there a state in which the Player can neither answer nor end the week?
3. **SCENE_OPEN on every page.** Each command about her that can be refused with it shows "Answer the scene with her first." and never a generic failure: character page, City, Mansion, inventory, shop, acquisition.
4. **Reminder and smear.** The reminder is there exactly while a scene is unanswered in planning. The smear keeps the colour of the scene, for her only, until End Week; door scenes carry the week of the Encounter.
5. **Text.** Exact copy of the plan and the approved table, with `{man}`, `{colour}` and `{name}` filled in every branch, capital letters at the start of a sentence included. The name of a man is never shown before the Player learns it.
6. **Prints of people who have left.** The stored name is shown, on the Lord and on NPCs.
7. **Access.** Keyboard only and touch only both work; focus goes to the heading when a scene opens through an action, to the result after an answer, and nowhere after a reload; 375 px without overflow.
8. **Loading.** Nothing new loads before a panel is needed; a panel that fails to load behaves as the others do.
9. **Tests and scope.** The three existing tests are as strict as before; no rule change; only files of the plan's list plus the four approved ones; the UI changes state only through commands (LAW-02).

The review is read-only on code. You may run unit tests, typecheck, lint and build; no full smoke and no 500-seed guard bot. Report findings with `file:line`, severity, reproduction and fix. For a finding that `main` has too, say so. Please look for all of it in this round. The last line is `VERDICT: PASS` or `VERDICT: FAIL`.

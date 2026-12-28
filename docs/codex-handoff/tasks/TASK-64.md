# TASK-64 · review · PR #169 · P7-H H2: wandering women, the screens

- **Kind:** review, the official independent G4 review under protocol v1.6. A review task never authorises a merge.
- **PR:** https://github.com/tanntran2000/Build-Settlement/pull/169, branch `feat/wander-screens`.
- **Commit to inspect:** `5d830c68c0a3458fa712b2cbf7b7e92f8d454e8d`, tree `4c48f25756d1cc6240025bee9b9efbdd5841469f`: ten commits, 44 files (40 product, 4 test). The last commit merges `main` and changes no file.
- **Base:** `main` `e5a11fbb689f17bc386287d978df66de4a5e9847` (H1, PR #168, merged).
- **Binding documents** on `docs/p7-npc-design` at `5c9ba67d1dcc234ce3790a6c6d8ff6124a0b1d2e`: plan `docs/superpowers/plans/2026-12-27-p7h-wandering-women.md` (Global Constraints, Review Focus, Tasks H2.0 to H2.2, the section Text, "Clarifications after H2 Step 0", points 25 to 34); spec `docs/superpowers/specs/2026-12-27-p7h-wandering-women-design.md`. Where they differ, the clarifications win, then the plan. The display copy of point 27 is `carry-over/p7h-h2-local/step-0/missing-text.md` at the root of this branch.
- **Release and packets:** `docs/codex-handoff/carry-over/briefs/p7h-h2-fix-1-tuf.md`; `carry-over/p7h-h2-local/delivery/` and `delivery-fix-1/`. `final-head/` follows; do not wait for it.
- **Thread:** a new thread for this PR.
- **Time budget:** 40 min.
- **Output:** `docs/codex-handoff/reports/TASK-64.md`.

## Context

H2 puts screens on the rules of H1 and moves the validation of the game's own JSON tables from every start to the tests and the build. No rule, number, roll or save format changes.

The owner approved, verbatim: "Duyệt kế hoạch P7-H", "Duyệt gộp vào H2" (the move of the data checks) and "Duyệt file và test H2" (three more product files, the one existing test, the display copy, points 28 to 34).

Results so far: the same tree at `789dd9e5` passed gates 1 to 7 (unit 6,528) and the full smoke (738/738, no retry) in the cloud; first download 235,180 B (limit 250,000). The runs at the exact head and GitHub CI are in progress.

## Checks

1. **Data checks (H2.0).** `checkShippedData()` runs every `validate*` of `data/validate.ts` on its own table, and the test fails when one is forgotten. Is there a path on which unchecked shipped data reach the game, a value that differs from `main`, or a table that is no longer frozen? Do the validators of saves, imports and commands still run as before? Do the build, the dev server, the regression bundle and the tests all behave?
2. **The screens only dispatch commands (LAW-02).** No rule is repeated in the UI; chance, price, reasons and limits come from core and simulation. Every blocked control names its reason before it is pressed, and that reason equals the refusal of the command.
3. **What is shown is what happens.** Percent, "+N Suspicion", "Suspicion falls to N", Pay's price and the Purse, visits left, weeks, free beds, and above all the home: the box, the reason and the dispatched `homeTileId` agree in every state (no home, one, several, all full, a home that disappears while the card is open).
4. **State over time.** An open meeting, one or several husband's cards, a pending refusal, an open household scene, a week report, the closed save, Import in the middle: the panel, the cards, the line beside End Week and the focus follow the new session; nothing is kept from the former woman, week or save.
5. **Letters and report.** "From the city" shows the closing week's log and events once, counts equal lines, keeps different outcomes apart, and shows no outcome for an outing. No line is lost or doubled after a reload, in the report phase or after End Week.
6. **Loading.** Panels and `outing-text` load on demand; a failed load is caught, recorded once and tried again; End Week never waits for it. The first download stays below its limits.
7. **Keyboard, focus and small screens.** Order, focus after each answer, names and descriptions of controls, 375 px, `aria-disabled` controls that do nothing when pressed.
8. **Texts.** They match the plan and `missing-text.md`; no text is youth-coded or graphic; no other game is named.
9. **Tests and scope.** The one changed test is as strict as before; the new tests fail when their point is broken; only files of the approved list; no dependency, CI or fixture change.

The review is read-only on code. You may run unit tests, typecheck, lint, build and single browser specs; no full smoke. Report findings with `file:line`, severity, reproduction and fix. For a finding that `main` has too, say so. Please look for all of it in this round. The last line is `VERDICT: PASS` or `VERDICT: FAIL`.

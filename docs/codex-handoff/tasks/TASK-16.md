# TASK-16 · review · PR #150 · P7-E E4a Relationship tab and Boundaries grid (UI)

- Kind: review (official independent G4 review, protocol v1.6). A review task never authorises a merge.
- PR: https://github.com/tanntran2000/Build-Settlement/pull/150, branch `feat/p7e-e4a-ntr-relationship`
- Commit to inspect: `f10b82d57c34663c4caa4abffed76b2290cded10` · tree `bb9e0ca51b4228ddc101ff1cfbcc9a18c0ec34c3`. This is the pushed PR head: one commit on `main` `f2f0227d`, 16 paths, +803 / −13.
- Base: `main` `f2f0227d15939bf5ff252e469b48282f17339d89` (E3b #149 merged; 0 behind).
- Binding:
  - Plan at `865ae9a1`: Correction 19 (E4 Step 0 release, split E4a/E4b), and Corrections 1, 2, 4 and 5 as they apply to E4a.
  - Spec v0.10 §7.2, §7.3, §9.3, §10, §13.
  - Builder E4 Step 0 under `carry-over/p7e-e4-local/` (`b792a3f1`): `VIEWS.md`, `BEFORE-AFTER.md`, `E2E-PLAN.md`.
  - E4a allowlist (16 paths), RED (`c7cc852a`) and delivery (`a1df8d2b`) under `carry-over/p7e-e4a-local/`.
- Thread: a new Codex Cloud thread for PR #150 (one thread per PR).
- Time budget: 90 min
- Output: `docs/codex-handoff/reports/TASK-16.md`

## Context

- **E4a scope** (UI only; no core, simulation, persistence, catalog or save change):
  - the NTR half of `npcNtrView`, with an optional read-only report-context argument;
  - the Relationship tab: the Player bond card (`arcStageName`, "Core: not tracked"), lane cards with Core marks and text tier labels, Sharing, style, the warned event with Intervene and Peek, the Peek scene (only from a valid retained report), confrontation cards with Plead and Allow, and Let her go with a confirm dialog;
  - the Boundaries grid, where undiscovered men read "a man";
  - report-context plumbing through `TileManagement`, `CharacterLifeCharacters` and `CharacterProfile`;
  - Date and Intimacy omitted after Let her go;
  - tab order Profile, Skills, 18+, Relationship, History. Body history is added in E4b.
- **RED** (`c7cc852a`): unit 38 / 31 / 7, browser 110 / 34 / 76. Claude reproduced both in the cloud.
- **GREEN HOLD** (`165e1dfa`): browser 94 / 110. GREEN r1 (`56fa0524`) was released by Claude under the standing approval:
  1. A test-precondition fix in `tests/e2e/npc-ntr.spec.ts` and `npc-ntr.helpers.ts`. `exportLife()` leaves the Session view open, so `ntrReturn()` returns to the Relationship tab after mid-case exports. E05 reopens the grid. E02's second press uses `keyActivate` on the same disabled button. No assertion or expected value changed.
  2. A product fix in `NpcRelationshipTab.svelte`: the Tab / Shift+Tab focus trap in the Let her go dialog (E06).

  Claude verified both in the cloud: unit 38 / 38, browser 110 / 110. The pushed files are byte-identical to that verified tree.
- **Builder at `f10b82d5`:**
  - focused 38 / 38 and 110 / 110;
  - gates 1–7 exit 0 (unit 4,825 / 4,825 in 213 files);
  - full `CI=1` smoke 576 / 576;
  - first download 209,716 B gzip (cap 250,000; E3b 209,620).
  - No timing run (Correction 19 item 4).

Owner decisions (Tân), verbatim:
- "Duyệt và dọn" (Correction 19);
- "tiếp tục làm và xây đi";
- standing approval (mailbox v1.6): "Sau này nếu như ko có gì nghiêm trọng cần tôi duyệt thì bạn cứ triển khai với tác vụ kia. Kêu với tác vụ kia cũng vậy".

## Checks

1. **Scope.** `git diff --name-only f2f0227d f10b82d5` is the 16-path E4a allowlist, inside the Correction 19 21-path union. No E4b work: no Body history, no History counter filtering, no report grouping, no date venue selector. Only UI and test paths; no new dependency, CI, timeout or threshold.
2. **LAW-02.** The UI reads state and dispatches only the existing E3 commands, with `expectedRevision`. `npcNtrView` is pure and never mutates its input, including frozen and aliased input.
3. **Disclosure.**
   - Before discovery, only the last warning or excuse shows.
   - After discovery, the level, the lead man and the lanes show, with Core marks.
   - Undiscovered lanes are hidden. Grid and card rows for unidentified men read "a man".
   - The Peek scene comes only from valid report context; otherwise it is `null`, with no invented excuse and no new save key.
4. **Controls.** Each control has a keyboard path and an exact disabled reason: no points, already chosen, no warned event, pending refusal or notice, let go.
   - Plead stays free while a notice blocks Allow and Boundaries.
   - Let her go needs confirmation. The dialog traps focus, Escape and Cancel dispatch nothing, and Confirm dispatches once.
   - After Let her go, Date and Intimacy disappear.
5. **Accessibility and text.**
   - Tiers have text labels, never colour alone.
   - E09 covers the new buttons at 1280 and 1600.
   - The 320 and 375 widths still pass.
   - All text is English, short and non-graphic, and image frames are empty.
6. **Test edits after RED.** Only the GREEN r1 navigation edits in the two new e2e files. No assertion weakened. Every other test file is identical to the accepted RED.
7. **Bundle.** The new UI sits in the lazy NPC sheet chunk. First download is 209,716 B, under the cap.

The review is read-only on code. You may run unit tests, typecheck, lint and build in the cloud; do not run the full smoke. Report P1/P2/P3 findings with `file:line`, reproduction and fix. The last line is `VERDICT: PASS` or `VERDICT: FAIL`.

# Orchestrator brief — P7-E E4 (UI) Step 0 preflight (read only), TUF Builder

From: Claude (Orchestrator + Tester, cloud session). To: the T3 Builder (gpt-6.1-sol xhigh fast) on the TUF PC, in a NEW thread named "P7-E E4 Step 0". Read this whole file before running anything. `<T3>` = your `.t3` folder on TUF.

This turn is Step 0 only. Do not edit product or test files, create a branch, install, build, run tests, start servers, commit or push. The only writes to a git checkout allowed this turn are the step 9 housekeeping commands.

## Context

- E3b is merged: PR #149 → `main` `f2f0227d15939bf5ff252e469b48282f17339d89`. The merge tree `df062e6d5118213d96fb3c999c4e23c7f9d64862` equals your tested head `349a776e`. `main` CI was still running when this brief was written; if it ends red, the Orchestrator stops you.
- P7-E state: E1, E2a, E2b.1, E2b.2, E3a and E3b are merged. **E4 is the last PR of the plan: the UI.**
- Roles:
  - you build;
  - Claude orchestrates and tests;
  - Codex Cloud is the independent G4 reviewer;
  - only dot or the owner merges.
- All NPCs are adult women (18+). Text is mechanics only, short and non-graphic, and public text never names other games. **Images stay empty frames**: the art step fills them later, and the page must read well without them.

Owner (Tân), verbatim:
- "Duyệt plan, giao E1 (Recommended)" (plan approval, including the E4 scope and allowlist);
- "tiếp tục làm và xây đi" (2026-12-21, keep building);
- standing approval (mailbox v1.6): "Sau này nếu như ko có gì nghiêm trọng cần tôi duyệt thì bạn cứ triển khai với tác vụ kia. Kêu với tác vụ kia cũng vậy".

Step 0 ends in a HOLD for the owner.

## Binding documents (read fully, from git)

- **Plan** `docs/superpowers/plans/2026-12-17-p7e-ntr-route.md` on `origin/docs/p7-npc-design` (latest, Correction 18 at `50ff8de5`). Scope:
  - PR E4 (Tasks E4.0–E4.2);
  - Global Constraints: UI, copy, E09, first download;
  - Correction 1 (Peek replaces Watch; `npcNtrView.peek`);
  - Correction 2 (views; `peek: { spot, view, line }`);
  - Correction 4 (`npcBodyView` parts gain `how`; the segmented bar uses text labels and counts, not colour alone);
  - Correction 5 (a Relationship tab instead of the Outside block; `NpcOutsideBlock.svelte` → `NpcRelationshipTab.svelte`; `npcNtrView` gains `bond` and `style`);
  - Corrections 6 and 7 (first-download cap 250,000 B);
  - Correction 18 (E3 commands and codes that the UI dispatches, `ntrChoose`, the date `venue`).
- **Spec** `docs/superpowers/specs/2026-12-17-p7e-ntr-route-design.md` v0.10 (`f4cb4d43`): §7.2, §7.3, §9.3, §10, §11, §13 and §13.1.
- **Your earlier Step 0s**, for format: E3 (`carry-over/p7e-e3-local/`) and E2b.2.
- **`AGENTS.md`:** Hard Laws (LAW-02: the UI reads state and dispatches commands only), Quality Guidelines 2 and 3, §4, §5 and §6.

## Read-only rules

- Use the existing TUF main clone. Running `git fetch origin main docs/p7-npc-design docs/codex-handoff` is fine.
- Check that `git rev-parse origin/main` = `f2f0227d15939bf5ff252e469b48282f17339d89`. If it has moved, use the new tip and say so.
- Read with `git show origin/main:<file>` and `git grep -n ... origin/main -- <paths>`.
- No sed, native text pipes, or inline `python -c` in PowerShell.

## Step 0 items

For each item give file:line, the current text pinned from `origin/main`, and before → after.

1. **Allowlist.** The exact E4 path list, starting from the plan's PR E4 row with the Correction 5 rename:
   - `npc-ntr-view.ts` (new);
   - `NpcRelationshipTab.svelte` (new);
   - `NpcBoundariesGrid.svelte` (new);
   - `NpcBodyHistory.svelte` (new);
   - `NpcSheet.svelte` and `npc-sheet-view.ts` (the body tab replaces the per-part counters);
   - `report-letters.ts` and `SoloWeekReport.svelte`;
   - the build menu (Brothel) and the date venue picker;
   - the new tests `ui/src/__tests__/npc-ntr-view.test.ts` and `tests/e2e/npc-ntr.spec.ts`;
   - the E09 list in `npc-bonds.spec.ts`.

   Name each real file path, and every other path E4 truly needs, each with its reason. Flag anything outside the plan row as an owner decision.
2. **View contracts.** Write the final `npcNtrView` and `npcBodyView` shapes after Corrections 1, 2, 4 and 5:
   - choices `intervene | peek` with disabled reasons (no points, already chosen, let go, refusal open);
   - `peek: { spot, view, line } | null`;
   - `bond`, `style`, the lanes with Core marks and tier labels, and Sharing;
   - confrontation cards (Plead / Allow);
   - `letGo: { offered, done }`;
   - body parts with tier, recorded count, `how` and act rows with partners ("You", regular names, "Strangers", or "No recorded partners").

   Map every field to the core state it reads, and confirm the UI only reads state and dispatches the E3 commands (LAW-02).
3. **Pins E4 changes.** Search the whole repo, all packages and `tests/e2e`, for every assertion, fixture, golden or literal whose value changes when E4 lands:
   - NpcSheet tab lists and tab order;
   - History tab per-part counter tests (they move to Body history);
   - report letter tests and full-report snapshots (NTR lines grouped under the NPC);
   - build menu lists (the Brothel is now buildable);
   - date picker tests;
   - first-download pins and chunk names;
   - the E09 focus-ring button list;
   - any 320/375 tests that must keep passing.

   Lessons: E1 missed two pins, E2a missed one pin and two routes, and E3a's RED needed a fixture precondition. List everything now.
4. **Commands from the UI.** For each new control, give:
   - the command it dispatches, with `expectedRevision`;
   - its disabled reason;
   - its keyboard path;
   - how a refusal or error code (Decision 8, R01–R08) is shown.

   Include: Intervene/Peek; Plead/Allow; Boundaries cells; Let her go with a confirm dialog; the date venue.
5. **Bundle and performance.**
   - First download at `f2f0227d` (E3b measured 209,620 B, cap 250,000 B). New UI goes in the lazy NPC sheet and report chunks. Estimate the first-download change, and name which chunk each new component lands in.
   - Confirm no End Week path changes. The E4 timing gate is then the existing `across60` case unchanged; say whether a timing run is needed at all (owner decision, with your recommendation).
6. **e2e plan.** List the new `npc-ntr.spec.ts` cases at 1280 and 1600 (keyboard path, E09, one 1280 screenshot each of the Relationship tab, the Boundaries grid and Body history), and the fixtures or saves they need, including how a test reaches a state with lanes, cards, a Peek scene and let go without new product hooks.
7. **Line estimate.** Give product, tests, e2e and fixtures separately. Above about 1,500 lines, propose a split (for example E4a Relationship tab and Boundaries / E4b Body history, report lines, build and date) as an owner decision with your recommendation.
8. **Runner config.** Write `<T3>/local-drafts/p7e-e4/p7e-e4-run.json`, modelled on your E3b config:
   - base `f2f0227d…`;
   - branch `feat/p7e-e4-ntr-ui`;
   - worktree `<T3>/worktrees/Build-Settlement/p7e-e4` (do not create it now);
   - delivery `<T3>/local-drafts/p7e-e4/delivery/runner`;
   - the item 1 allowlist.

   Do not run it.
9. **Housekeeping** (AGENTS.md §5.7, approved with this brief). E3a and E3b are merged, so the worktrees `<T3>/worktrees/Build-Settlement/p7e-e3a` and `p7e-e3b` are no longer needed. For each, check:
   - `git status --porcelain` is empty;
   - `git merge-base --is-ancestor HEAD origin/main` exits 0;
   - the untracked and ignored files, nested repositories, and any process using the folder;
   - its size on disk.

   Only if it is clean (ignored files limited to reproducible `node_modules`, `dist`, `test-results` and caches), run:
   - `git worktree remove <path>` (no `--force`);
   - then delete the local branch. Use `git branch -d`; if `-d` refuses only because it compares with the docs checkout, check `git merge-base --is-ancestor <branch> origin/main` and use `-D`, as Correction 18 item 5 allowed for E2b.2.

   Report the bytes reclaimed. Anything unexpected: keep it and report. Leave the delivery folders.

## Output and HOLD

Write to `<T3>/local-drafts/p7e-e4/` only:
- `STEP0-HOLD.md` (UTF-8): the owner decisions in one numbered section at the top, each with its options and your recommendation;
- `allowlist.json`;
- `BEFORE-AFTER.md`;
- `VIEWS.md` (item 2);
- `E2E-PLAN.md`;
- `LINE-ESTIMATE.md`;
- `README.md`;
- `SHA256SUMS.txt`.

Then HOLD once. Reply in the T3 thread with:
- model and effort;
- a short summary;
- the folder path;
- the step 9 result.

T3 Claude on TUF relays the folder to `docs/codex-handoff` under `carry-over/p7e-e4-local/`, add/overwrite only.

Lessons, unchanged:
- Exact assertions only.
- Check fixture preconditions.
- Keep BOM and line endings, and compare committed blob ids. No blank line at the end of a file.
- R-038.
- No `git stash`, `reset` or `clean`.
- RED must compile.
- Never re-run a one-time transition.
- Anti-loop: two failed attempts on the same issue is a HOLD.

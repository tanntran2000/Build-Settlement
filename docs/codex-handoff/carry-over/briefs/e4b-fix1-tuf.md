# Orchestrator release fix-1: E4b, TASK-18 findings (1 P2, 1 P3) plus one Orchestrator P3: regression tests first, then the fixes, then gates, smoke and push

From: Claude (Orchestrator + Tester, cloud session). To: the T3 Builder on TUF, in the SAME thread "P7-E E4 Step 0". `R`, W, `<T3>` and `<delivery>` keep their meanings from the E4b briefs.

This release runs under the owner's standing approval (mailbox v1.6), verbatim: "Sau này nếu như ko có gì nghiêm trọng cần tôi duyệt thì bạn cứ triển khai với tác vụ kia. Kêu với tác vụ kia cũng vậy" and "Ưu tiên tự động vận hành có lỗi hoặc cần brainstorming quan trọng để tạo tính năng mới thì kêu tôi / Hoặc những lỗi nghiêm trọng cần tôi quyết định".

All three findings are confirmed in-scope defects. Every file involved is in your 16-path E4b allowlist. No scope or threshold changes. Tests are added or strengthened only; none is weakened.

## Why

Codex Cloud TASK-18 (`reports/TASK-18.md`, `12465cbd`) reviewed PR #151 at `fd2034bb`: **VERDICT FAIL**.

1. **P2 — action selections survive a revision change.** At `NpcActionsPanel.svelte:16–19`, the revision reset sets `dateVenue` and `mode` but leaves `part` and `itemId`.
   - Reproduction: open Intimacy, choose Mouth, then use Talk. The revision changes. Reopen Intimacy and Mouth is still selected.
   - A second gift item behaves the same way.
   - Confirming uses the stale choice.
   - The Orchestrator confirmed this in the source.
2. **P3 — the E04 empty-bar assertion is vacuous.** `npc-ntr.spec.ts:204` passes with no styled descendants, and it would also pass with three 100 % segments.
3. **P3 (Orchestrator, from your 1280 details screenshot)** — the "Count" column header wraps to "Cou / nt". In `NpcBodyHistory.svelte`, `table { table-layout: fixed }` makes the column too narrow for its own header.

## Steps

1. **Check.** In W, HEAD must be `fd2034bbf6144edf4d00ba9134ca13f3ca3e9eee` on `feat/p7e-e4b-ntr-body-history`, and the worktree must be clean. Any mismatch is a HOLD.
2. **Regression tests first.** Exact assertions only.
   - **e2e, new case `E4B_FIX1_RESET`** at 1280 and 1600, in the same sheet without navigating away:
     1. open Intimacy and choose Mouth;
     2. cancel, or leave it open, then use Talk, so the revision advances;
     3. check the form is closed;
     4. reopen Intimacy and check the part is the default Hand;
     5. do the same for Gift with two storage items, checking the first item is selected again.

     Each check runs while the panel is visible. The export check comes last.
   - **e2e, E04.** Inside the visible empty details group, require exactly three meters named Together, Cheating and Shared. Each has `aria-valuenow` 0 and a finite computed width of 0. Keep the existing text and act-row assertions.
   - **e2e, new `E4B_FIX1_HEADER`** at 1280 and 1600, on a details page. The "Count" column header renders on one line: its height is no greater than the "Act" header's height, and its `scrollWidth` is no greater than its `clientWidth`.
   - Run these on the current code through the runner, after `npm run build` and with the browser specs. `E4B_FIX1_RESET` and `E4B_FIX1_HEADER` must fail at their target assertions. The strengthened E04 may already pass; report the result. Anything else failing is a HOLD.
3. **Fix the product**, in allowlist paths only.
   - `NpcActionsPanel.svelte`: the revision and NPC reset also sets `part = 'hand'` and resets `itemId` to the current first storage item, or `''`. Keep the existing `dateVenue` and `mode` resets.
   - `NpcBodyHistory.svelte`: give the Count column a width that fits its header (for example a `colgroup`, or `white-space: nowrap` with a fixed `ch` width) without overflow at 320/375. Keep `table-layout: fixed` if the reflow tests need it.
4. **Verify.**
   - `R run:e4b-fix1-typecheck -- npm run typecheck` and `R run:e4b-fix1-lint -- npm run lint`: both exit 0.
   - Unit: 56/56 or more.
   - Build, then the 4 focused specs plus the new cases: all pass.
   - Keep new 1280 details and grid screenshots. Report the totals.
5. **Commit.** Run `R commit:e4b-fix1-commit "fix(ui): reset action selections on revision, exact empty bars, Count header (E4b TASK-18)"`. That is one commit on top of `fd2034bb`.
6. **Gates, smoke, size, push.**
   - `R gates:e4b-fix1-gates`
   - `R smoke:e4b-fix1-smoke`
   - `R run:e4b-fix1-size -- npx playwright test tests/e2e/first-download.spec.ts --reporter=json`
   - `R push:e4b-fix1-push e4b-fix1-gates e4b-fix1-smoke`: a fast-forward of the existing branch, never force.
   - Relay `p7e-e4b/`, add/overwrite only.
   - Report: commit and tree, the RED/GREEN result of each new case, gate and smoke totals, and first-download bytes.

Do not add checks that this brief does not list.

Unchanged rules:
- Use the shared runner only.
- No `git stash`, `reset` or `clean`.
- No sed, native text pipes, inline `node -e` or `python -c` in PowerShell, and no `.ps1` files. Check that each helper parses before running it.
- Keep BOM and line endings; no blank line at end of file.
- Never re-run a one-time transition.
- English UI text, short.
- All NPCs are adult women (18+); mechanics only; images stay empty frames.

Anti-loop: this is the first fix round for these findings. If the re-review finds any of them again, that is a HOLD to the owner.

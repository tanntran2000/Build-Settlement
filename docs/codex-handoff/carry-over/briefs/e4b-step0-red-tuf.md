# Orchestrator brief: P7-E E4b (Body history, report lines, Brothel date): Step 0 check, then baseline and RED, TUF Builder

From: Claude (Orchestrator + Tester, cloud session). To: the T3 Builder on TUF, in the SAME thread "P7-E E4 Step 0". Read this whole file before running anything. `<T3>` = your `.t3` folder on TUF.

## Context

- **E4a is merged.** PR #150 → `main` `a098d4d962e27c52c590fdae30a208ff6441e96b`. The merge tree `919ead50e5ced1819d3164f688499e1176b1efc4` equals your tested head `23e22cd0`. Thank you for E4a and fix-1.
- **`main` CI** for `a098d4d9` was still running when this brief was written. If it ends red, the Orchestrator stops you.
- **E4b is the last P7-E PR.**
- **Lessons from E4a:**
  - **TASK-16 found:** a disclosure leak in a label, a UI form that survived a state change, vacuous e2e checks that ran after `exportLife()` left the sheet, and thin E09 coverage. Build these into the RED from the start.
  - **Disclosure.** Every label that names a man respects discovery.
  - **State changes.** Every transient UI state resets when the underlying state changes.
  - **Assertions.** Every absence or presence check runs while its view is visible. Steps after `exportLife()` return to their view first (`ntrReturn()` pattern).
  - **E09.** It inspects every new control, including tabs, Back and next/previous, and blocked fixtures, at 1280 and 1600.
  - **Dialogs** trap focus.

Owner (Tân), verbatim:
- "Duyệt và dọn" (Correction 19: E4b is based on `main` after E4a merges, with a short Step 0 re-pin before RED);
- standing approval (mailbox v1.6): "Sau này nếu như ko có gì nghiêm trọng cần tôi duyệt thì bạn cứ triển khai với tác vụ kia. Kêu với tác vụ kia cũng vậy".

Binding:
- the plan at `865ae9a1`: Correction 19 items 1–4 (E4b), Correction 4 (`how` bar), Correction 5, Global Constraints UI;
- spec v0.10 §13 and §13.1 (Body history: grid, details page, how-it-happened bar, acts and partners, empty frames);
- your E4 Step 0 at `b792a3f1`: `VIEWS.md` (`npcBodyView`), `BEFORE-AFTER.md` (E4b rows: History counter filtering, report NTR grouping, Una pin, date selector, final six-tab, E09, reflow), `E2E-PLAN.md` (E4b part).

## E4b scope (Correction 19 item 3)

- **`npcBodyView` and the Body history tab.**
  - Grid of the five parts. Each card shows the tier, the recorded count and an empty image slot.
  - The details page has Back to grid, previous/next part, the "how it happened" segmented bar (Together, Cheating, Shared) with text labels and counts, and act rows with partners ("You", regular names only when discovered, "Strangers", or "No recorded partners").
  - The "Earlier" rows follow spec §13.1.
- **History tab:** the per-part sex counters are removed; the counts now live in Body history.
- **Report:** NTR lines are grouped under the NPC in the P7-D letter style, and the exact Una pin is updated.
- **Date venue selector:** Tavern or Brothel. The Brothel shows only when it is built; a disabled reason is shown otherwise.
- **Final pins:** the six-tab order (Profile, Skills, 18+, Relationship, Body history, History), E09, and 320/375 reflow.

Paths: the subset of the Correction 19 21-path union that this needs, re-pinned against `a098d4d9`, each with its reason. A path outside the 21 is a HOLD.

## This turn: Step 0 check, setup and RED. No product change, no commit, no push.

1. **Fetch and pin.** Run `git fetch origin main docs/p7-npc-design docs/codex-handoff`. `origin/main` must be `a098d4d9…`; if it has moved, use the new tip and say so.
2. **Step 0 check.** Write `<T3>/local-drafts/p7e-e4b/STEP0-CHECK.md` containing:
   - the E4b allowlist (`allowlist.json`) with reasons;
   - every E4b row of your E4 `BEFORE-AFTER.md`, re-pinned against `a098d4d9` (file:line, before → after);
   - every pin E4a changed or the E4 Step 0 missed;
   - an updated line estimate (Step 0 said about 900).

   **If this finds anything that needs an owner decision** (a new path, a save or core change, or more than about 1,500 lines), stop here and HOLD. Otherwise continue.
3. **Runner and worktree.**
   - Reuse your E4a worktree only if it is clean and its branch is merged; otherwise create the one auxiliary worktree `<T3>/worktrees/Build-Settlement/p7e-e4b` from `a098d4d9`, on branch `feat/p7e-e4b-ntr-body-history`.
   - Write `<T3>/local-drafts/p7e-e4b/p7e-e4b-run.json`, modelled on E4a: base `a098d4d9…`, delivery `<T3>/local-drafts/p7e-e4b/delivery/runner` (new and empty), and the item 2 allowlist.
   - Oracle line endings: if they show `w/crlf`, run **both** r4 commands, then verify the hash.
   - Run `R run:e4b-install -- npm ci`.
4. **Baseline.** Run `R run:e4b-baseline -- npx vitest run <existing unit files in the allowlist>`. It must pass in full.
5. **RED tests** (exact assertions only), per the scope, `VIEWS.md`, `E2E-PLAN.md` and the lessons above:
   - **Unit:** `npcBodyView` covering:
     - tier and count per part;
     - the `how` sums;
     - partner disclosure;
     - Earlier rows;
     - an empty body;
     - read-only behaviour on frozen and aliased input.

     Also: History counter filtering; report grouping and the Una pin; and the date-venue projection (Brothel availability and reason).
   - **e2e** (1280 and 1600):
     - keyboard path through the grid, details, Back and previous/next;
     - the `how` bar text;
     - the date venue picker with a real Brothel dispatch and export parity;
     - report lines under the NPC;
     - E09 for every new control, including a blocked state;
     - one 1280 screenshot each of the Body history grid and a details page;
     - the final six-tab pins;
     - 320/375 reflow.
   - Check every fixture precondition (buildings, statuses, points, discovery) so each case fails at its target assertion.
6. **RED must compile and lint.** Run `R run:e4b-red-typecheck -- npm run typecheck` and `R run:e4b-red-lint -- npm run lint`; both must exit 0.
7. **Run RED.**
   - Unit: use the `red:` kind.
   - e2e: run `npm run build`, then `CI=1 npm run test:smoke -- <the new and edited specs>` through the runner.
   - Every new or changed case must fail at its target, and every control must pass. Any setup failure, unexpected pass, or failure outside the allowlist is a HOLD.
8. **HOLD.** Write to `<T3>/local-drafts/p7e-e4b/delivery/`: `RED-REPORT.md`, `RED-RESULTS.json`, `RED.patch` (including new files), `RED-EDIT.json`, `README.md`, `SHA256SUMS.txt`, plus `STEP0-CHECK.md`. Reply with your model and effort, a short summary and the path. T3 Claude on TUF relays `p7e-e4b/` to `docs/codex-handoff` under `carry-over/p7e-e4b-local/`, add/overwrite only.

Do not add checks that this brief does not list.

Unchanged rules:
- Shared runner only.
- No `git stash`, `reset` or `clean`.
- No sed, native text pipes, inline `node -e` or `python -c` in PowerShell, and no `.ps1` files.
- No new per-test timeout.
- Keep BOM and line endings. No blank line at the end of a file.
- Never re-run a one-time transition.
- English UI text, short and clinical. Every control has a keyboard path and a disabled reason. Tiers are text.
- All NPCs are adult women (18+). Mechanics only, non-graphic. Public text never names other games. Images are empty frames.
- Anti-loop: two failed attempts on the same issue is a HOLD.

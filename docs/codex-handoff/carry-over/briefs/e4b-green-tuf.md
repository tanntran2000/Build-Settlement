# Orchestrator release: P7-E E4b (Body history, report lines, Brothel date): GREEN, gates, smoke, size, push

From: Claude (Orchestrator + Tester, cloud session). To: the T3 Builder on TUF, in the SAME thread "P7-E E4 Step 0". `R`, W, `<T3>` and `<delivery>` keep their meanings from the E4b briefs. `<delivery>` = `<T3>/local-drafts/p7e-e4b/delivery`.

This release runs under the owner's standing approval (mailbox v1.6), verbatim: "Sau này nếu như ko có gì nghiêm trọng cần tôi duyệt thì bạn cứ triển khai với tác vụ kia. Kêu với tác vụ kia cũng vậy". The scope is Correction 19, approved by the owner as "Duyệt và dọn". This release changes no scope, assertion or threshold.

## RED accepted

- **Your RED r1** (relay `f2e7fcb9`):
  - unit: 56 tests, 14 failed (13 targets + 1 pin), 42 passed;
  - browser: 138 tests, 40 failed (26 targets + 14 pins), 98 passed;
  - 0 unexpected, typecheck 0, lint 0.
- **Cloud reproduction at `a098d4d9`:** I applied your `RED.patch` and got unit 56 / 14 / 42, typecheck 0, lint 0. Your browser classification matches what I saw before r1, minus the three authoring errors you fixed.
- **Frozen RED files.** LF-normalised SHA-256, first 16 characters:
   - `packages/ui/src/__tests__/npc-ntr-view.test.ts` `1e058bed440344c0`;
   - `packages/ui/src/__tests__/npc-sheet-view.test.ts` `b8b18229a7aee048`;
   - `tests/e2e/character-life-navigation.helpers.ts` `1c53ec91cb45ae14`;
   - `tests/e2e/npc-actions.spec.ts` `2808f9b368a24e7e`;
   - `tests/e2e/npc-bonds.spec.ts` `46de30e504d8e214`;
   - `tests/e2e/npc-ntr.helpers.ts` `35f9225d6a235f04`;
   - `tests/e2e/npc-ntr.spec.ts` `21431499804d567c`;
   - `tests/e2e/npc-sheet.spec.ts` `443cc669de50ce11`;

  A test edit after RED needs a release. The Orchestrator can release only a missing fixture precondition.

## Steps

1. **Check.**
   - Fetch. `origin/main` must still be `a098d4d9`.
   - W must be on `feat/p7e-e4b-ntr-body-history` at `a098d4d9`, with exactly the eight RED paths, matching the hashes above, and nothing staged.
   - Move `<delivery>/runner/HOLD.txt`, if present, to `<delivery>/runner/released/HOLD-e4b-red-accepted.txt`. Move the RED delivery files to `<delivery>/red-accepted/`.

   Any mismatch is a HOLD.
2. **GREEN.** Implement E4b exactly as the RED pins it, in the product paths of your 15-path allowlist only. Build each of these from the start:
   - **`npcBodyView`.**
     - It never mutates its input.
     - Partner names respect discovery: a regular's name only when discovered, otherwise the masked label. "You" and "Strangers" show as the RED pins.
     - The `how` sums are exact.
   - **The Body history tab.**
     - Grid of five parts, each with an empty image slot.
     - Details page with Back to grid, previous/next, and the segmented `how` bar with text labels and counts.
     - Any open details view resets when the NPC or the data changes.
     - Focus returns to the card that opened it.
   - **The History tab** drops the per-part counters.
   - **Report.** NTR lines are grouped under the NPC, before the closing intent.
   - **Date venue picker.** Tavern or Brothel, with the exact disabled reason. The venue goes to `NPC_ACTION` with `expectedRevision`.
   - **The six tabs, in order:** Profile, Skills, 18+, Relationship, Body history, History.
   - **Placement.** All new UI stays inside the lazy NPC sheet chunk or the report chunk.
   - **LAW-02.** The UI reads state and dispatches the existing commands only. There is no core, simulation or persistence edit.

   Any need for a path outside the 15 is a HOLD.

   Then run:
   - `R run:e4b-green-typecheck -- npm run typecheck`: must exit 0.
   - `R run:e4b-green-lint -- npm run lint`: must exit 0.
   - `R run:e4b-green-unit -- npx vitest run <the 2 unit files>`: 56 / 56.
   - `R run:e4b-green-build -- npm run build`, then the same browser command as RED: 138 / 138.

   Keep the two new 1280 screenshots: the Body history grid and a details page.

   If a case fails only because a fixture lacks a precondition, HOLD with the exact error. Do not edit the test.
3. **Size.** Report `git diff --stat` and the line counts of new files. If the change is above about 1,500 lines, HOLD.
4. **Commit.** `R commit:e4b-commit "feat(ui): ntr body history tab, report lines and brothel date (E4b)"`. That is one commit, with exactly the changed allowlist paths.
5. **No timing run** (Correction 19 item 4).
6. **Gates.** `R gates:e4b-gates`.
7. **Smoke and size.**
   - `R smoke:e4b-smoke`.
   - `R run:e4b-size -- npx playwright test tests/e2e/first-download.spec.ts --reporter=json`. The cap is strictly under 250,000 B (E4a was 209,716 B).
8. **Push.** `R push:e4b-push e4b-gates e4b-smoke` to the new branch `feat/p7e-e4b-ntr-body-history`. Never force. No PR.
9. **Relay and report.** Relay `p7e-e4b/`, add/overwrite only, including both screenshots. Report:
   - commit SHA and tree;
   - unit and browser GREEN totals;
   - typecheck and lint exits;
   - size;
   - gate and smoke totals;
   - first-download bytes;
   - the remote ref.

Do not add checks that this brief does not list.

Unchanged rules:
- Shared runner only.
- No `git stash`, `reset` or `clean`.
- No sed, native text pipes, inline `node -e` or `python -c` in PowerShell, and no `.ps1` files. Check that every helper parses before you run it.
- No new per-test timeout or threshold.
- Keep BOM and line endings. No blank line at the end of a file.
- Never re-run a one-time transition.
- English UI text, short and clinical.
- All NPCs are adult women (18+). Mechanics only, non-graphic. Public text never names other games. Images stay empty frames.
- Any failure is a HOLD, with the exact output.
- Anti-loop: two failed attempts on the same issue is a HOLD.

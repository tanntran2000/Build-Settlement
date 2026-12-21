# Orchestrator release fix-1: E4a, TASK-16 findings (3 P2, 1 P3): regression tests first, then fixes, then gates, smoke and push

From: Claude (Orchestrator + Tester, cloud session). To: the T3 Builder on TUF, in the SAME thread "P7-E E4 Step 0". `R`, W, `<T3>` and `<delivery>` keep their meanings from the E4a briefs.

## Authority

This release runs under the owner's standing approval (mailbox v1.6), verbatim:
- "Sau này nếu như ko có gì nghiêm trọng cần tôi duyệt thì bạn cứ triển khai với tác vụ kia. Kêu với tác vụ kia cũng vậy";
- "Ưu tiên tự động vận hành có lỗi hoặc cần brainstorming quan trọng để tạo tính năng mới thì kêu tôi / Hoặc những lỗi nghiêm trọng cần tôi quyết định".

Every finding is a confirmed in-scope defect against the approved spec and Correction 19. There is no scope, path or threshold change; all files are in your 16-path allowlist. The release adds tests, strengthens one, and weakens none.

## Why

Codex Cloud TASK-16 (`reports/TASK-16.md`, `8e96db90`) reviewed PR #150 at `f10b82d5`: **VERDICT FAIL**. The Orchestrator confirmed each finding in the source.

1. **P2: an obscured confrontation card reveals "Strangers".** In `packages/ui/src/npc-ntr-view.ts`, `laneName()` returns "Strangers" for the strangers lane whether or not it is discovered, and the card text uses it. Spec §7.3 and Correction 2 say an unidentified or obscured event card reads "a man". The **grid** keeps "Strangers": a grid row is a permission row, not a disclosure.
2. **P2: an open Intimacy form survives Let her go.** `NpcSheet.svelte:175` keeps the same `NpcActionsPanel` mounted, and its local `mode` (`NpcActionsPanel.svelte:10`) stays `'intimacy'`. After Let her go, the part selector, Continue and Cancel remain. Continue is disabled with no reason; the command guard blocks the submit.
3. **P2: E06 can pass while the forbidden buttons are still present.** `tests/e2e/npc-ntr.spec.ts` lines 108–110 check that Date and Intimacy are absent *after* the final `exportLife`, which has left the NPC sheet. Both count checks are then vacuous.
4. **P3: the E09 audit skips the new tab and Back.** `auditNtrControls` in `tests/e2e/npc-ntr.helpers.ts` never measures the focused Relationship tab or "Back to Relationship", and audits only an enabled fixture.

## Steps

1. **Check.** In W, HEAD must be `f10b82d57c34663c4caa4abffed76b2290cded10` on `feat/p7e-e4a-ntr-relationship`, and `git status --porcelain` must be empty. Move `<delivery>/runner/HOLD.txt`, if present, to `<delivery>/runner/released/`. Any mismatch is a HOLD.
2. **Regression tests first** (exact assertions; nothing existing is weakened).
   - **Unit, in `npc-ntr-view.test.ts`, new case `E4A_FIX1_CARD`.** Build a card on the `strangers` lane with `discovered` empty. Expect the card text "a man · Encounter · Week N". Expect the boundaries row for `strangers` to stay "Strangers". With `strangers` discovered, expect the card to read "Strangers · …".
   - **e2e, in `npc-ntr.spec.ts`, E06.** Move both absence checks for Date and Intimacy so they run **before** the final `exportLife`, while the "Let go" status and the NPC sheet are visible. Add:
     - a positive check that one retained action button (for example "Talk (1 action)") is visible;
     - **new step `E4A_FIX1_FORM`:** before Let her go, open Intimacy so the part selector shows. After Confirm, expect the selector, Continue and "Cancel intimacy" to be absent.

     Keep the state equality export last.
   - **e2e, in `npc-ntr.helpers.ts`, `auditNtrControls`.**
     - Call `inspect` on the focused Relationship tab, and on "Back to Relationship" before activating it.
     - Then audit one blocked fixture (no action points, with a pending notice) at both widths, using the existing thresholds.
     - Keep the separate secret controls.
   - Run them on the current code through the runner: `R red:e4a-fix1-red-unit` for the unit file, and the 4 specs for e2e (`npm run build` first). `E4A_FIX1_CARD` and `E4A_FIX1_FORM` must fail at their target assertions. The moved E06 checks and the strengthened E09 audit may already pass; report which. Anything else failing is a HOLD.
3. **Fix** (product, allowlist only).
   - `npc-ntr-view.ts`: the confrontation card label uses `NPC_NTR.text.unidentifiedMan` whenever `!ntr.discovered.includes(card.laneId)`, including `strangers`. Boundary rows keep `laneName()`.
   - `NpcSheet.svelte`: key the actions panel on the let-go flag (for example `{#key npc.ntr.letGo}…{/key}` around `NpcActionsPanel`), so any open form resets on the transition. Do not edit `NpcActionsPanel.svelte`; it is not in the allowlist.
4. **Verify.**
   - `R run:e4a-fix1-typecheck -- npm run typecheck`: exit 0.
   - `R run:e4a-fix1-lint -- npm run lint`: exit 0.
   - Unit: all pass (38 + the new cases).
   - Build, then the 4 specs: all pass.
   - Report the new totals.
5. **Commit.** `R commit:e4a-fix1-commit "fix(ui): obscured card label, reset actions on let go, stronger E06/E09 (E4a TASK-16)"`. That is one commit on top of `f10b82d5`, with exactly the changed allowlist paths.
6. **Gates, smoke, size, push.**
   - `R gates:e4a-fix1-gates`.
   - `R smoke:e4a-fix1-smoke`.
   - `R run:e4a-fix1-size -- npx playwright test tests/e2e/first-download.spec.ts --reporter=json`.
   - `R push:e4a-fix1-push e4a-fix1-gates e4a-fix1-smoke`: a fast-forward of the existing branch. Never force.
   - Relay `p7e-e4a/`, add/overwrite only.
   - Report: commit and tree, the RED and GREEN totals for the new cases, gate and smoke totals, and first-download bytes.

Do not add checks that this brief does not list.

Unchanged rules:
- Use the shared runner only.
- No `git stash`, `reset` or `clean`.
- No sed, native text pipes, inline `node -e` or `python -c` in PowerShell, and no `.ps1` files. Check that each helper parses before you run it.
- Keep BOM and line endings. No blank line at the end of a file.
- Never re-run a one-time transition.
- English UI text, short. Every control keeps a keyboard path and a disabled reason.
- All NPCs are adult women (18+). Mechanics only. Images stay empty frames.

Anti-loop: this is the first fix round for these findings. If the re-review finds any of them again, that is a HOLD to the owner.

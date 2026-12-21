# Orchestrator release: P7-E E4a (Relationship tab and Boundaries): GREEN, gates, smoke, size, push

From: Claude (Orchestrator + Tester, cloud session). To: the T3 Builder on TUF, in the SAME thread "P7-E E4 Step 0". Read this whole file before running anything. `R`, W, `<T3>` and `<delivery>` keep their meanings from the E4a RED brief (`04f68879`); `<delivery>` = `<T3>/local-drafts/p7e-e4a/delivery`.

This runs under the owner's standing approval (mailbox v1.6), verbatim: "Sau này nếu như ko có gì nghiêm trọng cần tôi duyệt thì bạn cứ triển khai với tác vụ kia. Kêu với tác vụ kia cũng vậy". The scope is Correction 19, approved by the owner with "Duyệt và dọn". This release changes no scope, assertion or threshold.

## RED accepted

- **Your RED (relay `c7cc852a`):**
  - unit: 38 tests, 31 intended failures and 7 controls;
  - browser: 110 tests, 34 intended failures and 76 controls;
  - typecheck 0 and lint 0.
- **Housekeeping is done.** Both E3 worktrees and their local branches are removed, freeing 236,612,743 B.
- **My cloud check at `f2f0227d`, with your `RED.patch` applied:**
  - unit: 38 tests, 31 failed (every one an AssertionError), 7 passed;
  - typecheck 0, lint 0;
  - browser: the 4 specs at 1280/1600/320/375 with the Chromium override gave 110 tests, 34 failed and 76 passed. 24 of the failures stop at the `E4A_TARGET` "Relationship tab is available" assertion. The other 10 are the changed tab-list and keyboard pins.
- **Frozen RED files.** These are the first 16 characters of the SHA-256 of each file's LF-normalised text:
   - `packages/ui/src/__tests__/npc-sheet-view.test.ts` `a3f4576a09e5e660`;
   - `tests/e2e/character-life-navigation.helpers.ts` `d6801d65e72cde14`;
   - `tests/e2e/npc-actions.spec.ts` `a08dac2c918c89de`;
   - `tests/e2e/npc-bonds.spec.ts` `607da428debef86b`;
   - `tests/e2e/npc-sheet.spec.ts` `43ffc63df0afe295`;
   - `packages/ui/src/__tests__/npc-ntr-view.test.ts` `ad4b051f948f579b`;
   - `tests/e2e/npc-ntr.helpers.ts` `862df385ff10322c`;
   - `tests/e2e/npc-ntr.spec.ts` `a00b197439a6a856`;

  A test edit after RED needs a release. Only a missing fixture precondition can be released by the Orchestrator.

## Steps

1. **Check.**
   - Run `git fetch origin main docs/p7-npc-design docs/codex-handoff`. `origin/main` must still be `f2f0227d`.
   - W must be on `feat/p7e-e4a-ntr-relationship` at `f2f0227d`, with exactly the eight RED paths changed and matching the hashes above, and nothing staged.
   - Move `<delivery>/runner/HOLD.txt` to `<delivery>/runner/released/HOLD-e4a-red-accepted.txt`. Move the RED delivery files into `<delivery>/red-accepted/`.

   Any mismatch is a HOLD.
2. **GREEN.** Implement E4a exactly as your RED pins it, in the product paths of your 16-path allowlist only:
   - `npc-ntr-view.ts` (the NTR half of `npcNtrView`, with the optional report context);
   - `NpcRelationshipTab.svelte`, `NpcBoundariesGrid.svelte`;
   - the tab wiring in `NpcSheet.svelte`;
   - context forwarding through `TileManagement.svelte`, `CharacterLifeCharacters.svelte` and `CharacterProfile.svelte`;
   - `npc-actions-view.ts`, which omits Date and Intimacy after Let her go.

   Rules:
   - The UI reads state and dispatches only the existing E3 commands, with `expectedRevision` (LAW-02). No core, simulation or persistence edit.
   - Every control has a keyboard path and a disabled reason.
   - Tier labels are text. Images are empty frames.
   - New UI stays inside the lazy NPC sheet chunk.

   Any need for a path outside the 16 is a HOLD. Then run:
   - `R run:e4a-green-typecheck -- npm run typecheck`: exit 0.
   - `R run:e4a-green-lint -- npm run lint`: exit 0.
   - `R red:e4a-green-unit -- npx vitest run <the 2 focused unit files>`: 38 / 38.
   - `R run:e4a-green-build -- npm run build`, then the same browser command as your RED, `CI=1 npm run test:smoke -- <the 4 specs>`: 110 / 110.
   - Check the two new 1280 screenshots, of the Relationship tab and the Boundaries grid, and keep them in the delivery.
3. **Size.** Report `git diff --stat` and the new-file line counts. If the total is above about 1,500 lines, HOLD.
4. **Commit.** Run `R commit:e4a-commit "feat(ui): ntr relationship tab and boundaries grid (E4a)"`. This is one commit, with exactly the changed allowlist paths.
5. **No timing run** (Correction 19 item 4). The `across60` case runs inside `npm test`.
6. **Gates.** Run `R gates:e4a-gates`.
7. **Smoke and size.**
   - Run `R smoke:e4a-smoke` (the full `CI=1` smoke).
   - Run `R run:e4a-size -- npx playwright test tests/e2e/first-download.spec.ts --reporter=json`. Report the first-download gzip bytes (cap strictly under 250,000 B; E3b 209,620 B; Step 0 estimate +300 to +1,000 B).
8. **Push.** Run `R push:e4a-push e4a-gates e4a-smoke`, to the new branch `feat/p7e-e4a-ntr-relationship`. Never force; no PR.
9. **Relay and report.** T3 Claude on TUF relays `p7e-e4a/`, add/overwrite only, including the two screenshots. The report gives:
   - commit SHA and tree;
   - unit and browser GREEN totals;
   - typecheck and lint exits;
   - size;
   - gate and smoke totals;
   - first-download bytes;
   - the remote ref.

Do not add checks that this brief does not list.

Unchanged rules:
- Use the shared runner only.
- No `git stash`, `reset` or `clean`.
- No sed, native text pipes, inline `node -e` or inline `python -c` in PowerShell, and no `.ps1` files. Check that every helper parses before you run it.
- No new per-test timeout or threshold.
- Keep BOM and line endings; compare committed blob ids. No blank line at the end of a file.
- English UI text, short and clinical.
- All NPCs are adult women (18+). Mechanics only, non-graphic. Public text never names other games.
- Any failure is a HOLD with the exact output.
- Anti-loop: two failed attempts on the same issue is a HOLD.

# Orchestrator release: P7-DESC D5 (descriptions, body map, badges, shop card, Casual notice), RED to push in one turn, TUF Builder

From: Claude (Orchestrator + Tester, cloud session). To: the T3 Builder on TUF, in a NEW thread "P7-DESC D5". Read this whole file before running anything. `<T3>` = your `.t3` folder on TUF, W = the worktree of D4, reused.

D4 is merged: PR #158 → `main` `89fe94f86ff8a074f2e4f21164c1aca559af3141`, tree `9b4c46b38304236a1f3019ef24b2f31ea28650c5` (the tested tree). D5 is the last PR of P7-DESC.

Owner (Tân), verbatim: "Duyệt spec v0.2"; "Duyệt plan, giao D1"; "Duyệt thêm 3 file"; and the standing approval: "Sau này nếu như ko có gì nghiêm trọng cần tôi duyệt thì bạn cứ triển khai với tác vụ kia. Kêu với tác vụ kia cũng vậy".

## Scope

Tasks **D5.1, D5.2 and D5.3** of the plan (`docs/superpowers/plans/2026-12-22-p7desc-body-outfits.md` on `docs/p7-npc-design`, with Correction 7), spec §12 and §13. UI and text only: no rule, number, save key or ruleset changes. All NPCs are adult women (18+). Texts speak about condition only: no act, nothing graphic, no youth words. Picture frames stay empty.

## Files in this commit, under `carry-over/p7desc-d5-local/`, both patches made against `89fe94f8`

| File | Content |
|---|---|
| `d5-tests.patch` | 17 paths, +331 −47: the new tests, and every existing test that changes |
| `d5-product.patch` | 16 paths, +454 −93 |

Tests patch alone: tree `1b6960da1dcdc5eaab8617a6c592704c3e5d1782`. Both: tree `a3aa9b3ea596e2326c53c5200f983046981561cf`. Total 925 changed lines.

I wrote the tests as well. Your part is an independent check, not only an apply: compare every RED bullet of D5.1, D5.2 and D5.3 with a test that proves it, read both patches critically, and read every text in `npc-descriptions.json`. The plan and the spec win over my patches. If a bullet has no test, or a test proves something else, add or correct it and list it with a reason. An approved number, rule or limit never changes: that is a HOLD.

Cloud result with both patches: lint, typecheck, architecture and build exit 0; unit **5,385 of 5,385** in 230 files; full browser smoke **630 of 630** (Chromium override, 4 workers), all at tree `a3aa9b3e`.

## Step 0: existing tests that change, and why

| # | Test | Change | Cause |
|---|---|---|---|
| 1 | `npc-sheet.spec.ts:9`, `npc-bonds.spec.ts:131`, `npc-actions.spec.ts:119`, `npc-ntr.spec.ts:10`, `character-life-navigation.helpers.ts:137` | tab `Body history` → `Body` | spec §13 |
| 2 | `npc-ntr.helpers.ts`, `npc-ntr.spec.ts` (E4B_E01, E05, REFLOW) | the five-card grid becomes the map: a dot pins a card, the card opens the details; "Back to grid" → "Back to map". Tier and count are checked on the details page, where they already were | spec §13 |
| 3 | `acquisition.spec.ts:90-98, 119`, `acquisition-view.test.ts:9` | one more line on each shop card: condition level and scent | plan D5.3 |
| 4 | `character-life.spec.ts:259`, `character-life-observation.test.ts:136, 254, 264` | the long text names what she wears ("rags"), no longer an outfit made up from her job | spec §12 |
| 5 | `npc-care-command.test.ts` D4_S08 | three more rows: a level 2 Hospital first, below 2,000 Herbs | TASK-33 note |

Any other failing existing test is a HOLD, with its output.

Product files outside the plan's D5 list, approved by the owner in the sentence quoted above: `TileManagement.svelte` (the Casual notice when a save is imported during a game), `items-view.ts` (the weekly change beside missing pieces, moved here by the TASK-29 review), `character-life-observation.ts` (the data view that the browser tests compare with the screen).

## Steps

1. **Fetch and pin.** `origin/main` = `89fe94f86ff8a074f2e4f21164c1aca559af3141`; if it moved, HOLD. W clean, then `git switch -c feat/p7desc-d5 origin/main`. New runner config, new empty delivery folder `<T3>/local-drafts/p7desc-d5/`.
2. **RED.** Apply `d5-tests.patch`, tree `1b6960da…`. Full unit run, measured here: **6 files fail**. Three cannot load, because the new modules do not exist yet (`npc-descriptions.test.ts`, `npc-body-map-view.test.ts`, `acquisition-view.test.ts`), and three tests fail (D5_C01, D5_V01, D5_L01): 3 failed, 5,363 passed, 5,366 total. Typecheck is expected to fail here. A different number is a HOLD, except for tests you added.
3. **GREEN.** Apply `d5-product.patch`. Typecheck, then unit **5,385 of 5,385** in 230 files (plus your additions).
4. **Commit** `feat(ui): body map, descriptions, badges and shop card`, one commit. Tree `a3aa9b3e…` if you changed nothing.
5. **Gates 1–7 at the committed head, then push at once** to `feat/p7desc-d5`. Never force. Open no PR. Deliver part 1 (steps 1 to 5) through T3 Claude.
6. **After the push:** full `CI=1` smoke (expected **630**) and the first-download size (D4: 219,857 B; cap 250,000 B). Deliver as part 2. No End Week timing and no guard bot: no rule changes.
7. **Report** as for D4, relayed by T3 Claude under `carry-over/p7desc-d5-local/`, add/overwrite only, without trace.zip files and without files that hold an email address. If a mailbox push is rejected because the branch moved, fetch, put the commit on top and push again; never force.

Delivery contents: `REPORT.md` (head, tree, base, totals, bytes, remote ref, model and effort, the bullet-to-test table, every difference from my patches), `RED.patch`, `FINAL.patch`, `README.md`, `SHA256SUMS.txt`, the runner logs.

**Only Git trees and commits decide**, never raw worktree bytes: `core.autocrlf=true` writes CRLF on your PC. A mistake in a **test fixture** may be repaired once in the same turn, if no expected value, rule or limit changes; list it. One failure of an evidence or packaging script may be repaired once. Two failed attempts on one issue, or any product failure you cannot trace to a clear slip, is a HOLD.

Unchanged rules: shared runner only; no `git stash`, `reset` or `clean`; no sed, native text pipes or inline `node -e`/`python -c` in PowerShell; never `-ExecutionPolicy Bypass`; no new timeouts; keep BOM and line endings; no blank line at the end of a file.

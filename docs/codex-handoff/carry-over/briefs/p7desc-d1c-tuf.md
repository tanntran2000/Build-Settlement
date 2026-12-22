# Orchestrator release: P7-DESC D1c (an NPC's figure fits her build), RED to push in one turn, TUF Builder

From: Claude (Orchestrator + Tester, cloud session). To: the T3 Builder on TUF, in a NEW thread "P7-DESC D1c". Read this whole file before running anything. `<T3>` = your `.t3` folder on TUF, W = the worktree.

D1b is merged: PR #153 → `main` `3bd5b84cf37014a1f41f80f71c6d64d154655430`. The merge tree equals the tested tree `455fef91`. `main` CI was still running when this was written; if it ends red, the Orchestrator stops you. Thank you.

Owner (Tân), 2026-12-22, verbatim: "Thêm PR vóc dáng" and "Duyệt số vóc dáng" (plan **Correction 2** at `b5529139` on `docs/p7-npc-design`), and the standing approval: "Sau này nếu như ko có gì nghiêm trọng cần tôi duyệt thì bạn cứ triển khai với tác vụ kia. Kêu với tác vụ kia cũng vậy".

## Scope

Today build, height, weight and measurements are drawn independently, so a heavy-set NPC can weigh 55 kg. After D1c the numbers of a new NPC follow her build. Binding: plan Correction 2 (data tables, rules 1 to 6, tests). All NPCs are adult women (18+). Mechanics only.

Not in this PR: the size read-back function and any figure text (D5), pictures, a save key, a ruleset change, an upgrade, a screen.

## Allowlist (6 paths)

- `packages/core/src/data/npc-generator.json`
- `packages/core/src/data/validate.ts`
- `packages/core/src/world/npc-generator.ts`
- `packages/core/src/world/__tests__/npc-figure.test.ts` (new)
- `packages/core/src/world/__tests__/npc-generator.test.ts`
- `packages/core/src/character/__tests__/session.test.ts`

A path outside it is a HOLD.

## Tested patches

In `carry-over/p7desc-d1c-local/` of this commit, both against the D1b tree `455fef91`:
- `d1c-tests.patch`: the new suite D1C01 to D1C06 (28 cases with the changed row below) and the three released pin changes.
- `d1c-product.patch`: a working implementation.

Cloud trial with both applied: typecheck, lint, architecture exit 0; unit 5,014 / 5,014 in 219 files; full smoke 610 / 610.

The three pin changes:
1. `npc-generator.test.ts`, the 500-draw case: height lies in 155–180 and every NPC has measurements with `disclosure: "unknown"`. It replaces the old height list and the "some have none" count.
2. `npc-generator.test.ts`, the catalog hash: new value; the old hash `ad57befa…` still holds once the old lists are put back. The malformed row `appearance.measurements.1.chestCm` becomes `figure.builds.average.waistCm.0`.
3. `session.test.ts:194`: "average height" becomes "tall" for Idrel Emberloom. Nothing else in the sentence changes.

D1C04 pins three SHA-256 values that I took from the unchanged D1b generator: 2,800 NPCs with height, weight and measurements removed. They must pass **before** your product edit and after it.

## Steps

1. **Fetch and pin.** `origin/main` must be `3bd5b84cf37014a1f41f80f71c6d64d154655430`; if it moved, use the new tip and say so. W clean, then `git switch -c feat/p7desc-d1c-figure origin/main`. Keep the old branches; delete nothing. Runner config `<T3>/local-drafts/p7desc-d1c/p7desc-d1c-run.json`: that base, that branch, a new empty delivery folder `<T3>/local-drafts/p7desc-d1c/delivery/runner`, the allowlist above.
2. **RED.** Apply `d1c-tests.patch`. Run the three test files with `red:`. Expected: the three D1C04 cases pass; the other D1C cases and the released pins fail because `figure` is missing. A failing D1C04 case is a HOLD. Save `RED.patch` and the output.
3. **GREEN.** Read `d1c-product.patch` critically before you apply it. You own the code: you may improve it inside the three product files while every released assertion stays as it is. Say in the report what you changed. Points I check first:
   - the main random stream still makes exactly three draws for height, BMI and waist, in the old positions; bust and hips use `<npcId>:figure`;
   - the validator reads own keys only (TASK-21) and refuses each D1C06 case with the exact message;
   - no product file outside the list reads the removed `appearance` fields.
4. **Commit**, one: `feat(core): npc figure follows her build`.
5. **At the committed head:** `R gates:d1c-gates`, `R smoke:d1c-smoke` (full `CI=1` smoke), `R run:d1c-size -- npx playwright test tests/e2e/first-download.spec.ts --reporter=json`. D1b measured 212,760 B; the cap is 250,000 B.
6. **Push** with `R push:d1c-push d1c-gates d1c-smoke` to `feat/p7desc-d1c-figure`. Never force. Open no PR.
7. **Report** in `delivery/`: `REPORT.md` (head, tree, base, totals, first-download bytes, remote ref, model and effort, changes against my patch), `RED.patch`, `FINAL.patch`, `README.md`, `SHA256SUMS.txt`. T3 Claude on TUF relays it under `carry-over/p7desc-d1c-local/`, add/overwrite only, without trace.zip files and without files that hold an email address.

Unchanged rules: shared runner only; no `git stash`, `reset` or `clean`; no sed, native text pipes or inline `node -e`/`python -c` in PowerShell; no new timeouts; keep BOM and line endings; no blank line at the end of a file; do not add checks this release does not list. Anti-loop: two failed attempts on one issue is a HOLD.

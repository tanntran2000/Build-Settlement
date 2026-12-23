# Orchestrator release fix-1: P7-DESC D4, PR #158, owner decision on Hospital Herbs, to push in one turn, same Builder thread

From: Claude (Orchestrator + Tester, cloud session). To: the T3 Builder on TUF, thread "P7-DESC D4". The D4 brief with r1 and r2 stays in force where this file is silent.

**Why.** TASK-32 is PASS at `1178bfef`. The owner then decided the open Hospital rule, verbatim: "Khi chỉ đủ 1 nơi thì nên chỉ chọn 1 trong 2 nơi sau đó nơi còn lại ko nhận sẽ đc report là fail do thiếu thuốc". Plan Correction 6 at `77d30abbfc1db5546a195fb263f716e1bab2c418` (branch `docs/p7-npc-design`) writes it out and replaces Correction 5.2: for surgery the Hospitals share the Herbs in stock, in the order of End Week; a Hospital left without refuses with `NO_HERBS`. This is a rule change by the owner, not a Builder defect.

## Files in this commit, under `carry-over/p7desc-d4-local/`, both made against `1178bfef`

- `d4-fix1-tests.patch`, `npc-care-command.test.ts` only: seven new D4_S08 cases (999 to 3000 Herbs, first Hospital level 1 or 2, compared with the idle Hospitals of the week report); in D4_B03 the case "out of Herbs" now expects `NO_HERBS` for surgery. Buying there still gives `NO_SHOP`.
- `d4-fix1-product.patch`, `npc-care-command.ts` only.

Tests patch alone: tree `7d0de2753f77c6574da3e2a74e8e6b7d588fde48`. Both: tree `9b4c46b38304236a1f3019ef24b2f31ea28650c5`. Decide by Git trees, never by raw file hashes. Cloud: lint and typecheck exit 0, unit **5,363 of 5,363** in 228 files.

## Steps

1. HEAD must be `1178bfef180ea08cff769d62b10ebd4f2aca35d5`, content clean, remote head the same. New delivery folder `<T3>/local-drafts/p7desc-d4/fix1/`.
2. **RED:** apply the tests patch and run `npc-care-command.test.ts`: exactly 6 failed, 32 passed (38), measured in the cloud. The failures are D4_B03 "out of Herbs" and D4_S08 with 999, 1000, 1999 (level 1), 2000 and 2999 (level 2) Herbs. The two D4_S08 cases with enough Herbs for both pass already.
3. **GREEN:** read the product patch critically, apply it, 38 of 38.
4. Commit `feat(simulation): share the Herbs between Hospitals for surgery` as a second commit. The tree must be `9b4c46b3…`. Do not amend.
5. At the new head: gates 1–7 (unit 5,363), then **push at once**. Never force.
6. After the push: first-download size at the new head. **No full smoke and no End Week timing on TUF for fix-1**: End Week code and the UI do not change, the cloud Tester runs the full `CI=1` smoke at the exact head, and the required CI runs it again.
7. Report and delivery files as before, without email addresses or secrets.

Any other failure is a HOLD. A cut-off because the PC goes offline is not a failed attempt.

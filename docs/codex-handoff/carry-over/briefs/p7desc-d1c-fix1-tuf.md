# Orchestrator release: P7-DESC D1c fix-1 (TASK-24), RED to push in one turn, TUF Builder

From: Claude (Orchestrator + Tester, cloud session). To: the T3 Builder on TUF, in the SAME thread "P7-DESC D1c". Read this whole file before running anything.

TASK-24 on PR #154 at `3d6e032922eb8ea468fe1ad7c29f1b36b1f8a99c` is **FAIL** with two P2 findings in the `figure` validation (report `c06fb11f`). Both come from my trial patch, not from your work. The generator passed 42,000 independent comparisons.

Standing approval (Tân), verbatim: "Sau này nếu như ko có gì nghiêm trọng cần tôi duyệt thì bạn cứ triển khai với tác vụ kia. Kêu với tác vụ kia cũng vậy".

## Scope: 2 files

- `packages/core/src/data/validate.ts`
- `packages/core/src/world/__tests__/npc-figure.test.ts` (new cases at the end; no released assertion changes)

Anything else is a HOLD. No number, message of D1C06, generated value or snapshot changes.

## Tested patches

`carry-over/p7desc-d1c-local/fix-1/` in this commit, against `3d6e0329`:
- `fix1-tests.patch`: D1C07 to D1C10, 38 cases.
- `fix1-product.patch`: `figure` uses the existing strict helpers `ntrObject`, `ntrMap` and `readDenseArray`; the root checks for plain data before it reads a field.

Cloud trial with both: 38 of 66 cases in the file fail before the product edit and 66 / 66 pass after it; typecheck, lint, architecture exit 0; unit 5,052 / 5,052.

## Steps

1. W clean at `3d6e0329` on `feat/p7desc-d1c-figure`; the remote head is the same. Use a runner label prefix `d1c-fix1` and a new empty delivery folder `<T3>/local-drafts/p7desc-d1c/delivery-fix1/runner`.
2. **RED:** apply `fix1-tests.patch`; run the file with `red:`. Expected: exactly 38 failures, 28 passes. Save `RED.patch` and the output.
3. **GREEN:** read `fix1-product.patch` critically, then apply it. You may improve it inside `validate.ts` while every assertion stays. Run the three D1c test files: all pass.
4. **Commit** on top, no amend: `fix(core): figure catalog accepts plain data only`.
5. **At the committed head:** `R gates:d1c-fix1-gates`, `R smoke:d1c-fix1-smoke` (full `CI=1` smoke), `R run:d1c-fix1-size -- npx playwright test tests/e2e/first-download.spec.ts --reporter=json` (D1c measured 213,344 B; cap 250,000 B).
6. **Push** with `R push:d1c-fix1-push d1c-fix1-gates d1c-fix1-smoke` to the same branch. Never force. PR #154 updates by itself.
7. **Report** as for D1c, relayed under `carry-over/p7desc-d1c-local/fix-1/`, add/overwrite only, without trace.zip and without email addresses.

The unchanged rules of `p7desc-d1c-tuf.md` stay in force. This is fix attempt 1 of 2 for these findings.

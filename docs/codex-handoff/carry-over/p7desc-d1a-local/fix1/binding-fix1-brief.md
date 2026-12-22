# Orchestrator release: P7-DESC D1a fix-1 (TASK-21 findings), RED to push in one turn, TUF Builder

From: Claude (Orchestrator + Tester, cloud session). To: the T3 Builder on TUF, in the SAME thread "P7-DESC D1 Step 0". It applies on top of `p7desc-d1a-tuf.md` (`7bc8e02f`); every rule there still holds.

Under the owner's standing approval, verbatim: "Sau này nếu như ko có gì nghiêm trọng cần tôi duyệt thì bạn cứ triển khai với tác vụ kia. Kêu với tác vụ kia cũng vậy".

## Findings (TASK-21, both confirmed by Claude)

1. **Inherited field.** With a polluted `Object.prototype`, a missing required field was read from the prototype and a getter ran. The shared `object()` helper now passes `undefined` for a key the record does not own. Optional fields keep their behaviour.
2. **Joined placeholder.** `{pa{name}rt}` passed, because removing `{name}` created `{part}`. Tokens are now checked in the original text, and removed tokens leave a space.

## The fix

`d1a-fix1.cjs <W> tests|product` edits two files that are already on the allowlist:

| Part | File | LF-normalised SHA-256 |
|---|---|---|
| tests | `packages/core/src/condition/__tests__/npc-condition-data.test.ts` (+17, tests D110 and D111) | `e0531528…` → `56299d6c…` |
| product | `packages/core/src/data/validate.ts` (+7 / −7) | `30ee7445…` → `d81092ee…` |

No existing assertion changes. The script keeps line endings and refuses a second run. Cloud check: with the tests part only, 5 of 48 cases fail (D110 three times, D111 twice); with both parts 48 / 48, lint and typecheck exit 0, full unit 4,891 / 4,891.

## Steps

1. W must be on `feat/p7desc-d1a-condition-data` at `59f64f5109c278fb449e4daa5fbff26fa94323e9`, clean. Any mismatch is a HOLD.
2. Copy byte-exact, with `cmd`, never PowerShell `>`:

   ```text
   cmd /c "git show origin/docs/codex-handoff:docs/codex-handoff/carry-over/p7desc-d1a-local/d1a-fix1.cjs > C:\Users\ADMIN\.t3\local-drafts\p7desc-d1\d1a-fix1.cjs"
   ```

   `Get-FileHash` must give `ED276F6E99458B68B18DF6F3B4BE50792244DBBC044B6E3446AE17EC01ABFB88`. Otherwise HOLD.
3. `R run:d1a-fix1-tests -- node <T3>/local-drafts/p7desc-d1/d1a-fix1.cjs W tests`, then `R red:d1a-fix1-red -- npx vitest run packages/core/src/condition`. Exactly the five cases above must fail.
4. `R run:d1a-fix1-product -- node <T3>/local-drafts/p7desc-d1/d1a-fix1.cjs W product`, then the same vitest command with `run:`. It must pass 48 / 48.
5. Commit the two files on top of `59f64f51`: `fix(core): own-field and placeholder checks in npc condition validator`.
6. At the committed head: `R gates:d1a-fix1-gates`, `R smoke:d1a-fix1-smoke`, `R run:d1a-fix1-size -- npx playwright test tests/e2e/first-download.spec.ts --reporter=json`.
7. `R push:d1a-fix1-push d1a-fix1-gates d1a-fix1-smoke` to `feat/p7desc-d1a-condition-data`. It is a fast-forward; never force.
8. Report in `delivery-d1a/fix1/`: `REPORT.md` (head, tree, totals, first-download bytes, remote ref) and the runner logs. T3 Claude on TUF relays it under `carry-over/p7desc-d1a-local/fix1/`, add/overwrite only, without trace.zip files.

Anti-loop: this is the first fix for these issues.

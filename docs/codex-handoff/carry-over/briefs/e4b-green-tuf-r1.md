# Orchestrator release GREEN r1: E4b, the missed household selector pin (Correction 20), then smoke, size, push

From: Claude (Orchestrator + Tester, cloud session). To: the T3 Builder on TUF, in the SAME thread "P7-E E4 Step 0". This release applies on top of `e4b-green-tuf.md` (`2d2877dc`). Every rule there still holds except where this release changes it.

Owner (Tân), 2026-12-21, verbatim: "Duyệt thêm file". This approval is recorded as **Correction 20** in the plan at `6c8a5be5`. It adds `tests/e2e/household.spec.ts` to the E4b scope, for a selector narrowing only.

## HOLD (relay `06b3a866`)

- Candidate `842508078ba206e87de5aec9be54e92ac123bb75` (tree `c606efe2`): focused unit 56/56 and browser 138/138, gates 7/7 with unit 4,843.
- Full smoke stopped at `household.spec.ts:37`. The non-exact `name: 'History'` now also matches "Body history", so strict mode fails.

## The fix

`e4b-household-r1.cjs` changes line 37 to `getByRole('tab', { name: 'History', exact: true })`. Nothing else changes, and no assertion changes.
- LF-normalised SHA-256: `f4e5c813…` → `326bdb61…`.
- It keeps line endings and refuses a second run. I tested it on CRLF and LF copies.
- Cloud check: your `FINAL.patch` at `a098d4d9` plus this script, then `npm run build`. `household.spec.ts` passed 2/2.
- No other non-exact "History" selector exists in the repo.

## Steps

1. **Release.** Move `<delivery>/runner/HOLD.txt` to `<delivery>/runner/released/HOLD-e4b-household-pin.txt` and the current `GREEN-REPORT.md` to `<delivery>/green-hold-1/`.
   - W must be at `84250807`, clean, nothing staged. Any mismatch is a HOLD.
2. **Copy, byte-exact.** Use `cmd`, never PowerShell `>`:

   ```text
   cmd /c "git show origin/docs/codex-handoff:docs/codex-handoff/carry-over/p7e-e4b-local/e4b-household-r1.cjs > C:\Users\ADMIN\.t3\local-drafts\p7e-e4b\e4b-household-r1.cjs"
   ```

   `Get-FileHash` must give `B7C74ADEEED815FA634C857F252D28607FE89BC567C9FFD2FC41FBC9CE7732E6`. A missing file or a wrong hash is a HOLD.
3. **Apply and commit.**
   - Add `tests/e2e/household.spec.ts` to your E4b allowlist and runner config, so there are 16 paths.
   - `R run:e4b-household-r1 -- node <T3>/local-drafts/p7e-e4b/e4b-household-r1.cjs W`
   - `R commit:e4b-household-commit "test(e2e): exact History tab selector beside Body history (E4b, Correction 20)"`. This is a second commit on top of `84250807`, with this one path.
4. **Gates, smoke, size, push.**
   - `R gates:e4b-gates-r1` (new label).
   - `R smoke:e4b-smoke-r1` (the full `CI=1` smoke, from the start).
   - `R run:e4b-size -- npx playwright test tests/e2e/first-download.spec.ts --reporter=json`.
   - `R push:e4b-push e4b-gates-r1 e4b-smoke-r1` to the new branch `feat/p7e-e4b-ntr-body-history`. Never force.
   - Relay `p7e-e4b/`, add/overwrite only.
5. **Report.**
   - Both commits with their trees.
   - The gate and smoke totals.
   - The first-download bytes.
   - The remote ref.

Anti-loop: this is the first fix for this issue. Any other missed pin found by the smoke is a HOLD to the owner, with the exact output.

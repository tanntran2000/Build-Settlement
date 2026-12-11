P7-C C3 Builder: base first-download measurement and RED tests only (Task C3.1, Steps 1–2). No product edit, no commit, push, PR or merge in this turn.

Your Step 0 HOLD is released. Owner (Tân), verbatim, 2026-12-10: "Duyệt cả 5 theo A (Recommended)". It is recorded as plan Correction 10.

Binding plan (new copy, read Correction 10 fully): C:/Users/Admin/.t3/local-drafts/p7c-prC3/binding-plan-addc2c6.md (SHA-256 cfaf93161f54cec5233baa4de0f1d452949b34a9ceeae0f6e58f65d21288fb00) = docs/superpowers/plans/2026-12-07-p7c-npc-player.md at addc2c6 on docs/p7-npc-design. Spec copy and SHA-256 unchanged. Your Step 0 files (STEP0-HOLD.md §§1–12, STEP0-byte-inventory.json) are the RED contract; every §0 option A is approved.

Shared runner, mandatory. Run every command through it; do not write, copy or edit any script, runner or config.
- RUN = `node C:/Users/Admin/.t3/local-drafts/_shared/haven-run.cjs C:/Users/Admin/.t3/local-drafts/p7c-prC3/delivery/runner/p7c-c3-run.json`.
- Runner SHA-256 e6bbf3954d698480fd44ca10549f310d6f2f1ef71ccafd539f7176792b5df4f9; config SHA-256 bff3925e3e4411822c9df9713888cb94101f6772355e26e508cb967a79844f44 (base b4f9e6e, branch feat/p7c-c3-ui, 18 allowlist paths). Check both first.
- Any runner failure writes HOLD.txt. Stop at once and report; no further attempt. Labels are never reused. The one exception: a `red:` phase whose failure is the predicted RED failure.
- Own tool errors: Correction 5 item 6 (one retry by a different method only if no file changed; otherwise HOLD). Write large files in parts, each command under about 8 KB.
- Inspect only with plain file reads, `git` and the runner. Do not keep REPL or script state across calls.

Do, in order, one command at a time:
1. RUN run:fetch -- git fetch origin
   RUN run:status -- git status --porcelain   (must be empty; HEAD detached at b4f9e6e)
   RUN run:switch -- git switch -c feat/p7c-c3-ui b4f9e6e5b5c7d46f6d765125cc9c9dd0325e2de0
   RUN run:ci -- npm ci
2. Base first download (Correction 10 item 1), before any file is written:
   RUN run:base-build -- npm run build
   RUN run:base-first-download -- npx playwright test tests/e2e/first-download.spec.ts --reporter=line
   Record the gzip annotation and the headroom to 200,000 B. If this fails, HOLD.
3. Write, and nothing else:
   - packages/ui/src/__tests__/npc-actions-view.test.ts (new; §12 blocks A001–A032)
   - tests/e2e/npc-actions.spec.ts (new; §12 browser cases E01–E12 at 1280 and 1600, with the three 1280 screenshots of §9)
   - the tests/e2e/character-life-navigation-accessibility.spec.ts edit exactly as in §10/§11 and the JSON (line endings and BOM kept)
   Exact assertions only. Tests fail through explicit assertions where §12 says so, not through an unexplained import or compile error.
4. Run:
   RUN red:red-view -- npx vitest run packages/ui/src/__tests__/npc-actions-view.test.ts
   RUN red:red-e2e -- npx playwright test tests/e2e/npc-actions.spec.ts --reporter=line
   RUN red:red-nav -- npx playwright test tests/e2e/character-life-navigation-accessibility.spec.ts --reporter=line
   RUN red:red-typecheck -- npm run typecheck
5. RUN run:red-status -- git status --porcelain   (only the two new files untracked and the one edited file modified)

Then HOLD with C:/Users/Admin/.t3/local-drafts/p7c-prC3/delivery/RED-REPORT.md (UTF-8, written in parts): the base first-download size and headroom; one row per block/case (file, id, test name, predicted failure from §12, observed first failure line, match yes/no), every case passing on base marked as a control with its reason; the edit's diff and after-hash against §10; the three files' SHA-256; and the runner phases with exit codes. Do not start GREEN: Claude runs these tests at base b4f9e6e first. Any mismatch between predicted and observed failure is reported, not fixed. Anti-loop: 2 failed attempts on anything is a HOLD; a queued message never overrides a HOLD.

Reply with the model and effort used, the runner phases with exit codes, the base first-download size, the pass/fail counts per file and the report path.

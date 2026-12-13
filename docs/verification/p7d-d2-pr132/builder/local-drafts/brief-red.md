P7-D D2 Builder: RED tests only (Tasks D2.1 and D2.2, Steps 1–2). No product edit, no commit, push, PR or merge in this turn.

Your D2 Step 0 HOLD is released. Owner (Tân), verbatim, 2026-12-13: "Duyệt cả 9 theo A (Recommended)". It is recorded as plan Correction 17, which also makes your B026 note binding (RELEASE_NPC covers all three statuses; ANSWER_NOTICE → release covers servants only; no slave renewal fixture).

Binding plan (new copy, read Correction 17 fully): C:/Users/Admin/.t3/local-drafts/p7d-prD2/binding-plan-6e8bfcc.md (SHA-256 e7f824ae57797a41826571ea43e2479791bba2d017eb01de37ab73a09a910712) = docs/superpowers/plans/2026-12-12-p7d-intents-bonds.md at 6e8bfcc on docs/p7-npc-design. Spec copy and SHA-256 unchanged. Your Step 0 files (STEP0-HOLD.md §§1–12, SHA-256 fdb7d923b71a7d5295701f750e7178cfcf9461733b10f8fb615349e2fd7d5c14, and STEP0-byte-inventory.json, d675d2a436cc9fcccf4e79c69ff2544624053b5efeb870cc745c490c8e8583b6) are the RED contract; every §0 option A is approved.

Claude's pre-RED checks at e74dc8f (done): the pins I sampled hold (npc-interaction.json:19, validate.ts:1315, interaction/types.ts:42, W001 tuples at npc-interaction-week.test.ts:34–36, end-week-checks.test.ts:158 [45,45], society-stock-integrity.test.ts BOM EF BB BF); no e2e or UI file reads `requests.arousalMin` or `requests.affectionMin`.

Shared runner, mandatory. Run every command through it; do not write, copy or edit any script, runner or config.
- RUN = `node C:/Users/Admin/.t3/local-drafts/_shared/haven-run.cjs C:/Users/Admin/.t3/local-drafts/p7d-prD2/delivery/runner/p7d-d2-run.json`.
- Runner SHA-256 e6bbf3954d698480fd44ca10549f310d6f2f1ef71ccafd539f7176792b5df4f9; config SHA-256 41892eccac1a1362204fca85c2ee1aaab9e8fac3e1f8c77eee771d13c5d0df66 (base e74dc8f, branch feat/p7d-d2-intents-bonds, 24 allowlist paths = your production P01–P12, the ten existing test files of E01–E21 and the two new test files). Check both first.
- Any runner failure writes HOLD.txt in that runner folder. Stop at once and report; no further attempt. Labels are never reused. The one exception: a `red:` phase whose failure is the predicted RED failure.
- Own tool errors: one retry by a different method only if no file changed; otherwise HOLD. Write large files in parts, each command under about 8 KB.
- Inspect only with plain file reads, `git` and the runner. Do not keep REPL or script state across calls.

Do, in order, one command at a time:
1. RUN run:fetch -- git fetch origin
   RUN run:status -- git status --porcelain   (must be empty; HEAD detached at e74dc8f)
   RUN run:switch -- git switch -c feat/p7d-d2-intents-bonds e74dc8f7f7536ffe18bacd183664d4e6b359028c
   RUN run:ci -- npm ci
2. Write, and nothing else:
   - packages/simulation/src/__tests__/npc-intents.test.ts (N001–N022)
   - packages/simulation/src/__tests__/npc-bonds-week.test.ts (B001–B034)
   - D001 in packages/core/src/interaction/__tests__/npc-interaction-data.test.ts
   - the existing-test edits E01–E21 of §10.2, each exactly as listed (line endings and BOM kept; no EOF blank line).
   Exact assertions only. Missing APIs fail through the explicit `typeof` assertion of §12.0, not through an import or compile error; typecheck must pass at base.
3. Run each owning file on its own, `red:` where §12 predicts a failure, `run:` where it predicts a pass:
   RUN red:red-intents -- npx vitest run packages/simulation/src/__tests__/npc-intents.test.ts
   RUN red:red-bonds -- npx vitest run packages/simulation/src/__tests__/npc-bonds-week.test.ts
   then one phase per edited existing test file (label red-ex-<short-name> or run-ex-<short-name>), and
   RUN run:red-typecheck -- npm run typecheck
4. RUN run:red-status -- git status --porcelain   (only the two new files untracked and the edited existing tests modified)

Then HOLD with C:/Users/Admin/.t3/local-drafts/p7d-prD2/delivery/RED-REPORT.md (UTF-8, written in parts): one row per block (file, id, test name, predicted failure from §12, observed first failure line, match yes/no); every block passing on base marked as a control with its reason; for each edited existing test its diff, after-hash and observed failures; the SHA-256 of every written file; and the runner phases with exit codes. Do not start GREEN: Claude runs these tests at base e74dc8f first. Any mismatch between predicted and observed failure is reported, not fixed. Anti-loop: 2 failed attempts on anything is a HOLD; a queued message never overrides a HOLD.

Reply with the model and effort used, the runner phases with exit codes, the pass/fail counts per file and the report path.

P7-C C1 Builder: RED tests only (Tasks C1.1 and C1.2, Step 1–2). No product edit, no commit, push, PR or merge in this turn.

Your Step 0 HOLD is released. Owner (Tân), verbatim, 2026-12-07: "Duyệt cả 8 (Recommended)". It is recorded as plan Correction 1.

Binding plan (new copy, read Correction 1 fully): C:/Users/Admin/.t3/local-drafts/p7c-prC1/binding-plan-98d268a.md (SHA-256 808cf8775a936c316b09e19784e334238e6217def166454da97a2de2c6edb1a2) = docs/superpowers/plans/2026-12-07-p7c-npc-player.md at 98d268a on docs/p7-npc-design. Spec copy and SHA-256 unchanged from your Step 0 brief. Your Step 0 files (STEP0-HOLD.md §16, STEP0-byte-inventory.json) are the RED contract, with these changes from Correction 1:
- §0.1–§0.6: every recommended option A is approved (allowlist additions, needs 100 = met, request fails closed with `WRONG_NOTICE` / "Request notices are not available yet.", the `history` text map in the data file, training not in `interactions`, preserved digests).
- §0.7 / test 27: drop the per-tick 50 ms assertion. Test 27 checks determinism only (same 100-NPC fixture and action sequence twice → identical final bytes and reports). Timing is measured later by an evidence script, not a unit test.
- Add one RED row for `ANSWER_NOTICE` on an imported `request` → exact `WRONG_NOTICE` / "Request notices are not available yet." with bytes unchanged.

Shared runner, mandatory. Run every command through it; do not write, copy or edit any script, runner or config.
- RUN = `node C:/Users/Admin/.t3/local-drafts/_shared/haven-run.cjs C:/Users/Admin/.t3/local-drafts/p7c-prC1/delivery/runner/p7c-c1-run.json`.
- Runner SHA-256 e6bbf3954d698480fd44ca10549f310d6f2f1ef71ccafd539f7176792b5df4f9; config SHA-256 41c4e4b738990176eec8161b6dfdbb53283fdd4f007a42d87fa45d0dafa64801. Check both first.
- Any runner failure writes HOLD.txt. Stop at once and report; no further attempt. Any tool error of your own is also a HOLD.
- Inspect only with plain file reads, `git` and the runner. Do not keep REPL or script state across calls.

Do, in order, one command at a time:
1. RUN run:fetch -- git fetch origin
   RUN run:status -- git status --porcelain   (must be empty)
   RUN run:switch -- git switch -c feat/p7c-c1-action-points 4f31c51572b889b0630cf0df0eef57ce7ff08d65
   RUN run:ci -- npm ci
2. Write the three new RED test files, and nothing else:
   - packages/core/src/interaction/__tests__/npc-interaction-data.test.ts (§16 tests 1–6)
   - packages/persistence/src/__tests__/upgrade-v15.test.ts (§16 tests 7–11)
   - packages/simulation/src/__tests__/npc-interaction-simple.test.ts (§16 tests 12–27, test 27 per the change above, plus the `WRONG_NOTICE` row)
   Exact assertions only (no string-argument `toThrow`, `stringContaining`, message `toMatch`, partial `toMatchObject` where the full value is known). Tests must fail through explicit assertions where §16 says so, not through an unexplained import or compile error.
3. Run each file on its own:
   RUN red:red-data -- npx vitest run packages/core/src/interaction/__tests__/npc-interaction-data.test.ts
   RUN red:red-upgrade -- npx vitest run packages/persistence/src/__tests__/upgrade-v15.test.ts
   RUN red:red-simple -- npx vitest run packages/simulation/src/__tests__/npc-interaction-simple.test.ts
4. RUN run:red-status -- git status --porcelain   (only the three new files, untracked)

Then HOLD with C:/Users/Admin/.t3/local-drafts/p7c-prC1/delivery/RED-REPORT.md (UTF-8): a table with one row per test (file, test name, predicted failure from §16, observed first failure line, match yes/no), every test that passes on base marked as a control with its reason, the three files' SHA-256, and the runner phases with exit codes. Do not start GREEN: Claude runs these tests at base 4f31c51 first (Correction 1 item 8). Any mismatch between predicted and observed failure is reported, not fixed. Anti-loop: 2 failed attempts on anything is a HOLD; a queued message never overrides a HOLD.

Reply with the model and effort used, the runner phases with exit codes, the pass/fail counts per file and the report path.

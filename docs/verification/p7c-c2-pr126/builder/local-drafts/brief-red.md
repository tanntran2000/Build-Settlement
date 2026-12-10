P7-C C2 Builder: RED tests only (Tasks C2.1 and C2.2, Step 1–2). No product edit, no commit, push, PR or merge in this turn.

Your Step 0 HOLD is released. Owner (Tân), verbatim, 2026-12-09: "Duyệt cả 5 theo A (Recommended)". It is recorded as plan Correction 5, with the retry rule he approved for HOLD 2 ("Ghi từng phần + 1 lần thử lại (Recommended)").

Binding plan (new copy, read Correction 5 fully): C:/Users/Admin/.t3/local-drafts/p7c-prC2/binding-plan-ba47fc7.md (SHA-256 9dcc0369b28eca6948b6857903a9cabfec44b6b6706ca58491bc532d95e050ad) = docs/superpowers/plans/2026-12-07-p7c-npc-player.md at ba47fc7 on docs/p7-npc-design. Spec copy and SHA-256 unchanged. Your Step 0 files (STEP0-HOLD.md §13 and §15, STEP0-byte-inventory.json) are the RED contract; every §0 option A is approved.

Shared runner, mandatory. Run every command through it; do not write, copy or edit any script, runner or config.
- RUN = `node C:/Users/Admin/.t3/local-drafts/_shared/haven-run.cjs C:/Users/Admin/.t3/local-drafts/p7c-prC2/delivery/runner/p7c-c2-run.json`.
- Runner SHA-256 e6bbf3954d698480fd44ca10549f310d6f2f1ef71ccafd539f7176792b5df4f9; config SHA-256 50cf413178b0bf7178cea655e645b223fb34e45be37004fbed461c18100d1fd9 (base 95b4a54, branch feat/p7c-c2-consent, 16 allowlist paths). Check both first.
- Any runner failure writes HOLD.txt. Stop at once and report; no further attempt. Labels are never reused.
- Own tool errors: Correction 5 item 6 (one retry by a different method only if no file changed; otherwise HOLD). Write large files in parts, each command under about 8 KB.
- Inspect only with plain file reads, `git` and the runner. Do not keep REPL or script state across calls.

Do, in order, one command at a time:
1. RUN run:fetch -- git fetch origin
   RUN run:status -- git status --porcelain   (must be empty)
   RUN run:switch -- git switch -c feat/p7c-c2-consent 95b4a544a229e2608cf0c3ddf414f57d860bd068
   RUN run:ci -- npm ci
2. Write, and nothing else:
   - packages/simulation/src/__tests__/npc-interaction-consent.test.ts (new; §15 C2.1 blocks C001–C043)
   - packages/simulation/src/__tests__/npc-interaction-week.test.ts (new; §15 C2.2 blocks W001–W033)
   - existing-test edits E1–E4 exactly as in §13 / the JSON (npc-interaction-simple.test.ts, character-life-command.test.ts, npc-life-week.test.ts); each file's line endings kept; after-hashes as proposed in §13.
   Exact assertions only (no string-argument `toThrow`, `stringContaining`, message `toMatch`, partial `toMatchObject` where the full value is known). Tests fail through explicit assertions where §15 says so, not through an unexplained import or compile error. Imports follow Correction 2 item 1.
3. Run each file on its own:
   RUN red:red-consent -- npx vitest run packages/simulation/src/__tests__/npc-interaction-consent.test.ts
   RUN red:red-week -- npx vitest run packages/simulation/src/__tests__/npc-interaction-week.test.ts
   RUN red:red-simple -- npx vitest run packages/simulation/src/__tests__/npc-interaction-simple.test.ts
   RUN red:red-clc -- npx vitest run packages/simulation/src/__tests__/character-life-command.test.ts
   RUN red:red-life -- npx vitest run packages/simulation/src/__tests__/npc-life-week.test.ts
   RUN red:red-typecheck -- npm run typecheck
4. RUN run:red-status -- git status --porcelain   (only the two new files untracked and the three edited files modified)

Then HOLD with C:/Users/Admin/.t3/local-drafts/p7c-prC2/delivery/RED-REPORT.md (UTF-8, written in parts): one row per block (file, id, test name, predicted failure from §15, observed first failure line, match yes/no), every block passing on base marked as a control with its reason, the E1–E4 diffs and their after-hashes against §13, the five files' SHA-256, and the runner phases with exit codes. Do not start GREEN: Claude runs these tests at base 95b4a54 first (Correction 5 item 7). Any mismatch between predicted and observed failure is reported, not fixed. Anti-loop: 2 failed attempts on anything is a HOLD; a queued message never overrides a HOLD.

Reply with the model and effort used, the runner phases with exit codes, the pass/fail counts per file and the report path.

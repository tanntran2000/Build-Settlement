P7-D D3 Builder: RED tests only (Tasks D3.1 and D3.2, Steps 1–2). No product edit, no commit, push, PR or merge in this turn.

Your D3 Step 0 HOLD is released. Owner (Tân), verbatim, 2026-12-14: "Duyệt cả 6 theo A (Recommended)". It is recorded as plan Correction 23.

Binding plan (new copy, read Correction 23 fully): C:/Users/Admin/.t3/local-drafts/p7d-prD3/binding-plan-e28a49b.md (SHA-256 1b2dc6f4e64d5a13385940c7d1c3f7516a0245647221ed2cdd53d2f9f07f9189) = docs/superpowers/plans/2026-12-12-p7d-intents-bonds.md at e28a49b on docs/p7-npc-design. Spec copy and SHA-256 unchanged. Your Step 0 files (STEP0-HOLD.md, SHA-256 3b612c27ad9894c4498fe6d9d50b11266cfb5ad21d88f684fc0bd54dbac78849, and STEP0-byte-inventory.json, 1b4c3472767c4f0893847e5e151c3aac7f3af8ec534a739b0f1f5820c0438e61) are the RED contract; every §0 option A is approved.

Claude's pre-RED checks at 5e9c776 (done): the pins I sampled hold (end-week-checks.test.ts:96 constant 15 and :110 `POST_TASK1_END_WEEK_CLONES + state.npcs.length`; stored-record count 8 at ui character-life-session.test.ts:308 and tests/e2e/storage.spec.ts:113; npc-interaction.json praise `{ respect: 3, mind: -2 }`; `consentChance` at core/interaction/rules.ts:46; `canSpendMoney` at core/character/purse.ts:45; observation advertises ANSWER_NOTICE at character-life-observation.ts:125). Existing mocks and spies that touch D3 routes: character-life-command.test.ts:323–366 (world-NPC delegates and a `structuredClone` count spy), npc-interaction-week.test.ts:9 (`actionRoll` mock), npc-bonds-week.test.ts:10 (`npcLifeRandom` mock); none needs an edit for D3, so keep them byte-identical. One line-number correction: E01's anchor `    npc.life.history.recent = [];` is at npc-interaction-simple.test.ts:42 (your §13 says :41); insert after that exact text, the anchor is unique. E02's anchor `n.interaction=core.createNpcInteraction();}` occurs once in npc-interaction-week.test.ts.

Shared runner, mandatory. Run every command through it; do not write, copy or edit any script, runner or config.
- RUN = `node C:/Users/Admin/.t3/local-drafts/_shared/haven-run.cjs C:/Users/Admin/.t3/local-drafts/p7d-prD3/delivery/runner/p7d-d3-run.json`.
- Runner SHA-256 e6bbf3954d698480fd44ca10549f310d6f2f1ef71ccafd539f7176792b5df4f9; config SHA-256 a22eb9056596b6c025c9beed50dfdc61306414b3e3c02854e319afd21ff676ea (base 5e9c776, branch feat/p7d-d3-arcs-secrets, 14 allowlist paths = your §14 P01–P10, T01–T02, E01–E02). Check both first.
- Any runner failure writes HOLD.txt in that runner folder. Stop at once and report; no further attempt. Labels are never reused. The one exception: a `red:` phase whose failure is the predicted RED failure.
- Own tool errors: one retry by a different method only if no file changed; otherwise HOLD. Write large files in parts, each command under about 8 KB.
- Inspect only with plain file reads, `git` and the runner. Do not keep REPL or script state across calls.

Do, in order, one command at a time:
1. RUN run:fetch -- git fetch origin
   RUN run:status -- git status --porcelain   (must be empty; HEAD detached at 5e9c776)
   RUN run:switch -- git switch -c feat/p7d-d3-arcs-secrets 5e9c7760ddf411750584b7699532cba99f72f7ea
   RUN run:ci -- npm ci
2. Write, and nothing else:
   - packages/simulation/src/__tests__/npc-arcs.test.ts (§15.1)
   - packages/simulation/src/__tests__/npc-secrets.test.ts (§15.2)
   - the existing-test edits E01 and E02 of §13, each exactly as listed (line endings and BOM kept; no EOF blank line).
   Exact assertions only. Missing APIs fail through an explicit `typeof` assertion (§15.0), not through an import or compile error; typecheck must pass at base.
3. Run each owning file on its own, `red:` where §15 predicts a failure, `run:` where it predicts a pass:
   RUN red:red-arcs -- npx vitest run packages/simulation/src/__tests__/npc-arcs.test.ts
   RUN red:red-secrets -- npx vitest run packages/simulation/src/__tests__/npc-secrets.test.ts
   RUN run:run-ex-simple -- npx vitest run packages/simulation/src/__tests__/npc-interaction-simple.test.ts
   RUN run:run-ex-week -- npx vitest run packages/simulation/src/__tests__/npc-interaction-week.test.ts
   RUN run:red-typecheck -- npm run typecheck
4. RUN run:red-status -- git status --porcelain   (only the two new files untracked and the two edited existing tests modified)

Then HOLD with C:/Users/Admin/.t3/local-drafts/p7d-prD3/delivery/RED-REPORT.md (UTF-8, written in parts): one row per block (file, id, test name, predicted failure from §15, observed first failure line, match yes/no); every block passing on base marked as a control with its reason; for E01 and E02 the diff, after-hash and the observed pass; the SHA-256 of every written file; and the runner phases with exit codes. Do not start GREEN: Claude runs these tests at base 5e9c776 first. Any mismatch between predicted and observed failure is reported, not fixed. Anti-loop: 2 failed attempts on anything is a HOLD; a queued message never overrides a HOLD.

Reply with the model and effort used, the runner phases with exit codes, the pass/fail counts per file and the report path.

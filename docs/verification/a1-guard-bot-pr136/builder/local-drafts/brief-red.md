A1 Builder: RED tests only (Task A1.1, Steps 1–2). No bot code, no product edit, no commit, push, PR or merge in this turn.

Your Step 0 HOLD is released. Owner (Tân), verbatim, 2026-12-15: "Duyệt cả 6 theo đề xuất (Recommended)". It is recorded as plan Correction 1.

Binding plan (new copy, read Correction 1 fully): C:/Users/Admin/.t3/local-drafts/a1-guard-bot/binding-plan-853fe0c.md (SHA-256 1d360fe5df4bafcd74b1db8d8b1a0bd288838d77578644f72ee434c539c393ae) = docs/superpowers/plans/2026-12-15-a1-guard-bot.md at 853fe0c on docs/a1-guard-bot. Spec copy unchanged. Your STEP0-RED-DESIGN.md is the RED contract, changed by Correction 1 as follows:
- D01: every test starts games with `{ ...structuredClone(DEFAULT_PLAYER_DRAFT), currentName: 'Guard Keeper' }`.
- D02: `saveHash` = SHA-256 of `JSON.stringify(state)`; the codec round trip only when `phase === 'planning'`; `reloadAt` only at a step that ends in Planning. **Drop S09b** (no Report reload). S09a stays.
- D03: S06 is your alias mutant, as in your §S06.
- D04: **add S12** `S12 reports a refusal that changed its unfrozen input as P2`: a mutant that, on its first call, writes `session.player.purse.moneyMilli += 1` inside its own try/catch (so the frozen copy throws and is caught) and returns `{ success: false, error: { code: 'EXECUTION_ERROR', message: 'x' } }`; expect `failure` toEqual `{ property: 'P2', step: 1, message: 'refusal changed its unfrozen input' }`. Also add a control: the real executor's ordinary refusals (stale revision) are not failures.
- D05: forced End Week clears a card, robbery and refusal first, as real commands; S08 sends exactly one command after the fall.
- D06: `toReplay` throws on a result with `failure === null`; S10 and the real-executor check replay success with `runGuard(run, { commands })`; `runReplay` is tested on the S01 failure's ReplayFile and must give the same property and step.

Shared runner, mandatory. Run every command through it; do not write, copy or edit any script, runner or config.
- RUN = `node C:/Users/Admin/.t3/local-drafts/_shared/haven-run.cjs C:/Users/Admin/.t3/local-drafts/a1-guard-bot/delivery/runner/a1-run.json`.
- Runner SHA-256 e6bbf3954d698480fd44ca10549f310d6f2f1ef71ccafd539f7176792b5df4f9; config SHA-256 835a2ee96151ee2913e37671d81c822cb82948845a7543df65f96adbe13b4aa0 (base 2878e4d, branch feat/a1-guard-bot, 6 allowlist paths = plan Decision 1 without the fixtures folder). Check both first.
- Any runner failure writes HOLD.txt in that runner folder. Stop at once and report; no further attempt. Labels are never reused. The one exception: a `red:` phase whose failure is the predicted RED failure.
- Own tool errors: one retry by a different method only if no file changed; otherwise HOLD. Write large files in parts, each command under about 8 KB.
- Inspect only with plain file reads, `git` and the runner. Do not keep REPL or script state across calls. No sed or native text pipes.

Worktree C:/Users/Admin/.t3/worktrees/Build-Settlement/qa-g6-closeout-01 is on feat/p7d-d4-ui (merged into main, clean, HEAD b992e1b whose tree equals main's). Do, in order, one command at a time:
1. RUN run:fetch -- git fetch origin
   RUN run:status -- git status --porcelain   (must be empty)
   RUN run:switch -- git switch -c feat/a1-guard-bot 2878e4d486afef1f4e3367dc7b40839ae58ce6e6
   RUN run:ci -- npm ci
2. Write, and nothing else: packages/simulation/src/__tests__/guard-bot-self.test.ts (S01–S12 as amended above, plus the real-executor check). Exact assertions only. Missing bot modules fail through the explicit `import.meta.glob` + typeof assertions pattern used in P7-D RED (so typecheck passes at base), not through an import or compile error.
3. RUN red:red-self -- npx vitest run packages/simulation/src/__tests__/guard-bot-self.test.ts
   RUN run:red-typecheck -- npm run typecheck
   RUN run:red-status -- git status --porcelain   (only the new test file untracked)

Then HOLD with C:/Users/Admin/.t3/local-drafts/a1-guard-bot/delivery/RED-REPORT.md (UTF-8, written in parts): one row per test (id, name, predicted failure, observed first failure line, match yes/no); the SHA-256 of the written file from its bytes (LF, no BOM, final newline, no EOF blank line); and the runner phases with exit codes. Do not start GREEN: Claude runs this test at base first. Any mismatch between predicted and observed failure is reported, not fixed. Anti-loop: 2 failed attempts on anything is a HOLD; a queued message never overrides a HOLD.

Reply with the model and effort used, the runner phases with exit codes, pass/fail counts and the report path.

A1 Guard Bot Builder: Task A1.0 Step 0 preflight only. No product or test edit, no commit, push, PR or merge in this turn.

Context: you are the A1 Builder (Sol 6.1 xhigh, fast). Claude is Orchestrator and Tester; Astra 6.2 reviews; only dot or the owner merges. P7-D is complete: D4 PR #135 merged, main = 2878e4d486afef1f4e3367dc7b40839ae58ce6e6 (tree bf8c0b47798228eb9ed49ed9ca0f6a7acf77ac8b), main CI run 49405792632 green (198 unit files, 4,090 tests, smoke 554). A1 adds a seeded guard bot as test-only code in packages/simulation/src/__tests__/, and then fixes every real bug the bot finds, each only after the owner sees it.

Owner (Tân), verbatim: "Duyệt cả 4 theo đề xuất, làm bot sau P7-D" (direction); "Viết spec A1 đi"; spec G1 "Duyệt spec A1 (Recommended)"; bug handling "C: Sửa hết lỗi trong A1"; "Viết plan A1 đi"; plan G1 "Duyệt plan, giao Step 0 (Recommended)" (2026-12-15).

Worktree: C:/Users/Admin/.t3/worktrees/Build-Settlement/qa-g6-closeout-01, currently on feat/p7d-d4-ui (merged, clean). Read only for Step 0: do not switch or create branches or worktrees, install, build, run tests or start servers. `git fetch origin` is fine. Read main with `git show origin/main:<file>` and `git grep ... origin/main`; do not write scripts or keep REPL state. Write Step 0 output only to C:/Users/Admin/.t3/local-drafts/a1-guard-bot/ (new folder for A1; the p7d-prD* folders are closed evidence, do not change them).

Binding documents (read fully):
- Plan: C:/Users/Admin/.t3/local-drafts/a1-guard-bot/binding-plan-2e56275.md (SHA-256 a29d306d53a78705a3f91f7fc16b88df42da8bf80bb56b413e4f1ebdb104fce0) = docs/superpowers/plans/2026-12-15-a1-guard-bot.md at 2e56275 on docs/a1-guard-bot. Above all: Global Constraints, Decisions 1–10, File allowlist, Review Focus 1–5, Task A1.0.
- Spec: C:/Users/Admin/.t3/local-drafts/a1-guard-bot/binding-spec-242f3d3.md (SHA-256 1bdd520fdc078425f3ca75a95e349b87767c27511d82fc67ea42090fff7707f3), above all §4 (the six properties) and §7 (bug handling).
- AGENTS.md (Hard Laws, §4 anti-loop, §6 evidence).

Correction by Claude to the plan, before you start: Task A1.0 item 4 (a first timing run) conflicts with the plan's own rule that Step 0 is read-only. Skip item 4; the first timing happens in Task A1.2 Step 2. Claude will record this in the plan.

Task A1.0: list, each with file:line and current text (pin each with `git show origin/main:<file> | sed -n`):
1. Command inventory, one row per type for all 48 types the plan counts (22 in `CharacterLifeActionType` routing in packages/simulation/src/character-life-command.ts, 11 ITEM_COMMAND_TYPES, 5 acquisition, 3 PURSE_COMMAND_TYPES, 7 MANSION_COMMAND_TYPES not counting SET_TRAINING twice; confirm or correct 48): the handler, its exact required keys (hasWeeklyKeys lists) and value types, each error code it can return, the phase it runs in (planning, report, both), and the state it needs to succeed (open card, robbery, refusal, notice, revealed secret, owned NPC, market slot, item, room, Money). For SET_TRAINING, explain the two routes.
2. Start: what `createCharacterLifeSession` (core/src/character/session.ts:130) accepts as a seed (type, range, errors); `DEFAULT_PLAYER_DRAFT` (session.ts:40); what a new game contains on week 1 (tiles, NPCs: none expected, markets, which commands can succeed at once, and how a fresh game first gets an NPC).
3. Save: `serializeCharacterLifeSave` / `deserializeCharacterLifeSave` (persistence/src/character-life-save.ts) inputs and failures; whether the text is stable byte-for-byte for the same state; whether deserialize(serialize(s)) is accepted by `executeCharacterLifeCommand` exactly as `s` is.
4. Freeze: `deepFreeze` (core/src/data/validate.ts:455) on a whole live session: anything it cannot freeze or that breaks after freezing (Maps, typed arrays, cycles); whether `executeCharacterLifeCommand` or `observeCharacterLife` write into their input on any path you can see (file:line); list each write you find, because each is a bug the bot will report as P2.
5. Observation: `observeCharacterLife(session, lastReport)` (character-life-observation.ts:97): what it needs, when it can throw.
6. Fallen city: how a city reaches `crisis.stage === 'fallen'`, and the helper existing crisis tests use to build a fallen state (Review Focus 2, self-test S08).
7. Opt-in tests: how `crime-fixtures.test.ts`'s `GENERATE_CRIME_FIXTURES` stays out of `npm test`; whether `describe.runIf` works in this Vitest (4.1.12) and config; recommend one pattern for Decision 8.
8. Vitest: `vitest.config.ts` include covers the new paths; default timeout; how other long tests set theirs.
9. Existing tests, fixtures, configs or files outside the A1 allowlist that the bot PR must change (expected: none), with reasons.
10. Any game RNG the bot could disturb by reading state or calling a helper (the bot must never call or reorder a game RNG; LAW-03).
11. Known bug candidates you can already see by reading (writes to input, refusals that change state, paths that throw, save fields that do not round trip), each with file:line. These are predictions for the bug list, not fixes.
12. The RED tests you will write first for Task A1.1 (guard-bot-self.test.ts, S01–S11 and the real-executor check): test name, exact assertions, and the failure you expect for each at 2878e4d (expected: module not found). Claude dry-runs these before you start RED, so be exact.

Lessons from P7-D (each cost a HOLD or an Astra round):
- Search the whole repo (all packages and tests/e2e), not only the allowlist.
- Exact assertions only: no string-argument `toThrow`, `stringContaining`, `toMatch` on messages, or partial `toMatchObject` where the full value is known.
- A per-test timeout under full-suite load must have room (D4's V035 timed out at 5.4 s against 5 s under load; 1 s alone). The plan rule is 4× measured, rounded up to 10 s.
- Departure and acquisition paths need NPCs that pass the roster proof (hasAcquisitionRosterProof, core/trial/acquisition-replay.ts): bought through the real market, not hand-made.
- No EOF blank line; keep each file's BOM and line-ending state; hash committed blobs, not the CRLF checkout.
- Later runs go only through C:/Users/Admin/.t3/local-drafts/_shared/haven-run.cjs; never write a new wrapper or runner; never edit any file while the smoke runs.

Then HOLD once with C:/Users/Admin/.t3/local-drafts/a1-guard-bot/STEP0-HOLD.md (UTF-8, no `?` in place of non-ASCII characters) plus STEP0-byte-inventory.json, README.md and SHA256SUMS.txt (LF, every file in the folder except itself) in the same folder. Put any owner decision in one numbered section at the top with options and your recommendation. Reply with the model and effort used, a short summary and the path. Anti-loop: anything still failing after 2 attempts is a HOLD; a queued message never overrides a HOLD.

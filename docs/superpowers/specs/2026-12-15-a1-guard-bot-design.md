# A1 Guard Bot: design

- **Date:** 2026-12-15
- **Status:** APPROVED at G1 (2026-12-15). Owner (Tân), verbatim: "Duyệt spec A1 (Recommended)"; §7 bug handling: "C: Sửa hết lỗi trong A1". Nothing is built until the owner approves a plan.
- **Source:** `docs/proposals/PROPOSAL-BOTS-WRITING-01.md` §3 A1. Owner direction (Tân, 2026-12-14, verbatim): "Duyệt cả 4 theo đề xuất, làm bot sau P7-D". Owner request for this spec (2026-12-15, verbatim): "Viết spec A1 đi".
- **Queue:** roadmap item P1 "AI playtesting that exercises content, not only End Week". Placed right after P7-D (complete: D4 #135, merge `2878e4d`) and before P7-E.
- **Baseline:** `main` `2878e4d`.

## 1. Why

Haven is a deterministic, seeded simulation with one command entry and strong validators, but every test today follows a path a person wrote. Each new phase adds commands and state (P7-E, DESC, H, F, G, P6-C still to come), and the bugs found late in P7-D were all of one kind: a command that left state half-changed, shared, or different after save and load (R-038 family, D2 and D3 Astra P1s, D4's departed-name report). A guard bot plays thousands of random commands over many weeks and checks the hard laws after every one. Because the game is seeded, any failure replays exactly and becomes a permanent test.

Success: the bot runs in `npm test` on every PR within its time budget, covers every command type, and any failure it reports can be replayed from one JSON file with one command.

## 2. Goals, non-goals, anti-goals

**Goals**
1. A seeded bot that sends random commands (well-formed and malformed) through `executeCharacterLifeCommand`, the same entry the UI uses, for many weeks.
2. Six properties checked after every command (§4).
3. A failure produces a replay file; a replay file runs as a test.
4. A small fixed set in `npm test`; a deep local run for phase closes.
5. A coverage report: how often each command type was tried and accepted.

**Non-goals (this WP)**
- A2 strategy bots, A3 reading log, balance analysis (later WPs, approved separately).
- Any UI, MCP server, `window` hook or browser bot.
- Performance work (owner rule: no perf fixes mid-WP). The bot's own speed only matters for its time budget.

**Anti-goals (would be a failure even if it runs)**
- Bot code in the product bundle, or product code shaped around the bot (LAW-02).
- A flaky bot: same seed must give the same result on every machine (LAW-03). Wall-clock time never decides a step.
- Weakening a test or CI to make the bot pass, or hiding a found bug by dropping its seed without the owner's decision (LAW-08).
- A new dependency (no property-test library; the proposal's no-dependency rule).

## 3. What it reuses (facts at `2878e4d`)

| Piece | Where |
|---|---|
| Command entry, 48 command types (22 core + 11 item + 5 acquisition + 3 purse + 7 mansion) | `executeCharacterLifeCommand` in `packages/simulation/src/character-life-command.ts` |
| New game | `createCharacterLifeSession(seed, draft, difficulty)` in `packages/core/src/character/session.ts`; difficulties `normal`, `easy` |
| Live validator | `isLiveCharacterLifeSessionState` in `packages/core/src/character/validate.ts` |
| Save codec | `serializeCharacterLifeSave` / `deserializeCharacterLifeSave` in `packages/persistence/src/character-life-save.ts` |
| Player view | `observeCharacterLife(session, lastReport)` in `packages/simulation/src/character-life-observation.ts` |
| Seeded RNG | `createSeededRandom` (Mulberry32) in `packages/core/src/world/random.ts` |
| Deep freeze | `deepFreeze` in `packages/core/src/data/validate.ts` |

Simulation tests already import `@haven/persistence` (for example `character-life-command.test.ts`), and `tools/check-architecture.mjs` skips `__tests__`, so no package rule changes.

## 4. The six properties

Checked after every command the bot sends. `S` is the session before the command, `R` the result.

| # | Property | Exact check |
|---|---|---|
| P1 | State stays valid | If `R.success`: `isLiveCharacterLifeSessionState(R.next)` is true, and `serializeCharacterLifeSave(R.next)` succeeds and its text deserializes. Every stock ≥ 0 and every stat in its range follows from the validator (LAW-04). |
| P2 | Input is never written | `S` is deep-frozen before the command. A write to it throws in strict mode; that `TypeError` is reported as P2, not P6. After the command, the save text of `S` is byte-identical to before. |
| P3 | Refusal changes nothing | If `!R.success`: `R.error.code` and `R.error.message` are non-empty strings, and the bot continues from `S` unchanged (guaranteed by P2). |
| P4 | Determinism | The same seed and start give the same command list and the same SHA-256 of the save text after every step, in two runs in the same process (LAW-03). |
| P5 | Save and load are invisible | At a seeded step `k`, the run continues from `deserializeCharacterLifeSave(serialize(S_k))` with the same remaining commands; the final save hash equals the uninterrupted run (LAW-06). |
| P6 | Nothing throws | Neither the command nor `observeCharacterLife(R.next, R.report ?? null)` throws. |

A fallen city (`CITY_FALLEN`) ends the run normally; it is not a failure.

## 5. How the bot plays

1. **Start.** Each run is `(seed, difficulty, weeks)`: a new game from `createCharacterLifeSession` with a fixed player draft. Starting from saved mid-game fixtures is out of scope for this WP (fresh games already reach NPCs through the markets).
2. **Each step.** The bot reads the current state (all of it; A1 hunts bugs, so it is not limited to the player view) and draws, from its own `createSeededRandom` stream:
   - **About 80 % plausible commands:** a command type weighted toward what can succeed now (current `expectedRevision`, real tile, building, NPC, item, room and market ids), so play actually advances: building, staffing, buying NPCs at the markets, NPC actions, answering refusals, secrets, notices, robberies and crisis cards, items, mansion, purse, laws.
   - **About 20 % malformed commands:** stale or future revision, unknown or wrong-kind ids, negative, fractional, huge or non-number values, missing or extra keys, wrong types, `null`, arrays, unknown `type`.
   - **End Week** when the bot draws it or after a seeded number of actions (so every run reaches its week count), then `NEXT_WEEK` to leave the report.
3. **Run length.** Fixed set: short runs (target 26 weeks). Deep run: 104 weeks. Exact counts are set in the plan from a measurement, not guessed here.
4. **Coverage.** Each run counts tries and successes per command type. The fixed set must try all 48 types; the plan lists any type that cannot succeed within the fixed set's weeks (for example a secret that only reveals after 8 weeks) and how the deep run reaches it.

The bot's random stream is separate from the game's streams: the bot never calls or reorders a game RNG.

## 6. Where it lives and how it runs

| File | Purpose |
|---|---|
| `packages/simulation/src/__tests__/guard-bot/bot.ts` | command generator, property checks, run loop (test-only code) |
| `packages/simulation/src/__tests__/guard-bot.test.ts` | fixed set in `npm test`; replays every committed replay file |
| `packages/simulation/src/__tests__/fixtures/guard-bot/*.json` | committed replay files (regressions) |

- **`npm test`:** the fixed set (target: ≤ 30 s added on the Tester's machine, explicit per-test timeout so full-suite load cannot cause a time-limit flake like V035). Runs in CI because CI runs `npm test`; no `.github/` change.
- **Deep run (local, before a phase closes):** the same test file with environment variables, following the existing `GENERATE_CRIME_FIXTURES` pattern, for example `GUARD_BOT_SEEDS=500 GUARD_BOT_WEEKS=104 npx vitest run guard-bot`. No new tool, no build step. This replaces the proposal's `tools/guard-bot.mjs`: a `.mjs` tool would need a TypeScript build or loader, and the env-var test needs neither.
- **Replay file:** `{ seed, difficulty, weeks, commands: [...], failingStep, property, message, saveHashBefore }`, UTF-8, LF. A failing fixed-set test prints it in the assertion message; a deep run also writes it to an ignored local folder. A committed replay must pass once its bug is fixed and stays as a regression test.

## 7. When the bot finds a real bug

The bot is likely to find real bugs on its first runs; that is its job. Owner decision (Tân, 2026-12-15, verbatim): "C: Sửa hết lỗi trong A1". A1 fixes every real bug the bot finds, under these rules:

1. **Bot first.** The bot, its properties and the fixed set are built and run before any product fix. Its first full run is the bug list.
2. **Every bug is shown before it is fixed.** Each distinct bug is reported with its replay file, the failing property and the cause; the fix is recorded as a plan correction. "Distinct" means one root cause, however many seeds hit it.
3. **Smallest fix at the root, in the shared code** (R-038's per-NPC clone sites are the expected first case). Each fix keeps its replay as a committed regression test, which fails before the fix and passes after.
4. **No rule, number or content change.** A fix restores what the existing rules and validators already say; if a fix would change gameplay (a value, a rule, a save format), it is a HOLD to the owner.
5. **No performance work** (owner rule); a slow path is recorded, not fixed.
6. **Anti-loop:** a bug not fixed after 2 attempts is a HOLD to the owner (AGENTS.md §4).
7. **Merge only clean.** The fixed set and one deep run pass with no failure at the PR head; no seed is skipped to make it pass.
8. **Size.** The plan may split A1 into a bot PR and fix PRs if the fixes are many; the bot PR then waits for its fixes, or the plan pairs each fix with the seeds it unblocks.

Options not taken: A (HOLD per bug, owner chooses fix-now or risk register) and B (fix nothing).

## 8. Constraints

- LAW-02: bot code only under `__tests__`; nothing in `src` imports it; no DOM.
- LAW-03: seeded only; two runs compared in-process; no `Math.random`, no time.
- LAW-07/§6: evidence for the PR includes the coverage table, the fixed-set duration, and one deep run (seed count, weeks, commands, failures).
- LAW-08: no `.github/`, no dependency, no skipped or weakened test.
- English only in repo text; never name other games.
- Performance: the fixed set's duration is measured and reported; slow product code found by the bot is recorded, not fixed (owner rule).

## 9. Approaches considered

| Approach | Trade-off | Verdict |
|---|---|---|
| Seeded loop over existing pieces, in a simulation test (this spec) | No dependency, no build step, runs in CI through `npm test` | **Chosen** (proposal §1, approved direction) |
| Property-test library (fast-check style) | Shrinking for free, but a new dependency | Rejected: dependency rule |
| Node tool in `tools/guard-bot.mjs` | Matches the proposal's wording, but needs a TS build or loader for `packages/*/src` | Replaced by the env-var deep run (§6) |
| Browser bot through the UI | Covers UI too, but slow, flaky, and SOLO-PLAYTEST rejected a `window` hook | Rejected for A1 |

## 10. Left to the plan

PR split (one PR, or a bot PR plus fix PRs per §7.8), exact seed and week counts from a measurement, the per-command argument generators, the fixed player draft, the replay folder name, and the Step 0 inventory of every command's argument shape.

## 11. Owner decisions (G1)

1. Spec approved: "Duyệt spec A1 (Recommended)".
2. §7 bug handling: "C: Sửa hết lỗi trong A1".

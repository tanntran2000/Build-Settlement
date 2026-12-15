# A1 Guard Bot Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** A seeded bot plays random well-formed and malformed commands through `executeCharacterLifeCommand` for many weeks, checks six properties after every command, turns every failure into a replayable JSON file, and A1 fixes every real bug it finds.

**Architecture:** Test-only code under `packages/simulation/src/__tests__/guard-bot/`: a command generator, a property checker and a run loop whose command executor can be swapped, so the bot's own tests prove it catches each kind of fault. A fixed set runs in `npm test`; the same file runs deep with environment variables. Product code changes only for bugs the bot finds, each shown to the owner first as a plan correction.

**Tech Stack:** TypeScript, Vitest, Node `node:crypto` (SHA-256). No new dependency.

**Spec:** `docs/superpowers/specs/2026-12-15-a1-guard-bot-design.md` on `docs/a1-guard-bot` at `242f3d3`, G1 approved by Tân, 2026-12-15, verbatim: "Duyệt spec A1 (Recommended)"; §7: "C: Sửa hết lỗi trong A1".

**Plan approval:** the owner (Tân) approved this plan on 2026-12-15, verbatim: "Duyệt plan, giao Step 0 (Recommended)". This includes the plan's own calls (Decisions 1–10, the one-PR shape, the file allowlist and Review Focus 1–5).

**Base:** `main` `2878e4d` (P7-D D4 #135).

---

## Global Constraints

- **LAW-02:** all bot code lives under `packages/simulation/src/__tests__/`; no file under `src` outside `__tests__` imports it; no DOM, no `window`.
- **LAW-03:** the bot draws only from its own `createSeededRandom(seed)`; never `Math.random`, `Date`, timers or wall-clock time; the bot never calls a game RNG.
- **LAW-04 / LAW-06:** the six properties of spec §4, exactly as written there.
- **LAW-08:** no `.github/`, no dependency, no `package.json` change, no skipped, weakened or `.fails` test, no seed removed to make a run pass.
- **Bug fixes (spec §7, owner "C"):** bot first; every distinct bug is shown with its replay before it is fixed and becomes a plan correction; smallest root fix in shared code; its replay is committed as a regression test (fails before, passes after); no rule, value, content or save-format change (that is a HOLD); no performance work; 2 failed attempts on one bug is a HOLD.
- **Time:** the fixed set adds ≤ 30 s to `npm test` on the Tester's machine; each bot test has an explicit timeout of 4× its measured time, rounded up to 10 s.
- **Copy:** English only in repo text; never name other games.
- **Step 0:** a read-only preflight HOLD before any edit (Task A1.0).
- **Tests:** RED before product edits; Claude dry-runs RED at the base.
- **Gates** at the exact head on a quiet machine: `git diff --check origin/main...HEAD`, lint, typecheck, `check:architecture`, `test:architecture`, `npm test`, build; then `CI=1 npm run test:smoke` in the same shell. The Builder runs tests only through `_shared/haven-run.cjs`.
- **Evidence (AGENTS.md §6):** `docs/verification/a1-guard-bot-pr<N>/` with the gate log, the coverage table, the fixed-set duration, one deep run summary and every replay file; `SHA256SUMS.txt` covers every file except itself.
- **Merge:** rebase onto the latest `main` and re-run gates and smoke at the rebased head before G5. Only dot or Tân merges.

## Decisions

1. **Files.**
   ```
   packages/simulation/src/__tests__/guard-bot/types.ts       GuardRun, GuardFailure, GuardResult, ReplayFile, PropertyId
   packages/simulation/src/__tests__/guard-bot/commands.ts    ALL_COMMAND_TYPES, drawCommand
   packages/simulation/src/__tests__/guard-bot/properties.ts  saveText, saveHash, checkStep
   packages/simulation/src/__tests__/guard-bot/run.ts         startSession, runGuard, toReplay, runReplay
   packages/simulation/src/__tests__/guard-bot-self.test.ts   the bot catches each fault (mutant executors)
   packages/simulation/src/__tests__/guard-bot.test.ts        fixed set, P4, P5, coverage, committed replays, deep mode
   packages/simulation/src/__tests__/fixtures/guard-bot/*.json  committed replay files (one per fixed bug)
   ```
2. **Types** (`types.ts`):
   ```ts
   export type PropertyId = 'P1' | 'P2' | 'P3' | 'P4' | 'P5' | 'P6';
   export interface GuardRun { seed: number; difficulty: DifficultyId; weeks: number }
   export interface GuardFailure { property: PropertyId; step: number; message: string }
   export interface GuardResult {
     commands: unknown[];               // every command sent, in order (plain JSON values only)
     hashes: string[];                  // SHA-256 of the save text after each step
     coverage: Record<string, { tried: number; accepted: number }>;  // keyed by ALL_COMMAND_TYPES plus 'MALFORMED'
     weeksPlayed: number; fallen: boolean; failure: GuardFailure | null;
   }
   export interface ReplayFile { version: 1; seed: number; difficulty: DifficultyId; weeks: number;
     commands: unknown[]; failingStep: number; property: PropertyId; message: string; saveHashBefore: string }
   export type Execute = (session: unknown, raw: unknown) => CharacterLifeCommandResult;
   ```
3. **Start.** `startSession(run)` = `createCharacterLifeSession(run.seed, DEFAULT_PLAYER_DRAFT, run.difficulty)`; a failed start throws (a bot bug, not a game bug). Seeds are uint32; Step 0 confirms what `createCharacterLifeSession` accepts.
4. **Generator** `drawCommand(session: CharacterLifeSessionState, random: () => number): unknown`.
   - With probability 0.8 a plausible command: pick a type from `ALL_COMMAND_TYPES`, weighted 3 for types whose preconditions hold now (phase, pending card, robbery, refusal, notice, revealed secret, owned NPC, free market slot) and 1 otherwise; fill its fields from the live state (current `expectedRevision`, real ids). The per-type field shapes come from the Step 0 inventory.
   - With probability 0.2 a malformed command, one class drawn uniformly: stale revision (−1), future revision (+1), unknown id, wrong-kind id (an NPC id where a tile id is expected), negative, fractional, `1e9`, `NaN` replaced by `null` (JSON-safe), string for number, missing key, extra key, unknown `type`, `null` command, array command, `{ "__proto__": ... }` key via `JSON.parse`.
   - `END_WEEK` is forced after 12 actions in a week; `NEXT_WEEK` is sent at once in the report phase (one malformed command first, 1 time in 4).
   - Every command is a plain JSON value, so a replay file holds it exactly.
5. **Properties** `checkStep(before: CharacterLifeSessionState, beforeText: string, result: CharacterLifeCommandResult | { thrown: unknown }, observe: boolean): GuardFailure | null` — spec §4 P1, P2, P3, P6 in that order; a `TypeError` whose message mentions read-only or frozen while executing is P2. `saveText(s)` = the `serializeCharacterLifeSave` text (throws if it fails); `saveHash(s)` = hex SHA-256 of that text.
6. **Run loop** `runGuard(run: GuardRun, opts?: { execute?: Execute; commands?: unknown[]; reloadAt?: number }): GuardResult`.
   - `structuredClone` then `deepFreeze` the session before each command; `opts.commands` replays a list instead of drawing; `opts.reloadAt = k` replaces the session after step k with `deserializeCharacterLifeSave(saveText(...))`.
   - Stops at the first failure, at `CITY_FALLEN` (`fallen: true`, not a failure), or after `weeks` End Weeks.
   - P4: `compareRuns(a: GuardResult, b: GuardResult): GuardFailure | null` — equal `commands` and `hashes`, else P4 at the first differing step.
   - P5: `compareReload(plain: GuardResult, reloaded: GuardResult): GuardFailure | null` — equal `commands` and final hash, else P5 at the first differing step after `reloadAt`.
7. **Fixed set** (counts confirmed by measurement in Task A1.2): 8 runs = seeds `1, 2, 3, 4` × difficulty `normal`, `easy`, 26 weeks each; P4 on seeds 1 and 2 (`normal`); P5 on every run with `reloadAt` = a step drawn from `createSeededRandom(seed ^ 0x5a5a5a5a)` over the run's length, plus one run reloading in the report phase.
8. **Deep mode.** `guard-bot.test.ts` reads `GUARD_BOT_SEEDS` (count), `GUARD_BOT_FIRST_SEED` (default 1000), `GUARD_BOT_WEEKS` (default 104), `GUARD_BOT_OUT` (absolute folder outside the repo). With `GUARD_BOT_SEEDS` set it runs only the deep block, both difficulties per seed, writes one `ReplayFile` per failure to `GUARD_BOT_OUT` and a `summary.json` (runs, steps, failures by property, coverage, milliseconds). Without `GUARD_BOT_OUT` it prints only. Without `GUARD_BOT_SEEDS` the deep block is skipped with Vitest's `describe.runIf` (new to this repo; Step 0 reports how the existing `GENERATE_CRIME_FIXTURES` opt-in avoids running in `npm test`, and the plan follows whichever is the house pattern).
9. **Replays.** `toReplay(run, result): ReplayFile`; `runReplay(file: ReplayFile): GuardResult` sends `file.commands` exactly as recorded and never redraws. Committed replays live in `fixtures/guard-bot/<property>-<short-name>.json`, UTF-8, LF, final newline; the test file runs each and expects `failure: null`.
10. **Bug list (owner "C").** The first full run of the fixed set plus a 50-seed deep run at the bot head is the bug list. One entry per root cause: replay file, property, failing step, cause with file:line, proposed fix and its files. It goes to the owner as a HOLD; each approved fix is a correction with its own file allowlist.

## File allowlist

```
PR A1  simulation tests: __tests__/guard-bot/{types,commands,properties,run}.ts (new),
       __tests__/guard-bot-self.test.ts (new), __tests__/guard-bot.test.ts (new),
       __tests__/fixtures/guard-bot/*.json (new)
       product files: none until a bug-fix correction names them
```

## Review Focus

1. **A command during the report phase** (after `END_WEEK`, before `NEXT_WEEK`): the bot does send such commands, and P1–P3 and P6 hold for each (S07: over 200 draws in the report phase, at least one is not `NEXT_WEEK`; a 4-week run checks each step).
2. **A fallen city:** after `CITY_FALLEN` one more command is refused and the state hash is unchanged; the run reports `fallen: true` and no failure (S08 builds the fallen state with the helper the existing crisis tests use; Step 0 names it).
3. **Reload while something is open** (a pending crisis card, robbery, refusal or notice, or the report phase): continuing after reload gives the same final hash (fixed-set P5 run in the report phase; S09).
4. **A replay recorded before a code change:** `runReplay` replays the recorded commands even if the generator would now draw others (S10).
5. **Odd command objects** from the malformed classes (`__proto__` key, array, `null`, string number): each is refused with a code and message, never thrown (S11).

---

## PR A1 — Guard bot and its fixes

### Task A1.0: Step 0 preflight (HOLD)

Read-only, at `main` `2878e4d`, pinned with `git show origin/main:<file> | sed -n`. Report:
1. For each of the 48 types in `ALL_COMMAND_TYPES`: its required fields and value types, the error codes it can return, and the state it needs to succeed (file:line of each check).
2. What `createCharacterLifeSession` accepts as a seed (`DEFAULT_PLAYER_DRAFT` is at `core/src/character/session.ts:40`); whether `deepFreeze` handles the full session; how `crime-fixtures.test.ts`'s `GENERATE_CRIME_FIXTURES` opt-in stays out of `npm test`.
3. Whether any existing test, fixture or config must change (expected: none); `vitest.config.ts` include covers the new files.
4. A first timing: one 26-week run with a stub generator (`END_WEEK`/`NEXT_WEEK` only), median of 3.
HOLD once with the report.

### Task A1.1: The bot and its self-tests

**Files:** `guard-bot/types.ts`, `commands.ts`, `properties.ts`, `run.ts`; test `guard-bot-self.test.ts`.
**Produces:** Decisions 2–6, 9: `ALL_COMMAND_TYPES`, `drawCommand`, `saveText`, `saveHash`, `checkStep`, `startSession`, `runGuard`, `compareRuns`, `compareReload`, `toReplay`, `runReplay`.

- [ ] **Step 1: RED** — `guard-bot-self.test.ts`, each with a mutant `execute` wrapping the real one:
  - S01 P1: the mutant returns `{ success: true, next: { ...next, npcs: 'x' } }` once → `failure.property === 'P1'` at that step;
  - S02 P2: the mutant writes `session.city.revision = 0` → `P2`;
  - S03 P3: the mutant returns `{ success: false, error: { code: '', message: 'x' } }` → `P3`;
  - S04 P6: the mutant throws `Error('boom')` → `P6`; a throwing observe path also gives `P6`;
  - S05 P4: a mutant with a call counter kept outside the session; on the second run, at step 3, it adds 1 to `next.player.purse.moneyMilli` → `compareRuns` gives P4 at step 3;
  - S06 P5: a mutant that keeps a `WeakSet` of the sessions it returned and, when handed a session it never returned (a reloaded one), adds 1 to `next.player.purse.moneyMilli` → `compareReload` gives P5;
  - S07–S11: Review Focus 1–5;
  - with the real executor and seed 1, `normal`, 4 weeks: `failure === null`, `commands.length > 0`, every command is `JSON.parse(JSON.stringify(c))`-equal to itself, and `runReplay(toReplay(...))` gives the same `hashes`.
- [ ] **Step 2:** run `guard-bot-self.test.ts`, expect FAIL (modules missing). Claude dry-runs RED at the base.
- [ ] **Step 3:** implement Decisions 2–6 and 9.
- [ ] **Step 4:** GREEN for `guard-bot-self.test.ts`; typecheck; commit `test(simulation): guard bot and its self-tests`.

### Task A1.2: Fixed set, deep mode and the bug list (HOLD)

**Files:** `guard-bot.test.ts`.
**Consumes:** Task A1.1.

- [ ] **Step 1:** write `guard-bot.test.ts`: the Decision 7 fixed set (each run: `failure === null`), P4, P5, coverage (every one of the 48 types has `tried ≥ 1` across the fixed set; the accepted table is printed), committed replays (none yet), the Decision 8 deep block.
- [ ] **Step 2:** run it at the bot head; measure the fixed set 3 times. If the median is over 30 s, HOLD with numbers (the plan sets fewer weeks or seeds; never a looser check).
- [ ] **Step 3:** deep run, 50 seeds × 2 difficulties × 104 weeks, `GUARD_BOT_OUT` outside the repo; time it and extrapolate to 500 seeds.
- [ ] **Step 4: HOLD — bug list.** Decision 10 report (`BUG-LIST.md` in the delivery folder) with every distinct failure from Steps 2–3, plus the coverage table (types never accepted in the deep run, with the reason). No product edit. If there are no failures, say so and go to Task A1.4.

### Task A1.3: Fixes (one per approved correction)

For each bug, in the order of its correction:
- [ ] **Step 1: RED:** commit its replay to `fixtures/guard-bot/`; `guard-bot.test.ts` runs it and fails with the recorded property at the recorded step.
- [ ] **Step 2:** the root fix in the files the correction names; nothing else.
- [ ] **Step 3:** GREEN: the replay, the fixed set, the owning package's tests; commit `fix(<package>): <what>` with the correction number and the owner quote in the body.

### Task A1.4: Gates and evidence

- [ ] **Step 1:** fixed set median of 3 ≤ 30 s; one deep run (500 seeds × 2 difficulties × 104 weeks, or the count the owner set in a correction from the Task A1.2 timing) with zero failures; coverage table.
- [ ] **Step 2:** gates and smoke (Global Constraints); push; Claude Tester at the exact head; Astra review; evidence; G5.

---

## Corrections

(none yet)

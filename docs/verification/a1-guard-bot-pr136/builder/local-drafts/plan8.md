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

### Correction 1 — A1 Step 0 decisions (2026-12-15)

Base `main` `2878e4d` (P7-D D4 #135 merged). Step 0 packet: `a1-guard-bot/STEP0-HOLD.md` (SHA-256 `7fa12790eb09865caabe908408810e0b2159ae5ce7105ce45487dfc248f097c0`), `STEP0-byte-inventory.json` (`b20b48e7bb50d40de42316dd4a306b484e8cbd3c3f5b0ef5bb35294fa7789950`), `STEP0-COMMAND-INVENTORY.md` (`5c6ac589d956025f556b31791cd00015f0c2b6690f701a32039abc8bcb4bf2ce`, 48 types confirmed) and `STEP0-RED-DESIGN.md` (`02a5f473301e53379fd1300135c3085c17f589c5dc3cda9ff397c68a62848cff`). Owner (Tân), verbatim, 2026-12-15: "Duyệt cả 6 theo đề xuất (Recommended)". The decisions:

0. **Task A1.0 item 4 moves to Task A1.2 Step 2** (Claude's own fix: the plan's Step 0 is read-only, so it cannot time a run).
1. **D01 — start draft.** `DEFAULT_PLAYER_DRAFT` has an empty `currentName` and cannot start a game (`core/src/character/session.ts:40–45`, `:103–107`). Decision 3 becomes: `createCharacterLifeSession(run.seed, { ...structuredClone(DEFAULT_PLAYER_DRAFT), currentName: 'Guard Keeper' }, run.difficulty)`. No product change.
2. **D02 — the save boundary.** The codec saves only Planning states (`persistence/src/character-life-save.ts:20`; the test `live Report never becomes a save`, `simulation/src/__tests__/character-life-command.test.ts:376`, pins this, and it stays). So:
   - `saveHash(s)` becomes the SHA-256 of `JSON.stringify(s)` (the exact live state) and is used for every step in every phase (P2 byte check, P4, P5 comparison).
   - P1 keeps `isLiveCharacterLifeSessionState(R.next)` for every success; the codec round trip (serialize, then deserialize, accepted) runs only when `R.next.city.phase === 'planning'`.
   - P5 `reloadAt` may only name a step that ends in Planning; reload uses the real codec.
   - Review Focus 3 loses its Report-phase case (the player cannot save in Report); the fixed set's "one run reloading in the report phase" is removed. Reloads with an open card, robbery, refusal or notice in Planning stay.
3. **D03 — S06.** The `WeakSet` mutant cannot work because every command gets a fresh clone. S06 becomes the alias mutant of `STEP0-RED-DESIGN.md` §S06: at the first success it makes `outside.tiles[11].knownBy` the same array as `tiles[10].knownBy` (both `[]`); `structuredClone` keeps the alias, the JSON codec splits it; at step 3 it adds 1 to `player.purse.moneyMilli` only when the two arrays are different objects; run 1 without reload, run 2 with `reloadAt` 2; `compareReload` gives P5 at step 3 and `compareReload(a, a) === null`.
4. **D04 — swallowed writes.** Product `catch` blocks (`character-life-command.ts:200` and the item, mansion, acquisition and interaction handlers named in the packet) turn a frozen-write `TypeError` into an ordinary refusal. So for every refused command, the bot also runs the same command on an unfrozen `structuredClone` of `S`; if that copy's `saveHash` differs afterwards, the step fails **P2** with the message `refusal changed its unfrozen input`. A self-test proves it with a mutant that writes to its input and then returns a refusal. An `EXECUTION_ERROR` refusal on its own is not a failure.
5. **D05 — forced End Week.** After 12 actions in a week the bot clears what blocks `END_WEEK`, in this order, as real recorded commands that count in coverage: an open crisis card → `CHOOSE_CARD_OPTION` with its first enabled option; a robbery → `ANSWER_ROBBERY` with the let-go answer; a pending refusal → `ANSWER_REFUSAL`; then `END_WEEK`. A deterministic counter, no wall clock. After the city falls, the bot sends exactly one more drawn command (Review Focus 2) and stops.
6. **D06 — replays.** `toReplay` takes only a failed result (`failure !== null`; it throws otherwise). Successful runs are replayed with `runGuard(run, { commands })`. `runReplay` is tested on a ReplayFile built from a mutant failure (S01) and must reproduce the same property and step.

### Correction 2 — A1 RED typecheck: core exports (2026-12-15)

RED report `a1-guard-bot/delivery/RED-REPORT.md`: `guard-bot-self.test.ts` (SHA-256 `1abe53279d18800fbaa8437dacc647a9d610cb1666d7b00b34255c8205600ce5`) gave 17 failed / 0 passed, all at the predicted `runGuard export is required` assertion. `npm run typecheck` failed with 56 TS6059 errors: the test imported `deepFreeze` and `createSeededRandom` from `../../../core/src/...`, outside the simulation package's `rootDir`; `@haven/core` does not export either (`core/src/index.ts`, 65 lines). Owner (Tân), verbatim, 2026-12-15: "Mở 2 hàm ra, làm tiếp (Recommended)". The fix:

1. `packages/core/src/index.ts` joins the A1 allowlist. GREEN appends exactly two lines, `export { deepFreeze } from './data/validate.js';` and `export { createSeededRandom } from './world/random.js';`; no other change, no behaviour change.
2. RED stays RED-first: the test reads both through `@haven/core` with `Reflect.get(core, 'deepFreeze')` / `Reflect.get(core, 'createSeededRandom')` and an explicit `typeof … === 'function'` assertion before use, so typecheck passes at the base; no relative import into another package. Bot code (`guard-bot/*.ts`) imports them from `@haven/core` once GREEN adds the exports.

### Correction 3 — A1 fixed-set size (2026-12-15)

Bot commit `d1068e4` (`test(simulation): guard bot and its self-tests`, tree `87c9283`): self-tests 17/17. Fixed set as in Decision 7 (8 runs × 26 weeks, P4 on two runs, P5 on all eight plus card/robbery/refusal checkpoints = 27 run records, 8,578 commands): 12/12 passed in each of three runs, **no game failure**, but the median was 121.89 s against the 30 s budget (`a1-guard-bot/delivery/BUG-LIST.md`). 48/48 types tried, 34 accepted at least once. Owner (Tân), verbatim, 2026-12-15: "Thu nhỏ bộ cố định (Recommended)". Decision 7 becomes:

1. **Fixed set (`npm test`):** 4 runs = seeds `1, 2` × `normal`, `easy`, **12 weeks** each.
2. **P4** on seed 1 `normal` only.
3. **P5:** one seeded Planning reload per run (as before, drawn from `createSeededRandom(seed ^ 0x5a5a5a5a)` over that run's length), plus at most one extra reload at an open card, robbery or refusal in Planning, the first such checkpoint found across the four runs.
4. **Kept:** all six properties on every step; every one of the 48 types tried at least once across the fixed set; the accepted table printed.
5. **Measure** three times; median ≤ 30 s. A second miss is a HOLD to the owner (anti-loop). Timeouts 4× measured, rounded up to 10 s.
6. **Depth moves to the deep run:** 50 seeds × both difficulties × 104 weeks now (Task A1.2 Step 3), and 500 seeds before the PR (Task A1.4). The bug list reports every type never accepted in the deep run with its reason; a generator change to reach one is proposed there, not made.

### Correction 4 — A1 generator reach (2026-12-15)

Commit `ee22dcb` (`test(simulation): guard bot fixed set and deep mode`, tree `2f9d2fe`): fixed set median 17.38 s (budget 30 s). Deep run 50 seeds × both difficulties × 104 weeks: 100 runs, 124,596 commands, 55,746 accepted, **no game failure**, wall 24 min 54 s. 48/48 types tried, 39 accepted; nine never accepted because the generator does not meet their prerequisites (`a1-guard-bot/delivery/BUG-LIST.md`): ENACT_LAW, REPEAL_LAW, EXTEND_WALL, CLEAR, BUILD_DEEP_SHAFT, PLACE_CRAFT_ORDER, CANCEL_CRAFT_ORDER, MOVE_TO_ROOM, SET_ROLE. Owner (Tân), verbatim, 2026-12-15: "Dạy bot 5 cách, chạy lại (Recommended)". So:

1. **Generator changes G01–G05, bot code only** (`guard-bot/commands.ts`, and `run.ts` only if needed): G01 legal law and lobby choice using the pure law-vote preview; G02 full wall prerequisites, preferring the missing building and its full staffing; G03 full deep-shaft plot, deposit and cost checks; G04 enabled workshop with present inputs, fee and queue space; G05 admit a bought NPC to an eligible Mansion room through `MOVE_NPC_HOME`, then pick only roles the pure role check allows.
2. **Still forbidden:** any product edit, any direct state write or constructed state, any game RNG call; the bot only reads pure queries and sends real commands. Malformed and invalid commands keep their share. `guard-bot-self.test.ts` stays byte-frozen and must still pass 17/17.
3. **Checks:** typecheck and lint; fixed set three timings, median ≤ 30 s, all 48 tried; deep run 50 seeds × 104 weeks again (new label). Target: each of the nine types accepted at least once. A type still at zero is reported with the refusal reason; a second failed attempt for the same type goes to the owner (anti-loop), not a third try.
4. Any game failure the deeper reach exposes goes to the bug list, with its replay, before any fix (Decision 10).
5. **500 seeds (Task A1.4)** run as ten 50-seed chunks with `GUARD_BOT_FIRST_SEED` = 1000, 1050, …, 1450, so each stays under the deep test's one-hour timeout (Claude's call; no timeout change).

### Correction 5 — A1 coverage accepted at 45/48 (2026-12-15)

Commits `77b51d9` (G01–G05) and `9482eab` (attempt 2, tree `d3ce0b9`): deep runs 50b and 50c (each 50 seeds × both difficulties × 104 weeks, ~111,000 commands) found **no game failure**; 45/48 types accepted. Still never accepted after two attempts (Correction 4 item 3): BUILD_DEEP_SHAFT (Deep Mining never completed under random play: 829 RESEARCH_REQUIRED), PLACE_CRAFT_ORDER (no recipe's inputs ever held: 862 bot fallbacks to RECIPE_UNKNOWN) and CANCEL_CRAFT_ORDER (no order placed). Owner (Tân), verbatim, 2026-12-15: "Chấp nhận 45/48, đi tiếp (Recommended)". So:

1. No more generator work in A1. The three types stay tried-but-never-accepted; the PR body and evidence README say so plainly.
2. `docs/verification/PLAYTEST-RISK-REGISTER.md` gains one entry in the evidence commit: the three unexercised commands, and that Deep Mining was never completed in 104 weeks of random play (balance to look at during playtest, not a defect).
3. Task A1.4 proceeds: 500 seeds as ten 50-seed chunks (Correction 4 item 5), then gates, smoke, push, Claude Tester, Astra, evidence and G5.

### Correction 6 — Astra round 1 fixes (2026-12-15)

PR #136 at `9482eab` (tree `d3ce0b9`). Builder gates 1–7 exit 0; smoke 553/1 (390px `workforce-draft-error` timeout on the Start screen), owner-approved rerun 554/0 (Tân, verbatim, 2026-12-15: "Chạy lại smoke 1 lần, pass thì push (Recommended)"). 500 seeds: 1,000 runs, 1,103,092 commands, no game failure, 47/48 types accepted (only BUILD_DEEP_SHAFT never). Astra round 1 (`a1-guard-bot/astra-review/astra-round1.md`, SHA-256 `e699e77f261868a9fa634e4b8816aebe413e5346bc2005b01cd7c51a1d4f9763`): FAIL, two P1 and four P2. Owner (Tân), verbatim, 2026-12-15: "Sửa cả 6". So, bot code only (`guard-bot/{commands,properties,run,types}.ts`, `guard-bot.test.ts`); `guard-bot-self.test.ts` stays byte-frozen and 17/17:

1. **F1 (P1) Replay keeps P4/P5.** A replay file carries what its property needs: P4 replays the tape twice and compares commands and each state hash; P5 carries the reload step and reloads there. A recorded P4 or P5 failure must still fail on replay while the fault is present.
2. **F2 (P1) Forced progress cannot loop.** A forced command (END_WEEK, NEXT_WEEK, forced answer) that is refused, or does not advance, within a small fixed number of tries is a recorded, replayable failure. The same check applies on tape playback. No timeout change.
3. **F3 (P2, Claude) Deep Shaft wording.** The PR body and evidence README report: 0 shaft builds in 10,253 attempts, 7,977 RESEARCH_REQUIRED, and the later refusals seen (436 not enough resources, 185 not a mine). C5's owner quote stays verbatim. The PLAYTEST-RISK-REGISTER entry (C5 item 2) uses this wording, not "Deep Mining never completed".
4. **F4 (P2) Fall check both ways.** Termination on CITY_FALLEN is accepted only when the pre-command crisis stage is fallen. A CITY_FALLEN refusal in a live city, or any other outcome in a fallen city, is a recorded failure (no bare throw).
5. **F5 (P2) Missing error fields.** A refusal with no `error` object, or missing code or message, keeps its P3 failure record; diagnostics never dereference absent fields.
6. **F6 (P2) Population conservation.** A new guard check compares total headcount (society cohorts plus named NPCs, counted once each) before and after each accepted command, and fails when a command changes it by anything other than the change that command type allows. Any game failure this finds goes to the bug list with its replay before any fix (Decision 10, and "C: Sửa hết lỗi trong A1").
7. **Checks:** a new self-check per fix lives in a new test file (not the frozen one); typecheck, lint; fixed-set three timings, median ≤ 30 s; deep run 50 seeds × 104 weeks (new label). The 500-seed run is not repeated unless F6 finds a game failure. Then gates, smoke, push, Claude Tester, Astra round 2.

### Correction 7 — Astra round 2 fixes (2026-12-15)

Commit `f9f086a` (tree `524ac42`): Builder gates 1–7 exit 0, smoke 554/554, deep-50 no failure. Astra round 2 (`a1-guard-bot/astra-review/astra-round2.md`, SHA-256 `787add7e2891f97af5f1ee4d1cb5f9bb80ccbd4cf6c2e3e67721df2028709a70`): FAIL; F3, F4, F5 met; one P1, three P2, two P3. Owner (Tân), verbatim, 2026-12-15: "Sửa cả 4, Astra lần 3 (Recommended)". So, same files and limits as Correction 6 (8-path allowlist; `guard-bot-self.test.ts` byte-frozen and 17/17; the existing `guard-bot-fixes.test.ts` tests stay and keep passing; new tests may be added to that file):

1. **R1 (P1) P4 draw divergence.** A P4 record keeps both runs' command tapes. Playback compares the two recorded tapes and their per-step hashes, so a P4 failure caused by the generator drawing different commands still fails on replay while the fault is present, and passes after its removal. Exact recorded-command dispatch for the existing replay contract stays.
2. **R2 (P2) Forced-progress provenance.** The F2 bound counts only commands that are the actual forced action for the current state (right type and the state-dependent arguments, such as current revision and week). A taped stale or wrong-argument command is an ordinary refusal, not a stall.
3. **R3 (P2) Separate population counts.** The F6 check compares cohort totals and named-roster totals separately against each one's allowed change, so offsetting +1/−1 errors fail.
4. **R4 (P2) Checkpoint on any reloaded failure.** When the failed execution used a reload, its record keeps and applies the checkpoint whatever the property (P1, P2, P3, P5, P6). A plain record without reload keeps the frozen version-1 shape.
5. **R5 (P3) Checkpoint reach.** Accepting a fixture with a checkpoint requires that playback actually reaches it.
6. **Checks:** RED first for R1–R5 (new tests fail for the predicted reason), then typecheck, lint, self 17/17, fixes file all pass, fixed-set three timings (median ≤ 30 s), deep run 50 seeds × 104 weeks (new label), gates, smoke, push, Claude Tester, Astra round 3. Anti-loop: if Astra round 3 still finds R1 open, it goes to the owner, not a third fix.

### Correction 8 — R2 check before dispatch (2026-12-16)

Clarification of Correction 7 item 1 (Claude, a brief error, given to the Builder during fix 2): a version-2 P4 fixture keeps both historical tapes and their hashes as evidence. Its replay verdict regenerates two runs from the recorded seed, difficulty and checkpoint with the current generator. It fails while the draw fault exists and passes once the fault is removed. Plain and version-1 replay (frozen S10) still dispatch recorded commands exactly.

Commit `bcf31a7` (tree `ddef20d`): Builder and Claude Tester gates 1–7 exit 0 (unit 4,130), smoke 554/554 each. Astra round 3 (`a1-guard-bot/astra-review/astra-round3.md`, SHA-256 `3cac2a5c94eef7b79e46593b076fc815b1bed531ba5ad784d633c6c66206ae7c`): FAIL with no P1. R1, R3, R4 and R5 met. One P2 on R2: the forced-action match is evaluated on the command after dispatch, so an executor that mutates the command can escape the three-attempt bound. R2 has now failed twice (anti-loop). Owner (Tân), verbatim, 2026-12-16: "Sửa nhỏ R2, Astra xem lại riêng R2 (Recommended)". So:

1. **R2b.** The forced-action match uses the command as submitted (the pre-dispatch copy), never the object after dispatch. Same files and limits as Correction 7. The 16 tests in `guard-bot-fixes.test.ts` stay unchanged, and the new test is added there.
2. **Test (RED first):** Astra's counterexample: 12 valid levies, then three correct week-1, revision-12 END_WEEK commands, with an executor that decrements the revision in place before the real dispatcher. It must end in P6 at step 15, on run and on replay. The stale-at-entry control still reaches its valid fourth attempt.
3. **Checks:** self 17/17, fixes file all pass, typecheck, lint, fixed set three timings (median ≤ 30 s), gates, smoke, push, Claude Tester. No new deep run: the change touches only the stall check. Astra round 4 reviews R2b only. Another R2 failure goes to the owner.

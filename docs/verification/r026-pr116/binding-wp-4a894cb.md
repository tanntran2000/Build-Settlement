# R-026 End Week performance Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Status:** approved by the owner (G1), 2026-12-02. Owner (Tân), verbatim: "R-026 tối ưu perf"; "Trung vị dưới 50 ms"; "Duyệt cách A"; "Duyệt thiết kế"; "Duyệt G1".

**Goal:** Remove repeated full-session checks and repeated copies inside one Character Life command so End Week at 100 NPCs gains clear headroom under the 50 ms median budget, with byte-identical results and no weaker check.

**Architecture:** `executeCharacterLifeCommand` validates the incoming session once and the finished session once. Its city path calls new internal (not re-exported) functions that run the World NPC and Tile Trial command logic on an already-validated session. The exported `executeWorldNpcCityCommand` and `executeTileTrialCommand` keep their checks and become thin "validate, then call the internal function" wrappers.

**Tech Stack:** TypeScript, Vitest, Node 24, the Mansion R4 perf harness (`measure-mansion-week.mjs`, `f3-rule.mjs`).

**Spec:** `docs/superpowers/specs/2026-12-02-r026-end-week-perf-design.md` on `docs/r026-perf` (`e9f48c6`, SHA-256 `7146156371c7bed7a3abd5e34d4defcdfd75a1e9f06e43f79ec4cbae67fae498`).

**Base:** `main` `e2f4b781cde09950458cf92067aad5e317656b64` (tree `74af591e4a9567559b543e47b4054546bb145730`). **Branch:** `perf/r026-end-week`. **Roles:** Builder Codex Sol 6.1 xhigh (new T3 thread), Reviewer Astra 6.2 high, Claude Tester; only dot or Tân merges.

## Global Constraints

- LAW-02: `packages/core` and `packages/simulation` stay pure TypeScript; no DOM, no new dependency, no `package.json` or lockfile change.
- LAW-03: for the same session and command, the result (`next`, `report`, every error code and message) is byte-identical to `main`.
- LAW-04: a failed command changes nothing; the final `isLiveCharacterLifeSessionState(next)` check stays exactly as strict as on `main`.
- LAW-06: no ruleset bump (stays `tile-society-15`), no save format change, no save upgrade, no change to `packages/persistence`.
- LAW-08: no CI or test weakening: no raised timeout, no skipped or relaxed test, no budget change, no `.github/` edit.
- The exported API of `@haven/simulation` keeps the same names, signatures and checks. New internal modules are **not** re-exported from `packages/simulation/src/index.ts`.
- No change to game rules, numbers, UI, `packages/core`, `packages/content`, fixtures or golden files (`catalog-golden.json` bytes unchanged).
- File size heuristic (AGENTS.md §2.1): split by responsibility, not by line count.

## Decisions

| # | Decision | Why |
|---|---|---|
| D1 | `executeCharacterLifeCommand` calls `isLiveCharacterLifeSessionState(session)` once and reuses the result for the fallen-city test and every branch guard. The final `isLiveCharacterLifeSessionState(next)` stays. | Today the input check runs twice on every command. |
| D2 | The dispatcher's city path (`BUILD`, `REPLACE`, `UPGRADE`, `SET_WORKERS`, `SET_ENABLED`, `END_WEEK`, `NEXT_WEEK`, `ASSIGN_NPC`, `UNASSIGN_NPC`, `MOVE_NPC_HOME` and the society actions) calls the internal functions of D3 instead of the exported ones. `ANSWER_NOTICE`, item, purse, Mansion and acquisition commands change only by D1. | Their input is already validated by D1. |
| D3 | New internal modules: `tile-trial-apply.ts` exports `applyTileTrialCommand(state: TileTrialState, raw: unknown, ctx: ItemWeekContext \| undefined, occupiedHomeTileIds: ReadonlySet<string> \| undefined, levyPenalty: number, mansion: MansionWeekCharge \| undefined, checkResult: boolean): TileTrialResult`; `world-npc-apply.ts` exports `applyWorldNpcCityCommand(session: NpcWorldSessionState, raw: unknown, ctx: ItemWeekContext \| undefined, levyPenalty: number, mansion: MansionWeekCharge \| undefined, checkResult: boolean): WorldNpcCityResult` and `applyWorldNpcCommand(session: NpcWorldSessionState, raw: unknown): WorldNpcResult`. They hold the bodies moved from `tile-trial.ts` and `world-npc.ts` without the full input checks. | Internal names stay out of the public API (`index.ts` uses `export *` on `tile-trial.js` and `world-npc.js`). |
| D4 | `applyTileTrialCommand` keeps the cheap `!state.society \|\| !state.goodsStock` test with the same `INVALID_STATE` code and message, and every command-level test (fallen city, fields, revision, phase, pending card). It drops only the full `isTileTrialState(state)` input check. | `isLiveCharacterLifeSessionState` does not require `society` or `goodsStock`; error codes must not change. |
| D5 | The Tile Trial result check `isTileTrialState(next)` (code `INVALID_PLAN`) stays for every command except `END_WEEK` (`checkResult = type !== 'END_WEEK'`). | `SET_WORKERS` and `BUILD` tests pin `INVALID_PLAN` (`character-life-command.test.ts:195`, `order-commands.test.ts`). An End Week that breaks the city is a bug path; the final full check still catches it and nothing changes. Refines design §2, which skipped it for every command. |
| D6 | Copies: Task 2 removes a copy only when Step 0 attributes at least 0.5 ms of median End Week time to it and the copy only duplicates one made earlier in the same command. Exported functions never start mutating their input; an internal function may write into a copy made earlier in the same command. | Design §3; keeps the change small and safe. |
| D7 | Perf pass rule (predeclared, `r026-rule.mjs`), per difficulty (Normal, Easy) on the two Mansion R4 fixtures: (a) head pooled median End Week < 50 ms; (b) base median − head median > max(\|A2−A1\|, Q87.5(\|A/A block shift\|)); (c) every sampled head result hash equals the base result hash. p95 and the first End Week in a fresh process are reported, not gated. | Design "Measurement"; the noise band lesson from Mansion R3/R4. |

## File allowlist

- Modify: `packages/simulation/src/character-life-command.ts`, `packages/simulation/src/tile-trial.ts`, `packages/simulation/src/world-npc.ts`.
- Create: `packages/simulation/src/tile-trial-apply.ts`, `packages/simulation/src/world-npc-apply.ts`, `packages/simulation/src/__tests__/end-week-checks.test.ts`.
- Task 2 only, and only for copies D6 selects: `packages/simulation/src/npc-life-week.ts`, `packages/simulation/src/society-week.ts`, `packages/simulation/src/tile-trial-week.ts`, `packages/simulation/src/household-week.ts`.
- Any other file: HOLD.

## Review Focus

1. A `BUILD` or `SET_WORKERS` beyond capacity through `executeCharacterLifeCommand` must still fail with `INVALID_PLAN` and change nothing (D5).
2. A broken session passed to the exported `executeWorldNpcCityCommand` / `executeTileTrialCommand` (UI `world-session.ts`, tests) must still fail with the same code as on `main`.
3. A session without `goodsStock` through the dispatcher must fail with the same code and message as on `main` (D4).
4. The input session object must be unchanged after any command, success or failure (copy removal must not mutate it).
5. A fallen city must still return `CITY_FALLEN` before any other check (D1 reuse must not reorder it).

Each line has a test in Task 1 or Task 2.

---

### Step 0: Preflight and baseline (HOLD gate)

- [ ] **0.1 Preflight.** Worktree clean at `origin/main` `e2f4b78`; `npm ci`; Node 24; laptop plugged in, lid open, keep-awake on; quiet machine (mean CPU ≤ 15 %, ports 4173/4174 free) before any measurement. Any failure: HOLD.
- [ ] **0.2 Baseline call counts.** With the counting mock of Task 1 Step 1 applied to `main`, record the calls made from simulation modules during one `END_WEEK` and one valid `BUILD`, in the order `isLiveCharacterLifeSessionState` / `isTileTrialState` / `isWorldNpcList` / `isWorldSessionState`. Expected on `main`: `END_WEEK` 3 / 3 / 1 / 1; `BUILD` 3 / 3 / 1 / 1. Also record the `structuredClone` call count for one `END_WEEK` and the `{ success, error }` of `END_WEEK` on a session without `city.goodsStock`. Any count different from the expected values: HOLD.
- [ ] **0.3 CPU profile.** Adapt Mansion R3 `profile-end-week.mjs` (`docs/verification/mansion-r3-pr112/builder/local-drafts/delivery/R3.4/attribution/`) to `main` and the fixtures `normal-full-mansion-v15.json` (SHA-256 `b6bf70db416d67c1eb6f1b6240ce49b45760273bdb19a5ed6df01cec0a04094f`) and `easy-full-mansion-v15.json` (`a89defdce79b20884ea09c7b3158374bbb050869fbf99a9171e024e8cbc087b7`), copied from `C:/Users/Admin/.t3/local-drafts/mansion-r4/delivery/perf/fixtures/`. Attribute End Week samples to: session checks (core `is*` / `validate*`), `structuredClone` per call site, everything else. Write `delivery/step0/attribution.json` with per-site millisecond medians.
- [ ] **0.4 HOLD rule.** If checks plus copies are below 50 % of End Week samples on either difficulty, HOLD and report. Otherwise list the copy sites with ≥ 0.5 ms median (D6) as the Task 2 list (it may be empty) and continue.

### Task 1: One input check per command

**Files:** modify `character-life-command.ts`, `tile-trial.ts`, `world-npc.ts`; create `tile-trial-apply.ts`, `world-npc-apply.ts`, `__tests__/end-week-checks.test.ts`.

**Interfaces:** Produces D3's `applyTileTrialCommand`, `applyWorldNpcCityCommand`, `applyWorldNpcCommand` (internal). Exported functions unchanged in name, signature and behaviour.

- [ ] **Step 1: Write the tests** in `end-week-checks.test.ts`. Use `vi.mock('@haven/core', …)` with `importOriginal`, wrapping the four checks in `vi.fn` passthroughs; build the session as `make-catalog-golden.ts` does (seed 42).
  - `END_WEEK runs one full input check and one full output check`: after one `END_WEEK`, counts are 2 / 0 / 0 / 0.
  - `BUILD keeps the Tile Trial result check`: after one valid `BUILD`, counts are 2 / 1 / 0 / 0.
  - `SET_WORKERS over capacity still fails with INVALID_PLAN and changes nothing` (Review Focus 1): same setup as `character-life-command.test.ts:195`; `error.code === 'INVALID_PLAN'`; the session `toEqual` its pre-command copy.
  - `exported city commands still reject a broken session` (Review Focus 2): `executeTileTrialCommand({}, …)` and `executeWorldNpcCityCommand({ city: {}, outside: {}, npcs: [] }, …)` return `INVALID_STATE` with today's messages.
  - `a session without goodsStock fails as on main` (Review Focus 3): delete `city.goodsStock`; `executeCharacterLifeCommand(…END_WEEK)` returns the `{ success, error }` recorded in Step 0.2 (written into the test).
  - `a fallen city returns CITY_FALLEN first` (Review Focus 5): `crisis.stage = 'fallen'` plus a stale `expectedRevision`; the code is `CITY_FALLEN`.
- [ ] **Step 2: Run and see the count tests fail.** `npx vitest run packages/simulation/src/__tests__/end-week-checks.test.ts`. Expected: the two count tests FAIL (3 / 3 / 1 / 1 found); the four behaviour tests PASS on `main`. Save the output as `delivery/task1/red.txt`.
- [ ] **Step 3: Implement D1–D5.** Move the bodies into `tile-trial-apply.ts` and `world-npc-apply.ts`; the exported functions keep their input checks and call the internal ones with `checkResult: true`; `executeCharacterLifeCommand` computes `const live = isLiveCharacterLifeSessionState(session)` once and calls the internal functions with `checkResult = type !== 'END_WEEK'`.
- [ ] **Step 4: Run the new tests and the simulation suite.** `npx vitest run packages/simulation`. Expected: all PASS, including `catalog-golden.test.ts` with unchanged fixture bytes.
- [ ] **Step 5: Commit** `perf(simulation): validate each Character Life command once on input` (message from a file; check the committed blobs for 0 CR bytes).

### Task 2: Remove duplicate copies (Step 0 list only)

Skip this task and record "Task 2 empty" if Step 0.4 listed no site.

- [ ] **Step 1: Write the tests.** `End Week makes no second copy of <site>`: spy on `globalThis.structuredClone` around one `END_WEEK`; the count equals the Step 0.2 `main` count minus the number of removed sites. `the input session is unchanged after END_WEEK` (Review Focus 4): deep-compare the input with its pre-command `structuredClone` after a success and after a `WEEK_MISMATCH` failure.
- [ ] **Step 2: Run and see the count test fail.** Save as `delivery/task2/red.txt`.
- [ ] **Step 3: Implement.** For each listed site, an internal variant writes into the copy made earlier in the same command; the exported function keeps copying (D6).
- [ ] **Step 4: Run** `npx vitest run packages/simulation`. Expected: all PASS; `catalog-golden.json` unchanged.
- [ ] **Step 5: Commit** `perf(simulation): reuse the End Week copy for <sites>`.

### Task 3: Measurement, gates and delivery

- [ ] **Step 1: Perf harness.** Copy `measure-mansion-week.mjs` and `f3-rule.mjs` from `C:/Users/Admin/.t3/local-drafts/mansion-r4/delivery/perf/` into `delivery/perf/`; set the base to `e2f4b781cde09950458cf92067aad5e317656b64`; add the D7(c) assertion (`hashA === hashB` per difficulty); write `r026-rule.mjs` implementing D7 (a)–(b) and record its SHA-256 in `delivery/perf-predeclared.json` **before** the first measured run. Drop the isolated `runMansionWeek` rule (not part of R-026).
- [ ] **Step 2: Measure** on a quiet machine: 16 alternating AB/BA blocks, 24 dispatches per side per block, A/A control, both difficulties; plus 10 alternating fresh-process pairs per difficulty timing the first End Week (report-only). Expected: `r026-rule.mjs` exit 0. Any rule miss, hash mismatch or noisy control: HOLD (no re-run without the owner).
- [ ] **Step 3: Gates 1–7 and full smoke** at the exact head, in AGENTS.md §6 order, then `CI=1 npm run test:smoke`; quiet machine first. Any failure: HOLD.
- [ ] **Step 4: Bundle.** Record JS+CSS gzip at head and at `main`; the change must add no more than 1,024 B (R-033 stays separate).
- [ ] **Step 5: Push and report.** Push `perf/r026-end-week`; `delivery/` holds Step 0, RED logs, perf raw and rule output, gates, smoke, bundle and `SHA256SUMS.txt` (fixtures and files ≥ 200 KiB by hash only). Do not open the PR; Claude opens it after the Tester run.

## Lessons applied

- Quiet-machine wait before perf, gates and smoke; laptop plugged in, lid open, keep-awake on (DEPS-01 HOLDs, Mansion R4).
- Commit messages from a file; committed blobs checked for CR bytes; no line-ending override (DEPS-01).
- The Builder runs no event-log or host tooling; Claude does the sleep check and the Tester run.
- Perf decisions use a predeclared rule and the A/A noise band, never a single earlier run (Mansion R3/R4 addenda in R-026).
- Exact-head evidence in git under `docs/verification/r026-pr<N>/` before G5 (AGENTS.md §6).
- AGENTS.md §4: two fix rounds at most; any extra round, re-run or deviation needs the owner's words.

## Corrections

### Correction 1 — command runner (2026-12-02)

Owner (Tân), verbatim: "Dừng, xem lại"; "Duyệt cách A".

- **Cause:** Builder HOLD at Step 0.1. The Builder's PowerShell capture wrapper ran `npm ci` with `$ErrorActionPreference = 'Stop'`; npm's normal stderr warning (`npm warn allow-scripts`, `esbuild@0.25.12` postinstall) ended the shell with exit 1 and npm's own exit code was not recorded. npm reported 190 packages added and 0 vulnerabilities; `npm ls --depth=0` in the worktree later returned exit 0. The same warning appeared in DEPS-02 with exit 0.
- **Rule from now on:** the Builder runs every shell command of this WP (setup, tests, gates, smoke, perf, git) through a Node runner built on `child_process.spawnSync` that records the command, its full stdout and stderr, the real exit code and UTC times, following `C:/Users/Admin/.t3/local-drafts/deps-02/run-builder.cjs`. A non-zero exit code is a failure; text on stderr alone is not. No PowerShell wrapper with `$ErrorActionPreference = 'Stop'` around a native command.
- **Release:** one re-run of `npm ci` through that runner, then Step 0.1 onward as written. The first attempt's evidence stays in `delivery/step0/`.

### Correction 2 — role split for measurement (2026-12-02)

Owner (Tân), verbatim: "Duyệt cách B".

- **Cause:** Builder HOLD 2 at Step 0.2. `npm ci` (re-run) exit 0; the baseline Vitest run exit 0 with 3/3 tests passing and both count vectors asserted at 3 / 3 / 1 / 1 as expected; the Builder's own parser then found none of its console rows in the captured stdout and its runner exited 1. The `structuredClone` count and the missing-`goodsStock` result were not recorded. Both HOLDs in this WP came from the Builder's own measurement tooling, not from product code (AGENTS.md §4 escalation).
- **New split:**
  - **Claude (Tester)** does all measurement: the rest of Step 0.2 (clone count, missing-`goodsStock` result), Step 0.3 profile, Step 0.4 gate and Task 2 list, and Task 3 Steps 1–2 (harness, predeclared rule, measured run). Claude's scripts and raw output go under `C:/Users/Admin/.t3/local-drafts/r026/claude-tester/` and into the PR evidence. Claude tests its scripts before the recorded run.
  - **Builder** does Task 1, Task 2 (on Claude's Step 0.4 list) and Task 3 Steps 3–5 (gates, smoke, bundle, push), with the Correction 1 runner. The Builder's Step 0.2 count test file may become the Task 1 test file; console logging is removed from it.
- Step 0.2 counts 3 / 3 / 1 / 1 are taken from the Builder's passing assertions (`delivery/step0/counts.txt`); Claude records the two missing values.

### Correction 3 — two test specs (2026-12-03)

Owner (Tân), verbatim: "Duyệt correction 3".

- **Cause:** Builder HOLD 3 at the Task 1 RED run: 3 failures instead of the expected 2. Both count tests failed as expected (3 / 3 / 1 / 1). The third failure came from the WP's own test spec (Orchestrator error): `crisis.stage = 'fallen'` alone is not a valid session (`packages/core/src/trial/crisis.ts:31` requires a `fallCause`), so the dispatcher returned `INVALID_STATE` instead of `CITY_FALLEN`. The Builder also found that the brief's Task 2 clone-count expectation ("drops by the NPC count versus main") ignored the 4 template copies Task 1 already removes.
- **Fix 1 (Review Focus 5 test):** set `crisis.stage = 'fallen'`, `crisis.fallCause = 'rebellion'` and `pendingCard = null` (as `crisis-commands.test.ts:56`), plus a stale `expectedRevision`; expected `error.code === 'CITY_FALLEN'`. It must pass on `main` in the RED run.
- **Fix 2 (Task 2 count test):** compare with the count after Task 1 is GREEN, not with `main`. The Task 2 RED run records the post-Task-1 `structuredClone` count of one `END_WEEK` on the `life()` session; the test expects that count minus the session's NPC count.
- **Release:** re-run the Task 1 RED (expected: exactly the 2 count tests fail, the other 4 pass), then continue as written.

### Correction 4 — existing dispatcher tests in the allowlist (2026-12-03)

Owner (Tân), verbatim: "Duyệt correction 4".

- **Cause:** Builder HOLD 4 before any production change (the Task 1 RED re-run matched Correction 3). Four existing cases in `packages/simulation/src/__tests__/character-life-command.test.ts` spy on the exported `world-npc.ts` handlers (lines 313–329: exact-once calls and raw-command identity for BUILD / ASSIGN_NPC; lines 346–355: injected invalid successful output must give `EXECUTION_ERROR` with the input unchanged). D2 moves the dispatcher to the internal `world-npc-apply.ts` handlers, so these cases would stop reaching it. The allowlist missed this file (Orchestrator error).
- **Allowlist change:** add `packages/simulation/src/__tests__/character-life-command.test.ts`, for these four cases only.
- **Allowed edit:** add a namespace import of `../world-npc-apply.js` (keep the existing `../world-npc.js` import used by the parity helper); retarget the two detachment cases to `applyWorldNpcCommand` / `applyWorldNpcCityCommand` (city handler arguments `world, raw, undefined, 0, undefined, true` per D3), keeping the exact-once, raw-identity, nested-mutation and input-equality assertions; retarget the two invalid-output cases to the same internal functions, keeping the invalid NPC age, `EXECUTION_ERROR` and unchanged-input assertions. No test is deleted, skipped, weakened or given a longer timeout; no other case in the file changes.
- **Release:** continue from the verified Task 1 RED re-run as written.

### Correction 5 — Astra round 1 parity fixes (2026-12-03)

Owner (Tân), verbatim: "Duyệt cách A".

- **Cause:** Astra round 1 FAIL at `bcb602c` (T3 `mcp:88a71a4f-437e-486b-b954-d4a51c21b58c`, `astra-round1.md` SHA-256 `3697f38ea8569d37fc3483e67bfd3dce2b613ab9857854bbd5be97dd2b1e8ad5`), three P1 parity breaks, all from this WP's design (Orchestrator error), not from the Builder:
  1. D1/D2 assumed `isLiveCharacterLifeSessionState` covers `executeWorldNpcCommand`'s `isNpcWorldSessionState` check. It does not: the Planning map is not compared with the template. A swapped tile pair plus `UNASSIGN_NPC` gives `INVALID_STATE` on `main`, success at head.
  2. D5 skipped the Tile Trial result check for `END_WEEK`. An End Week whose result breaks the city gives `INVALID_PLAN` on `main`, `EXECUTION_ERROR` at head.
  3. Task 2 dropped the per-NPC life copy. Two NPCs sharing one life object (in memory) get one weekly update each on `main` (stress 50 → 45), two at head (→ 40).
- **Claude dry-run** in the Builder worktree at `bcb602c`, then restored byte for byte (evidence `C:/Users/Admin/.t3/local-drafts/r026/claude-tester/c5-red/`): the three tests below fail at `bcb602c` (3 failed, exit 1) and pass with `main`'s four dispatcher-path files (3 passed, exit 0). With the patch below: `npm run typecheck` exit 0, `npx vitest run packages/simulation` 68 files / 1,426 tests passed, eslint on the 8 files exit 0.
- **Decision changes:**
  - D1/D2: `ASSIGN_NPC`, `UNASSIGN_NPC` and `MOVE_NPC_HOME` go back to the exported `executeWorldNpcCommand` (its checks and error order as on `main`). The city path keeps D2.
  - D5 is withdrawn: the Tile Trial result check runs for every command. The `checkResult` parameter is removed from `applyTileTrialCommand` and `applyWorldNpcCityCommand` (D3 signatures lose their last parameter).
  - Task 2 is reverted: `npc-life-week.ts` returns to its `main` bytes; the dispatcher calls `runNpcLifeWeek` again (`applyNpcLifeWeek` no longer exists).
- **Exact change:** the patch `c5-dryrun.patch` (SHA-256 `b20cbd6787b681ae9139bd5bdb2a2ccd59aa58a685378b2f4733db40bf063523`, 8 files, +55 / −27, all on the allowlist):
  - `character-life-command.ts`: import and call `executeWorldNpcCommand` for the NPC trio; drop the `false` / `true` result-check arguments; `applyNpcLifeWeek` → `runNpcLifeWeek`.
  - `tile-trial-apply.ts`, `world-npc-apply.ts`, `world-npc.ts`, `tile-trial.ts`: remove the `checkResult` parameter and its arguments; line 192 becomes `if (!isTileTrialState(next))`.
  - `npc-life-week.ts`: `main` bytes.
  - `end-week-checks.test.ts`: the END_WEEK count test becomes `END_WEEK runs one full input check, the Tile Trial result check and one full output check` with `[2, 1, 0, 0]`; the clone test becomes `End Week makes no extra copy` with `POST_TASK1_END_WEEK_CLONES` (15); three new tests: `an NPC command on a reordered Planning map fails with INVALID_STATE as on main`, `an END_WEEK whose result breaks the city fails with INVALID_PLAN as on main`, `two NPCs sharing one life record each get one weekly update`.
  - `character-life-command.test.ts`: the ASSIGN_NPC detachment and invalid-output cases spy on `executeWorldNpcCommand` from `../world-npc.js` again (as on `main`); the BUILD cases keep `applyWorldNpcCityCommand` with arguments `world, raw, undefined, 0, undefined`. Every assertion stays; nothing is deleted, skipped, weakened or given a longer timeout.
- **Perf:** the predeclared D7 rule and `r026-rule.mjs` / `r026-measure.mjs` are unchanged; Claude re-measures base `e2f4b78` against the new head. A rule miss is a HOLD for the owner.
- **Release:** the Builder applies the patch with the shared runner (check, apply, typecheck, simulation tests, commit, quiet, gates, quiet, smoke, push), all at new labels. Then Claude Tester (perf, gates, smoke, bundle) and Astra round 2 on the new head.

### Correction 6 — Astra round 2 command read (2026-12-04)

Owner (Tân), verbatim: "Duyệt cách A".

- **Cause:** Astra round 2 FAIL at `82baa78` (T3 `mcp:69c94d5b-053d-4733-a82e-8bf3c45497cf`, `astra-round2.md` SHA-256 `0717e5633b10b11617582b9fd61d7a2c24db1e3a50c8689f91c7fe9f3d0fc63e`). All three round-1 P1s are closed. Two new P1s, both only reachable with a JavaScript Proxy whose answers change between reads; Astra found no difference for ordinary data:
  1. The exported `executeWorldNpcCommand` was split into a wrapper and `applyWorldNpcCommand`, so it reads `expectedRevision` three times instead of `main`'s two. A command that turns stale on its third read succeeds on `main` and gives `STALE_COMMAND` at head. The repository already pins single-capture command reads (`society-command-transaction.test.ts`, "uses one captured live command snapshot instead of rereading Proxy fields").
  2. D1 runs `isLiveCharacterLifeSessionState` once per command where `main` ran it up to twice. A session Proxy whose second prototype inquiry throws is refused on `main` and accepted at head.
- **Claude dry-run** in the Builder worktree at `82baa78`, then restored (evidence `C:/Users/Admin/.t3/local-drafts/r026/claude-tester/c6-red/`): the test below fails at `82baa78` (2 failed, `STALE_COMMAND`, exit 1) and passes with `main`'s `world-npc.ts` (2 passed, exit 0). With the patch: `end-week-checks.test.ts` 15 passed, `npm run typecheck` exit 0, eslint on the 3 files exit 0, `npx vitest run packages/simulation` 67 files / 1,428 tests passed.
- **Decision changes:**
  - Finding 1 is fixed: `executeWorldNpcCommand` returns to its `main` body byte for byte; `applyWorldNpcCommand` is removed from `world-npc-apply.ts`. `applyWorldNpcCityCommand` and D2 for city commands stay.
  - Finding 2 is a scope clarification, not a code change: the same-result requirement (Goal, D1) applies to session data as the game holds it (saves, imports, UI state), whose answers do not change between reads. A session object whose inspection changes between reads is outside it; `main` itself answers such input differently depending on how many checks a command path runs. D1 stays.
- **Exact change:** the patch `c6-dryrun.patch` (SHA-256 `d27d43a035628895d710d18cdf8c751330f08c3e963e8ed0efdab8ea594b030e`, 3 files, +58 / −58, all on the allowlist):
  - `world-npc.ts`: `main`'s `executeWorldNpcCommand`; imports `homeBeds`, `homeResidents`, `managerSlotTileIds`, `trialSafe`, `moveNpcToMansionRoom`; imports only `applyWorldNpcCityCommand` from `./world-npc-apply.js`.
  - `world-npc-apply.ts`: `applyWorldNpcCommand` and its now-unused imports removed.
  - `end-week-checks.test.ts`: imports `executeWorldNpcCommand`; new `it.each` test `%s reads an NPC command revision as often as main` for the NPC handler and the Character Life dispatcher (a Proxy command whose `expectedRevision` turns stale on its third read must succeed with revision + 1 and leave the input unchanged). Nothing is deleted, skipped, weakened or given a longer timeout.
- **Perf:** the NPC commands are not on the End Week path; Claude still re-measures base `e2f4b78` against the new head with the unchanged predeclared rule. A rule miss is a HOLD for the owner.
- **Release:** the Builder applies the patch with the shared runner (check, apply, typecheck, simulation tests, commit, quiet, gates, quiet, smoke, push), all at new labels. Then Claude Tester (perf, gates, smoke, bundle) and Astra round 3 on the new head.

## Risks

- On this machine the `main` warm median is already about 45 ms, so D7(a) may pass on `main` too; the real gate is D7(b). If the gain is inside the noise band, the work HOLDs for the owner (no threshold change).
- Moving bodies into new modules makes the diff look larger than the logic change; the Reviewer compares moved blocks with `git diff --color-moved`.
- R-031 (storage preview) and the first End Week after load are not fixed here; both stay open in the register.

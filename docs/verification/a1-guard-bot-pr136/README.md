# A1 guard bot PR #136: verification evidence

- **PR:** https://github.com/tanntran2000/Build-Settlement/pull/136
- **Branch:** `feat/a1-guard-bot`, seven commits:
  - `d1068e4` test(simulation): guard bot and its self-tests
  - `ee22dcb` test(simulation): guard bot fixed set and deep mode
  - `77b51d9` test(simulation): guard bot reaches laws, walls, shafts, crafting and Mansion roles
  - `9482eab` test(simulation): guard bot reaches deep shafts and craft orders
  - `f9f086a` test(simulation): guard bot replays P4/P5, bounds forced steps, checks headcount
  - `bcf31a7` test(simulation): guard bot keeps both P4 tapes, separate headcounts, reload checkpoints
  - `d642dda` test(simulation): guard bot matches forced actions before dispatch
- **Head:** `d642dda2e649e425a6e1a3ebd7b6cd3952ea0b25`, tree `6b302e07ddbec7b6f7bdb445ee3b2643b2d7858c`
- **Base:** `main` `2878e4d486afef1f4e3367dc7b40839ae58ce6e6` (tree `bf8c0b47798228eb9ed49ed9ca0f6a7acf77ac8b`)
- **Diff:** 8 files, +1,981/−0, all inside the 8-path allowlist:
  - `packages/core/src/index.ts`: only the two Correction 2 re-exports, +2;
  - `packages/simulation/src/__tests__/guard-bot/{types,commands,properties,run}.ts`;
  - `guard-bot-self.test.ts`: byte-frozen since Step 0, SHA-256 `dbd0c6aa615f0eac8ca8a1082348d0a2fbad374461bca4cc27fe34067ca42468`;
  - `guard-bot.test.ts`;
  - `guard-bot-fixes.test.ts`.
- **Not changed:** product code, `.github/`, packages or lockfile, data, rulesets and schemas.
- **Spec:** `docs/superpowers/specs/2026-12-15-a1-guard-bot-design.md` (`242f3d3`).
- **Plan:** `docs/superpowers/plans/2026-12-15-a1-guard-bot.md` on `docs/a1-guard-bot`: G1 `2e56275`, Corrections 1–8, latest `b4e3542`.
- **Tester:** Claude (Orchestrator/Tester). **Date:** 2026-12-16 (UTC).

## Result at the exact head (Claude, Tester)

- **Log:** `claude-tester/gates-and-smoke-d642dda.txt`, from the runner `claude-tester/run-gates-ci-utc.sh` (it exports `CI=1` before the smoke).
- **Time:** UTC 2026-12-16T01:59:17Z–03:09:21Z. Status was clean at the start.

| Gate | Exit | Seconds | Result |
|---|---:|---:|---|
| `git diff --check origin/main...HEAD` | 0 | 1 | PASS |
| `npm run lint` | 0 | 47 | PASS |
| `npm run typecheck` | 0 | 91 | PASS |
| `npm run check:architecture` | 0 | 35 | PASS |
| `npm run test:architecture` | 0 | 92 | 154/154 |
| `npm test` | 0 | 228 | 4,131/4,131 (201 files) |
| `npm run build` | 0 | 38 | PASS |
| `CI=1 npm run test:smoke` | 0 | 3,670 | **554/554 (1.0 h)** |

No rerun at this head.

**Required CI (`quality-gate`):**

- Run 49696842718 at `d642dda` failed only at "Verify dependencies (npm audit)".
- The cause is GHSA-rfgr-cjwv-66j6: `semver` 7.8.5, moderate, a dev-only lint dependency. The advisory was published 2026-12-15T21:16:58Z, after the green run 49594043363 at `bcf31a7`. No A1 file causes it.
- The owner opened DEPS-04 for it (see `owner-approval-record.md`, item 17). It is a lockfile-only PR that does not touch this branch.
- After DEPS-04 merges, `quality-gate` is re-run on this head. The G5 request cites that run.
- Claude Code Review (run 49696842716) succeeded.
- The repo is private on the free plan, so branch protection is not enforced. The merger checks by hand that `quality-gate` is green at this exact head and that the branch is up to date with `main`.

## Earlier Claude Tester runs

- At `bcf31a7` (`claude-tester/gates-and-smoke-bcf31a7.txt`): all exit 0, unit 4,130, smoke 554/554 (48.3 min).
- At `f9f086a` (`claude-tester/gates-and-smoke-f9f086a.txt`): stopped by Claude when the head changed after Astra round 2. Void.
- At `9482eab`: also stopped when the head changed after Astra round 1. Void. The log is 338 KB and stays local; see `LOCAL-ONLY-ARTIFACTS.txt`.

## Smoke failures and reruns (both on heads with no UI change)

1. **At `9482eab` (Builder `a14-smoke`): 553/1.**
   - Failed test: `workforce-draft-error.spec.ts` at 390 px. It timed out at 60 s in `setInputFiles` on the Start screen's `Import checkpoint`.
   - The Tester's targeted `--repeat-each=3` passed 18/18.
   - **Claude's mistake:** that rerun cleared `test-results/`, which deleted the first trace and error context. They cannot be recovered. The Builder's `A14-REPORT.md` records this.
   - The owner approved one full rerun (item 12). It passed 554/554 and was pushed.
2. **At `d642dda` (Builder `fix3-smoke`): 553/1**, during a 2.2 h run on a loaded machine.
   - Failed test: `outside.spec.ts:23` `invalid clearing draft "" stays local`. Same helper line (`character-life-navigation.helpers.ts:152`), same 60 s `setInputFiles` timeout.
   - The Builder's wait tool failed twice (a T3 runtime error), so it held (HOLD) without stopping the smoke. Claude waited for the runner to exit.
   - Claude copied the failure first: `claude-tester/fix3-smoke-failure-copy/` (error context and trace).
   - Then Claude ran the test ×5 with a separate `--output`: 15/15 (`claude-tester/fix3-targeted-repeat5.txt`).
   - The owner approved this sequence (item 16). One full rerun (`fix3-smoke-r2`) passed 554/554, and the head was pushed.
3. Both cases are logged as playtest risk **R-040** (test stability) on `docs/playtest-risk-register` (`6435b5d`).

## Bot results

**Fixed set** (in `npm test`). Medians of three standalone timings at each commit, all within the 30 s budget:

| Commit | Median |
|---|---:|
| `ee22dcb` | 17.38 s |
| `9482eab` | 13.10 s (after Correction 3) |
| `f9f086a` | 23.20 s |
| `bcf31a7` | 20.40 s |
| `d642dda` | 20.60 s |

Timeouts were never loosened.

**500 seeds (A1.4, at `9482eab`).** Ten 50-seed chunks × both difficulties × 104 weeks, every chunk exit 0:

- 1,000 runs, 1,103,092 commands, 474,544 accepted, **no game failure**, zero failure replay files.
- 349 runs fell and 651 completed 104 weeks.
- Wall time 4 h 17 min.
- Coverage: 48/48 types tried and **47/48 accepted**.
  - **Deep Shaft never built:** BUILD_DEEP_SHAFT had 0 accepted in 10,253 attempts. Refusals: 7,977 RESEARCH_REQUIRED, 1,245 STALE_COMMAND, 436 INSUFFICIENT_RESOURCES, 350 INVALID_COMMAND, 185 NOT_A_MINE, 58 FORBIDDEN, 2 CITY_FALLEN.
  - **Craft orders reached at this size:** PLACE_CRAFT_ORDER was accepted 17 times and CANCEL_CRAFT_ORDER 9 times. In the 50-seed runs they were never accepted; the owner accepted 45/48 there (item 10).
- Logged as playtest risk **R-039** (balance and reach, not a defect).

**Deep runs after each fix round** (50 seeds × both difficulties × 104 weeks), no failure each time:

- deep-50d and deep-50d-final at `f9f086a`;
- deep-50e at `bcf31a7`, 111,308 commands;
- none at `d642dda`, as Correction 8 directs: the change touches only the stall check.

## Build and test history

1. **Step 0.** HOLD → six decisions → Correction 1. Core re-exports → Correction 2.
2. **RED, then GREEN `d1068e4`.** Fixed set over budget → Correction 3 → `ee22dcb`. Deep-50 found no game bug, with 39/48 types accepted.
3. **Generator reach.** Correction 4 → `77b51d9` and `9482eab`; 45/48 accepted → Correction 5 (accept).
4. **A1.4.** 500 seeds (above), gates, smoke 553/1 → rerun 554/0 → push. PR opened.
5. **Astra round 1 at `9482eab`: FAIL.** Two P1: P4/P5 replay, forced-progress hang. Four P2: Deep Shaft wording, fall check, missing error fields, population conservation. → Correction 6 → `f9f086a` (11 new tests).
6. **Astra round 2 at `f9f086a`: FAIL.** One P1: R1, P4 draw divergence. P2s: R2 stale forced commands, R3 combined headcount, R4 checkpoint for non-P5. One P3: R5. → Correction 7 → `bcf31a7` (5 new tests).
7. **Astra round 3 at `bcf31a7`: FAIL, no P1.** One P2 on R2: the forced match was made after dispatch. Second R2 failure, so it went to the owner (anti-loop) → Correction 8 → `d642dda` (1 new test).
8. **Astra round 4 at `d642dda`: PASS.** The Claude Tester run at `d642dda` passed everything.

## Independent review

| Round | Reviewer | Head | Verdict |
|---|---|---|---|
| 1 | Astra (gpt-6.2-astra, high), thread `mcp:784bb18a-e318-4218-a8ef-a568ff2508ea` | `9482eab` | FAIL: 2 P1, 4 P2 |
| 2 | Astra, thread `mcp:c4ace1a8-afb7-47ba-ad7c-216e4e1150bd` | `f9f086a` | FAIL: 1 P1, 3 P2, 2 P3 |
| 3 | Astra, thread `mcp:fa9013b2-ecd6-4f28-99c1-98a35e4f82dc` | `bcf31a7` | FAIL: 1 P2 (R2) |
| 4 | Astra, thread `mcp:5a00b254-455f-4860-b9f7-a74dedad10b8`, R2b only | `d642dda` | **PASS**, no findings |

Reports are in `review/astra-review/`. SHA-256 of each:

- r1 `e699e77f…`
- r2 `787add7e…`
- r3 `3cac2a5c…`
- r4 `b178f3d6…`

Briefs are in `review/`. The P3 notes on the PR body wording and the docs closeout were Claude's to do; this commit and the refreshed PR body close them.

## Builder

- **Model and thread:** Codex gpt-6.1-sol (xhigh), thread `mcp:7a9c9925-c811-403d-a79e-726f373755a3`.
- **Runner:** shared `_shared/haven-run.cjs`, config `builder/local-drafts/delivery/runner/a1-run.json` (8 paths).
- **Local drafts** (`builder/local-drafts/`): the Step 0 packet, binding spec and plan copies, every brief, the RED/GREEN/A14/FIX1–3 reports, the bug list, HOLD records, runner phase logs and the deep-run summaries.
- **Builder's preserved smoke results:** only the failed test's folder is kept here (`builder/local-drafts/delivery/fix3-smoke-failed-test/`).
- **Large files:** anything of 200 KiB or more stays local and is listed with its SHA-256 in `LOCAL-ONLY-ARTIFACTS.txt`.

## Approvals

See `owner-approval-record.md`.

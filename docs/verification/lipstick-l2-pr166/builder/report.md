# Lipstick L2 release delivery

Status: the seven local gates and the requested TUF checks passed at the head below. The new branch was pushed; no PR was opened. Cloud Tester still owns the final 500-seed run and the Orchestrator owns the PR.

Base: 7348716313c78b38fae2b462c83c3c0544944c2e; tree cb5e16ff1369cd556a11811a68cb3cf8c4dbe954.
Head: 69040c5f698a060c97bb921d1b51b13f57aceda3; tree d436ab9babff00319072e566b38fda460e19ff18; branch feat/lipstick-rules.
Approved plan: 279473fc6ed04e15141665ec9e2197f8d7a889ce, docs/superpowers/plans/2026-12-25-lipstick.md, including all eight points of “Decision on the L2 Step 0 packet”. Owner quotes: “Duyệt kế hoạch son môi” and “Duyệt file và test L2”.

Delivery is staged only in C:/Users/ADMIN/.t3/local-drafts/lipstick-l2/delivery/. Intended mailbox destination: docs/codex-handoff/carry-over/lipstick-l2-local/delivery/. No files were written into another checkout.

## Commits and RED evidence

| Commit | Subject |
|---|---|
| b8e4593bbfc4294397e078931169e8d00663cc76 | test(lipstick): RED rules and scene refusal regressions |
| 29c9f85ce0da11634cdff6be50c21f10b0710ec2 | feat(core): lipstick rules |
| 631161861bc83dbe30252c57f4a393b8033bae50 | feat(simulation): lipstick colours |
| 126b6ab6809f2dbe06fbedae8989afb71d777af4 | feat(simulation): lip prints, Tsundere and the bath |
| afe0b024b4894e631e013ad734c4f56d83c3f2c5 | feat(simulation): clue scenes |
| 04e219c590e4c29e578bb3f23c00bc68ffb2811a | test(simulation): guard bot plays lipstick |
| 69040c5f698a060c97bb921d1b51b13f57aceda3 | test(simulation): shorten prepared lipstick guard run |

The RED commit contains all six new test files plus their shared helper. Against the approved main base: 112 cases, 107 failed and 5 passed controls, with no collection errors (red-main.txt/json). The tests include all three answers with another NPC’s pending refusal: Follow must return REFUSAL_OPEN and preserve the session bytes, while Ask and Silent succeed.

Each of the five requested GREEN commits passed the full workspace typecheck at its exact committed head: core-typecheck.txt, colours-typecheck.txt, prints-typecheck.txt, scenes-typecheck.txt, bot-typecheck.txt. The complete new suite initially passed 112/112 in green-tests.txt/json.

The first full gate run at 04e219c5 passed every existing test, but the new prepared-start game took 14461 ms under full-suite contention and exceeded its unchanged 10000 ms limit (6137/6138 passed). Its evidence is retained in gates-at-04e219c5/. Fix round 1 shortened only that new game from three seeds × eight weeks to two seeds × four weeks. The same random trace already accepted Bath at seed 1/week 2 and Answer at seed 2/week 4. All guard properties, reloads, random choices and the three positive acceptance assertions remain. The extra final commit records this correction; no amend or discarded history was used. A temporary profiler console line was changed once to stdout to capture its coverage positions; no product or test behavior changed for that script correction.

## Exact-head gates and tests

| Gate (run in this order) | Exit | Evidence |
|---|---:|---|
| 1. Diff whitespace | 0 | gate-1-diff.txt |
| 2. Lint | 0 | gate-2-lint.txt |
| 3. Workspace typecheck | 0 | gate-3-typecheck.txt |
| 4. Architecture scan | 0 | gate-4-architecture.txt |
| 5. Architecture tests | 0 | gate-5-architecture-tests.txt |
| 6. All unit tests | 0 | gate-6-unit.txt |
| 7. Production build | 0 | gate-7-build.txt |

Full unit suite: 6138/6138 passed, 0 failed. Architecture tests: 154/154. UI typecheck: zero errors and zero warnings. The production build exits zero with Vite’s large-chunk warning (index JS 232.78 kB gzip); no bundle-size improvement is claimed. The final prepared-start random game passed in 4738.3 ms, below 10000 ms; seeds 1–2, eight played weeks, 116 steps; accepted Apply/Bath/Answer = 12/1/1. It skips BUY_NPC, BID_NPC, SELL_NPC and RELEASE_NPC only because the prepared fixture has no market history, as the release explicitly permits. The ordinary guard generator retains all 62 command types.

| New test file | Passed cases |
|---|---:|
| lipstick-colours.test.ts | 30 |
| lipstick-guard.test.ts | 4 |
| lipstick-prints.test.ts | 14 |
| lipstick-scene-block.test.ts | 23 |
| lipstick-scene-lifecycle.test.ts | 4 |
| lipstick-scenes.test.ts | 37 |

No existing test outside the three authorized expectation files failed. No existing assertion or timeout was lowered. The fixed baselines retain 12 weeks and all-type tried-at-least-once assertions, with seeds 1–3 normal/easy and 20000 ms for each fixed run. C3_F12 retains 160 steps and all seven required successes with approved seed 13; no subsequent seed was needed.

## Bot, sameness and TUF End Week

Enabled-scene guard: 20 seeds (0–19) × 104 requested weeks = 2080 requested; 1685 actually played; 14 full-length games and 6 natural falls; zero property violations. Natural falls are not reported as 104 played weeks. See final-bot.txt and every seed row in bot-results.json.

| New command | Random tries | Random accepted |
|---|---:|---:|
| APPLY_LIPSTICK | 162 | 2 |
| BATHE | 170 | 0 |
| ANSWER_SCENE | 170 | 0 |

Rare random acceptance is supplemented by the prepared-start random game above and the generated Apply → Date → Answer → Bath exercise, each under the same independent guard properties. The separate 500-seed cloud test is pending Tester work, not claimed as local evidence.

Sameness: 40 seeds × 30 weeks = 1200 full command-result/report digests equal the approved base, with no lipstick and no route; only the new lipstick fields are removed. The final run explicitly asserts scene.enabled=true. The base was remeasured at its actual detached commit, then the clean release branch was restored and measured immediately afterward in the same existing worktree. See base-measure-final.txt, trial-measure-final.txt, base-sameness.json and measure.trial.ts.

| 100-NPC case | Base median ms | Final median ms | Base/final samples | TUF median <50 ms |
|---|---:|---:|---:|---|
| Nobody wears lipstick | 31.5040 | 31.2411 | 315/319 | met |
| All 100 wear lipstick (all six colours) | 30.7132 | 30.2798 | 324/326 | met |

Each case has ten warmups and at least ten seconds of raw samples. A sample runs the complete public END_WEEK, including validation, copying and report construction, on the same valid immutable Planning input with two 50-bed halls. All-wear includes all six colours. No other gate, bot or build ran during these measurements. Raw times are retained in base-timing.json and trial-timing.json. These local measurements establish the TUF threshold; no cloud speed conclusion is inferred.

## Scope and difference from the approved trial

Product size: 22 files, +355/−22, 377 changed lines. Tests/helpers: 12 files, +598/−9, 607 changed lines. Total 984 changed lines; fixtures excluded = 0. Below the approximate 1500-line split threshold.

All 21 product files on the original L2 list are used. The sole extra product file is the explicitly approved packages/core/src/data/npc-lipstick-text.json, containing the four exact History/Letters lines. Seven new test/helper files cover the planned tests and the trial’s shared helper, lifecycle and guard cases. The two existing guard utility files are on the L2 list. Only three existing expectation files change:

| Existing file | Approved difference |
|---|---|
| packages/simulation/src/__tests__/guard-bot.test.ts | 59→62, seed 3 normal/easy, six baselines; two fixed-3 timeouts use the same 20000 ms as the others; all old coverage assertions retained |
| packages/simulation/src/__tests__/guard-bot-self.test.ts | Add the three names; unique count 59→62 |
| packages/simulation/src/__tests__/npc-gift-command.test.ts | C3_F12 seed 11→13 only |

Against trial d83848c1: Follow with any pending refusal returns REFUSAL_OPEN; SCENE_OPEN moves to a frozen core constant and new imports join existing core imports, removing runtime command import cycles; the Date affection zero floor applies only to Blackberry and the other expression equals main. New tests add the three cross-NPC refusal cases and the short prepared random game; the three approved existing expectations change as listed. The two verification tools move outside the repository. No other product behavior differs from the trial.

The shipped scene switch remains false. No screen, UI product file, dependency manifest, lockfile, archived save, golden file or catalogue pin changes. Fixtures/golden files/pins to regenerate: none. world-npc.ts stays untouched: Character Life validates scene restrictions for post/home commands before dispatch, as approved in Step 0. No browser test or full smoke ran. The Step 0 read-based browser impact list remains applicable because this release adds no UI changes.

| Changed file | Added | Removed | Category |
|---|---:|---:|---|
| packages/core/src/condition/rules.ts | 5 | 2 | product |
| packages/core/src/data/npc-lipstick-text.json | 6 | 0 | product |
| packages/core/src/index.ts | 1 | 0 | product |
| packages/core/src/interaction/rules.ts | 4 | 0 | product |
| packages/core/src/interaction/types.ts | 1 | 1 | product |
| packages/core/src/lipstick/rules.ts | 48 | 0 | product |
| packages/simulation/src/__tests__/guard-bot-self.test.ts | 2 | 2 | tests |
| packages/simulation/src/__tests__/guard-bot.test.ts | 5 | 4 | tests |
| packages/simulation/src/__tests__/guard-bot/commands.ts | 11 | 2 | tests |
| packages/simulation/src/__tests__/guard-bot/properties.ts | 18 | 0 | tests |
| packages/simulation/src/__tests__/lipstick-colours.test.ts | 100 | 0 | tests |
| packages/simulation/src/__tests__/lipstick-fixture.ts | 64 | 0 | tests |
| packages/simulation/src/__tests__/lipstick-guard.test.ts | 91 | 0 | tests |
| packages/simulation/src/__tests__/lipstick-prints.test.ts | 87 | 0 | tests |
| packages/simulation/src/__tests__/lipstick-scene-block.test.ts | 33 | 0 | tests |
| packages/simulation/src/__tests__/lipstick-scene-lifecycle.test.ts | 20 | 0 | tests |
| packages/simulation/src/__tests__/lipstick-scenes.test.ts | 166 | 0 | tests |
| packages/simulation/src/__tests__/npc-gift-command.test.ts | 1 | 1 | tests |
| packages/simulation/src/character-life-command.ts | 28 | 5 | product |
| packages/simulation/src/household-week.ts | 2 | 0 | product |
| packages/simulation/src/item-command.ts | 2 | 0 | product |
| packages/simulation/src/mansion-command.ts | 4 | 0 | product |
| packages/simulation/src/npc-acquisition.ts | 4 | 0 | product |
| packages/simulation/src/npc-basics-command.ts | 2 | 0 | product |
| packages/simulation/src/npc-body-week.ts | 15 | 4 | product |
| packages/simulation/src/npc-bonds-week.ts | 14 | 1 | product |
| packages/simulation/src/npc-care-command.ts | 2 | 0 | product |
| packages/simulation/src/npc-gift-command.ts | 4 | 2 | product |
| packages/simulation/src/npc-interaction-command.ts | 32 | 1 | product |
| packages/simulation/src/npc-interaction-week.ts | 10 | 2 | product |
| packages/simulation/src/npc-lipstick-command.ts | 153 | 0 | product |
| packages/simulation/src/npc-ntr-command.ts | 2 | 0 | product |
| packages/simulation/src/npc-ntr-week.ts | 14 | 4 | product |
| packages/simulation/src/npc-secret-command.ts | 2 | 0 | product |

## Reproduction and retained environments

The exact invocations, UTC times, head/tree and exit codes are in the .txt logs. run.mjs launches npm through process.execPath and npm-cli.js using spawnSync argument arrays with shell:false. Verification-only bot and measurement sources/configs are here, outside the repository; they use absolute imports into p6c-c1. Labels starting trial-measure set the explicit enabled-scene measurement mode. release.patch is the complete base-to-head patch; difference-to-trial.patch makes the approved delta reviewable. source-scope.txt records 34 allowed files, no duplicate core imports, no runtime command import cycles and the false shipped switch.

push.txt and remote-head.txt establish publication of the exact head. SHA256SUMS.txt covers every delivered file except itself; verify-delivery.mjs checks digests, the 5 MB ceiling and excluded content. Open report.md, then inspect gate-6-unit.json or the raw per-seed bot data for independent review.

Existing worktrees are retained: main and feat-city-navigation-windows untouched, p6c-c1 retained on the pushed release branch. Protected lipstick-l2, lipstick-state, lipstick-l1 and end-week-speed branches were left unchanged. No worktree/clone was created or removed; dependencies were reused because manifests and lockfile match the installed base. Storage reclaimed: 0 bytes. No merge, amend, reset, stash, clean or force-push occurred. No unresolved rule or tuning question remains in this local run.

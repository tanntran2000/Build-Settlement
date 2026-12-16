# A1 GREEN report — Correction 4 attempt 2 checks pass; three reach targets HOLD

## 1. Attempt 2 status and owner boundary

**HOLD for the owner after the second reach miss.** BUILD_DEEP_SHAFT, PLACE_CRAFT_ORDER and CANCEL_CRAFT_ORDER are still unaccepted in deep-50c. All requested test/check commands passed, but the three-type reach goal did not. No third attempt follows under Correction 4 item 3. The top section of [BUG-LIST.md](C:/Users/Admin/.t3/local-drafts/a1-guard-bot/delivery/BUG-LIST.md) gives the owner options, before/after counts, exact refusal evidence and limits of the diagnosis.

Claude released the preceding reach HOLD because deep-50b was attempt 1. The historical packet below is preserved; this attempt is the final one authorized by the latest brief.

Standing owner decision, Tân, 2026-12-15, verbatim: “Dạy bot 5 cách, chạy lại (Recommended)”. Binding [plan at 962b323, Correction 4](C:/Users/Admin/.t3/local-drafts/a1-guard-bot/binding-plan-962b323.md), verified SHA-256 **`49ca1aa1aa4e459cf2fab49d78a49906485e512637e51692e178e50f1f3f497b`**. Shared runner SHA-256 **`e6bbf3954d698480fd44ca10549f310d6f2f1ef71ccafd539f7176792b5df4f9`**; config SHA-256 **`bd83e723eea85b43cfe9e37a11ed7bac66707ec29a0b050ea03815acb887a32e`**, seven paths. Both were checked before execution; neither changed.

Model **gpt-6.1-sol**, effort **xhigh**, date **2026-12-15**.
Assigned worktree `C:/Users/Admin/.t3/worktrees/Build-Settlement/qa-g6-closeout-01`; branch `feat/a1-guard-bot`.
Base **`2878e4d486afef1f4e3367dc7b40839ae58ce6e6`**.
Starting head **`77b51d9ffe96c9e2fd4e8c9e30e443dbce0ade65`**, tree **`9610d8452da5982bfeab0a2cdf86c56a99a58b1e`**.
New commit **`9482eab2ef11143f7b21b4cc06a7dc10af5fe341`**, tree **`d3ce0b9060eb71b48f13cbdc30edbd4c1607436b`**.

The brief's “If all passed: commit:a1-4” command condition was met. The commit body cites Correction 4 item 3, attempt 2, the standing owner quote and all three missed targets. The runner staged exactly three permitted bot/test paths and confirmed a clean worktree afterward. The commit records this attempt without asserting reach completion. All tests/checks ran on the starting head plus these three working-tree changes; no exact-head full-gate result is claimed for the new commit.

## Attempt 2 implementation and source diagnosis

- G03b: incomplete Deep Mining is always the SET_RESEARCH preference. The full discounted Gold/Wood/Stone affordability gate was already present; it is factored as `canPayShaft` and remains required alongside plot/deposit/research checks. Invalid fallback selection retains its share.
- G04b: real recipes require held materials and held item inputs. `workshopFocus` directs real BUILD / SET_ENABLED / SET_WORKERS commands toward compatible workshops. Placement prefers a legal candidate, then an input-ready recipe and compatible target; no input-ready recipe uses explicit invalid `missing-recipe` rather than a real recipe with missing inputs. Cancellation still follows only real placed orders.
- The pure `workshopReason` diagnostic adds an optional primitive detail to the played refusal hook. The test collector records it once; it excludes the unfrozen mutation probe. GuardResult, ReplayFile and game save schemas are unchanged.

At base 2878e4d, [item-command.ts:52](C:/Users/Admin/.t3/worktrees/Build-Settlement/qa-g6-closeout-01/packages/simulation/src/item-command.ts:52) checks existence, enabled state and compatible building kind, **not staffing**. The preceding fallback could choose a disabled compatible building or the first farm tile. Old aggregate logs do not distinguish those 775 historical events. This attempt's three NO_WORKSHOP details are all `unknown-tile`, the explicit missing-workshop fallback. Recipe lookup at line 49 occurs before that gate; hence 862 RECIPE_UNKNOWN events from the no-input-ready-recipe fallback. Full diagnosis and exact first examples are in BUG-LIST.md.

No product edit, direct game-state write, constructed state, hand-made NPC, game RNG call, new dependency, script, runner or config change occurred this attempt. The self-test remains byte-frozen. Existing malformed/invalid proportions and the real executor are unchanged.

## Attempt 2 runner phases

| Phase | Child / runner exit | Result | Vitest tests / runner wall seconds |
|---|---:|---|---:|
| run:reach2-self | 0 / 0 | 17 passed / 0 failed | 1.75 / 5.942 |
| run:reach2-typecheck | 0 / 0 | All workspaces pass; Svelte 0 errors / 0 warnings | — / 37.034 |
| run:reach2-lint | 0 / 0 | Pass, max-warnings=0 | — / 14.802 |
| run:fixed-12 | 0 / 0 | 7 passed / 0 failed | 13.07 / 17.150 |
| run:fixed-13 | 0 / 0 | 7 passed / 0 failed | 13.10 / 17.185 |
| run:fixed-14 | 0 / 0 | 7 passed / 0 failed | 13.36 / 17.438 |
| run:deep-50c | 0 / 0 | 1 passed / 0 failed; 100 GuardRuns | 1,532.67 / 1,536.831 |
| commit:a1-4 | git add 0; git commit 0; runner 0 | Three paths committed; clean | — / 0.810 |

Total **39 passed test executions / 0 failed**: 17 self-tests + three executions of seven fixed tests + one deep test. No run/check phase failed or was retried. Conditional fixed-15 did not run because no timeout changed. Labels were not reused, and no file was edited while any run was active.

## Attempt 2 timing evidence and timeout check

Fixed-12/13/14 test durations **13.07 / 13.10 / 13.36 seconds**, median **13.10 seconds**. Vitest totals **14.76 / 14.81 / 15.10 seconds**, median **14.81 seconds**. Runner walls **17.150 / 17.185 / 17.438 seconds**, median **17.185 seconds**. All three measures are below the 30-second fixed-set budget. Coverage and refusal results are equal across the three samples apart from timing fields; each sample's four baselines completed 12 weeks, all four seeded Planning reloads passed, and seed 1 normal's P4 repeat passed. No extra open-event checkpoint occurred. The empty committed-replay folder remains accepted.

Formula: `ceil(maxMillisecondsAcrossFixed12_13_14 * 4 / 10000) * 10000`. No final timeout change was necessary, so no fixed-15 label was consumed.

| Test key | Maximum milliseconds | Required / existing timeout seconds |
|---|---:|---:|
| fixed-1-normal | 3,275.6668 | 20 / 20 |
| fixed-1-easy | 3,073.1439 | 20 / 20 |
| fixed-2-normal | 2,716.4681 | 20 / 20 |
| fixed-2-easy | 2,723.6249 | 20 / 20 |
| determinism-1 | 1,558.4864 | 10 / 10 |
| coverage | 1.7181 | 10 / 10 |
| committed-replays | 0.0577 | 10 / 10 |

Deep-50c: internal loop **1,532,657.655 ms**; Vitest tests **1,532.67 s**, total **1,534.41 s**; runner wall **1,536.831 s = 25 min 36.831 s**. A linear 10× runner-wall extrapolation to 500 seeds on both difficulties is **15,368.310 s = 4 h 16 min 8.310 s**. It is an estimate, not a measured 500-seed result. Correction 4 item 5 still assigns the later A1.4 task ten 50-seed chunks, starting at 1000, 1050, …, 1450, under the unchanged one-hour deep timeout.

| Phase | UTC start | UTC end |
|---|---|---|
| reach2-self | 2026-12-15T03:42:29.927Z | 2026-12-15T03:42:35.869Z |
| reach2-typecheck | 2026-12-15T03:42:41.197Z | 2026-12-15T03:43:18.231Z |
| reach2-lint | 2026-12-15T03:43:29.246Z | 2026-12-15T03:43:44.048Z |
| fixed-12 | 2026-12-15T03:44:29.331Z | 2026-12-15T03:44:46.481Z |
| fixed-13 | 2026-12-15T03:46:06.495Z | 2026-12-15T03:46:23.680Z |
| fixed-14 | 2026-12-15T03:47:35.407Z | 2026-12-15T03:47:52.845Z |
| deep-50c | 2026-12-15T03:49:35.608Z | 2026-12-15T04:15:12.439Z |
| commit:a1-4 | 2026-12-15T04:16:15.787Z | 2026-12-15T04:16:16.597Z |

Full commands, stdout/stderr, exits, tested starting head/tree and UTC timestamps are retained in [reach2-self.txt](C:/Users/Admin/.t3/local-drafts/a1-guard-bot/delivery/runner/reach2-self.txt), [reach2-typecheck.txt](C:/Users/Admin/.t3/local-drafts/a1-guard-bot/delivery/runner/reach2-typecheck.txt), [reach2-lint.txt](C:/Users/Admin/.t3/local-drafts/a1-guard-bot/delivery/runner/reach2-lint.txt), [fixed-12.txt](C:/Users/Admin/.t3/local-drafts/a1-guard-bot/delivery/runner/fixed-12.txt), [fixed-13.txt](C:/Users/Admin/.t3/local-drafts/a1-guard-bot/delivery/runner/fixed-13.txt), [fixed-14.txt](C:/Users/Admin/.t3/local-drafts/a1-guard-bot/delivery/runner/fixed-14.txt), [deep-50c.txt](C:/Users/Admin/.t3/local-drafts/a1-guard-bot/delivery/runner/deep-50c.txt) and [a1-4.txt](C:/Users/Admin/.t3/local-drafts/a1-guard-bot/delivery/runner/a1-4.txt).

## Attempt 2 deep outcome and diagnostic limits

Deep-50c covers seeds **1000–1049**, **normal/easy**, maximum **104 weeks**, **100 runs**, **111,308 commands**, **47,832 accepted**, **48/48 tried**, **45/48 accepted**, **zero guard failures / zero failure ReplayFiles**. Sixty-nine completed 104 End Weeks; 31 ended after a fallen city, not a guard failure. All three reach targets are still zero. The exact before/after and complete coverage tables are in BUG-LIST.md.

P1/P2/P3/P6 are checked in the deep loop. Fixed-set comparisons supply P4/P5 evidence. All nine tracked types' refusal counters reconcile exactly to tried minus accepted, and NO_WORKSHOP's `unknown-tile: 3` detail reconciles to all three occurrences. The collector stores only each code's first run/step plus aggregate counts, not every refusal's per-seed distribution; this packet does not invent a missing distribution.

Deep environment was set only in the shell starting that runner: `GUARD_BOT_SEEDS=50`, `GUARD_BOT_WEEKS=104`, `GUARD_BOT_OUT=C:/Users/Admin/.t3/local-drafts/a1-guard-bot/delivery/deep-50c`. The summary confirms first seed 1000. No A1.4 chunk, full gate suite, architecture gate, build, smoke, push, PR or merge occurred.

## Attempt 2 byte inventory

Implementation hashes below are SHA-256 over **committed blob bytes at `9482eab2ef11143f7b21b4cc06a7dc10af5fe341`**, read through `git cat-file blob` as bytes without a text pipe. The three changed blobs match the tested LF working-file byte hashes. They and the self-test have no BOM, no CR, one final LF and no EOF blank line.

| Path | Blob bytes | LF count | SHA-256 |
|---|---:|---:|---|
| packages/simulation/src/__tests__/guard-bot/commands.ts | 30,624 | 482 | `636f7dac9d4323b7e70829e22181bf38be72f9021857aa4ca581e9c9801e9d97` |
| packages/simulation/src/__tests__/guard-bot/run.ts | 9,457 | 158 | `8714a1e14b43a5b46c1fd0322b466d68cabceace4f01eadac8f6290f337a37cc` |
| packages/simulation/src/__tests__/guard-bot.test.ts | 13,416 | 245 | `60b1ccd1a1da9fc77a145c7911bb340c7bbc0356296cef84c160bd074923cfed` |
| packages/simulation/src/__tests__/guard-bot-self.test.ts | 26,974 | 511 | `dbd0c6aa615f0eac8ca8a1082348d0a2fbad374461bca4cc27fe34067ca42468` |
| packages/core/src/index.ts — unchanged in this attempt | 2,645 | 67 | `e8fbf3d65560539995b48731bb5c343118eb3ea6bb4e6974ad5932ac8196a015` |

The unchanged core index checkout retains its existing CRLF bytes, SHA-256 `57c5a3525a2b18333a92949efee50eb4afb5bc228285183fb9cd2a672b2b4f26`. That checkout hash is intentionally distinguished from its committed LF blob above. The only standing product change from base remains the two approved Correction 2 export lines; this attempt changes three bot/test files only.

[deep-50c/summary.json](C:/Users/Admin/.t3/local-drafts/a1-guard-bot/delivery/deep-50c/summary.json): **44,727 bytes**, SHA-256 **`232aff830d532e0fdf76d38d4ae93c6a500036196fd42726443b38a24ec7cd26`** from file bytes. Its `replayFiles` array is empty. The [commit message](C:/Users/Admin/.t3/local-drafts/a1-guard-bot/delivery/a1-4-commit-message.txt) is UTF-8, no BOM, LF, one final newline, no EOF blank line; the exact Vietnamese owner quote was read back successfully before commit. Reports use the same text convention and preserve the earlier released HOLD records.

## Attempt 2 tool note and retained environment

One read-only clock query used `Get-Date -AsUTC`, unsupported by this Windows PowerShell. It wrote no file. Its single retry used `[DateTime]::UtcNow` and succeeded. It was not a runner phase or failed game/test attempt. No runner failure was bypassed, no extra lookup label was added, and no process or test was relaunched.

The assigned worktree is retained on the committed branch for Orchestrator/Tester review, clean as verified by the commit runner. No worktree or dependency installation was added, no storage cleanup was performed, and reclaimed storage is **0 bytes**. The current boundary is owner review of the three second-miss reach gaps; no third attempt or game fix is authorized by this packet.

## Released attempt 1 GREEN packet — historical

### Historical title: Correction 4 checks pass; 6/9 reach, HOLD

## 1. Correction 4 status

**HOLD at the requested bug-list/reach review.** All required checks and test commands exited zero, and the bot changes were committed under the brief's passing-checks condition. **The acceptance goal is only 6/9:** BUILD_DEEP_SHAFT, PLACE_CRAFT_ORDER and CANCEL_CRAFT_ORDER remain at zero. Their exact refusal counts and first examples are in [BUG-LIST.md](C:/Users/Admin/.t3/local-drafts/a1-guard-bot/delivery/BUG-LIST.md). No further attempt is made after this result; Correction 4 item 3 returns the remaining misses to the owner.

Owner Tân, 2026-12-15, verbatim: “Dạy bot 5 cách, chạy lại (Recommended)”. Binding [plan at 962b323, Correction 4](C:/Users/Admin/.t3/local-drafts/a1-guard-bot/binding-plan-962b323.md), SHA-256 **`49ca1aa1aa4e459cf2fab49d78a49906485e512637e51692e178e50f1f3f497b`**, verified before editing. Shared runner SHA-256 remains `e6bbf3954d698480fd44ca10549f310d6f2f1ef71ccafd539f7176792b5df4f9`; configuration remains `bd83e723eea85b43cfe9e37a11ed7bac66707ec29a0b050ea03815acb887a32e` (seven paths).

Model **gpt-6.1-sol**; effort **xhigh**; date **2026-12-15**.
Assigned worktree `C:/Users/Admin/.t3/worktrees/Build-Settlement/qa-g6-closeout-01`.
Branch `feat/a1-guard-bot`.
Base `2878e4d486afef1f4e3367dc7b40839ae58ce6e6`.
Starting head `ee22dcbc4e8149b2d156e9cdb3a793c2d24f5b65`.
New commit **`77b51d9ffe96c9e2fd4e8c9e30e443dbce0ade65`**.
New tree **`9610d8452da5982bfeab0a2cdf86c56a99a58b1e`**.
Runner confirmed exactly three allowed bot/test paths committed, then a clean worktree.

## Correction 4 implementation

- G01: legal law/lobby candidates through pure `previewLawVote` at [commands.ts:146](C:/Users/Admin/.t3/worktrees/Build-Settlement/qa-g6-closeout-01/packages/simulation/src/__tests__/guard-bot/commands.ts:146).
- G02: full wall cost/building/staff predicates, affordable prerequisite building choices and real staffing commands at [commands.ts:68](C:/Users/Admin/.t3/worktrees/Build-Settlement/qa-g6-closeout-01/packages/simulation/src/__tests__/guard-bot/commands.ts:68).
- G03: complete accessible mine/deposit/research/shaft/cost candidate checks at [commands.ts:134](C:/Users/Admin/.t3/worktrees/Build-Settlement/qa-g6-closeout-01/packages/simulation/src/__tests__/guard-bot/commands.ts:134), with real research/construction field preferences.
- G04: enabled compatible workshop, present materials/held item, spendable fee and queue-space checks at [commands.ts:162](C:/Users/Admin/.t3/worktrees/Build-Settlement/qa-g6-closeout-01/packages/simulation/src/__tests__/guard-bot/commands.ts:162).
- G05: admit a real bought NPC with MOVE_NPC_HOME into an eligible room; subsequent room moves and roles use pure capacity/role checks at [commands.ts:183](C:/Users/Admin/.t3/worktrees/Build-Settlement/qa-g6-closeout-01/packages/simulation/src/__tests__/guard-bot/commands.ts:183).

The existing 80/20 plausible/malformed split, 3/1 ready/unready type weights, fifteen malformed classes and invalid fallbacks remain. No game RNG call, synthetic session, hand-made NPC or direct session write was added. No product file or dependency changed.

The small optional refusal hook at [run.ts:79](C:/Users/Admin/.t3/worktrees/Build-Settlement/qa-g6-closeout-01/packages/simulation/src/__tests__/guard-bot/run.ts:79) passes only type/code/message/step to the test collector. It records the played outcome once, outside the unfrozen diagnostic rerun. This supplies exact refusal evidence without changing product code or GuardResult/ReplayFile/save schemas. The test summary adds counters and first seed/difficulty/step/message for the nine types.

## Correction 4 runner phases

| Phase | Child / runner exit | Result | Vitest tests / runner wall |
|---|---:|---|---:|
| run:reach-self | 0 / 0 | 17 passed / 0 failed | 1.67 s / 6.056 s |
| run:reach-typecheck | 0 / 0 | All workspaces pass; Svelte 0 errors / 0 warnings | — / 38.265 s |
| run:reach-lint | 0 / 0 | Pass, max-warnings=0 | — / 17.042 s |
| run:fixed-8 | 0 / 0 | 7 passed / 0 failed | 13.92 s / 18.010 s |
| run:fixed-9 | 0 / 0 | 7 passed / 0 failed | 12.89 s / 16.860 s |
| run:fixed-10 | 0 / 0 | 7 passed / 0 failed | 12.91 s / 17.020 s |
| run:fixed-11 | 0 / 0 | 7 passed / 0 failed; final limits | 12.86 s / 16.882 s |
| run:deep-50b | 0 / 0 | 1 passed / 0 failed; 100 GuardRuns | 1,219.94 s / 1,224.038 s |
| commit:a1-3 | git add 0; git commit 0; runner 0 | Three paths; clean after commit | — / 0.590 s |

Fixed-8/9/10 median: **12.91 s tests**, **14.59 s Vitest total**, **17.020 s runner wall**, within the 30-second budget. Deep wall: **20 min 24.038 s**. Full logs retain command, stdout, stderr, exit and UTC timestamps in the runner folder. No label was reused, no runner phase failed or was retried, and no file was edited while a run was active.

## Correction 4 outcome and limits

Deep-50b played **111,750 commands**, accepted **48,300**, tried **48/48 types**, accepted **45/48 types**, and returned **zero guard failures / zero failure ReplayFiles**. Of 100 runs, 65 completed 104 weeks and 35 ended normally after a city fall. P1/P2/P3/P6 are checked in deep mode; P4/P5 evidence is the passing fixed-set repeat/reload comparisons.

The nine-target goal is not fully met: six reached, three zero. The complete before/after table and exact refusal-code rows are at the top of BUG-LIST.md. Counter sums were checked for all nine types and equal tried minus accepted, confirming that the unfrozen refusal rerun did not inflate the counts. No game root fix, rule/value change or save-format change is proposed from this sample.

Deep environment, for this runner call only: `GUARD_BOT_SEEDS=50`, `GUARD_BOT_WEEKS=104`, `GUARD_BOT_OUT=C:/Users/Admin/.t3/local-drafts/a1-guard-bot/delivery/deep-50b`. The summary confirms first seed 1000. Phase UTC: 2026-12-15T03:06:35.718Z → 2026-12-15T03:26:59.756Z; internal loop 1,219,929.4715 ms. No 500-seed chunk, A1.4 gate, build, smoke, push, PR or merge occurred.

The fixed set's four baselines each completed 12 weeks; each received a seeded Planning reload, and seed 1 normal received the P4 repeat. No eligible extra open event was recorded, so each sample has nine run records, not the prior ten. Coverage/refusal results in fixed-8/9/10/11 are equal apart from timing fields. The empty committed-replay folder still passed its loader check.

Self, typecheck and lint ran before the final timeout literal change. Helpers and diagnostics were unchanged afterward. Fixed-11 and deep-50b ran the final source bytes, identical after the commit. These checks ran at starting HEAD ee22dcb plus the three working-tree changes, in the requested pre-commit order. No exact-head full-gate result is claimed for the new commit.

## Correction 4 measured timeout values

Formula: `ceil(maxMillisecondsAcrossFixed8_9_10 * 4 / 10000) * 10000`. The final-file fixed-11 passed these limits.

| Test key | Maximum milliseconds | Timeout seconds |
|---|---:|---:|
| fixed-1-normal | 2,988.7601 | 20 |
| fixed-1-easy | 3,157.1596 | 20 |
| fixed-2-normal | 3,094.9416 | 20 |
| fixed-2-easy | 3,095.0752 | 20 |
| determinism-1 | 1,583.5975 | 10 |
| coverage | 1.9505 | 10 |
| committed-replays | 0.0668 | 10 |

Only fixed-2-easy changed, from 30 s to 20 s, plus the measurement-basis comment. The deep limit remains 3,600 s under Correction 4 item 5's ten-50-seed-chunk policy. No deep timeout change was made.

## Correction 4 byte inventory

All three changed source files and the JSON artifacts below were read as bytes after the run/commit: UTF-8 without BOM, LF only, one final newline and no EOF blank line. Source hashes matched before/after commit. The frozen self-test remains exactly Claude's accepted RED bytes. The core index still hashes to `57c5a3525a2b18333a92949efee50eb4afb5bc228285183fb9cd2a672b2b4f26` with its preserved CRLF prefix; it was not edited in this turn.

| File | Bytes | SHA-256 |
|---|---:|---|
| [commands.ts](C:/Users/Admin/.t3/worktrees/Build-Settlement/qa-g6-closeout-01/packages/simulation/src/__tests__/guard-bot/commands.ts) | 29,887 | `5ea706c4b73d37f7e562fa6a8ac6599eb8c1976afbb13cb85c51469facc8d612` |
| [run.ts](C:/Users/Admin/.t3/worktrees/Build-Settlement/qa-g6-closeout-01/packages/simulation/src/__tests__/guard-bot/run.ts) | 8,410 | `77e24edb2be32515940a232fc96ee5f38c6427f73826caf175169c89298540bd` |
| [guard-bot.test.ts](C:/Users/Admin/.t3/worktrees/Build-Settlement/qa-g6-closeout-01/packages/simulation/src/__tests__/guard-bot.test.ts) | 13,192 | `f57098df190b99ea151cb21af8ee3fad277862616012dff8832c64992547629b` |
| [frozen self-test](C:/Users/Admin/.t3/worktrees/Build-Settlement/qa-g6-closeout-01/packages/simulation/src/__tests__/guard-bot-self.test.ts) | 26,974 | `dbd0c6aa615f0eac8ca8a1082348d0a2fbad374461bca4cc27fe34067ca42468` |
| [deep-50b summary](C:/Users/Admin/.t3/local-drafts/a1-guard-bot/delivery/deep-50b/summary.json) | 44,709 | `43a123ed92cf22a39c8628b787faa304dded4751d74ccb79ecf16eefacaf5392` |
| [fixed-8 summary](C:/Users/Admin/.t3/local-drafts/a1-guard-bot/delivery/fixed-8/summary.json) | 10,278 | `b335d0a0265d60d478a85b008680cb7bcef2d0bcd63cf8f80eab8688631596fb` |
| [fixed-9 summary](C:/Users/Admin/.t3/local-drafts/a1-guard-bot/delivery/fixed-9/summary.json) | 10,294 | `5a1f86e53179a9bc6d071392a3452909e6db587a88f58d160cb2e57522c983f1` |
| [fixed-10 summary](C:/Users/Admin/.t3/local-drafts/a1-guard-bot/delivery/fixed-10/summary.json) | 10,307 | `defe01333612b261bd8c4a60f8442997be345ff767f75cfcb9a7793218acb26f` |
| [fixed-11 summary](C:/Users/Admin/.t3/local-drafts/a1-guard-bot/delivery/fixed-11/summary.json) | 10,298 | `3ae1add1dcf8da0e1b2698646cf1304841fc229275c7cbcef85ee03461822687` |

The [commit message](C:/Users/Admin/.t3/local-drafts/a1-guard-bot/delivery/a1-3-commit-message.txt) names Correction 4, quotes the owner verbatim, and explicitly states the three outstanding targets. The assigned worktree is clean and retained for review. No further reach attempt or product fix follows this HOLD; prior release records remain preserved, and no storage cleanup was performed.

Current raw logs: [reach-self](C:/Users/Admin/.t3/local-drafts/a1-guard-bot/delivery/runner/reach-self.txt), [reach-typecheck](C:/Users/Admin/.t3/local-drafts/a1-guard-bot/delivery/runner/reach-typecheck.txt), [reach-lint](C:/Users/Admin/.t3/local-drafts/a1-guard-bot/delivery/runner/reach-lint.txt), [fixed-8](C:/Users/Admin/.t3/local-drafts/a1-guard-bot/delivery/runner/fixed-8.txt), [fixed-9](C:/Users/Admin/.t3/local-drafts/a1-guard-bot/delivery/runner/fixed-9.txt), [fixed-10](C:/Users/Admin/.t3/local-drafts/a1-guard-bot/delivery/runner/fixed-10.txt), [fixed-11](C:/Users/Admin/.t3/local-drafts/a1-guard-bot/delivery/runner/fixed-11.txt), [deep-50b](C:/Users/Admin/.t3/local-drafts/a1-guard-bot/delivery/runner/deep-50b.txt), [a1-3 commit](C:/Users/Admin/.t3/local-drafts/a1-guard-bot/delivery/runner/a1-3.txt).

## Released Correction 3 GREEN packet — historical

Everything below is the preserved prior report. Its then-current source hashes, commit, reach count and pending generator proposals are historical. Correction 4's explicit ten-chunk A1.4 policy supersedes the old deep-timeout question; the one-hour limit was unchanged here.

### Historical Correction 3 status

**HOLD at the requested Task A1.2 bug-list review. All requested runs passed and A1.2 is committed.** The earlier timing HOLD was released by owner Tân, 2026-12-15: “Thu nhỏ bộ cố định (Recommended)”, recorded in Correction 3. The reduced fixed-set median is **17.38 seconds**, within 30 seconds. The final file passed 7/7, then deep mode passed 100 runs / 50 seeds / 124,596 commands with zero property failures and no failure ReplayFiles.

Model: **gpt-6.1-sol**; effort: **xhigh**; date: **2026-12-15**.
Assigned worktree: `C:/Users/Admin/.t3/worktrees/Build-Settlement/qa-g6-closeout-01`.
Branch: `feat/a1-guard-bot`.
Base: `2878e4d486afef1f4e3367dc7b40839ae58ce6e6`.
A1.1 commit: `d1068e418fa9718883eba9bf99c16e29a634b0f6`, unchanged.
A1.2 commit: **`ee22dcbc4e8149b2d156e9cdb3a793c2d24f5b65`**.
A1.2 tree: **`2f9d2fec7acc019ade506fcb4a398385a6ca3d05`**.
Runner confirmed exactly one path committed and a clean worktree afterward.

New verified binding plan: [binding-plan-cd002a4.md](C:/Users/Admin/.t3/local-drafts/a1-guard-bot/binding-plan-cd002a4.md), SHA-256 `54c10d31ab54dc67c0015d0d4ba8a81fdd020abcd045e17010229f51364c3dbd`. Shared runner remains `e6bbf3954d698480fd44ca10549f310d6f2f1ef71ccafd539f7176792b5df4f9`; seven-path configuration remains `bd83e723eea85b43cfe9e37a11ed7bac66707ec29a0b050ea03815acb887a32e`. All were checked before editing. The frozen RED self-test remains `dbd0c6aa615f0eac8ca8a1082348d0a2fbad374461bca4cc27fe34067ca42468`.

Only the uncommitted fixed/deep test was edited: four baselines (seeds 1 and 2, normal/easy, 12 weeks), P4 on seed 1 normal, one seeded Planning reload per baseline and one extra reload at the first open card/robbery/refusal found across them. All property checks and the 48-type assertion remain. The deep block and A1.1 files were unchanged. After three timings, only fixed-test timeout constants were finalized before fixed-7.

### Historical Correction 3 runner phases and results

Every phase used the mandatory shared runner; every child/runner exit was zero. No label was reused, no runner phase failed or was retried, and no file was edited while a run was active.

| Phase | Child / runner exit | Tests | Vitest test time | Full log |
|---|---:|---|---:|---|
| run:fixed-4 | 0 / 0 | 7 passed / 0 failed | 17.01 s | [fixed-4](C:/Users/Admin/.t3/local-drafts/a1-guard-bot/delivery/runner/fixed-4.txt) |
| run:fixed-5 | 0 / 0 | 7 passed / 0 failed | 19.05 s | [fixed-5](C:/Users/Admin/.t3/local-drafts/a1-guard-bot/delivery/runner/fixed-5.txt) |
| run:fixed-6 | 0 / 0 | 7 passed / 0 failed | 17.38 s | [fixed-6](C:/Users/Admin/.t3/local-drafts/a1-guard-bot/delivery/runner/fixed-6.txt) |
| run:fixed-7 | 0 / 0 | 7 passed / 0 failed | 17.00 s | [fixed-7](C:/Users/Admin/.t3/local-drafts/a1-guard-bot/delivery/runner/fixed-7.txt) |
| run:deep-50 | 0 / 0 | 1 passed / 0 failed; 100 GuardRuns | 1,489.83 s | [deep-50](C:/Users/Admin/.t3/local-drafts/a1-guard-bot/delivery/runner/deep-50.txt) |
| commit:a1-2 | git add 0; git commit 0; runner 0 | One path committed; clean | — | [a1-2](C:/Users/Admin/.t3/local-drafts/a1-guard-bot/delivery/runner/a1-2.txt) |

The four fixed executions total 28 passing test invocations, not 28 distinct test cases. Each retains the empty committed-replay loader check. All four use identical coverage counts, with every supported type tried. The final source passed fixed-7 and deep-50 before commit in the order requested; both used HEAD d1068e4 plus the untracked test, whose bytes are identical after commit. No full-gate or exact-head A1.4 result is claimed.

Fixed-4/5/6 median: tests **17.38 s**, Vitest total **19.39 s**, runner wall **21.712 s**. Fixed-7: tests 17.00 s, total 19.17 s, runner wall 21.697 s.
Deep runner wall: **1,494.293 s = 24 min 54.293 s**; internal loop: 1,489,817.6257 ms. Linear 500-seed estimate: **14,942.930 s = 4 h 9 min 2.930 s**, assuming comparable machine and average trajectories. This is not a completed 500-seed result.

Deep environment was set only in the shell starting this runner call: `GUARD_BOT_SEEDS=50`, `GUARD_BOT_WEEKS=104`, `GUARD_BOT_OUT=C:/Users/Admin/.t3/local-drafts/a1-guard-bot/delivery/deep-50`. The summary confirms default first seed 1000. Fixed timing calls used only their separate absolute GUARD_BOT_OUT evidence folders.

### Historical Correction 3 measured fixed-test timeouts

Basis: the maximum retained per-test duration across fixed-4/5/6. Formula: `ceil(maxMilliseconds * 4 / 10000) * 10000`. These exact limits were used by fixed-7 and the committed file.

| Test key | Maximum measured milliseconds | Final timeout seconds |
|---|---:|---:|
| fixed-1-normal | 3,532.0362 | 20 |
| fixed-1-easy | 3,489.5668 | 20 |
| fixed-2-normal | 4,836.8012 | 20 |
| fixed-2-easy | 5,873.9895 | 30 |
| determinism-1 | 1,629.5342 | 10 |
| coverage | 2.7573 | 10 |
| committed-replays | 0.0767 | 10 |

The deep block, including its provisional 3,600-second timeout, was left unchanged as instructed. Four times its measured loop duration rounds to 5,960 seconds. The one-hour limit also does not cover the estimated four-hour 500-seed workload. This is a follow-up test-limit decision for the bug-list HOLD, not a game rule/value/save change and not a deep failure in this execution. It is called out at the top of BUG-LIST.md; no timeout or generator follow-up was implemented.

### Historical Correction 3 byte hashes and evidence

The final committed test is **12,566 bytes**, UTF-8 without BOM, LF only (230 line terminators), with one final newline and no EOF blank line. Its SHA-256 is unchanged before/after commit and matches the file used by fixed-7 and deep-50. All six A1.1 files were rehashed before this commit and still match the historical inventory below, including the frozen self-test and preserved CRLF core index. Current hashes are of actual file bytes, not decoded/reformatted text.

| File | SHA-256 |
|---|---|
| [guard-bot.test.ts](C:/Users/Admin/.t3/worktrees/Build-Settlement/qa-g6-closeout-01/packages/simulation/src/__tests__/guard-bot.test.ts) | `b874cf9b570a4733392f01a8c8cfe1a65cd6196b93e0d872ca4f3c634e2e5629` |
| [frozen self-test](C:/Users/Admin/.t3/worktrees/Build-Settlement/qa-g6-closeout-01/packages/simulation/src/__tests__/guard-bot-self.test.ts) | `dbd0c6aa615f0eac8ca8a1082348d0a2fbad374461bca4cc27fe34067ca42468` |
| [fixed-4 summary](C:/Users/Admin/.t3/local-drafts/a1-guard-bot/delivery/fixed-4/summary.json) | `bcd7568f04d219ad00fb1037e2bb251c775b15924e4d600c0a33bc5f9f4c67f0` |
| [fixed-5 summary](C:/Users/Admin/.t3/local-drafts/a1-guard-bot/delivery/fixed-5/summary.json) | `c3148be53171af54fc236144344f4a8503434e56cf782c15ad7bc62cc05eae72` |
| [fixed-6 summary](C:/Users/Admin/.t3/local-drafts/a1-guard-bot/delivery/fixed-6/summary.json) | `85a7617aedbf5cb6df9511653e36611184d000d3dbf5ba7b789222aab6cee316` |
| [fixed-7 summary](C:/Users/Admin/.t3/local-drafts/a1-guard-bot/delivery/fixed-7/summary.json) | `45c77aacfd62ba6baad7f4a3f0a360cf93007f90c0b202d92cec7206e6b38136` |
| [deep-50 summary](C:/Users/Admin/.t3/local-drafts/a1-guard-bot/delivery/deep-50/summary.json) | `ac73ff94cb85b7da2204f22915ad53081c1b3914bc652b35bcd4af6d06636266` |

The deep summary records 55,746 accepted commands, all 48 types tried, 39 types accepted, nine never accepted, 92 full-length runs and eight normal fallen-city stops. Deep P1/P2/P3/P6 checks passed; P4/P5 comparisons passed in the fixed set. [BUG-LIST.md](C:/Users/Admin/.t3/local-drafts/a1-guard-bot/delivery/BUG-LIST.md) contains the full coverage table, source-based explanations, explicit limits of the retained refusal data, and generator-only proposals.

The [A1.2 commit message](C:/Users/Admin/.t3/local-drafts/a1-guard-bot/delivery/a1-2-commit-message.txt) names Correction 3 and preserves the exact owner quote “Thu nhỏ bộ cố định (Recommended)”. Prior HOLD 1 / HOLD 2 release files and the released first timing report remain preserved. No new runner HOLD.txt exists; all new phases exited zero.

Report validation used one permitted read-only retry: PowerShell's case-insensitive match initially classified the Total row as a command. No file changed in either check. A case-sensitive .NET regex then verified all 49 coverage rows exactly against summary.json and verified the total separately, with zero mismatches. Fixed-4/5/6/7 coverage equality also checked true. Reports decoded as strict UTF-8, retained the exact Correction 3 quote, and had no BOM, CR, replacement character or blank EOF.

Current delivery is complete at the requested bug-list HOLD. No product file changed in this turn, no A1.1 file changed, and no generator proposal was applied. No 500-seed run, full A1.4 gates, build, smoke, push, PR or merge occurred. The assigned clean worktree is retained for Claude/owner review; no storage cleanup was performed.

## Historical report before Correction 3

The report below preserves A1.1 and the first timing HOLD. Its old pending decision, missing-deep status, uncommitted A1.2 statement and earlier test-file hash are historical and superseded by the current results above.

### Historical status and required decision

**HOLD at Task A1.2 Step 2.** Task A1.1 passed and is committed. All three fixed-set runs passed their 12 tests, but their tests-only median is **121.89 seconds**, over the approved 30-second budget. The binding plan explicitly requires HOLD at this point. Recommend a plan correction reducing fixed-set weeks while preserving the properties and command-coverage assertion, then measuring again. No replacement week count was tested or adopted.

The deep run and A1.2 commit were not started. This is a plan timing HOLD, not a runner-error HOLD. See [BUG-LIST.md](C:/Users/Admin/.t3/local-drafts/a1-guard-bot/delivery/BUG-LIST.md) for all three timings, the complete acceptance table, coverage limits and the scope of the zero-failure result.

Model: **gpt-6.1-sol**. Reasoning effort: **xhigh**. Date: **2026-12-15**.

Worktree: `C:/Users/Admin/.t3/worktrees/Build-Settlement/qa-g6-closeout-01`.
Branch: `feat/a1-guard-bot`.
Base: `2878e4d486afef1f4e3367dc7b40839ae58ce6e6`.
Base tree: `bf8c0b47798228eb9ed49ed9ca0f6a7acf77ac8b`.
A1.1 commit: `d1068e418fa9718883eba9bf99c16e29a634b0f6`.
A1.1 tree: `87c9283bc91aa10320c8ed8d5134ab89f2d1aaf3`.

### Historical binding inputs and invariants

Verified SHA-256 inputs:

| Input | SHA-256 |
|---|---|
| binding-plan-c19cc9e.md | `7524d65917d5589698e32c09bd1cc740938fb94da8f68f12720923f0a7fac332` |
| Shared haven-run.cjs | `e6bbf3954d698480fd44ca10549f310d6f2f1ef71ccafd539f7176792b5df4f9` |
| a1-run.json | `bd83e723eea85b43cfe9e37a11ed7bac66707ec29a0b050ea03815acb887a32e` |
| Frozen guard-bot-self.test.ts | `dbd0c6aa615f0eac8ca8a1082348d0a2fbad374461bca4cc27fe34067ca42468` |

Corrections 1–2 were followed. The accepted self-test was not edited. The two appended core exports are exactly `export { deepFreeze } from './data/validate.js';` and `export { createSeededRandom } from './world/random.js';`. The original index bytes, including CRLF/no BOM, were preserved as the prefix. No other product file changed.

The bot uses its own seeded RNG; gameplay RNG calls remain inside the real executor. Bot decisions do not use Math.random, wall time or timers. Sessions start with the named Guard Keeper draft; state hashes use JSON.stringify; codec checks/reloads occur only in Planning; refusals receive the unfrozen mutation probe; forced End Week clears card, robbery and refusal through real commands; toReplay rejects successful results. All these paths remain covered by the frozen self-tests.

### Historical runner phases and exit codes

All execution used the unchanged shared runner and configuration. No label was reused. The child and runner exit codes were both zero for every phase below.

| Phase | Command / action | Child exit | Runner exit | Result / full log |
|---|---|---:|---:|---|
| run:green-self | npx vitest run packages/simulation/src/__tests__/guard-bot-self.test.ts | 0 | 0 | 17 passed / 0 failed; [log](C:/Users/Admin/.t3/local-drafts/a1-guard-bot/delivery/runner/green-self.txt) |
| run:green-typecheck | npm run typecheck | 0 | 0 | All workspaces pass; Svelte 0 errors / 0 warnings; [log](C:/Users/Admin/.t3/local-drafts/a1-guard-bot/delivery/runner/green-typecheck.txt) |
| run:green-lint | npm run lint | 0 | 0 | ESLint passes with max-warnings=0; [log](C:/Users/Admin/.t3/local-drafts/a1-guard-bot/delivery/runner/green-lint.txt) |
| commit:a1-1 | Runner allowlist staging and commit | 0 / 0 | 0 | Six paths, clean after commit; [log](C:/Users/Admin/.t3/local-drafts/a1-guard-bot/delivery/runner/a1-1.txt) |
| run:fixed-1 | npx vitest run packages/simulation/src/__tests__/guard-bot.test.ts | 0 | 0 | 12 passed / 0 failed; [log](C:/Users/Admin/.t3/local-drafts/a1-guard-bot/delivery/runner/fixed-1.txt) |
| run:fixed-2 | Same Vitest file; GUARD_BOT_OUT=delivery/fixed-2, absolute path | 0 | 0 | 12 passed / 0 failed; [log](C:/Users/Admin/.t3/local-drafts/a1-guard-bot/delivery/runner/fixed-2.txt) |
| run:fixed-3 | Same Vitest file; GUARD_BOT_OUT=delivery/fixed-3, absolute path | 0 | 0 | 12 passed / 0 failed; [log](C:/Users/Admin/.t3/local-drafts/a1-guard-bot/delivery/runner/fixed-3.txt) |
| run:deep-50 / red:deep-50 | Not started: binding timing gate HOLD | — | — | No deep duration, seed count or 500-seed extrapolation claimed |
| commit:a1-2 | Not started | — | — | New fixed/deep test preserved uncommitted |

The GREEN checks ran before the A1.1 commit, with HEAD at the base and the six A1.1 paths in the working tree, as required by the brief's order. Their source bytes match the subsequently committed files. The fixed runs used the A1.1 commit plus the untracked A1.2 test. Full exact-head gates, build and smoke belong to the later A1.4 phase and are not claimed here; typecheck and lint were not rerun on the new A1.2 file after the timing HOLD.

The commit body names Corrections 1–2 and preserves the owner quotes verbatim: “Duyệt cả 6 theo đề xuất (Recommended)” and “Mở 2 hàm ra, làm tiếp (Recommended)”. See [commit message](C:/Users/Admin/.t3/local-drafts/a1-guard-bot/delivery/a1-1-commit-message.txt).

### Historical file SHA-256 before Correction 3

These are SHA-256 values of the actual written file bytes, not hashes of decoded/reformatted text. All new source files are UTF-8 without BOM, LF only, with one final newline and no EOF blank line. Core index retains its pre-existing CRLF/no-BOM format: 67 CRLF line terminators and no blank EOF. Its checkout-byte hash is deliberately distinguished from a Git-normalized LF blob; the committed tree above pins the normalized source. The self-test hash still exactly matches Claude's accepted RED contract.

| File | Bytes | SHA-256 |
|---|---:|---|
| [core index](C:/Users/Admin/.t3/worktrees/Build-Settlement/qa-g6-closeout-01/packages/core/src/index.ts) | 2,712 | `57c5a3525a2b18333a92949efee50eb4afb5bc228285183fb9cd2a672b2b4f26` |
| [frozen self-test](C:/Users/Admin/.t3/worktrees/Build-Settlement/qa-g6-closeout-01/packages/simulation/src/__tests__/guard-bot-self.test.ts) | 26,974 | `dbd0c6aa615f0eac8ca8a1082348d0a2fbad374461bca4cc27fe34067ca42468` |
| [types.ts](C:/Users/Admin/.t3/worktrees/Build-Settlement/qa-g6-closeout-01/packages/simulation/src/__tests__/guard-bot/types.ts) | 848 | `ddf6687c4d5628167bb06e21704417aab4a444519110dcfd5004e6a4a0982bc3` |
| [commands.ts](C:/Users/Admin/.t3/worktrees/Build-Settlement/qa-g6-closeout-01/packages/simulation/src/__tests__/guard-bot/commands.ts) | 19,405 | `e3ad94b1753d07065f76b5cd33c260625bbeb3d1f5888047a18a06d0e5498446` |
| [properties.ts](C:/Users/Admin/.t3/worktrees/Build-Settlement/qa-g6-closeout-01/packages/simulation/src/__tests__/guard-bot/properties.ts) | 2,713 | `cf455f10c58d05177d55e595d7f4ac184f4dd9fe306dab05efe84717155af420` |
| [run.ts](C:/Users/Admin/.t3/worktrees/Build-Settlement/qa-g6-closeout-01/packages/simulation/src/__tests__/guard-bot/run.ts) | 8,159 | `b3a80bf8f94c666e73596ad8b07f8c0809915da51ef2a0075d1ce5d1d61fcf55` |
| [fixed/deep test, uncommitted](C:/Users/Admin/.t3/worktrees/Build-Settlement/qa-g6-closeout-01/packages/simulation/src/__tests__/guard-bot.test.ts) | 12,235 | `c9fcfcdf319bf0081c16cf6404df05a62c90257dc33a0f7373961bbd804cf7c2` |
| [fixed-2 summary](C:/Users/Admin/.t3/local-drafts/a1-guard-bot/delivery/fixed-2/summary.json) | 12,784 | `42359535be6f7ac25f10d85a84c6ed74e1496c47eeba22df0bcc6a5e1a92637d` |
| [fixed-3 summary](C:/Users/Admin/.t3/local-drafts/a1-guard-bot/delivery/fixed-3/summary.json) | 12,767 | `0d2cb29335af9cae463a024fbc5cdeff17dc3c0605dcdf3a1bdd23b38a0d23a8` |

### Historical measured fixed-test timeouts

Basis: fixed-2's retained per-test measurements. Formula: `ceil(measuredMilliseconds * 4 / 10000) * 10000`. The resulting explicit timeouts were present for fixed-3, which passed. These are test limits, not changes to any gameplay value or to the 30-second suite budget. A revised fixed-set workload will require new measurements.

| Test measurement key | Measured seconds, fixed-2 | Timeout seconds |
|---|---:|---:|
| fixed-1-normal | 27.147785 | 110 |
| fixed-1-easy | 12.408163 | 50 |
| fixed-2-normal | 9.832584 | 40 |
| fixed-2-easy | 18.682177 | 80 |
| fixed-3-normal | 9.482629 | 40 |
| fixed-3-easy | 17.312630 | 70 |
| fixed-4-normal | 8.515748 | 40 |
| fixed-4-easy | 9.299489 | 40 |
| determinism-1 | 4.385911 | 20 |
| determinism-2 | 2.765224 | 20 |
| coverage | 0.001857 | 10 |
| committed-replays | 0.000061 | 10 |

The deep block was written but remains unexecuted; its provisional 3,600-second timeout has no measured justification yet. No deep-mode success is claimed. The committed-replay glob accepted the currently empty fixture folder in every fixed run.

### Historical delivery and preserved HOLD history

No files were edited while a run was active. Runner, configuration, binding copies, RED report and both historical HOLD release records were preserved. No new runner HOLD.txt exists because all new phases exited zero; the timing HOLD is recorded in this report and BUG-LIST.md.

The assigned worktree and uncommitted A1.2 test remain available for Claude and the owner. No push, PR, merge, game bug fix, dependency change, config change, server, cleanup or storage reclamation was performed. Execution stops here pending the timing correction; no queued message alone overrides this HOLD.

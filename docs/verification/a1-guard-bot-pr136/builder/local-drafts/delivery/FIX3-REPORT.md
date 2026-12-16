# A1 Correction 8 — Builder FIX3 report

Status: HOLD — Builder continuation complete; owner-authorized smoke rerun passed, push and remote head/tree verified; awaiting Claude/Astra focused R2b review.

Builder: gpt-6.1-sol, xhigh reasoning effort. Local date: 2026-12-16 (Asia/Bangkok); execution timestamps below are UTC. Worktree: `C:/Users/Admin/.t3/worktrees/Build-Settlement/qa-g6-closeout-01`, branch `feat/a1-guard-bot`. PR: https://github.com/tanntran2000/Build-Settlement/pull/136.

Owner Tân, verbatim, 2026-12-16: "Sửa nhỏ R2, Astra xem lại riêng R2 (Recommended)". Binding plan Correction 8 at `b4e3542`, local `plan8.md`, SHA-256 `25d46047ecc1f85f6c46c112127c2acf6c853045c164c3d0b7d839c6d3618f93`. Astra round 3 SHA-256 `3cac2a5c94eef7b79e46593b076fc815b1bed531ba5ad784d633c6c66206ae7c`. Astra's P2 section was read first, followed by the full review and C8. R1, R3, R4 and R5 were accepted in round 3; this change addresses R2b only.

Starting head `bcf31a761389676cb7a190518e4db710a7f6ab91`, tree `ddef20d025d1200c2a787c1a771bd6eaaf91cb28`; base `2878e4d486afef1f4e3367dc7b40839ae58ce6e6`. Initial worktree clean. Runner configuration SHA-256 `39c8782e9da70f79598a502b35e7b84eab706a7d259007546e4b303bd86d8046`; shared runner SHA-256 `e6bbf3954d698480fd44ca10549f310d6f2f1ef71ccafd539f7176792b5df4f9`. Hashes were checked before RED.

## Owner-authorized continuation, 2026-12-16

Owner Tân, verbatim: "Chạy riêng test 5 lần, rồi chạy lại smoke 1 lần (Recommended)".

Claude's targeted repeat was already complete before this continuation: 15/15 passed, exit 0. Builder confirmed HEAD `d642dda2e649e425a6e1a3ebd7b6cd3952ea0b25` with empty `git status --porcelain`, then renamed `delivery/runner/HOLD.txt` to `delivery/runner/HOLD-4-fix3-smoke-released.txt` as instructed. Its bytes and SHA-256 are unchanged. No code, test, configuration or timeout was edited. Builder did not manually read, copy, edit or delete worktree `test-results` contents during this continuation.

The single authorized full rerun, `smoke:fix3-smoke-r2`, passed **554/554**, child and runner exit 0, at the same head and a clean worktree. Its phase wall time was **3,664.358 s (1 h 1 min 4.358 s)**. `push:fix3-push fix3-gates fix3-smoke-r2` then exited 0; the regular push and `git ls-remote` confirmed the remote head. A fresh fetch and remote-commit inspection confirmed head `d642dda2e649e425a6e1a3ebd7b6cd3952ea0b25`, tree `6b302e07ddbec7b6f7bdb445ee3b2643b2d7858c`.

The prior finalized HOLD report was 14,423 bytes, SHA-256 `117cc0f65c73014778a7794c6975ae820cd9993e445bddbbaf59ffc5041efd90`. Its first smoke failure, artifacts and lost-wait records remain below; status and path references have been updated to distinguish that initial HOLD from this authorized continuation. Detailed Tester and new runner evidence is appended at the end.

## Regression and RED evidence

Added one test to `guard-bot-fixes.test.ts`: **R2b a dispatcher command mutation cannot erase a genuinely forced attempt**. It submits twelve valid SET_LEVY commands, then three correct END_WEEK commands for week 1 and revision 12. The injected executor decrements each END_WEEK revision in place before invoking the real dispatcher. The expected failure is exactly `{ property: 'P6', step: 15, message: 'Forced END_WEEK did not advance after 3 attempts.' }`, on both the original run and portable replay. The recorded commands and original tape must retain revision 12. Removing the fault must let the replay complete one week without a guard failure.

The original 19,016-byte fixes file remains an exact byte prefix of the expanded file: prefix SHA-256 `37a8d463c7eab7c227eca5402b6669ec5a7d79a4c48b98cf21b8ae5fd1ae8872`. Thus all 16 existing tests and their helpers are unchanged. The expanded file is 20,719 bytes, SHA-256 `957825f60535eba5b99f89bd03af296d554396b11430d972c63e58cb570bec18`; it was not changed after RED. The frozen self-test remains SHA-256 `dbd0c6aa615f0eac8ca8a1082348d0a2fbad374461bca4cc27fe34067ca42468`.

`red:fix3-red`: child exit 1, runner exit 0 as expected; **16 existing cases passed, one new case failed**. Predicted first failure: `expect(out.failure).toEqual(failure)` receives null. Observed first failure at line 371: `expected null to deeply equal { property: 'P6', step: 15, … }`. Prediction matched. Raw log: `runner/fix3-red.txt`, UTC 2026-12-15 22:03:01.504–22:03:12.485.

## Fix

`runGuard` now computes `forcedAttempt` from the detached, already-recorded command copy before invoking the executor. The retry check uses this captured boolean. Mutating the executor's command object therefore cannot erase its original forced-action provenance. The matching predicate itself is unchanged, preserving the stale-at-entry control's ordinary refusals and valid fourth attempt.

Only `guard-bot/run.ts` and the appended regression test changed. Product code, the generator, game RNG usage, all existing test assertions and all timeouts are unchanged. No deep run is performed, as C8 item 3 directs.

## GREEN and fixed timings

`run:fix3-new`: **17/17 fixes tests passed**, including the new P6 run/replay assertion, the fault-removed replay control, and the unchanged stale-at-entry control. `run:fix3-self`: **17/17 frozen self-tests passed**. Typecheck and lint exited 0; Svelte reported zero errors and warnings. The expanded fixes file retained its RED hash after these checks.

| Label | Tests | Fixed block seconds | Vitest seconds | Runner wall seconds |
| --- | --- | ---: | ---: | ---: |
| fix3-fixed-1 | 7/7 | 18.984 | 20.60 | 22.889 |
| fix3-fixed-2 | 7/7 | 17.873 | 19.98 | 22.316 |
| fix3-fixed-3 | 7/7 | 20.352 | 22.22 | 24.593 |

Median: **20.60 s** for Vitest, 18.984 s for the fixed block, 22.889 s including runner overhead; each is below 30 s. All 48 command types were tried in every fixed set. Maximum individual fixed test: 6.703 s. Existing 20 s fixed and 10 s determinism/coverage/replay timeouts were retained. No game property failure was found. The precommit diff is exactly two paths, 34 added lines and one removed line.

## Commit, quiet and seven gates

`commit:a1-7` exited 0. Commit `d642dda2e649e425a6e1a3ebd7b6cd3952ea0b25`, tree `6b302e07ddbec7b6f7bdb445ee3b2643b2d7858c`, title `test(simulation): guard bot matches forced actions before dispatch`. The body cites Correction 8 and the owner decision verbatim. The runner verified two allowlisted paths and a clean worktree after committing. The gate runner again verified this exact head and a clean worktree.

`quiet:fix3-quiet` was invoked once and passed its fifth built-in round; its earlier samples caused internal cooldowns, not phase failures or manual reruns. CPU mean/peak percentages by round: 14.4/27, 8/21, 25.4/48, 17.8/56, 0.2/1. Ports 4173 and 4174 were free. All five sampling commands exited 0. Phase UTC 2026-12-15T22:08:34.021Z–2026-12-15T22:29:21.299Z; wall 1,247.278 s.

All seven gates exited 0 in the prescribed order at the committed head. Raw full output is retained in `runner/fix3-gates.txt`.

| Gate | Command | UTC start, 2026-12-15 | UTC end, 2026-12-15 | Exit/result |
| --- | --- | --- | --- | --- |
| 1 | `git diff --check origin/main...HEAD` | 22:29:28.941 | 22:29:29.004 | 0 |
| 2 | `npm run lint` | 22:29:29.005 | 22:29:44.738 | 0 |
| 3 | `npm run typecheck` | 22:29:44.744 | 22:30:24.063 | 0 |
| 4 | `npm run check:architecture` | 22:30:24.064 | 22:30:31.683 | 0 |
| 5 | `npm run test:architecture` | 22:30:31.683 | 22:31:13.009 | 0; 154/154 |
| 6 | `npm test` | 22:31:13.010 | 22:33:32.848 | 0; 201 files, 4,131/4,131 tests |
| 7 | `npm run build` | 22:33:32.848 | 22:34:04.861 | 0; existing large-chunk advisory |

The full-suite fixed block took 56.657 s under parallel suite load; individual fixed tests took 13.421, 14.544, 10.794 and 11.248 s, and determinism took 6.614 s. All passed within the unchanged 20 s and 10 s per-test timeouts. This full-suite block is recorded separately from the three standalone measurements used for the 30 s median budget.

## Smoke failure and preserved evidence

`smoke:fix3-smoke` ran exactly once. Phase start UTC 2026-12-15T22:34:12.437Z; child start 22:34:12.613Z; child end 2026-12-16T00:49:08.733Z; runner HOLD recorded at 00:49:08.760Z. Child exit 1, runner exit 1. Phase start to child end: **8,096.296 s (2 h 14 min 56.296 s)**. Playwright reported **553 passed, 1 failed**, 554 total, displayed duration 2.2 h.

Failed case: `[chromium] tests/e2e/outside.spec.ts:23:48 — invalid clearing draft "" stays local`. Error: `Test timeout of 60000ms exceeded.` The failing operation was `locator.setInputFiles` in `tests/e2e/character-life-navigation.helpers.ts:152`, waiting for `getByLabel('Import checkpoint', { exact: true })`; the locator had resolved to the hidden file input. The error-context snapshot shows the Start screen: Continue disabled, `No local checkpoint`, and New Game active. The evidence establishes this timeout and screen state; it does not establish a root cause. No UI, helper, product or timeout change was attempted.

Immediately after completion notification, before any inspection, the entire worktree `test-results` directory was copied to `C:/Users/Admin/.t3/local-drafts/a1-guard-bot/delivery/fix3-smoke-test-results/`. **138 files, 46,779,763 bytes** were preserved; each archived file's SHA-256 matched its source. Builder made no targeted rerun; Claude later performed the owner-authorized targeted repeat documented below.

Failure artifacts inside that archive:

| Relative path | Bytes | SHA-256 |
| --- | ---: | --- |
| `outside-invalid-clearing-draft-stays-local-chromium/error-context.md` | 13,935 | `be3ac22aeb12839791c0353f0e9d9a31db8ce16f488565b2fd017c29bb4c2b75` |
| `outside-invalid-clearing-draft-stays-local-chromium/trace.zip` | 36,264 | `6ee2f0d89fcd7374a01b7028da38014aac0cdbdd20936474e091ec1814ee25a8` |

The full archive inventory is `delivery/FIX3-ARTIFACTS-SHA256SUMS.txt`: 26,309 bytes, SHA-256 `491db7b1711faec265aa4c4c46a06d40b4dc8c0a6cfdf38b729c2ac151bf9a58`. It uses UTF-8 without BOM, LF, one final newline, no EOF blank line. Artifact bytes themselves were preserved without normalization.

While smoke was active, the wait tool returned `gRPC code-mode host timed out waiting for execution outcome response`. The single alternate plain-log-read attempt returned `The exec runtime was replaced. Stored values and running cells were lost.` Builder stopped with the result unconfirmed and did not restart or deliberately stop smoke. The later background-completion notification established exit 1; only artifact preservation, plain evidence reads and this requested HOLD report followed. No file was edited while smoke was running.

Initial HOLD disposition: `runner/HOLD.txt` recorded the first smoke failure, SHA-256 `60896c27680f9c293f54f7c58a496cd8a788836060bc5f79cb35e56ab51cb609`. Builder stopped all runner work and retained the local commit and evidence. The subsequent explicit owner release authorized the one rerun and conditional push recorded above and below. The original HOLD is now preserved as `runner/HOLD-4-fix3-smoke-released.txt`; no active `runner/HOLD.txt` remains after the successful continuation. The assigned worktree and evidence are retained for Claude/Astra review. Storage reclaimed: 0 bytes.

## Runner phase ledger

Every validation, build and commit command used the shared runner and the same configuration; artifact preservation and report work used plain file operations. Labels were unique. RED's child failure was expected; all runner exits before smoke were 0. Times are UTC. Initial rows start on 2026-12-15; the first smoke ends on 2026-12-16. Continuation rows show full 2026-12-16 timestamps.

| Phase | UTC start | UTC end | Child exits | Runner exit |
| --- | --- | --- | --- | ---: |
| `red:fix3-red` | 22:03:01.504 | 22:03:12.485 | 1, expected | 0 |
| `run:fix3-new` | 22:04:55.800 | 22:05:04.241 | 0 | 0 |
| `run:fix3-self` | 22:05:09.539 | 22:05:15.832 | 0 | 0 |
| `run:fix3-typecheck` | 22:05:22.939 | 22:06:05.192 | 0 | 0 |
| `run:fix3-lint` | 22:06:10.432 | 22:06:25.855 | 0 | 0 |
| `run:fix3-fixed-1` | 22:06:32.133 | 22:06:55.022 | 0 | 0 |
| `run:fix3-fixed-2` | 22:07:00.770 | 22:07:23.086 | 0 | 0 |
| `run:fix3-fixed-3` | 22:07:28.194 | 22:07:52.787 | 0 | 0 |
| `commit:a1-7` | 22:08:28.261 | 22:08:28.833 | 0, 0 | 0 |
| `quiet:fix3-quiet` | 22:08:34.021 | 22:29:21.299 | 0, 0, 0, 0, 0 | 0 |
| `gates:fix3-gates` | 22:29:28.766 | 22:34:05.083 | Seven 0 exits | 0 |
| `smoke:fix3-smoke` | 22:34:12.437 | 2026-12-16 00:49:08.760 HOLD | 1 | 1 |
| `smoke:fix3-smoke-r2` | 2026-12-16 00:53:17.295 | 2026-12-16 01:54:21.653 | 0 | 0 |
| `push:fix3-push fix3-gates fix3-smoke-r2` | 2026-12-16 01:54:29.004 | 2026-12-16 01:54:36.669 | 0, 0 | 0 |
| `run:fix3-r2-remote-fetch` | 2026-12-16 01:54:46.530 | 2026-12-16 01:54:48.841 | 0 | 0 |
| `run:fix3-r2-remote-tree` | 2026-12-16 01:54:55.632 | 2026-12-16 01:54:55.753 | 0 | 0 |

No further runner phase was invoked before the owner release. After that release, Builder ran exactly one full smoke rerun, the conditional regular push and the requested remote verification. No deep run or additional test attempt was made.

## Raw evidence byte hashes

These SHA-256 values are computed from the unchanged files' bytes. Full outputs, commands, UTC and exit codes remain in the runner logs.

| File relative to delivery | Bytes | SHA-256 |
| --- | ---: | --- |
| `runner/fix3-red.txt` | 1,880 | `0eac9ff6adb64c6388af45166afaf88a4e3b619efbc32d974ebea558d02c0ef1` |
| `runner/fix3-new.txt` | 714 | `cfecb3975160c95047cbe1e56648b2e6b504781b60a8fe670e09b4a391739c19` |
| `runner/fix3-self.txt` | 715 | `38480ca214d68526bbc2caa7c6748562fa7e07f8b5598cce12259013c7573f81` |
| `runner/fix3-typecheck.txt` | 1,316 | `3ee6ba134144ae222b514552f40043faa5d479c02ba83e296445c938d13394ab` |
| `runner/fix3-lint.txt` | 466 | `b7c1b3f14cdf5d50fac5c9bf91fe14413ea5a5e3bcd0a7360fb353abdbc16fc1` |
| `runner/fix3-fixed-1.txt` | 7,632 | `5176786ef4e55a662d3888350aa4679b14a48f4bf4bc758a622cbd42d412a69c` |
| `runner/fix3-fixed-2.txt` | 7,650 | `af6206419733ee718e7441ed0b49720c5e51f9aa30bb3cc17ff1228a1769097e` |
| `runner/fix3-fixed-3.txt` | 7,650 | `60e2e4889a254c277717f1594fdd8103cec57784e3aba7a51cca0719f06a42ad` |
| `runner/a1-7.txt` | 1,482 | `ca7d6265a0522dc5d1e3df0578a2c18b5749833df2ac4ca32dbfe82aef35e103` |
| `runner/fix3-quiet.txt` | 3,984 | `14015f89461aa04a0a91fbadd641088d3191db6e64b343896359a3dc3e7aefa4` |
| `runner/fix3-gates.txt` | 58,014 | `128918fc7eaf25eccf338041481f125aa90f8d8e9187123f885351c9bc3ad37c` |
| `runner/fix3-smoke.txt` | 86,892 | `27654213957e2ba97934b6fcafda4e7f60de251415d57c851550e2159f6a1f99` |
| `commit-a1-7.txt` | 476 | `7a7e1140aeb128944753ded78ef75ffb32c5aa6c37177e34600863de8f1d86f7` |
| `runner/HOLD-4-fix3-smoke-released.txt` | 758 | `60896c27680f9c293f54f7c58a496cd8a788836060bc5f79cb35e56ab51cb609` |

## Committed source byte inventory

The following hashes were captured from committed blobs at `d642dda2e649e425a6e1a3ebd7b6cd3952ea0b25`, not from a CRLF checkout conversion. All listed committed blobs are UTF-8 without BOM, LF, one final newline and no EOF blank line. Only the fixes test and `run.ts` differ from parent `bcf31a7`; the other six entries retain their prior bytes.

| Repository path | Bytes | SHA-256 |
| --- | ---: | --- |
| `packages/core/src/index.ts` | 2,645 | `e8fbf3d65560539995b48731bb5c343118eb3ea6bb4e6974ad5932ac8196a015` |
| `packages/simulation/src/__tests__/guard-bot-self.test.ts` | 26,974 | `dbd0c6aa615f0eac8ca8a1082348d0a2fbad374461bca4cc27fe34067ca42468` |
| `packages/simulation/src/__tests__/guard-bot-fixes.test.ts` | 20,719 | `957825f60535eba5b99f89bd03af296d554396b11430d972c63e58cb570bec18` |
| `packages/simulation/src/__tests__/guard-bot.test.ts` | 13,595 | `6d2b7c6c0db412589fa29f83caba3a3e4f70eb97b6635c380729f0111613a503` |
| `packages/simulation/src/__tests__/guard-bot/commands.ts` | 30,624 | `636f7dac9d4323b7e70829e22181bf38be72f9021857aa4ca581e9c9801e9d97` |
| `packages/simulation/src/__tests__/guard-bot/properties.ts` | 4,892 | `00f5d709f143c993c84eaab7785ab6cdf936d19feabb3c265abf85317d5a52af` |
| `packages/simulation/src/__tests__/guard-bot/run.ts` | 14,528 | `9dc444b00022e331d968aef745987cc0fe4694a55b34afc321c43d0fa42729d2` |
| `packages/simulation/src/__tests__/guard-bot/types.ts` | 991 | `5a249ec86315c107d8d17b871e0282a48b4fafc4a0169e5ee3370153e936fe95` |

The report's final bytes are checked as strict UTF-8 without BOM, LF, one final newline and no EOF blank line, with the Vietnamese owner quote intact. Its final byte SHA-256 is supplied in the Builder handoff after the last write, avoiding a self-referential hash inside this file.

## Tester evidence and authorized smoke rerun

Tester Claude reported a targeted run at `d642dda` with `CI=1`, `--repeat-each=5` and a separate output directory before releasing this continuation. The saved log `C:/Users/Admin/.t3/local-drafts/a1-guard-bot/tester/fix3-targeted-repeat5.txt` was read in full: **15 passed (55.1 s), exit=0**. It covers all three invalid-clearing inputs (`abc`, empty string and `9007199254740992`) five times each, including the originally failing empty-string case. Builder did not repeat this targeted command.

Before that targeted run, Tester preserved the first failure in `C:/Users/Admin/.t3/local-drafts/a1-guard-bot/tester/fix3-smoke-failure-copy/outside-invalid-clearing-draft-stays-local-chromium/`. Both `error-context.md` and `trace.zip` exist there and have the same byte sizes and SHA-256 values as the first-smoke artifacts in Builder's archive. Tester described the initial 2.2 h run as machine-slow, with normal smoke around 48 min; this is the Tester's assessment, not an established root-cause finding.

The exact owner authorization appears near the top of this report. Builder followed its order: verify head and clean worktree, rename the existing HOLD, run one full smoke rerun, then push only after exit 0. There was no source edit, additional test attempt, timeout change or manual operation on worktree `test-results` contents.

`smoke:fix3-smoke-r2`: phase UTC **2026-12-16T00:53:17.295Z–2026-12-16T01:54:21.653Z**, **3,664.358 s** wall. The smoke child ran from 00:53:17.487Z to 01:54:20.951Z and exited 0; the runner exited 0. Playwright reported **554 passed (1.0 h), zero failures**, using one worker. The runner verified the same tested head and a clean worktree after completion. The only output advisories were the existing large bundle chunk and NO_COLOR/FORCE_COLOR warnings. The wait tool returned normally during this invocation; its confirmed process completion preceded every read of this rerun's log.

## Push and remote readback

`push:fix3-push fix3-gates fix3-smoke-r2` exited 0, phase UTC **2026-12-16T01:54:29.004Z–2026-12-16T01:54:36.669Z**. The runner checked the existing seven-gate seal and the new full-smoke seal at the exact tested head, plus branch and worktree cleanliness. It ran `git push -u origin feat/a1-guard-bot` (regular push, exit 0) and `git ls-remote --heads origin feat/a1-guard-bot` (exit 0). The remote returned:

```text
d642dda2e649e425a6e1a3ebd7b6cd3952ea0b25 refs/heads/feat/a1-guard-bot
```

The very next tool call linked PR https://github.com/tanntran2000/Build-Settlement/pull/136 to this T3 thread successfully (`alreadyLinked: true`). No PR content was edited.

`run:fix3-r2-remote-fetch` ran `git fetch origin feat/a1-guard-bot`, exit 0, UTC 01:54:46.530Z–01:54:48.841Z. `run:fix3-r2-remote-tree` ran `git show -s --format=%H%n%T FETCH_HEAD`, exit 0, UTC 01:54:55.632Z–01:54:55.753Z. The freshly fetched remote commit returned exactly:

```text
d642dda2e649e425a6e1a3ebd7b6cd3952ea0b25
6b302e07ddbec7b6f7bdb445ee3b2643b2d7858c
```

Thus the pushed head and remote tree match the locally tested commit and tree. Existing same-head results remain 17/17 fixes, 17/17 frozen self-tests, seven gates passing, architecture 154/154 and unit 4,131/4,131; those validation phases were not repeated in this continuation. No new commit was made.

## Continuation evidence byte hashes

Paths below are relative to `C:/Users/Admin/.t3/local-drafts/a1-guard-bot/`. The released HOLD's bytes remain identical to the original first-smoke HOLD. No active `delivery/runner/HOLD.txt` exists after this successful continuation.

| File | Bytes | SHA-256 |
| --- | ---: | --- |
| `tester/fix3-targeted-repeat5.txt` | 1,717 | `16007bda7031315bef09957669b95b5bf80303645f3a04571dc0e7fdbb17c131` |
| `tester/fix3-smoke-failure-copy/outside-invalid-clearing-draft-stays-local-chromium/error-context.md` | 13,935 | `be3ac22aeb12839791c0353f0e9d9a31db8ce16f488565b2fd017c29bb4c2b75` |
| `tester/fix3-smoke-failure-copy/outside-invalid-clearing-draft-stays-local-chromium/trace.zip` | 36,264 | `6ee2f0d89fcd7374a01b7028da38014aac0cdbdd20936474e091ec1814ee25a8` |
| `delivery/runner/HOLD-4-fix3-smoke-released.txt` | 758 | `60896c27680f9c293f54f7c58a496cd8a788836060bc5f79cb35e56ab51cb609` |
| `delivery/runner/fix3-smoke-r2.txt` | 83,752 | `75a64be6274cfa692528c0bb21ea88484173de32d2f7fb1d970e9b842d0424f6` |
| `delivery/runner/fix3-push.txt` | 1,121 | `20049666821d2abeca47b3337f4a1e3b2f4a7b3e900171a9076011166182e846` |
| `delivery/runner/fix3-r2-remote-fetch.txt` | 559 | `6f91e4fe9541c36d0ca1bfadab52b57f5c2e7ed854a45ecf63fe16011a09f32b` |
| `delivery/runner/fix3-r2-remote-tree.txt` | 534 | `ad39975a3234b2e1102045b6b963f4f50a38b2bc0f3518441c80044536ed1b23` |

Builder now ends in the requested handoff HOLD for Claude and Astra's focused R2b assessment. This is not a new runner-failure HOLD. No merge, additional smoke attempt, product/test change or CI verdict is claimed. The assigned worktree, original failure archives, Tester copies and runner evidence are retained. Storage reclaimed: 0 bytes.

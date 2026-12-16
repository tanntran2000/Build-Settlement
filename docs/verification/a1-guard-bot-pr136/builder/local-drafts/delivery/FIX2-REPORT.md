# A1 Correction 7 — Builder FIX2 report

Status: **HOLD — Builder complete; Claude Tester and Astra round 3 pending.** All requested local checks, regular push and remote readback passed. C7's rule remains: if Astra round 3 still finds R1 open, it goes to the owner, not a third fix.

Builder: gpt-6.1-sol, xhigh reasoning effort. Date: 2026-12-15. Worktree: `C:/Users/Admin/.t3/worktrees/Build-Settlement/qa-g6-closeout-01`, branch `feat/a1-guard-bot`. PR: https://github.com/tanntran2000/Build-Settlement/pull/136.

Owner Tân, verbatim: "Sửa cả 4, Astra lần 3 (Recommended)". Binding plan: Correction 7 at `b78caaf`, local `plan7.md`, SHA-256 `dad38c7d689ecb57d66967771503b1fd5bffb5d2e3bd6d3fecdfa7821ad9e72b`. Astra round 2 SHA-256 `787add7e2891f97af5f1ee4d1cb5f9bb80ccbd4cf6c2e3e67721df2028709a70`. C7, findings 1–4 and the P3 checkpoint note were read fully before implementation.

Starting head `f9f086a1258b6ecbb603c648df1a1d92b86e4449`, tree `524ac42167223ba8461924ee34c4995bf2ef9062`; base `2878e4d486afef1f4e3367dc7b40839ae58ce6e6`. Runner configuration SHA-256 `39c8782e9da70f79598a502b35e7b84eab706a7d259007546e4b303bd86d8046`; shared runner SHA-256 `e6bbf3954d698480fd44ca10549f310d6f2f1ef71ccafd539f7176792b5df4f9`. Both were checked before RED. The starting worktree was clean.

## R1 clarification — binding note

The read-only Researcher and Builder found that comparing two saved, different command tapes literally would continue failing after removing a draw-only fault. Claude clarified the rule before the R1 test was written. The note is quoted verbatim:

> Use P4-only regeneration; retain both saved tapes (Recommended). You are right: my C7 item 1 wording ("playback compares the two recorded tapes") contradicts "passes after its removal". That is my brief error, not a scope change. Rule: a P4 fixture keeps both historical tapes and their hashes as evidence. Its replay verdict regenerates two runs from the recorded seed, difficulty and checkpoint, using the current generator, and compares commands and per-step hashes. So it fails while the draw fault exists and passes once it is removed. Plain and version-1 replay, including frozen S10, still dispatch their recorded commands exactly. State this rule in FIX2-REPORT.md and quote this note. Continue.

Implementation follows that rule with a version-2 generated P4 fixture carrying both historical traces. Version-1 playback retains exact recorded-command dispatch. This version is for test ReplayFiles only; game save formats and product code are unchanged.

## RED contract

Only `guard-bot-fixes.test.ts` changed before RED: 130 added lines, zero removed lines. Its original 11 tests remain unchanged; five new tests cover R1–R5. The complete RED test file SHA-256 is `37a8d463c7eab7c227eca5402b6669ec5a7d79a4c48b98cf21b8ae5fd1ae8872`. It has not been changed after RED. The frozen self-test remains `dbd0c6aa615f0eac8ca8a1082348d0a2fbad374461bca4cc27fe34067ca42468`.

`red:fix2-red`: runner exit 0, child exit 1 as expected. **11 old tests passed, all five new tests failed at their predicted assertions.** Full log: `runner/fix2-red.txt`, UTC 2026-12-15 14:59:26.950–14:59:33.718.

| Item | New test | Predicted assertion | Observed first failure | Match |
| --- | --- | --- | --- | --- |
| R1 | a generated P4 fixture retains both traces and rechecks a draw-only divergence | fixture playback failure equals P4, step 1, `Runs differ at step 1.` | line 346: received null | yes |
| R2 | stale END_WEEK tape commands are ordinary refusals before the valid forced action | failure is null, followed by week 1 completion | line 88: received P6, step 15, `Forced END_WEEK did not advance after 3 attempts.` | yes |
| R3 | an END_WEEK cohort credit cannot offset a removed named resident | failure equals P1, step 3, `Headcount components disagree with END_WEEK budget.` | line 125: received null; real market/End Week control and live-state validity checks had passed | yes |
| R4 | a reload-only P1 record retains and replays its Planning checkpoint | replay reproduces P1, step 3, `Successful command returned an invalid live session.` | line 301: received null, although the original reloaded run failed P1 | yes |
| R5 | a P5 fixture rejects a checkpoint beyond its command tape | captured error equals `Error('Replay checkpoint was not reached.')` | line 318: received undefined, accepting the fixture | yes |

## Fixes

- **R1:** `toReplay` accepts the reference run for a P4 comparison. The fixed-set recorder supplies it and creates a version-2 P4 fixture with both command tapes, both complete hash arrays and each used checkpoint. Version-2 playback validates that evidence and regenerates two current runs from the stored GuardRun/checkpoints, then compares their commands and hashes. Historical traces are retained unchanged as evidence. Version-1 P4 remains exact tape playback twice; other version-1 cases retain their existing dispatch semantics. The loader accepts versions 1 and 2. The new draw-only test gives null versus [] for twelve Planning draws; both real refusals and all state hashes are equal, so only P4 command comparison detects the fault. Playback fails with the draw spy installed and passes after it is restored, without changing the fixture.
- **R2:** the watchdog builds the actual forced command for the current state and matches its complete field set and primitive values without depending on object-key order. A stale revision, wrong week, wrong card/answer or extra field is an ordinary refusal. Only the genuine forced action consumes its three-attempt budget. The twelve levies / three stale END_WEEK / valid END_WEEK negative control reaches week 1 and records all three ordinary stale refusals. Both original forced-refusal tests still pass.
- **R3:** headcount reads and budgets are separate for cohorts and named NPCs. Immigration and soldier deaths affect cohorts; acquisitions, release/sale, household departure and Wife sacrifice affect named residents. The existing net-total diagnostic is preserved, then component budgets are checked independently, catching offsetting +1/−1 errors. The test buys through the real guild market, completes a real End Week, and injects a valid-live-state cohort credit plus roster/profile removal. Its real-command control passes; the mutant and its portable replay fail P1.
- **R4:** `GuardResult.reloadAt` records an actually completed codec reload, not a requested future step. Every property retains that used checkpoint in its ReplayFile, and playback applies it. The wrapper no longer overwrites actual metadata with a requested checkpoint or emits a secondary comparison failure for an individually failed run. Plain records without a used reload keep the frozen version-1 shape. The alias-based P1 test reproduces only after the step-2 reload, retains that checkpoint, fails on playback with the fault, and passes without it.
- **R5:** replay rejects checkpoints beyond a finite tape and also verifies that execution really completed each requested reload. This catches early termination before an in-range checkpoint as well. The beyond-tape P5 fixture throws the exact error and stays unchanged.

No production file, game rule, value, game save format, generator or timeout was edited. The new fixture version belongs to the test harness. The five new tests and the original 11 were unchanged after RED.

## Initial GREEN checks and fixed timings

`run:fix2-new`: 16/16 passed. `run:fix2-self`: frozen 17/17 passed. Typecheck and lint both exited 0. All three fixed sets passed 7/7 and tried all 48 command types.

| Label | Fixed block seconds | Vitest seconds | Runner wall seconds |
| --- | ---: | ---: | ---: |
| fix2-fixed-1 | 16.548 | 18.34 | 20.744 |
| fix2-fixed-2 | 19.020 | 20.86 | 23.138 |
| fix2-fixed-3 | 18.482 | 20.40 | 22.953 |

Median: **20.40 s** for Vitest, 18.482 s for the fixed block, 22.953 s including runner overhead; each is below the 30 s budget. Maximum individual fixed test: 5.271 s. The existing 20 s fixed and 10 s determinism/coverage/replay limits are unchanged.

## Deep-50e

`run:deep-50e` exited 0: seeds 1000–1049, both difficulties, at most 104 weeks each. **100 runs, 111,308 commands, 47,832 accepted, 9,005 weeks played, zero P1–P6 failures and zero ReplayFiles.** 31 runs ended with a valid fallen-city refusal. All 48 types were tried; 45 accepted. The three zero-acceptance types in this 50-seed range remain BUILD_DEEP_SHAFT (1,081 attempts), PLACE_CRAFT_ORDER (1,056) and CANCEL_CRAFT_ORDER (1,035), as covered by Correction 5; the generator was unchanged.

Test work: 1,276.958 s. Vitest: 1,278.59 s. Runner wall: **1,280.948 s (21 min 20.948 s)**, UTC 2026-12-15 15:06:35.377–15:27:56.325. Raw summary: `deep-50e/summary.json`; complete log: `runner/deep-50e.txt`.

No real game failure was found by the separate headcount check or the other guards. No game-bug entry or replay was added to BUG-LIST.md. Immediately before commit, only the five intended test-side files were modified, the fixes file retained its RED hash `37a8d463…ae8872`, and the frozen self-test retained `dbd0c6aa…42468`.

## Committed head, quiet, gates, smoke and push

Commit `bcf31a761389676cb7a190518e4db710a7f6ab91`, tree `ddef20d025d1200c2a787c1a771bd6eaaf91cb28`, parent `f9f086a1258b6ecbb603c648df1a1d92b86e4449`. `commit:a1-6` exited 0, committed the five intended paths and left the worktree clean. Title: `test(simulation): guard bot keeps both P4 tapes, separate headcounts, reload checkpoints`. The UTF-8 body cites Correction 7 at b78caaf, quotes Tân's "Sửa cả 4, Astra lần 3 (Recommended)" verbatim and records the clarified P4 rule.

`quiet:fix2-quiet` exited 0 after its sixth built-in sample. This was one shared-runner invocation with its prescribed cooldowns, not manual reruns or threshold changes. Ports 4173/4174 were free throughout. UTC 15:28:40.024–15:54:33.961; wall 1,553.937 s.

| Quiet round | Mean CPU % | Peak CPU % | Meets limits |
| ---: | ---: | ---: | --- |
| 1 | 20.2 | 41 | no |
| 2 | 5.2 | 17 | no |
| 3 | 8.6 | 20 | no |
| 4 | 13.2 | 39 | no |
| 5 | 5.2 | 17 | no |
| 6 | 4.0 | 6 | yes |

`gates:fix2-gates` exited 0 at the exact committed head. All seven child commands exited 0. Architecture tests: **154/154**. Unit suite: **201 files, 4,130/4,130 tests**, Vitest 143.91 s. Under full-suite load the fixed block took 56.380 s; its four tests took 13.897 / 12.533 / 11.638 / 11.700 s and determinism 6.579 s, within the unchanged per-test limits. The standalone median above is the fixed-set budget measurement. Build passed; its existing large-chunk advisory is preserved in the raw log. The runner verified the head and clean worktree after gates.

`smoke:fix2-smoke` exited 0: **554/554 passed**, one worker, Playwright 48.3 min. UTC 2026-12-15 15:59:36.684–16:48:08.151; runner wall **2,911.467 s (48 min 31.467 s)**. The shared runner supplied `CI=1`. This was one full smoke invocation; no targeted spec or smoke rerun was performed. The Builder made no file edits while it ran. The runner verified the same head and a clean worktree afterwards. Smoke succeeded, so the failure-artifact-copy condition did not arise.

`push:fix2-push fix2-gates fix2-smoke` exited 0. It verified both logs at the tested head and ran the regular `git push -u origin feat/a1-guard-bot`, followed by `git ls-remote --heads origin feat/a1-guard-bot`. Remote output: `bcf31a761389676cb7a190518e4db710a7f6ab91 refs/heads/feat/a1-guard-bot`. Push UTC 16:48:16.410–16:48:22.989. The immediately following tool call linked PR #136 successfully (already linked).

`run:fix2-remote-fetch` fetched the branch again, then `run:fix2-remote-tree` read head and tree from that fresh FETCH_HEAD, exit 0 at 16:48:42.983 UTC. Both equal the committed values above. No force push, new PR or merge was performed. GitHub CI and independent review remain Claude's next stage; this report claims the completed local checks only.

Retained environment: `C:/Users/Admin/.t3/worktrees/Build-Settlement/qa-g6-closeout-01`, for Claude Tester and Astra round 3 on PR #136. Storage reclaimed: 0 bytes.

## Runner phases

Every runner invocation below exited 0. RED's child exit 1 is the five predicted failures; all other child commands exited 0. Labels were never reused. Full output is preserved in the corresponding runner/PHASE-LABEL.txt.

| Phase | Child exits | Runner exit | UTC start | UTC end |
| --- | --- | ---: | --- | --- |
| red:fix2-red | 1 | 0 | 2026-12-15T14:59:26.950Z | 2026-12-15T14:59:33.718Z |
| run:fix2-new | 0 | 0 | 2026-12-15T15:02:48.006Z | 2026-12-15T15:02:55.067Z |
| run:fix2-self | 0 | 0 | 2026-12-15T15:03:00.929Z | 2026-12-15T15:03:07.253Z |
| run:fix2-typecheck | 0 | 0 | 2026-12-15T15:03:16.697Z | 2026-12-15T15:03:57.868Z |
| run:fix2-lint | 0 | 0 | 2026-12-15T15:04:04.440Z | 2026-12-15T15:04:21.224Z |
| run:fix2-fixed-1 | 0 | 0 | 2026-12-15T15:04:36.672Z | 2026-12-15T15:04:57.416Z |
| run:fix2-fixed-2 | 0 | 0 | 2026-12-15T15:05:03.331Z | 2026-12-15T15:05:26.469Z |
| run:fix2-fixed-3 | 0 | 0 | 2026-12-15T15:05:31.710Z | 2026-12-15T15:05:54.663Z |
| run:deep-50e | 0 | 0 | 2026-12-15T15:06:35.377Z | 2026-12-15T15:27:56.325Z |
| commit:a1-6 | 0, 0 | 0 | 2026-12-15T15:28:32.420Z | 2026-12-15T15:28:33.014Z |
| quiet:fix2-quiet | 0, 0, 0, 0, 0, 0 | 0 | 2026-12-15T15:28:40.024Z | 2026-12-15T15:54:33.961Z |
| gates:fix2-gates | 0, 0, 0, 0, 0, 0, 0 | 0 | 2026-12-15T15:54:39.554Z | 2026-12-15T15:59:21.933Z |
| smoke:fix2-smoke | 0 | 0 | 2026-12-15T15:59:36.684Z | 2026-12-15T16:48:08.151Z |
| push:fix2-push | 0, 0 | 0 | 2026-12-15T16:48:16.410Z | 2026-12-15T16:48:22.989Z |
| run:fix2-remote-fetch | 0 | 0 | 2026-12-15T16:48:33.847Z | 2026-12-15T16:48:35.772Z |
| run:fix2-remote-tree | 0 | 0 | 2026-12-15T16:48:42.920Z | 2026-12-15T16:48:42.983Z |

### Gates 1–7 at bcf31a761389676cb7a190518e4db710a7f6ab91

| Gate | Command | Exit | UTC start | UTC end |
| ---: | --- | ---: | --- | --- |
| 1 | git diff --check origin/main...HEAD | 0 | 2026-12-15T15:54:39.731Z | 2026-12-15T15:54:39.799Z |
| 2 | npm run lint | 0 | 2026-12-15T15:54:39.800Z | 2026-12-15T15:54:53.642Z |
| 3 | npm run typecheck | 0 | 2026-12-15T15:54:53.648Z | 2026-12-15T15:55:34.479Z |
| 4 | npm run check:architecture | 0 | 2026-12-15T15:55:34.480Z | 2026-12-15T15:55:43.323Z |
| 5 | npm run test:architecture | 0 | 2026-12-15T15:55:43.324Z | 2026-12-15T15:56:24.199Z |
| 6 | npm test | 0 | 2026-12-15T15:56:24.200Z | 2026-12-15T15:58:49.778Z |
| 7 | npm run build | 0 | 2026-12-15T15:58:49.779Z | 2026-12-15T15:59:21.713Z |

## Committed byte hashes

These SHA-256 values hash raw committed blob bytes at `bcf31a761389676cb7a190518e4db710a7f6ab91`, read with `git cat-file blob`. All eight blobs decode as strict UTF-8, without BOM or CR, with one final LF and no EOF blank line. The seven test-side checkout files have identical bytes and hashes. The unchanged `core/src/index.ts` checkout retains CRLF: 2,712 bytes, SHA-256 `57c5a3525a2b18333a92949efee50eb4afb5bc228285183fb9cd2a672b2b4f26`; its committed blob is listed below.

| Path | Blob bytes | SHA-256 |
| --- | ---: | --- |
| packages/core/src/index.ts | 2,645 | e8fbf3d65560539995b48731bb5c343118eb3ea6bb4e6974ad5932ac8196a015 |
| packages/simulation/src/__tests__/guard-bot-self.test.ts | 26,974 | dbd0c6aa615f0eac8ca8a1082348d0a2fbad374461bca4cc27fe34067ca42468 |
| packages/simulation/src/__tests__/guard-bot-fixes.test.ts | 19,016 | 37a8d463c7eab7c227eca5402b6669ec5a7d79a4c48b98cf21b8ae5fd1ae8872 |
| packages/simulation/src/__tests__/guard-bot.test.ts | 13,595 | 6d2b7c6c0db412589fa29f83caba3a3e4f70eb97b6635c380729f0111613a503 |
| packages/simulation/src/__tests__/guard-bot/commands.ts | 30,624 | 636f7dac9d4323b7e70829e22181bf38be72f9021857aa4ca581e9c9801e9d97 |
| packages/simulation/src/__tests__/guard-bot/properties.ts | 4,892 | 00f5d709f143c993c84eaab7785ab6cdf936d19feabb3c265abf85317d5a52af |
| packages/simulation/src/__tests__/guard-bot/run.ts | 14,465 | 2817b4536921b372a473c25a4a5a873c2ebd371b633401434e80a111b139030d |
| packages/simulation/src/__tests__/guard-bot/types.ts | 991 | 5a249ec86315c107d8d17b871e0282a48b4fafc4a0169e5ee3370153e936fe95 |

## Raw evidence hashes

Paths below are relative to this delivery folder. SHA-256 hashes actual file bytes. The report's own final byte hash is supplied in the Builder handoff.

| Evidence | Bytes | SHA-256 |
| --- | ---: | --- |
| runner/fix2-red.txt | 5657 | 0e137c6b77f59b45c0e7a3b7ea3c5c834b44ccb08114b0de3c4065de6101569e |
| runner/fix2-new.txt | 714 | 7b721be27b9c461b7e05d676377d3fbab0e9c99c603bc384c6eeb17be09524cc |
| runner/fix2-self.txt | 715 | 215bc71e4221f9e3b7b32cba0e4db884ed9930129f071e8785143b2ba96c5153 |
| runner/fix2-typecheck.txt | 1316 | e2b167c836ef77a27547228f2d970b2f8ee53924400eae26dd29cdc3bbb7b98f |
| runner/fix2-lint.txt | 466 | 64e52cc5888b83f2ac1fee03b86392dee58b3afa1bda1535a3f5bdadede87235 |
| runner/fix2-fixed-1.txt | 7667 | 934b430cdc2b5dc93cf689a43fd66f8e0458f9d3969769cc2c40f92fd0ec1aa5 |
| runner/fix2-fixed-2.txt | 7633 | 2a13b9602ed4fb230f38590cab91766d4acd58eb870c09ece8710284707c9c5f |
| runner/fix2-fixed-3.txt | 7633 | 0bbfc9275fa50fc01d8d7b2381b6fab1086635b19d8dbf36cb333b46c4812a81 |
| runner/deep-50e.txt | 28864 | 8bd85d7d6231f55f6822b52a0f38d7dbcf09c2c6c273513e147ba3ab9919a4a7 |
| runner/a1-6.txt | 2109 | 6f50efc5c4c68055c6449d3d3d8bb5a93de6e339f52053161dc8227a2ce17f8f |
| runner/fix2-quiet.txt | 4711 | c89e002b0006bc07d1bbfb2bcf7034f170a1f5d74c06f96570e0561478eccf56 |
| runner/fix2-gates.txt | 57996 | 02f859bc6fc65edd0fa0a983005609425943ee0f18a72d409763b0d4f2f3f75d |
| runner/fix2-smoke.txt | 83750 | aabd7d290fcc7e7ed2e8fb0f3a2b6a6f41607f5f195e0131a54fca7adbe359d8 |
| runner/fix2-push.txt | 1118 | 2715b2c1570e4f99338dd0e3ed7885d2ee0d025d9037d54e6bbef155f3e03cb7 |
| runner/fix2-remote-fetch.txt | 553 | 595b390995cb8a304c29291b6531a07fb2776a8fd71e8351245a328a065e9f39 |
| runner/fix2-remote-tree.txt | 528 | 2edd2f0445a1ccf21210f0b6e1d0fa1e6b5c4cd2eb95c900b2a374d6620a8ed1 |
| deep-50e/summary.json | 44755 | 62da8567b2fd8a3cdb528d7825d75f6aaccffb46ae9cd5b397e3754239b1a09b |
| commit-a1-6.txt | 577 | 9d9414a3755efcfde13f92985581a9ee33281306618b1e7db34a30a41b40cc67 |

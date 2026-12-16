# A1 Correction 6 — Builder FIX1 report

Status: **HOLD — Builder work complete; Claude Tester and Astra round 2 pending.** All requested local checks passed, and the regular push and remote readback succeeded. F3 wording/evidence remains Claude's assignment.

Builder: gpt-6.1-sol, xhigh reasoning effort. Date: 2026-12-15. Worktree: `C:/Users/Admin/.t3/worktrees/Build-Settlement/qa-g6-closeout-01`, branch `feat/a1-guard-bot`. PR: https://github.com/tanntran2000/Build-Settlement/pull/136.

Owner Tân, verbatim: "Sửa cả 6". Binding plan: Correction 6 at `7ec80fa`, local `binding-plan-c6.md`, SHA-256 `b6ef28d60fd7fbacd69e9af0316a7905a8f845ac9c5edd77578614a9798b0bac`. Astra round 1 SHA-256: `e699e77f261868a9fa634e4b8816aebe413e5346bc2005b01cd7c51a1d4f9763`. Both were read before implementation. F3 wording belongs to Claude; this report covers Builder findings F1, F2, F4, F5 and F6.

Starting head: `9482eab2ef11143f7b21b4cc06a7dc10af5fe341`; tree `d3ce0b9060eb71b48f13cbdc30edbd4c1607436b`; base `2878e4d486afef1f4e3367dc7b40839ae58ce6e6`. Runner SHA-256 `e6bbf3954d698480fd44ca10549f310d6f2f1ef71ccafd539f7176792b5df4f9`; config SHA-256 `39c8782e9da70f79598a502b35e7b84eab706a7d259007546e4b303bd86d8046`. Runner and config hashes were checked before RED.

## RED contract and observed failures

New file: `packages/simulation/src/__tests__/guard-bot-fixes.test.ts`. SHA-256 at RED: `fabafaef28fa202aa5802603b2eabdef5cfcc360212163b2215e4ab8064ee519`. The file was not changed after RED. Existing `guard-bot-self.test.ts` remains byte-frozen at `dbd0c6aa615f0eac8ca8a1082348d0a2fbad374461bca4cc27fe34067ca42468`.

`red:fix1-red`: child exit 1, runner exit 0 (the expected RED contract). 11 failed, 0 passed, all at the predicted assertions. Full evidence: `runner/fix1-red.txt`, UTC 12:36:56.052–12:37:02.463.

| Finding / case | Test name | Predicted assertion | Observed first failure | Match |
| --- | --- | --- | --- | --- |
| F1 P4 | a portable P4 replay still detects the process-local executor fault | replay failure equals the exact P4 object | line 72: expected null to deeply equal P4, step 3, `Runs differ at step 3.` | yes |
| F1 P5 | a portable P5 replay retains the checkpoint and reproduces the reload-only fault | replay failure equals the exact P5 object | line 89: expected null to deeply equal P5, step 3, `Reload changed continuation at step 3.` | yes |
| F2 END_WEEK | an always-refused END_WEEK is bounded on run and playback | failure equals P6 at step 15, after three attempts | line 109: expected null to deeply equal that P6 object | yes |
| F2 NEXT_WEEK | an always-refused NEXT_WEEK is bounded on run and playback | failure equals P6 at step 16, after three attempts | line 109: expected null to deeply equal that P6 object | yes |
| F4 live city | CITY_FALLEN in a live city is a recorded failure and cannot silently end the run | failure equals P6 at step 1 | line 137: expected null to deeply equal `CITY_FALLEN refusal from a live city.` | yes |
| F4 fallen success | a fallen-city success is recorded instead of thrown | captured throw is undefined | line 24: received Error `A fallen city did not refuse its probe.` | yes |
| F4 fallen refusal | a fallen-city wrong refusal is recorded instead of thrown | captured throw is undefined | line 24: received the same Error | yes |
| F5 no error | a refusal with missing error retains P3 without emitting malformed diagnostics | captured throw is undefined | line 24: received TypeError `Cannot read properties of undefined (reading 'code')` | yes |
| F5 no code | a refusal with missing code retains P3 without emitting malformed diagnostics | diagnostics equal [] after exact P3 check | line 179: received a callback entry with undefined code | yes |
| F5 no message | a refusal with missing message retains P3 without emitting malformed diagnostics | diagnostics equal [] after exact P3 check | line 179: received a callback entry with undefined message | yes |
| F6 | a normal market purchase passes and a person credited to both cohorts and NPCs fails | failure equals P1 at step 2 | line 218: expected null to deeply equal `Headcount changed by 2; BUY_NPC allows 1.`; the real BUY_NPC control had already passed | yes |

## Fixes and validation snapshots

- F1: `runReplay` uses the recorded tape twice for P4 and compares commands and every hash. P5 replay files retain `reloadAt`; playback compares a plain tape run against the same tape reloaded through the real codec at that Planning checkpoint. The fixed-set recorder passes the checkpoint into the portable file. Non-P5 version-1 files keep their existing shape, including the frozen S10 exact-object contract. Tests also remove the injected fault and prove playback then passes.
- F2: forced END_WEEK, NEXT_WEEK and blocking answers have semantic progress checks and a three-attempt limit. Refusal or successful non-progress produces a P6 record and a portable replay. The same loop checks generated runs and tape playback. During final inspection, the initial per-phase counter was refined to retain counts per command across phase changes: END_WEEK changing phase without advancing the week must not erase its own stall count. Any genuine advance clears that command's count. Both self-check files were unchanged; final validation was repeated under fresh labels. This was a static-review refinement, not a failed runner phase.
- F4: CITY_FALLEN is matched against the pre-command stage. A live-city CITY_FALLEN refusal and any non-CITY_FALLEN outcome from a fallen input become recorded P6 failures. Valid fall termination still sends exactly one probe and passes frozen S08.
- F5: diagnostics emit only when both error fields are non-empty strings. Every refusal still gets its unfrozen mutation probe; a P2 mutation failure retains priority, and malformed error shapes retain P3 instead of throwing.
- F6: `checkHeadcount` sums the active settlement's cohorts and unique named NPC IDs. Accepted BUY_NPC allows +1; SELL_NPC, RELEASE_NPC and a release notice allow -1; BID_NPC allows +1 only when its lot moves from open to won. END_WEEK allows reported immigration arrivals minus soldiers killed, household departures and a Wife sacrifice. Other accepted commands allow zero. End Week bought/sold/released summaries are not counted again. The test uses seed 42, a real BUILD guild and BUY_NPC, then injects an additional cohort credit while retaining a valid live state. The control has 100 cohort members and one named NPC; the mutant fails P1.

Current product code was read to establish the headcount budget: `npc-acquisition.ts:125–181`, `household-week.ts:155–179`, `character-life-command.ts:115–170`, `society-week.ts`, `tile-trial-week.ts:99–171` and `crime-week.ts`. The existing codebase-memory index was stale for current code and excluded test helpers; coverage checks were followed by current source reads. No game RNG helper is called by the new checks.

Initial validation before the counter refinement: new tests 11/11, frozen tests 17/17, typecheck and lint exit 0. Fixed Vitest durations 22.65 / 21.80 / 22.68 s, median 22.65 s. `deep-50d` passed: 100 runs, 111,308 commands, zero P1–P6 failures; test work 1,441.002 s, Vitest 1,443.08 s, runner wall 1,445.525 s (UTC 12:42:22.280–13:06:27.805). Raw summary: `deep-50d/summary.json`; complete log: `runner/deep-50d.txt`.

Final code validation uses `fix1-new-final`, `fix1-self-final`, `fix1-typecheck-final`, `fix1-lint-final`, `fix1-fixed-final-1/2/3`, and `deep-50d-final`. The first four passed (11/11, 17/17, typecheck 0, lint 0). Final fixed-set results:

| Label | Tests | Fixed block seconds | Vitest seconds | Runner wall seconds |
| --- | --- | ---: | ---: | ---: |
| fix1-fixed-final-1 | 7/7 | 21.443 | 23.51 | 26.178 |
| fix1-fixed-final-2 | 7/7 | 20.954 | 23.02 | 25.868 |
| fix1-fixed-final-3 | 7/7 | 21.119 | 23.20 | 26.117 |

Median: 21.119 s for the fixed block, 23.20 s for Vitest, 26.117 s including the runner command; each is below the 30 s budget. All 48 types were tried in every fixed set. The final measured maximum individual fixed test was 6.300 s. Existing 20 s fixed and 10 s determinism/coverage/replay timeouts were retained as Correction 6 requires; none was loosened.

## Final deep result

`run:deep-50d-final` exited 0. Seeds 1000–1049, normal and easy, at most 104 weeks each: **100 runs, 111,308 commands, 47,832 accepted, 9,005 weeks played, zero failures and zero ReplayFiles**. 31 runs ended with a valid fallen-city refusal. All 48 types were tried; 45 accepted. Coverage counts exactly match the first deep run.

Test work: 1,356.515 s; Vitest: 1,358.65 s; runner wall: **1,361.952 s (22 min 41.952 s)**. UTC 2026-12-15 13:18:02.494–13:40:44.446. Summary: `deep-50d-final/summary.json`. Full log: `runner/deep-50d-final.txt`. Both deep runs are separate evidence for the same 50 seeds, not 100 unique seeds. The 500-seed run was not repeated, as Correction 6 requires when no game failure is found.

The three never-accepted types in this 50-seed range remain covered by Correction 5. No generator change was made:

| Type | Tried | Accepted | Refusal codes/counts |
| --- | ---: | ---: | --- |
| BUILD_DEEP_SHAFT | 1,081 | 0 | RESEARCH_REQUIRED 829; STALE_COMMAND 143; INVALID_COMMAND 36; INSUFFICIENT_RESOURCES 44; NOT_A_MINE 22; FORBIDDEN 7 |
| PLACE_CRAFT_ORDER | 1,056 | 0 | RECIPE_UNKNOWN 862; STALE_COMMAND 101; FORBIDDEN 89; NO_WORKSHOP 3 (unknown-tile diagnostics); CITY_FALLEN 1 |
| CANCEL_CRAFT_ORDER | 1,035 | 0 | ORDER_UNKNOWN 939; STALE_COMMAND 36; FORBIDDEN 60 |

No real game failure was found by F6 or the other checks. `BUG-LIST.md` therefore has no new game-bug entry or replay. The new code changes only bot checks, replay handling, the fixed-set recorder and the new self-check file. Product code, the generator, game RNG calls and all timeouts are unchanged by Correction 6.

## Committed head, gates, smoke and push

Commit `f9f086a1258b6ecbb603c648df1a1d92b86e4449`, tree `524ac42167223ba8461924ee34c4995bf2ef9062`, parent `9482eab2ef11143f7b21b4cc06a7dc10af5fe341`. `commit:a1-5` exited 0 and committed exactly five paths: the new fixes self-check plus `guard-bot.test.ts` and `guard-bot/{properties,run,types}.ts`. Commit title: `test(simulation): guard bot replays P4/P5, bounds forced steps, checks headcount`. Its body cites Correction 6 and quotes Tân's "Sửa cả 6" verbatim. The generator and frozen self-test were unchanged.

`quiet:fix1-quiet` exited 0. The runner's built-in first sample was mean 11.0%, max 27%, with ports free; after its prescribed cooldown, the second sample was mean 6.8%, max 12%, ports free. This was one runner phase, not a manual rerun.

`gates:fix1-gates` exited 0 at that exact committed head. All seven child commands exited 0. Architecture tests: 154/154. Full unit suite: **201 files, 4,125/4,125 tests**, Vitest 137.28 s. The fixed block under full-suite load took 59.808 s; its four fixed tests took 15.268 / 13.146 / 11.740 / 12.074 s and determinism 7.513 s, all within the unchanged per-test limits. The standalone three-run median above is the fixed-set budget measurement. Build passed; its existing large-chunk advisory is preserved in the full log.

`smoke:fix1-smoke` exited 0: **554/554 passed**, one worker, Playwright 48.5 min. UTC 2026-12-15 13:51:53.109–14:40:35.517; runner wall 2,922.408 s. This was one full smoke command with `CI=1` supplied by the shared runner. No targeted Playwright spec or smoke rerun was performed. The worktree stayed untouched throughout smoke, and the runner verified it clean afterwards.

`push:fix1-push fix1-gates fix1-smoke` exited 0. It verified both exact-head logs, performed the regular `git push -u origin feat/a1-guard-bot`, then read `git ls-remote --heads origin feat/a1-guard-bot`: `f9f086a1258b6ecbb603c648df1a1d92b86e4449 refs/heads/feat/a1-guard-bot`. Push UTC 14:40:42.325–14:40:48.204. The next tool call linked PR #136 to the Builder thread successfully.

Fresh remote readback: `run:fix1-remote-fetch` fetched `origin feat/a1-guard-bot`; `run:fix1-remote-tree` read `%H` and `%T` from that FETCH_HEAD at 14:41:04.956 UTC. Head and tree exactly match the committed values above. No force push, new PR or merge was performed. GitHub CI and independent review are left to Claude's next stage; this report claims the completed local checks only.

Retained environment: `C:/Users/Admin/.t3/worktrees/Build-Settlement/qa-g6-closeout-01`, for Claude Tester/Astra review of PR #136. Storage reclaimed: 0 bytes.

## Runner phases

Every runner invocation below exited 0. RED's child exit 1 is the predicted failure, not a runner HOLD. All other child commands exited 0. Labels were never reused. Full output is in the corresponding `runner/PHASE-LABEL.txt`.

| Phase | Child exits | Runner exit | UTC start | UTC end |
| --- | --- | ---: | --- | --- |
| red:fix1-red | 1 | 0 | 2026-12-15T12:36:56.052Z | 2026-12-15T12:37:02.463Z |
| run:fix1-new | 0 | 0 | 2026-12-15T12:39:04.112Z | 2026-12-15T12:39:11.608Z |
| run:fix1-self | 0 | 0 | 2026-12-15T12:39:16.677Z | 2026-12-15T12:39:23.872Z |
| run:fix1-typecheck | 0 | 0 | 2026-12-15T12:39:28.437Z | 2026-12-15T12:40:15.656Z |
| run:fix1-lint | 0 | 0 | 2026-12-15T12:40:20.842Z | 2026-12-15T12:40:40.893Z |
| run:fix1-fixed-1 | 0 | 0 | 2026-12-15T12:40:46.041Z | 2026-12-15T12:41:11.538Z |
| run:fix1-fixed-2 | 0 | 0 | 2026-12-15T12:41:17.933Z | 2026-12-15T12:41:42.359Z |
| run:fix1-fixed-3 | 0 | 0 | 2026-12-15T12:41:47.354Z | 2026-12-15T12:42:12.982Z |
| run:deep-50d | 0 | 0 | 2026-12-15T12:42:22.280Z | 2026-12-15T13:06:27.805Z |
| run:fix1-new-final | 0 | 0 | 2026-12-15T13:07:03.295Z | 2026-12-15T13:07:10.460Z |
| run:fix1-self-final | 0 | 0 | 2026-12-15T13:14:28.977Z | 2026-12-15T13:14:35.628Z |
| run:fix1-typecheck-final | 0 | 0 | 2026-12-15T13:14:41.754Z | 2026-12-15T13:15:28.444Z |
| run:fix1-lint-final | 0 | 0 | 2026-12-15T13:15:34.203Z | 2026-12-15T13:15:53.474Z |
| run:fix1-fixed-final-1 | 0 | 0 | 2026-12-15T13:15:59.583Z | 2026-12-15T13:16:25.761Z |
| run:fix1-fixed-final-2 | 0 | 0 | 2026-12-15T13:16:31.474Z | 2026-12-15T13:16:57.342Z |
| run:fix1-fixed-final-3 | 0 | 0 | 2026-12-15T13:17:02.252Z | 2026-12-15T13:17:28.369Z |
| run:deep-50d-final | 0 | 0 | 2026-12-15T13:18:02.494Z | 2026-12-15T13:40:44.446Z |
| commit:a1-5 | 0, 0 | 0 | 2026-12-15T13:41:31.939Z | 2026-12-15T13:41:32.583Z |
| quiet:fix1-quiet | 0, 0 | 0 | 2026-12-15T13:41:37.486Z | 2026-12-15T13:46:58.012Z |
| gates:fix1-gates | 0, 0, 0, 0, 0, 0, 0 | 0 | 2026-12-15T13:47:05.839Z | 2026-12-15T13:51:46.584Z |
| smoke:fix1-smoke | 0 | 0 | 2026-12-15T13:51:53.109Z | 2026-12-15T14:40:35.517Z |
| push:fix1-push | 0, 0 | 0 | 2026-12-15T14:40:42.325Z | 2026-12-15T14:40:48.204Z |
| run:fix1-remote-fetch | 0 | 0 | 2026-12-15T14:40:57.908Z | 2026-12-15T14:40:59.764Z |
| run:fix1-remote-tree | 0 | 0 | 2026-12-15T14:41:04.885Z | 2026-12-15T14:41:04.956Z |

### Gates 1–7 at f9f086a1258b6ecbb603c648df1a1d92b86e4449

| Gate | Command | Exit | UTC start | UTC end |
| ---: | --- | ---: | --- | --- |
| 1 | git diff --check origin/main...HEAD | 0 | 2026-12-15T13:47:06.014Z | 2026-12-15T13:47:06.084Z |
| 2 | npm run lint | 0 | 2026-12-15T13:47:06.085Z | 2026-12-15T13:47:21.524Z |
| 3 | npm run typecheck | 0 | 2026-12-15T13:47:21.531Z | 2026-12-15T13:48:04.687Z |
| 4 | npm run check:architecture | 0 | 2026-12-15T13:48:04.687Z | 2026-12-15T13:48:12.589Z |
| 5 | npm run test:architecture | 0 | 2026-12-15T13:48:12.590Z | 2026-12-15T13:48:55.923Z |
| 6 | npm test | 0 | 2026-12-15T13:48:55.924Z | 2026-12-15T13:51:14.931Z |
| 7 | npm run build | 0 | 2026-12-15T13:51:14.932Z | 2026-12-15T13:51:46.303Z |

## Committed byte hashes

SHA-256 below hashes raw committed blob bytes at `f9f086a1258b6ecbb603c648df1a1d92b86e4449`, read through `git cat-file blob`. All eight blobs are UTF-8 without BOM, LF only, with one final newline and no EOF blank line. The seven test-side checkout files have identical bytes and hashes to their blobs. `core/src/index.ts` retains its pre-existing CRLF checkout: 2,712 bytes, checkout SHA-256 `57c5a3525a2b18333a92949efee50eb4afb5bc228285183fb9cd2a672b2b4f26`; it was not edited in Correction 6.

| Path | Blob bytes | SHA-256 |
| --- | ---: | --- |
| packages/core/src/index.ts | 2,645 | e8fbf3d65560539995b48731bb5c343118eb3ea6bb4e6974ad5932ac8196a015 |
| packages/simulation/src/__tests__/guard-bot-self.test.ts | 26,974 | dbd0c6aa615f0eac8ca8a1082348d0a2fbad374461bca4cc27fe34067ca42468 |
| packages/simulation/src/__tests__/guard-bot-fixes.test.ts | 11,940 | fabafaef28fa202aa5802603b2eabdef5cfcc360212163b2215e4ab8064ee519 |
| packages/simulation/src/__tests__/guard-bot.test.ts | 13,476 | 04c753bd8761b9b98a6f50856cfa01a12c2d3904a1aaf3f03130efc299ac991c |
| packages/simulation/src/__tests__/guard-bot/commands.ts | 30,624 | 636f7dac9d4323b7e70829e22181bf38be72f9021857aa4ca581e9c9801e9d97 |
| packages/simulation/src/__tests__/guard-bot/properties.ts | 4,482 | 517becb6b48728a3d2a49e426a3c2a75133aab06a27319b2ebcd325f6da50675 |
| packages/simulation/src/__tests__/guard-bot/run.ts | 12,363 | 72b951e8a747e4a6810b45e9f5fbf8749e092be55495e0cfc6db8bd2c9dc88f4 |
| packages/simulation/src/__tests__/guard-bot/types.ts | 890 | 5e9309b240822c79070188c96dbb73900bc1d726ba8e7ac41bdcc2dce022c8a3 |

## Raw evidence hashes

Paths below are relative to this delivery folder. SHA-256 hashes the files' actual bytes. The report's own final byte hash is supplied in the Builder handoff.

| Evidence | Bytes | SHA-256 |
| --- | ---: | --- |
| runner/fix1-red.txt | 11022 | bd129702498f9c5d685ad5ba75350e0d4ee45d7043532abb2acc9559fdc1ee2c |
| runner/fix1-new.txt | 714 | 4ebe53ea5add9ae95b826ee12452da478677fe1427345204dac693fdc3e088f5 |
| runner/fix1-self.txt | 715 | 96c3c520b74e8df0fee1b255980bde0e7b178ba2f007ed10dd0b696e8036adac |
| runner/fix1-typecheck.txt | 1316 | f5406acb828321ce9901135734d423177bf07dd7eadc977a83c737cb79af0e81 |
| runner/fix1-lint.txt | 466 | f2a8839a3055005e5f3568d4b35373ee759348fed11f8e7f9fedf209a2ea37ca |
| runner/fix1-fixed-1.txt | 7641 | 45a8f8002b548f5ab1c47ee376b9875cf7a2d8045005285cf099de0e0d378a17 |
| runner/fix1-fixed-2.txt | 7622 | 553ec980ef540cb7c3931336332e39c9f78ccf25b1f20ee1f801eceee2129ee8 |
| runner/fix1-fixed-3.txt | 7619 | f20c8b9ba01fad9cd7f077455e307fc09b819c2e9bbe96f22143e5253d6fd62b |
| runner/deep-50d.txt | 28833 | 328f26242485f6a82182aa377acf834619d482c483d5cc97ad05286faa31cc00 |
| runner/fix1-new-final.txt | 726 | 68d7682a49253a93c346e293900c3fbe65ff4e7df7dcadacf15eddcad79b8585 |
| runner/fix1-self-final.txt | 727 | a5e40ae1e38033befed43b9b8f37511086817e57b4545357ef0bc6c75484ea2b |
| runner/fix1-typecheck-final.txt | 1328 | 6ada9beae99c9bd4cf0c61c4cd63ce11db44b2fe59f13ffe8915202443ab7148 |
| runner/fix1-lint-final.txt | 478 | 18d3345943b42dfcb276b0e361e80f6db398b1015b2f19ac940b750a994ee1ca |
| runner/fix1-fixed-final-1.txt | 7662 | 65718ae66be4d00d38f918b796a62627b915aa1c7634f21a0fb6da24b2ca9dcf |
| runner/fix1-fixed-final-2.txt | 7660 | 5b436cf77754bb612fa10a575c6de689410f3ba93323b225519fa5129c0f863b |
| runner/fix1-fixed-final-3.txt | 7635 | dad8b41bae7dd9c86d590ce89cbbe9821315677418190969fc5bba454bce12df |
| runner/deep-50d-final.txt | 28882 | 18cbc4788cbe25dc8eccd9117b678874b9743a3ab6af9a352860294541159e02 |
| runner/a1-5.txt | 2179 | 5d7d060b9aed33e9d5b2a2ede3c245b8f3251e95739939ed6f2ad0313fababf5 |
| runner/fix1-quiet.txt | 1787 | 53f6a1f90040937af2245794c595a55140b31ecc4d3dc49c67a2a9de23ae1c96 |
| runner/fix1-gates.txt | 57999 | 77905701ae22b76fdb4acaf6544c67756cfeb38e891df8e3597f59c6b0988665 |
| runner/fix1-smoke.txt | 83748 | eec2dab7e1ac3b803600e6752fa814c54d60d2d09eba90a373d6660408fb2b76 |
| runner/fix1-push.txt | 1118 | d57af5fb5f4571b7b6b1137d6928777781f633adf55a1d4a2841ba9da5a6a466 |
| runner/fix1-remote-fetch.txt | 553 | f043e8de259c864b979801ff717adca1164d3f97fd5d126a5006b6fdb59d0a80 |
| runner/fix1-remote-tree.txt | 528 | 6990a52bb2b26a1de337caae5d2c871063e4f10e37ce0dfa2e8e993bf0cdf325 |
| deep-50d/summary.json | 44724 | 224f82fe8971cc935c05eefc7328c4c3670495273fe59e2a693f48d1a4ca7c73 |
| deep-50d-final/summary.json | 44761 | 6d3b9b7dda2c399313d02461c9d3885b0ae57f82e59c72b7eac7f2686c0e9b03 |
| commit-a1-5.txt | 457 | fab3c10f4b85e79aa549f47049894672c743f49b71aa7bdc98c3b5ccf81e8620 |

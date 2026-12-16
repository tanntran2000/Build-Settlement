# A1.4 Builder report — authorized smoke rerun passed; branch pushed

## 1. Owner-authorized rerun and current result

Owner Tân, 2026-12-15, verbatim: **“Chạy lại smoke 1 lần, pass thì push (Recommended)”**. Claude released the first smoke HOLD by renaming its record to [HOLD-3-a14-smoke-released.txt](C:/Users/Admin/.t3/local-drafts/a1-guard-bot/delivery/runner/HOLD-3-a14-smoke-released.txt). The authorization was one full smoke rerun at the same head, then a regular push only if it passed. No code or test change was authorized or made.

**The authorized full rerun passed: 554 passed / 0 failed; child exit 0 / runner exit 0.** The previously failing 390px case passed in **3.6 seconds**. The runner verified the same tested head/tree and a clean worktree before and after smoke. This was the sole full rerun after the first smoke failure; no further test command followed it.

| Command / phase | Exit | UTC start | UTC end | Result |
|---|---:|---|---|---|
| smoke:a14-smoke-2 — CI=1 npm run test:smoke | Child 0; runner 0 | 2026-12-15T11:14:34.479Z | 2026-12-15T12:08:16.110Z | 554 / 554 passed |
| git push -u origin feat/a1-guard-bot | 0 | 2026-12-15T12:08:28.246Z | 2026-12-15T12:08:32.064Z | New remote branch created, regular push |
| git ls-remote --heads origin feat/a1-guard-bot | 0 | 2026-12-15T12:08:32.065Z | 2026-12-15T12:08:33.931Z | Remote head equals tested head |
| push:a14-push a14-gates a14-smoke-2 | Runner 0 | 2026-12-15T12:08:27.809Z | 2026-12-15T12:08:33.932Z | Passing exact-head gate/smoke logs verified |

The smoke row gives the complete phase interval. Its child command ran **2026-12-15T11:14:34.660Z → 2026-12-15T12:08:15.319Z**, **3,220.659 seconds**. Complete runner wall was **3,221.631 seconds = 53 min 41.631 s**; Playwright printed **554 passed (53.5m)**.

**Push and readback succeeded.** `git ls-remote` returned **`9482eab2ef11143f7b21b4cc06a7dc10af5fe341`** for **`refs/heads/feat/a1-guard-bot`**. A subsequent read-only `git rev-parse refs/remotes/origin/feat/a1-guard-bot 'refs/remotes/origin/feat/a1-guard-bot^{tree}'` exited 0 and returned that same head and tree **`d3ce0b9060eb71b48f13cbdc30edbd4c1607436b`**. The head was read from the server; the tree is the Git commit object's tree for that verified head. Post-push `git status --porcelain=v1` was empty.

The push reused the already passing seven-gate log `a14-gates` and the newly passing `a14-smoke-2` log at the identical head. No force push, new commit, code/test/config change, PR or merge occurred. The Builder execution and push are complete; independent review and committed evidence remain downstream. The first failure is retained below, including its log, recorded artifact hashes and the Tester's explicit note that the two generated files were deleted by the targeted recheck and are not recoverable.

Before this update, the report was 17,927 bytes, SHA-256 `0d5186798d778ed73104d0aa955e9a9d917d97b7fa826d8841deefbed5e99fe2`. Its deep-run tables, coverage counts and gate results are retained. The prior smoke failure has not been removed or recast as a pass.

## First smoke attempt — historical; HOLD released by the owner

**Historical HOLD at `smoke:a14-smoke`, child exit 1 / runner exit 1.** Full smoke finished **553 passed / 1 failed**. The shared runner wrote its HOLD record at **2026-12-15T11:00:45.082Z**; that record is now retained as [HOLD-3-a14-smoke-released.txt](C:/Users/Admin/.t3/local-drafts/a1-guard-bot/delivery/runner/HOLD-3-a14-smoke-released.txt). No runner command, rerun, fix or push followed until the owner explicitly released this HOLD and authorized the single full rerun recorded above.

The first packet requested Orchestrator/Tester review of the error context and trace before a separate, bounded diagnosis or execution brief. The root cause remained unverified; no test or product change was proposed from that result alone.

At that first HOLD, the ten deep chunks and gates 1–7 had passed, but push and its remote-head readback had not run. The owner-authorized rerun and successful push above supersede that publication status. No PR or merge has occurred.

## Scope and pinned provenance

Model **gpt-6.1-sol**, effort **xhigh**, date **2026-12-15**.
Assigned worktree `C:/Users/Admin/.t3/worktrees/Build-Settlement/qa-g6-closeout-01`; branch `feat/a1-guard-bot`.
Base **`2878e4d486afef1f4e3367dc7b40839ae58ce6e6`**.
Tested and final local head **`9482eab2ef11143f7b21b4cc06a7dc10af5fe341`**.
Tested and final local tree **`d3ce0b9060eb71b48f13cbdc30edbd4c1607436b`**.

Owner Tân, 2026-12-15, verbatim: **“Chấp nhận 45/48, đi tiếp (Recommended)”**. [Binding plan at 764f4c7](C:/Users/Admin/.t3/local-drafts/a1-guard-bot/binding-plan-764f4c7.md), Corrections 4 item 5 and 5, SHA-256 **`7303b63e5379348345b3fb769d7dca5c462db28af664a95b40e7b9b72dd11df7`**, read and verified before execution.

Runner SHA-256 **`e6bbf3954d698480fd44ca10549f310d6f2f1ef71ccafd539f7176792b5df4f9`**; configuration SHA-256 **`bd83e723eea85b43cfe9e37a11ed7bac66707ec29a0b050ea03815acb887a32e`**. Both match before and after execution. Frozen self-test SHA-256 remains **`dbd0c6aa615f0eac8ca8a1082348d0a2fbad374461bca4cc27fe34067ca42468`**.

Claude corrected the brief's reused `a14` label before any affected phase ran. The original phases used `quiet:a14-quiet`, `gates:a14-gates` and `smoke:a14-smoke`. After the owner released the first HOLD, the new brief authorized `smoke:a14-smoke-2`, then `push:a14-push a14-gates a14-smoke-2`. No runner/config edit or label reuse occurred.

No source/test edit, generator work, install, branch switch, new commit, product fix or state construction occurred in either Builder execution recorded here. The sole authored file is this requested external report, written only after the active smoke ended. Read-only Git inspection after the first failure and after the later successful push returned empty `git status --porcelain=v1` and the exact head/tree above. The first smoke log and recorded artifact hashes are retained; the Tester's subsequent removal of the trace/context is disclosed explicitly.

## Ten deep chunks — all commands exited 0

Each phase ran `npx vitest run packages/simulation/src/__tests__/guard-bot.test.ts` through the shared runner. Each shell set `GUARD_BOT_SEEDS=50`, its first seed below, `GUARD_BOT_WEEKS=104`, and `GUARD_BOT_OUT=C:/Users/Admin/.t3/local-drafts/a1-guard-bot/delivery/deep-500/chunk-NN`. Each chunk ran both normal and easy and passed its single Vitest deep test. Environment variables applied only to that shell.

| Phase | Seeds, inclusive | Runs | Commands | Accepted | Guard failures | Wall seconds | Child / runner exit |
|---|---|---:|---:|---:|---:|---:|---:|
| run:deep-500-01 | 1000–1049 | 100 | 111308 | 47832 | 0 | 1676.179 | 0 / 0 |
| run:deep-500-02 | 1050–1099 | 100 | 111943 | 47988 | 0 | 1608.491 | 0 / 0 |
| run:deep-500-03 | 1100–1149 | 100 | 112174 | 47758 | 0 | 1503.549 | 0 / 0 |
| run:deep-500-04 | 1150–1199 | 100 | 110552 | 47503 | 0 | 1918.769 | 0 / 0 |
| run:deep-500-05 | 1200–1249 | 100 | 112769 | 48403 | 0 | 1650.138 | 0 / 0 |
| run:deep-500-06 | 1250–1299 | 100 | 111464 | 48113 | 0 | 1712.998 | 0 / 0 |
| run:deep-500-07 | 1300–1349 | 100 | 106291 | 46112 | 0 | 1479.877 | 0 / 0 |
| run:deep-500-08 | 1350–1399 | 100 | 110453 | 47798 | 0 | 1317.182 | 0 / 0 |
| run:deep-500-09 | 1400–1449 | 100 | 108708 | 46796 | 0 | 1279.318 | 0 / 0 |
| run:deep-500-10 | 1450–1499 | 100 | 107430 | 46241 | 0 | 1272.233 | 0 / 0 |
| Total | 1000–1499 | 1000 | 1103092 | 474544 | 0 | 15418.734 | All 0 / 0 |

Summed runner wall: **4 h 16 min 58.734 s**. End-to-end span including gaps between chunks: **2026-12-15T04:25:44.306Z → 2026-12-15T08:45:26.971Z**, **4 h 19 min 42.665 s**. Each chunk stayed below its unchanged one-hour deep timeout. All summaries have an empty `replayFiles` array; there are **zero failure ReplayFiles** and no bot-found game failure to fix.

The records contain exactly **1,000 unique seed/difficulty pairs**, with no chunk range gap or duplicate. Coverage tried counts sum exactly to 1,103,092 commands. There are **349 fallen runs**, including two that reached 104 End Weeks before the fall; **651 nonfallen runs** completed 104 weeks. Thus 653 records reached 104 End Weeks, a count that overlaps the fallen count by two.

Deep mode checks P1/P2/P3/P6 on its steps. P4/P5 independent repeat/Planning reload comparisons run in the fixed set and passed again inside gate 6; no independent deep P4/P5 comparison is claimed.

## Coverage of the 500-seed sample

**48/48 supported types tried; 47/48 accepted at least once.** The brief's expectation that the three Correction 5 types would remain at zero did not hold for the larger seed range: PLACE_CRAFT_ORDER succeeded **17** times and CANCEL_CRAFT_ORDER **9** times, with no code change. BUILD_DEEP_SHAFT remains **0 accepted / 10,253 tried**. The report records actual results; the older 45/48 result remains historical evidence, not the coverage count for these 500 seeds.

| Type | Tried | Accepted |
|---|---:|---:|
| BUILD | 57418 | 7090 |
| REPLACE | 29918 | 7564 |
| UPGRADE | 29994 | 2996 |
| NPC_ACTION | 12557 | 2971 |
| ANSWER_REFUSAL | 10418 | 355 |
| ANSWER_SECRET | 10324 | 106 |
| SET_WORKERS | 29692 | 25250 |
| SET_ENABLED | 29948 | 25471 |
| END_WEEK | 93754 | 89164 |
| NEXT_WEEK | 98884 | 88164 |
| ENACT_LAW | 11142 | 1305 |
| REPEAL_LAW | 11076 | 1174 |
| CHOOSE_CARD_OPTION | 12014 | 1798 |
| ASSIGN_NPC | 11504 | 1517 |
| UNASSIGN_NPC | 12549 | 2981 |
| MOVE_NPC_HOME | 11686 | 2214 |
| ANSWER_NOTICE | 10033 | 49 |
| EXTEND_WALL | 10099 | 12 |
| SET_TRAINING | 29558 | 16969 |
| CLEAR | 10475 | 83 |
| SET_RESEARCH | 29912 | 23773 |
| BUILD_DEEP_SHAFT | 10253 | 0 |
| BUY_ITEM | 18198 | 2383 |
| SELL_ITEM | 27390 | 6175 |
| SELL_MATERIAL | 12218 | 152 |
| DESTROY_ITEM | 27726 | 22752 |
| EQUIP_ITEM | 27732 | 12299 |
| UNEQUIP_ITEM | 17869 | 9914 |
| USE_CONSUMABLE | 11608 | 2047 |
| BUY_POTION | 15054 | 2847 |
| CLAIM_STORED_ITEM | 10482 | 358 |
| PLACE_CRAFT_ORDER | 10224 | 17 |
| CANCEL_CRAFT_ORDER | 10139 | 9 |
| BUY_NPC | 17253 | 3182 |
| BID_NPC | 18882 | 1084 |
| WITHDRAW_BID | 18874 | 11252 |
| SELL_NPC | 10490 | 411 |
| RELEASE_NPC | 12574 | 2950 |
| SET_LEVY | 30278 | 25753 |
| DONATE_MONEY | 26889 | 21444 |
| ANSWER_ROBBERY | 10716 | 513 |
| BUILD_ROOM | 29758 | 5196 |
| UPGRADE_ROOM | 29859 | 5131 |
| MOVE_TO_ROOM | 11393 | 1503 |
| SET_ROLE | 11401 | 1508 |
| BUY_FURNITURE | 29269 | 12255 |
| MOVE_FURNITURE | 19170 | 11122 |
| SELL_FURNITURE | 18800 | 11281 |
| MALFORMED | 45638 | 0 |

MALFORMED is the deliberately invalid bucket, not an additional supported type. Deep Shaft refusals reconcile exactly to its 10,253 attempts: RESEARCH_REQUIRED **7,977**, STALE_COMMAND **1,245**, INVALID_COMMAND **350**, INSUFFICIENT_RESOURCES **436**, NOT_A_MINE **185**, FORBIDDEN **58**, CITY_FALLEN **2**. These are ordinary refusals, not guard failures. Aggregate code counts do not establish every run's research completion history.

Only the successful Deep Shaft path remains unexercised in this sample. The eventual PR body, evidence README and playtest-risk entry need to distinguish this result from Correction 5's earlier three zero-acceptance types. Those documents were not edited in this no-source-edit Builder turn. No further generator work occurred.

## Quiet, gates 1–7, smoke and push

| Phase / gate | Command or check | Exit | UTC start | UTC end | Result |
|---|---|---:|---|---|---|
| quiet:a14-quiet | Five CPU samples; ports 4173/4174 free | 0 | 2026-12-15T08:46:06.355Z | 2026-12-15T08:46:19.765Z | First round passed |
| 1 | git diff --check origin/main...HEAD | 0 | 2026-12-15T08:46:29.470Z | 2026-12-15T08:46:29.544Z | Pass |
| 2 | npm run lint | 0 | 2026-12-15T08:46:29.544Z | 2026-12-15T08:46:52.314Z | Pass, max-warnings=0 |
| 3 | npm run typecheck | 0 | 2026-12-15T08:46:52.321Z | 2026-12-15T08:47:35.760Z | All workspaces; Svelte 0 errors / 0 warnings |
| 4 | npm run check:architecture | 0 | 2026-12-15T08:47:35.760Z | 2026-12-15T08:47:44.569Z | No violations, cycles or errors |
| 5 | npm run test:architecture | 0 | 2026-12-15T08:47:44.570Z | 2026-12-15T08:48:28.026Z | 154 passed / 0 failed |
| 6 | npm test | 0 | 2026-12-15T08:48:28.027Z | 2026-12-15T08:50:51.850Z | 200 files / 4114 tests passed |
| 7 | npm run build | 0 | 2026-12-15T08:50:51.850Z | 2026-12-15T08:51:24.219Z | Pass |
| smoke:a14-smoke — first attempt | CI=1 npm run test:smoke | 1 | 2026-12-15T08:51:49.098Z | 2026-12-15T11:00:45.073Z | 553 passed / 1 failed; historical HOLD released |
| smoke:a14-smoke-2 — authorized rerun | CI=1 npm run test:smoke | 0 | 2026-12-15T11:14:34.660Z | 2026-12-15T12:08:15.319Z | 554 passed / 0 failed |
| push:a14-push | Regular push, then git ls-remote readback | 0 | 2026-12-15T12:08:27.809Z | 2026-12-15T12:08:33.932Z | Remote head matches tested head; tree verified |

The quiet and push rows give phase intervals; gates 1–7 and smoke rows give logged child-command intervals. Quiet samples were **1, 7, 7, 4, 4 percent**, mean **4.6%**, max **7%**, with zero listeners. The complete `gates:a14-gates` phase was **2026-12-15T08:46:29.248Z → 2026-12-15T08:51:24.455Z**, runner exit 0, and verified the tested head/tree and clean worktree both before and after all seven gates. Build emitted a nonfatal warning about a minified chunk larger than 500 kB; it exited 0 and no configuration was changed. Gates were not rerun in the smoke-release turn; the successful push verified and reused their same-head passing log.

## Fixed-set timing under the full suite

The previously accepted fixed-12/13/14 standalone test durations are **13.07 / 13.10 / 13.36 seconds**, median **13.10 seconds**, on the source bytes committed at the frozen head. No additional three-run standalone measurement was requested or performed in this turn.

Gate 6's fixed block took **61,819.9035 ms** with the other unit files running. Its seven tests passed; observed per-test times were **14,908.5145**, **14,506.7085**, **12,389.6127**, **12,779.4933**, **7,189.2185**, **5.9499**, **0.3506 ms**, respectively. Existing per-test timeouts held. Full Vitest wall was **141.93 seconds** (200 files / 4,114 tests).

**Tester follow-up:** 61.82 seconds is this block's elapsed time under full-suite concurrency, not a measured incremental cost relative to a base suite. This single full-suite result does not establish the plan's ≤30-second incremental budget or a new three-run median. Both the accepted standalone median and the under-load result are disclosed; no new budget PASS or timing fix is claimed, and no timeout changed.

## Smoke failure and preserved evidence

Failed case **536**, `[chromium] tests/e2e/workforce-draft-error.spec.ts:27:5`, exact name:

`editing rejected workforce to still invalid clears only its old error at 390px`

Exact failure: **`Test timeout of 60000ms exceeded.`** The failing action was `locator.setInputFiles`; its call log waited for **`getByLabel('Import checkpoint', { exact: true })`**. Stack: [character-life-navigation.helpers.ts:152](C:/Users/Admin/.t3/worktrees/Build-Settlement/qa-g6-closeout-01/tests/e2e/character-life-navigation.helpers.ts:152), called from [workforce-draft-error.spec.ts:30](C:/Users/Admin/.t3/worktrees/Build-Settlement/qa-g6-closeout-01/tests/e2e/workforce-draft-error.spec.ts:30).

The saved first-failure page snapshot showed the HAVEN Start screen, with disabled Continue, active New Game and a Load checkpoint control. The root cause was **unverified**. This evidence did not distinguish a product regression, test/setup problem or environment interruption, and no fix was inferred. No trace viewer, browser action, targeted rerun or source edit was performed by the Builder before the first HOLD handback. The Tester's later targeted recheck and the owner's authorized full rerun are recorded separately below and above.

Playwright printed **1.2h** for the failed case despite its **60,000 ms** timeout; suite summary was **553 passed (2.1h), 1 failed**. Logged smoke child wall was **7,735.975 seconds = 2 h 8 min 55.975 s**. Smoke phase start to runner HOLD timestamp was **7,736.168 seconds**. These are recorded observations, not a claim that the timeout fired after exactly one minute of wall time.

During the wait, the tool host reported `gRPC code-mode host timed out waiting for execution outcome response`, then `The exec runtime was replaced`. A fresh read showed the incomplete runner log; the existing external session was still active, and was later collected after it exited 1. The smoke command was never relaunched. The relationship between that transport/runtime incident and the smoke timeout is unknown. No file was authored while smoke remained active.

| First-attempt artifact | Recorded bytes | Recorded SHA-256 from file bytes | Current availability |
|---|---:|---|---|
| [Full smoke log](C:/Users/Admin/.t3/local-drafts/a1-guard-bot/delivery/runner/a14-smoke.txt) | 86750 | `8556c5123fb547fde4c88f3fa04c0ffeb51926596d0af630b936fb38eb819a9f` | Retained; byte hash reverified after the full rerun |
| `error-context.md` | 13863 | `36511b709e9e18e54de20cbfb393f6bd80944fe4996b1bc344cbcbcd7d657573` | removed by the Tester's targeted rerun; not recoverable |
| `trace.zip` | 34459 | `8ce06020993f7b766875f885ecc8aaca03fcff52ce196aaac8238c6282391d09` | removed by the Tester's targeted rerun; not recoverable |

The two missing files originally lived under `C:/Users/Admin/.t3/worktrees/Build-Settlement/qa-g6-closeout-01/test-results/workforce-draft-error-edit-d61db-only-its-old-error-at-390px-chromium/`. They were present and hashed at the first handback. They were already absent before the Builder started `smoke:a14-smoke-2`; no archived ZIP was present in the A1 delivery folder. Their hashes above are retained historical records, not a claim that the files can still be opened or rehashed. They have not been reconstructed or replaced with other artifacts.

Claude (Tester), verbatim note:

> Claude (Tester): no archived copies exist. My own targeted Playwright rerun (delivery/tester-smoke-recheck.txt) cleared test-results/, which deleted the first failure's trace.zip and error-context.md. That was my mistake, not yours. Before the rerun I read error-context.md: it showed "Test timeout of 60000ms exceeded", waiting for getByLabel('Import checkpoint', { exact: true }), with the page snapshot on the Start screen (Continue disabled, "No local checkpoint", New Game active).

The Tester reported that `tests/e2e/workforce-draft-error.spec.ts` alone at the same head, with `--repeat-each=3`, passed **18/18**. The retained [targeted recheck log](C:/Users/Admin/.t3/local-drafts/a1-guard-bot/delivery/tester-smoke-recheck.txt) prints **18 passed (1.4m)**. This was the Tester's run, not an additional Builder rerun. The Tester considered the timeout load-related; the Builder records that assessment and the successful full rerun without claiming a proven root cause or a code fix.

## Raw deep artifacts and final boundary

Each log contains the full command, stdout/stderr, exit code, exact tested head/tree and UTC times. Each summary is a generated raw artifact outside the repository. SHA-256 values below come from file bytes, without line-ending conversion.

| Summary | Bytes | SHA-256 | Full runner log |
|---|---:|---|---|
| [01](C:/Users/Admin/.t3/local-drafts/a1-guard-bot/delivery/deep-500/chunk-01/summary.json) | 44762 | `0f2e403294dd2cb6b5f4cd22598c83446862aa31c6ca9fbf833fabeaf8a256f2` | [01 log](C:/Users/Admin/.t3/local-drafts/a1-guard-bot/delivery/runner/deep-500-01.txt) |
| [02](C:/Users/Admin/.t3/local-drafts/a1-guard-bot/delivery/deep-500/chunk-02/summary.json) | 44223 | `a84343b8dd975563ffddd5900033c2ed7a6c61f119df7baea68e7705e1b0a587` | [02 log](C:/Users/Admin/.t3/local-drafts/a1-guard-bot/delivery/runner/deep-500-02.txt) |
| [03](C:/Users/Admin/.t3/local-drafts/a1-guard-bot/delivery/deep-500/chunk-03/summary.json) | 45209 | `c62b8a7b242c05f76319c7087d688c705bc33963e0214beb520fa22f82d7504d` | [03 log](C:/Users/Admin/.t3/local-drafts/a1-guard-bot/delivery/runner/deep-500-03.txt) |
| [04](C:/Users/Admin/.t3/local-drafts/a1-guard-bot/delivery/deep-500/chunk-04/summary.json) | 44251 | `2781c2e4530554567dbd2062d777f5c8aa1c4e3f17ad8b0c072284883e4eaf6e` | [04 log](C:/Users/Admin/.t3/local-drafts/a1-guard-bot/delivery/runner/deep-500-04.txt) |
| [05](C:/Users/Admin/.t3/local-drafts/a1-guard-bot/delivery/deep-500/chunk-05/summary.json) | 44965 | `3d1d70402ed74e8277f779d379586cef47a3ae0111d2ea8c4158488bbe217cb7` | [05 log](C:/Users/Admin/.t3/local-drafts/a1-guard-bot/delivery/runner/deep-500-05.txt) |
| [06](C:/Users/Admin/.t3/local-drafts/a1-guard-bot/delivery/deep-500/chunk-06/summary.json) | 44923 | `0e01fe7b07d3cb574dcb47ec4efbe353e86b63660177621e18c913b15aa2031c` | [06 log](C:/Users/Admin/.t3/local-drafts/a1-guard-bot/delivery/runner/deep-500-06.txt) |
| [07](C:/Users/Admin/.t3/local-drafts/a1-guard-bot/delivery/deep-500/chunk-07/summary.json) | 44455 | `0c0416ab72e09e089b79f6ba203d358c3c60279d98c05a3c083ae5394e442a53` | [07 log](C:/Users/Admin/.t3/local-drafts/a1-guard-bot/delivery/runner/deep-500-07.txt) |
| [08](C:/Users/Admin/.t3/local-drafts/a1-guard-bot/delivery/deep-500/chunk-08/summary.json) | 44749 | `00def580ac0662f2a8641e8c342f7b45d41dc5b456cb3137e089688a01ff70db` | [08 log](C:/Users/Admin/.t3/local-drafts/a1-guard-bot/delivery/runner/deep-500-08.txt) |
| [09](C:/Users/Admin/.t3/local-drafts/a1-guard-bot/delivery/deep-500/chunk-09/summary.json) | 44978 | `6411901d660cf0db2a9a1b09fd9bf3ddabb4c9be3f544fa5c912fc08280355fe` | [09 log](C:/Users/Admin/.t3/local-drafts/a1-guard-bot/delivery/runner/deep-500-09.txt) |
| [10](C:/Users/Admin/.t3/local-drafts/a1-guard-bot/delivery/deep-500/chunk-10/summary.json) | 43948 | `eb21ce58911aaebe8aced844bf51c0db7bee5e9ef537fcf9d0c6d25a51e51d14` | [10 log](C:/Users/Admin/.t3/local-drafts/a1-guard-bot/delivery/runner/deep-500-10.txt) |

Other raw phase logs: [quiet](C:/Users/Admin/.t3/local-drafts/a1-guard-bot/delivery/runner/a14-quiet.txt), [gates 1–7](C:/Users/Admin/.t3/local-drafts/a1-guard-bot/delivery/runner/a14-gates.txt), [first failed smoke](C:/Users/Admin/.t3/local-drafts/a1-guard-bot/delivery/runner/a14-smoke.txt), [released first HOLD record](C:/Users/Admin/.t3/local-drafts/a1-guard-bot/delivery/runner/HOLD-3-a14-smoke-released.txt), [authorized passing smoke rerun](C:/Users/Admin/.t3/local-drafts/a1-guard-bot/delivery/runner/a14-smoke-2.txt), [successful push and server readback](C:/Users/Admin/.t3/local-drafts/a1-guard-bot/delivery/runner/a14-push.txt). The released HOLD record is retained under its renamed path; no active `HOLD.txt` remains after the successful authorized rerun.

| Release/rerun artifact | Bytes | SHA-256 from file bytes |
|---|---:|---|
| [Full smoke rerun log](C:/Users/Admin/.t3/local-drafts/a1-guard-bot/delivery/runner/a14-smoke-2.txt) | 83755 | `0a7a7d01094b76846bca222923ff4ef7160c5f9c07ceccdb6f01f14f26c23159` |
| [Push and remote-head readback log](C:/Users/Admin/.t3/local-drafts/a1-guard-bot/delivery/runner/a14-push.txt) | 1316 | `82da3f2dac52295f3257dacff8ce570b67d1afd771f9c241efbda3175092958e` |
| [Tester's targeted recheck log](C:/Users/Admin/.t3/local-drafts/a1-guard-bot/delivery/tester-smoke-recheck.txt) | 2735 | `a8b4d744cb75cb9f2af6a78601391c22e0644bd412226949f09304c63153ad9a` |
| [Released HOLD record](C:/Users/Admin/.t3/local-drafts/a1-guard-bot/delivery/runner/HOLD-3-a14-smoke-released.txt) | 757 | `b50220a5052c45c3eb58fb7a2fc8b2bc6fbc49aa6cbc90fabc3b2973c8413e3a` |

One post-push read-only metadata command used an incorrectly parsed PowerShell path-list expression. It changed no files; its single retry used literal paths and succeeded. No runner phase was retried because of that inspection error, and no additional test run or source edit followed the successful full rerun.

Task A1.4 Step 1's 500-seed execution is complete with zero guard failures. The Builder's execution and push in Step 2 are **complete after the owner-authorized passing smoke rerun**. The unchanged tested head is now published to `origin/feat/a1-guard-bot`, with server head and corresponding commit tree verified above. Independent Claude testing, Astra review, committed §6 evidence, the playtest-risk entry and G5 remain downstream work. This local packet does not count as committed G5 evidence or erase the first smoke failure.

The assigned worktree is retained, clean, at the unchanged tested commit for review. No cleanup occurred; reclaimed storage is **0 bytes**. Text in this report is UTF-8 without BOM, LF, one final newline and no EOF blank line; the exact Vietnamese owner quote is checked after writing. Report tables and hashes are checked against the retained raw artifacts before handback.

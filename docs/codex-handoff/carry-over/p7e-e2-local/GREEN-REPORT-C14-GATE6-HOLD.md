# P7-E E2a C14 — HOLD: gate6 guard-bot timeout

## 1. Process decision: isolate the unchanged timed-out case before any retry

Gate6 `npm test` finished with **4527pass /1timeout /4528total**, **208passingfiles /1failedfile /209total**. The one failure is **guard-bot.test.ts:172:29**, seed1normal baseline plus Planning reload: **25690ms** displayed by Vitest versus its unchanged **20000ms** timeout. No value-pin or other test failure was reported. The shared runner stopped at gate6 and wrote HOLD. No source/test/timeout edit, test rerun, build, smoke, size measurement or push followed.

**A — Recommended:** authorize **five isolated runs of that one complete baseline-plus-reload test** at unchanged **c193d314f9c03c854d1d1f10d9296b952f863578**, with its existing20000ms timeout and no code/test/config change. Record UTC, exit, total and own test/baseline/reload durations. Stop/HOLD immediately if any isolated run times out. If all five pass, authorize one fresh quiet check and one complete gates1–7 phase, then fullCI1smoke, size and normal push as already planned. A full phase retains the shared runner's seven-command exact-head push evidence without a new wrapper. No additional timing measurement is needed unless the source changes; both committed-head median budgets already passed.

**B:** keep HOLD for performance investigation. `guard-bot.test.ts` is outside the18-path allowlist and remains untouched. No timeout increase or new path is proposed; either would require a separate owner decision.

The selected case is independently runnable: it creates its own baseline/cache before doing the reload comparison. It is distinct from the determinism sibling that requires a prior baseline. The proposed filter is `--testNamePattern=seed.1.normal.completes.without.a.guard.failure.and.reloads.in.Planning` on `packages/simulation/src/__tests__/guard-bot.test.ts`, through the shared runner with unique labels/output files. This proposal has **not** been executed. The standing instruction **"Any other test/gate failure: HOLD with the exact output"** requires a process release first.

[Full gate log](runner/e2a-c14-gates-r1.txt), [exact timeout/runner output](C14-GATE6-FAILURE.txt), [all gate UTC/exit results and18post-failure byte hashes](C14-GATES-RESULTS-R1.json), [active HOLD](runner/HOLD.txt). No automatic retry; no cause is assumed from the timeout alone.

## Failure evidence and functional guard completion

The fixed summary records the failing case's internal duration **25669.7207ms**, comprising **13790.7886ms baseline** and **11874.1047ms reload**. Both records completed **12weeks /155steps**, `fallen:false`, `failure:null`; the selected Planning reload was at step86. This evidence does not override Vitest's timeout verdict.

All four fixed baseline/reload step counts remain **155 /154 /133 /145**. Every emitted guard record has failure:null. The separate determinism case passed in **8463.381ms**, below its unchanged10000ms limit, and matched155steps. The other six guard tests passed. [Raw fixed summary](C14-GUARD-FIXED-SUMMARY.json). The MAINT-01 ownership cases also passed; [raw measured durations](C14-MAINT01-TIMINGS.json).

```text
❯ packages/simulation/src/__tests__/guard-bot.test.ts (7 tests | 1 failed) 81053ms
  × seed 1 normal completes without a guard failure and reloads in Planning 25690ms
Test Files  1 failed | 208 passed (209)
Tests       1 failed | 4527 passed (4528)
Duration    267.97s

FAIL packages/simulation/src/__tests__/guard-bot.test.ts > guard bot fixed set > seed 1 normal completes without a guard failure and reloads in Planning
Error: Test timed out in 20000ms.
❯ packages/simulation/src/__tests__/guard-bot.test.ts:172:29
Exit code: 1
UTC end: 2026-12-18T08:51:27.290Z
HOLD: AssertionError [ERR_ASSERTION]: Command failed: npm test
UTC: 2026-12-18T08:51:27.301Z
```

The full log preserves the complete diagnostic and stack; [C14-GATE6-FAILURE.txt](C14-GATE6-FAILURE.txt) is the exact copied tail. Gate6 command UTC **08:46:57.495Z–08:51:27.290Z**,269.795s; Vitest reports267.97s. A post-failure read at08:53:17.959Z found **0Gameprocesses**. No performance root cause or functional correctness waiver is inferred.

## Exact-head gates completed

All commands ran at head **c193d314f9c03c854d1d1f10d9296b952f863578**, tree **274795d22491d62886f135b426f5f7fa67074b8e**, after a fresh passing quiet sample. Gates1–5 exit0; typecheck has **0Svelteerrors /0warnings**. Architecture scan reports **0violations /0cycles /0errors**, and architecture tests **154/154pass**. Gate7 was not started because the shared runner stops on failure.

| Gate | Command | Exit | UTC start–end |
|---:|---|---:|---|
| 1 | git diff --check origin/main...HEAD | 0 | 2026-12-18T08:44:52.562Z – 2026-12-18T08:44:52.676Z |
| 2 | npm run lint | 0 | 2026-12-18T08:44:52.676Z – 2026-12-18T08:45:13.638Z |
| 3 | npm run typecheck | 0 | 2026-12-18T08:45:13.640Z – 2026-12-18T08:46:01.885Z |
| 4 | npm run check:architecture | 0 | 2026-12-18T08:46:01.886Z – 2026-12-18T08:46:11.421Z |
| 5 | npm run test:architecture | 0 | 2026-12-18T08:46:11.422Z – 2026-12-18T08:46:57.494Z |
| 6 | npm test | 1 | 2026-12-18T08:46:57.495Z – 2026-12-18T08:51:27.290Z |
| 7 | npm run build | UNRUN |  –  |

## Passing candidate timing and released quiet retry

The earlier timing-quiet attempt exhausted12rounds and was explicitly released by Orchestrator. Its log/HOLD were copied and hash-verified under runner/c14-timing-quiet-attempt-1/ before removing the released marker. **quiet:e2a-c14-timing-quiet-r2** passed first round at08:43:19.955Z: samples0,6,11,9,3, mean**5.8%**,max**11%**,portsfree. The owner already acknowledged keeping the laptop idle; no repeated idle request was made. No game process was forcibly terminated.

The unchanged committed-head timing harness then passed both warmed median criteria with **100NPCs /100onroute**,32warmups /200samples at S1week101 and S12week113. Candidate **32.4031ms /43.8926ms** medians are both<50ms. Main medians39.0471/42.90865 give observed deltas **-6.64400ms /+0.98395ms**; these are independent quiet runs, not an optimization claim. Cold/p95/max are reported below, including S12's higher tails. All raw measured results remain in the JSON; no rerun for better numbers.

| Checkpoint | Revision | Cold ms | Warmed median ms | p95 ms | Max ms |
|---|---|---:|---:|---:|---:|
| S1 | main e762c9d0 | 71.93140 | 39.04710 | 80.18230 | 182.47730 |
| S1 | candidate c193d314 | 59.65520 | 32.40310 | 42.23380 | 57.45970 |
| S12 | main e762c9d0 | 53.62790 | 42.90865 | 65.20630 | 94.18020 |
| S12 | candidate c193d314 | 43.18460 | 43.89260 | 99.39080 | 180.41990 |

[Raw candidate](c14-candidate-timing-r1.json), [S1input](c14-candidate-timing-r1.json.S1-input.json), [S12input](c14-candidate-timing-r1.json.S12-input.json), [full timing log](runner/e2a-c14-candidate-timing-r1.txt), [main measurements](main-timing-r2.json), [structured comparison](C14-TIMING-COMPARISON.json). Method: full END_WEEK dispatch, clone/validation/hash/artifact IO outside the timer; one cold sample plus32warmups and200measured samples per checkpoint. Oracle SHAunchangedbefore/after. Nodev24.19.0. Timing command UTC08:43:30.189–08:44:00.528Z, exit0. Measurement environment variables removed in finally.

Before gates, **quiet:e2a-c14-gates-quiet** also passed round1 at08:44:52.182Z: samples0,14,1,2,0, mean**3.4%**,max**14%**,portsfree. These are the actual conditions recorded before the full gate, not a claim that the timeout was caused by external load. [Timing quiet retry](runner/e2a-c14-timing-quiet-r2.txt), [pre-gate quiet](runner/e2a-c14-gates-quiet.txt).

## Commit, scope, RED and targeted pass

Builder **gpt-6.1-sol /xhigh**. Owner Tân,2026-12-18, verbatim: **"Sửa cả 5, Astra lần 2 (Recommended)"**. C14 plus scope note **77594aadc44e6e3a640b14bbe536b46e9abe709f** authorize exactly18paths. Head **c193d314f9c03c854d1d1f10d9296b952f863578**, tree **274795d22491d62886f135b426f5f7fa67074b8e**, base **e762c9d0ca3025347f17b38caba02ae9addec0d8**, branch feat/p7e-e2a-ntr-week.

Commit **fix(core): address P7-E E2a Astra round1findings** changes7files242insert11delete; cumulative **18files1205insert12delete**. The commit follows targeted213pass and precedes timing because the existing measurement harness needs a committed SHA. The shared runner wrote tested-head.json. All18filesystem hashes stay identical to the tested candidate after commit, timing and this gate; raw committed blobs are independently hashed. Both current Git diff quiet guards exit0. No source edit after commit, timeout change, assertion loosening, fixture/golden regeneration or path outside18.

- C14RED at1018fdf:13intendedfail/14passingcontrols, no setup failure or timeout; normal legacy pin passes and a test-local mutation fails its frozen trace.
- TargetedGREENr1:212pass/1old-fixturegap; all27newC14cases pass. The exact helper gap was explicitly released.
- TargetedGREENr2: **213/213pass**, all27C14cases and all4complete no-route oracle comparisons. Only the two released mock-helper type/prefix lines49/51 gain skip; the0.999999fallback and every assertion stay unchanged. No further test edit.
- The frozen oracle remains **010bb061277f8e605b58be59c5a67b2f909a307bbe10a7a092e4956382070834**. All no-route comparisons also ran in gate6 and passed; the lone failure was the guard timeout. No golden regeneration.

[Accepted RED](C14-RED-REPORT.md), [targeted213JSON](c14-green-r2.json), [commit log](runner/e2a-c14-review-fixes.txt), [source snapshot](SOURCE-SNAPSHOT-C14.json), [committed blobs](COMMITTED-SOURCE-C14.json). The new C14regression file's SHAremains50c17f305f407da3b7edef0b6fa0d9e3c3ef80abcc06b7f92606a600016b0c03. C14fixes are request-gate cleanup on owned records, sorted outcome-before-plan processing, pure scheduled skip predicate/mirror, strict event-part validation plus narrow decoded-copy recovery, and the independent legacy pin. E2bpost/distracted behavior remains outside this PR. R-038ownership is retained with no extra full-session clone in the NTR step.

## Remaining work and current state

Gate7build, fullCI1smoke, head-size measurement and push are **UNRUN atc193d314**. No Playwright rerun occurred, so no smoke-failure copy was needed. The existing actual e762size baseline is203470Bgzip, with identical installed manifest/lock hashes and measurement algorithm, but the head has not been built/measured; no size delta for c193d314 is claimed. Cap250000Bunchanged. [Base/toolchain proof](C14-SIZE-BASE-IDENTITY.json).

PR[142](https://github.com/tanntran2000/Build-Settlement/pull/142) was last read before these new gates at remote1018fdf; **Builder has not pushed c193d314**. The new commit is local, source retained. No PR edit/merge. All previous historical1018fdf unit/smoke/size results remain history and are not substituted for the pending head checks.

Harmless tooling retries (one corrected attempt each, no product changes before failure) are collected in [C14-TOOLING-RETRIES.json](C14-TOOLING-RETRIES.json), with detailed artifacts C14-GREEN-PROGRESS.json and C14-SIZE-BASE-IDENTITY.json: foreach formatting parse, UI-first package-manifest lookup, smart-apostrophe documentation delimiter. The earlier released Python quoting failure was replaced with apply_patch. No new wrapper, inlinePython product edit, sed/native-pipe edit, refresh/checkout/reset/stash/clean, source normalization, forced push or timeout change. The current failure is a test timeout and is **not** covered by the harmless-tooling retry exception.

Current runner/HOLD.txt belongs to **e2a-c14-gates-r1** and is retained. No test rerun or other runtime phase followed. Report/audit/README/STATUS and recursive SHA256SUMS are refreshed; every evidence file except the manifest itself is included. Assigned worktree retained; storage reclaimed **0B**.

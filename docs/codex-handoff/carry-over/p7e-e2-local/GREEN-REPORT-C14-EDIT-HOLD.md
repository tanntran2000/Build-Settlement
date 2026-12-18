# P7-E E2a Correction 14 — RED accepted locally; GREEN edit tooling HOLD

## 1. Current tooling HOLD

The C14 scope HOLD was released by the Orchestrator's plan note **77594aadc44e6e3a640b14bbe536b46e9abe709f**. The runner config now contains exactly the approved **18 paths**, including the loader. Owner Tân's scope approval remains **"Sửa cả 5, Astra lần 2 (Recommended)"**. No further scope decision is needed.

RED and the required legacy mutation proof completed as intended. The first GREEN product-edit command then failed: Windows PowerShell native argument quoting broke an inline `python -c` program at its first replacement tuple. Python reported **SyntaxError: invalid syntax**, exit **1**; the outer PowerShell command exited **1**. Python compilation failed before any statement ran, so **zero product files were changed**. This is a Builder tooling fault, not a regression, setup failure or product failure.

The active release says **"Any other path or failure: HOLD with the exact output."** The Builder stopped after this one edit-command failure; no retry, alternate edit, GREEN test or further execution phase followed. [Exact complete output](C14-GREEN-EDIT-ERROR.txt), [current diagnostic and all source hashes](C14-GREEN-EDIT-HOLD.json), [active runner HOLD](runner/HOLD.txt). Further GREEN execution awaits an Orchestrator tooling release; no timeout, assertion, scope or owner decision change is proposed.

```text
  File "<string>", line 5
    (import
     ^^^^^^
SyntaxError: invalid syntax
C14 scoped edit failed; HOLD
At line:40 char:48
+ ... e2Edit; if($LASTEXITCODE -ne 0){throw 'C14 scoped edit failed; HOLD'}
+                                     ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~
    + CategoryInfo          : OperationStopped: (C14 scoped edit failed; HOLD:String) [], RuntimeException
    + FullyQualifiedErrorId : C14 scoped edit failed; HOLD
```

## Starting head, scope and unchanged-source proof

Builder **gpt-6.1-sol / xhigh**. Head **1018fdfba6c8beb37ebc1d03a5410bc9bf44fd1c**, tree **981cf1f33d2ae9ba404ed39847e19560427469d7**, branch **feat/p7e-e2a-ntr-week**, base **e762c9d0ca3025347f17b38caba02ae9addec0d8**, [PR #142](https://github.com/tanntran2000/Build-Settlement/pull/142). The Orchestrator previously pushed 1018fdf. This turn made no commit or push and no PR edit or merge.

C14's four additions are exactly household-week.ts, core/ntr/invariants.ts, persistence/character-life-save.ts, and the new simulation test npc-ntr-c14.test.ts. Only the new test file and the local runner allowlist have been edited. All **14 original source byte hashes still match** their tested pins, including the frozen oracle **010bb061277f8e605b58be59c5a67b2f909a307bbe10a7a092e4956382070834**. Both tracked content/staged `git diff --quiet` guards exit **0** after the failure. The new regression test still has its pre-RED SHA-256 **50c17f305f407da3b7edef0b6fa0d9e3c3ef80abcc06b7f92606a600016b0c03**. Its exact assertions are unchanged. The 11 stat-only rows remain untouched, and ordinary CRLF warnings were correctly treated as nonfatal by exit code. No refresh, checkout, reset, stash, clean, source normalization or new wrapper was used.

The previous historical runner HOLD was copied and hash-verified into runner/c14-release-history/ before the released marker was removed. This current HOLD is a new outer-edit-command failure. No test, threshold, timeout, fixture, golden, value pin or product code was changed after RED.

## RED: 13 intended failures and 14 passing controls

At unchanged product head **1018fdf**, `red:e2a-c14-regressions-r1` ran the new 27-case file. Command UTC **2026-12-18T07:14:45.962Z–07:14:50.487Z**, **4.525 s**, Vitest exit **1**, expected RED runner phase exit **0**. Result: **13/13 intended failures**, **14/14 passing controls**, **0 setup failures, unexpected passes, pending tests or timeouts**. All failures began with their declared `C14_F1`–`C14_F4 target` assertion messages.

The failures cover the decline dispatcher, both roster orders for final-Corruption planning, missing shared skip helper and thresholds, harassment absence mirroring, event-free skip, event-kind part rejection, and codec recovery. Controls cover 12 independently malformed payloads that must stay rejected, an unchanged valid plan round-trip, and the normal P3 legacy stream pin. P3 is expected to pass on unchanged code and to fail under a deliberate legacy-stream mutation, as the brief specifies; it is not an unexpected pass.

[Raw Vitest JSON](c14-red-r1.json), [full runner log](runner/e2a-c14-regressions-r1.txt), [per-case classification and failure stacks](C14-RED-CLASSIFICATION.json).

| Test | Expected | Actual | Duration ms | Target assertion line |
|---|---|---|---:|---|
| C14_F1 decline closes the route gate before final validation and preserves the input | failed | failed | 38.9032 | 59 |
| C14_F2 all outcomes precede planning with reversed storage false | failed | failed | 17.3378 | 81 |
| C14_F2 all outcomes precede planning with reversed storage true | failed | failed | 11.1659 | 81 |
| C14_F3 letGo false skip draw 0.249999 yields true at the exact catalog boundary | failed | failed | 10.0235 | 43 |
| C14_F3 letGo false skip draw 0.25 yields false at the exact catalog boundary | failed | failed | 8.3056 | 43 |
| C14_F3 letGo true skip draw 0.349999 yields true at the exact catalog boundary | failed | failed | 9.1122 | 43 |
| C14_F3 letGo true skip draw 0.35 yields false at the exact catalog boundary | failed | failed | 7.4135 | 43 |
| C14_F3 harassment mirrors the scheduled skip for letGo false | failed | failed | 9.1161 | 100 |
| C14_F3 harassment mirrors the scheduled skip for letGo true | failed | failed | 8.5037 | 100 |
| C14_F3 event-free skip stays pure and never fabricates a plan after a failed plan roll | failed | failed | 9.0318 | 43 |
| C14_F3 Pure and closed-gate NPCs do not instantiate a skip stream | failed | failed | 7.8490 | 43 |
| C14_F4 invariant rejects a known body part incompatible with the planned event kind | failed | failed | 6.9508 | 117 |
| C14_F4 load recovers an otherwise valid accepted v18 plan then END_WEEK advances without a body act | failed | failed | 31.0410 | 127 |
| C14_F4_CONTROL recovery still rejects extra plan key | passed | passed | 11.4395 | — |
| C14_F4_CONTROL recovery still rejects wrong week | passed | passed | 10.3474 | — |
| C14_F4_CONTROL recovery still rejects unknown kind | passed | passed | 10.0415 | — |
| C14_F4_CONTROL recovery still rejects unknown part | passed | passed | 9.4363 | — |
| C14_F4_CONTROL recovery still rejects unknown lane | passed | passed | 10.1669 | — |
| C14_F4_CONTROL recovery still rejects unknown venue | passed | passed | 9.1575 | — |
| C14_F4_CONTROL recovery still rejects invalid absent | passed | passed | 10.1349 | — |
| C14_F4_CONTROL recovery still rejects invalid choice | passed | passed | 9.7024 | — |
| C14_F4_CONTROL recovery still rejects letGo with choice | passed | passed | 8.9766 | — |
| C14_F4_CONTROL recovery still rejects invalid meter | passed | passed | 9.2047 | — |
| C14_F4_CONTROL recovery still rejects missing NTR key | passed | passed | 8.4505 | — |
| C14_F4_CONTROL recovery still rejects closed route gate | passed | passed | 8.4010 | — |
| C14_F4_CONTROL compatible plans round-trip without recovery | passed | passed | 9.2074 | — |
| C14_F5 pins main legacy draws through a real active-event dispatcher and detects a local stream mutation | passed | passed | 36.1716 | — |

## P3: independently captured main constants and mutation proof

The existing source functions `createSeededRandom` and `npcLifeRandom` were read from raw committed **e762c9d0** blobs and evaluated through the installed TypeScript compiler. Expected constants were not generated by the candidate implementation. The main and 1018fdf raw sources of both primitives and the bond/secret callers are byte-identical; hashes and raw source copies are preserved in [c14-legacy-main-samples.json](c14-legacy-main-samples.json) and c14-main-*.txt. The capture used the shared runner, [full capture command/output](runner/e2a-c14-legacy-main-capture.txt), command exit 0 at 07:13:02.182Z.

The real dispatcher test resolves an active due encounter and pins the exact legacy factory salts, call order and consumed outputs: bond-meet, lovers and three secret-reveal streams, plus the resulting lovers/secret flags. It also pins the three next-week NTR planning salts and preserves its input. The normal run passed in **36.1716 ms**. No expected sample is derived from another candidate stream in the test.

For the mutation proof, only the test-local lovers-stream returned sample changes by +0.5 modulo 1 when `P7E_C14_MUTATE_LEGACY=1`. No product source is mutated. `red:e2a-c14-legacy-mutation-r1`, filtered to C14_F5, ran UTC **07:15:13.833Z–07:15:17.868Z**, **4.035 s**; the one selected test failed exactly at the frozen trace comparison, **npc-ntr-c14.test.ts:180**, duration **69.6617 ms**. Test exit 1 / expected RED runner phase exit 0. The other 26 tests were intentionally filtered out in this mutation-only run. The environment variable was removed in `finally` before GREEN editing. The test file bytes were not changed for the mutation or after it.

[Mutation JSON](c14-legacy-mutation-r1.json), [full log](runner/e2a-c14-legacy-mutation-r1.txt), [classification](C14-RED-CLASSIFICATION.json).

## Remaining execution and preserved prior results

C14 GREEN implementation, targeted E2a GREEN suite, candidate timing, commit, quiet, gates 1–7, full CI=1 smoke, size comparison and push are **UNRUN**. No completed C14 fix is claimed. Ignored build outputs remain the prior measured base, and the existing PR remains at the Orchestrator-pushed 1018fdf.

Historical exact-head results at 1018fdf remain **4501 unit tests /208 files**, **154 architecture tests**, A1 fixed guard-bot PASS, and **554/554 full CI=1 smoke**. Historical gzip size is **205963 B head /203470 B base /+2493 B**, below the **250000 B** cap. Those historical passes do not verify C14's unimplemented fixes or the new regression file. The once-captured no-route oracle has not been regenerated or rewritten.

Assigned worktree retained. Storage reclaimed **0 B**. README, STATUS, audit, execution ledger and recursive SHA256SUMS are refreshed at this HOLD. Every evidence file except the checksum manifest itself is included.

# Mansion R4 — R3-1 final delivery under corrections 33–36

Pre-final records and proposal filenames resolve against the [complete round-3 packet](../README.md). Final gate/smoke/bundle links resolve here.

**Status: DELIVERED.** Tested HEAD `0163ec5840a641beeeb32b4529195204845ef83f`, tree `d3e9f1227903a0c7cae97446b29e41203930aebc`, branch `feat/mansion-furniture`; full subject `test(mansion): narrow the workshop parity forecast`. R3-1 fix commit `e0271d9fd63ce0b7963c3870bf2892fa8b20183b`; guard commit is this HEAD. Push base `39539437c15fece178b8a20032e6c0cb56d0df97`. Builder: Codex gpt-6.1-sol xhigh. Logs use UTC; local date 2026-12-01 Asia/Bangkok. No PR or merge.

Owner (Tân), verbatim: **“Sửa thêm 1 vòng”**, **“Duyệt sửa test”**, **“Duyệt 1 dòng”**, **“Duyệt guard”**. Binding plan `C:/Users/Admin/.t3/local-drafts/mansion-r4/binding-plan-884027e.md`, SHA-256 `da8b693c08d0eb95adc608af84a2bcb65606dfccd424ec32d20f8be9a0592e3c`. Corrections 33–36 are quoted verbatim below.

## Finding → RED → fix → GREEN

|Finding|RED|Fix|GREEN/proof|
|---|---|---|---|
|R3-1 payroll safe-arithmetic failure crashes WorkshopPanel on a valid portable import|[Qualified RED](../red-c34.txt) at 3953943, exit 1: two controls pass, row 2 throws during actual panel render|workshopForecast returns undefined if payroll/allocator projection fails; WorkshopPanel shows unavailable separately from zero capacity, retaining queue and recipe controls. Numeric convenience wrapper propagates unavailable.|[GREEN](../green-c35.txt), 3/3 exit 0; exact unavailable text, order, enabled buttons, full atomic EXECUTION_ERROR and unchanged imported state. [Re-throw mutation](../mutation-rethrow.txt) fails row 2 while controls pass; source restored byte-identically, then full unit passes.|

Each row uses town(42), populate estate-2, Smithy spec-2, a 2,000-milli Hall servant wage and fresh real portable serialization/deserialization. The test compiles the actual WorkshopPanel and ItemCard in memory with the installed Svelte compiler; all game/view imports remain real. One Refine Silver order and remaining inputs/purse Money exercise the order list and enabled Place/Cancel controls.

|Row|Unpaid weeks|Opening Gold milli|Rendered capacity|Reason|
|---|---:|---:|---|---|
|Control 1|9007199254740990|1999|0 of 0 this week · 1 / 6 orders queued|Idle this week: no workers.|
|Row 2|9007199254740991|1999|Capacity unavailable this week. · 1 / 6 orders queued|Empty|
|Control 3|9007199254740991|2000|0 of 0 this week · 1 / 6 orders queued|Idle this week: no workers.|

Both complete control models remain byte-identical between qualified RED and final GREEN. Row 2's full command refusal is `{success:false,error:{code:'EXECUTION_ERROR',message:'The action failed validation; the original session was preserved.'}}`; the final JSON comparison proves original input unchanged. All three rows assert the exact Silver order and enabled Available recipes, Place Silver, Cancel order 1 buttons. [Recorded GREEN models](../green-c35-controls/).

Correction 34 approved exactly three new-test setup substitutions (parser attributes, shipped queue cap 6, exact control capacity/reason); correction 35 approved exactly one expected message substitution. Their exact deltas remain in the two proposal JSON files. The test otherwise retains all stopped bytes. Correction 36 adds exactly one availability guard in the existing parity test; every existing assertion and expected value stays unchanged. No catalog, golden, fixture, tuning, threshold, timeout, skip or retry changed. [Scope audit](../scope-c36.json) verifies all 27 frozen pins and only four approved UI paths. No core/simulation change. [R3-1 committed diff](../committed.patch), [guard diff](../guard-committed.patch), [checkpoint](../checkpoint.json), [fix commit log](../commit.txt), [guard commit log](../guard-commit.txt).

Historical failed setup and first GREEN attempts are preserved in `red.txt`, `green.txt`, `HOLD-before-c34.md`, `HOLD.md` and before-c34/before-c35 archives. They were released by corrections 34 and 35. They are not relabeled as successful runs. The earlier exact-head gate-3 failure at e0271d9 remains intact in final/ and was released by correction 36. Current outcome is this README, DELIVERY.json and final-c36/.

## Exact-head checks

|Order|Command|Exit|Complete output|
|---:|---|---:|---|
|1|`git diff --check origin/main...HEAD`|0|[gate-1-diff.txt](gate-1-diff.txt)|
|2|`npm run lint`|0|[gate-2-lint.txt](gate-2-lint.txt)|
|3|`npm run typecheck`|0|[gate-3-typecheck.txt](gate-3-typecheck.txt)|
|4|`npm run check:architecture`|0|[gate-4-architecture.txt](gate-4-architecture.txt)|
|5|`npm run test:architecture`|0|[gate-5-architecture-tests.txt](gate-5-architecture-tests.txt)|
|6|`npm test`|0|[gate-6-unit.txt](gate-6-unit.txt)|
|7|`npm run build`|0|[gate-7-build.txt](gate-7-build.txt)|
|8|`set CI=1&& npm run test:smoke`|0|[full-smoke.txt](full-smoke.txt)|

**Unit 3,701/3,701 in 177 files; full smoke 469/469, first run, 49.3m.** The candidate full unit before commit also passed 3,701/3,701; its log names the earlier committed head and is not relabeled as an exact-head gate. Every final log records command, full output, UTC, HEAD/tree and exit code. The smoke shell sets CI=1 before the unchanged full script; no new timeout, skip, worker or retry setting. [Summary](gate-summary.json).

[Gates readiness](gates-environment.txt), [smoke readiness](smoke-environment.txt), [CPU windows](quiet-windows.ndjson), [keep-awake lifecycle](keep-awake-r4-output.txt) retain CPU samples, top processes and ports 4173/4174 free. Keep-awake was enabled through execution and released afterward. No parallel build/test/perf workload was started. Retained Playwright artifacts are under final-c36/smoke-artifacts/; transient .playwright-artifacts-* files are excluded.

## Perf and bundle

No perf rerun: corrections 33–36 change UI only. The accepted measurements remain the correction 32 run at 3953943, not new measurements at this head: Normal paired −0.1725 ms / isolated 0.0577 ms; Easy paired +0.6165 ms / isolated 0.0732 ms. Thresholds unchanged; R-026 stays open. Original misses remain accepted R4 exceptions, not passing measurements.

|Bundle gzip bytes|Main 3c956f7|This head|Delta|
|---|---:|---:|---:|
|JS|190067|197292|+7225|
|CSS|8365|8513|+148|
|Total|198432|205805|+7373|

[Bundle ledger](bundle-main-head.json) records raw/gzip bytes, source hashes, Node/zlib and method (default gzipSync, same installed tools for base/head). The 200,000-byte budget remains; correction 25 accepts R4 overshoot only, R-033 stays open. No unrelated bundle work.

## Push and evidence

Regular fast-forward push completed from `39539437c15fece178b8a20032e6c0cb56d0df97` to `0163ec5840a641beeeb32b4529195204845ef83f`; remote independently verified. [Push log](push.txt), [remote verification](remote-verification.json).

Root SHA256SUMS.txt covers the complete fix-r3 packet including final-c36/SHA256SUMS.txt, final/SHA256SUMS.txt and wip-c34/SHA256SUMS.txt. All current manifests are LF; historical archived manifests retain original bytes. Text evidence is strict UTF-8 with exact owner quotes. Assigned worktree and existing main checkout retained for review; no new worktree/clone/install/cleanup, zero bytes reclaimed. No PR or merge; independent Claude Tester and Astra round 4 remain next under correction 33. G5 docs-branch evidence publication remains the Orchestrator's later step under AGENTS.md §6. A queued message never releases HOLD.

## Correction 33, verbatim

> ### Correction 33 (R4 Astra round 3, 2026-11-30)
>
> Owner (Tân), verbatim: "Sửa thêm 1 vòng". Astra round 3 (thread `mcp:69f185e5`, `astra-review/astra-round3.md`, SHA-256 `f8a25e63ccd8766cbd31219b35c08d9c8c2c26171cf317d17e28b628a34cc8f5`) failed pushed head `3953943` with 0 P0, 0 P1, 1 P2, 0 P3: R2-1, F8, R2-2 and R2-3 are closed and the round 1 findings stay closed. Claude Tester at `3953943`: gates 1–7 exit 0 (3,698 unit in 176 files), `CI=1` smoke 469/469. Both AGENTS.md §4 fix rounds were used; the owner authorizes one extra fix round for R3-1 only.
>
> 1. **R3-1 (P2) — Workshop forecast failure.** `workshopForecast` (`packages/ui/src/items-view.ts`) handles a failure of its projection (payroll or allocator safe-arithmetic error) the way `forecastWorkshopOperation` and the F4 health line already do: it returns an unavailable forecast instead of throwing. The Workshop panel then renders, shows "Capacity unavailable this week." in place of the capacity count (distinct from a genuine 0-capacity week and its idle reason), and keeps the order list, queue count and controls usable. End Week keeps its atomic `EXECUTION_ERROR`; no `core` or `simulation` change.
> 2. RED first on `3953943` with Astra's three rows (Smithy at `spec-2`, `town(42)`, `populate(s, ['estate-2'])`, Hall servant wage 2,000 milli; imported `unpaidWeeks` 9,007,199,254,740,990 / 9,007,199,254,740,991 / 9,007,199,254,740,991 at opening Gold 1,999 / 1,999 / 2,000 milli) through the real portable codec, rendering the actual `WorkshopPanel`. Row 2 throws at RED. GREEN: rows 1 and 3 render exactly the capacity and reason they show at `3953943`; row 2 shows the unavailable text with its controls present; End Week on row 2 still returns the atomic error and keeps the imported state. A mutation probe (re-throwing in place of the unavailable result) must fail the test.
> 3. No End Week code changes, so no perf re-run. No existing assertion loosened, no catalog, golden or approved-expectation change; any changed existing expectation or any other change is a HOLD with the exact delta.
> 4. Then quiet-machine gates 1–7 and `CI=1` full smoke at the exact head, bundle JS/CSS gzip against `3c956f7`, regular push of `feat/mansion-furniture`, no PR. Then Claude Tester and Astra round 4, limited to R3-1 and the `3953943..<new head>` diff. This is the last fix round: a test-setup failure after one attempt, or an Astra round 4 FAIL, is a HOLD for the owner.

## Correction 34, verbatim

> ### Correction 34 (R4 fix round 3 test setup HOLD, 2026-12-01)
>
> Owner (Tân), verbatim: "Duyệt sửa test". The Builder held the correction 33 round after the first setup attempt (`delivery/fix-r3/HOLD.md`, SHA-256 `56b25c4501587c779f6ffb3f4fa8700a64714560e952f97dcc55de650912a66c`). Row 2 reproduced the product failure at `3953943` (WorkshopPanel throws `Trial arithmetic exceeds safe nonnegative integer bounds.` from payroll). The two control rows failed only on harness errors in the new, uncommitted test: the order-list parser did not accept attributes on `<li>`, and the expected queue cap was written as 3 instead of the shipped 6. Both controls render `0 of 0 this week · 1 / 6 orders queued` with `Idle this week: no workers.`. Nothing is committed; no product file changed.
>
> 1. Apply exactly the three test-only changes in `delivery/fix-r3/R3-1-setup-proposal.json` (SHA-256 `2e6b3930ce6c333c7652e576f207d0854be093b784a254543e5ed9575f8032e3`) to `packages/ui/src/__tests__/mansion-review-r3.test.ts`: the parser accepts attributes on `<li>` and `<strong>`; the unavailable line expects `1 / 6 orders queued`; the control rows assert exactly `0 of 0 this week · 1 / 6 orders queued` and `Idle this week: no workers.`. Fixture, codec path, renderer, button, order and atomic-error assertions stay as they are.
> 2. Re-run RED on `3953943`: the controls pass and row 2 fails on the product throw. Then continue correction 33 items 1–4 unchanged.
> 3. Correction 33's "after one attempt" wording caught a harness error after the product RED was already reproduced (as correction 23 did). For the rest of this round: if the corrected test still fails for a setup reason, or any product, gate or smoke check fails, HOLD with the output; no further attempt.

## Correction 35, verbatim

> ### Correction 35 (R4 fix round 3 GREEN message HOLD, 2026-12-01)
>
> Owner (Tân), verbatim: "Duyệt 1 dòng". The Builder held the correction 34 round at its first GREEN (`delivery/fix-r3/HOLD.md`, SHA-256 `1c6b188dd759e63bb0c12580ba9e10913fe62579f96dbbca907d780fe16d4107`). RED after the three approved test changes was as expected (controls pass, row 2 throws). With the uncommitted UI fix, row 2 renders `Capacity unavailable this week. · 1 / 6 orders queued` with no idle reason, but the new test expected the city executor's error message for End Week; the Character Life command returns its own shipped message `The action failed validation; the original session was preserved.` (`packages/simulation/src/character-life-command.ts:156`, checked by the orchestrator). The assertion stopped row 2 before its order, button and input-preservation checks.
>
> 1. Apply exactly the one test-only change in `delivery/fix-r3/R3-1-atomic-message-proposal.json` (SHA-256 `513a9124d6239b7570bdad207a2b43519fac5e260d6c051113926cd3bfaf7774`): the expected message becomes `The action failed validation; the original session was preserved.`. The full `toStrictEqual`, the `EXECUTION_ERROR` code and every other assertion stay as they are; no product message changes.
> 2. Re-run GREEN, then continue correction 33 items 1–4 unchanged.
> 3. Correction 34 item 3 still binds: any further setup, product, gate or smoke failure is a HOLD with the output; no further attempt.

## Correction 36, verbatim

> ### Correction 36 (R4 fix round 3 typecheck HOLD, 2026-12-01)
>
> Owner (Tân), verbatim: "Duyệt guard". The Builder held the correction 35 round at gate 3 (`delivery/fix-r3/HOLD.md`, SHA-256 `d669555a3e410f34809e6e32e32405112223fca231ea3bac8e5bce9ae5d3db07`). The R3-1 fix is committed locally at `e0271d9fd63ce0b7963c3870bf2892fa8b20183b` (tree `39dc4d3311dcbcb6e267ca401408dd96446058d8`, not pushed): GREEN 3/3 including row 2's order, button and input-preservation checks, the re-throw mutation probe fails the test, 3,701 unit in 177 files, gates 1 and 2 exit 0. Gate 3 failed with two errors: `workshopForecast` may now return `undefined`, and the existing parity test `packages/ui/src/__tests__/crafting-view.test.ts:304–305` reads `forecast.capacity` without narrowing.
>
> 1. Apply exactly the one guard in `delivery/fix-r3/R3-1-typecheck-guard-proposal.json` (SHA-256 `e70b8af45798f379040fa203f804111157cac2376ad96d9829ec35ece9ca0229`), inserted after line 299 of `crafting-view.test.ts`: `if (!forecast) throw Error('Parity fixture did not produce a forecast');`. It makes the parity test fail on an unavailable forecast; every existing assertion and expected value keeps its bytes. This existing test file is approved for this one line only.
> 2. Commit it on top of `e0271d9` as `test(mansion): narrow the workshop parity forecast`, then re-run quiet-machine gates 1–7 from gate 1 and the full `CI=1` smoke at the new exact head, bundle against `3c956f7`, regular push (fast-forward from `3953943`), no PR. Then Claude Tester and Astra round 4 as in correction 33 item 4.
> 3. Correction 34 item 3 still binds: any further setup, product, gate or smoke failure is a HOLD with the output; no further attempt.

# Mansion R4 R3-1 — correction 35 gate HOLD

**HOLD at gate 3.** All three targeted rows, the diagnostic re-throw mutation and full candidate unit suite passed. The committed candidate then passed gates 1 and 2; typecheck failed on two optional-forecast reads in an existing parity test. No fix or rerun followed.

Owner (Tân), verbatim: **“Sửa thêm 1 vòng”**, **“Duyệt sửa test”**, **“Duyệt 1 dòng”**.

HEAD `e0271d9fd63ce0b7963c3870bf2892fa8b20183b`; tree `39dc4d3311dcbcb6e267ca401408dd96446058d8`; parent `39539437c15fece178b8a20032e6c0cb56d0df97`; clean branch feat/mansion-furniture. Full subject: `fix(mansion): keep the Workshop panel usable when its forecast is unavailable`. Local commit, unpushed; no PR/merge.

[HOLD — numbered owner options](HOLD.md), [unapplied one-guard proposal](R3-1-typecheck-guard-proposal.json), [checkpoint](checkpoint.json), [commit log](commit.txt), [complete diff](committed.patch).

|Finding|RED|Fix|GREEN/proof|
|---|---|---|---|
|R3-1 payroll overflow crashes WorkshopPanel|[Qualified RED](red-c34.txt): 2 controls pass, only row 2 throws|UI forecast catches projection errors and returns unavailable; panel separates unavailable from zero while keeping orders and controls|[GREEN](green-c35.txt): 3/3, exit 0. Full command result, orders/buttons and input preservation pass. [Re-throw probe](mutation-rethrow.txt) detects the regression; source [restored byte-identically](mutation-result.json).|

Fresh codec imports use the three approved unpaidWeeks/Gold rows. Actual WorkshopPanel and ItemCard compile and render in memory with real view/game imports. Both controls retain exactly `0 of 0 this week · 1 / 6 orders queued` and `Idle this week: no workers.`. Row 2 shows exactly `Capacity unavailable this week. · 1 / 6 orders queued`, empty reason, Silver in the queue and enabled Available recipes, Place Silver, Cancel order 1 buttons. Its full End Week result is success:false, EXECUTION_ERROR, message `The action failed validation; the original session was preserved.`; unchanged input JSON is asserted. [GREEN models](green-c35-controls/).

The new test equals the stopped original plus exactly correction 34's three replacements and correction 35's single message replacement. Product bytes are unchanged from the correction 34 candidate. [Scope audit](scope-c35.json) verifies only three changed UI paths, no existing tracked test changes and all 27 frozen pins byte-identical. No core/simulation change; no perf rerun. [Candidate full unit](full-unit-candidate.txt): **3,701/3,701 in 177 files**, exit 0, before commit; not a final exact-head gate.

|Exact-head check|Exit|Evidence|
|---|---:|---|
|1 — git diff --check origin/main...HEAD|0|[Full log](final/gate-1-diff.txt)|
|2 — npm run lint|0|[Full log](final/gate-2-lint.txt)|
|3 — npm run typecheck|1|[Full failure output](final/gate-3-typecheck.txt)|
|4–7, full CI=1 smoke, fresh bundle|Not run — HOLD|[Status and totals](final/gate-summary.json)|

svelte-check reports `'forecast' is possibly 'undefined'.` at crafting-view.test.ts:304 and :305. Those existing runtime parity scenarios passed, but the test needs to narrow the new optional forecast before capacity reads. Proposal A adds exactly one diagnostic guard after line 299, preserving all assertions/expected values and product bytes; it is outside the approved three paths and has not been applied.

[Machine readiness](final/gates-environment.txt), [CPU samples](final/quiet-windows.ndjson), [keep-awake lifecycle](final/keep-awake-r4-output.txt) retain ports free, top processes, quiet CPU mean 2.4916% / max 4.4038%, and release after HOLD. All final logs name exact HEAD/tree, command, UTC and exit.

Corrections 33–35 are quoted verbatim below. Historical setup/message failures and owner releases remain in before-c34/before-c35/before-gate3 archives and raw logs. Current root and nested manifests use LF, include nested manifests and cover the full packet; strict UTF-8 and exact owner quotes checked. No push, PR or merge. No new worktree/clone/install/cleanup; zero bytes reclaimed. A queued message never releases HOLD.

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

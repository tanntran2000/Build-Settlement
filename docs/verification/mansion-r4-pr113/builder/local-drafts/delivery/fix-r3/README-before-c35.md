# Mansion R4 — correction 34 continuation HOLD

**HOLD at first GREEN check.** Qualified RED passed its diagnostic pattern: two controls pass and row 2 throws during actual WorkshopPanel rendering. The UI candidate now renders unavailable, but GREEN fails the new test's exact EXECUTION_ERROR message. No assertion was changed afterward and no rerun occurred.

Owner (Tân), verbatim: **“Sửa thêm 1 vòng”**, **“Duyệt sửa test”**.

HEAD `39539437c15fece178b8a20032e6c0cb56d0df97`; tree `f82129b478cffad56f2657a56937f4ca8ce68f07`; branch `feat/mansion-furniture`. No commit or push. Only two R3-1 UI files and the new UI test are uncommitted.

[HOLD — numbered options and exact delta](HOLD.md). Recommendation A is the unapplied [one-line assertion-message substitution](R3-1-atomic-message-proposal.json).

|Finding|RED|UI candidate|GREEN|
|---|---|---|---|
|R3-1 payroll projection throws during rendering|[Corrected RED](red-c34.txt), exit 1: 2 controls pass, row 2 product throw|[Candidate diff](c34-product.patch), guarded undefined forecast and separate unavailable capacity line|[First GREEN attempt](green.txt), exit 1: 2 controls pass; row 2 exact command-error message mismatch|

Both controls pass exactly `0 of 0 this week · 1 / 6 orders queued`, reason `Idle this week: no workers.`, full order/button assertions and input preservation. Models: [control 1](red-c34-controls/control-1.json), [control 3](red-c34-controls/control-3.json).

The [row-2 rendered model](green-controls/R3-1-row-2.json) records the exact unavailable line, empty reason, Silver order and three enabled controls. Capacity/reason assertions pass. The command message mismatch stops row 2 before later order/button/state assertions; no full GREEN or atomic preservation proof. The test expected the city executor's message, whereas payroll uses the shipped outer Character Life catch. Neither product message changed.

[Status, scope and all 27 frozen pins](status.json), [original test](red-test.ts.txt), [corrected test](corrected-red-test.ts.txt), [candidate snapshots](wip-c34/). Corrected test bytes match the original plus exactly correction 34's three replacements. Historical before-c34 files retain the released HOLD. No existing assertion, catalog, golden, tuning, threshold, timeout, skip or retry changed.

Mutation, full unit, quiet gates 1–7, full CI=1 smoke, fresh bundle and regular push are pending HOLD release. No perf rerun. Current manifests use LF bytes and include nested manifests. UTF-8 and exact owner quotes verified. No environment/cleanup work; zero bytes reclaimed.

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

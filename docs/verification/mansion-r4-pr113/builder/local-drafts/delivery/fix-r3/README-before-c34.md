# Mansion R4 — R3-1 setup HOLD

**HOLD.** The first setup attempt reproduced the payroll overflow while rendering the actual WorkshopPanel, but both control tests failed in the new HTML order parser. Correction 33 permits no second setup attempt without an owner release. No product fix, commit or push was made.

Owner (Tân), verbatim: **“Sửa thêm 1 vòng”**. HEAD `39539437c15fece178b8a20032e6c0cb56d0df97`, tree `f82129b478cffad56f2657a56937f4ca8ce68f07`, branch `feat/mansion-furniture`. Only the new untracked `packages/ui/src/__tests__/mansion-review-r3.test.ts` remains in the worktree.

Read [HOLD and numbered owner options](HOLD.md) first. Recommendation A is a bounded parser/expectation setup correction, proposed but not applied in [exact delta](R3-1-setup-proposal.json).

| Finding | RED | Fix | GREEN |
|---|---|---|---|
| R3-1 payroll forecast throws during render | Row 2 throws the reported safe-arithmetic error at `3953943`. Both controls render, but fail the new parser assertion. [Full log](red.txt), exit 1, three failed tests. | Pending HOLD release; no product edit | Not run; no mutation, full-unit or final gates claimed |

Both controls render exactly `0 of 0 this week · 1 / 6 orders queued`, reason `Idle this week: no workers.`, with enabled Available recipes, Place Silver and Cancel order 1 controls. [Control 1](control-1.json) and [control 3](control-3.json) preserve the observed models. [Stopped test](red-test.ts.txt), [identity/status and 27 frozen pins](status.json).

Correction 33, verbatim:

> ### Correction 33 (R4 Astra round 3, 2026-11-30)
>
> Owner (Tân), verbatim: "Sửa thêm 1 vòng". Astra round 3 (thread `mcp:69f185e5`, `astra-review/astra-round3.md`, SHA-256 `f8a25e63ccd8766cbd31219b35c08d9c8c2c26171cf317d17e28b628a34cc8f5`) failed pushed head `3953943` with 0 P0, 0 P1, 1 P2, 0 P3: R2-1, F8, R2-2 and R2-3 are closed and the round 1 findings stay closed. Claude Tester at `3953943`: gates 1–7 exit 0 (3,698 unit in 176 files), `CI=1` smoke 469/469. Both AGENTS.md §4 fix rounds were used; the owner authorizes one extra fix round for R3-1 only.
>
> 1. **R3-1 (P2) — Workshop forecast failure.** `workshopForecast` (`packages/ui/src/items-view.ts`) handles a failure of its projection (payroll or allocator safe-arithmetic error) the way `forecastWorkshopOperation` and the F4 health line already do: it returns an unavailable forecast instead of throwing. The Workshop panel then renders, shows "Capacity unavailable this week." in place of the capacity count (distinct from a genuine 0-capacity week and its idle reason), and keeps the order list, queue count and controls usable. End Week keeps its atomic `EXECUTION_ERROR`; no `core` or `simulation` change.
> 2. RED first on `3953943` with Astra's three rows (Smithy at `spec-2`, `town(42)`, `populate(s, ['estate-2'])`, Hall servant wage 2,000 milli; imported `unpaidWeeks` 9,007,199,254,740,990 / 9,007,199,254,740,991 / 9,007,199,254,740,991 at opening Gold 1,999 / 1,999 / 2,000 milli) through the real portable codec, rendering the actual `WorkshopPanel`. Row 2 throws at RED. GREEN: rows 1 and 3 render exactly the capacity and reason they show at `3953943`; row 2 shows the unavailable text with its controls present; End Week on row 2 still returns the atomic error and keeps the imported state. A mutation probe (re-throwing in place of the unavailable result) must fail the test.
> 3. No End Week code changes, so no perf re-run. No existing assertion loosened, no catalog, golden or approved-expectation change; any changed existing expectation or any other change is a HOLD with the exact delta.
> 4. Then quiet-machine gates 1–7 and `CI=1` full smoke at the exact head, bundle JS/CSS gzip against `3c956f7`, regular push of `feat/mansion-furniture`, no PR. Then Claude Tester and Astra round 4, limited to R3-1 and the `3953943..<new head>` diff. This is the last fix round: a test-setup failure after one attempt, or an Astra round 4 FAIL, is a HOLD for the owner.

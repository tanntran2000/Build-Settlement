Mansion R4 Astra round 3 fix brief (Claude, Orchestrator). One extra fix round, R3-1 only.

Owner (Tân), verbatim: "Sửa thêm 1 vòng".

Binding plan is now correction 33: C:/Users/Admin/.t3/local-drafts/mansion-r4/binding-plan-ac29a69.md
- SHA-256 3c5ce7ec27e6a68c26c8944ce0b23676b9c1603041fd8b5a55458d7c702cae4d
- = docs/superpowers/plans/2026-11-28-mansion-rooms.md at ac29a69 on docs/mansion-design.
- Read "### Correction 33 (R4 Astra round 3, 2026-11-30)"; it is binding.

Finding: Astra round 3 report C:/Users/Admin/.t3/local-drafts/mansion-r4/astra-review/astra-round3.md (SHA-256 f8a25e63ccd8766cbd31219b35c08d9c8c2c26171cf317d17e28b628a34cc8f5), section "New finding", R3-1 (P2). `workshopForecast` in packages/ui/src/items-view.ts calls `payNpcWages(session)` (added by R2-1) without handling a safe-arithmetic failure, so WorkshopPanel throws while rendering a valid imported save whose servant `unpaidWeeks` is at Number.MAX_SAFE_INTEGER and Gold is one milli short of the wage.

Start: head 39539437c15fece178b8a20032e6c0cb56d0df97 (tree f82129b478cffad56f2657a56937f4ca8ce68f07), branch feat/mansion-furniture, this worktree. Confirm HEAD, tree and a clean status first.

Do, in order:
1. RED on 3953943: a new test with Astra's three rows through the real portable codec, rendering the actual WorkshopPanel (correction 33 item 2). Record command, UTC, exit, HEAD/tree. Row 2 must throw at RED; rows 1 and 3 are labelled controls and their current rendered capacity and reason are recorded as the expected values.
2. Fix (correction 33 item 1): `workshopForecast` returns an unavailable forecast on projection failure, as `forecastWorkshopOperation` and the F4 health line already do; WorkshopPanel shows "Capacity unavailable this week." in place of the capacity count, distinct from a genuine 0-capacity week, with orders, queue count and controls usable. UI files only; no core or simulation change.
3. GREEN: the three rows, End Week on row 2 still returns the atomic `EXECUTION_ERROR` and keeps the imported state; a re-throw mutation probe fails the test. Full unit suite.
4. Commit: `fix(mansion): keep the Workshop panel usable when its forecast is unavailable`.
5. No perf re-run (no End Week change; correction 33 item 3).
6. Quiet-machine record, gates 1–7 in order at the exact head, full `CI=1 npm run test:smoke`, bundle JS/CSS gzip against main 3c956f7.
7. Evidence in C:/Users/Admin/.t3/local-drafts/mansion-r4/delivery/fix-r3/ (README finding → RED → fix → GREEN quoting correction 33 verbatim; gate logs as .txt; SHA256SUMS.txt with nested manifests).
8. Regular push of feat/mansion-furniture (fast-forward from 3953943; no force). No PR, no merge.

Limits: exact assertions only; no existing assertion loosened, no catalog, golden or approved-expectation change, no new timeout, skip or retry. Anything outside R3-1, a test-setup failure after one attempt, or any gate or smoke failure is a HOLD with the output (this is the last authorized fix round). A queued message never overrides a HOLD.

Reply with head, tree, RED/GREEN summary, gate exits, unit and smoke totals, bundle numbers, the push result and the evidence path.

# Mansion R4 independent review, round 4

**PASS. R3-1 is closed.** Open findings in the reviewed diff: 0 P0, 0 P1, 0 P2, 0 P3.

| Reviewed identity | Verified value |
|---|---|
| Branch | `feat/mansion-furniture` |
| HEAD and local origin tracking ref | `0163ec5840a641beeeb32b4529195204845ef83f` |
| HEAD tree | `d3e9f1227903a0c7cae97446b29e41203930aebc` |
| Round 3 parent of the two-commit fix | `39539437c15fece178b8a20032e6c0cb56d0df97` |
| Merge base with origin/main | `3c956f790bfd2e16ddfb5e8cf8cfba616b5cdaa9` |
| Reviewer and date | Astra 6.2, 2026-12-01 |

I verified HEAD and tree before inspecting the fix. The plan matched its supplied SHA-256 and the Git blob at `884027e` byte for byte. The round 3 report matched its supplied SHA-256. Tân authorized “Sửa thêm 1 vòng”, “Duyệt sửa test”, “Duyệt 1 dòng” and “Duyệt guard” in corrections 33–36. [Binding plan](<C:/Users/Admin/.t3/local-drafts/mansion-r4/binding-plan-884027e.md>) · [Round 3 review](<C:/Users/Admin/.t3/local-drafts/mansion-r4/astra-review/astra-round3.md>)

## R3-1 closure

I ran `node node_modules/vitest/vitest.mjs run packages/ui/src/__tests__/mansion-review-r3.test.ts --no-cache --no-color --reporter=verbose` at the reviewed head. All three cases passed, exit 0. Each case built the Smithy at `spec-2`, checked the 2,000-milli wage, round-tripped its own session through the portable save codec and rendered the actual Svelte WorkshopPanel and ItemCard. [Three-row regression](<C:/Users/Admin/.t3/worktrees/Build-Settlement/qa-g6-closeout-01/packages/ui/src/__tests__/mansion-review-r3.test.ts:27>)

| Row | Imported unpaid weeks | Gold, milli | Rendered capacity line | Idle reason |
|---|---:|---:|---|---|
| 1 | 9,007,199,254,740,990 | 1,999 | `0 of 0 this week · 1 / 6 orders queued` | `Idle this week: no workers.` |
| 2 | 9,007,199,254,740,991 | 1,999 | `Capacity unavailable this week. · 1 / 6 orders queued` | Empty |
| 3 | 9,007,199,254,740,991 | 2,000 | `0 of 0 this week · 1 / 6 orders queued` | `Idle this week: no workers.` |

All three rows rendered the single Silver order and enabled **Available recipes**, **Place Silver** and **Cancel order 1**. The fix changes only the capacity text and optional idle reason in the panel. The controls keep their existing event handlers. On row 2, the real Character Life End Week dispatcher returned the complete result below under `toStrictEqual`. The serialized input session matched its pre-render snapshot after dispatch. [Panel and handlers](<C:/Users/Admin/.t3/worktrees/Build-Settlement/qa-g6-closeout-01/packages/ui/src/WorkshopPanel.svelte:39>) · [Exact assertions](<C:/Users/Admin/.t3/worktrees/Build-Settlement/qa-g6-closeout-01/packages/ui/src/__tests__/mansion-review-r3.test.ts:54>)

```json
{"success":false,"error":{"code":"EXECUTION_ERROR","message":"The action failed validation; the original session was preserved."}}
```

The builder’s RED log at `3953943` and re-throw mutation log each show two passing controls and row 2 failing during render with the payroll arithmetic exception, exit 1. I compared both saved control models byte for byte between qualified RED and final GREEN. Both matched. [Qualified RED](<C:/Users/Admin/.t3/local-drafts/mansion-r4/delivery/fix-r3/red-c34.txt>) · [Re-throw mutation](<C:/Users/Admin/.t3/local-drafts/mansion-r4/delivery/fix-r3/mutation-rethrow.txt>) · [GREEN](<C:/Users/Admin/.t3/local-drafts/mansion-r4/delivery/fix-r3/green-c35.txt>)

## Diff, callers and invariants

The two commits touch exactly `items-view.ts`, `WorkshopPanel.svelte`, the new `mansion-review-r3.test.ts` and the existing `crafting-view.test.ts`, with 87 insertions and 19 deletions. `git diff --check 3953943..0163ec5` exited 0. I reconstructed the new test from the original RED source and the approved correction 34 and 35 substitutions. I also reconstructed the existing parity test from its parent and the correction 36 guard. Both matched the reviewed sources. The guard explicitly fails when a parity fixture yields an unavailable forecast. All original assertions and expected values remain intact. The diff adds no skip, timeout or partial matcher. [Parity guard](<C:/Users/Admin/.t3/worktrees/Build-Settlement/qa-g6-closeout-01/packages/ui/src/__tests__/crafting-view.test.ts:300>)

I searched the checkout for both forecast exports and inspected their uses. The projection catches payroll and allocation failures. Its successful calculation is unchanged. WorkshopPanel guards the forecast object before reading capacity and uses optional access for the reason. Smithy and Brew use this shared panel. The numeric wrapper propagates `undefined` and has only test callers, all of which compare against expected numbers. Other forecast tests compare complete objects or use the approved guard before dereferencing. The fix reaches no other screen. [Forecast and wrapper](<C:/Users/Admin/.t3/worktrees/Build-Settlement/qa-g6-closeout-01/packages/ui/src/items-view.ts:120>) · [Smithy](<C:/Users/Admin/.t3/worktrees/Build-Settlement/qa-g6-closeout-01/packages/ui/src/InsideCity.svelte:59>) · [Brew](<C:/Users/Admin/.t3/worktrees/Build-Settlement/qa-g6-closeout-01/packages/ui/src/PotionPanel.svelte:41>)

LAW-02 holds at the changed boundary. Place and Cancel still call `oncommand`. Core, simulation and persistence have identical trees to round 3. For LAW-04 and LAW-06, the regression exercises an accepted portable import, exact atomic command refusal and unchanged input state.

## Earlier closures

| Findings | Round 4 spot check |
|---|---|
| R2-1 | Independently ran `node node_modules/vitest/vitest.mjs run packages/ui/src/__tests__/mansion-review-r2.test.ts --no-cache --no-color --reporter=verbose`. Four passed, exit 0. At opening Gold 1,999 / 2,000 / 2,001 / 1,000,000, wages were 0 / 2,000 / 2,000 / 2,000. Quoted capacity and completed orders both followed 1 / 0 / 0 / 1. Retained orders were 2 / 3 / 3 / 2. Each portable input stayed intact. [Return-week cases](<C:/Users/Admin/.t3/worktrees/Build-Settlement/qa-g6-closeout-01/packages/ui/src/__tests__/mansion-review-r2.test.ts:27>) |
| F8, R2-2, R2-3 | The empty-furniture Player path, Comfort funding boundary and recipient selection retain their reviewed source and regression tests. The exact-head builder unit suite passed. |
| F1–F7, F9, F10 | The four-file diff preserves the reviewed mechanics, successful forecast calculation and existing regression cases. The builder’s exact-head smoke log records cases 207–214 passing at 1280 and 1600, including keyboard Clear, bed and slot counts, held Money and destination reset. [Smoke log](<C:/Users/Admin/.t3/local-drafts/mansion-r4/delivery/fix-r3/final-c36/full-smoke.txt>) |

I independently hashed the 27 frozen checkout files against the original Step 0 inventory. All 27 matched the before and after SHA-256 values. [Step 0 inventory](<C:/Users/Admin/.t3/local-drafts/mansion-r4/STEP0-byte-inventory.json>)

## Builder evidence, bundle and performance

I rehashed every entry in both manifests and checked their file coverage. All 241 outer and 150 nested entries matched, including the nested manifest itself in the outer set. Each of the eight final logs matched its summary digest, reviewed HEAD and tree, command, UTC start and end, and exit 0. Gates 1–7 ran in order. The unit log reports **3,701/3,701 in 177 files**. The following `CI=1` smoke reports **469/469**. The earlier gate 3 failure at `e0271d9` remains recorded with exit 1. Full-suite figures here come from the completed builder runs. [Outer manifest](<C:/Users/Admin/.t3/local-drafts/mansion-r4/delivery/fix-r3/SHA256SUMS.txt>) · [Nested manifest](<C:/Users/Admin/.t3/local-drafts/mansion-r4/delivery/fix-r3/final-c36/SHA256SUMS.txt>) · [Gate summary](<C:/Users/Admin/.t3/local-drafts/mansion-r4/delivery/fix-r3/final-c36/gate-summary.json>)

The asset ledger gives **205,805 gzip bytes** at the reviewed head (197,292 JS + 8,513 CSS) and **198,432** on main (190,067 JS + 8,365 CSS). The increase is 7,373 bytes. The head exceeds the 200,000-byte budget by 5,805 bytes, accepted for R4 under correction 25. R-033 remains open. End Week code is unchanged, so the correction 32 performance measurements and their owner disposition carry forward under correction 33 item 3. [Bundle ledger](<C:/Users/Admin/.t3/local-drafts/mansion-r4/delivery/fix-r3/final-c36/bundle-main-head.json>)

VERDICT: PASS

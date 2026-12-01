# Mansion R4 independent review, round 3

**FAIL · HOLD for Tân under AGENTS.md §4.** All four round-two findings are closed. One new P2 remains. A portable save can make the Workshop panel throw while it calculates wages for display. Both authorized fix rounds have been used.

| Reviewed identity | Verified value |
|---|---|
| Branch and local origin tracking ref | `feat/mansion-furniture`, both at `39539437c15fece178b8a20032e6c0cb56d0df97` |
| Tree | `f82129b478cffad56f2657a56937f4ca8ce68f07` |
| Parent | `781cff895bc0b5aa82571a995e1e41963fc372bb` |
| Merge base with origin/main | `3c956f790bfd2e16ddfb5e8cf8cfba616b5cdaa9` |
| Reviewed fix | 11 files, 125 insertions, 22 deletions |
| Open findings | 0 P0, 0 P1, 1 P2, 0 P3 |

I confirmed HEAD and tree before inspecting source. The binding plan matched the Git blob at `fbeadc2` byte for byte and its supplied SHA-256. The spec, round-two report and fix brief matched their supplied digests or prefixes. Tân’s decisions were “Sửa cả 4”, “Cho sửa thêm” and “Chấp nhận, đi tiếp”. [Binding plan, corrections 30–32](<C:/Users/Admin/.t3/local-drafts/mansion-r4/binding-plan-fbeadc2.md>) · [Round-two report](<C:/Users/Admin/.t3/local-drafts/mansion-r4/astra-review/astra-round2.md>)

## New finding

**R3-1 · P2 · Payroll overflow prevents the selected Workshop panel from rendering.** The new call to `payNpcWages(session)` can throw before the view produces a capacity or reason. The portable codec accepts a servant contract whose `unpaidWeeks` is `Number.MAX_SAFE_INTEGER`. When Gold falls one milli short of the wage, payroll increments that counter and the safe-integer guard throws. End Week catches the error and preserves the session. The Workshop reads the same projection in its reactive render without handling the exception, so opening the Smithy loses the ledger and its controls on this save. The existing guarded workshop projection in the same UI already represents an unavailable forecast. [items-view.ts:121](<C:/Users/Admin/.t3/worktrees/Build-Settlement/qa-g6-closeout-01/packages/ui/src/items-view.ts:121>) · [WorkshopPanel.svelte:26](<C:/Users/Admin/.t3/worktrees/Build-Settlement/qa-g6-closeout-01/packages/ui/src/WorkshopPanel.svelte:26>) · [household-week.ts:35](<C:/Users/Admin/.t3/worktrees/Build-Settlement/qa-g6-closeout-01/packages/simulation/src/household-week.ts:35>) · [society-view.ts:104](<C:/Users/Admin/.t3/worktrees/Build-Settlement/qa-g6-closeout-01/packages/ui/src/society-view.ts:104>)

I built a Smithy at `spec-2` using `town(42)`, `populate(s, ['estate-2'])`, and 1,000,000 milli each of Gold, Wood and Iron. The Hall servant’s wage was 2,000. For each row I set the opening Gold and counter, serialized and deserialized the session, rendered the actual Svelte Workshop component in memory, and dispatched End Week. Parent and head panel/forecast sources were evaluated against the same imported props. The probe ran with Node 24.19.0 and exited 0. Every row preserved the imported state.

| Unpaid weeks at import | Opening Gold, milli | Parent panel | Reviewed panel | End Week at reviewed head |
|---:|---:|---|---|---|
| 9,007,199,254,740,990 | 1,999 | Rendered | Rendered | Succeeded |
| 9,007,199,254,740,991 | 1,999 | Rendered | Threw `Trial arithmetic exceeds safe nonnegative integer bounds.` | Atomic `EXECUTION_ERROR` |
| 9,007,199,254,740,991 | 2,000 | Rendered | Rendered | Succeeded |

The blocking case requires an extreme imported counter. A bounded resolution would let the ledger display “Capacity unavailable this week” when projection fails and preserve its controls. A regression check can use the three rows above to distinguish an unavailable projection from a genuine zero-capacity week. Owner disposition is required.

## Closure at the reviewed head

| Finding | Status | Evidence |
|---|---|---|
| R2-1 · post-wage capacity | Closed | The four imported return weeks below matched real dispatch. The Life screen passes its session via InsideCity to the Smithy and via PotionPanel to the Brew workshop. Only WorkshopPanel uses the new prop for calculation. Potion sales, prices, purse, recipes and other panels retain their original inputs. Workshop allocation now receives the payroll opening city and its item context, as in End Week. |
| F8 · empty furniture, Player | Closed | Empty compilation gives an empty Player delta vector. For each of five skills at 30, exactly the chosen skill was written once, to 31. At 100 there were zero writes. Exact training reports recorded gains of 1 and 0. The parent and candidate behavior records matched byte for byte, including 12 unfurnished state/report digests. |
| R2-2 · Comfort boundary | Closed | Each row used a fresh portable import. At 9,999 / 10,000 / 10,001 milli Gold, the quote and report were **2 / 1 unpaid**, **5 / 1 paid**, **5 / 1 paid**. Wages and the earlier Hall took 2,000 each. Ordinary operating charges were zero. The Mansion received 0 / 6,000 / 6,000 and closing Gold was 3,999 / 0 / 1. The retained always-paid mutation failed the first row with expected 2 / 1, received 5 / 1, exit 1. |
| R2-3 · recipient guard | Closed | The second predicate was removed after selection of the eligible source or the Accountant’s Pen row. The remote Yard trainee’s training getter was read once. The complete amount map matched Management +10,000, Joy +10,000 and Stress −10,000 in the fixed-point representation. Both fully furnished, 100-NPC amount lists and both End Week digests matched the parent records. |
| F1–F7, F9, F10 · round-one spot checks | Closed | F1 retained the remote Accountant’s Pen-only deltas and both structural totals. F2 and F3 passed the Comfort and returning-manager controls. F4’s Medicine Cabinet still shows unavailable regen on overflow. F6 retained the separate invalid-destination and occupied-bed refusals. F7 preserved the exact sale-credit boundary and free Move availability. F9 counted the roster once and retained the training refusal reasons. For F5 and F10 the browser specs were unchanged and exact-head smoke cases 207–214 passed at 1280 and 1600, covering keyboard Clear, beds and slots, held Money and destination reset. |

### Return-week dispatch

| Opening Gold, milli | Wages paid | Quoted capacity | Orders completed | Orders retained |
|---:|---:|---:|---:|---:|
| 1,999 | 0 | 1 | 1 | 2 |
| 2,000 | 2,000 | 0 | 0 | 3 |
| 2,001 | 2,000 | 0 | 0 | 3 |
| 1,000,000 | 2,000 | 1 | 1 | 2 |

All four rows preserved the post, cleared training, kept the exhausted manager off work, and left the original imported session intact. [Workshop dispatch test](<C:/Users/Admin/.t3/worktrees/Build-Settlement/qa-g6-closeout-01/packages/ui/src/__tests__/mansion-review-r2.test.ts:27>) · [Player and recipient tests](<C:/Users/Admin/.t3/worktrees/Build-Settlement/qa-g6-closeout-01/packages/simulation/src/__tests__/mansion-review-r2.test.ts:8>) · [Always-paid mutation log](<C:/Users/Admin/.t3/local-drafts/mansion-r4/delivery/fix-r2/c31-always-paid-mutation.txt>) · [Behavior comparison](<C:/Users/Admin/.t3/local-drafts/mansion-r4/delivery/fix-r2/behavior-equivalence.json>)

## Regression and evidence checks

- **Independent execution.** Eight individual `node node_modules/vitest/vitest.mjs run <file> --no-cache --no-color` invocations exited 0. UI/simulation round-two review files passed 4/6 cases, UI/simulation round-one files 5/3, simulation furniture 31, training 19, UI furniture view 6 and calibration scoring 8. Total **82/82**. I verified browser cases from the Builder’s exact-head smoke log. The component reproduction used Svelte’s in-memory renderer. [Full smoke log](<C:/Users/Admin/.t3/local-drafts/mansion-r4/delivery/fix-r2/final/full-smoke.txt>)
- **Calibration.** I ran `runMansionCalibration()` against reviewed source with the repository’s Node loader. Exit 0, 18 cells, zero misses. Good Normal, seed 2026, closed 40 weeks at **+4.4134761904761906 net Gold/week**, reached every room in week 30 and recorded no unpaid upkeep.
- **Approved bytes.** All 27 raw checkout hashes matched the frozen inventory. I checked the original and approved content for the 46 Step 0 entries, the correction 21 line and both correction 22 fixture changes. Every affected file’s committed blob still equals the independently reviewed parent. All eight room upkeep arrays and the cap of 5 matched. The fix diff retained the original Comfort assertions, added the explicit funding and receipt checks, and introduced no removed case, loosened assertion, partial matcher, timeout or skip. `git diff --check origin/main...HEAD` exited 0. [Step 0 inventory](<C:/Users/Admin/.t3/local-drafts/mansion-r4/STEP0-byte-inventory.json>)
- **Mechanics and invariants.** The focused cases covered recipients, fit and hobbies, signed rounding and caps, training eligibility and gains, and codec refusals. The core/simulation changes preserve deterministic TypeScript and the existing clock and random sequence (LAW-02/03). UI commands still use dispatch. The reviewed refusals, bounded skills and portable-input comparisons preserved state (LAW-04/06). R3-1 affects display on a valid import. Its command failure was atomic.
- **Performance and bundle.** Applying the pinned nearest-rank rule to the retained samples gave Normal/Easy paired differences of **−0.1725 / +0.6165 ms** and isolated medians of **0.0577 / 0.0732 ms**. The asset ledger sums to **205,791 gzip bytes** at head and **198,432** on main, a **7,359-byte** increase. The owner accepted these measurements. The two End Week edits remove empty Player work and a repeated recipient check. The payroll forecast runs in the view. [Performance record](<C:/Users/Admin/.t3/local-drafts/mansion-r4/delivery/fix-r2/PERF-HOLD.md>) · [Bundle ledger](<C:/Users/Admin/.t3/local-drafts/mansion-r4/delivery/fix-r2/final/bundle-main-head.json>)
- **Builder evidence.** I rehashed **247/247** entries in the outer manifest and **154/154** in the nested manifest. Both covered their complete directories, with no duplicate entries. Each of the eight logs named the reviewed head, tree, command and exit 0 and matched its recorded digest. Gates 1–7 ran in order, with **3,698/3,698** unit tests across **176** files. The ensuing `CI=1` full smoke recorded **469/469**. These are the completed Builder runs. [Gate summary](<C:/Users/Admin/.t3/local-drafts/mansion-r4/delivery/fix-r2/final/gate-summary.json>) · [Outer manifest](<C:/Users/Admin/.t3/local-drafts/mansion-r4/delivery/fix-r2/SHA256SUMS.txt>) · [Nested manifest](<C:/Users/Admin/.t3/local-drafts/mansion-r4/delivery/fix-r2/final/SHA256SUMS.txt>)

VERDICT: FAIL

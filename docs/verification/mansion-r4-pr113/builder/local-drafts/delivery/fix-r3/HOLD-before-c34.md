# Mansion R4 R3-1 — HOLD after the first test setup attempt

## 1. Owner decision required

**Recommendation: A.** Authorize one bounded setup correction in the new `packages/ui/src/__tests__/mansion-review-r3.test.ts`, using the exact delta in `R3-1-setup-proposal.json`. Accept attributes on the rendered `li`/`strong` elements when reading the order list, use the shipped queue cap of **6** in the unavailable expectation, and freeze the two observed controls to their exact capacity/reason. Keep the fixture, codec, renderer, full order/button assertions and atomic command assertion. Then repeat RED and continue the already approved R3-1 UI fix, GREEN, mutation, unit suite and delivery gates. No new product scope, value, timeout, skip or retry.

**B.** Keep HOLD and have the Orchestrator/Reviewer provide a corrected harness or a different bounded instruction.

No option has been applied. Correction 33 says: **“This is the last fix round: a test-setup failure after one attempt, or an Astra round 4 FAIL, is a HOLD for the owner.”** The first setup attempt failed in both controls, so Builder stopped. A queued message does not release HOLD.

## Stopped identity and authorization

Owner (Tân), verbatim: **“Sửa thêm 1 vòng”**. Binding plan `C:/Users/Admin/.t3/local-drafts/mansion-r4/binding-plan-ac29a69.md`, SHA-256 `3c5ce7ec27e6a68c26c8944ce0b23676b9c1603041fd8b5a55458d7c702cae4d`. Its correction 33 is copied verbatim in `correction33-verbatim.md`. Astra report SHA-256 `f8a25e63ccd8766cbd31219b35c08d9c8c2c26171cf317d17e28b628a34cc8f5`; both inputs were verified before work.

- Branch: `feat/mansion-furniture`.
- HEAD: `39539437c15fece178b8a20032e6c0cb56d0df97`.
- Tree: `f82129b478cffad56f2657a56937f4ca8ce68f07`.
- Start status clean. Stopped status contains only the untracked new test file named above.
- No product file changed. No commit, push, perf run, build, gate or smoke run in this round.

## First attempt and observed results

Command, full output, UTC start/end, exit **1**, HEAD and tree are in `red.txt`:

```text
node node_modules/vitest/vitest.mjs run packages/ui/src/__tests__/mansion-review-r3.test.ts --no-cache --no-color
```

The test compiles the actual WorkshopPanel and its actual ItemCard child in memory with the installed Svelte compiler. It uses the real payroll/allocator view imports, `town(42)`, `populate(s, ['estate-2'])`, a Smithy at `spec-2`, the Hall servant's asserted 2,000-milli wage, and a fresh real portable-codec import for each row. One Refine Silver order and enough remaining inputs/purse Money exercise the rendered queue and enabled Place/Cancel controls. No mock replaces forecast, payroll or the renderer.

| Row | unpaidWeeks | Gold milli | Observed panel | Test result |
|---|---:|---:|---|---|
| Control 1 | 9,007,199,254,740,990 | 1,999 | `0 of 0 this week · 1 / 6 orders queued`; `Idle this week: no workers.` | Failed harness order parser assertion |
| R3-1 row 2 | 9,007,199,254,740,991 | 1,999 | Throws `Trial arithmetic exceeds safe nonnegative integer bounds.` from `payNpcWages` → `workshopForecast` → WorkshopPanel render | Planned product RED reproduced |
| Control 3 | 9,007,199,254,740,991 | 2,000 | `0 of 0 this week · 1 / 6 orders queued`; `Idle this week: no workers.` | Failed harness order parser assertion |

Total: **3 failed / 3**, no GREEN. The controls' exact recorded models are `control-1.json` and `control-3.json`. Both show enabled `Available recipes`, `Place Silver`, and `Cancel order 1` buttons. The order parser returns `[]`, while the exact assertion expects `['Silver']`. It requires bare `<li>` and `<strong>` tags; Svelte's scoped `li` styles add attributes. The proposed parser accepts attributes without relaxing the expected order value.

The new unavailable expectation also incorrectly hardcodes queue cap 3. Actual shipped output is 6, recorded by both controls. That row's expectation was not reached because payroll threw. The proposed correction uses the observed shipped value; no catalog change is proposed.

This is an avoidable Builder harness error, not a new product finding. The desired payroll overflow is reproduced, but the controls must pass before this can count as the accepted RED. The atomic command assertion, GREEN and mutation probe have not run successfully; none is claimed as proved.

## Preserved bytes and next work

`red-test.ts.txt` preserves the exact stopped test bytes; `status.json` names its SHA-256 and the 27 frozen pins, all unchanged. Existing tests and every product file retain their committed bytes. The proposal is evidence only and is not applied to the worktree.

After an explicit release, the pending work remains correction 33's unavailable UI forecast, exact three-row GREEN and atomic command check, re-throw mutation with restoration, full unit suite, commit with the supplied subject, quiet-machine gates 1–7/full smoke, bundle comparison, manifests and regular push. No perf rerun is authorized.

Assigned worktree retained for review; no new environment, dependency install, server or cleanup. Zero bytes reclaimed.

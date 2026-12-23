# TASK-32 · Independent G4 re-review of PR #158 · P7-DESC D4

- Code inspected detached at `1178bfef180ea08cff769d62b10ebd4f2aca35d5`, tree `673a6444a08356176082abdb60d4d208529118a3`
- Base `238da0e74dd0e2854265969c37d5a853b8b60cd7`
- Mailbox read at `a8eb25bc58639029ac14054784928c03054d4699`, refreshed at `256634b4930fc44b91e92dd57dfeffa8f90ebf3f`, protocol v1.6
- 2026-12-23 UTC · GPT-6 Codex Cloud · TASK-31 thread resumed by T3 Claude on TUF
- Compared plan and spec at `d9f5373d` with Correction 5 at `63c6c4a2633bd7a287d6da41d997ec427d844085` and read `reviews/TASK-31.md`.

## Results

| TASK-31 finding | Independent disposition |
|---|---|
| P2 perfume | Withdrawn. My earlier verdict enforced a sentence in check 7 that conflicted with the original scent rules. Both observed payouts are correct. |
| P2 Hospital capacity | Withdrawn. I treated End Week allocation as a planning requirement. Decision 10 already specified the individual shop check. Correction 5.2 accurately describes that behavior. |
| Harm and other findings | No free procedure, negative balance, unexpected item loss, invalid save or profitable perfume loop found. No other TASK-31 finding remains open. |

### Sale and perfume

Before Correction 5, spec §6 already gave active perfume first priority, including over Heavy. Section 11 applies the resulting scent to the wear-adjusted price. Plan point 5 excludes clothing. In `packages/core/src/world/npc-price.ts:20–25`, false in npcScent disables the clothing input. The perfume branch in `packages/core/src/condition/rules.ts:33–38` still runs first. Fresh sets Pleasant (×1.05), Rose sets Alluring (×1.00). Rose can therefore remove a Heavy penalty. The multiplier is neutral relative to the wear-adjusted price.

| Seed 42, slave-market slot 0, all wear 60 | Player Money spent, milli | Settlement Gold received, milli | Increase in Gold |
|---|---:|---:|---:|
| Direct sale | 0 | 6521 | 0 |
| Fresh | 5000 | 7207 | 686 |
| Rose | 8000 | 6864 | 343 |

I repeated BUY_CARE, APPLY_CARE, save/load and SELL_NPC from equivalent starts. Each purchase added one consumable, application consumed exactly one and the sold state validated.

There is no immediate resale loop. At unchanged intrinsic value V, the maximum payout is 0.60 × 1.05 V = 0.63 V. Direct purchases pay V and auction opening is rounded up from 0.70 V before raises (`packages/core/src/trial/acquisition.ts:62–63`, `packages/simulation/src/npc-acquisition.ts:156–159,169–180`). Even the incremental gain is bounded. The largest catalog base is 40000, with five skills up to 100, Beauty up to 100 and five experience levels worth at most 2 each. This caps V at 40000 × (10000 + 4000 + 3000 + 1000) / 10000 = 72000. Replacing Heavy adds at most 4320 milli Gold for Fresh or 2160 for Rose. The respective costs are 5000 and 8000 milli Money. These are separate balances, and the Gold side alone loses on the round trip.

### Surgery and shared supplies

The original Decision 10 explicitly references BUY_POTION and counts eligible Hospitals against current-week patients. At the base, `packages/simulation/src/item-command.ts:89–94` checks one selected building against the current stock. It reserves nothing. The same enabled, exact staffing, level-scaled upkeep and Herbs conditions appear in `packages/simulation/src/npc-care-command.ts:16–23`. Lines 51–62 enforce eligibility, patient and capacity limits and the 20000 milli Money charge. Weekly consumption is a separate ordered allocation in `packages/simulation/src/workshop-operation.ts:110–113`. A jointly funded capacity test would change Decision 10.

| Opening Herbs, milli | Successful surgeries | Closing Player Money, milli | Herbs after End Week, milli | Idle Hospitals |
|---:|---:|---:|---:|---|
| 999 | 0 | 100000 | 999 | both |
| 1000 | 2 | 60000 | 0 | service-2 |
| 1999 | 2 | 60000 | 999 | service-2 |
| 2000 | 2 | 60000 | 0 | neither |

I used two staffed level-1 Hospitals, two residents with hand wear 80, ample Gold and no Herb production. Each accepted operation survived reload, preserved items, Gold and Herbs during planning and debited exactly 20000. A repeat patient got CARE_USED. At 999 Herbs both attempts got NO_SHOP. With 39999 Money and 2000 Herbs the second operation returned NOT_ENOUGH_MONEY with byte-identical input. Closing states validated and Gold stayed nonnegative. The roster-based slot reuse after departure documented in TASK-31 still requires payment.

### Execution evidence

At the head above, `git diff --check HEAD^ HEAD` exited 0. `npm test -- npc-care-command.test.ts npc-generator.test.ts npc-acquisition.test.ts care-items.test.ts --maxWorkers=3` exited 0, 110/110 tests in four files. Independent in-memory command and persistence assertions exited 0. The PR head and tree match TASK-31 exactly.

## Limits

Focused re-review of the two disputed criteria and their consequences. The unchanged scope, treatment, posts and other checks retain TASK-31 evidence. No smoke, guard bot or live keyboard/320 px run. I did not independently rerun the Tester's additional random-play study. The economic bound covers immediate resale with unchanged intrinsic stats.

VERDICT: PASS

# TASK-11 · Independent G4 review of PR #146

| Review record | Value |
| --- | --- |
| Commit inspected | `ff34a58db1945ea26bbd87db3ede0a7718396cc2` (detached, matched remote PR head) |
| Tree | `327e0f85072483db1e9c01e98c359db6688d4bd4` |
| Mailbox head read | `3e1e5ede7493a2d27e278e2fbcefa3c00f59a0f0` · protocol v1.6 |
| UTC date / model / launch | 2026-12-19 · GPT-6 Codex · explicit TASK-11 prompt in a new Cloud thread |
| Basis | Plan at `e54faba1` C16.1/3/4 and C17, spec v0.10, Step 0 at `f753efe3`, delivery at `6e08113f` |

## Results

| Check | Result and evidence |
| --- | --- |
| 1. Scope | Exact match to all 19 allowed paths, +756/−33. Frozen baseline unchanged. No persistence, save shape, UI, CI, dependency, timeout or threshold change. |
| 2. Text | Both literals and catalog fields match C16.3. Five direct validator probes returned the pinned messages for missing/empty fields and missing `{name}`. Gossip uses the existing event template and variant. Report and confrontation templates are non-graphic. |
| 3. Determinism | Fresh seed/salt closures per NPC and event week. Hidden unapproved Peek rolls cover then caught, even if covered. Uncovered Peek consumes view draws 1 and 2, including public forced clear. Only unresolved eligible events with a resident friend at ≥60 roll gossip once, then unseen events draw an excuse. Regular face/class/name remain 1/2/3. Plan, extra, skip, intervention and legacy pins preserved. Repeated full B dispatch was identical and left input unchanged. |
| 4. Posts | Raw and prepared workshop outputs matched in all three probes. Ledger is legendary, secondary management +4 gives 81 + 4 = 85. Working letGo gives floor(85 × 70 / 100) = 59 once. At 59, floor((59 − 50) / 5) = 1 percentage point plus 5 from the retained Ledger trait. Wheat = 2000 × 106 / 100 = 2120. Absent gave no skills and 2000 wheat. Both 59 pins are justified. |
| 5. Tier and discovery | **FAIL** on card creation below. Affection floor max(0, 80 − attraction) preserves the integer-mean gate. Respect clamps at zero. Willing halves positive final jealousy gains and preserves decay. Style uses IDs and raw Dark Mind for catch growth. Strict cover 20–50%, caught 15% capped at 3, clear 50%, equal thirds and gossip 25% agree with Step 0. Hidden Leave, approved and letGo branches, effective lane, oldest eviction and public show-off match. Dispatcher clones each NPC at `packages/simulation/src/world-npc-apply.ts:18` before writes. |
| 6. Guard bot | Test-only invariants and unique tier counts through week 40 with partial observation metadata. No product import or gameplay draw added. |
| 7. Timing | Helper pins `000cf974` and tree `3874891e`. Archived base and candidate inputs compared byte for byte and matched recorded SHA-256 values. Cold, 32 warm-ups and 200 samples per row. Recomputed medians below. Oracle SHA-256 `010bb061277f8e605b58be59c5a67b2f909a307bbe10a7a092e4956382070834` unchanged. across60 still 600000 ms. |
| 8. RED history | Compared r1/r2 and accepted RED patches with head. Only explicit false and context typing, divisor accept input switched to currentData(), then 87→85, 60→59 twice and 2140→2120. Assertions retained. Archived accepted RED typecheck exit 0, 84 failed and 256 passed. |
| 9. Update | Parents in order `1db3bf9ee9ce2e31dcc02e6592f22bd3769692ba` and `6183641ebbb7b2d5ee1e166b462cf6eda01eba44`. Both pairs of diffs matched byte for byte. The update changes only two e2e evidence paths in crafting and items. |

| Checkpoint | Input SHA-256 prefix | Base median ms | 1db3bf9e median ms |
| --- | --- | ---: | ---: |
| S1 | fe0e784d48 | 20.782 | 21.639 |
| S12 | dd5e5e1e1a | 26.390 | 27.050 |
| B | 5e6bfc07cd | 24.975 | 25.179 |

## P2 · An older card ID can suppress a new confrontation

`packages/simulation/src/npc-ntr-week.ts:143–145` returns early when any existing card has ID `ntr-<week>`. The v18 validator at `packages/core/src/ntr/invariants.ts:53–58` accepts unique text IDs independently of card week. An unrelated older card can therefore consume the new ID. The player sees the event and loses the opportunity to answer it, violating spec §9.2.

**Reproduction verified at the reviewed head**

1. Start with `behaviourCheckpoint()` from `packages/simulation/src/__tests__/fixtures/p7e-e2-path-diff.ts` at week 101. Replace `s.npcs[1].ntr.confrontations` with `[{id:'ntr-101', week:100, laneId:'r2', kind:'harassment'}]`. Leave the public, unapproved r1 encounter and Peek unchanged.
2. Live validation, serialization and deserialization all succeed. Dispatch END_WEEK on the decoded state with its current expectedRevision and expectedWeek.
3. Dispatch succeeds. That NPC gets peeked and event lines, only the week-100 card, and no confrontation line. Change only the old ID to `old` and repeat. Both cards remain and the confrontation line appears.

**Suggested fix** Generate a deterministic unused ID per NPC, trying the week ID then bounded numeric suffixes on collision. Keep discovery consolidated once per resolved event and preserve oldest-first eviction. Add the two save/reload cases above to the behaviour test and assert both card contents and exactly one new confrontation line.

## Limits

Git comparisons, Python evidence checks and focused Node 24.22.3 probes exited 0. Node used in-memory TypeScript loading with workspace aliases and type-only import elision. The checkout lacked project dependencies, so I did not rerun Vitest, lint or typecheck. Timing values are recomputed from Builder samples at the feature commit. Full smoke was excluded by TASK-11. No code edits or merge.

VERDICT: FAIL

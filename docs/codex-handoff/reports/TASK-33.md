# TASK-33 · Independent G4 re-review of PR #158 · P7-DESC D4 fix-1

- Inspected detached at `ab648d3953e1cbbcf6b997746324ae85041751c6`, tree `9b4c46b38304236a1f3019ef24b2f31ea28650c5`
- Parent `1178bfef180ea08cff769d62b10ebd4f2aca35d5`, base `238da0e74dd0e2854265969c37d5a853b8b60cd7`
- Mailbox read at `6874c7028da2ab7845327aac2bd451e05043316c`, refreshed at `6c8717550659ead45728f1097af735acc7ecc015`
- 2026-12-23 UTC · GPT-6 Codex Cloud · T3 Claude on TUF resumed the TASK-31/32 thread · protocol v1.6
- Binding change reviewed against Correction 6 at `77d30abbfc1db5546a195fb263f716e1bab2c418` and `carry-over/briefs/p7desc-d4-fix1-tuf.md`.

## Results

| Check | Evidence |
|---|---|
| Scope | Exactly two paths relative to parent, +31/−13. Only `packages/simulation/src/npc-care-command.ts` and its test under `__tests__`. Tree matches release. Both parent and full PR diff checks exited 0. |
| Shared Herbs | 35 independent town/stock combinations matched the expected surgical eligibility, workshop allocation and End Week idle list with ample Gold. Large skipped Hospitals leave the balance intact. |
| Capacity and atomicity | 36 successful operations round-tripped through saves. Each reduced hand wear 80→0, increased Stress 30→40, charged 20000 milli Money and left planning Herbs unchanged. All 122 refused surgery calls preserved identical JSON. |
| Purchases | 168 independent BUY_CARE and BUY_POTION checks matched individual shop eligibility, including the later shop when only the first received surgery Herbs. |
| Regression | The prior shared-stock behavior is superseded by the owner's decision. No change to perfume, sale, post absence, other treatments, save format or RNG. No other prior issue reopened. |

### Independent allocation table

Cells identify the supplied service tiles in town order. A, B and C mean service-1, service-2 and service-3. Stock is in milli Herbs.

| Levels or status | 0 | 999 | 1000 | 1999 | 2000 | 2999 | 3000 |
|---|---|---|---|---|---|---|---|
| 1, 1 | — | — | A | A | AB | AB | AB |
| 2, 1 | — | — | B | B | A | A | AB |
| 1, 2 | — | — | A | A | A | A | AB |
| 1, closed, 1 | — | — | A | A | AC | AC | AC |
| 1, understaffed, 1 | — | — | A | A | AC | AC | AC |

I used seed 42, three estate-2 residents, disabled field-1 and plain-1, no Herb production and 1000000 milli Gold. For each eligible tile I subtracted 1000 times its level only if the full amount fit. I checked the remaining balance directly in resolveWorkshopOperation and compared the idle IDs with actual END_WEEK after surgery. Closed and understaffed sites are excluded from the Herb-shortage list. Closing balances also reconciled after accounting for the later robbery event, which took 49 from a remainder of 999 in one case.

### Agreement boundary under low Gold

There is a reproducible difference even with zero Herb production. In the same town, use levels 2 then 1, 1000 milli Gold and 2000 milli Herbs. A returns NO_SHOP. B accepts surgery, leaving 80000 milli Money. Save/load and immediately end the week. A consumes both Herbs and B appears in hospitalsIdle. No intervening player action is required.

Correction 6 replaces only the Herbs condition of Decision 10. The individual current-Gold test remains at `packages/simulation/src/npc-care-command.ts:16–23`. End Week pays wages, credits income and funds upkeep sequentially with difficulty adjustments (`packages/simulation/src/character-life-command.ts:93–96`, `packages/simulation/src/workshop-operation.ts:57–87`). That can change the eligible set. Herb production also precedes allocation at lines 104–113. The common allocation order guarantees agreement for equal eligible sets and available Herbs. Correction 6 does not explicitly discuss the low-Gold example. Its retained Gold test and no-reservation rule explain it. Requiring unconditional agreement would require a new rule projecting weekly funding during planning. I found no violation of the specified planning rule.

### Refusal precedence and test evidence

After payload, revision, phase, target and pending-refusal checks, the order at `packages/simulation/src/npc-care-command.ts:52–62` is NO_SHOP → NO_HERBS → CARE_USED → HOSPITAL_FULL → NO_NEED → NOT_ENOUGH_MONEY. A patient already treated gets NO_HERBS at an unsupplied eligible site and CARE_USED at a supplied full site. A different patient there gets HOSPITAL_FULL. Capacity counts current-week patients across supplied sites as in Decision 10. The two new messages match Correction 6.

- RED reproduced with Vitest loading only the parent command module through an in-memory Vite plugin, keeping head tests. Exit 1, 6 failed and 32 passed. B03 zero and S08 999 returned NO_SHOP. S08 at 1000/1999 with level 1 first and 2000/2999 with level 2 first wrongly accepted B. Both fully supplied cases passed.
- GREEN at the inspected head, `npm test -- npc-care-command.test.ts item-command.test.ts care-items.test.ts --maxWorkers=3`, exit 0, 70/70 across three files including all 38 care command cases. Independent in-memory allocation, refusal, purchase and persistence probes exited 0.

## Findings

No P1, P2 or P3 defects under Correction 6. The funding boundary above qualifies the description of End Week agreement.

## Limits

Focused re-review of fix-1. No smoke or guard bot per task. D5 surgery controls are outside scope. The matrix covers the specified levels and boundaries, with a separate low-Gold probe. It does not exhaust every difficulty, law or town economy.

VERDICT: PASS

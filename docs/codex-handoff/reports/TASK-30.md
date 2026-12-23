# TASK-30 · PR #157 · P7-DESC D3 fix-1 · Independent G4 re-review

| Record | Value |
|---|---|
| Inspected detached | eb68fbe756ed7bd150711fddff3d963e2adb5fdf |
| Tree | ff81c5c79ebddecbe87cc125e5d7486ef0f5f124 |
| TASK-29 parent | 05352b2b1365ad6ae1a0426a5416c96447a9879c |
| Main base | 9b821f2b10ff5bc981df5609d19ffb99906e62fa |
| Mailbox read | d52f0691ebae2b20f0aa053840de37e81bdcaaa6 |
| Reviewer | GPT-6 Codex Cloud · 2026-12-23 UTC · T3 Claude on TUF resumed the TASK-29 thread under v1.6 |
| References | Plan and spec 995e5622, D3 brief 3288b078 rule 6, fix-1 brief and TASK-29 review 591fd49d |

| TASK-30 check | Result and evidence |
|---|---|
| P2 · Common work sets | Resolved. In-memory mutation of each of the six common sets reproduced acceptance on the parent. All six now reject medical as a secondary skill at the exact item and field path. Removing the secondary skill from all six rare and all six epic work sets individually produced the required field error on both heads. |
| Unaffected items | Both validators accepted the shipped catalog with equal results. For each of 58 other wearables I deleted secondaryStat, supplied medical and supplied an unknown skill. All 174 outcomes including error text matched across heads. This covers Player items, weapons, accessories, casual and lewd items. |
| P3 · Historical items | Resolved. The strict comparison covers all fields of the four records. Direct comparison to main confirmed name, category, kind, rarity, slot and price. Fine Top, Fine Bottom and Fine Shoes remain 15,000 milli each. Steward Set remains 45,000 with management and negotiation. |
| P3 · Balance | Clarified. Removing the single new comment reproduced the parent file byte for byte. This models independent workers sharing a post id. The 20 workers, 60 weeks, seeds 0–9, rates, assertions and five-point limit are unchanged. |
| P3 · Equipment | Deferred to D5, nonblocking for D3. The approved D3 mechanics and state labels remain intact. D5.3 revisits the slot controls and badges, where the weekly trust and affection cost can be shown together with the missing pieces. |
| Scope | Verified the parent chain and full fix diff. Four paths, +7 / −1. Only product change is the guard at packages/core/src/data/validate.ts:952. The three test files add two mutations, strengthen the historical assertion and document the balance model. |

## Verification

| Check at the inspected head | Outcome |
|---|---|
| git diff --check 9b821f2b HEAD | Exit 0 |
| Vitest run of outfits.test.ts, recipes-catalog.test.ts and npc-body-balance.test.ts with three workers | 68/68 passed in three files, 8.81 s, exit 0 |
| Independent Node probe comparing both validators, historical fields and balance source | Exit 0 |

## Findings

No new P1, P2 or P3 findings. The TASK-29 blocker is closed. For the original reproduction, adding secondaryStat medical to common-craft-set now yields `items.json#common-craft-set.secondaryStat: rare or better work outfits only`. The same guard covers the original common-set-npc and every new common work group.

## Limits

This review covers the fix-1 delta against the previously reviewed head. I ran the affected unit files and independent checks. I did not repeat the full suite, build, hosted CI, smoke or guard bot. The balance test remains an isolated model. The Equipment cost display remains open for D5. This report gives no merge authorization.

VERDICT: PASS

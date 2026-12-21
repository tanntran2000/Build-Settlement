# TASK-13 · Independent G4 re-review of PR #146

| Review record | Value |
| --- | --- |
| Commit inspected | `cba2b674e709cfb26cd7ca76d80d25b40fe41375` · GitHub PR head |
| Tree | `a1132ace5cf36de7ed63fcad214ec5ec3c6b8628` · matching runner and timing records |
| Mailbox head read | `0e643ae1f4417e07d19362bc90f3ffc48dbdcaf4` · protocol v1.6 |
| Date / model / launch | 2026-12-21 UTC · GPT-6 Codex · T3 Claude on TUF resumed the PR #146 thread |
| Scope | Fix-1 against TASK-11 head `ff34a58db1945ea26bbd87db3ede0a7718396cc2` under release `87dbb0ea`. Supersedes TASK-12. |

## Results

| Check | Evidence | Result |
| --- | --- | --- |
| 1. Scope | GitHub compare shows one commit ahead, zero behind. `packages/simulation/src/npc-ntr-week.ts` +4/−2 and `packages/simulation/src/__tests__/npc-ntr-behaviour.test.ts` +12/−0. Applying the two literal substitutions from `fix1-card-id.cjs` in memory reproduced both head files exactly. The prior test file is an unchanged prefix. | PASS |
| 2. TASK-11 P2 | Replayed the archived B checkpoint at week 101 for NPC index 1, seed 42, public Peek, r1 encounter. Each older week-100 r2 harassment card survived. Both fixed cases emitted exactly one confrontation line and appended exactly one card. | PASS |
| 3. Regression | Repeating resolution for week 101 added no card or confrontation line. The generated cards retained exactly id, laneId, kind and week. The v18 NTR validator accepted the reloaded records. The full-list probe below confirmed oldest-first eviction. | PASS |
| 4. Timing and gates | Checked relay `3717670a` at the reviewed SHA and tree. All seven commands in `runner/e2b2-fix1-gates.txt` exited 0, including lint, typecheck and 4,635 passing tests in 210 files. `runner/e2b2-fix1-smoke.txt` recorded 554 passed, exit 0. | PASS |

| Prior ID | TASK-11 head, new card / confrontation lines | Fix-1, new card / confrontation lines |
| --- | --- | --- |
| `ntr-101` | none / 0 | `ntr-101-2` / 1 |
| `old` | `ntr-101` / 1 | `ntr-101` / 1 |

At `packages/simulation/src/npc-ntr-week.ts:143–153`, event week now controls duplicate suppression within each NPC. Discovery still precedes that check. Allocation tests distinct candidates against at most five occupied IDs, so at most five loop iterations suffice. No random call or draw position changed. With the base ID and suffixes 2 through 5 occupied in week order 99, 96, 97, 100, 98, the new ID was `ntr-101-6`. Only week 96 was evicted.

| Checkpoint | SHA-256 prefix matching base | Cold ms | Recomputed warmed median ms |
| --- | --- | ---: | ---: |
| S1 | fe0e784d48 | 40.879 | 20.116 |
| S12 | dd5e5e1e1a | 36.316 | 26.043 |
| B | 5e6bfc07cd | 25.261 | 24.844 |

Compared full input hashes in `e2b2-fix1-timing.json` and `e2b2-timing-base.json` for base `000cf9744f44da28df01acddae0e29151889d37e`. Each row has 32 warm-ups and 200 samples. All three medians are strictly below 50 ms. The before/after oracle SHA-256 remained `010bb061277f8e605b58be59c5a67b2f909a307bbe10a7a092e4956382070834`.

## Findings

TASK-11 P2 is closed. No new P1, P2 or P3 findings.

## Limits

The Cloud executor failed to start, so I used GitHub commit-pinned sources and the current mailbox branch through the connector. No detached shell checkout was available. I ran the extracted production `reportEvent`, seeded RNG, style and v18 NTR validation functions in V8 with TypeScript annotations removed. The replay used JSON round-trips and `recoverV18NtrPlans` with `isNpcNtr` across the roster, clearing completed plans and choices for the week-102 validation. It covers the affected path only. I could not rerun the complete END_WEEK dispatcher or whole-session codec independently. The two added tests exercise the codec before resolution. Gate, timing and smoke evidence came from the relay. I did not run full smoke or change code.

VERDICT: PASS

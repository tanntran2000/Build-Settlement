# TASK-15 · Independent G4 review of PR #149

| Review record | Value |
| --- | --- |
| Commit inspected | `349a776e90b6136dc47260a60622b38cb4d74518` |
| Tree | `df062e6d5118213d96fb3c999c4e23c7f9d64862` |
| Base | `2fdff2207835a671d79148fab1f1e50530054825` |
| Task commit and mailbox head | `ac405537371744b1eda73b34b08a64de04b90b4c` |
| Date, model and launch | 2026-12-21 UTC · GPT-6.2 Sol Codex · direct owner request in Codex, with E3b checks started before the task file was published |
| Binding | Plan `50ff8de5`, spec `f4cb4d43`, Step 0 `ef814393`, RED `b96fe41b`, delivery `26f9d7fd` |

| Check | Evidence | Result |
| --- | --- | --- |
| 1. Scope | The PR head is one commit on `2fdff220`. All 15 changed paths (+365/−27) match the E3b allowlist and belong to the approved 24-path union. The eight LF-normalized test hashes match the accepted RED. The date-only optional pending venue is the sole save shape addition. The ruleset, dependency manifests, CI and frozen oracle are unchanged. | PASS |
| 2. Consent | Inspected the on-route and let-go guards, highest-lane tier selection and catalog terms. The focused suite confirmed the boundary values, exclusions, factor order and rounding before the existing clamp. | PASS |
| 3. Corrupted refusal | Direct eligible actions use the keyed first draw with the strict boundary, enter the existing paid pending path on a hit, and retain the existing consent roll on a miss. The boundary, reload and bypass tests passed. | PASS |
| 4. Body record (R06) | The voluntary, Force and request dispatch paths share one completion function. The focused assertions passed for per-part records, second-draw extras, alias isolation, and overflow rollback. Refusal, Accept and failed Force preserve the body state. | PASS |
| 5. Venue (R05) | Focused assertions passed for venue guards, default Tavern behavior, Brothel modifiers, the two reload paths, the legacy four-key record and the already-paid Date. | PASS |
| 6. Catalog | The JSON change is limited to the date-history placeholder. The validator diagnostic and default Tavern text are covered by the passing data and behavior tests. | PASS |
| 7. Old pins | The C014, C039, W004 and C15_F1 diff adds the prescribed body state to existing expectations. All four passed. | PASS |
| 8. TASK-14 P3 | `E3B_RELOAD_PLEAS` passed. It pins a nonzero plea through both reload representations and compares the next resolution. | PASS |
| 9. Timing | Verified exact base/tree pins, same input bytes and result hashes for S1/S12/B, the unchanged oracle digest, 32 warm-ups and 200 samples per row. Recomputed medians were 21.545, 28.862 and 25.740 ms, all below 50 ms. The 600000 ms test timeout is unchanged. | PASS |

## Independent execution

| Check | Result |
| --- | --- |
| Focused Vitest at the PR head | 306/306 passed across 7 files, exit 0. |
| Lint and typecheck at the PR head | Both exit 0. Svelte reported 0 errors and 0 warnings. |
| Full unit run at the PR head | Exit 1. 4,791/4,794 passed. U011 (`packages/persistence/src/__tests__/upgrade-v17.test.ts:202`), R2-3 (`packages/simulation/src/__tests__/replay-checkpoint.test.ts:236`) and guard-bot seed 1 normal (`packages/simulation/src/__tests__/guard-bot.test.ts:172`) exceeded their existing 5 s, 5 s and 20 s limits. An earlier isolated U011 run while the full suite was active also timed out. |
| Same three tests, one worker, after the full suite finished | 3/3 passed, exit 0, on both base and PR head with the existing timeouts. Base test time was 10.78 s and PR-head test time was 10.15 s in aggregate. These paired checks do not establish a comparative benchmark. |

## Findings

No confirmed product defect from the scoped checks. The nonzero reload assertion closes TASK-14 P3. The three local full-suite failures remain execution evidence. Their serial reruns passed on both revisions, so the checks did not establish an E3b regression.

## Limits

Builder run `26f9d7fd` supplies the exact-head 4,794/4,794 gate result, 554/554 smoke result and performance measurements. This review independently ran the unit checks listed above and recomputed statistics from the Builder samples. Full smoke and a new 200-sample benchmark were outside this execution. The PR Quality Gate was still running at the time of inspection.

VERDICT: PASS

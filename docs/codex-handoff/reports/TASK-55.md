# TASK-55 · Independent G4 re-review · PR #165 · Lipstick L1 fix-1

| Review record | Value |
|---|---|
| Head inspected detached | `225725f566c70895d34c0b9946b9d6f06d609c2c` |
| Tree | `cb5e16ff1369cd556a11811a68cb3cf8c4dbe954` |
| Whole PR base | `49a294090c3bef92bfc2778b3f812ea4ab4c9601` |
| TASK-54 head | `66b0f15760b4c7b9213cdfcb8b28f4cacf1d97a7` |
| Mailbox read | `0c4058c7c6de2311e771bea789b07b776c762854` · protocol v1.6 |
| Run | 2026-12-25 UTC · GPT-6 Codex Cloud · launched by T3 Claude on TUF · TASK-54 thread |
| Authority | Plan `576ca86d`, Decisions 3–4, TASK-54 review and fix-1 brief |

| TASK-54 finding | Result | Independent evidence |
|---|---|---|
| P2 expiry bounds | Closed | `packages/core/src/lipstick/invariants.ts:17–18` and `packages/core/src/condition/invariants.ts:20–22` require a safe integer at least W with remaining offset below the catalog duration. Prints end at W, Peach at W+1. Wear ends at W+3, Strawberry at W+1. Both print owners passed the same boundaries. |
| P3 detached player prints | Closed | `packages/persistence/src/session-records.ts:265–266` rechecks city week. City week 7 with action week and Cherry expiry both 6 or both 8 failed at characters:player, with unchanged input rows. |
| P3 golden writer | Closed | The entire catalog golden test equals main byte for byte. The JSON equals the TASK-54 head and its SHA-256 matches both hashes in the delivered former-flag run. |
| P3 v20 predicate | Closed | `packages/persistence/src/upgrade-v20.ts:18` omits prints and scene. The occupied v20 player passes and the converted player fails this historical guard. The new exact-type assertion is covered by the delivered typecheck. |

| Additional check | Result |
|---|---|
| Scope | Three commits, exactly eight approved files across the commits, +90 / −10. No existing assertion relaxed or removed. No tuning, fixture or threshold change. The last commit preserves the hand region literal in a new test. Whole-PR git diff --check exited 0. |
| Expiry probes | Node 24.22.3, exit 0. Upgraded occupied-v20.json at W=7. Six colours × three targets × expiry 6, 7, 8, 9, 10, 11, 507, MAX_SAFE_INTEGER and 7.5, plus the two clock cases. Of 164 states, 36 passed and 128 failed as expected across complete and live core guards, Import, detached rows and memory Continue. Accepted states round-tripped and source rows stayed unchanged. |
| Independent oracle | Executed validCondition from guard-bot/properties.ts in isolation without product imports. All 108 NPC print and wear cases matched. Its own inclusive maxima use 1/2 and 4/2 weeks. The surrounding check also calls the product guard. Player prints were tested separately through the session paths. |
| L2 compatibility | The interaction reset uses the new city week. A print starting in that open week passes, including Peach through the following week. All 48 door/away × six answer states × four lip states round-tripped through saves and rows with six prints on each tested owner, Strawberry wear and departed NPC references for answered scenes. |
| Whole PR | Rechecked the unchanged L1 work against TASK-54, including migration, scene references, trait generation and item availability. Replayed 63 v14–20 Character Life archives twice through Import, compared records and memory Continue, and checked load preparation. All passed. For each version, injecting player prints, scene, a lipstick consumable, bathe or sceneFollow separately gave 35 refusals through Import and records. Combined scene and archive probe exited 0. |

## Findings

All four TASK-54 findings are closed. No new finding in the fix or additional P1/P2 issue in the whole PR against main.

## Limits

Independent probes ran in memory with Node TypeScript stripping, import resolution and unused import elision. Vitest and the TypeScript CLI were unavailable locally. The delivered gate logs report 6,024 passing tests and a successful typecheck. No independent browser IndexedDB, full smoke, 500-seed guard bot or CI run. L2 commands are outside L1, so compatibility was checked using constructed states. Review only, no merge.

VERDICT: PASS

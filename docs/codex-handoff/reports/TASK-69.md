# TASK-69 · Independent G4 review · PR #170 · P7-F F1 round 3

| Field | Value |
|---|---|
| Inspected detached head | `1acc80addb9ada5a297bd9b2849a9822526fb4c0` |
| Tree | `9760af0b4b6d5c349aa0d3713093dc6906e1d283` |
| Base | `73ec00aa3d04655fdc469fd3f9075d0fc82344fc` |
| Mailbox read | `4dee0d8e87d84ee752a0adaf00cac2b793c20cbd` |
| Plan and spec | `d555b307577729a15f25584e4cdaba83a5443537`, including Fix-2 after TASK-68 and the fix-2 brief |
| Date, model and launch | 2026-12-29 UTC · GPT-6 Codex Cloud · T3 Claude on TUF, resumed TASK-67/68 thread, protocol v1.6 |

| Check | Independent result |
|---|---|
| Scope | 11 commits, 164 files from base. The last two commits touch exactly the five approved paths. The test diff adds 42 lines and removes none. No dependency or CI change. `git diff --check 73ec00aa HEAD` exited 0. |
| TASK-68 recovery | Resolved. The opt-in at character-life-save.ts:78 applies to a v22 file. upgrade-v22.ts:42–49 defaults to strict validation. The v21 wrong-kind plan failed in both formats. A genuine v22 import cleared plan and choice in both formats, rejected a second invalid field and preserved input. Direct live loads rejected the damaged v21, v22 and current states. |
| Historical loads | All 90 frozen life checkpoints (nine per version, v14–23) loaded via prepareCharacterLifeLoad. File and record results matched for every checkpoint. I found no evidence that the stated stricter checks for impossible v22 values reject valid saves. |
| TASK-68 row order | Resolved. session-records.ts:234–279 checks preceding rows on a character failure, without requiring a lead on a partial team. The complete roster precedes the missing-player and acquisition checks. A duplicate name on NPC 2 beat later health, order, invalid or missing player, profile, unknown kind, profileOrder, null NPC and conflicting post faults in both versions. Helper-first order and zero/two-lead attribution passed. |
| Valid load cost | Instrumented createNpcValidationIndex and isWorldNpcList in memory. For each of 1 and 100 NPCs at each of v22 and v23 the counters were exactly 1 and 1. Prefix diagnostics run only on failure. |
| Regression tests | Ran the ten appended case bodies against f9111b48 product sources and this head. Before the fix nine failed and only the v21 records control passed. After the fix all ten passed. The 17 earlier recovery and row cases also passed. |
| Gameplay | Repeated the comparison against base at this head. Seeds 1–40, 30 weeks each, initial Farm, Barracks and Watch House assignments. All commands succeeded and all 1,200 weeks matched including reports after removing postLead and garrison and restoring the old ruleset ID. Selling the lead promoted her helper immediately. A contract ending with a husband return produced the returned line and one newLeads entry for the surviving Farm helper. |

## Findings

No outstanding P1, P2 or P3 findings. Both TASK-68 reproductions now behave as on main. The four TASK-67 findings remain resolved. The two fix rounds left gameplay execution, UI, data and browser expectations unchanged. The earlier reviews cover capacity, replacement and depletion, rival graphs, rounding, opening attendance, craft and order consumers, garrison trimming, refusal atomicity and approved test changes. TASK-68 also checked the Mine and neighbour mutation evidence. The F2 training and screen work remains outside F1.

## Limits

The focused checks and differential runs used Node 24.22.3 with in-memory TypeScript stripping, workspace resolution and Node assertion adapters. They exited 0, including the comparison harness that asserted the expected nine prior failures. The checkout had no Vitest installation. I did not run the full unit suite, lint, typecheck, build, browser smoke, long guard-bot sweep, TUF measurements or CI. The weekly comparison used one initial layout and compared outputs without instrumenting each draw. This review covers the specified head only. No code changes or merge.

VERDICT: PASS

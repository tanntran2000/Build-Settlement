# End Week speed fix-2 — root fix after TASK-50

Verdict: **BUILDER_CORRECTNESS_PASS_PERFORMANCE_OWNER_DECISION_REQUIRED**. Independent Tester and Cloud re-review are pending.

Authority under AGENTS §4 (Tân, 2026-12-25), verbatim: “Sửa tận gốc PR 164”. Correction 2 at `c5c417e6fb7dd4efec77a77a514973d12ac90254` wins over Correction 1 and TASK-50 suggestions at `23840f20`.

PR: https://github.com/tanntran2000/Build-Settlement/pull/164

Branch: `feat/end-week-speed`

Starting head: `2c8cf904d7e96c606678fc0d3246a022aa095c6c`

Starting tree: `95ac4f560e2a37d337634b771a05c4c0869620a2`

Original main baseline: `49a294090c3bef92bfc2778b3f812ea4ab4c9601`

Pushed head: `5d60c358b847333ffe2fbc00851ba5b1e6974f41`

Pushed and tested Git tree: `bd36d552a4ab4ccf2e0977bda6fe51d5f605638c`

## New commits and resulting behavior

1. `cbcc1b4530946afbb6e30b51c740bdeb8e1f4273` — test: findings of TASK-50. RED: 8 failed / 145 passed (153), exit 1. S_F02's two cases, S_F04, S_F05's four cases and the authorized clone assertion exposed the old entry behavior.
2. `5d60c358b847333ffe2fbc00851ba5b1e6974f41` — fix: keep the fast copy behind the entry of a command. Both entry files were restored with normal git checkout from main and committed normally. The product commit has exactly the Git tree tested by gates, then was pushed immediately; remote head verified.

world-npc-apply.ts and world-npc.ts are byte-equivalent in Git to main 49a29409: git diff main HEAD -- these files is empty, exit 0 (entry-main-equivalence.txt). Each NPC is structuredCloned at the original post-success site. Direct command error precedence matches main. The wage Proxy is refused with EXECUTION_ERROR; the original session stays unchanged. copyData remains only behind owned snapshots during weekly calculation.

This fix changes only the two entry files and end-week-checks.test.ts. Optional product files canonical-state.ts, npc-life-week.ts and society-week.ts were unchanged. The final PR product diff from main contains only those three planned files. S_F01, S_F03 and S_C05 stay unchanged. S_F02 and the clone assertion change exactly as Correction 2 point 4 requires; no other existing test changed. No helper or typing correction was needed in fix-2. No new dependency, rule, save format, skipped validation or cache.

## Verification

- Focused: 153/153, exit 0.
- Core/simulation: 4137/4137, exit 0.
- Full unit: 5759/5759, exit 0.
- Architecture: 154/154, exit 0.
- Measured structuredClone calls: 12 with 3 NPCs, 29 with 20 NPCs, matching 9 + NPC count.

| Gate | Command | Exit |
|---|---|---|
| 1 | `git diff --check origin/main...HEAD` | 0 |
| 2 | `npm run lint` | 0 |
| 3 | `npm run typecheck` | 0 |
| 4 | `npm run check:architecture` | 0 |
| 5 | `npm run test:architecture` | 0 |
| 6 | `npm test` | 0 |
| 7 | `npm run build` | 0 |

Gates ran in order before the product commit, per release. Every log names the tested staged tree. The final commit tree equals it. Gate 1 also checked the staged changes and the full diff from the original base. No browser or full smoke ran on TUF.

## Every copyData caller and its input origin

| Site | Caller and argument | Owned snapshot origin |
|---|---|---|
| packages/simulation/src/npc-life-week.ts:18 | runNpcLifeWeek(npc.life) | executeCharacterLifeCommand:151 receives result.next.npcs after applyWorldNpcCityCommand:18 structuredClone of each NPC in the same END_WEEK command. |
| packages/simulation/src/society-week.ts:183 | resolveSocietyWeek(i.society) | runTileTrialWeek:109 receives next created by structuredClone(state) at tile-trial-apply.ts:28, passed to the weekly step at :108 in the same END_WEEK command. |
| packages/simulation/src/society-week.ts:121 | resolveTraining(before) | resolveSocietyWeek:194 passes its owned plain society derived from the same structuredClone city snapshot. |
| packages/simulation/src/society-week.ts:133 | resolveDebt(before) | resolveSocietyWeek:195 passes training.society derived from that same structuredClone city snapshot. |

The recursive calls in canonical-state.ts:65 and :74 only descend the same owned snapshot, or a direct test input. Every direct test site is listed in copyData-callers.json and copyData-callers.txt.

Three existing UI weekly projection paths also create their city with structuredClone in the same projection invocation before the weekly step: mansion-projection.ts:14; society-view.ts:126→127 and :171→172. They pass owned plain city snapshots; no outside city reaches copyData. No UI source changed. The caller audit includes these paths rather than assuming all weekly resolution comes through a command.

Audit verdict: **PASS**, no outside-data production caller. This is based on complete tracked non-doc Git grep at the pushed head and current-source inspection of all direct callers and all production weekly-step callers. Graph results were stale and tests excluded; read/grep fallback covered the actual source. Full call and origin evidence: copyData-callers.json, copyData-callers.md, copyData-callers.txt and copyData-origins.txt.

## TUF timing against the original two main runs

Same unmodified C3 script, 100 NPCs, 32 warmups, 200 samples per case per run. Two serial pushed-head runs, clean checkout, no other detected test/build/timing workload. Pooled medians use all 400 samples per version and case.

| Case | Main run 1 / 2, ms | Root fix run 1 / 2, ms | Main pooled, ms | Root fix pooled, ms | Reduction |
|---|---|---|---|---|---|
| ordinary | 30.927 / 31.533 | 25.064 / 24.842 | 31.224 | 25.015 | 19.9% |
| all-horny-neglected | 31.626 / 32.217 | 26.137 / 25.740 | 32.026 | 25.931 | 19.0% |
| fourteen-worn-pieces | 43.825 / 43.605 | 33.640 / 33.081 | 43.689 | 33.345 | 23.7% |

TUF 20% threshold: **not met in every case; Orchestrator asks the owner, per release**. All head medians are below 50 ms. The three result hashes match both main baselines in both pushed-head runs:

- ordinary: `e1d9a3d7da33d61b76029005fd37534e54d17f8c718809c5f7ec644f8f516ab3`
- all-horny-neglected: `c661752bdf17093d5adf4773bd36c5a90559dabba11befd1a12e8c6f33759935`
- fourteen-worn-pieces: `8f9d9668b0946df23ccb04314f40fedcafe25c1bbfc8181202e06d0d568dba66`

Raw samples and every per-run hash are in the baseline-1/2 and head-1/2 JSON files and report.json. Commands, exits and UTC timestamps are retained in the TXT logs. Repository identity and entry equivalence use Git trees/commits; SHA256SUMS.txt protects delivery files only.

## Retained environment and next action

Reused C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p6c-c1, retained clean for Tester. No new worktree, clone, deletion, amend, force push or merge. Storage reclaimed: 0 bytes. Delivery only in C:\Users\ADMIN\.t3\local-drafts\end-week-speed\fix-2; prior delivery folders and other checkouts were left untouched.

Orchestrator: send this exact head and delivery to Tester/Cloud re-review. If any TUF case misses 20%, ask Tân with these numbers.

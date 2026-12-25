# End Week speed fix-3 — timing only

**Verdict: TUF_TIMING_PASS.** All cases meet the TUF timing criterion. Tester and independent review remain pending.

Authority (Tân, 2026-12-25), verbatim: “Chấp nhận, làm tiếp”. Correction 5 at 27c981834825f21483542e3e1896221f8dc6d6eb accepts the previous audit HOLD case and says the remaining audit is not needed. No product or test change is authorized or made in this release.

PR: https://github.com/tanntran2000/Build-Settlement/pull/164
Head: d92716669556efa19f679caec40ef5899620df2c
Tree: d579bbd75f7343046a8cadaa4b58f6d228c144be
Main baseline: 49a294090c3bef92bfc2778b3f812ea4ab4c9601
Main tree: 1d913236875ef593be7821d8c810b280a533e94a

## Current alternating comparison — primary acceptance measurement

Unmodified C3 script: 100 NPCs, 32 warmups and 200 measured samples per case per run. Pooled median is the median of all 400 samples per version/case, not the average of two medians. Percentage below main = 100 × (main pooled − head pooled) / main pooled. Acceptance: at least 15% below main, pooled median below 50 ms, equal result hashes.

| Case | Main medians 1 / 2 ms | Head medians 1 / 2 ms | Main pooled ms | Head pooled ms | Below main | Verdict |
|---|---|---|---|---|---|---|
| ordinary | 29.550 / 30.367 | 25.212 / 25.241 | 29.947 | 25.230 | 15.75% | PASS |
| all-horny-neglected | 30.407 / 30.384 | 25.603 / 25.436 | 30.398 | 25.520 | 16.05% | PASS |
| fourteen-worn-pieces | 41.590 / 42.227 | 34.189 / 34.020 | 41.914 | 34.092 | 18.66% | PASS |

## Comparison with the two original retained main runs

The PC has not restarted since those runs (last boot 2026-12-23T22:50:24.5000000Z). The original evidence did not record background workload telemetry, so current comparability could not be established from it. For this reason main was measured twice again, in turn with head. The old baselines are retained unmodified as baseline-1/2.json/txt. The refreshed primary runs are main-1/2.json/txt.

| Case | Original main medians 1 / 2 ms | Original pooled ms | Head pooled ms | Below original main |
|---|---|---|---|---|
| ordinary | 30.927 / 31.533 | 31.224 | 25.230 | 19.20% |
| all-horny-neglected | 31.626 / 32.217 | 32.026 | 25.520 | 20.31% |
| fourteen-worn-pieces | 43.825 / 43.605 | 43.689 | 34.092 | 21.97% |

## Result identity

Every result hash matches in original baseline-1/2, refreshed main-1/2 and pushed head-1/2. No gameplay-result difference was measured.

| Case | SHA256 of result | Comparison |
|---|---|---|
| ordinary | e1d9a3d7da33d61b76029005fd37534e54d17f8c718809c5f7ec644f8f516ab3 | Equal in all six runs |
| all-horny-neglected | c661752bdf17093d5adf4773bd36c5a90559dabba11befd1a12e8c6f33759935 | Equal in all six runs |
| fourteen-worn-pieces | 8f9d9668b0946df23ccb04314f40fedcafe25c1bbfc8181202e06d0d568dba66 | Equal in all six runs |

Repository identity is verified by Git heads and trees. The result hashes compare benchmark output; SHA256SUMS.txt protects delivery artifacts only. Raw samples, each median, machine metadata and each per-run hash are included in the six JSON files.

## Order and environment

| Run | UTC start | UTC end | Exit | Git head |
|---|---|---|---|---|
| main-1 | 2026-12-25T13:41:29.645Z | 2026-12-25T13:42:00.567Z | 0 | 49a294090c3bef92bfc2778b3f812ea4ab4c9601 |
| head-1 | 2026-12-25T13:42:05.129Z | 2026-12-25T13:42:32.193Z | 0 | d92716669556efa19f679caec40ef5899620df2c |
| main-2 | 2026-12-25T13:42:37.848Z | 2026-12-25T13:43:09.107Z | 0 | 49a294090c3bef92bfc2778b3f812ea4ab4c9601 |
| head-2 | 2026-12-25T13:43:14.256Z | 2026-12-25T13:43:41.156Z | 0 | d92716669556efa19f679caec40ef5899620df2c |

The four current runs were serial. Before each, no other test/build/timing workload was detected; per-run workload checks are included. No delegate, test suite, build or other benchmark was started in parallel. The process filter does not establish that every OS/desktop background process was absent. No product browser run or smoke.

Each main run used a temporary detached checkout of the exact original main commit in the same assigned worktree, then restored feat/end-week-speed. No source/test edit, commit, push, install, stash, reset, clean, amend, force push or merge. Git checkout/status proof in branch-switches.txt and final-state.json.

## Retained state and next step

Final worktree: C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p6c-c1, clean on feat/end-week-speed at the same head/tree. L1 trial branch remains at 565df14f7002d2c62e9a393f1ce2d3e39f232f63, untouched. The latest relay explicitly says stay on feat/end-week-speed because feat/lipstick-state does not exist yet. No worktree created or removed; reclaimed storage 0 bytes. Delivery only at C:\Users\ADMIN\.t3\local-drafts\end-week-speed\fix-3-timing; prior deliveries and other checkouts untouched.

This release does not rerun unit tests or gates because it changes no repository file. The prior fix-3 delivery contains gates 1–7 at this identical tree. The earlier HOLD report remains a historical record; Correction 5 and this timing delivery supersede its timing-blocked status.

Next: Orchestrator: full Tester pass and one independent review at this head.

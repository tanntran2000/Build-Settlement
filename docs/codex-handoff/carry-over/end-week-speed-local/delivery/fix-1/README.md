# End Week speed fix-1 — TASK-49 / PR 164

Verdict: **BUILDER_LOCAL_PASS**. Tester and independent Cloud re-review are pending.

Authority (Tân, 2026-12-25), verbatim: “Duyệt sửa PR 164”. Correction 1 at `272e57923888062e7329473862ed4f7bb715fd1e` wins over suggested fixes in TASK-49 at `c2087675`.

PR: https://github.com/tanntran2000/Build-Settlement/pull/164

Branch: `feat/end-week-speed`

Fix starting head: `9bdf30d2d7facc684d7d331793ac87e53e635bd9`

Starting tree: `a02bd4b8c48edbc163d4d28e0dd2c0f358639885`

Original main baseline: `49a294090c3bef92bfc2778b3f812ea4ab4c9601`

Pushed head: `2c8cf904d7e96c606678fc0d3246a022aa095c6c`

Pushed and tested tree: `95ac4f560e2a37d337634b771a05c4c0869620a2`

## Two new commits

1. `b0d69f0c1d94eab33c8e358a000b92602e055883` — test: three findings of TASK-49. RED: 11 failed / 137 passed (148), exit 1; only the new regressions and authorized clone assertion fail.
2. `2c8cf904d7e96c606678fc0d3246a022aa095c6c` — fix: copy game data without trusting its input. Same Git tree as all gates. Pushed immediately after gates; remote verified.

## Result

copyData reads own data descriptors and allocates fresh plain arrays/records; it never calls input methods, iterators or getters. It refuses missing entries, holes and accessors. hasWeeklyKeys uses index loops, checks matching positions first and searches only on mismatch, retaining sparse-key answers.

Outside and bonds again use structuredClone. The direct world-city entry also structuredClones its NPC list and refuses a Proxy with EXECUTION_ERROR. Character Life keeps copyData for NPCs and complete input/output validation. Shared records intentionally split, as the owner approved, matching a JSON round trip. character-life-command.ts and tile-trial-apply.ts are unchanged. No cache, skipped validation, new dependency, rule or save-format change.

Only three product files changed in this fix, within the five allowed product paths, plus the two authorized test files. The only preexisting test edited by fix-1 is the approved clone expectation (7/7 → 9/9). The added S_C05 assertion received the one helper correction described below.

## Verification

- Focused: 148/148, exit 0.
- Core/simulation: 4132/4132, exit 0.
- Full unit: 5754/5754, exit 0.
- Architecture: 154/154, exit 0.
- structuredClone: exactly 9 calls for both 3 and 20 NPCs.

| Gate | Command | Exit |
|---|---|---|
| 1 | `git diff --check origin/main...HEAD` | 0 |
| 2 | `npm run lint` | 0 |
| 3 | `npm run typecheck` | 0 |
| 4 | `npm run check:architecture` | 0 |
| 5 | `npm run test:architecture` | 0 |
| 6 | `npm test` | 0 |
| 7 | `npm run build` | 0 |

Gates ran in order before the product commit, per release. Logs identify the staged Git tree; product-commit.json proves the final commit contains that identical tree. Gate 1 also checked staged changes and the complete diff from the original base. No browser or full smoke ran on TUF.

S_F01 and S_F02 were RED on the fix starting head and GREEN after the fix. S_F03 already passed at that head (s-f03-head.txt). On original main, the identical TASK-49 fixture refuses with EXECUTION_ERROR while its JSON-round-trip control succeeds; expected assertion failure exit 1 is recorded in main-s-f03.txt/json. The probe bundles the five main product modules from Git objects without changing a checkout.

## TUF timing

Same C3 script, 100 NPCs, 32 warmups, 200 samples per case per run. The two original main baselines are preserved unchanged. Two serial runs at the pushed head used a clean checkout, with no other detected test/build/timing workload. Pooled medians use all 400 samples for each version.

| Case | Main run 1 / 2, ms | Fix run 1 / 2, ms | Main pooled, ms | Fix pooled, ms | Reduction |
|---|---|---|---|---|---|
| ordinary | 30.927 / 31.533 | 22.764 / 22.600 | 31.224 | 22.671 | 27.4% |
| all-horny-neglected | 31.626 / 32.217 | 22.994 / 23.051 | 32.026 | 23.019 | 28.1% |
| fourteen-worn-pieces | 43.825 / 43.605 | 31.500 / 30.916 | 43.689 | 31.147 | 28.7% |

TUF >=20% criterion: **met in every case**. All head case medians are below 50 ms. The following three result hashes equal both baseline runs in both head runs:

- ordinary: `e1d9a3d7da33d61b76029005fd37534e54d17f8c718809c5f7ec644f8f516ab3`
- all-horny-neglected: `c661752bdf17093d5adf4773bd36c5a90559dabba11befd1a12e8c6f33759935`
- fourteen-worn-pieces: `8f9d9668b0946df23ccb04314f40fedcafe25c1bbfc8181202e06d0d568dba66`

All raw samples, run medians and hashes are included in report.json and baseline-1/2.json and head-1/2.json. Repository identity, scope and gate equivalence are decided by Git commits/trees; SHA256SUMS.txt protects delivery files only.

## One allowed helper correction

The first GREEN had two S_C05 failures at canonical-state.test.ts:178: Vitest's not.toBe(proxy) inspected the hostile Proxy during identity assertion, after copyData had already completed. Replaced that new assertion with expect(copy === value).toBe(false). This keeps the test requirement and avoids framework property reads. The first RED failed earlier inside the old copyData. focused.txt retains the first failed helper packet (2 failed / 146 passed, exit 1) and two successful 148/148 reruns (exit 0). No recurrence or product fix was needed for this helper issue.

## One distinct typing correction

The first gate 3 exited 2 with TS2322 at end-week-checks.test.ts:182: hobbies is a tuple of length 2, so assigning length 0 is invalid. Replaced the new S_F02 mutation with reverse(), which still mutates the returned copy and preserves the tuple shape. This separate own typing issue was corrected once under the release exception and did not recur. Product code was unchanged. Focused/core tests and gates 1–7 were rerun on the final tree. The failed gate attempt is preserved in typing-attempt-1-*.

## Retained environment and next action

Reused C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p6c-c1; retained clean for Tester. No worktree or clone created or removed. Storage reclaimed: 0 bytes. Delivery is only C:\Users\ADMIN\.t3\local-drafts\end-week-speed\fix-1; the previous release files and the untracked delivery in the main checkout were left untouched. No amend, force push or merge.

Orchestrator: send this exact head to Tester and Cloud re-review for PR 164; if any case misses the local 20% threshold, ask Tân with the measured numbers.

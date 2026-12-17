# MAINT-01 GREEN — Correction 3 completed and pushed

## 1. Owner decisions

Owner Tân, 2026-12-17, verbatim: **"Sửa test, chạy lại, Astra xem lại (Recommended)"**.

This is bound by WP Correction 3 at `32c5baf57f6437c7140f212f464a1602bfd1ad3b`, section "Correction 3". [binding-wp-c3.md](../binding-wp-c3.md) is byte-equal to that committed document; SHA-256 `8bc0b0ca18f29e225fc085a4a6c6101cf6bf037d48fdcffe7080300cb45f4971`.

Earlier binding decisions remain in effect, verbatim:

- Order, 2026-12-16: "road-map -> gói dọn -> P7-E còn voice từ từ tính".
- G1: "Duyệt WP, sửa cả 9 chỗ (Recommended)".
- Earlier R-038 direction: "Sửa tận gốc (Recommended)".
- Correction 1: "A: NPC thường giữ nguyên; NPC dùng chung thì tách ra (Recommended)".
- Correction 2: "Sửa lại chỗ 8 và 9, giữ 18 lần copy (Recommended)".

The current Builder work is complete. The owner requested Astra's recheck; its new-head verdict is pending and is not claimed here. No runner HOLD is active or has been bypassed during C3.

## Exact tested and pushed revision

- PR: [#140](https://github.com/tanntran2000/Build-Settlement/pull/140), branch `feat/maint-01`.
- Builder: **gpt-6.1-sol**, effort **xhigh**. Report UTC: `2026-12-17T00:48:57.328215+00:00`. Owner decision date uses Asia/Bangkok; all execution logs use UTC.
- Final HEAD: **`ae7576a783e3ffd71c91983acf4a1b8d163d6e6e`**.
- Final tree: **`32cb9b5330c434df29af9e98528f11f306daaa7e`**.
- Parent / prior reviewed head: `876495768b89f027b01c5574c5a6541f1f28cdeb`, tree `c741d00cfb3926807fa77bf7d9a65edda2208c93`.
- Original WP base: `1cdf323b44b96e466fe0a67c073a6b791a46f0b1`, tree `04e68e3ad1d91b64b61806fbf0f93da8b506e590`.
- Commit: `test(simulation): MAINT-01 shared relationship in refusal isolation test`.
- Exactly **one file changed in C3**, **11 insertions / 0 deletions**: `packages/simulation/src/__tests__/npc-record-isolation.test.ts`.
- The test count remains **51**. No permanent production source change; all other tracked files are byte-identical to the parent.
- Cumulative WP diff remains exactly **13 allowed paths**, **257 insertions / 16 deletions**. Index and worktree are clean; `origin/feat/maint-01` equals the tested head.

The branch retains the earlier implementation/C2/timeout commits plus this one C3 commit. [final-git-status.txt](final-git-status.txt) records the full four-commit history, both diff stats and clean status. No amend, force push, new PR or merge was performed.

C3 diff stat:

```text
 .../simulation/src/__tests__/npc-record-isolation.test.ts     | 11 +++++++++++
 1 file changed, 11 insertions(+)
```

Cumulative diff stat:

```text
 .../src/__tests__/npc-record-isolation.test.ts     | 204 +++++++++++++++++++++
 packages/simulation/src/character-life-command.ts  |   1 -
 packages/simulation/src/item-command.ts            |   1 +
 packages/simulation/src/mansion-command.ts         |   1 +
 packages/simulation/src/npc-acquisition.ts         |   1 +
 packages/simulation/src/npc-interaction-command.ts |   5 +-
 packages/simulation/src/purse-command.ts           |   1 +
 packages/simulation/src/world-npc-apply.ts         |   2 +-
 packages/simulation/src/world-npc.ts               |   1 +
 packages/ui/src/SoloWeekReport.svelte              |   5 +-
 packages/ui/src/TileManagement.svelte              |   3 +-
 packages/ui/src/report-letters.ts                  |  10 +-
 tests/e2e/npc-bonds.spec.ts                        |  38 +++-
 13 files changed, 257 insertions(+), 16 deletions(-)
```

[GREEN-BLOB-INVENTORY.json](GREEN-BLOB-INVENTORY.json) hashes the 13 changed **committed blobs**, not the CRLF checkout. [c3-committed.diff](c3-committed.diff) is the one-file C3 patch; [green-committed-c3.diff](green-committed-c3.diff) is the cumulative patch. The prior passing report, README, manifest, tested-head metadata and inventory are retained in `c3-prior/`.

## Test extension and bite proof

Correction 3 records Astra round 1's P2 gap: the existing accept-refusal case shared hobbies, so moving the per-NPC copy after the trust write could still satisfy the old isolation checks. Production source was already correct.

The existing accept family now sets both NPCs' trust to **40** by sharing `character.relationshipToPlayer` after the real refused action is prepared and before freezing. It retains the real market / acquisition roster proof fixture and the codec round trip. Setup separately proves that the frozen input retains the same shared relationship object, its values are exactly `[40, 40]`, and the relationship is frozen. The original full-input snapshot, command acceptance, surviving-subject and roster-proof checks still precede the new result assertion.

The exact post-command trust assertion is **`[42, 40]`**: the target gains the current +2 acceptance trust, and the other NPC remains 40. Starting below the cap makes the value check observable. The check is in `runFrozen` at **line 158**, so both existing generated accept-family tests exercise it; no test was added or removed. All existing hobbies identity/write probes, protected controls, option-A value assertions and the refused SET_LEVY case remain in place.

For the authorized scratch mutation, the site 1 map in npc-interaction-command.ts was moved from before the accept/force branch to immediately after it, below `acceptPendingRefusal(next)`. The exact scratch patch and source are [c3-bite-mutation.diff](c3-bite-mutation.diff) and [c3-bite-mutation-source.ts](c3-bite-mutation-source.ts). It was never committed.

The runner command was:

```text
red:c3-bite-01 -- npm test -- packages/simulation/src/__tests__/npc-record-isolation.test.ts --reporter=default --reporter=json --outputFile=C:/Users/Admin/.t3/local-drafts/maint-01/delivery/c3-bite-01.json
```

| Existing test | Expected trust | Actual with late copy | Failing assertion line | Result |
|---|---|---|---:|---|
| site 1 ANSWER_REFUSAL accept > owns distinct nested objects | `[42, 40]` | `[42, 42]` | 158 | expected failure |
| site 1 ANSWER_REFUSAL accept > isolates a write and preserves the frozen input | `[42, 40]` | `[42, 42]` | 158 | expected failure |

Actual total: **2 expected failures / 49 passes / 51 tests**, **0 setup failures**. The test command exited **1** for those two value assertions; the existing runner's RED phase exited **0**, as intended. This was the single authorized mutation run. It created no HOLD latch.

The scratch production file was then restored **byte-for-byte** to the parent/current committed file, SHA-256 `b0f4bfb7dad80a78c720bbd3baeb234d5cf22bd1d8be531524a3549a49973815`. Immediately after restoration, `git status --short` showed exactly:

```text
 M packages/simulation/src/__tests__/npc-record-isolation.test.ts
```

The restored targeted run `run:c3-isolation-01` passed **51/51**, exit **0**, before commit. The source mutation was not present in that run, any gate, smoke or push. [c3-bite-proof.json](c3-bite-proof.json) retains exact names, raw failure messages, mutant/source hashes and restoration status; [c3-restored-status.txt](c3-restored-status.txt), [c3-bite-01.json](c3-bite-01.json) and the immutable [runner/c3-bite-01.txt](runner/c3-bite-01.txt) preserve the raw evidence.

## Gates and push at the new head

The unchanged `_shared/haven-run.cjs` and existing maint-01-run.json were used throughout. Every new run label is `c3-*`. No wrapper, dependency, package file, CI rule or test assertion was weakened. [c3-gate-results.json](c3-gate-results.json) records individual gate UTC intervals; the full stdout/stderr, commands, head/tree and exits are in [runner/c3-gates-01.txt](runner/c3-gates-01.txt).

| Gate | Command | Exit | Command seconds | Result |
|---|---|---:|---:|---|
| 1 | `git diff --check origin/main...HEAD` | 0 | 0.082 | No whitespace errors. |
| 2 | `npm run lint` | 0 | 15.992 | ESLint --max-warnings=0 passed. |
| 3 | `npm run typecheck` | 0 | 46.125 | All workspaces passed; Svelte 0 errors / 0 warnings. |
| 4 | `npm run check:architecture` | 0 | 9.809 | No architecture violations, cycles or errors. |
| 5 | `npm run test:architecture` | 0 | 42.052 | 154/154 passed, none skipped. |
| 6 | `npm test` | 0 | 144.087 | 4,182/4,182 passed in 202 files; all 51 isolation tests and A1 fixed set passed. |
| 7 | `npm run build` | 0 | 31.239 | Core/simulation tsc and UI Vite product build passed. |

| Phase | Label | Exit | Actual result |
|---|---|---:|---|
| Intentional mutation proof | `c3-bite-01` | RED phase 0, child 1 | Exactly the two expected trust-value failures; 49 other tests pass. |
| Restored isolation alone | `c3-isolation-01` | 0 | **51/51** passed, unchanged count. |
| Commit | `c3-commit-01` | 0 | One test file, +11 lines; requested message; tested-head.json updated. |
| Quiet | `c3-quiet-01` | 0 | First round, samples `[4,1,1,5,5]`, mean **3.2%**, peak **5%**; ports 4173/4174 free. |
| Gates 1–7 | `c3-gates-01` | 0 | Every gate exits 0; unit suite **142.32 s**, **4,182 tests / 202 files**. |
| Size measurement / budget | `c3-head-size-01`, `c3-size-budget-01` | 0 / 0 | **198,878 B**, **+66 B ≤ 100 B**, same toolchain. |
| Full smoke | `c3-smoke-01` | 0 | **554/554** passed in **48.0 minutes**, one worker, `CI=1` enforced by the runner. |
| Push / remote verification | `c3-push-01` | 0 / 0 | Normal push to feat/maint-01; ls-remote confirms the exact tested head. |

Smoke ran from **2026-12-16T22:23:49.665Z** through **2026-12-16T23:12:00.936Z**. No file was edited while it ran. It passed on the first run at this head, so no smoke-failure copy or rerun was required.

The push tool connection timed out and its exec runtime was replaced. The original process (session 39649) was collected and returned exit 0; no second push was started. The runner records git push ending **2026-12-17T00:45:52.501Z** and remote verification ending **00:46:01.940Z**. [c3-push-transport.txt](c3-push-transport.txt) preserves the exact tool errors and recovery observation; [runner/c3-push-01.txt](runner/c3-push-01.txt) is the unchanged authoritative command log. No cause for the elapsed gap is inferred, and no HOLD was released.

A1's fixed set remains unchanged: **4 baseline records, 4 seeded reloads and 1 determinism record**, every failure null. Its recorded total was **57842.6926 ms**; raw records, coverage and refusal results are in [c3-full-suite-guard-fixed.json](c3-full-suite-guard-fixed.json). End Week's existing exact 18-copy guard is byte-identical to the original base and passed in the full suite.

Vite's existing large-chunk advisory remains visible in the logs; the build exits 0 and the measured download budget passes. No warnings were suppressed.

## Size, timings and raw M3 artifacts

| Initial asset | Base gzip B | C3 head gzip B | Delta B |
|---|---:|---:|---:|
| Initial JavaScript | 192,947 | 193,013 | +66 |
| Initial CSS | 5,865 | 5,865 | 0 |
| **Total** | **198,812** | **198,878** | **+66** |

The same working [measure-first-download.cjs](measure-first-download.cjs) uses the initial linked JS/CSS gzip-sum algorithm from tests/e2e/first-download.spec.ts. Node **v24.19.0**, zlib **1.3.2.1-motley-3246f1b**, Vite **6.4.6**, Svelte **5.59.2**, UI plugin **5.1.1**, TypeScript **5.9.3**, and package-lock SHA-256 `ab9403e419e3aa5193e7ed720e02d5499212ed270fba92a5b09aa3d412972046` match the measured base. The package is **66 B ≤ 100 B** larger and remains below 200,000 B gzip. This is the whole-WP comparison to the pinned base.

[base-size.json](base-size.json), [c3-head-size.json](c3-head-size.json) and [c3-size-comparison.json](c3-size-comparison.json) retain exact counts, revision IDs, toolchain hashes and cap checks. Raw HTML, JS/CSS and gzip files are in `size-base-assets/` and `size-c3-head-assets/`. Product asset hashes still match the measurement after smoke.

The simulation timeout stays **10,000 ms**. The slowest new test in the full C3 suite was **419.5208 ms**, so the four-times / round-up-to-10-s / minimum-10-s rule still yields 10,000 ms. All 51 measurements are retained in [c3-full-suite-isolation-timings.json](c3-full-suite-isolation-timings.json). The targeted restored maximum was **114.0058 ms**. No timeout was edited in C3.

E09 keeps the project default **60,000 ms**, as previously clarified. New-head measurements:

| Width px | E09 body ms | Effective timeout ms |
|---|---:|---:|
| 1280 | 2795.0535 | 60,000 |
| 1600 | 2098.2614 | 60,000 |

All six focused choices measured **3 px outline + 3 px offset = 6 px growth** and passed viewport plus every recorded scrolling/clipping ancestor containment. Grown coordinates are CSS pixels ordered **left, top, right, bottom**:

| Width px | Choice | Grown rectangle | Inside viewport / ancestors |
|---|---|---|---|
| 1280 | Accept | 338, 421.546875, 432.4375, 477.546875 | true / true |
| 1280 | Punish | 632.65625, 421.546875, 720.78125, 477.546875 | true / true |
| 1280 | Use | 927.328125, 421.546875, 993.140625, 477.546875 | true / true |
| 1600 | Accept | 378, 471.78125, 483.015625, 528.375 | true / true |
| 1600 | Punish | 763.328125, 471.78125, 860.84375, 528.375 | true / true |
| 1600 | Use | 1148.671875, 471.78125, 1219.703125, 528.375 | true / true |

At 1280×900 the viewport is `(0,0,1280,900)`, DIV client rectangle `(296,0,1264,900)` and BODY client rectangle `(0,0,1280,900)`. At 1600×1000 they are `(0,0,1600,1000)`, `(336,0,1576,1000)` and `(0,0,1600,1000)`. [c3-m3-focus-summary.json](c3-m3-focus-summary.json) preserves every field; `smoke-ae7576a7-e09/` retains raw audits, timing JSON and screenshots.

## Scope, retained history and handoff

Only the one approved test file changed permanently during C3. The authorized scratch production edit was restored before commit. Nothing in core, persistence, data, content, .github, package files, other tests, the shared runner or UI source changed relative to the prior head. All 13 cumulative paths remain in the original allowlist; their committed hashes are verified. Existing source BOM/line endings were preserved, and no blank line was added at EOF.

All earlier logs and released latches remain unchanged. `c3-prior/` retains the passing 87649576 packet, and the earlier bb9676c/C1/RED/Step-0 evidence remains in its existing folders. The old proposal to change End Week to 21 copies remains rejected and unapplied. There was no unexpected C3 test or runner-command failure and no active HOLD.

[c3-pre-push-verification.json](c3-pre-push-verification.json), [GREEN-BLOB-INVENTORY.json](GREEN-BLOB-INVENTORY.json), [final-git-status.txt](final-git-status.txt) and [GREEN-ARTIFACT-CHECK.txt](GREEN-ARTIFACT-CHECK.txt) cover source scope, restoration, exact committed blobs, built assets, common secret-prefix scan and evidence checks. The refreshed [SHA256SUMS.txt](../SHA256SUMS.txt) covers every file in the draft folder except itself and is verified after generation. New text evidence is UTF-8/LF with the owner quotes preserved.

This is ready for **Astra's recheck** and Claude's new-head Tester/evidence refresh. The later §6 docs-branch evidence must name PR #140 and this exact head/tree before G5. No new-head independent review verdict, GitHub CI verdict or merge approval is claimed here. The existing PR was linked to this Builder thread after push; no new PR, PR comment or merge was performed.

The assigned worktree and existing environments are retained for review/evidence transfer. No environment was created or removed. **Storage reclaimed: 0 B.**

# P7-E E2b.2 (NTR tier behaviour, style, Peek cover, gossip, cards, absences, distracted cut, guard bot) — PR #146 verification evidence

- **PR:** https://github.com/tanntran2000/Build-Settlement/pull/146 (`feat/p7e-e2b2-ntr-behaviour` → `main`)
- **Tested head:** `cba2b674e709cfb26cd7ca76d80d25b40fe41375` (fix-1 for the TASK-11 P2)
- **Tested tree:** `a1132ace5cf36de7ed63fcad214ec5ec3c6b8628`
- **Base:** `main` `6183641ebbb7b2d5ee1e166b462cf6eda01eba44` (PR 0 behind, 3 ahead)
- **Commits:**
  - `1db3bf9e`: E2b.2 GREEN on `000cf974`; 19 allowlist paths, +756 / −33.
  - `ff34a58d`: GitHub "update branch" merge of `main` `6183641e` (PR #145, two e2e lines). `git diff 1db3bf9e ff34a58d` equals `git diff 000cf974 6183641e`.
  - `cba2b674`: fix-1, 2 paths, +16 / −2: a unique confrontation card id, plus a save/reload test. `git diff ff34a58d cba2b674` (SHA-256 `1a5343c1…`) is byte-identical to the fix the Orchestrator verified in the cloud.
- **Tester:** Claude (Orchestrator + Tester, cloud). Auxiliary worktree `/home/user/haven-c15`, detached at the head, clean before and after.
- **Builder:** gpt-6.1-sol xhigh on the TUF PC, using the shared runner.
- **Date:** 2026-12-21

## Results at the tested head `cba2b674`

| Check | Result | Source |
|---|---|---|
| 1. `git diff --check origin/main...HEAD` | exit 0 | `tester/gates-1-7-cba2b674.txt` |
| 2. `npm run lint` | exit 0 | same |
| 3. `npm run typecheck` | exit 0 | same |
| 4. `npm run check:architecture` | exit 0 | same |
| 5. `npm run test:architecture` | exit 0, 154 / 154 | same |
| 6. `npm test` | exit 0, 4,635 / 4,635 tests, 210 files | same |
| 7. `npm run build` | exit 0 | same |
| Full `CI=1` smoke (local, cloud container) | **554 passed**, exit 0, 19.2 min | `tester/cloud-smoke-cba2b674.txt`. The only change from the repo config is a Chromium override (`/opt/pw-browsers/chromium`), because the container has revision 1243 and the repo pins `@playwright/test` 1.65.1. See `tester/pw-cloud.config.ts`. |
| Required CI (Quality Gate CI) | success. Run 50699936435 on merge ref `8fd72ed1`: unit 4,635 / 4,635, smoke 554 / 554 (30.8 min). | `ci-quality-gate-50699936435-smoke.txt` |
| claude-review check | success, run 50699936309 | GitHub Actions |
| Scope | the 19 allowlist paths of the E2b.2 Step 0 (`allowlist.json` at `f753efe3`), plus the two PR #145 e2e lines from `main` | `git diff --name-only` |

UTC windows:
- Tester gate log: 2026-12-21T00:57:59Z → 01:00:05Z.
- Smoke: 01:00:05Z → 01:19:20Z.

No gate was re-run.

Builder results at the same head (TUF, shared runner; files in `builder/`):

| Check | Result | Source |
|---|---|---|
| Apply `fix1-card-id.cjs` (SHA-256 `5ba2ad1a…`) | pre and post hashes matched; CRLF kept | `builder/e2b2-fix1-apply.txt` |
| Typecheck, lint | exit 0, exit 0 | `builder/e2b2-fix1-typecheck.txt`, `builder/e2b2-fix1-lint.txt` |
| Focused (7 E2b.2 test files) | 342 / 342 (340 + 2 new) | `builder/e2b2-fix1-focused.txt` |
| Gates 1–7 | all exit 0; unit 4,635 / 4,635 in 210 files | `builder/e2b2-fix1-gates.txt` |
| Full `CI=1` smoke | 554 passed, 24.5 min | `builder/e2b2-fix1-smoke.txt` |
| First download | 208,218 B gzip (cap 250,000 B; GREEN 208,159 B; E2b.1 206,873 B) | `builder/e2b2-fix1-size.txt` |
| Push | `ff34a58d..cba2b674`, fast-forward, no force | `builder/e2b2-fix1-push.txt` |

## Results at the earlier head `ff34a58d`

| Check | Result | Source |
|---|---|---|
| Gates 1–7 (Tester, cloud) | all exit 0; 4,633 unit, 154 architecture | `tester/gates-1-7-ff34a58.txt` |
| Full smoke (Tester, cloud, Chromium override) | 554 passed, 18.5 min | `tester/cloud-smoke-ff34a58.txt` |

Builder at `1db3bf9e`:
- GREEN 340 / 340; gates 7 / 7, with unit 4,633 and architecture 154; smoke 554; first download 208,159 B.
- Raw logs are in the mailbox relay `6e08113f`, under `docs/codex-handoff/carry-over/p7e-e2b2-local/delivery/`.

## Timing (End Week, 100 NPCs on the route; cap: warmed median < 50 ms)

Measured by the Builder at `cba2b674` (`P7E_E2_EXPECT_HEAD`).
- Base: `000cf974` (Correction 17, owner "A đi").
- Inputs: S1, S12 and the bounded behaviour checkpoint B, identical on base and candidate. Input SHA-256: S1 `fe0e784d…`, S12 `dd5e5e1e…`, B `5e6bfc07…`.
- Runs: cold, then 32 warm-ups and 200 samples per checkpoint. The first attempt passed.

| Checkpoint | Base median (GREEN run) | Cold | Median | p95 | Max |
|---|---:|---:|---:|---:|---:|
| S1 | 20.782 | 40.879 | 20.116 | 23.382 | 24.926 |
| S12 | 26.390 | 36.316 | 26.043 | 30.015 | 32.004 |
| B | 24.975 | 25.261 | 24.844 | 27.708 | 31.938 |

- **Quiet check** (run right before timing): round 1, mean 5.4 %, max 12 % (limits 30 / 50, owner "Duyệt ngưỡng 30/50"). See `builder/e2b2-fix1-quiet.txt`.
- **Oracle SHA-256** before and after: `010bb061…70834`, unchanged.
- **Script:** the repo test `packages/simulation/src/__tests__/npc-interaction-simple.test.ts --testNamePattern=across60`, with its fixture helper.
- **Raw per-run results:** `builder/e2b2-fix1-timing.json` and `builder/e2b2-fix1-timing.txt`.
- **Inputs** (each over 0.5 MB) are kept in the mailbox relay `3717670a` and hashed in `builder/SHA256SUMS.txt`.

## Run history

- **Step 0:** `f753efe3` (BEFORE-AFTER, DETERMINISM, LINE-ESTIMATE, allowlist).
- **RED r1:** typecheck failed (a missing tuple `false`; `expectedContext` typing). Fixed in release r2.
- **RED r2:** the `C16_DATA_DIVISOR` accept controls cloned `EXPECTED`. Fixed in r3 (`currentData()`).
- **r3:** the copy step broke under PowerShell. r4 used `cmd` + `git show` + `Get-FileHash`.
- **RED accepted** (`a60d2468`): 84 intended failures, 256 controls. Claude reproduced this in the cloud.
- **GREEN:**
  - The Builder's helper failed to parse (nested template literal), so GREEN went to HOLD.
  - GREEN r1 (`38be4c8d`) fixed the helper and four hand-authored expected values (Ledger secondary +4: 85, 59, 59, 2120), with owner approval.
  - Pushed as `1db3bf9e`. Its tree `0aecea33` equals Claude's cloud GREEN.
- **Update from main:** `ff34a58d`.
- **TASK-11:**
  - Codex found a P2: an older card id `ntr-<week>` suppressed the new confrontation.
  - Claude confirmed it with a save/reload test, which fails on the old code.
  - Fix-1 (`87dbb0ea`) was released under the standing approval.
  - The owner paused it ("Xong Phần này tạm Hold chờ tôi"), then resumed it ("tiep tuc di").
  - It was pushed as `cba2b674`.

## Independent review

| Round | Head | Report | Verdict |
|---|---|---|---|
| Codex Cloud TASK-11 (new PR #146 thread `6b2642a4-2420-83ec-8cd9-8334f1d0612b`) | `ff34a58d` | `docs/codex-handoff/reports/TASK-11.md` at `b7dcede4` (task at `3e1e5ede`); Claude review `reviews/TASK-11.md` at `87dbb0ea` | **VERDICT: FAIL**, 1 P2 (confirmed, fixed by fix-1) |
| Codex Cloud TASK-12 (scheduled fallback while E2b.2 was on HOLD) | none | `docs/codex-handoff/reports/TASK-12.md` at `2028abb9` | **VERDICT: HOLD** (no fix SHA existed yet). Superseded by TASK-13. |
| Codex Cloud TASK-13 (same thread, `codex exec resume --cloud`) | `cba2b674` | `docs/codex-handoff/reports/TASK-13.md` at `368856cc` (task at `0e643ae1`); Claude review `reviews/TASK-13.md` on `docs/codex-handoff` | **VERDICT: PASS**. P2 closed; 0 new findings (4 / 4 checks). |

TASK-13 notes that its cloud executor did not start. It reviewed commit-pinned sources and replayed the affected functions in V8; it did not run Vitest or the full dispatcher. The Tester's full runs above cover that.

## Owner decisions (Tân, verbatim)

- "Duyệt cả 5 theo A" (Correction 16)
- "A đi" (Correction 17, timing base `000cf974`)
- "Duyệt ngưỡng 30/50" (quiet check thresholds)
- "Duyệt gửi RED r2 E2b.2"; "Duyệt gửi RED r3 E2b.2"; "Duyệt gửi RED r4 E2b.2"; "Duyệt gửi GREEN E2b.2"; "Duyệt gửi GREEN r1"
- Standing approval (mailbox v1.6): "Sau này nếu như ko có gì nghiêm trọng cần tôi duyệt thì bạn cứ triển khai với tác vụ kia. Kêu với tác vụ kia cũng vậy" and "Ưu tiên tự động vận hành có lỗi hoặc cần brainstorming quan trọng để tạo tính năng mới thì kêu tôi / Hoặc những lỗi nghiêm trọng cần tôi quyết định"
- "Xong Phần này tạm Hold chờ tôi" (HOLD); "tiep tuc di" (resume)
- "Tôi mở rồi mà ko connect đc. Tạo phiên mới đi" (new TUF session for the launches)
- Relayed from the TUF session: "Duyệt gửi r2 và TASK-10"; "Duyệt gửi RED r3"; "Duyệt gửi RED r4"; "Duyệt gửi GREEN E2b.2"; "Duyệt gửi GREEN r1"; "Đồng ý áp dụng quyền duyệt sẵn"

## Merge

G5 by dot or Tân (merge commit). No merge task goes to Codex Cloud, because the v1.4 executor check fails: Cloud has no GitHub API.

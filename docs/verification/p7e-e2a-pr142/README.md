# P7-E E2a — PR #142 verification evidence

- **PR:** https://github.com/tanntran2000/Build-Settlement/pull/142 (`feat/p7e-e2a-ntr-week` → `main`)
- **Tested head:** `8975226fd3f960b596375a576acec263fcd46045`
- **Tested tree:** `f837c758c9c4b284ebe63e7e1d438ab4d3a4336f`
- **Base:** main `e762c9d0ca3025347f17b38caba02ae9addec0d8`
- **Builder:** Codex gpt-6.1-sol xhigh on T3, TUF PC, thread `14376e81-6f27-458e-85c1-09244c745991` (release runs r1–r4 with the shared runner `haven-run.cjs`); evidence branch `evidence/p7e-e2a-c15-tuf` at `8c213b08`
- **Tester:** Claude (Orchestrator + Tester, cloud), auxiliary worktree detached at the head, clean before and after
- **Date:** 2026-12-18
- **Binding plan:** `docs/superpowers/plans/2026-12-17-p7e-ntr-route.md` on `docs/p7-npc-design`, corrections C10, C11 `08dce552`, C13 `95fa882d`, C14 `738b17a6` + scope note `77594aad`, C15 `d9960503`. Spec v0.9 (E2a); v0.10 long contact is E2b (C12).

## Results at the tested head

| Check | Result | Source |
|---|---|---|
| 1–7 gates, Tester (cloud) | all exit 0; unit 4,532 / 4,532 (209 files); architecture 154 / 154 | `tester/gates-1-7-8975226.txt` (2026-12-18T14:14Z → 14:16Z) |
| 1–7 gates, Builder (TUF) | all exit 0; same totals | `builder/tuf-gates.txt` |
| Full `CI=1 npm run test:smoke`, Builder (TUF, Chromium 1255) | exit 0, **554 passed**, 0 failed, 31.8 min, after quiet r4 (mean 8.8 %, max 13 %) | `builder/tuf-smoke-r2.txt`, `builder/tuf-quiet-r4.txt` |
| Full smoke, required CI | **554 passed** (34.0 min), run 50348077409 | `ci-quality-gate-50348077409-smoke.txt` |
| Full smoke, Tester (cloud, Chromium 1243 override, supplementary) | run 1: 551 passed, 3 failed in `error-log.spec.ts` (port 4174 `net::ERR_HTTP_RESPONSE_CODE_FAILURE`); isolated rerun 11/11; run 2: **554 passed** | `tester/cloud-smoke-*.txt`, `tester/pw-cloud.config.ts` |
| Required CI (Quality Gate CI) | success, run 50348077409; claude-review success, run 50348077398 | GitHub Actions |
| End Week, 100 NPCs on the route (cap: warmed median < 50 ms) | S1 median 22.674 ms (p95 25.512, max 27.543, cold 48.583); S12 median 29.208 ms (p95 31.684, max 34.601, cold 34.670); 32 warm-ups + 200 samples each; quiet r2 mean 9.8 %, max 13 % | `builder/tuf-timing-r2.txt`, raw `builder/c15-timing-tuf-r2.json`; harness `measurePinnedMain` in `fixtures/p7e-e2-path-diff.ts`; input snapshots hashed in `builder/SHA256SUMS.txt` |
| No-route contract | S1/S12 result hashes `3796bd2c…` / `a4e10bbb…` equal on TUF and in the cloud B-A-B run; oracle `p7e-e2-main-baseline.json` SHA-256 `010bb061…0834` before and after | `builder/tuf-timing-r2.txt`, `builder/tuf-oracle-repair-r2.txt` |
| First download (gzip) | 206,426 B < 250,000 B cap; 11 passed | `builder/tuf-size.txt` |
| Scope | 21 changed paths = the approved C15 allowlist; credential-pattern scan of the 21 files: no match | `builder/TUF-REPORT.txt`, `builder/tuf-push.txt` |

## Test-run history (re-runs and why)

- Head `1018fdf` (Builder, owner PC): gates, smoke 554/554, timing (main 39.05 / 42.91 ms). Astra r1 FAIL → C14.
- Head `c193d31` (C14): CI green. Astra r2 FAIL, Codex Cloud TASK-01 cross-check → C15.
- Head `8975226` (C15), Builder on TUF:
  - r1 timing stopped: the oracle was checked out with CRLF (`core.autocrlf=true`). Orchestrator release r2 (tooling fault) restored it from git with LF only.
  - r2 timing and gates passed; smoke failed 2/552 because Chromium 1255 was missing. Release r3, owner: "Cho cài và chạy tiếp".
  - r3 quiet stopped at round 3 (a game was using about 35 % CPU). Owner: "Dừng lượt kiểm tra".
  - r4 quiet passed at round 2; smoke 554/554; size; push. No code, test, threshold or timeout change in any release.
- Tester cloud smoke run 1 had 3 port failures in one file (above); the isolated rerun and full run 2 passed with no change.
- Side effect, not product: `tests/e2e/crafting.spec.ts:139` and `tests/e2e/items.spec.ts:45` write screenshots to hardcoded `C:/Users/Admin/.t3/local-drafts/p6a-prC|p6b-prC` paths (`builder/SCREENSHOT-OUTPUTS.txt`); queued as a separate task.

## Independent review

| Round | Head | Thread / report | Verdict |
|---|---|---|---|
| Astra r1 | `1018fdf` | mcp:b74c21c1-aa8a-494d-bc0c-2ad6d8c5d3ee | FAIL — 4 P2 + 1 P3 → C14 |
| Astra r2 | `c193d31` | mcp:f17ad0c4-d7d9-4c34-9e73-76047c5e508c | FAIL — 2 P2 → C15 |
| Codex Cloud TASK-01 (cross-check) | `c193d31` | `docs/codex-handoff/reports/TASK-01.md`; Claude review `reviews/TASK-01.md` at `d802e37` | both P2 reproduced; 1 P3 (raw direct callers, not player-facing) |
| Codex Cloud TASK-05 | `8975226` | `docs/codex-handoff/reports/TASK-05.md` at `bfb864a5` (task at `792045e4`); Claude review `reviews/TASK-05.md` at `629884ba` | **VERDICT: PASS**; 0 new findings; TASK-01 P3 carried forward, nonblocking |

## Owner decisions (Tân, verbatim)

- "Duyệt cả 5 theo A (Recommended)" (C11)
- "Sửa ở đầu E2, E1 gửi merge (Recommended)" (C10)
- "Thêm 'tiếp xúc lâu' vào E2b (Recommended)"; "Duyệt v0.10 (Recommended)" (C12, E2b)
- "Thêm file 14, sửa 2 kỳ vọng (Recommended)" (C13)
- "Sửa cả 5, Astra lần 2 (Recommended)" (C14)
- "Sửa cả 2, Astra lần 3 (Recommended)" (C15)
- Process: "Tắt game, chạy lần 3 (Recommended)"; "Chạy riêng 5 lần (Recommended)"; "Để tôi chuyển T3 qua máy TUF để làm mạnh hơn"; "Duyệt tạo worktree thứ hai, tiếp tục theo brief."; "Cho cài và chạy tiếp"; "Dừng lượt kiểm tra"; "hiện tại đã để máy trống giờ bắt đầu làm tiếp đi"
- Reviewer: "bỏ astra ở T3 đi cho thay vào đó giao trực tiếp trên cloud"

## Merge

Not for merge until G5: dot or Tân (or Codex Cloud on a `merge` task, once PR #143 is on `main`).

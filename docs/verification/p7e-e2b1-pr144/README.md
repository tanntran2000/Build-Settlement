# P7-E E2b.1 (NTR long contact) — PR #144 verification evidence

- **PR:** https://github.com/tanntran2000/Build-Settlement/pull/144 (`feat/p7e-e2b1-long-contact` → `main`)
- **Tested head:** `bbcdcf3e203af1c5c77bb33fd4280da0b1bc7bb1`
- **Tested tree:** `e1f88dd5cac803419677d8053b2a1fe8b623f72b`
- **Base:** `main` `d1265edd102df4185ddf4a36d9517952ca05f367`. `main` is now `76c5435a` (PR #143, `AGENTS.md` only); the PR is 4 behind, 2 ahead. The PR CI ran on the merge ref.
- **Commits:**
  - `5024b400`: GREEN, 7 paths.
  - `bbcdcf3e`: one test line, D001 reads through `unknown`.
- **Tester:** Claude (Orchestrator + Tester, cloud). Auxiliary worktree `/home/user/haven-c15` detached at the head, clean before and after.
- **Builder:** gpt-6.1-sol xhigh on the TUF PC, shared runner (`haven-run.cjs` at `c48da6f3`).
- **Date:** 2026-12-19

## Results at the tested head

| Check | Result | Source |
|---|---|---|
| 1. `git diff --check origin/main...HEAD` | exit 0 | `tester/gates-1-7-bbcdcf3.txt` |
| 2. `npm run lint` | exit 0 | same |
| 3. `npm run typecheck` | exit 0 | same |
| 4. `npm run check:architecture` | exit 0 | same |
| 5. `npm run test:architecture` | exit 0, 154 / 154 | same |
| 6. `npm test` | exit 0, 4,561 / 4,561 tests, 209 files | same |
| 7. `npm run build` | exit 0 | same |
| Gates 1–7 (Builder, TUF) | all exit 0, 4,561 unit, 154 architecture | `builder/e2b1-gates-r5.txt` |
| Full `CI=1 npm run test:smoke` (local, TUF) | **554 passed**, exit 0, 35.2 min | `builder/e2b1-smoke-r5.txt` |
| Full smoke (cloud, supplementary) | 554 passed, exit 0, 18.3 min (03:39–03:57Z) | `tester/cloud-smoke-supplementary-bbcdcf3.txt` (Chromium override, not §6 evidence); attempt 1 without override stopped at browser launch: `tester/cloud-smoke-attempt1-bbcdcf3.txt` |
| Focused GREEN (2 files) | 197 / 197 | `builder/e2b1-green-r5.txt` (run before the D001 commit; the full suite at the head covers both files) |
| First download | 206,873 B gzip (cap 250,000 B; E2a 206,426 B); 11 / 11 checks | `builder/e2b1-size-r5.txt` |
| Required CI (Quality Gate CI) | success, run 50435797798: unit 4,561 / 4,561, smoke 554 / 554 (25.9 min) | `ci-quality-gate-50435797798-smoke.txt` |
| claude-review check | success, run 50435797791 | GitHub Actions |
| Scope | exactly the 7 paths of Correction 16 (E2b.1) | `git diff --name-only d1265edd bbcdcf3e` |

Tester gate log UTC window: see the header and the per-gate times in `tester/gates-1-7-bbcdcf3.txt`. No re-run of any gate.

## Timing (End Week, 100 NPCs on the route; cap: warmed median < 50 ms)

| Checkpoint | Cold | Median | p95 | Max |
|---|---:|---:|---:|---:|
| S1 | 54.216 | 26.122 | 29.232 | 32.592 |
| S12 | 30.356 | 31.041 | 34.730 | 38.804 |

- 32 warm-ups and 200 samples per checkpoint; first attempt passed.
- The quiet check ran right before timing, round 1: mean 11 %, max 14 % (limits 30/50, owner "Duyệt ngưỡng 30/50").
- Result SHA-256 S1 `3796bd2c…a567e` and S12 `09f12c50…09c95` are equal to the r4 run on the GREEN commit `5024b400`.
- Script: the repo test `packages/simulation/src/__tests__/npc-interaction-simple.test.ts --testNamePattern=across60` with its fixture helper. Both are unchanged in this PR; copies are kept at `9fa8e026` under `delivery/measurement/`.
- Raw per-run results: `builder/e2b1-timing-r5.json` and `builder/e2b1-timing-r5.txt`. Inputs are hashed in `builder/SHA256SUMS.txt`.

## Run history (Builder, TUF)

- RED (relay `27f87091`): 197 tests; 37 intended failures, 160 controls. Claude reproduced this in the cloud.
- GREEN r1: editor anchor not unique → r2.
- r2: GREEN 197/197, commit `5024b400`; the oracle checked out with CRLF → r3.
- r3: the repair was wrapped in a `.ps1` file, blocked by the execution policy → r4.
- r4: oracle repaired; quiet and timing passed; gate 3 failed with TS2352 on the accepted RED line 472 → r5.
- r5: one test line (D001 through `unknown`, SHA-pinned editor `typefix-r5.cjs`), then quiet, timing, gates, smoke, size and push all passed.
  - The Builder then stopped at an extra archive whitespace check of its own, not in the brief, so `evidence/p7e-e2b1-tuf` was not pushed.
  - The full delivery (66 files) is in git at `docs/codex-handoff` `9fa8e026`, `carry-over/p7e-e2b1-local/`. That is the Builder's raw evidence; key logs are copied to `builder/` here.

## Independent review

| Round | Head | Report | Verdict |
|---|---|---|---|
| Codex Cloud TASK-08 (new thread `6b25ff51-b1d0-83ec-9e66-0bd3b409f133`) | `bbcdcf3e` | `docs/codex-handoff/reports/TASK-08.md` at `30413a97` (task at `f4a7029b`); Claude review `reviews/TASK-08.md` at `aed99113` | **VERDICT: PASS**, 0 findings (8/8 checks) |

## Owner decisions (Tân, 2026-12-19, verbatim)

- "Duyệt cả 5 theo A" (Correction 16 at `9e870f8b`: E2b Step 0 decisions, split into E2b.1 and E2b.2)
- "Duyệt ngưỡng 30/50" (quiet check thresholds, shared runner `c48da6f3`)
- "Duyệt gửi r5" (release r5, including the one-line test edit after RED)
- Relayed from the TUF session: "Duyệt gửi E2b Step 0"; "Duyệt gửi E2b.1"; "Duyệt gửi GREEN"; "Duyệt gửi r2"; "Duyệt gửi r4"; "Duyệt gửi TASK-08"

## Merge

G5 by dot or Tân (merge commit). No merge task goes to Codex Cloud, because the v1.4 executor check fails: Cloud has no GitHub API.

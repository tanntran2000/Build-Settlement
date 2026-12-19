# P7-E E2b.1 (NTR long contact) — PR #144 verification evidence

- **PR:** https://github.com/tanntran2000/Build-Settlement/pull/144 (`feat/p7e-e2b1-long-contact` → `main`)
- **Tested head:** `055042c113aaed3fa5ed33a409dda91c1851e0d3` (GitHub "update branch" merge of `main` `76c5435a` into `bbcdcf3e`; owner "Cập nhật từ main")
- **Tested tree:** `3874891e8cffe9586fbbb1c42a69490280edc64f`
- **Base:** `main` `76c5435a219c9c5e749d5a44d72e3acd5c797745` (PR 0 behind, 3 ahead). Diff vs `main`: exactly the 7 E2b.1 paths, byte-identical to `git diff d1265edd bbcdcf3e`; diff vs `bbcdcf3e`: `AGENTS.md` only, byte-identical to `git diff d1265edd 76c5435a`.
- **Commits:** `5024b400` (GREEN, 7 paths); `bbcdcf3e` (one test line, D001 reads through `unknown`); `055042c1` (update from `main`).
- **Tester:** Claude (Orchestrator + Tester, cloud); auxiliary worktree `/home/user/haven-c15` detached at the head, clean before and after (see the smoke note).
- **Builder:** gpt-6.1-sol xhigh on the TUF PC, shared runner (`haven-run.cjs` at `c48da6f3`), at `bbcdcf3e`.
- **Date:** 2026-12-19

## Results at the tested head `055042c1`

| Check | Result | Source |
|---|---|---|
| 1. `git diff --check origin/main...HEAD` | exit 0 | `tester/gates-1-7-055042c.txt` |
| 2. `npm run lint` | exit 0 | same |
| 3. `npm run typecheck` | exit 0 | same |
| 4. `npm run check:architecture` | exit 0 | same |
| 5. `npm run test:architecture` | exit 0, 154 / 154 | same |
| 6. `npm test` | exit 0, 4,561 / 4,561 tests, 209 files | same |
| 7. `npm run build` | exit 0 | same |
| Full `CI=1` smoke (local, cloud container) | **554 passed**, exit 0, 16.8 min | `tester/cloud-smoke-055042c.txt`. Chromium override `/opt/pw-browsers/chromium`: the container has revision 1243 and the repo pins `@playwright/test` 1.65.1; everything else is the repo config (`pw-cloud.config.ts` as in `p7e-e2a-pr142/tester/`). |
| Required CI (Quality Gate CI) | success, run 50440942173 on merge ref `6bb3aa10`: unit 4,561 / 4,561, smoke 554 / 554 (32.2 min) | `ci-quality-gate-50440942173-smoke.txt` |
| claude-review check | success, run 50440942188 | GitHub Actions |
| Scope | exactly the 7 paths of Correction 16 (E2b.1) | `git diff --name-only 76c5435a 055042c1` |

Tester gate log UTC window: 2026-12-19T04:02:27Z → 04:04:12Z; smoke from 04:04:17Z to 04:21:09Z. No re-run of any gate.

## Results at the earlier head `bbcdcf3e` (same 7 code paths)

| Check | Result | Source |
|---|---|---|
| Gates 1–7 (Tester, cloud) | all exit 0; 4,561 unit, 154 architecture | `tester/gates-1-7-bbcdcf3.txt` |
| Gates 1–7 (Builder, TUF) | all exit 0 | `builder/e2b1-gates-r5.txt` |
| Full `CI=1` smoke (Builder, TUF) | 554 passed, 35.2 min | `builder/e2b1-smoke-r5.txt` |
| Full smoke (Tester, cloud, Chromium override) | 554 passed, 18.3 min | `tester/cloud-smoke-supplementary-bbcdcf3.txt`; attempt 1 without the override stopped at browser launch: `tester/cloud-smoke-attempt1-bbcdcf3.txt` |
| Focused GREEN (2 files) | 197 / 197 | `builder/e2b1-green-r5.txt` (before the D001 commit) |
| First download | 206,873 B gzip (cap 250,000 B; E2a 206,426 B); 11 / 11 checks | `builder/e2b1-size-r5.txt` |
| Required CI | success, run 50435797798: unit 4,561, smoke 554 / 554 | `ci-quality-gate-50435797798-smoke.txt` |

Smoke note: each cloud smoke run left one untracked folder `C:/` (43 files) written by e2e specs that hard-code a Windows evidence path under `C:/Users/Admin/.t3/local-drafts/` (pre-existing, not in this PR). The Tester removed only that run's folder; the logs record it.

## Timing (End Week, 100 NPCs on the route; cap: warmed median < 50 ms)

Measured by the Builder at `bbcdcf3e` (`P7E_E2_EXPECT_HEAD`); `055042c1` adds only `AGENTS.md`, so no code on the timed path changed.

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
| Codex Cloud TASK-09 (same thread, `codex exec resume --cloud`) | `055042c1` | `docs/codex-handoff/reports/TASK-09.md` at `77056601` (task at `e986d39d`); Claude review `reviews/TASK-09.md` at `76bc49f1` | **VERDICT: PASS**, 0 findings (3/3 checks: clean merge, no interaction, TASK-08 conclusions carry forward) |

## Owner decisions (Tân, 2026-12-19, verbatim)

- "Duyệt cả 5 theo A" (Correction 16 at `9e870f8b`: E2b Step 0 decisions, split into E2b.1 and E2b.2)
- "Duyệt ngưỡng 30/50" (quiet check thresholds, shared runner `c48da6f3`)
- "Duyệt gửi r5" (release r5, including the one-line test edit after RED)
- "Cập nhật từ main" (update PR #144 from `main` before G5)
- Relayed from the TUF session: "Duyệt gửi E2b Step 0"; "Duyệt gửi E2b.1"; "Duyệt gửi GREEN"; "Duyệt gửi r2"; "Duyệt gửi r4"; "Duyệt gửi TASK-08"; "Duyệt gửi TASK-09"

## Merge

G5 by dot or Tân (merge commit). No merge task goes to Codex Cloud, because the v1.4 executor check fails: Cloud has no GitHub API.

# P7-E E3b (NTR consent terms, Corrupted refusal, body record, Brothel date) — PR #149 verification evidence

- **PR:** https://github.com/tanntran2000/Build-Settlement/pull/149 (`feat/p7e-e3b-ntr-consent-body` → `main`)
- **Tested head:** `349a776e90b6136dc47260a60622b38cb4d74518`
- **Tested tree:** `df062e6d5118213d96fb3c999c4e23c7f9d64862`
- **Base:** `main` `2fdff2207835a671d79148fab1f1e50530054825`, the E3a #148 merge. The PR is 0 behind and 1 ahead. The diff is the 15 E3b allowlist paths, +365 / −27.
- **Tester:** Claude (Orchestrator + Tester, cloud). Auxiliary worktree `/home/user/haven-c15`, detached at the head, clean before and after.
- **Builder:** gpt-6.1-sol xhigh on the TUF PC, shared runner.
- **Date:** 2026-12-21

## Results at the tested head `349a776e`

| Check | Result | Source |
|---|---|---|
| 1. `git diff --check origin/main...HEAD` | exit 0 | `tester/gates-1-7-349a776e.txt` |
| 2. `npm run lint` | exit 0 | same |
| 3. `npm run typecheck` | exit 0 | same |
| 4. `npm run check:architecture` | exit 0 | same |
| 5. `npm run test:architecture` | exit 0, 154 / 154 | same |
| 6. `npm test` | exit 0, 4,794 / 4,794 tests | same |
| 7. `npm run build` | exit 0 | same |
| Full `CI=1` smoke (local, cloud container) | **554 passed**, exit 0, 18.7 min | `tester/cloud-smoke-349a776e.txt`. The only change from the repo config is a Chromium override (`/opt/pw-browsers/chromium`): the container has revision 1243, and the repo pins `@playwright/test` 1.65.1. See `tester/pw-cloud.config.ts`. |
| Required CI (Quality Gate CI) | success, run 50745596440 on merge ref `a7632101`: unit 4,794 / 4,794 (212 files), smoke 554 / 554 (17.7 min) | `ci-quality-gate-50745596440-smoke.txt` |
| claude-review check | success ("No issues found") | GitHub Actions |
| Scope | exactly the 15-path E3b allowlist, inside the Correction 18 union of 24 paths | `git diff --name-only 2fdff220 349a776e` |

Tester UTC windows:
- gate log: 2026-12-21T06:25:17Z → 06:27:02Z;
- smoke: 06:27:02Z → 06:45:49Z.

No gate was re-run. All eight test files at the head match the frozen RED hashes (LF-normalised SHA-256), so no test was edited after RED.

Builder results at the same head (TUF, shared runner; files in `builder/`):

| Check | Result | Source |
|---|---|---|
| Step 0 check | 15 paths, about 650 lines, no owner decision needed | `builder/STEP0-CHECK.md` |
| Oracle EOL repair (r1, the r4 method) | `w/lf`, SHA-256 `010bb061…` | `builder/e3b-oracle-repair.txt` |
| RED (accepted) | 306 tests: 58 intended failures, 248 controls; baseline 236 / 236; typecheck 0, lint 0. Claude reproduced 306 / 58 / 248 in the cloud. | `builder/RED-REPORT.md`, `builder/e3b-red.txt` |
| GREEN | focused 306 / 306; typecheck 0, lint 0 | `builder/e3b-green.txt` |
| Gates 1–7 | all exit 0; unit 4,794 / 4,794 in 212 files; architecture 154 | `builder/e3b-gates.txt` |
| Full `CI=1` smoke | 554 / 554, 25.3 min | `builder/e3b-smoke.txt` |
| First download | 209,620 B gzip (cap 250,000 B; E3a 209,134 B) | `builder/e3b-size.txt` |
| Push | new branch, no force; the remote equals the tested HEAD | `builder/e3b-push.txt` |

## Timing (End Week, 100 NPCs on the route; cap: warmed median < 50 ms)

- **Base:** `2fdff220` (Correction 18).
- **Inputs:** S1, S12 and B are identical on both sides (hashed in `builder/SHA256SUMS.txt`).
- **Method:** cold run, then 32 warm-ups and 200 samples. The first attempt passed. Each transition ran once.

| Checkpoint | Base median | Candidate cold | Candidate median | p95 | Max |
|---|---:|---:|---:|---:|---:|
| S1 | 20.990 | 45.745 | 21.545 | 24.033 | 27.283 |
| S12 | 27.050 | 39.130 | 28.862 | 34.993 | 39.488 |
| B | 25.709 | 31.555 | 25.740 | 28.555 | 29.660 |

- **Quiet:** base round 1 (mean 7.0 %, max 19 %); candidate round 1 (mean 6.0 %, max 15 %).
- **Results:** the S1, S12 and B result hashes are identical on base and candidate. The oracle SHA-256 `010bb061…70834` is unchanged.
- **Raw data:**
  - `builder/e3b-timing-base.json`, `builder/e3b-timing.json` and `builder/TIMING.md`;
  - the runner logs;
  - the six input files, kept in relay `26f9d7fd`.

## Run history

- Step 0 check plus RED brief `9724030a`. Setup HOLD `684a29fa`: the oracle repair was missing its first command.
- r1 `99bf20eb` (exact r4 method). RED accepted at `b96fe41b`.
- GREEN `c4075ac3`, then delivery `26f9d7fd`: every step passed on the first attempt.

## Independent review

| Round | Head | Report | Verdict |
|---|---|---|---|
| Codex Cloud TASK-15. Two runs: the TUF (2) launch in the new PR #149 thread `6b28cb47-1d04-83ec-9096-e027154930a3` (exit 0, PASS, did not overwrite), plus the committed report from a run marked "direct owner request in Codex" | `349a776e` | `docs/codex-handoff/reports/TASK-15.md` at `bdde1276` (task at `ac405537`); Claude review `reviews/TASK-15.md` at `a7a6e657` | **VERDICT: PASS**, no findings. The TASK-14 P3 is closed by `E3B_RELOAD_PLEAS`. |

TASK-15's own full unit run under load saw three existing timeouts (U011, R2-3, guard seed 1). All three passed on a serial rerun, at both the base and the head. The Tester (4,794 / 4,794), the Builder (4,794 / 4,794) and the required CI all ran the full suite green at this head.

## Owner decisions (Tân, verbatim)

- "Duyệt plan, giao E1 (Recommended)" (plan approval)
- "tiếp tục làm và xây đi" (start E3)
- "Duyệt theo A" (Correction 18: scope, routes, timing base, E3a/E3b split)
- Standing approval: "Sau này nếu như ko có gì nghiêm trọng cần tôi duyệt thì bạn cứ triển khai với tác vụ kia. Kêu với tác vụ kia cũng vậy" (the oracle repair release r1, GREEN, the review launch)

## Merge

G5 by dot or Tân, as a merge commit (ruleset "Protect Main"). No merge task goes to Codex Cloud.

# P7-E E3a (NTR player commands and let go) — PR #148 verification evidence

- **PR:** https://github.com/tanntran2000/Build-Settlement/pull/148 (`feat/p7e-e3a-ntr-commands` → `main`)
- **Tested head:** `32946978d08775abaab7c7f78ecbf21d258c4e71`
- **Tested tree:** `94f8968bf71bfd3d7ce5ca95e748078d98d964fa`
- **Base:** `main` `618a0e9372e9496bcb6b5d7858adf40031d12794` (PR 0 behind, 1 ahead). Diff: the 18 E3a allowlist paths, +585 / −18.
- **Tester:** Claude (Orchestrator + Tester, cloud). Auxiliary worktree `/home/user/haven-c15`, detached at the head, clean before and after.
- **Builder:** gpt-6.1-sol xhigh on the TUF PC, shared runner.
- **Date:** 2026-12-21

## Results at the tested head `32946978`

| Check | Result | Source |
|---|---|---|
| 1. `git diff --check origin/main...HEAD` | exit 0 | `tester/gates-1-7-32946978.txt` |
| 2. `npm run lint` | exit 0 | same |
| 3. `npm run typecheck` | exit 0 | same |
| 4. `npm run check:architecture` | exit 0 | same |
| 5. `npm run test:architecture` | exit 0, 154 / 154 | same |
| 6. `npm test` | exit 0, 4,724 / 4,724 tests | same |
| 7. `npm run build` | exit 0 | same |
| Full `CI=1` smoke (local, cloud container) | **554 passed**, exit 0, 18.3 min | `tester/cloud-smoke-32946978.txt`. Chromium override only: `/opt/pw-browsers/chromium`, because the container has revision 1243 and the repo pins `@playwright/test` 1.65.1. See `tester/pw-cloud.config.ts`. |
| Required CI (Quality Gate CI) | success, run 50731955344 on merge ref `01f10156`: unit 4,724 / 4,724 (212 files), smoke 554 / 554 (17.7 min) | `ci-quality-gate-50731955344-smoke.txt` |
| claude-review check | success ("No issues found") | GitHub Actions |
| Scope | exactly the 18-path E3a allowlist, inside the Correction 18 24-path union | `git diff --name-only 618a0e93 32946978` |

Tester UTC windows:
- gate log: 2026-12-21T04:39:50Z → 04:41:39Z;
- smoke: 04:41:39Z → 04:59:58Z.

No gate was re-run.

Builder results at the same head (TUF, shared runner; files in `builder/`):

| Check | Result | Source |
|---|---|---|
| RED (accepted) | 137 tests: 91 intended failures, 46 controls; typecheck 0, lint 0. Claude reproduced 137 / 91 / 46 in the cloud. | `builder/RED-REPORT.md`, `builder/e3a-red-final.txt` |
| GREEN r1 (SELL fixture input fix) | focused 137 / 137; typecheck 0, lint 0 | `builder/e3a-testfix-r1.txt`, `builder/e3a-green-r1.txt` |
| Gates 1–7 | all exit 0; unit 4,724 / 4,724 in 212 files; architecture 154 | `builder/e3a-gates.txt` |
| Full `CI=1` smoke | 554 / 554, 25.7 min | `builder/e3a-smoke.txt` |
| First download | 209,134 B gzip (cap 250,000 B; E2b.2 208,218 B) | `builder/e3a-size.txt` |
| Push | new branch, no force; remote equals the tested HEAD | `builder/e3a-push.txt` |

## Timing (End Week, 100 NPCs on the route; cap: warmed median < 50 ms)

Base `618a0e93` (Correction 18 item 3). The S1, S12 and B input bytes are identical on base and candidate, and are hashed in `builder/SHA256SUMS.txt`. Each run: cold, then 32 warm-ups and 200 samples. The first attempt passed.

| Checkpoint | Base median | Candidate cold | Candidate median | p95 | Max |
|---|---:|---:|---:|---:|---:|
| S1 | 20.736 | 40.891 | 20.231 | 22.431 | 24.652 |
| S12 | 25.996 | 34.801 | 26.197 | 29.696 | 32.392 |
| B | 25.016 | 24.565 | 24.460 | 27.350 | 28.155 |

- **Quiet runs:**
  - base: round 1, mean 4.8 %, max 8 %;
  - candidate: round 1, mean 2.4 %, max 8 % (limits 30 / 50).
- **Result hashes:** S1 and S12 match the base. B differs only through the approved let-go filters.
- **Oracle:** SHA-256 `010bb061…70834`, unchanged.
- **Raw data:** `builder/e3a-timing-base.json`, `builder/e3a-timing.json`, `builder/TIMING.md`, and the runner logs `builder/e3a-timing-base.txt` and `builder/e3a-timing.txt`.
- **Inputs:** the six input files (over 0.5 MB each) are kept in the mailbox relay `9f041849`.

## Run history

- **Step 0** (`ef814393`) → Correction 18 (`50ff8de5`): split into E3a and E3b. Owner: "Duyệt theo A".
- **RED** (`03aae81e`) accepted.
- **GREEN** (`7b76add0`): 136 / 137.
  - The fixture had no Slave Market, so `SELL_NPC` returned `NO_BUILDING`.
  - r1 (`41862c03`) built one first, with no assertion change.
- **r1 timing:** stopped on EOL-only git status after the base/candidate switch (`59edc114`).
  - r2 (`7f040433`) cleared the status.
  - It then re-ran a one-time transition by mistake (the Orchestrator's error). This was an AGENTS §4 HOLD (`1d058fc5`).
  - Owner: "Duyệt gửi r3".
  - r3 (`bf8bd434`): candidate timing, gates, smoke and push all passed (`9f041849`).

## Independent review

| Round | Head | Report | Verdict |
|---|---|---|---|
| Codex Cloud TASK-14 (new PR #148 thread `6b28b285-c568-83ec-987a-79e3f56ee0b2`) | `32946978` | `docs/codex-handoff/reports/TASK-14.md` at `aebe38d4` (task at `224d3768`); Claude review `reviews/TASK-14.md` at `b0beeeda` | **VERDICT: PASS**, 0 P1/P2. 1 P3 (the reload test leaves `pleas` at 0) is carried to the E3b RED as one added case. |

## Owner decisions (Tân, verbatim)

- "Duyệt plan, giao E1 (Recommended)" (plan approval)
- "Duyệt v0.6 (Recommended)" (Peek, Correction 1)
- "tiếp tục làm và xây đi" (start E3)
- "Duyệt theo A" (Correction 18: scope, routes, timing base, E3a/E3b split, housekeeping)
- "Duyệt gửi r3" (after the AGENTS §4 HOLD)
- Standing approval: "Sau này nếu như ko có gì nghiêm trọng cần tôi duyệt thì bạn cứ triển khai với tác vụ kia. Kêu với tác vụ kia cũng vậy" (r1 and r2 test-input and EOL releases, the review launch)
- "Ngoài ra để chế độ tự động theo dõi và báo cáo cho tôi đi sao lại để tôi hỏi và nhắc????" (auto-watch from now on)

## Merge

G5 by dot or Tân, as a merge commit; the ruleset "Protect Main" allows merge commits only. No merge task goes to Codex Cloud, because it has no GitHub API.

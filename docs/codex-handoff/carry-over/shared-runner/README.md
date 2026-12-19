# Shared Builder runner (carried over from Admin-PC for the TUF Builder)

Owner decisions (verbatim): "Duyệt A + B" (2026-12-03, one shared runner for every WP; Builders never write ad-hoc wrappers); "Đưa runner lên git" (2026-12-18, so the TUF Builder can run E2a C15).

## Files

| Path here | Original path (Admin-PC) | Use |
|---|---|---|
| `haven-run.cjs` | `C:/Users/Admin/.t3/local-drafts/_shared/haven-run.cjs` | the runner (current) |
| `haven-run.selftest.cjs` | `C:/Users/Admin/.t3/local-drafts/_shared/haven-run.selftest.cjs` | self-test for the current runner |
| `haven-run-before-red.cjs`, `haven-run.selftest-before-red.cjs` | same folder | older version kept for history (before the `red:` kind); do not use |
| `configs/p7e-e2a/p7e-e2-run.json` | `C:/Users/Admin/.t3/local-drafts/p7e-e2/p7e-e2-run.json` | E2a config used by C14 and C15 (21-path allowlist inline) |

No file references credentials or tokens; none were left out for that reason. The runner only needs Node (built-ins only, no npm packages), git, npm and Windows PowerShell (the `quiet` kind uses `Get-CimInstance` and .NET listener APIs, so it is Windows-only).

## Self-test

```
node haven-run.selftest.cjs <empty scratch dir>
```
Builds a throwaway git repo with a local bare remote and checks every kind; exit 0 = all cases pass.

## Usage

`node haven-run.cjs <config.json> <kind>[:<label>] [args]` — kinds `run`, `red`, `commit`, `quiet`, `gates`, `smoke`, `push` (see the header comment in `haven-run.cjs`). Every log is `<delivery>/<label>.txt`; a failure writes `<delivery>/HOLD.txt` and nothing runs until it is removed by an explicit Orchestrator/owner release; an existing label is never overwritten (use a new label for a rerun).

## Machine-specific config keys (change these on TUF)

| Key | Admin-PC value | Note |
|---|---|---|
| `worktree` | `C:/Users/Admin/.t3/worktrees/Build-Settlement/qa-g6-closeout-01` | TUF checkout of `feat/p7e-e2a-ntr-week` at `8975226` (fetch `wip/p7e-e2a-c15-8975226` or the commit) |
| `delivery` | `C:/Users/Admin/.t3/local-drafts/p7e-e2/delivery/runner` | a fresh, empty folder on TUF (no HOLD.txt; the Admin-PC HOLD/state is not carried) |
| `quietRounds`, `quietIntervalSec` | 12, 300 | keep |
| `base`, `branch`, `allowlist` | `e762c9d0…`, `feat/p7e-e2a-ntr-week`, 21 paths | not machine-specific; keep |

Node/npm come from PATH (no path keys). `tested-head.json` is written by `commit`; for a head committed elsewhere (8975226 was committed on Admin-PC), the brief must say how `tested-head.json` is created on TUF (for example write `{head, tree, base, branch}` for 8975226 by hand and verify with `git rev-parse`), because `gates`/`smoke`/`push` require it.

## Timing (C15 HOLD)

The 50 ms End Week budget is the repo test `packages/simulation/src/__tests__/npc-interaction-simple.test.ts` (`--testNamePattern=across60`, assertion near line 396), run as
`run:<label> -- npm test -- packages/simulation/src/__tests__/npc-interaction-simple.test.ts --testNamePattern=across60 --reporter=json --outputFile=<delivery>/<file>.json`
with the measurement environment variables `P7E_E2_MEASURE_CANDIDATE` and `P7E_E2_EXPECT_HEAD` set by the Builder for that run only (see the test source for the exact values it reads). The pinned main baseline (S12 median 42.90865 ms) is `main-timing-r2.json` on Admin-PC; it is not carried. Run `quiet` first.

## Quiet thresholds (owner 2026-12-19)

Owner decisions (verbatim, relayed from the TUF session and confirmed here): "sao phải đo máy và quy định dưới 10% máy TUF tôi mới up ram lên 32gb xong thì để nó chạy thoải mái đi", "Nới ngưỡng", then "Duyệt ngưỡng 30/50".

- The thresholds are config keys `quietMeanMax` and `quietPeakMax`; their defaults stay 10 and 15, so old configs behave as before. A value outside (0, 100] is a HOLD.
- Policy for TUF releases after E2b.1 r4 (r4 keeps 10/15):
  - set `"quietMeanMax": 30, "quietPeakMax": 50` in the run config;
  - run `quiet` only right before the timing step; gates and smoke run without it;
  - a timing failure gets one rerun under a new label when the machine is lighter; a second failure is a HOLD to the owner.
- Checked in the cloud on 2026-12-19: `haven-run.selftest.cjs` ALL PASS (exit 0); with stubbed samples 20/37/25/24/24 (mean 26.0, max 37, the r3 load) the default config fails, the 30/50 config passes, and `quietMeanMax: 0` is a HOLD.

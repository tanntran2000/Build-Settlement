# P7-D PR D2 (#132): verification evidence

- **PR:** https://github.com/tanntran2000/Build-Settlement/pull/132
- **Branch:** `feat/p7d-d2-intents-bonds`, four commits:
  - `8a1074c` feat(simulation): npc weekly drives and intents
  - `71937da` feat(simulation): npc bonds week
  - `e3766f9` fix(simulation): own npc drive records and order report ids; Astra r1
  - `1b89374` fix(simulation): clone each npc separately in end week and notices; Astra r2
- **Head:** `1b8937452382ab28d7166ec3144a0761be33b111`, tree `b7ae273b11eb712e7f8d77ce9c0eb75276fdf00f`
- **Base:** `main` `e74dc8f7f7536ffe18bacd183664d4e6b359028c`, tree `eb22728923ca732157586b8293f89ea8c009100a` (merge base = current `origin/main`; branch is up to date)
- **Diff:** 25 files, +808/−58, all inside the D2 allowlist (Correction 17's 24 paths + `mansion-week.test.ts` from Correction 19)
- **Plan:** `docs/superpowers/plans/2026-12-12-p7d-intents-bonds.md` on `docs/p7-npc-design`, G1 `dab4006`; D2 Corrections 17–22, latest `e8cb3f1`
- **Spec:** `docs/superpowers/specs/2026-12-12-p7d-intents-bonds-design.md` (`4881a19`)
- **Tester:** Claude (Orchestrator/Tester). **Date:** 2026-12-13.

## Result at the exact head (Claude, Tester)

Gates: `claude-tester/gates-ci-1b89374.txt`, runner `claude-tester/run-gates-ci-utc.sh` (exports `CI=1` before the smoke). UTC 2026-12-13T15:20:53Z–16:13:23Z, clean status at start.

| Gate | Exit | Seconds | Result |
|---|---:|---:|---|
| `git diff --check origin/main...HEAD` | 0 | 0 | PASS |
| `npm run lint` | 0 | 22 | PASS |
| `npm run typecheck` | 0 | 67 | PASS |
| `npm run check:architecture` | 0 | 12 | PASS |
| `npm run test:architecture` | 0 | 57 | 154/154 |
| `npm test` | 0 | 148 | 3,995/3,995 (195 files) |
| `npm run build` | 0 | 40 | PASS |
| `CI=1 npm run test:smoke` | 0 | 2,803 | **506/506 (46.5 min)** |

No re-run.

**Required CI (`quality-gate`):** run [49126730730](https://github.com/tanntran2000/Build-Settlement/actions/runs/49126730730) at `1b89374`: success (15:17:20Z–15:42:17Z). The repo is private on the free plan, so branch protection is not enforced; the merger checks by hand that CI is green at this exact head and the branch is up to date with `main`.

Earlier Claude Tester runs: `71937da` passed gates 1–7 and smoke 506/506 (`claude-tester/gates-ci-71937da.txt`). The run at `e3766f9` passed gates 1–7 and was stopped by Claude during the smoke when Astra round 2 failed (stale result; log kept local, see `builder/LOCAL-ONLY-ARTIFACTS.txt`).

The Builder's own exact-head run at `1b89374` (`builder/local-drafts/delivery/ASTRA-FIX2-REPORT.md`, runner logs in `builder/local-drafts/delivery/runner/fix2-*.txt`) also passed: gates 1–7 exit 0, unit 3,995, smoke 506/506 (49.0 min).

## End Week tick (plan LAW-03 budget: < 50 ms with 100 NPCs)

Script `claude-tester/d2-tick.mjs` (SHA-256 `519cc5f6…`): loads the TypeScript sources of base and head from git objects, builds a 100-NPC town with the repo's test helpers (30 + 50 + 20 by home), and times End Week 200 times after 32 warm-ups at S1 (first End Week) and S12 (after 11 End Weeks, 250 bonds, at most 5 per NPC); every run must give the same state hash. The R-026 100-NPC fixtures were no longer on disk, so v1 (`d2-tick-v1-nofixture.mjs`, failed run `tick-v1-71937da-failed-run.txt`) was replaced by v2 before any result.

| Head | Head S1 median / p95 | Head S12 median / p95 | Base S1 median | Note |
|---|---|---|---|---|
| `71937da` | 44.45 / 60.11 ms | 46.47 / 57.75 ms | 44.89 ms | Builder busy on the same machine |
| `e3766f9` | 35.12 / 40.50 ms | 40.69 / 62.42 ms | 34.77 ms | machine quiet |
| **`1b89374`** | **41.82 / 65.71 ms** | **43.59 / 62.17 ms** | 31.47 ms | machine quiet; **budget met** |

Raw results: `claude-tester/tick-v2-<head>-run.txt` and `tick-v2-<head>-out/summary.json`. The per-NPC clone of Correction 21 costs about 6 ms of the margin. Astra P2 (2) (meeting pairs per group) stays deferred because the median is under 50 ms (owner rule: no perf work mid-WP).

## Build and test history

1. Step 0 HOLD → nine decisions, all A → Correction 17. RED; Claude dry-ran RED (`builder/local-drafts/claude-dryrun-red.txt`). RED HOLD on a mock export → Correction 18.
2. GREEN HOLD at the unit run (mansion-week Stress floor fixture) → Correction 19. Commits `8a1074c`, `71937da`; gates and smoke; push; PR opened.
3. Astra round 1 at `71937da`: **FAIL** (P1 shared needs/emotions; P2 ×3; P3 ×2). Owner chose P1 + P2 (1)(3) → Correction 20 → `e3766f9`.
4. Astra round 2 at `e3766f9`: **FAIL** (P1: any nested record shared by two NPCs). Second round on the same issue → owner → root fix, Correction 21. Fix HOLD on the End Week clone-count pin → Correction 22 → `1b89374`.
5. Astra round 3 at `1b89374`: **PASS**. Claude Tester at `1b89374`: gates 1–7 and smoke pass. CI green.

Deferred and logged: the same whole-session clone pattern in five older command paths → playtest risk R-038 (`docs/playtest-risk-register` `88b1473`).

## Independent review

| Round | Reviewer | Head | Verdict |
|---|---|---|---|
| 1 | Astra (gpt-6.2-astra, high), thread `mcp:b7681f04-65b8-40b3-b85e-448ba416389e` | `71937da` | FAIL: P1 ×1, P2 ×3, P3 ×2 |
| 2 | Astra, thread `mcp:b98d66ad-c5d4-4d48-8593-e269d518be0a` | `e3766f9` | FAIL: P1 ×1 (round 1 P2 (1)(3) closed) |
| 3 | Astra, thread `mcp:af3c8abf-4478-44a6-bbf1-c0106ce77b73` | `1b89374` | **PASS**: no open P1/P2; P3 = owner-deferred items only |

Reports in `review/astra-review/` (SHA-256: r1 `325451bf…`, r2 `5011c927…`, r3 `e7dd9a08…`), briefs in `review/`.

## Builder

Codex gpt-6.1-sol (xhigh), thread `mcp:98133222-5eed-4575-a449-ef34cf933351`, shared runner `_shared/haven-run.cjs`, config `delivery/runner/p7d-d2-run.json` (25 paths). `builder/local-drafts/` holds the Step 0 packet, binding plan/spec copies, every brief, the RED/GREEN/fix reports, HOLD records and runner phase logs. Files of 200 KiB or more stay local and are listed with their SHA-256 in `builder/LOCAL-ONLY-ARTIFACTS.txt`.

## Approvals

See `owner-approval-record.md`.

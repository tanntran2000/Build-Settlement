# P7-D PR D3 (#134): verification evidence

- **PR:** https://github.com/tanntran2000/Build-Settlement/pull/134
- **Branch:** `feat/p7d-d3-arcs-secrets`, three commits:
  - `7a8ff32` feat(simulation): bond arcs and lord road trait
  - `fa660ca` feat(simulation): hidden truths reveal and answer
  - `79fca36` fix(simulation): D3 answer counter and Light gate read opening state
- **Head:** `79fca36ea2cfe7266427bc8f782d59cbc6be96c9`, tree `2bc2d4834c56fd369a5402456f89d902ffe454fd`
- **Base:** `main` `5e9c7760ddf411750584b7699532cba99f72f7ea`, tree `b7ae273b11eb712e7f8d77ce9c0eb75276fdf00f` (merge base = current `origin/main`; branch is up to date)
- **Diff:** 15 files, +875/−15, all inside the D3 allowlist (Correction 23's 14 paths + `npc-interaction-consent.test.ts` from Correction 27)
- **Plan:** `docs/superpowers/plans/2026-12-12-p7d-intents-bonds.md` on `docs/p7-npc-design`, G1 `dab4006`; D3 Corrections 23–28, latest `e0b4fcc`
- **Spec:** `docs/superpowers/specs/2026-12-12-p7d-intents-bonds-design.md` (`4881a19`)
- **Tester:** Claude (Orchestrator/Tester). **Date:** 2026-12-14.

## Result at the exact head (Claude, Tester)

Gates: `claude-tester/gates-ci-79fca36.txt`, runner `claude-tester/run-gates-ci-utc.sh` (exports `CI=1` before the smoke). UTC 2026-12-14T05:26:12Z–06:22:13Z, clean status at start.

| Gate | Exit | Seconds | Result |
|---|---:|---:|---|
| `git diff --check origin/main...HEAD` | 0 | 0 | PASS |
| `npm run lint` | 0 | 27 | PASS |
| `npm run typecheck` | 0 | 51 | PASS |
| `npm run check:architecture` | 0 | 10 | PASS |
| `npm run test:architecture` | 0 | 60 | 154/154 |
| `npm test` | 0 | 167 | 4,054/4,054 (197 files) |
| `npm run build` | 0 | 39 | PASS |
| `CI=1 npm run test:smoke` | 0 | 3,005 | **506/506 (49.8 min)** |

No re-run.

**Required CI (`quality-gate`):** run [49226731365](https://github.com/tanntran2000/Build-Settlement/actions/runs/49226731365), job 151440816517, at `79fca36`: success (06:24:28Z–06:58:49Z); unit 4,054 (197 files), smoke 506 (30.2 min). The repo is private on the free plan, so branch protection is not enforced; the merger checks by hand that CI is green at this exact head and the branch is up to date with `main`.

Earlier Claude Tester run: at `fa660ca` gates 1–7 passed; Claude stopped it during the smoke when Astra round 1 failed (stale result; log kept local, see `builder/LOCAL-ONLY-ARTIFACTS.txt`). Claude also stopped the two preview servers that run had left on ports 4173/4174 before the Builder's fix run.

The Builder's own exact-head run at `79fca36` (`builder/local-drafts/delivery/ASTRA-FIX1-REPORT.md`, runner logs in `builder/local-drafts/delivery/runner/fix1-*.txt`) also passed: gates 1–7 exit 0, unit 4,054, architecture 154, smoke 506/506 (53.8 min).

## End Week tick (plan LAW-03 budget: < 50 ms with 100 NPCs)

Script `claude-tester/d3-tick.mjs` = the D2 v2 script unchanged (SHA-256 `519cc5f6…`, same as `p7d-d2-pr132/claude-tester/d2-tick.mjs`): loads base and head TypeScript from git objects, builds a 100-NPC town with the repo's test helpers, and times End Week 200 times after 32 warm-ups at S1 (first End Week) and S12 (after 11 End Weeks, 250 bonds); every run must give the same state hash.

| Run (UTC) | Head S1 median / p95 | Head S12 median / p95 | Base S1 median | Machine |
|---|---|---|---|---|
| 1, 05:23 | 60.78 / 145.53 ms | 62.83 / 181.20 ms | 54.49 ms | Astra round 2 thread running on the same machine — context only |
| 2, 05:25 | 56.53 / 92.50 ms | 59.00 / 104.82 ms | 54.62 ms | CPU 11–35 % from another desktop app — context only |
| **3, 06:23** | **45.04 / 85.35 ms** | **47.39 / 86.13 ms** | 49.68 ms | other app closed by the owner, after the smoke; **budget met** |

In every run the head is within about +2 ms or below the base measured in the same run, so D3's own cost is small; the absolute numbers move with machine load (D2 base on a quiet machine was 31.47 ms). Runs 1 and 2 were classed as loaded from the base median before run 3 was taken (`tick-79fca36-run1-NOTE.txt`, `tick-79fca36-run2-NOTE.txt`). Raw results: `claude-tester/tick-79fca36-*.txt` and `*-out/summary.json`. Margin is thin; Astra's P3 (two extra roster sorts in `npc-arcs-week.ts`) is left for the later performance pass (owner rule: no perf work mid-WP).

## Build and test history

1. Step 0 HOLD → six decisions, all A → Correction 23. RED; Claude dry-ran RED (`builder/local-drafts/claude-dryrun-red*.txt`). RED oracle mismatch (jealousy) → Correction 24.
2. GREEN HOLD 1 (reveal step needed by the arc tests) → Correction 25. GREEN HOLD 2 (A014 room fixture is Maids' Quarters) → Correction 26. GREEN HOLD 3 (C033 whole-report oracle, consent test joins scope) → Correction 27. Commits `7a8ff32`, `fa660ca`; gates and smoke; push.
3. Astra round 1 at `fa660ca`: **FAIL** (P1 ×2: within-NPC shared records in the answer counter and the Light bystander gate; P3 ×2). Owner: fix both P1s → Correction 28 → `79fca36`.
4. Astra round 2 at `79fca36`: **PASS**. Claude Tester at `79fca36`: gates 1–7 and smoke pass; tick met. PR opened.

## Independent review

| Round | Reviewer | Head | Verdict |
|---|---|---|---|
| 1 | Astra (gpt-6.2-astra, high), thread `mcp:029f0317-7cff-45eb-82a1-a7f526175c40` | `fa660ca` | FAIL: P1 ×2, P3 ×2 |
| 2 | Astra, thread `mcp:eb7a5f99-42eb-4b01-8819-6381f8e7d2ff` | `79fca36` | **PASS**: no open P1/P2; P3 = owner-deferred items only |

Reports in `review/astra-review/` (SHA-256: r1 `eeecf2f3…`, r2 `3d684d23…`), briefs in `review/`.

## Builder

Codex gpt-6.1-sol (xhigh), thread `mcp:98133222-5eed-4575-a449-ef34cf933351`, shared runner `_shared/haven-run.cjs`, config `delivery/runner/p7d-d3-run.json` (15 paths; the 14-path version before Correction 27 is `p7d-d3-run.before-c27.json`). `builder/local-drafts/` holds the Step 0 packet, binding plan/spec copies, every brief, the RED/GREEN/fix reports, HOLD records and runner phase logs. Files of 200 KiB or more stay local and are listed with their SHA-256 in `builder/LOCAL-ONLY-ARTIFACTS.txt`.

## Approvals

See `owner-approval-record.md`.

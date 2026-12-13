# P7-D PR D1 (#131): verification evidence

- **PR:** https://github.com/tanntran2000/Build-Settlement/pull/131
- **Branch:** `feat/p7d-d1-bonds-state`, six commits:
  - `428159d` feat(core): npc bonds data and validator
  - `f8fce38` feat(core): npc bonds state and ruleset 17
  - `6e1123b` style(test): drop trailing blank line in npc bonds data test
  - `92b91f9` test(e2e): count the bonds record in the storage recovery check
  - `41f8d75` fix(persistence): reject stray bonds row in historical slots; Astra r1
  - `74dc666` fix(persistence): keep bonds row checks inside the row boundary; Astra r2
- **Head:** `74dc666888f7eb9bc3a11a1429eadef0ec72db9d`, tree `eb22728923ca732157586b8293f89ea8c009100a`
- **Base:** `main` `c0061fe55cccb49171a696103fa358d15d30fe69`, tree `5eff3390c73319153171d5cdcb286860e9c56944` (merge base = current `origin/main`; branch is up to date)
- **Diff:** 97 files, +1,674/−228, all inside the D1 allowlist (plan File allowlist + Corrections 1–16)
- **Plan:** `docs/superpowers/plans/2026-12-12-p7d-intents-bonds.md` on `docs/p7-npc-design`, G1 `dab4006`; D1 corrections 1–16, latest `88c88e1`
- **Spec:** `docs/superpowers/specs/2026-12-12-p7d-intents-bonds-design.md` (`4881a19`)
- **Tester:** Claude (Orchestrator/Tester). **Date:** 2026-12-13.

## Result at the exact head (Claude, Tester)

Gates: `claude-tester/gates-ci-74dc666.txt`, runner `claude-tester/run-gates-ci-utc.sh` (exports `CI=1` before the smoke). UTC 2026-12-13T06:04:44Z–06:58:03Z, clean status at start.

| Gate | Exit | Seconds | Result |
|---|---:|---:|---|
| `git diff --check origin/main...HEAD` | 0 | 0 | PASS |
| `npm run lint` | 0 | 21 | PASS |
| `npm run typecheck` | 0 | 62 | PASS |
| `npm run check:architecture` | 0 | 14 | PASS |
| `npm run test:architecture` | 0 | 47 | 154/154 |
| `npm test` | 0 | 151 | 3,929/3,929 (193 files) |
| `npm run build` | 0 | 43 | PASS |
| `CI=1 npm run test:smoke` | 0 | 2,858 | **506/506 (47.3 min)**, first-download budget test included |

No re-run.

**Required CI (`quality-gate`):** run [49074373519](https://github.com/tanntran2000/Build-Settlement/actions/runs/49074373519) at `74dc666`: success (05:59:57Z–06:33:20Z). The repo is private on the free plan, so branch protection is not enforced; the merger checks by hand that CI is green at this exact head and the branch is up to date with `main`.

Earlier Claude Tester runs at `92b91f9` and `41f8d75` (`claude-tester/gates-ci-92b91f9.txt`, `gates-ci-41f8d75.txt`) passed gates 1–7 and were stopped during the smoke when Astra rounds 1 and 2 failed, because their result would be stale.

The Builder's own exact-head run at `74dc666` (`builder/local-drafts/delivery/ASTRA-FIX2-REPORT.md`, runner logs in `builder/local-drafts/delivery/runner/`) also passed: gates 1–7 exit 0, unit 3,929, architecture 154, smoke 506/506 (48.0 min).

## Build and test history

1. Step 0 HOLD → Correction 1 (five decisions, option A).
2. RED; four Builder questions answered by the owner in T3 → Correction 2. Claude dry-ran RED at base (`builder/local-drafts/claude-dryrun/`).
3. GREEN HOLDs → Corrections 3–10 (test oracles, `bonds` carried by `TileManagement.svelte`, single clone, record counts, W015). Commits `428159d`, `f8fce38`.
4. Gate 1 HOLD → Correction 11 → `6e1123b`. Smoke HOLD → Correction 12 → `92b91f9`. Smoke re-run → Correction 13. Push; PR opened.
5. Astra round 1 at `92b91f9`: **FAIL** (P1: a historical v14–v16 slot with a stray `world:bonds` row lost its bonds; P2 ×2; P3). Fix → Corrections 14–15 → `41f8d75`.
6. Astra round 2 at `41f8d75`: **FAIL** (P1 closed; P2 ×2 in the `world:bonds` reader). Fix → Correction 16 → `74dc666`.
7. Astra round 3 at `74dc666`: **PASS**. Claude Tester at `74dc666`: gates 1–7 and smoke pass. CI green.

## Independent review

| Round | Reviewer | Head | Verdict |
|---|---|---|---|
| 1 | Astra (gpt-6.2-astra, high), thread `mcp:0be76526-dfe2-4193-b227-a2601326b978` | `92b91f9` | FAIL: P1 ×1, P2 ×2, P3 ×1 |
| 2 | Astra, thread `mcp:17c6f681-3d43-421d-a50b-23d653cbc98c` | `41f8d75` | FAIL: P2 ×2 |
| 3 | Astra, thread `mcp:6d9e092f-132d-4ede-97db-009dbff8157a` | `74dc666` | **PASS**: no open P1/P2; no new P3 |

Reports in `review/astra-review/` (SHA-256: r1 `762fbb38…`, r2 `71bfffae…`, r3 `13be1b1a…`), briefs in `review/`.

Round 3 note: Claude's launcher first wrote the thread output over the round 3 report file (wrong argument). The damaged copy is kept as `review/astra-review/astra-round3-overwritten.md`; Astra rewrote the report in the same thread and its SHA-256 matches the original byte for byte (`review/astra-review/astra-r3-thread.txt`).

## Builder

Codex gpt-6.1-sol (xhigh), thread `mcp:98133222-5eed-4575-a449-ef34cf933351`, shared runner `_shared/haven-run.cjs`. `builder/local-drafts/` holds the Step 0 packet, binding plan/spec copies, every brief and Builder reply, runner configs and `delivery/` (RED/GREEN/fix reports, HOLD records, runner phase logs). Files of 200 KiB or more stay local and are listed with their SHA-256 in `builder/LOCAL-ONLY-ARTIFACTS.txt`.

## Approvals

See `owner-approval-record.md`.

# P7-D PR D4 (#135): verification evidence

- **PR:** https://github.com/tanntran2000/Build-Settlement/pull/135
- **Branch:** `feat/p7d-d4-ui`, three commits:
  - `d54da92` feat(ui): npc intents, bonds, arc and secret on the sheet
  - `85b049f` fix(ui): keep departed npc names in the weekly report
  - `b992e1b` test(ui): give the npc bonds import round trip a 20 s limit
- **Head:** `b992e1b3630fe3a45c537469210d536daa4740cc`, tree `bf8c0b47798228eb9ed49ed9ca0f6a7acf77ac8b`
- **Base:** `main` `f38a75ec7919ad41f7e4a8f1ee72dfe904dc123c` (merge base = current `origin/main`; branch is up to date)
- **Diff:** 13 files, +800/−11, all inside Correction 29's 14-path allowlist (`packages/ui/src/npc-sheet-view.ts` unchanged, as required)
- **Plan:** `docs/superpowers/plans/2026-12-12-p7d-intents-bonds.md` on `docs/p7-npc-design`, G1 `dab4006`; D4 Corrections 29–34, latest `e81c259`
- **Spec:** `docs/superpowers/specs/2026-12-12-p7d-intents-bonds-design.md` (`4881a19`)
- **Tester:** Claude (Orchestrator/Tester). **Date:** 2026-12-14 (UTC).

## Result at the exact head (Claude, Tester)

Gates: `claude-tester/claude-gates-b992e1b.txt`, runner `claude-tester/run-gates-ci-utc.sh` (exports `CI=1` before the smoke). UTC 2026-12-14T19:07:12Z–20:01:58Z, clean status at start.

| Gate | Exit | Seconds | Result |
|---|---:|---:|---|
| `git diff --check origin/main...HEAD` | 0 | 0 | PASS |
| `npm run lint` | 0 | 22 | PASS |
| `npm run typecheck` | 0 | 41 | PASS |
| `npm run check:architecture` | 0 | 9 | PASS |
| `npm run test:architecture` | 0 | 43 | 154/154 |
| `npm test` | 0 | 141 | 4,090/4,090 (198 files) |
| `npm run build` | 0 | 36 | PASS |
| `CI=1 npm run test:smoke` | 0 | 2,993 | **554/554 (49.7 min)** |

No re-run at this head.

**Required CI (`quality-gate`):** run [49380769214](https://github.com/tanntran2000/Build-Settlement/actions/runs/49380769214) at `b992e1b`, started 2026-12-14T20:06:52Z, still running when this evidence was committed; the other workflow on the same head, Claude Code Review (run 49380769030), finished with success. The repo is private on the free plan, so branch protection is not enforced; the merger checks by hand that `quality-gate` is green at this exact head and the branch is up to date with `main`.

## Earlier Claude Tester runs

- At `85b049f` (`claude-tester/claude-gates-85b049f.txt`): gates 1–5 and 7 exit 0, smoke 554/554 (48.4 min); **gate 6 exit 1, 4,089/4,090**: V035 (`npc-bonds-view.test.ts:295`, "round trips every proposed imported fixture before rendering") timed out at 5,372 ms against vitest's default 5,000 ms under full-suite load. Alone it takes about 1,003 ms; gate 6 re-run (`claude-tester/claude-gate6-rerun-85b049f.txt`) passed 4,090/4,090. Sent to the owner → Correction 34 (V035 gets an explicit 20 s limit; test file only) → `b992e1b`.
- At `d54da92`: stopped by Claude when Astra round 1 failed (stale, void; log kept local, see `builder/LOCAL-ONLY-ARTIFACTS.txt`).
- RED dry-runs at base: `claude-tester/claude-dryrun-red-unit.txt`, `claude-dryrun-red-e2e.txt`.

The Builder's own exact-head run at `b992e1b` (`builder/local-drafts/delivery/FIX2-REPORT.md`, runner logs in `builder/local-drafts/delivery/runner/`) also passed: gates 1–7 exit 0, unit 4,090, architecture 154, smoke 554/554 (49.1 min).

## First download (plan cap `< 200,000 B` gzip, unchanged)

| Point | Bytes gzip | File |
|---|---:|---|
| Base `f38a75e` | 197,880 | `builder/local-drafts/delivery/base-size.json` |
| GREEN `d54da92` | 198,711 | `builder/local-drafts/delivery/green-size-head.json` |
| fix-1 `85b049f` | 198,816 | `builder/local-drafts/delivery/f1-size-head.json` |
| **Head `b992e1b`** | **198,817** (1,183 B headroom) | `builder/local-drafts/delivery/f2-size-head.json` |

Screens and accessibility/reflow measurements from the smoke (1280/1600 px, 320/375 px reflow): `builder/local-drafts/delivery/smoke-artifacts/`.

## Build and test history

1. Step 0 HOLD 1 (read method) → owner released. Step 0 HOLD → five decisions, all A → Correction 29.
2. RED: three setup fixes → Correction 30; V007 slave fixture → Correction 31; RED typecheck (training rows `npcId`) → Correction 32. Claude dry-ran RED.
3. GREEN `d54da92`: gates and smoke pass; push.
4. Astra round 1 at `d54da92`: **FAIL** (P1: an NPC sold or released during Planning showed "Unknown NPC" in the report; P2: byte inventory hashed the CRLF checkout; P3 focus ring). Owner → Correction 33 → fix-1. fix-1 HOLD (E08c released a fixture-made NPC, which the acquisition roster proof rejects) → owner: buy two at the Slave Market → `85b049f`.
5. Astra round 2 at `85b049f`: **PASS**. Claude Tester at `85b049f`: gate 6 V035 timeout → Correction 34 → `b992e1b`.
6. Astra round 3 at `b992e1b`: **PASS**. Claude Tester at `b992e1b`: all pass. PR opened.

## Independent review

| Round | Reviewer | Head | Verdict |
|---|---|---|---|
| 1 | Astra (gpt-6.2-astra, high), thread `mcp:22613556-e12e-41b7-9584-51da05812291` | `d54da92` | FAIL: P1, P2, P3 |
| 2 | Astra, thread `mcp:c715835e-77dd-4d14-88b3-58d9019dc957` | `85b049f` | **PASS**; P3 ×2 (below) |
| 3 | Astra, thread `mcp:1bf73852-1a9d-442c-bf2b-0341f2f5b767` | `b992e1b` | **PASS**; round 2 P3s stand |

Reports in `review/astra-review/` (SHA-256: r1 `079a9f5a…`, r2 `00dec66d…`, r3 `1ba52241…`), briefs in `review/`.

Open P3s, not changed (later cleanup): `SoloWeekReport.svelte:12` types its prop as full `WorldNpc[]` while it can now receive name-only departed entries (both consumers handle them safely); the focus test in `npc-bonds.spec.ts` measures the button rectangle, not the outer focus outline.

## Builder

Codex gpt-6.1-sol (xhigh), thread `mcp:98133222-5eed-4575-a449-ef34cf933351`, shared runner `_shared/haven-run.cjs`, config `delivery/runner/p7d-d4-run.json` (14 paths). `builder/local-drafts/` holds the Step 0 packet, binding plan/spec copies, every brief, the RED/GREEN/fix reports, HOLD records and runner phase logs. Files of 200 KiB or more stay local and are listed with their SHA-256 in `builder/LOCAL-ONLY-ARTIFACTS.txt`.

## Approvals

See `owner-approval-record.md`.

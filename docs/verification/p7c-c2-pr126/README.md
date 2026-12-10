# P7-C PR C2 (#126): verification evidence

- **PR:** https://github.com/tanntran2000/Build-Settlement/pull/126
- **Branch:** `feat/p7c-c2-consent`, six commits:
  - `ad4ca99` feat(simulation): consent, refusal and force
  - `7ed2d1d` feat(simulation): interaction week, requests and jealousy
  - `dc4cc29` perf(ui): load the acquisition panel on demand
  - `0db894d` fix(ui): focus the acquisition heading after its panel loads
  - `0fd54ab` fix(simulation): guard acquisitions against a pending refusal
  - `df56612` fix(ui): keep focus where the player moved it during panel load
- **Head:** `df56612e630f5e49e1471806ba42562b7d160c40`, tree `aeabeef4fca59dca8658ced730deaa58feffe3e8`
- **Base:** `main` `95b4a544a229e2608cf0c3ddf414f57d860bd068`, tree `9b163c847ceaf14fd832550e6858b7b15d60b3ee` (merge base = current `origin/main`; branch is up to date)
- **Diff:** 22 files, +822/−68, all inside the C2 allowlist (plan File allowlist + Corrections 5–9)
- **Plan:** `docs/superpowers/plans/2026-12-07-p7c-npc-player.md` on `docs/p7-npc-design`, approved at `5b7bae0`; C2 corrections: 4 `74e9807`, 5 `ba47fc7`, 6 `cfa9a4e`, 7 `eb0b6d6`, 8 `8421a64`, 9 `4659e89`
- **Spec:** `docs/superpowers/specs/2026-12-07-p7c-npc-player-design.md` (`75bee8f`)
- **Tester:** Claude (Orchestrator/Tester). **Date:** 2026-12-10.

## Result at the exact head (Claude, Tester)

Gates: `claude-tester/gates-ci-df56612.txt`, runner `claude-tester/run-gates-ci-utc.sh` (exports `CI=1` before the smoke). UTC 2026-12-10T04:25:24Z, clean status at start.

| Gate | Exit | Seconds | Result |
|---|---:|---:|---|
| `git diff --check origin/main...HEAD` | 0 | 0 | PASS |
| `npm run lint` | 0 | 46 | PASS |
| `npm run typecheck` | 0 | 59 | PASS |
| `npm run check:architecture` | 0 | 12 | PASS |
| `npm run test:architecture` | 0 | 70 | 154/154 |
| `npm test` | 0 | 132 | 3,843/3,843 (187 files) |
| `npm run build` | 0 | 34 | main JS 191.62 kB gzip, CSS 6.53 kB |
| `CI=1 npm run test:smoke` (run 1) | 1 | 4,731 | 471/475: 4 tests hit the 60 s test timeout (see below) |
| `CI=1 npm run test:smoke` (re-run) | 0 | 2,885 | **475/475 (47.7 min)** — `claude-tester/smoke-rerun-df56612.txt`, runner `claude-tester/run-smoke-rerun-utc.sh`, UTC 2026-12-10T06:02:45Z–06:50:50Z |

**Smoke re-run and why.** Run 1 took 1.3 h against about 47 min normally, on a loaded machine. Its four failures were all 60 s test timeouts in long multi-week flows: `goods-stock.spec.ts:5` at 375 px and 1280 px, `tile-local-checkpoint.spec.ts:23` and `world-session.spec.ts:43` (U9). None touches C2 code; goods-stock timed out the same way at `7ed2d1d` and passed alone (Correction 7 item 5). The owner ordered the re-run, verbatim: "Hãy thử lại". Same head, same tree, no file changed; 475/475.

**Required CI (`quality-gate`):** run [48471482745](https://github.com/tanntran2000/Build-Settlement/actions/runs/48471482745) at `df56612`: success (30m46s). The repo is private on the free plan, so branch protection is not enforced; the merger checks by hand that CI is green at this exact head and the branch is up to date with `main`.

Earlier Claude Tester runs, kept as records (the head changed after each):
- `0db894d`: gates 1–7 exit 0, smoke 474/474 (46.5 min) — `claude-tester/gates-ci-0db894d.txt`
- `0fd54ab`: gates 1–7 exit 0, smoke 474/474 (47.1 min) — `claude-tester/gates-ci-0fd54ab.txt`

The Builder's own exact-head run at `df56612` (`builder/local-drafts/delivery/runner/gates-c27.txt`, `smoke-c27.txt`) also passed: gates 1–7 exit 0, unit 3,843, smoke 475/475 (49.8 min).

## Measurement: first download

`tests/e2e/first-download.spec.ts` (budget 200,000 B gzip, unchanged). C2 code pushed it to 200,876 B at `7ed2d1d`; C2.4 made `AcquisitionPanel` lazy through the existing `lazyPanel()` pattern (seven lazy panels).

| Head | First download (gzip) | Source |
|---|---:|---|
| `7ed2d1d` | 200,876 B (over) | Builder smoke C2.3 |
| `dc4cc29` | 198,037 B | Builder `green-c24-first-download.txt` |
| `0db894d` | 198,106 B | Builder C2.5 |
| `0fd54ab` | 198,166 B | Builder C2.6 |
| `df56612` | 198,141 B | Builder C2.7; all four first-download tests pass in both Tester smokes |

Headroom is about 1.9 KB; C3 Step 0 measures it at base (Correction 7 item 7).

## Build and test history

1. Step 0 HOLDs 1–2 and the Step 0 packet → Correction 5 (owner: "Duyệt cả 5 theo A (Recommended)"). RED written by the Builder; Claude dry-ran it at base `95b4a54` (`builder/local-drafts/claude-dryrun/`; TypeScript files renamed `*.ts.txt` so tools skip them).
2. GREEN HOLDs (C009 fixture, W010, routing, stock oracle, unit timeout) → Correction 6. Commits `ad4ca99`, `7ed2d1d`.
3. C2.3 smoke 470/474: first download 200,876 B and three load timeouts → Claude diagnosis → C2.4 `dc4cc29` (lazy AcquisitionPanel) → Correction 7.
4. Quiet check failed (HOLD 7) → owner re-run; smoke 472/474 (HOLD 8): the acquisition heading lost keyboard focus behind the lazy load → Claude investigation (2/2 failed alone, not load) → C2.5 `0db894d`; Builder smoke 474/474; pushed; PR opened.
5. Astra round 1 at `0db894d`: **FAIL** (P1 ×2, P2 ×3) → Correction 8 → C2.6 `0fd54ab`.
6. Astra round 2 at `0fd54ab`: **FAIL** (one P2 left: focus treated `body` as unchanged, from Claude's brief) → second iteration, owner decision → Correction 9 → C2.7 `df56612` (+1 e2e case).
7. Astra round 3 at `df56612`: **PASS**.
8. Claude Tester at `df56612`: gates pass; smoke run 1 471/475 (timeouts), owner-ordered re-run 475/475. CI green.

## Independent review

| Round | Reviewer | Head | Verdict |
|---|---|---|---|
| 1 | Astra (gpt-6.2-astra, high), thread `mcp:621b1877-a5cf-45cc-9292-ac8c60786862` | `0db894d` | FAIL: P1 ×2, P2 ×3 |
| 2 | Astra, thread `mcp:12479d2f-0c56-43e9-a866-e4206f41ec6c` | `0fd54ab` | FAIL: P1 closed, one P2 open |
| 3 | Astra, thread `mcp:b845b522-ff4c-4196-a24a-677b98ad51d3` | `df56612` | **PASS**: no P1/P2/P3 |

Reports in `review/astra-review/` (SHA-256: r1 `949081ad…6e193`, r2 `da41aef0…26b8b650`, r3 `968429ad…3ec6da`), briefs in `review/`.

## Builder

Codex gpt-6.1-sol (xhigh), thread `mcp:98133222-5eed-4575-a449-ef34cf933351`, shared runner `_shared/haven-run.cjs`. `builder/local-drafts/` holds the Step 0 packet, binding plan/spec copies, every brief and Builder reply, runner configs and `delivery/` (RED/GREEN reports, commit messages, every runner phase log and released HOLD file). Files of 200 KiB or more stay local and are listed with their SHA-256 in `builder/LOCAL-ONLY-ARTIFACTS.txt`.

## Approvals

See `owner-approval-record.md`.

## Limits and open items

- Smoke runs on Chromium only, PC layout.
- Astra reviews are read-only and did not rerun the smoke.
- Smoke timing on this machine varies with load (47 min to 1.3 h); long multi-week flows sit near the 60 s budget. Logged for the deferred performance pass, not changed here.

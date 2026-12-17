# MAINT-01 — PR #140 verification evidence

- **PR:** [#140](https://github.com/tanntran2000/Build-Settlement/pull/140) `feat/maint-01` → `main`
- **Tested head:** `ae7576a783e3ffd71c91983acf4a1b8d163d6e6e`, tree `32cb9b5330c434df29af9e98528f11f306daaa7e`
- **Base:** `main` `1cdf323b44b96e466fe0a67c073a6b791a46f0b1`
- **WP:** `docs/superpowers/plans/2026-12-16-maint-01.md` on `docs/maint-01`: G1 `9358513`, Correction 1 `5d46cf5`, Correction 2 `aae89cb`, Correction 3 `32c5baf`
- **Tester:** Claude (orchestrator + tester), shared QA worktree, 2026-12-17 UTC
- **Builder:** gpt-6.1-sol xhigh, T3 `mcp:d4ecf481-6fb5-4f15-ac61-1a922925918e`

## Results at the tested head

| Check | Result | Source |
|---|---|---|
| Gates 1–7 (diff --check, lint, typecheck, check:architecture, test:architecture, test, build) | all exit 0 | `tester/gates-and-smoke-ae7576a.txt` |
| Unit | 4,182/4,182, 202 files | same |
| Full smoke `CI=1 npm run test:smoke` | 554/554 (1.3 h), no re-run | same |
| PR CI `quality-gate` run 49944401356 | pass, smoke 554 passed (33.3 m) | GitHub |
| PR CI `claude-review` run 49944401236 | pass | GitHub |
| Builder gates + smoke at the same head | exit 0; 4,182/4,182; 554/554 (48.0 m) | `builder/runner/c3-gates-01.txt`, `builder/runner/c3-smoke-01.txt` |
| First download (gzip) | 198,812 → 198,878 B, +66 B (limit +100 B) | `builder/c3-size-comparison.json`, script `builder/measure-first-download.cjs` |
| M3 focus ring (1280 and 1600 px) | inside viewport and every scrolling ancestor | `builder/M3-FOCUS-RAW.json`, `builder/c3-m3-focus-summary.json` |
| Correction 3 bite proof | site 1 copy moved below the refusal write → 2 failures at line 158 (`[42,42]` vs `[42,40]`); restored → 51/51 | `builder/c3-bite-*`, `builder/c3-isolation-01.json` |

Earlier head `876495768b89f027b01c5574c5a6541f1f28cdeb` (before Correction 3) also passed the Tester run: gates exit 0, 4,182/4,182, smoke 554/554 (`tester/gates-and-smoke-8764957.txt`). Correction 3 changes one test file only (+11 lines).

## Independent review

| Round | Head | T3 thread | Verdict |
|---|---|---|---|
| Astra r1 (gpt-6.2-astra high) | 8764957 | `mcp:9be39276-90aa-4d9d-b061-e3aa2100a157` | FAIL — one P2 test gap (refusal cases did not share `relationshipToPlayer`); no production defect |
| Astra r2 | ae7576a | `mcp:81d52916-6c5b-41ee-94af-9e3ac43cc963` | PASS — no P1/P2/P3 |

## Owner decisions (verbatim)

- Order (2026-12-16): "road-map -> gói dọn -> P7-E còn voice từ từ tính"
- G1: "Duyệt WP, sửa cả 9 chỗ (Recommended)"
- Correction 1: "A: NPC thường giữ nguyên; NPC dùng chung thì tách ra (Recommended)"
- Correction 2: "Sửa lại chỗ 8 và 9, giữ 18 lần copy (Recommended)"
- Correction 3: "Sửa test, chạy lại, Astra xem lại (Recommended)"

## Orchestrator calls (not owner decisions)

- Released two Builder runner HOLDs as tooling faults: the size script resolved the Svelte plugin from the repo root; a partial edit batch (indentation mismatch) was retried once as attempt 2 of 2. See `builder/runner/HOLD-released-*.txt`.
- E09: the third argument `30_000` to `test(...)` is ignored by Playwright; commit `8764957` removes only that argument so the test keeps the project default of 60,000 ms (`builder/e09-timeout-clarification.md`).

## Files

- `tester/` — Claude Tester logs with per-command UTC times and exit codes.
- `builder/` — Builder reports, raw measurements and runner logs for the final head. `builder/SHA256SUMS-builder-packet.txt` hashes the Builder's full local packet (203 entries, including size assets and earlier heads) that is too large to commit.

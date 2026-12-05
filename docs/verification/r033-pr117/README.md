# R-033 PR #117 verification evidence

- **PR:** https://github.com/tanntran2000/Build-Settlement/pull/117 — `perf(ui): load six panels on open to keep the first download under 200 KB (R-033)`. 11 files under `packages/ui/src` and `tests/e2e`, +230/−16.
- **Tested head:** `1b2c5bda39ae3a4a9bb41be84099e2da90c071e9`, tree `7ce69163974a4f6d433620a7a770d301f07d965d`, branch `perf/r033-first-download`.
- **Base:** `main` `c840dd6ac433c7ee9969a8adaa0b061c8beab8c3`.
- **WP:** `docs/superpowers/plans/2026-12-04-r033-first-download.md` on `docs/r033-code-split` at `d35f48701597f6a645a22588c60af52868ae25fc` (Corrections 1–3; copy `binding-wp-d35f487.md`). Design `docs/superpowers/specs/2026-12-04-r033-code-split-design.md`. Owner decisions, verbatim: `owner-approval-record.md`.
- **Tester:** Claude (Orchestrator/Tester), 2026-12-05. **Builder:** Codex Sol 6.1 xhigh priority (T3 `mcp:f7cd82ca-994d-49c1-b020-e4316a3303cc`). **Reviewer:** Astra 6.2 high priority (round 1 `mcp:516c0fc4-b370-41c1-8839-ef6257e77401`, round 2 `mcp:5bc60ca6-7e65-4c5f-aeb8-1e8a7e4550b3`).

## Results at `1b2c5bd`

| Check | Who | Result |
|---|---|---|
| Gate 1 `git diff --check origin/main...HEAD` | Claude | exit 0 |
| Gate 2 `npm run lint` | Claude | exit 0 |
| Gate 3 `npm run typecheck` | Claude | exit 0 |
| Gate 4 `npm run check:architecture` | Claude | exit 0 |
| Gate 5 `npm run test:architecture` | Claude | exit 0 |
| Gate 6 `npm test` | Claude | exit 0, 3,719/3,719 tests, 179 files |
| Gate 7 `npm run build` | Claude | exit 0 |
| `CI=1 npm run test:smoke` | Claude | exit 0, 473/473 (469 existing + 4 new), 39.7 min |
| First download (D1: gzip of the JS+CSS that `index.html` loads, Node zlib defaults) | Claude | **189,321 B** < 200,000 B; `main` 205,795 B; −16,474 B |
| All JS+CSS (16 files) vs `main` (2 files) | Claude | 214,627 vs 205,795 B, +8,832 B (six lazy panels, loaded only when opened) |
| Host sleep check | Claude | 0 Kernel-Power / Power-Troubleshooter events in 02:44Z–04:55Z |
| Patch apply, typecheck, lint, build, targeted e2e 84, UI unit 793, commit, gates 1–7, smoke 473/473, push | Builder | all exit 0; first download 189,320 B; remote equals `1b2c5bd` |
| Independent review | Astra | round 1 FAIL at `5ea6aa0` (1 P1, 3 P2) → Correction 3; **round 2 PASS at `1b2c5bd`, 0 P1/P2**, 2 P3 notes (`review/astra-round2.md`, SHA-256 `0590ec457383db7214b9f859aab974ee93d94a7e14d4dcc8632fba56b33f9971`) |

Claude run times (UTC, 2026-12-05): quiet check 04:04:33Z–04:09:58Z (round 2 quiet, mean 2.4 %); gates 04:09:58Z–04:13:23Z; quiet check 04:13:23Z (mean 1.4 %); smoke 04:13:31Z–04:53:24Z. Astra round 2 (read-only git objects, no build or test) ran from 04:05Z alongside. The worktree was clean at the tested head before and after each phase (runner checks in the logs). The bundle builds ran after the smoke: head first, then a detached `c840dd6` build, then back to the branch (worktree clean).

Byte note: `packages/ui/vite.config.ts` embeds the short commit SHA (`__BUILD_SHA__`), so a build differs by a byte or so between commits. The Builder's 189,320 B was built before the commit (at `5ea6aa0` plus the patch); Claude's 189,321 B is the build at `1b2c5bd`. Both are well under the budget.

Astra round 2 P3 notes (not blocking, no change made): the e2e log check "Occurrences: 1" would also match "10" (the unit test asserts the exact count), and the chunk-name regex has an unescaped dot.

## History (all HOLDs released by the owner)
- `06515d0` Task 1 (loader, wrapper, `PANEL_LOAD_FAILED`): HOLD 1 (typecheck on the unit fake) → "Duyệt sửa 1 dòng".
- `4f841ed` Task 2 (lazy panels, first-download e2e, D6): HOLD 2 (D5 baseline +44 B) → "Duyệt, làm tiếp"; HOLD 3 (Options first-open timing) → Correction 1; full smoke 472 passed, 2 acquisition focus failures (HOLD 4) → Correction 2.
- `5ea6aa0` Correction 2: gates and smoke 474/474 passed; Astra round 1 FAIL (a failed Report load could lock the week; Creation and Fallen had no recovery; two test gaps). A "Try again" retry was dry-run by Claude and failed (Chromium reuses a failed dynamic import per URL); owner then chose "Cách A1" → Correction 3.
- `1b2c5bd` Correction 3: everything above.

## Layout
- `claude-tester/final-1b2c5bd/` — gate 1–7 log, smoke log, quiet records, tested head, runner config, sleep check, bundle comparison (`compare-bundles.mjs`, `bundle-compare.json`, build logs).
- `claude-tester/earlier-heads/` — the Tester run at `5ea6aa0`, stopped after Astra round 1 FAIL, and the reason.
- `claude-tester/dry-run/` — `c3-try-again/` (the withdrawn retry attempt, RED/GREEN logs), `c3a1/` (Correction 3 patch, spec v4, RED 1 fail/3 pass, GREEN 84 pass, bundle 189,320 B).
- `builder/` — the Builder's delivery folder (runner logs for every release, own README and SHA256SUMS) and Claude's briefs and releases 1–5. Playwright trace zips (2.3 MB) are not committed; their hashes are in `builder/traces-not-committed-SHA256SUMS.txt`, so the delivery's own SHA256SUMS lists three files absent here.
- `review/` — Astra briefs and verdicts, rounds 1–2.
- `SHA256SUMS.txt` — every file in this folder except itself.

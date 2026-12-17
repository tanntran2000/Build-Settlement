# P7-E E1 — PR #141 verification evidence

- **PR:** https://github.com/tanntran2000/Build-Settlement/pull/141 (`feat/p7e-e1-ntr-state` → `main`)
- **Tested head:** `0b47ce4481e83d96a7af7a8eb988fb042a55e136`
- **Tested tree:** `3a986f020969da8e5793260ae29d3a55758a3dbc`
- **Base:** main `d363679afe914a08464c1214e66b434e7e607432`
- **Tester:** Claude (orchestrator/tester), independent re-run in worktree `qa-g6-closeout-01`
- **Builder:** gpt-6.1-sol xhigh, T3 mcp:1e9ae442-e6d8-40ff-a80f-1a40680e05f7
- **Date:** 2026-12-17
- **Binding plan:** `docs/superpowers/plans/2026-12-17-p7e-ntr-route.md` on `docs/p7-npc-design`, corrections C1–C10 (C9 `ebef3be` = Astra round 1 fixes; C10 = round 2 P3 moved to E2). Spec v0.8 `fcad66b`.

## Results at the tested head

| Check | Result | Source |
|---|---|---|
| 1. `git diff --check origin/main...HEAD` | exit 0 | `gates-1-7-and-smoke-0b47ce4.txt` |
| 2. `npm run lint` | exit 0 | same |
| 3. `npm run typecheck` | exit 0 | same |
| 4. `npm run check:architecture` | exit 0 | same |
| 5. `npm run test:architecture` | exit 0 | same |
| 6. `npm test` | exit 0, 4,418 / 4,418 tests, 207 files | same |
| 7. `npm run build` | exit 0 | same |
| Full `CI=1 npm run test:smoke` | exit 0, 554 passed (49.7 min), no retries | same |
| Required CI (Quality Gate CI) | success, run 50072613484 | GitHub Actions |
| First download (gzip) | 203,469 B < 250,000 B; +4,588 B vs d363679 | `builder/head-size.json`, `builder/size-comparison.json`, script `builder/measure-first-download.cjs` |
| 100-NPC full save | 531,483 B < 1 MiB | `builder/e1-astra-r1-save-size.txt` |
| Scope | 88 approved paths, unchanged by the fix commit | `builder/GREEN-REPORT.md` |

Tester log UTC window: 2026-12-17T14:17:03Z → 15:12:38Z. Builder ran the same gates and smoke at the same head (554/554); see `builder/GREEN-REPORT.md`.

## Test-run history (re-runs and why)

- Head `3ef56c3`: gate 6 had 4 timeouts and the smoke had 1 timeout (Goods stock a11y at 375 px); no value failure. Owner: "Chạy riêng rồi chạy lại (Recommended)". Each target ran 5× in isolation (25/25 pass, `builder/ISOLATION-REPORT.md`), then full unit 4,406/4,406 and smoke 554/554 with no code or timeout change.
- Tester run at `3ef56c3`: gates 1–7 exit 0 (4,406/4,406); smoke stopped by the tester because Astra round 1 failed and the head was going to change.
- Head `0b47ce4` (C9 fixes): Builder and Tester full runs both green, first attempt, no re-run.

## Independent review

| Round | Head | T3 thread | Verdict |
|---|---|---|---|
| Astra r1 | `3ef56c3` | mcp:b47e9e2c-a51e-411f-9a88-7bb386eb2e16 | FAIL — 4 P2 (v17 Brothel migration, addBody aliasing, letGo invariant, spotCover own key) + 1 P3 (generator oracle) → plan C9 |
| Astra r2 | `0b47ce4` | mcp:c0c22aa4-a7b5-4cd5-b5e4-e7338a0bf7cb | **PASS** — all 5 fixed; 1 nonblocking P3 (`upgrade-v17.test.ts:278` vacuous assertion; line 279 still catches the regression) → fixed at the start of E2 (plan C10) |

## Owner decisions (Tân, 2026-12-17, verbatim)

- "Duyệt P7-E"; "Duyệt plan, giao E1 (Recommended)"
- "Duyệt v0.6 (Recommended)"; "Duyệt v0.7 (Recommended)"
- "Dùng withPlayer (Recommended)"; "Duyệt 86 file, sang RED (Recommended)"
- "thêm vào cùng tính năng tính số lần quan hệ đối với từng bộ phận"
- "Nâng giới hạn", then "250 KB"; "chạy tiếp"
- "Cho sửa, thêm vào E1 (Recommended)"
- "Cho sửa, chạy tiếp (Recommended)"
- "Chạy riêng rồi chạy lại (Recommended)"
- "Sửa cả 5, Astra lần 2 (Recommended)"
- "Sửa ở đầu E2, E1 gửi merge (Recommended)"

Full Builder delivery (2,417 files, SHA256SUMS verified) stays local at the Builder's delivery folder; the committed files here are the summaries, raw measurements and the measuring script.

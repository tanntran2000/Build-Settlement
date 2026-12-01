# Mansion R4 PR #113 verification evidence

- **PR:** https://github.com/tanntran2000/Build-Settlement/pull/113 — furniture (16-piece catalog, buy/move/sell, fit and hobby bonuses, per-stat cap 5), Training Yard, Furnish panel and Training Yard UI, room upkeep by level.
- **Tested head:** `0163ec5840a641beeeb32b4529195204845ef83f`, tree `d3e9f1227903a0c7cae97446b29e41203930aebc`.
- **Base:** `main` `3c956f790bfd2e16ddfb5e8cf8cfba616b5cdaa9`, tree `2809ad0ecab5d01de194ce1ee618cc97c5558f07`. 9 commits, 48 files (+1,543/−135). Ruleset stays `tile-society-15`, no save upgrade.
- **Plan:** `docs/superpowers/plans/2026-11-28-mansion-rooms.md` on `docs/mansion-design`, approved `150131e`, R4 corrections 19–36, binding `884027e` (SHA-256 `da8b693c08d0eb95adc608af84a2bcb65606dfccd424ec32d20f8be9a0592e3c`). **Spec:** `docs/superpowers/specs/2026-11-28-mansion-rooms-design.md` v0.1 (G1 `e18e7ac`).
- **Tester:** Claude (Orchestrator/Tester), 2026-11-30 to 2026-12-01. **Builder:** Codex Sol 6.1 xhigh (T3 thread `mcp:e542f240-b606-4719-90b6-d07235b08d73`; the first thread `mcp:4b73fc59-40ef-477d-8c5c-b32fed83280c` on Sol 6.2 stopped at the weekly usage limit before any commit). **Reviewer:** Astra 6.2 high (round 1 `mcp:ffc11ea6-0322-4a60-b7fd-ec464d73a5f2`, round 2 `mcp:73a62ed7-b76d-4b8d-bf8a-db1d71a9b497`, round 3 `mcp:69f185e5-1668-4fc2-be32-50b79cbbcc08`, round 4 `mcp:3ae8ba89-cf00-44db-b0ce-15f3bc8d6d76`).

## Results at `0163ec5`

| Check | Who | Result |
|---|---|---|
| Gate 1 `git diff --check origin/main...HEAD` | Claude | exit 0 |
| Gate 2 `npm run lint` | Claude | exit 0 |
| Gate 3 `npm run typecheck` | Claude | exit 0 |
| Gate 4 `npm run check:architecture` | Claude | exit 0 |
| Gate 5 `npm run test:architecture` | Claude | exit 0, 154/154 |
| Gate 6 `npm test` | Claude | exit 0, 3,701/3,701 tests, 177 files |
| Gate 7 `npm run build` | Claude | exit 0 |
| `CI=1 npm run test:smoke` | Claude | exit 0, 469/469 first run, 40.1 min |
| Gates 1–7 + full smoke | Builder | exit 0 at the same head; smoke 469/469, 49.3 min (`builder/local-drafts/delivery/fix-r3/final-c36/`) |
| Required CI at this head | GitHub | quality-gate run 46563989393 was still running when this folder was committed; its result is cited in the G5 request. claude-review pass (run 46563989748). |
| Independent review | Astra | round 1 `9112b09` FAIL (5 P2, 5 P3); round 2 `781cff8` FAIL (1 P2, 3 P3); round 3 `3953943` FAIL (1 P2); **round 4 `0163ec5` PASS, 0 findings** |

Claude run: 2026-12-01 02:01:27–02:48:08Z, clean tree, ports 4173/4174 free, keep-awake on; Astra round 4 (read-mostly, no Playwright) ran in parallel (`claude-tester/quiet-machine-before-0163ec5.txt`). No re-run was needed. Earlier Claude runs: `9112b09` gates 1–7 exit 0 and smoke 461/461; `781cff8` gates 1–7 exit 0, smoke stopped as superseded by the round 2 fix; `3953943` gates 1–7 exit 0 and smoke 469/469.

## Calibration (corrections 19, 20)
18/18 cells; Good Normal +4.4135 and Good Easy +9.8648 Gold a week (rules ≥ +2.0 and ≥ +6.0); Average and Bad in range; affordability routes report-only. Tables in `builder/local-drafts/delivery/CALIBRATION-TABLES.md` and `calibration-r4.json`.

## Performance and bundle
- Paired End Week, 100 NPCs and a fully furnished Mansion, correction 8 item 3 rule against `3c956f7`; isolated `runMansionWeek` rule ≤ 0.05 ms. The owner accepted each measured shift without changing a threshold:

  | Head | Paired median Normal / Easy | Isolated Normal / Easy | Owner |
  |---|---|---|---|
  | `d258eb8` | +0.4077 ms Normal | 0.1525 ms | "Cho tối ưu 1 vòng" (correction 26) |
  | `9112b09` | +0.3874 / +0.2086 ms | 0.0637 / 0.0656 ms | "Chấp nhận, đi tiếp" (27) |
  | `8f0e27e` (`781cff8`) | +1.1536 / +0.4425 ms | 0.0617 / 0.0655 ms | "Chấp nhận, đi tiếp" (29) |
  | `3953943` | −0.1725 / +0.6165 ms | 0.0577 / 0.0732 ms | "Chấp nhận, đi tiếp" (32) |

  The round 3 fix (`e0271d9`, `0163ec5`) is UI and test only; no perf re-run (correction 33 item 3). R-026 stays open (`docs/playtest-risk-register` `8155ba5`).
- Bundle JS+CSS gzip 205,805 B vs 198,432 B on main (budget 200,000 B). The overshoot is accepted for R4 only ("Duyệt cả hai", correction 25); R-033 tracks the code-split.

## Review history (AGENTS.md §4)
- Step 0 HOLD → seven owner answers → correction 20. Fixture HOLDs → corrections 21–24. Keyboard and bundle → 25. Perf HOLD → one optimization round (26) → accepted (27).
- Round 1 FAIL → fix round 1 `781cff8` (correction 28, "Sửa cả 10"); perf accepted (29).
- Round 2 FAIL → fix round 2 `3953943` (correction 30, "Sửa cả 4"); Comfort test setup round (31); perf accepted (32).
- Round 3 FAIL (R3-1: Workshop panel threw on a payroll overflow in an imported save) → owner-authorized extra fix round (33, "Sửa thêm 1 vòng"); three test-only HOLDs released by 34–36 ("Duyệt sửa test", "Duyệt 1 dòng", "Duyệt guard") → `e0271d9`, `0163ec5`.
- Round 4 → PASS.

Existing test and fixture bytes changed only by the 46 correction 20 `existingByteChanges`, the correction 21 line, the two correction 22 setups and the one correction 36 guard; the 27 frozen pins keep their bytes (re-checked by Astra in round 4).

## Layout
- `claude-tester/` — gate runner, quiet-machine records, gate 1–7 + smoke logs at `9112b09`, `781cff8` (smoke stopped), `3953943` and `0163ec5`.
- `builder/local-drafts/` — binding plans (corrections 19–36) and spec, Step 0 brief, HOLD and byte inventory, research notes, HOLD answers and fix briefs, Builder delivery (RED/GREEN, gate logs, scope and byte proofs, calibration, perf, fix rounds 1–3 with their own SHA256SUMS). `builder/builder-thread-*.txt` are the Builder thread exports. `builder/LOCAL-ONLY-ARTIFACTS.txt` lists the files kept local (Playwright artifacts, files ≥ 200 KiB, T3 settings backups, and git patch files whose headers carry an e-mail address) by SHA-256, so nested Builder manifests that name them cannot be re-checked inside git for those entries.
- `review/` — Astra briefs 1–4, verdicts `astra-review/astra-round1.md`–`astra-round4.md`, Astra's round 2 Comfort control, thread exports.
- `owner-approval-record.md` — every owner decision, verbatim.
- `SHA256SUMS.txt` — every file in this folder except itself.

Open playtest risks carried: R-026 (End Week time), R-031, R-032, R-033 (bundle over budget). Smoke runs on Chromium only.

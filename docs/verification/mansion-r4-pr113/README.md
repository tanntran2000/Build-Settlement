# Mansion R4 PR #113 verification evidence

- **PR:** https://github.com/tanntran2000/Build-Settlement/pull/113 — furniture (16-piece catalog, buy/move/sell, fit and hobby bonuses, per-stat cap 5), Training Yard, Furnish panel and Training Yard UI, room upkeep by level.
- **Tested head:** `11f68138d4a0985565c35b30d129e5c272d455c7`, tree `de2ba9e372320c0ace3f4b0b37d728f896da747a`. Merge commit with parents `4f0c393` (correction 37 line) and `27ea1c9` (main after DEPS-01).
- **Base:** `main` `27ea1c99f37add27c1a33168bcf88e32891a7091`, tree `2445212c0a56a456802535ad4970924eebe7891d`. 11 commits, 48 files (+1,544/−135) against `main`. Ruleset stays `tile-society-15`, no save upgrade.
- **Plan:** `docs/superpowers/plans/2026-11-28-mansion-rooms.md` on `docs/mansion-design`, approved `150131e`, R4 corrections 19–38, binding `391796e` (SHA-256 `62eaadbde718c6858d346f360e6909bae8c9b7204fdbc57e16374f262e89bc9b`). **Spec:** `docs/superpowers/specs/2026-11-28-mansion-rooms-design.md` v0.1 (G1 `e18e7ac`).
- **Tester:** Claude (Orchestrator/Tester), 2026-11-30 to 2026-12-02. **Builder:** Codex Sol 6.1 xhigh (T3 thread `mcp:e542f240-b606-4719-90b6-d07235b08d73`; the first thread `mcp:4b73fc59-40ef-477d-8c5c-b32fed83280c` on Sol 6.2 stopped at the weekly usage limit before any commit). **Reviewer:** Astra 6.2 high (round 1 `mcp:ffc11ea6-0322-4a60-b7fd-ec464d73a5f2`, round 2 `mcp:73a62ed7-b76d-4b8d-bf8a-db1d71a9b497`, round 3 `mcp:69f185e5-1668-4fc2-be32-50b79cbbcc08`, round 4 `mcp:3ae8ba89-cf00-44db-b0ce-15f3bc8d6d76`, round 5 `mcp:3a364749-fbd1-45ac-96a6-431a3cccd08b`).

## Results at `11f6813`

| Check | Who | Result |
|---|---|---|
| Gate 1 `git diff --check origin/main...HEAD` | Claude | exit 0 |
| Gate 2 `npm run lint` | Claude | exit 0 |
| Gate 3 `npm run typecheck` | Claude | exit 0 |
| Gate 4 `npm run check:architecture` | Claude | exit 0 |
| Gate 5 `npm run test:architecture` | Claude | exit 0, 154/154 |
| Gate 6 `npm test` | Claude | exit 0, 3,701/3,701 tests, 177 files |
| Gate 7 `npm run build` | Claude | exit 0 |
| `CI=1 npm run test:smoke` | Claude | exit 0, 469/469, 41.6 min |
| Merge checks, `npm ci`, `npm audit` | Builder | merge clean; only `package-lock.json` changed vs `4f0c393` (3 lines, cross-spawn 7.0.6 → 7.1.2, byte-identical to the DEPS-01 delta); audit 0 vulnerabilities (`builder/local-drafts/delivery/c38-merge/`) |
| Required CI at this head | GitHub | **quality-gate success**, run 46665199919 (job 142705142741); claude-review success, run 46665200011 |
| Independent review | Astra | rounds 1–3 FAIL (fixed); round 4 `0163ec5` PASS; **round 5 `11f6813` PASS, 0 findings** (correction 37 line and the merge of `main`) |

Claude run 2 (`claude-tester/gates-smoke-11f6813-run2.txt`): 2026-12-02 01:25:15–02:10:54Z, clean tree, ports 4173/4174 free, keep-awake on, quiet record mean CPU 11.8 % (`claude-tester/quiet-machine-before-11f6813-run2.txt`, rule mean ≤ 15 %). Owner: "chạy tiếp đi".

Claude run 1 at the same head (`claude-tester/gates-smoke-11f6813.txt`, from 2026-12-01 14:18:58Z): gates 1–7 exit 0; the smoke was cut at 279/469 with 0 failures when the shell died (`fork: Resource temporarily unavailable`) during a Claude session restart. It is kept as a record, not as a result. A first try of run 2 never sampled the CPU because of a quoting error in Claude's wait script and ran no gate; the fixed sampler and loop are `claude-tester/quiet-sample.ps1` and `quiet-then-run.sh`.

Earlier Claude runs: `9112b09` gates 1–7 exit 0, smoke 461/461; `781cff8` gates 1–7 exit 0, smoke stopped as superseded; `3953943` and `0163ec5` gates 1–7 exit 0, smoke 469/469.

## Required CI history (corrections 37, 38)
- `0163ec5`, run 46563989393: smoke 467/469. `mansion-furniture.spec.ts:14` (1280, 1600) reloaded 2.7 ms after "Save locally" returned, before the asynchronous save ended. Correction 37 adds one test line that waits for "Saved in this browser." before the reload; no product, timeout or retry change. Builder commit `4f0c393`; its first validation stopped on a busy machine (HOLD), then the re-run gave gates 1–7 exit 0 and smoke 469/469 (`builder/local-drafts/delivery/ci-fix/`).
- `4f0c393`, run 46601272396: failed only at `npm audit` (GHSA-ghv9-86vm-4v8m, cross-spawn 7.0.6, dev-only via eslint), before any test; `main` had the same lockfile. Correction 38: DEPS-01 (PR #114, merged as `27ea1c9`, main CI green) fixed the lockfile on `main`, then the Builder merged `main` into this branch.
- `11f6813`, run 46665199919: success.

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

  The round 3 fix (`e0271d9`, `0163ec5`), the correction 37 line and the merge of `main` change no product code; no perf re-run (corrections 33, 37, 38). R-026 stays open (`docs/playtest-risk-register` `8155ba5`).
- Bundle JS+CSS gzip 205,807 B at `4f0c393` (Builder `delivery/ci-fix/rerun/`, same payload as `0163ec5`; only the build-SHA literal differs) vs the 200,000 B budget. The overshoot is accepted for R4 only ("Duyệt cả hai", correction 25); R-033 tracks the code-split. The DEPS-01 lockfile change leaves the build byte-identical (DEPS-01 evidence `docs/verification/deps-01-pr114/`).

## Review history (AGENTS.md §4)
- Step 0 HOLD → seven owner answers → correction 20. Fixture HOLDs → corrections 21–24. Keyboard and bundle → 25. Perf HOLD → one optimization round (26) → accepted (27).
- Round 1 FAIL → fix round 1 `781cff8` (correction 28, "Sửa cả 10"); perf accepted (29).
- Round 2 FAIL → fix round 2 `3953943` (correction 30, "Sửa cả 4"); Comfort test setup round (31); perf accepted (32).
- Round 3 FAIL (R3-1: Workshop panel threw on a payroll overflow in an imported save) → owner-authorized extra fix round (33, "Sửa thêm 1 vòng"); three test-only HOLDs released by 34–36 ("Duyệt sửa test", "Duyệt 1 dòng", "Duyệt guard") → `e0271d9`, `0163ec5`.
- Round 4 → PASS. Required CI failures → corrections 37 and 38 → `4f0c393`, `11f6813`. Round 5 → PASS.

Existing test and fixture bytes changed only by the 46 correction 20 `existingByteChanges`, the correction 21 line, the two correction 22 setups, the one correction 36 guard and the one correction 37 line; the 27 frozen pins keep their bytes (re-checked by Astra in round 4).

## Layout
- `claude-tester/` — gate runner, quiet-machine sampler and records, gate 1–7 + smoke logs at `9112b09`, `781cff8` (smoke stopped), `3953943`, `0163ec5` and `11f6813` (run 1 cut, run 2 complete).
- `builder/local-drafts/` — binding plans (corrections 19–38) and spec, Step 0 brief, HOLD and byte inventory, research notes, HOLD answers and fix briefs, Builder delivery (RED/GREEN, gate logs, scope and byte proofs, calibration, perf, fix rounds 1–3, `ci-fix/` for correction 37, `c38-merge/` for correction 38, each with its own SHA256SUMS). `builder/builder-thread-*.txt` and `builder/local-drafts/builder-thread-e542f240-final.txt` are the Builder thread exports. `builder/LOCAL-ONLY-ARTIFACTS.txt` lists the files kept local (Playwright artifacts, CI trace files and other files ≥ 200 KiB, T3 settings backups, and git patch files whose headers carry an e-mail address) by SHA-256, so nested Builder manifests that name them cannot be re-checked inside git for those entries.
- `review/` — Astra briefs 1–5, verdicts `astra-review/astra-round1.md`–`astra-round5.md`, Astra's round 2 Comfort control, thread exports.
- `owner-approval-record.md` — every owner decision, verbatim.
- `SHA256SUMS.txt` — every file in this folder except itself.

Open playtest risks carried: R-026 (End Week time), R-031, R-032, R-033 (bundle over budget). Smoke runs on Chromium only.

# Mansion R3 PR #112 verification evidence

- **PR:** https://github.com/tanntran2000/Build-Settlement/pull/112 — Player needs (stress, Lust, Arousal), Concubine and Wife roles, the Wife's death save, Master Suite and Dungeon terms, stress penalty on Order targets.
- **Tested head:** `238712456afa98c4cb9aff5925f264162e59ca58`, tree `2809ad0ecab5d01de194ce1ee618cc97c5558f07`.
- **Base:** `main` `ac47c9cb9957e37a8e0cb2466b54fbf79a8c57fb`, tree `1b9a6b1a892f188400379539a1806c31b90dc0d7`. 8 commits, 44 files (+1,324/−164). Ruleset stays `tile-society-15`, no save upgrade.
- **Plan:** `docs/superpowers/plans/2026-11-28-mansion-rooms.md` on `docs/mansion-design`, approved `150131e`, R3 corrections 11–18, binding `90b9d6b` (SHA-256 `16132239ca2133a2a22c23c49ca7865be548ece2acb28633fb21fcb308bbc7d1`). **Spec:** `docs/superpowers/specs/2026-11-28-mansion-rooms-design.md` v0.1 (G1 `e18e7ac`).
- **Tester:** Claude (Orchestrator/Tester), 2026-11-29. **Builder:** Codex Sol 6.2 xhigh (T3 thread `mcp:8f8eb18b-1e9c-43a3-b618-f3da6ba28127`). **Reviewer:** Astra 6.2 high (round 1 `mcp:cadcd25e-3cf1-4cf0-835e-8ceb48253e36`, round 2 `mcp:ef4f71fd-3a84-4541-9e37-8d2f9a1e9903`, round 3 `mcp:2f4ddbcd-3b38-4013-82ba-aa966cf835e1`).

## Results at `2387124`

| Check | Who | Result |
|---|---|---|
| Gate 1 `git diff --check origin/main...HEAD` | Claude | exit 0 |
| Gate 2 `npm run lint` | Claude | exit 0 |
| Gate 3 `npm run typecheck` | Claude | exit 0 |
| Gate 4 `npm run check:architecture` | Claude | exit 0 |
| Gate 5 `npm run test:architecture` | Claude | exit 0, 154/154 |
| Gate 6 `npm test` | Claude | exit 0, 3,618/3,618 tests, 169 files |
| Gate 7 `npm run build` | Claude | exit 0 |
| `CI=1 npm run test:smoke` | Claude | exit 0, 459/459 first run, 40.7 min |
| Gates 1–7 + full smoke | Builder | exit 0 at the same head; smoke 459/459 (`builder/local-drafts/delivery/fix-r2/exact-head-gates-first.txt`) |
| Required CI at this head | GitHub | quality-gate pass (18m43s), claude-review pass |
| Independent review | Astra | round 1 `a47773e` FAIL (0 P0, 0 P1, 3 P2, 1 P3); round 2 `eda80e7` FAIL (1 P2); **round 3 `2387124` PASS, 0 findings** |

Claude run: 2026-11-29 09:50:23–10:36:05Z, clean tree, ports 4173/4174 free, CPU 4 % at start after settling, keep-awake on; Astra round 3 (read-mostly, no Playwright) ran in parallel (`claude-tester/quiet-machine-before-2387124.txt`). No re-run was needed. Earlier Claude runs: `a47773e` gates 1–7 exit 0, smoke stopped after the round-1 FAIL; `eda80e7` gates 1–7 exit 0, smoke stopped after the round-2 FAIL (33 passed before the stop; later `x` lines come from killing the preview servers, not from the code; that log is local-only, ≥ 200 KiB).

## Performance (R-026)
- Isolated `runMansionWeek` median 0.0046 ms Normal and Easy at `a47773e`; 0.0046 / 0.0041 ms at `eda80e7` (owner rule ≤ 0.05 ms).
- Paired End Week, 100 NPCs plus a full Mansion, 16 alternating blocks of 24 dispatches per side with a matched A/A control (correction 8 item 3), base `ac47c9c`: at `a47773e` +0.7649 ms median / +4.8324 ms p95 Normal, +0.4362 / +1.3822 ms Easy (`delivery/R3.4/R3-PERF-HOLD.md`); at `eda80e7` +0.5700 / +1.0907 ms Normal, +0.2304 / +6.0174 ms Easy (`delivery/fix-r1/README.md`).
- CPU profile (correction 14): same simulation work on base and head (116 clone calls with matching ordered payload digests, 400 NPC rows and 300 profile rows validated, same branches); R3's own work about 0.03–0.07 ms; larger shifts in shared validation and clone code with signs that flip between difficulties; no avoidable R3 overhead (`delivery/R3.4/attribution/README.md`). CPU and heap profiles stay local (listed below).
- The owner accepted the measured shift (correction 15, and correction 17 for the fix round). The `2387124` fix is UI-only. R-026 stays open with a Mansion R2/R3 addendum (`docs/playtest-risk-register` `2ddda1a`); no threshold changed.

## Review history (AGENTS.md §4)
- Step 0 HOLD → seven owner answers → correction 11. Golden HOLD → target offset (correction 12) → second golden HOLD → approved golden `2c328369…` and Suite refusal line (correction 13).
- R3.4 perf HOLD → profile (correction 14) → accepted (correction 15).
- Round 1 FAIL → fix round 1 `eda80e7` (correction 16, "Duyệt sửa cả 4"); perf re-run HOLD → accepted (correction 17).
- Round 2 FAIL (Planning forecast at the zero-penalty boundary) → fix round 2 `2387124` (correction 18, "Sửa theo A").
- Round 3 → PASS.

Existing test and fixture bytes changed only by the twelve correction 11 substitutions and the two correction 13 items (golden SHA-256 `2c3283692ee64aa66910c6687050f24e6fa5dc7c9b7e30b1f33069f83d42fbf1`, `mansion-view.test.ts:30`); 121 persistence pins, golden generator, timeouts and the Hospital-upkeep mutation guard unchanged. Astra checked each in every round.

## Layout
- `claude-tester/` — gate runner, quiet-machine records, gate 1–7 + smoke logs at `a47773e` (stopped) and `2387124`.
- `builder/local-drafts/` — binding plans (corrections 11–18) and spec, Step 0 brief, HOLD and byte inventory, answers and fix briefs, Builder delivery for R3 (RED/GREEN, gate logs, scope and byte proofs, calibration, perf, attribution, fix rounds 1–2, their own SHA256SUMS), Builder thread export, the dot advance notice. `builder/LOCAL-ONLY-ARTIFACTS.txt` lists 219 files kept local (CPU and heap profiles, Playwright traces, files ≥ 200 KiB, T3 settings backups) by SHA-256, so the nested Builder manifests that name them cannot be re-checked inside git for those entries.
- `review/` — Astra briefs 1–3, verdicts `astra-review/astra-round1.md`–`astra-round3.md`, thread exports.
- `owner-approval-record.md` — every owner decision, verbatim.
- `SHA256SUMS.txt` — every file in this folder except itself.

Open playtest risks carried: R-026, R-028, R-031, R-032 (new: city-only Planning forecast ignores law terms, pre-existing, out of R3 scope). Smoke runs on Chromium only.

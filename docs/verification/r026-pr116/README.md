# R-026 PR #116 verification evidence

- **PR:** https://github.com/tanntran2000/Build-Settlement/pull/116 — `perf(simulation): one input check per Character Life command (R-026)`. 7 files under `packages/simulation`, +435/−222.
- **Tested head:** `afcfa575c063930f110f1a918e04097bd1d7745d`, tree `8a220bcbfdd2a088d12e9ea483dc1fcb6f7454af`, branch `perf/r026-end-week`.
- **Base:** `main` `e2f4b781cde09950458cf92067aad5e317656b64`, tree `74af591e4a9567559b543e47b4054546bb145730`.
- **WP:** `docs/superpowers/plans/2026-12-02-r026-end-week-perf.md` on `docs/r026-perf` at `4a894cbba253f53d79e0bc0dc5d677303bae76db` (Corrections 1–6; copy `binding-wp-4a894cb.md`). Owner decisions, verbatim: `owner-approval-record.md`.
- **Tester:** Claude (Orchestrator/Tester), 2026-12-04. **Builder:** Codex Sol 6.1 xhigh (T3 `mcp:f168af14-7326-462e-9146-d30498e80e61`). **Reviewer:** Astra 6.2 high (round 1 `mcp:88a71a4f-437e-486b-b954-d4a51c21b58c`, round 2 `mcp:69c94d5b-053d-4733-a82e-8bf3c45497cf`, round 3 `mcp:afbcb276-b15a-4d6b-968f-5076e0388acd`).

## Results at `afcfa57`

| Check | Who | Result |
|---|---|---|
| Gate 1 `git diff --check origin/main...HEAD` | Claude | exit 0 |
| Gate 2 `npm run lint` | Claude | exit 0 |
| Gate 3 `npm run typecheck` | Claude | exit 0 |
| Gate 4 `npm run check:architecture` | Claude | exit 0 |
| Gate 5 `npm run test:architecture` | Claude | exit 0, 154/154 |
| Gate 6 `npm test` | Claude | exit 0, 3,716/3,716 tests, 178 files |
| Gate 7 `npm run build` | Claude | exit 0 |
| `CI=1 npm run test:smoke` | Claude | exit 0, 469/469, 42.5 min |
| Predeclared perf rule D7 (base vs head, 100 NPCs) | Claude | **met**: median Normal 44.39 → 29.11 ms, Easy 44.35 → 29.07 ms; noise 1.48 / 1.28 ms; result hashes equal for base and head (Normal `4a567b4c…`, Easy `16c3464a…`) |
| Bundle (JS+CSS gzip) vs `main` | Claude | 205,723 → 205,794 B, +71 B, within the 1,024 B budget |
| Host sleep check | Claude | 0 Kernel-Power / Power-Troubleshooter events in 03:50Z–05:00Z |
| Patch check, apply, typecheck, simulation tests, commit, gates 1–7, smoke, push | Builder | all exit 0; 1,428 simulation; 3,716 unit; smoke 469/469, 42.7 min; remote equals `afcfa57` |
| Independent review | Astra | round 1 FAIL (3 P1) → Correction 5; round 2 FAIL (2 P1) → Correction 6; **round 3 PASS, 0 P1/P2** (`review/astra-round3.md`, SHA-256 `8190231ed897e3d9c83c9c47bee8ee915381de037b11b87f82f6fd482596436a`) |

Claude run times (UTC, 2026-12-04): perf 03:54:40Z–04:02:58Z (quiet reached, mean CPU 4.8 %); gates 04:09:18Z–04:12:49Z (quiet mean 1.2 %); smoke 04:12:56Z–04:55:35Z (quiet mean 3.6 %). Astra round 3 (read-only git, no build or test) ran from 04:03Z alongside the gates. The worktree was clean at the tested head before and after each phase (runner checks in the logs).

Perf note: the base median differs between runs on this laptop (Easy base 67.49 ms at the `bcb602c` run, 59.38 ms at `82baa78`, 44.35 ms at `afcfa57`). D7 compares base and head inside one run with interleaved pairs, so each verdict stands on its own run; all three runs met the rule.

## History (all HOLDs released by the owner)
- `bcb602c` (Tasks 1–2 + type fix): perf met, gates and smoke passed; Astra round 1 FAIL, 3 P1 parity breaks from the WP design (HOLD 9) → Correction 5.
- `82baa78` (Correction 5): perf met (after HOLD 10, machine never quiet); Astra round 2 FAIL, 2 P1 needing changing Proxy inputs (HOLD 11) → Correction 6 (one code fix, one owner scope decision).
- `afcfa57` (Correction 6): everything above.

## Layout
- `claude-tester/final-afcfa57/` — gate 1–7 log, smoke log, quiet records, tested head, runner config, sleep check, bundle delta and its script.
- `claude-tester/perf/` — predeclared `r026-rule.mjs`, `r026-measure.mjs`, `perf-predeclared.json`; per head the run script, quiet record, run log, summary and (for `afcfa57`) raw paired runs.
- `claude-tester/dry-run/` — Claude's RED/GREEN dry-runs and patches for Corrections 5 and 6.
- `claude-tester/earlier-heads/` — Tester runner logs at `bcb602c` and `82baa78` (superseded), earlier bundle delta.
- `builder/` — the Builder's delivery folder (runner logs for every release, own README and SHA256SUMS) and Claude's release briefs.
- `review/` — Astra briefs and verdicts, rounds 1–3.
- `SHA256SUMS.txt` — every file in this folder except itself.

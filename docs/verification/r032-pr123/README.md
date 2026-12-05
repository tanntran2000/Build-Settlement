# R-032 PR #123 verification evidence

- **PR:** https://github.com/tanntran2000/Build-Settlement/pull/123 — `fix(ui): forecast report-phase Order targets from next week's planning (R-032)`. 2 files, +42/−1: `packages/ui/src/society-view.ts` (+7/−1), new `packages/ui/src/__tests__/r032-report-order-forecast.test.ts` (+35).
- **Tested head:** `c33984b51fd3282d3529aa958667284ee7150234`, tree `67c76db693e6c0c85d411f626c73d09f6edbc08f` (= the WP's result tree).
- **Base:** `main` `73694fdae8c08db7e19f4148131d658c7b248ebb` (PR #120 merge), tree `c21a22858274a0c57945e209d23f0ff1652fa6e0`.
- **WP:** `docs/superpowers/plans/2026-12-06-r032-report-order-forecast.md` on `docs/r032` at `8cbf8fd` (SHA-256 `743641d8df01a7d710c4aa94296c289916cb868c1e905a827349040b65d3b073`); dry run `docs/verification/r032-dryrun/`. Owner decisions, verbatim, in `owner-approval-record.md`.
- **Tester:** Claude (Orchestrator/Tester), 2026-12-05 UTC. **Builder:** Codex Sol 6.1 xhigh priority (T3 thread `mcp:795a148e-b5b5-49c1-a42a-197ca15d95a2`). **Reviewer:** Astra 6.2 high priority (round 1 `mcp:fea57909-6c10-4e9a-8307-68909734a58a`).

## What changed
In the report phase (after End Week, before "Plan next week"), `planningOrderCity` now runs `NEXT_WEEK` on a `structuredClone` of the session and reuses the Planning forecast's targets. With Curfew active the Information window now shows Security target 20 (it showed 10), equal to week 2's Planning forecast and End Week. The report keeps its own Order values; the session is not mutated; a failed `NEXT_WEEK` keeps today's rows.

## Results at `c33984b`

| Check | Who | Result |
|---|---|---|
| RED (test only, on `73694fd`) | Builder | 1 failed: `expected [ 10, +0, 50 ] to strictly equal [ 20, +0, 50 ]` |
| GREEN (R-032 + Mansion forecast tests) | Builder | 8/8 passed |
| Patch, blob, tree, commit checks | Builder | patch SHA-256 as the WP; blobs `cf12e1bc…` / `668ab585…`; tree `67c76db…`; committed blobs 0 CR bytes; diff 2 files +42/−1 |
| Gates 1–7 + full `CI=1` smoke | Builder | 20 runner phases, all exit 0 (RED exit 1 expected); unit 3,720/3,720 (180 files), architecture 154/154; smoke 473/473 (40.0 min); remote equals `c33984b` |
| Gate 1 `git diff --check origin/main...HEAD` | Claude | exit 0 |
| Gate 2 `npm run lint` | Claude | exit 0 (`--max-warnings=0`) |
| Gate 3 `npm run typecheck` | Claude | exit 0 |
| Gate 4 `npm run check:architecture` | Claude | exit 0 |
| Gate 5 `npm run test:architecture` | Claude | exit 0, 154/154 |
| Gate 6 `npm test` | Claude | exit 0, 3,720/3,720 tests, 180 files |
| Gate 7 `npm run build` | Claude | exit 0 |
| `CI=1 npm run test:smoke` | Claude | exit 0, 473/473, 38.7 min |
| Host sleep check | Claude | 0 Kernel-Power / Power-Troubleshooter events in 19:10:36Z–19:52:49Z |
| Required CI | GitHub | **quality-gate success**, run 47552604366 (audit pass, 3,720 unit, 473 smoke; entry JS 182.72 kB gzip); claude-review success, run 47552604406 |
| Independent review | Astra | **round 1 PASS**, 0 P1/P2, 3 P3 notes (below) |

Claude run: quiet record mean CPU 5.6 % (rule mean ≤ 15 %, ports 4173/4174 free); setup `npm ci` exit 0 at the head; gates + smoke 19:10:36–19:52:49Z on a clean tree. Astra (read-only, git objects only) ran in parallel with the Dependabot #122 Tester and ran no build or test.

## Builder HOLD 1
The Builder's first runner call had no phase argument (TypeError in the runner, exit 1) before any repository command; nothing changed. Owner, verbatim: "Duyệt chạy lại". The rerun started from step 1 and every later call named its phase. `builder/delivery/runner/HOLD-1.txt`, `builder/release-1-message.md`.

## Astra P3 notes
- The `NEXT_WEEK` failure fallback (for example a fallen city) is verified by source reading, not by a test; `structuredClone` is outside a try block, so "never throws" holds for the app's cloneable session data.
- WP D2 (a pending crisis card is not answered in the projection) has no direct test; the forecast can change after the player chooses the card.
- Opening latency of the Information window in the report phase on a large save is not measured (one extra clone + one `NEXT_WEEK` before the existing End Week dry run).

## Layout
- `builder/` — Builder brief, WP copy, release message, thread export, `delivery/` (README, runner logs, `runner-exits.json`, own `SHA256SUMS.txt`; `red/` holds Claude's dry-run patch and logs).
- `claude-tester/` — Tester script, setup log, quiet record, gate 1–7 + smoke log, power-event check, PR checks.
- `review/` — Astra brief, verdict `astra-round1.md` (SHA-256 `5207532b2a4b1ffef78508c2130a4dd8d4feef9924ae704dc11a16c0e3af4aca`), thread export.
- `owner-approval-record.md`.
- `SHA256SUMS.txt` — every file in this folder except itself.

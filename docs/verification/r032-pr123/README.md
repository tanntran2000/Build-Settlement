# R-032 PR #123 verification evidence

- **PR:** https://github.com/tanntran2000/Build-Settlement/pull/123 — `fix(ui): forecast report-phase Order targets from next week's planning (R-032)`. 2 files, +42/−1: `packages/ui/src/society-view.ts` (+7/−1), new `packages/ui/src/__tests__/r032-report-order-forecast.test.ts` (+35).
- **Head for G5:** `9cb99e2ca5a72f3eb702042d6cc39c4100ac1650`, tree `ca0fb670d702804c1e37d5e95a61f22c1c41706a`: GitHub's merge of `main` `8d01c9e` (PR #122 merge) into the branch, so the branch is up to date as main's strict protection requires (owner: "Duyệt test lại"). Re-tested at this head (section below).
- **Base now:** `main` `8d01c9ebd4ab79d2790e84f4bf201185f1e6cff9`, tree `9a08fac85df3c9399a074b491e25e03476c66f2e`.
- **First tested head:** `c33984b51fd3282d3529aa958667284ee7150234`, tree `67c76db693e6c0c85d411f626c73d09f6edbc08f` (= the WP's result tree), base `main` `73694fdae8c08db7e19f4148131d658c7b248ebb` (PR #120 merge), tree `c21a22858274a0c57945e209d23f0ff1652fa6e0`.
- **WP:** `docs/superpowers/plans/2026-12-06-r032-report-order-forecast.md` on `docs/r032` at `8cbf8fd` (SHA-256 `743641d8df01a7d710c4aa94296c289916cb868c1e905a827349040b65d3b073`); dry run `docs/verification/r032-dryrun/`. Owner decisions, verbatim, in `owner-approval-record.md`.
- **Tester:** Claude (Orchestrator/Tester), at `c33984b` 2026-12-05 UTC, at `9cb99e2` 2026-12-06 UTC. **Builder:** Codex Sol 6.1 xhigh priority (T3 thread `mcp:795a148e-b5b5-49c1-a42a-197ca15d95a2`). **Reviewer:** Astra 6.2 high priority (round 1 `mcp:fea57909-6c10-4e9a-8307-68909734a58a`, round 2 `mcp:098cdb0e-34a3-43b3-8112-2e038f94e735`, round 3 `mcp:3ba8fa47-6369-42bb-8ccd-8540692f792b`).

## What changed
In the report phase (after End Week, before "Plan next week"), `planningOrderCity` now runs `NEXT_WEEK` on a `structuredClone` of the session and reuses the Planning forecast's targets. With Curfew active the Information window now shows Security target 20 (it showed 10), equal to week 2's Planning forecast and End Week. The report keeps its own Order values; the session is not mutated; a failed `NEXT_WEEK` keeps today's rows.

## Re-test at `9cb99e2` (2026-12-06, after the branch update)

Branch update (`claude-tester/branch-update-9cb99e2.txt`): `gh pr update-branch 123` made merge commit `9cb99e2` (parents `c33984b`, `8d01c9e`). Its tree `ca0fb67` equals `git merge-tree --write-tree 8d01c9e c33984b` computed before the update. The PR's own change is unchanged: `git diff 8d01c9e...9cb99e2` is the same 2 files, +42/−1, with the same `git patch-id` as `git diff 73694fd c33984b`. The update brings in only PR #122's 3 package files.

Tester script `claude-tester/tester-run-9cb99e2.sh`; gate runner `claude-tester/run-gates-ci-utc.sh` (UTC start and end, exit code and seconds for every command); quiet sampler `claude-tester/quiet-sample.ps1`. Quiet record: mean CPU 4.6 %, ports free.

| Check | UTC start → end | Result |
|---|---|---|
| Setup: `npm ci`, `npx playwright install chromium` (Playwright 1.65.1) | → 04:40:55Z | exit 0 each (`setup-9cb99e2.txt`) |
| Gate 1 `git diff --check origin/main...HEAD` (origin/main = `8d01c9e`) | 04:42:41Z → 04:42:41Z | exit 0 |
| Gate 2 `npm run lint` | 04:42:41Z → 04:43:00Z | exit 0 |
| Gate 3 `npm run typecheck` | 04:43:00Z → 04:43:43Z | exit 0 |
| Gate 4 `npm run check:architecture` | 04:43:43Z → 04:43:51Z | exit 0 |
| Gate 5 `npm run test:architecture` | 04:43:51Z → 04:44:31Z | exit 0, 154/154 |
| Gate 6 `npm test` | 04:44:31Z → 04:45:51Z | exit 0, 3,720/3,720 tests, 180 files |
| Gate 7 `npm run build` | 04:45:51Z → 04:46:20Z | exit 0 |
| `CI=1 npm run test:smoke` | 04:46:20Z → 05:27:04Z | exit 0, 473/473, 40.6 min |
| Host sleep check | 04:42:41Z → 05:27:04Z | 0 Kernel-Power / Power-Troubleshooter events |
| Required CI at `9cb99e2` | GitHub | **quality-gate success**, run 47609298402 (audit pass attempt 1/3, 3,720 unit, 473 smoke; entry JS 187.02 kB gzip); claude-review success, run 47609298468 (`pr-checks-9cb99e2.txt`) |

The runs at `c33984b` below used `claude-tester/run-gates-ci.sh` (exit code and seconds per command, UTC for the whole run); that head is superseded by `9cb99e2`.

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

## Astra round 2 and HOLD 2
Astra round 2 at `9cb99e2` (evidence `bbdf499`) passed the code, the merge (tree = merge-tree prediction, same patch-id), the Tester logs and both CI runs, and found no interaction between PR #122's updates and this change; round 1's three P3 notes still apply. Its only P1: the top-level `SHA256SUMS.txt` left out `builder/delivery/SHA256SUMS.txt` (the Builder's own manifest, itself 33/33). Cause: Claude's manifest command excluded every file named `SHA256SUMS.txt`, not only the top-level one; the same gap was in `9d43eca`. Owner, verbatim: "Duyệt sửa manifest". The manifest is now generated with `find . -type f ! -path ./SHA256SUMS.txt` and checked for path-set equality. `HOLD-2.md`, `review/astra-round2.md` (SHA-256 `e236886296a3cce0ddfc68041e892df16b2d15c8a8763e4c448246747f02fe3c`).

## Astra round 3: PASS
Astra 6.2 high round 3 (thread `mcp:3ba8fa47-6369-42bb-8ccd-8540692f792b`, head `9cb99e2`, evidence `5f3e349`): **VERDICT: PASS**, no P1 or P2. Round 2's P1 is resolved: the top-level manifest lists all 63 eligible paths with 0 missing, extra or duplicate, 63/63 hashes match the git blobs, and `builder/delivery/SHA256SUMS.txt` verifies 33/33; owner record, README, live PR body and both CI checks agree. P3: a Markdown hard break (two trailing spaces) in `review/astra-round2-thread.txt`, kept as exported; round 1's three P3 notes carry forward. `review/astra-round3.md` (SHA-256 `37cbdca955d3f8a4a8fdf0cecac40a6bf7be3d66bcad7ec28f3a0b54b5bb3948`).

## Builder HOLD 1
The Builder's first runner call had no phase argument (TypeError in the runner, exit 1) before any repository command; nothing changed. Owner, verbatim: "Duyệt chạy lại". The rerun started from step 1 and every later call named its phase. `builder/delivery/runner/HOLD-1.txt`, `builder/release-1-message.md`.

## Astra P3 notes
- The `NEXT_WEEK` failure fallback (for example a fallen city) is verified by source reading, not by a test; `structuredClone` is outside a try block, so "never throws" holds for the app's cloneable session data.
- WP D2 (a pending crisis card is not answered in the projection) has no direct test; the forecast can change after the player chooses the card.
- Opening latency of the Information window in the report phase on a large save is not measured (one extra clone + one `NEXT_WEEK` before the existing End Week dry run).

## Layout
- `builder/` — Builder brief, WP copy, release message, thread export, `delivery/` (README, runner logs, `runner-exits.json`, own `SHA256SUMS.txt`; `red/` holds Claude's dry-run patch and logs).
- `claude-tester/` — at `c33984b` and at `9cb99e2`: Tester scripts, gate runners, quiet sampler, setup logs, quiet records, gate 1–7 + smoke logs, power-event checks, PR checks; branch-update record.
- `review/` — Astra briefs, verdicts `astra-round1.md` (SHA-256 `5207532b2a4b1ffef78508c2130a4dd8d4feef9924ae704dc11a16c0e3af4aca`), `astra-round2.md` and `astra-round3.md` (PASS), thread exports.
- `HOLD-2.md`, `owner-approval-record.md`.
- `SHA256SUMS.txt` — every file in this folder except itself.

# ROADMAP-01 PR #124 verification evidence

- **PR:** https://github.com/tanntran2000/Build-Settlement/pull/124 — "docs: current roadmap (2026-12-07) and tracker brought up to date". Docs only, 2 files, +959/−3: `docs/MASTER_ROADMAP.md`, `docs/INTERNAL_PROGRESS_TRACKER.md`.
- **Tested head:** `8e36b6dcedb519025c2816f64aed190ef1488c50`, tree `2e19dc80a8016541ee3c8fea02fef417dbb405d4`.
- **Base:** `main` `091750849c986650548a43d12299bedd58baaae5` (PR #123 merge).
- **Approval:** the owner approved the roadmap draft and asked for the tracker update; owner decisions, verbatim, in `owner-approval-record.md`. No Builder: Claude wrote the change.
- **Tester:** Claude (Orchestrator/Tester), 2026-12-07 UTC. **Reviewer:** Astra 6.2 high priority (see `review/` when added).

## What the PR changes
- **Roadmap:** a new top section "Current roadmap (2026-12-07)" (text in `content-check/new-section.md`). Older sections stay as history: one heading renamed from "Current release" to "Historical release", and the names of other games removed from two lines of the old Stage 2 list.
- **Tracker:** main's tracker stopped at PR #56. The PR brings in the G6 entries kept on branch `docs/codex-orchestrator-handoff` (head `1430a0a`, through R-032 #123), newest first, with a pointer to the roadmap. The content is moved, not rewritten: the line-by-line check (`content-check/content-check-8e36b6d.txt`) finds exactly one added pointer line and three fixes — a broken "?" in a heading replaced by "—", and two relative links to files that exist only on that branch replaced by commit permalinks.
- One fact differs from the draft the owner approved: the Maintenance row lists `#114–#120, #122, #123` instead of `#114–#123`, because Dependabot #121 was still open; a line says it is in progress. Disclosed in the PR body.

## Results at `8e36b6d`

| Check | UTC start → end | Result |
|---|---|---|
| Setup: `npm ci`, `npx playwright install chromium` (Playwright 1.65.1) | 01:52:22Z → 01:53:02Z | exit 0 each (`setup-8e36b6d.txt`) |
| Quiet machine (mean CPU ≤ 15 %, ports 4173/4174 free) | → 02:03:41Z | reached in round 5, mean 15 % (`quiet-machine-before-8e36b6d.txt`) |
| Gate 1 `git diff --check origin/main...HEAD` | 02:03:42Z → 02:03:42Z | exit 0 |
| Gate 2 `npm run lint` | 02:03:42Z → 02:03:57Z | exit 0 |
| Gate 3 `npm run typecheck` | 02:03:58Z → 02:05:33Z | exit 0 |
| Gate 4 `npm run check:architecture` | 02:05:33Z → 02:05:55Z | exit 0 |
| Gate 5 `npm run test:architecture` | 02:05:55Z → 02:07:36Z | exit 0, 154/154 |
| Gate 6 `npm test` | 02:07:36Z → 02:09:36Z | exit 0, 3,720/3,720 tests, 180 files |
| Gate 7 `npm run build` | 02:09:36Z → 02:10:54Z | exit 0 |
| Local `CI=1 npm run test:smoke` | 02:10:54Z → 03:12:29Z | **N/A under AGENTS.md §6** (owner: "B: ghi N/A theo §6"). The run is kept: 471 passed, 2 failed on timeouts, exit 1 (HOLD 1 below) |
| Diagnostic re-run of the 2 tests | 03:13:25Z → 03:19:08Z | 1 passed, 1 timed out again (`diag-rerun-2-tests-8e36b6d.txt`) |
| Host power check | 02:03:42Z → 03:12:29Z window | 2 Kernel-Power 105 (power source change) events, 02:17:38Z and 02:41:56Z (`sleep-check-8e36b6d.txt`) |
| Required CI `quality-gate` | GitHub | **pass**, run 47726623520 at the same head: audit pass 1/3, 3,720 unit, **smoke 473/473** (21.9 min); the two tests took 1.1 min and 27.8 s there (`ci-run-47726623520-excerpt.txt`) |
| `claude-review` (not required) | GitHub | pass, run 47726623503 (`pr-checks-8e36b6d.txt`) |
| Content check | Claude | tracker lines moved, not changed (except the pointer and three fixes); roadmap removes only the three lines named above; no other-game names in either file (`content-check/content-check-8e36b6d.txt`) |

## HOLD 1 and its release
The local full smoke had 2 timeouts (`character-life-boundary.spec.ts:282`, 240 s limit; `character-life-navigation.spec.ts:225`, 60 s limit). The PR changes no code; the same tests pass in CI at the same head. Diagnosis: the machine ran slower than in earlier runs (power source changes, other work running), and the 60 s test already used 47–48 s on this machine in the last four local runs. Owner, verbatim: "B: ghi N/A theo §6". Per §6 (docs-only PR, required CI at the same head ran the smoke), the local smoke is recorded as N/A (`claude-tester/smoke-na-reason.txt`); the failed run stays here. The thin local margin of the 60 s test is added to the playtest risk register. `HOLD-1.md`.

## Layout
- `claude-tester/` — Tester script `tester-run.sh`, gate runner `run-gates-ci-utc.sh`, quiet sampler `quiet-sample.ps1`, setup log, quiet record, gate 1–7 + smoke log, diagnostic re-run, power check, smoke N/A record, PR checks, CI excerpt.
- `content-check/` — the new roadmap section as written, and the content check.
- `HOLD-1.md`, `owner-approval-record.md`, `LOCAL-ONLY-ARTIFACTS.txt`.
- `SHA256SUMS.txt` — every file in this folder except itself.

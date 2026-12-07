# ROADMAP-01 PR #124 verification evidence

- **PR:** https://github.com/tanntran2000/Build-Settlement/pull/124 — "docs: current roadmap (2026-12-07) and tracker brought up to date". Docs only, 2 files, +957/−3 against `main`: `docs/MASTER_ROADMAP.md`, `docs/INTERNAL_PROGRESS_TRACKER.md`.
- **Tested head (round 2):** `33b7fb3cf022a25b7ebb0a60a6c2b294682eed90`, tree `be983c000db1429967ddd187a25c2629ff3b284b`.
- **Base:** `main` `1bfab4188f90bc538bab8fab77e1cf8af8d6731e` (Dependabot #121 merge), brought in by the merge commit `43ce2a0` (owner: "Duyệt test lại #124").
- **Round 1 head:** `8e36b6dcedb519025c2816f64aed190ef1488c50` (base `0917508`); its results stay below and in the `*-8e36b6d.txt` files.
- **Approval:** owner decisions, verbatim, in `owner-approval-record.md`. No Builder: Claude wrote the change.
- **Tester:** Claude (Orchestrator/Tester), 2026-12-07 UTC. **Reviewer:** Astra 6.2 high priority: round 1 FAIL (HOLD 2), round 2 **PASS** at `33b7fb3` (`review/`).

## What the PR changes
- **Roadmap:** a new top section "Current roadmap (2026-12-07)" (text at the tested head: `content-check/new-section-33b7fb3.md`; round 1 text: `content-check/new-section.md`). Older sections stay as history: one heading renamed from "Current release" to "Historical release", and the names of other games removed from two lines of the old Stage 2 list.
- **Tracker:** main's tracker stopped at PR #56. The PR brings in the G6 entries kept on branch `docs/codex-orchestrator-handoff` (head `1430a0a`, through R-032 #123), newest first, with a pointer to the roadmap. The content is moved, not rewritten: one added pointer line and three fixes (a broken "?" in a heading replaced by "—", two relative links replaced by commit permalinks) (`content-check/content-check-8e36b6d.txt`). The tracker blob is unchanged in round 2.
- **Round 2 fixes** (HOLD 2, owner: "Duyệt sửa cả 4"), commit `33b7fb3`, roadmap only: Maintenance row now `#114–#123`, Dependabot #121 named, finished 2026-12-07, "In progress" line removed; P7-E "(NTR route)"; P7-G "(also needs Expedition, see the queue)" and the Expedition queue line "P7-G needs it". Full diff in `content-check/content-check-33b7fb3.txt`.

## Results at `33b7fb3` (round 2)

| Check | UTC start → end | Result |
|---|---|---|
| Setup: `npm ci` | 03:41:46Z → 03:42:05Z | exit 0 (`setup-33b7fb3.txt`) |
| Gate 1 `git diff --check origin/main...HEAD` | 03:42:06Z → 03:42:06Z | exit 0 |
| Gate 2 `npm run lint` | 03:42:06Z → 03:42:25Z | exit 0 |
| Gate 3 `npm run typecheck` | 03:42:26Z → 03:43:45Z | exit 0 |
| Gate 4 `npm run check:architecture` | 03:43:45Z → 03:44:02Z | exit 0 |
| Gate 5 `npm run test:architecture` | 03:44:03Z → 03:45:19Z | exit 0, 154/154 |
| Gate 6 `npm test` | 03:45:19Z → 03:46:47Z | exit 0, 3,720/3,720 tests, 180 files |
| Gate 7 `npm run build` | 03:46:47Z → 03:47:16Z | exit 0 |
| Local `CI=1 npm run test:smoke` | — | **N/A under AGENTS.md §6** (owner: "B: ghi N/A theo §6"; docs-only PR; `smoke-na-reason-33b7fb3.txt`). Not run in round 2; the round 1 run is kept below |
| Required CI `quality-gate` | GitHub | **pass**, run 47744108202 at the same head: audit pass 1/3, 3,720 unit (180 files), **smoke 473/473** (22.3 min); the two round 1 timeout tests took 1.2 min and 27.6 s (`ci-run-47744108202-excerpt.txt`) |
| `claude-review` (not required) | GitHub | pass, run 47744108217 (`pr-checks-33b7fb3.txt`) |
| Content check | Claude | `content-check/content-check-33b7fb3.txt`: PR diff vs `main` is the 2 docs files; the update merge `43ce2a0` adds exactly main's #121 change (same `git patch-id` as `0917508..1bfab41`); the fix commit changes only the 4 approved roadmap lines; tracker blob unchanged; 0 other-game names in either file |

Gates run by `claude-tester/tester-run-r2.sh` with `claude-tester/run-gates-1to7-utc.sh` (gates 1–7, no smoke); log `claude-tester/gates-33b7fb3.txt`.

## Results at `8e36b6d` (round 1)

| Check | UTC start → end | Result |
|---|---|---|
| Setup: `npm ci`, `npx playwright install chromium` (Playwright 1.65.1) | 01:52:22Z → 01:53:02Z | exit 0 each (`setup-8e36b6d.txt`) |
| Quiet machine (mean CPU ≤ 15 %, ports 4173/4174 free) | → 02:03:41Z | reached in round 5, mean 15 % |
| Gates 1–7 | 02:03:42Z → 02:10:54Z | exit 0 each (154 architecture, 3,720 unit, build) (`gates-smoke-8e36b6d.txt`) |
| Local `CI=1 npm run test:smoke` | 02:10:54Z → 03:12:29Z | **N/A under AGENTS.md §6**. The run is kept: 471 passed, 2 failed on timeouts, exit 1 (HOLD 1) |
| Diagnostic re-run of the 2 tests | 03:13:25Z → 03:19:08Z | 1 passed, 1 timed out again (`diag-rerun-2-tests-8e36b6d.txt`) |
| Host power check | 02:03:42Z → 03:12:29Z window | 2 Kernel-Power 105 (power source change) events, 02:17:38Z and 02:41:56Z (`sleep-check-8e36b6d.txt`) |
| Required CI `quality-gate` | GitHub | pass, run 47726623520: smoke 473/473 (`ci-run-47726623520-excerpt.txt`) |
| Independent review | Astra | round 1 **FAIL** (thread `mcp:9b4e60b8-3f83-49dc-98e7-e456bb86a1d3`, `review/astra-round1.md`, SHA-256 `295bfa4d3b8c99a9e513e4e73f99d4e05152b92dd5bf025b159802388ff29ff1`): P1 #121 still "in progress" after it merged; P2 P7-G's Expedition prerequisite missing; P3 CI timing range |

## Astra round 2: PASS
Astra 6.2 high (thread `mcp:b3942002-2018-4ba9-8a81-c0c3292f211f`, head `33b7fb3`, evidence `abb3090`, `review/astra-round2.md`, SHA-256 `d68f94270fddbf887d0f8d20bf91e499171593bb0984deff0eba9d74e27eb96e`): round 1 P1–P3 closed; no P1 or P2. Checked: fix diff is exactly HOLD-2 fixes 1–3; update merge has main’s patch-id; tracker blob unchanged; gates 1–7 and §6 N/A at this head (CI 473/473); 31/31 hashes; UTF-8; no other-game names; five owner quotes in body and record.
- **P3 (note, not a change to this PR):** the tracker is imported from `1430a0a` (through #123), so its #122 entry still says #121 was waiting for the owner. #121’s G6 was recorded after this head, on the handoff branch at `d461332`; it goes into the next tracker update on main.

This section and the `review/astra-round2*` files were added after the round 2 review; the tested head and all other files are unchanged.

## HOLD 1 and its release
The round 1 local full smoke had 2 timeouts (`character-life-boundary.spec.ts:282`, 240 s limit; `character-life-navigation.spec.ts:225`, 60 s limit). The PR changes no code; the same tests pass in CI. Owner, verbatim: "B: ghi N/A theo §6". The failed run stays here; risk R-034 (thin local margin of the 60 s test) is on branch `docs/playtest-risk-register` (`8abbe47`). `HOLD-1.md` (CI range corrected to 20.8–28.0 s in round 2, Astra P3).

## HOLD 2 and its release
Astra round 1 FAIL, findings P1–P3. Owner, verbatim: "Duyệt sửa cả 4". Fixed in commit `33b7fb3` and in this evidence round. `HOLD-2.md`.

## Layout
- `claude-tester/` — round 2: `tester-run-r2.sh`, `run-gates-1to7-utc.sh`, setup and gate logs, smoke N/A record, PR checks, CI excerpt (`*-33b7fb3.txt`, `ci-run-47744108202-excerpt.txt`). Round 1: `tester-run.sh`, `run-gates-ci-utc.sh`, `quiet-sample.ps1` and the `*-8e36b6d.txt` files, `smoke-na-reason.txt`, `ci-run-47726623520-excerpt.txt`.
- `content-check/` — round 1 and round 2 checks, the round 2 script `content-check-r2.sh`, the new section at each head.
- `review/` — Astra round 1 and round 2 briefs, verdicts and thread exports.
- `HOLD-1.md`, `HOLD-2.md`, `owner-approval-record.md`, `LOCAL-ONLY-ARTIFACTS.txt`.
- `SHA256SUMS.txt` — every file in this folder except itself.

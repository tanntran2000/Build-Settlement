# Dependabot PR #121 verification evidence

- **PR:** https://github.com/tanntran2000/Build-Settlement/pull/121 — GitHub Actions group (author Dependabot): `actions/checkout`, `actions/setup-node` and `actions/upload-artifact` v4 → v7. 3 files, +6/−6: `.github/workflows/ci.yml` (checkout, setup-node, upload-artifact ×2), `claude-code-review.yml` (checkout), `claude.yml` (checkout).
- **Tested head:** `d9ad0c7b6f9fa27e9c70d905863cb9624c7012e3`, tree `407e970690bf5da9f22638570ec9497795114f9f`.
- **Base:** `main` `091750849c986650548a43d12299bedd58baaae5` (PR #123 merge). Dependabot rebased the PR onto it before the owner's go; no branch update by Claude.
- **Rule:** DEPS-03 WP (`docs/superpowers/plans/2026-12-05-deps-03-dependabot.md` on `docs/deps-03` at `1bc55d6`): D2 (an Actions PR is a major bump that edits `.github/workflows/` and needs the owner's own words before G5) and D5 (owner go → scope check → Claude Tester gates 1–7 + full `CI=1` smoke + bundle comparison → Astra → evidence here → G5). Owner decisions, verbatim, in `owner-approval-record.md` and `owner-decision.md`.
- **Tester:** Claude (Orchestrator/Tester), 2026-12-07 UTC. **Reviewer:** Astra 6.2 high priority (see `review/`). No Builder: Dependabot wrote the change.

## Scope (D5)

Every changed line is an action `uses:` line (`claude-tester/scope-check-d9ad0c7.txt`: 0 other changed lines). Triggers and runners are unchanged: GitHub-hosted `ubuntu-latest`; no `pull_request_target` or `workflow_run`; no `packageManager` field; `ci.yml` keeps `cache: "npm"`. Release notes v5–v7 checked against this use: no effect found (`claude-tester/actions-release-notes-summary.md`, Claude's summary without upstream text).

## Results at `d9ad0c7`

| Check | UTC start → end | Result |
|---|---|---|
| Setup: `npm ci`, `npx playwright install chromium` (Playwright 1.65.1) | 00:43:08Z → 00:43:51Z | exit 0 each (`setup-d9ad0c7.txt`) |
| Quiet machine (mean CPU ≤ 15 %, ports 4173/4174 free) | → 00:50:03Z | reached in round 3, mean 9.4 % (`quiet-machine-before-d9ad0c7.txt`) |
| Gate 1 `git diff --check origin/main...HEAD` | 00:50:03Z → 00:50:03Z | exit 0 |
| Gate 2 `npm run lint` | 00:50:03Z → 00:50:19Z | exit 0 |
| Gate 3 `npm run typecheck` | 00:50:19Z → 00:51:00Z | exit 0 |
| Gate 4 `npm run check:architecture` | 00:51:00Z → 00:51:07Z | exit 0 |
| Gate 5 `npm run test:architecture` | 00:51:08Z → 00:51:46Z | exit 0, 154/154 |
| Gate 6 `npm test` | 00:51:46Z → 00:53:13Z | exit 0, 3,720/3,720 tests, 180 files |
| Gate 7 `npm run build` | 00:53:13Z → 00:54:04Z | exit 0 |
| `CI=1 npm run test:smoke` | 00:54:04Z → 01:51:12Z | exit 0, 473/473, 56.8 min |
| Bundle comparison, main `0917508` vs head (`compare-bundles.mjs`) | 01:51:12Z → 01:51:59Z | first download 193,700 → 193,696 B gzip (−4), budget < 200,000 B: pass. All 16 JS + CSS: 218,995 → 218,992 B (−3). The workflows are not in the bundle; the few bytes come from the build's embedded commit id. |
| Host sleep check | 00:50:03Z → 01:51:59Z | 0 Kernel-Power / Power-Troubleshooter events |
| Required CI `quality-gate` | GitHub | **pass**, run 47695646377: v7 actions resolved by SHA, Node v24.22.3, audit pass 1/3, 3,720 unit, 473 smoke (16.0 min), `git-evidence` artifact uploaded with v7 (450 bytes); zero GitHub Actions warning/error annotations and no Node 20 deprecation warning (`ci-run-47695646377-excerpt.txt`). The raw log does carry ordinary tool warnings, as on main: npm's allow-scripts notice for esbuild's postinstall, Vite's notice about chunks over 500 kB (uncompressed; the gzip first-download budget passed) and git's initial-branch hint (Astra round 1 P2) |
| `claude-review` (not required) | GitHub | "pass", run 47695646397, but the action **skipped itself**: a PR that edits a workflow file cannot run the code-review action ("Workflow validation failed. The workflow file must exist and have identical content to the version on the repository's default branch"). So no automated Claude review ran on this PR (`claude-review-run-47695646397.txt`). |
| Independent review | Astra | round 1 **PASS** (thread `mcp:f85c82ee-d97a-4484-9f27-a4a3cd61778f`, `review/astra-round1.md`, SHA-256 `6d84beb04f8216a04bad6859a93d7e581a3637cdc561874419d1deebd97ec14a`): no P1; one P2 on this README's CI-warning wording, corrected above; two P3 notes below |

The smoke took 56.8 min here against about 40 min on earlier runs; the machine was quiet at the start and no test failed or retried.

## Astra round 1: PASS
Astra 6.2 high (thread `mcp:f85c82ee-d97a-4484-9f27-a4a3cd61778f`, head `d9ad0c7`, evidence `9a09870`): scope is exactly six `uses:` lines; release records of checkout v5–v7.0.1, setup-node v5–v7.2.0 and upload-artifact v5–v7.0.2 fit Haven's use (CI runner 2.338.2 ≥ 2.327.1); CI and Tester numbers match; 19/19 hashes; owner quotes intact. Findings, each handled in this commit:
- **P2:** "no warning or error lines" was too strong for the raw CI log (ordinary npm/Vite/git warnings). Reworded in the results table and in `claude-tester/actions-release-notes-summary.md`.
- **P3:** upload-artifact v5 supported Node 24 but still defaulted to Node 20; v6 made Node 24 the runtime. Split in the release summary.
- **P3:** `claude-review` produced no review on this PR (see below).
- Also noted by Astra: the committed scope-check file is timestamped 01:54:21Z, after the Tester run. It re-checks scope; Claude's first scope read, before asking the owner for the go, has no timestamp.

## Notes for the owner
- After the merge, `claude-review` runs with checkout v7 on the next human PR; the bot-actor refusal on Dependabot PRs (#122 HOLD 1) is unchanged and still a separate decision.
- Not exercised at the head: the `playwright-failure` upload (runs only when the smoke fails); it uses the same upload-artifact inputs as `git-evidence`.

## Layout
- `claude-tester/` — Tester script `tester-run.sh`, gate runner `run-gates-ci-utc.sh`, quiet sampler `quiet-sample.ps1`, bundle script `compare-bundles.mjs` (SHA-256 `d9e7ed34ad55cdd00a860694784f88936e41b7bb1ec70a44319ff01145950f0e`), setup log, quiet record, gate 1–7 + smoke log, bundle comparison (log + JSON), sleep check, scope check, PR checks, CI and `claude-review` log excerpts, release-notes summary.
- `review/` — Astra round 1 brief, verdict `astra-round1.md` and thread export `astra-round1-thread.txt`.
- `owner-approval-record.md`, `owner-decision.md`, `LOCAL-ONLY-ARTIFACTS.txt`.
- `SHA256SUMS.txt` — every file in this folder except itself.

# DEPS-03: Dependabot (security updates + weekly grouped version updates)

**Status:** approved by the owner (G1), 2026-12-05. Owner (Tân), verbatim: "Dependabot trước rồi tới R-032"; approach: "b đi"; "Duyệt G1".

**Why:** `npm audit` runs in the required `quality-gate`. When a new advisory is published, every open PR fails at once (cross-spawn, DEPS-01; minimatch, DEPS-02). Dependabot watches the dependencies, opens a fix PR for an advisory as soon as it is published, and once a week proposes routine updates, so we find out early and have a fix ready.

**Base:** `main` `96e9432ef18ebcdc5f74a0fdb0eb6f0562646be4` (tree `42107c45ce922aa6494403103b51d64301ace0fe`). **Branch:** `ci/deps-03-dependabot`.
**Roles:** Builder Codex Sol 6.1 xhigh (new T3 thread, shared runner `_shared/haven-run.cjs` only); Reviewer Astra 6.2 high; Claude Tester; only dot or Tân merges.

## Approaches (owner chose B)

- A: repository settings only (Dependabot alerts + security updates); no file, PRs only when an advisory hits.
- **B (this WP):** A, plus `.github/dependabot.yml` for weekly version updates of npm and GitHub Actions, grouped to keep the PR count and CI minutes low.

## Decisions

- **D1 npm:** weekly, Monday 03:00 `Asia/Ho_Chi_Minh`. All minor and patch updates in one grouped PR (`npm-minor-patch`). Major version updates are ignored here; a major upgrade goes through its own WP. `cooldown.default-days: 7` (a release must be 7 days old; the docs state cooldown does not apply to security updates). At most 1 open version-update PR. Commit prefix `chore(deps)`.
- **D2 GitHub Actions:** weekly, same time, all actions in one grouped PR, at most 1 open, prefix `ci(deps)`. Our workflows pin major tags (`@v4`, `@v1`), so these PRs are major bumps that edit `.github/workflows/`; each needs the owner's own words before G5.
- **D3 Security updates** are not limited by the `ignore` rule above (the docs: "update-types only affects version updates, not security updates") and have their own fixed limit of 10 open PRs. A security fix that needs a major bump still arrives.
- **D4 Repository settings (owner clicks, after the merge):** Settings → Code security: turn on "Dependabot alerts" and "Dependabot security updates" (and "Dependency graph" once the repo is private). Claude does not change account settings.
- **D5 Handling each Dependabot PR (standing rule from this WP):** never auto-merged. Claude reports each new Dependabot PR to the owner; with the owner's go for that PR: scope check (only `package.json` / `package-lock.json`, or only `uses:` lines for Actions), Claude Tester gates 1–7 + full `CI=1` smoke at the exact head, bundle comparison against `main`, Astra review of the diff, evidence in `docs/verification/dependabot-pr<N>/`, G5 to dot. Any failure is a HOLD for the owner.
- **Known, not fixed here:** Dependabot-triggered workflow runs cannot read Actions secrets ("the only secrets available to the workflow are Dependabot secrets"), so the non-required `claude-review` check will fail on Dependabot PRs. `quality-gate` needs no secret. A fix (Dependabot secret or skipping that job for Dependabot) is a separate owner decision.
- **CI cost:** each Dependabot PR run is about 25–30 min of `quality-gate`; expected at most about 2 version-update PRs a week plus security PRs when advisories land.

## Scope

- Allowed: add `.github/dependabot.yml` only, exactly the dry-run file: blob `1ca071bd33d02ad4190d5456bb9a1e111713a4c1`, SHA-256 of the committed blob `2e377ca4d05174f488f304f012f57b79c65a6a8305636bd44f55d4f680897ecd`, 35 lines, 0 CR bytes. Patch `delivery/red/d.patch` SHA-256 `7d8204cfa240f2473f0afd76cc9b94dd454640adcd82ca1fb0537b88c4bf7d1d`. Result tree `c21a22858274a0c57945e209d23f0ff1652fa6e0`. The working copy on this machine may be CRLF (`core.autocrlf=true`); check `git hash-object`, not the raw file.
- Not allowed: any workflow file, `package.json`, lockfile, source, tests, AGENTS.md, repository settings, secrets, auto-merge, `continue-on-error`, `|| true`, `--if-present`.

## Claude dry run (rule A), at `96e9432`

Record `dryrun.txt`, file `dependabot.yml`, patch `d.patch` (copies in `docs/verification/deps-03-dryrun/`). The file parses as YAML (the `yaml` package already in `node_modules`); the patch applies to `main`'s tree with exit 0 and gives tree `c21a228`; no code, test or script reads `.github/`.

## Steps

0. Preflight HOLD: base `96e9432`, clean tree.
1. Check the patch SHA-256, `git apply` it, check `git hash-object .github/dependabot.yml` equals the blob id, `git diff --stat` is 1 file, 35 insertions.
2. Commit from a message file with exactly `ci: add Dependabot version updates for npm and GitHub Actions (DEPS-03)`. Do not change `core.autocrlf` or any line-ending setting. Committed tree `c21a22858274a0c57945e209d23f0ff1652fa6e0`; committed blob as above, 0 CR bytes.
3. Quiet-machine record, gates 1–7 in order at the exact head (AGENTS.md §6), full `CI=1 npm run test:smoke` (expected 473).
4. Regular push of the new branch. The orchestrator opens the PR.
5. Claude Tester at the exact head: gates, smoke, laptop sleep check. Astra review of the file against the Dependabot options reference. Evidence in `docs/verification/deps-03-pr<N>/`. G5 to dot once required CI is green; G6 after the merge.
6. After G6: the owner turns on the D4 settings; Claude confirms with `gh api` (read only) and records it in the tracker.

Any setup, gate, smoke, CI or review failure, or a tool error, is a HOLD for the owner; no further attempt.

## Lessons applied (DEPS-01, DEPS-02, DEPS-02B)

- Result checks on blob ids and tree ids, never raw working-copy bytes (DEPS-02B HOLD 1).
- Builder inspects with plain reads and the runner only, no REPL state across calls (DEPS-02B HOLDs 2–3).
- Message from a file, no line-ending setting; laptop plugged in with the lid open; quiet-machine wait before gates and smoke; the Builder runs no event-log check (Claude does).

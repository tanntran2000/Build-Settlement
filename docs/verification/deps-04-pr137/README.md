# DEPS-04 PR #137: verification evidence

- **PR:** https://github.com/tanntran2000/Build-Settlement/pull/137
- **Branch:** `chore/deps-04-semver`, one commit `004cd4a` chore(deps): bump semver to 7.8.6 for GHSA-rfgr-cjwv-66j6
- **Head:** `004cd4a6bc83751d5c6fc198a4a495e35390f0af`, tree `016613f2af868eab3a50bf03121bdfb9fac943e1`
- **Base:** `main` `2878e4d486afef1f4e3367dc7b40839ae58ce6e6` (the branch is up to date)
- **Diff:** `package-lock.json` only, +4/−4.
  - The committed blob is `e53161b3b1e70cf31df8f8c830331140468b9f5c`, with 0 CR bytes, as the WP pins it.
  - `node_modules/semver` goes from 7.8.5 to 7.8.6.
  - The lockfile's copy of `packages/ui` devDependencies has `vite` `^6.4.6` → `6.4.6`. This matches `packages/ui/package.json` on `main`; the installed vite stays 6.4.6.
- **WP:** `docs/superpowers/plans/2026-12-16-deps-04-semver.md` on `docs/deps-04` (`9a3c00d`)
- **Tester:** Claude (Orchestrator/Tester). **Date:** 2026-12-16 (UTC).

## Result at the exact head (Claude, Tester)

The gate log is `claude-tester/gates-and-smoke-004cd4a.txt`, produced by the runner `claude-tester/run-gates-ci-utc.sh`, which exports `CI=1` before the smoke. It ran UTC 2026-12-16T04:14:56Z–05:18:52Z, with a clean status at the start.

| Gate | Exit | Seconds | Result |
|---|---:|---:|---|
| `git diff --check origin/main...HEAD` | 0 | 1 | PASS |
| `npm run lint` | 0 | 27 | PASS |
| `npm run typecheck` | 0 | 47 | PASS |
| `npm run check:architecture` | 0 | 11 | PASS |
| `npm run test:architecture` | 0 | 43 | 154/154 |
| `npm test` | 0 | 131 | 4,090/4,090 (198 files) |
| `npm run build` | 0 | 28 | PASS |
| `CI=1 npm run test:smoke` | 0 | 3,548 | **554/554 (59.0 min)** |

There was no rerun at this head.

**Required CI (`quality-gate`):** run [49716616826](https://github.com/tanntran2000/Build-Settlement/actions/runs/49716616826) at `004cd4a` passed, including npm audit, in 33 min. Claude Code Review (run 49716616730) also passed.

**Bundle comparison** (`claude-tester/bundle-compare-004cd4a.txt`):

- The head's source was exported with `git archive` and built twice in one scratch copy: once with `main`'s lockfile (blob `58833559`) and once with this PR's lockfile (blob `e53161b3`). After `npm ci`, all **22 `packages/ui/dist` files are byte-identical**, so the game bundle is unchanged.
- A first comparison against the worktree's own build differed only in content hashes. The cause is the worktree's CRLF sources under `core.autocrlf=true`, not the lockfile. Both sum lists are kept for transparency.
- The first-download gzip sum was not printed because `bc` is missing in Git Bash. Identical files mean identical sizes.

## Builder

The Builder was Codex gpt-6.1-sol (xhigh), thread `mcp:6d266f63-8e80-457d-b6dd-f1e8e6092a45`. It used the shared runner `_shared/haven-run.cjs` with config `builder/delivery/runner/deps04-run.json` (allowlist `package-lock.json`). Its report is `builder/delivery/BUILDER-REPORT.md`, with 37 phases.

- At `004cd4a`, `npm ci` and `npm audit --audit-level=moderate` both exited 0 with 0 vulnerabilities.
- Gates 1–7 exited 0: 154 architecture tests, 4,090 unit tests, and smoke 554/554 in 45.8 min.
- A regular push followed, and the remote readback matched.

Two HOLDs were both Claude's brief errors. Claude corrected them; the WP and the scope did not change.

1. **HOLD 1.** `gh api … --jq .withdrawn_at` prints an empty line when the value is null. The check became `--jq '.withdrawn_at == null'`, which returns `true` (`builder/brief-builder-2.md`).
2. **HOLD 2.** The working-file SHA-256 and CR count were checked on a CRLF checkout under `core.autocrlf=true`. The binding check became the git blob `e53161b3…` (`builder/brief-builder-3.md`). The file was never normalized or edited.

## Independent review

| Round | Reviewer | Head | Verdict |
|---|---|---|---|
| 1 | Astra (gpt-6.2-astra, high), thread `mcp:f821e8bb-b6b2-4549-a240-f264223da398` | `004cd4a` | **PASS**, three P3 notes |

The report is `review/astra-review/astra-round1.md` (SHA-256 `2fecb1c32b2d28867877a5af22193b577b00ec75853cae9f8dbc7c0d9ed1ecf8`) and the brief is `review/astra-brief-round1.md`. The P3 notes:

1. One npm maintainer handle differs between 7.8.5 and 7.8.6. The publisher, source repository, provenance and engines match.
2. The WP names older dependant versions. The actual locked dependants are `@typescript-eslint/typescript-estree` 8.74.0 and `eslint-plugin-svelte` 3.24.1; all ranges accept 7.8.6. This affects the WP text only.
3. Re-running PR #136's old CI run would reuse its old checkout. The owner decided to merge `main` into the A1 branch after this PR merges, so a fresh run includes the fix.

## Owner (Tân), verbatim

- "Mở DEPS-04 nhỏ: chỉ nâng semver lên 7.8.6 trong lockfile (Recommended)": open this WP (2026-12-16).
- "Merge main vào nhánh A1, chạy lại kiểm tra (Recommended)": after this merge, update PR #136 and re-run its checks (2026-12-16).
- When asked about CI minutes, the owner kept the repository private. Claude's estimate is about 1,050 of 2,000 monthly minutes used since 2026-12-08.

## Why

Advisory GHSA-rfgr-cjwv-66j6 (moderate ReDoS in `semver` `>=7.0.0 <7.8.6`) was published 2026-12-15T21:16:58Z. After that, `quality-gate` failed at npm audit on PR #136 (run 49696842718) and would fail for every PR. `semver` is a dev-only lint dependency.

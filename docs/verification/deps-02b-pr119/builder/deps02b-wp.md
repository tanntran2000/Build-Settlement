# DEPS-02B: drop the minimatch override (lint tools that accept the patched minimatch)

**Status:** approved by the owner (G1), 2026-12-05. Owner (Tân), verbatim: "DEPS-02 cách B"; "Duyệt G1".

**Why:** DEPS-02 (PR #115) fixed the `minimatch` advisories by raising the root `overrides` pin to `11.0.10` (approach A). While that override exists, every future `minimatch` advisory needs another `package.json` edit, and the override hides what the lint tools really ask for. Approach B, queued by the owner on 2026-12-02, moves to lint-tool versions that accept a patched `minimatch` on their own and removes the override. `minimatch` is dev-only (lint tools); no project source imports it and the game bundle does not include it.

**Base:** `main` `a00a1a0db5e7d2fb26997731831687e0905a039e` (tree `0badc84fc430d7e42a464786d0675fe454a572db`). **Branch:** `chore/deps-02b-drop-minimatch-override`.
**Roles:** Builder Codex Sol 6.1 xhigh (new T3 thread, shared runner `_shared/haven-run.cjs` only); Reviewer Astra 6.2 high; Claude Tester; only dot or Tân merges.

## Approaches (owner chose B)

- A (done, PR #115): keep the override, raise it to `11.0.10`.
- **B (this WP):** `eslint` 10.12.0 → 10.16.0 (published 2026-11-27) and `@typescript-eslint/parser` 8.71.2 → 8.74.0 (2026-11-23); delete `"overrides"`. `eslint` 10.16.0 needs `minimatch ^11.0.5`, `@typescript-eslint/typescript-estree` 8.74.0 needs `^11.0.1`, so npm resolves the same `minimatch` 11.0.10 without an override.

## Scope

- Allowed, root `package.json` only: `"@typescript-eslint/parser": "8.71.2"` → `"8.74.0"`, `"eslint": "10.12.0"` → `"10.16.0"`, and remove the `"overrides": { "minimatch": "11.0.10" }` block. Expected 2+/5−.
- Allowed, `package-lock.json`: only the version bumps that follow, 53+/47−. From the orchestrator dry run (`npm install --package-lock-only` on `main`), exactly these entries change: root `devDependencies`; `eslint` 10.12.0 → 10.16.0; `@eslint/config-array` 0.23.5 → 0.23.7; `@typescript-eslint/parser`, `project-service`, `scope-manager`, `tsconfig-utils`, `types`, `typescript-estree`, `visitor-keys` 8.71.2 → 8.74.0. No package is added or removed; `minimatch` stays 11.0.10.
- Exact result, as committed LF blobs (Correction 1): `package.json` blob `84a5ed036f036fd3e5d08607ba6e22bb095e087a`, SHA-256 `b92af617cc420d473f453e2e18e8eb69a8992f54d3ae60f04b56da4bf7f4a096`; `package-lock.json` blob `2e3385314cbd65441dd6744b9c29e0d5be8cb431`, SHA-256 `a4029c78bd8dcdcfa5836cde29283ec5cb110cadc1e3439dab4b851fdcb1bea1`; 0 CR bytes. These blob ids are the `index` lines of the patch. The working copy on this machine is CRLF (`core.autocrlf=true` in the system git config), so its raw SHA-256 differs; check `git hash-object <file>`, not the raw file. Patch `delivery/red/b.patch` SHA-256 `0902146d6efc79e30aafd1dbe497942c2edbbc61151d38d1be32ffb164b9b450`.
- Not allowed: any workspace `package.json`, `eslint-plugin-svelte` or any other dependency version, `eslint.config.*`, source, tests, `.github/`, CI settings, audit exceptions, `continue-on-error`, `|| true`, `--if-present`. A new lint error or warning is a HOLD, not a rule change.

## Claude dry run (rule A), at `a00a1a0`

Script `dryrun.sh`, log `dryrun.txt`, version list `lock-changes.txt` (copies in `docs/verification/deps-02b-dryrun/`).

| Step | Result |
|---|---|
| `npm audit --audit-level=moderate` at `main` | 0 vulnerabilities |
| Edit, `npm install --package-lock-only` | `package.json` 2+/5−, lockfile 53+/47−, 0 CR bytes |
| `npm ci` | 190 packages; `npm ls minimatch`: one `minimatch@11.0.10`, no longer "overridden" |
| `npm audit --audit-level=moderate` | 0 vulnerabilities |
| lint (`--max-warnings=0`), typecheck, check:architecture, test:architecture (154), unit (3,719 / 179 files), build | exit 0 each |
| Restore | worktree clean, `node_modules` back to `main`'s lockfile |

## Steps

0. Preflight HOLD: base `a00a1a0`, clean tree, `npm audit` at base 0. If `eslint` or `@typescript-eslint/parser` published a release that changes these ranges, stop and HOLD (no silent version change).
1. Check the patch SHA-256, `git apply` it, then check `git hash-object` of both files equals the blob ids above. Anything else is a HOLD.
2. `npm ci`, `npm ls minimatch --all`, `npm audit --audit-level=moderate` (exit 0), lint, typecheck, unit.
3. Commit from a message file with exactly `chore(deps): drop the minimatch override with eslint 10.16.0 and @typescript-eslint/parser 8.74.0`. Do not change `core.autocrlf` or any line-ending setting. Committed blobs: ids and SHA-256 as above, 0 CR bytes; `git diff --stat origin/main HEAD` is 2 files, 55 insertions, 52 deletions.
4. Quiet-machine record, gates 1–7 in order at the exact head (AGENTS.md §6), full `CI=1 npm run test:smoke` (expected 473).
5. Regular push of the new branch. The orchestrator opens the PR.
6. Claude Tester at the exact head: gates, smoke, bundle comparison (this head built with this lockfile and with `main`'s lockfile; expected byte-identical, since only lint tools change), laptop sleep check. Astra review limited to this diff. Evidence in `docs/verification/deps-02b-pr<N>/`. G5 to dot once required CI is green; G6 after the merge.

Any setup, gate, smoke, CI or review failure is a HOLD for the owner; no further attempt.

## Correction 1 (HOLD 1, 2026-12-05)

Owner (Tân), verbatim: "Ok vậy làm b".

- **HOLD 1:** after `git apply` (09:43Z) the Builder found 38 and 4,143 CR bytes in the working `package.json` and `package-lock.json` while the WP said "LF, 0 CR bytes"; it stopped before install, commit or push. Cause: an orchestrator error. This machine sets `core.autocrlf=true` in the system git config, so checked-out files are CRLF; the WP's SHA-256 values were of that CRLF working copy (they matched), and the dry run's CR count used Git Bash `grep`, which hides CR. The patch is correct: the normalized blob ids equal the patch `index` lines.
- **Fix:** the result check is on blobs (`git hash-object`, ids and LF SHA-256 in Scope); no patch, scope or line-ending setting changes.
- **Restart (owner chose B):** the Builder restores both files, confirms a clean tree, and applies the patch again from the start under new labels, so the log runs in one order.

## Lessons applied (DEPS-01, DEPS-02, R-033)

- Message from a file, no line-ending setting, committed-blob checks (DEPS-01 HOLD 1).
- Laptop plugged in with the lid open during smoke (DEPS-01 HOLD 2).
- The Builder does not run the Windows event check or the baseline bundle build; Claude Tester does (DEPS-01 HOLDs 3–4).
- Quiet-machine wait before gates and smoke; long runs only in a stable session.

## Risks

- New lint findings from the newer rules: none in the dry run (`--max-warnings=0`, exit 0). If the Builder sees one, it is a HOLD.
- `eslint` 10.16.0 and `@typescript-eslint/parser` 8.74.0 are 8 and 12 days old. Same publishers as the current versions. The reviewer checks the package metadata and the lockfile `resolved`/`integrity` values.
- The ranges `^11.0.5` / `^11.0.1` still allow a vulnerable `minimatch` in theory; the lockfile pins 11.0.10 and `npm ci` installs exactly that. A future advisory is fixed with a lockfile-only refresh (as DEPS-01), not a `package.json` edit.

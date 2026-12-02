# DEPS-02: minimatch override security update

**Status:** approved by the owner, 2026-12-02. Owner (Tân), verbatim: "Duyệt cách A".

**Why:** required CI `quality-gate` fails at "Verify dependencies (npm audit)" on `main` after the PR #113 merge (run 46797513040 at `78b663228a977c623943fb7466db5d30ac4ba6a3`), so every PR is blocked. Advisories published 2026-12-01: GHSA-cf2h-pxjq-68xw (high, `>=11.0.0 <=11.0.6`, patched 11.0.7), GHSA-c859-jr93-m5j4 (moderate, `>=7.4.0 <=11.0.7`, patched 11.0.8), GHSA-hqmv-qgp3-jx75 (moderate, `>=11.0.3 <=11.0.7`, patched 11.0.8). The root `package.json` pins `"overrides": { "minimatch": "11.0.3" }` (commit `335e7a7`, for GHSA-g3hv-75wg-m249, because `eslint` 10.12.0, `@eslint/config-array` 0.23.5 and `@typescript-eslint/typescript-estree` 8.71.2 still require `^10` and no 10.x is patched). `minimatch` is dev-only (lint tools); no project source imports it and the game bundle does not include it.

**Base:** `main` `78b663228a977c623943fb7466db5d30ac4ba6a3` (tree `de2ba9e372320c0ace3f4b0b37d728f896da747a`). **Branch:** `chore/deps-02-minimatch`.

## Approaches (owner chose A)

- **A (chosen):** raise the override to the exact version `11.0.10` (latest, 2026-11-30). `package.json` 1 line; lockfile 16 lines. The lint tool versions stay as they are.
- B (not now): remove the override by moving to `eslint` 10.16.0 and `@typescript-eslint/parser` 8.74.0, which accept `^11`. 122 lockfile lines and a lint-rule risk. It stays the planned exit named in `335e7a7` and queues after current work.

## Scope

- Allowed: root `package.json` line `"minimatch": "11.0.3"` → `"minimatch": "11.0.10"` inside `overrides`; `package-lock.json` only in these two entries:
  - `node_modules/minimatch`: `version`, `resolved`, `integrity` 11.0.3 → 11.0.10; its dependency `@isaacs/nonrecursive-glob-match` `^1.0.3` → `^1.1.0`; `engines.node` `18 || 20 || >=22` → `20 || >=22`.
  - `node_modules/@isaacs/nonrecursive-glob-match`: `version`, `resolved`, `integrity` 1.0.3 → 1.1.0.
- Expected diff, from the orchestrator dry run on `main` (`npm install --package-lock-only --ignore-scripts`; `npm audit --package-lock-only --audit-level=moderate` "found 0 vulnerabilities"): `package.json` 1+/1−, `package-lock.json` 8+/8−. Integrity values: minimatch 11.0.10 `sha512-L3/cjhQ5E6lft0VCp/2mO3Ic74RnutKy3rz7iGwp/6w1hKcO262g2rbfacFyw6eBig5OdI0nu5PpuA0/WQs9Tw==`, nonrecursive-glob-match 1.1.0 `sha512-GPm/Dbvk5RLmhRnxXIa7nTpK0xtl4E0wj0MslsuNiJ1FIROU+2+9lgUC/dgF7Ey4QCWhfEsgxilMRMCdHPfDfw==`.
- Not allowed: any other `package.json` (root or workspace) line, any other lockfile entry, `eslint` or parser versions, `.github/`, source, tests, CI settings, audit exceptions, `continue-on-error`, `|| true`.
- Node: `minimatch` 11.0.10 needs Node `20 || >=22`; CI uses Node 24, the local machine 24.19.

## Steps

0. Preflight HOLD: base `78b6632`, clean tree, and `gh api advisories/<id> --jq .withdrawn_at` null for all three advisories. If any was withdrawn, stop and HOLD.
1. Edit the override line, run `npm install --package-lock-only --ignore-scripts`, then `npm ci` and `npm audit --audit-level=moderate` (exit 0). The diff must equal the expected diff above; anything else is a HOLD.
2. Write the message to a file and `git commit -F <file>` with exactly `chore(deps): bump minimatch override to 11.0.10 for GHSA-cf2h-pxjq-68xw`. Do not change `core.autocrlf` or any line-ending setting. Check the committed result: `git diff --stat origin/main HEAD` is 2 files, 9 insertions, 9 deletions; both committed blobs have 0 CR bytes; the subject equals the message.
3. Quiet-machine record, gates 1–7 in order at the exact head (AGENTS.md §6), full `CI=1 npm run test:smoke`.
4. Regular push of the branch (new branch, no force). The orchestrator opens the PR.
5. Claude Tester at the exact head, including the bundle comparison (same head built with this lockfile and with `main`'s lockfile) and a laptop sleep check; Astra review limited to this diff; evidence in `docs/verification/deps-02-pr<N>/`; G5 to dot once required CI is green.
6. G6: the first green `main` CI after the merge also closes Mansion R4 G6 (PR #113 merged as `78b6632`, its tree equals the tested head `11f6813`).

Any setup, gate, smoke, CI or review failure is a HOLD for the owner; no further attempt.

## Lessons applied (DEPS-01, Mansion R4)

- DEPS-01 HOLD 1: a line-ending override gave a CRLF lockfile and a cut message → no line-ending setting, message from a file, committed-blob checks in step 2.
- DEPS-01 HOLD 2: the laptop slept during the smoke → the owner keeps the laptop plugged in with the lid open during step 3 and the Claude Tester run.
- DEPS-01 HOLDs 3–4: the Builder's own Windows event and baseline-build tools failed → the Builder does not run them; Claude Tester does the sleep check and the bundle comparison.
- Mansion R4: busy machine and a session restart stopped runs → quiet-machine wait before gates and smoke; long runs only in a stable session.
- picomatch hold: check `withdrawn_at` before acting (step 0).

## Risks

- `minimatch` 11.0.10 was published 2026-11-30, two days before this WP; 11.0.8 is the first version outside all three ranges. Same maintainer as 11.0.3. The reviewer checks the published package metadata and the new `@isaacs/nonrecursive-glob-match` 1.1.0 (2026-11-05).
- A further `minimatch` advisory would again need a `package.json` edit while the override exists (approach B removes it).

# DEPS-01: cross-spawn security update (lockfile only)

**Status:** approved by the owner, 2026-12-01. Owner (Tân), verbatim: "Mở PR deps riêng".

**Why:** required CI `quality-gate` fails at "Verify dependencies (npm audit)" on `main` and on every PR (first seen on PR #113, run 46601272396). Advisory GHSA-ghv9-86vm-4v8m (cross-spawn: command injection on Windows when spawning batch files, critical) was published 2026-12-01T02:58Z for `>=7.0.0 <7.1.0`; first patched version 7.1.0. The lockfile pins `cross-spawn` 7.0.6, a dev-only dependency of `eslint` 10.12.0 (range `^7.0.6`). The game bundle does not include it.

**Base:** `main` `3c956f790bfd2e16ddfb5e8cf8cfba616b5cdaa9`. **Branch:** `chore/deps-01-cross-spawn`.

## Scope

- Allowed: `package-lock.json` only, and only the `node_modules/cross-spawn` entry: `version`, `resolved`, `integrity` move from 7.0.6 to 7.1.2. Dependencies of the entry are unchanged (`which ^2.0.1`, `path-key ^3.1.0`, `shebang-command ^2.0.0`).
- Not allowed: `package.json` (root or workspace), any other lockfile entry, `.github/`, source, tests, CI settings, audit exceptions, `continue-on-error`, `|| true`.
- Command: `npm update cross-spawn --package-lock-only --ignore-scripts`, then `npm ci`. An orchestrator dry run on `main` gave exactly this 3-line diff and `npm audit --audit-level=moderate` "found 0 vulnerabilities".

## Steps

0. Preflight HOLD: confirm base, clean tree, and `gh api advisories/GHSA-ghv9-86vm-4v8m --jq .withdrawn_at` is null. If the advisory was withdrawn, or the produced diff is not exactly the three lines above, stop and HOLD.
1. Produce the change, `npm ci`, `npm audit --audit-level=moderate` exit 0.
2. Commit `chore(deps): bump cross-spawn to 7.1.2 for GHSA-ghv9-86vm-4v8m`.
3. Quiet-machine record, gates 1–7 in order at the exact head (AGENTS.md §6), full `CI=1 npm run test:smoke`. State from the build output that the bundle is unchanged apart from the build SHA literal.
4. Regular push of the branch. The orchestrator opens the PR.
5. Claude Tester at the exact head; Astra review limited to this diff; evidence in `docs/verification/deps-01-pr<N>/`; G5 to dot once required CI is green.

Any setup, gate, smoke, CI or review failure is a HOLD for the owner; no further attempt.

## Risks

- `cross-spawn` 7.1.2 was published 2026-11-29. It is the newest release inside `eslint`'s range; 7.1.0 is the first patched version. The reviewer checks the published package metadata.
- After the merge, PR #113 updates from `main` (Mansion plan correction 38).

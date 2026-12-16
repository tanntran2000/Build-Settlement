# DEPS-04: semver security update (lockfile only)

**Status:** approved by the owner, 2026-12-16. Owner (Tân), verbatim: "Mở DEPS-04 nhỏ: chỉ nâng semver lên 7.8.6 trong lockfile (Recommended)".

**Why:** required CI `quality-gate` fails at "Verify dependencies (npm audit)" on PR #136 (A1 guard bot) at `d642dda2e649e425a6e1a3ebd7b6cd3952ea0b25`, run 49696842718 (2026-12-16T01:54Z), and will fail for every PR and for `main`. The cause is advisory GHSA-rfgr-cjwv-66j6, "node-semver has Regular Expression Denial of Service (ReDoS) in range parsing": moderate, `>=7.0.0 <7.8.6`, published 2026-12-15T21:16:58Z, patched in 7.8.6. The same CI on PR #136's previous head `bcf31a7` passed at 2026-12-15T16:48Z, before the advisory existed. `semver` 7.8.5 is a dev-only transitive dependency of `eslint-plugin-svelte` 3.23.1, `svelte-eslint-parser` 1.9.0 and `@typescript-eslint/typescript-estree` 8.71.2 (lint tools). No project source imports it, and the game bundle does not include it.

**Base:** `main` `2878e4d486afef1f4e3367dc7b40839ae58ce6e6` (tree `bf8c0b47798228eb9ed49ed9ca0f6a7acf77ac8b`), `package-lock.json` blob `58833559a6d8046ba50a257811db0e22a01fffe0`. **Branch:** `chore/deps-04-semver`.

## Approaches (owner chose A)

- **A (chosen):** update the lockfile so `node_modules/semver` resolves to 7.8.6. All three dependants declare ranges (`^7.x`) that already accept 7.8.6, so no `package.json` and no override changes.
- B (not chosen): wait for the advisory to be withdrawn. Every PR stays blocked until then.
- C (rejected): put the bump inside PR #136. It is out of A1's scope (LAW-01).

## Scope

- Allowed: `package-lock.json` only, in exactly these two places:
  - `node_modules/semver`: `version` 7.8.5 → 7.8.6; `resolved` → `https://registry.npmjs.org/semver/-/semver-7.8.6.tgz`; `integrity` → `sha512-9lpSSU4Mly3mrtruwLs1eLK6+gzbzqeBFwRNjIjE+9LuDpWdYctrQlQ3ej1Ilgi7gknpsTRnPoLP8DpCHqHIJw==`.
  - `packages/ui` → `devDependencies` → `"vite": "^6.4.6"` → `"vite": "6.4.6"`. npm writes this line itself. It makes the lockfile's copy of the workspace manifest match `packages/ui/package.json`, which already pins `"vite": "6.4.6"` on `main`. The installed vite stays 6.4.6. (Orchestrator's call: hand-editing the lockfile to keep the old stale line would be worse.)
- Expected diff, from the orchestrator dry run on a copy of `main`'s manifests (`npm update semver --package-lock-only --ignore-scripts`; then `npm audit --package-lock-only --audit-level=moderate` → "found 0 vulnerabilities"): `package-lock.json` 4 insertions, 4 deletions. The result has LF line endings and no CR bytes. Its git blob is `e53161b3b1e70cf31df8f8c830331140468b9f5c`, and its SHA-256 is `42a2d1327620f023af706a5aff3c507a573fc91833318991ae5d6ea0dc0397e5`.
- Not allowed:
  - any `package.json` (root or workspace) or any other lockfile entry;
  - any dependency version other than `semver`;
  - `.github/`, source, tests, CI settings, audit exceptions, `continue-on-error`, `|| true`.
- `semver` 7.8.6 was published 2026-11-02 by the npm CLI maintainers, the same publisher as 7.8.5. Its Node engine range is unchanged.

## Steps

0. **Preflight HOLD.** Check all three:
   - the worktree is on base `2878e4d` with a clean tree;
   - `gh api advisories/GHSA-rfgr-cjwv-66j6 --jq .withdrawn_at` returns null. If it was withdrawn, stop and HOLD;
   - no Claude Tester or other smoke run is active on this machine. Ports 4173 and 4174 must be free.
1. **Update and check the lockfile.**
   - Run `npm update semver --package-lock-only --ignore-scripts`.
   - The working-file `package-lock.json` must have SHA-256 `42a2d132…97e5` and 0 CR bytes. Anything else is a HOLD.
   - Then run `npm ci` and `npm audit --audit-level=moderate` (exit 0).
2. **Commit.**
   - Write the message to a file and run `git commit -F <file>` with exactly `chore(deps): bump semver to 7.8.6 for GHSA-rfgr-cjwv-66j6`. Do not change `core.autocrlf` or any line-ending setting.
   - Check the committed result:
     - `git diff --stat origin/main HEAD` shows 1 file, 4 insertions, 4 deletions;
     - the committed blob equals `e53161b3…9f5c`;
     - the subject equals the message.
3. **Gates and smoke.** Record a quiet machine, run gates 1–7 in order at the exact head (AGENTS.md §6), then the full `CI=1 npm run test:smoke`.
4. **Push.** Regular push of the new branch, no force. The orchestrator opens the PR.
5. **Tester, review and G5.**
   - Claude Tester runs at the exact head, including a bundle comparison: the same head built with this lockfile and with `main`'s lockfile.
   - Astra reviews only this diff.
   - Evidence goes in `docs/verification/deps-04-pr<N>/`.
   - G5 goes to dot once the required CI is green.
6. **G6.**
   - Record the merge and the first green `main` CI.
   - Then re-run PR #136's `quality-gate`. A1's head does not change.

Any setup, gate, smoke, CI or review failure is a HOLD for the owner, with no further attempt.

## Lessons applied (DEPS-01/02, A1)

- Line endings: change no line-ending setting, write the message from a file, and check the committed blob (DEPS-01 HOLD 1).
- One machine: the Builder starts only after the Claude Tester run for A1 has finished. Smoke runs one at a time (ports 4173/4174 strict).
- Playwright reruns clear `test-results/`. Copy a failing test's folder before any rerun, or use `--output`.
- Check `withdrawn_at` before acting (picomatch hold).

## Risks

- The `vite` manifest line is metadata only. If the reviewer or the owner wants it kept stale, the WP needs a correction before G5.
- Another advisory for a different package could appear before merge. That would be a new HOLD, not part of this WP.

# P7-G G1: lockfile fix for PR #172

**Approval:** the owner (Tân), 2026-12-30, verbatim: "Cho cập nhật minimatch trong PR #172". Plan, "Clarifications after G1 Step 0", point 8.

**Why:** the required CI stops at `npm audit`: GHSA-p9q2-3w37-w9wr, moderate, `minimatch` 11.0.0 to 11.0.24, a development dependency of ESLint.

**Work,** worktree `p6c-c1`, branch `feat/camp-rules` at `a4d0f55691c0b0b48cb0a9f82e8d44359d90ad2d`:

1. Apply `p7g-g1-lockfile.patch` (beside this file) with `git apply --index`. Do not run `npm audit fix` or `npm install`: they rewrite other lines of the lockfile.
2. The new blob of `package-lock.json` is `96a8645cac142070902b6d9d833a9dd75b6f81d5`, the new tree `78e7bbef96c8433e95d49372d547037bf2ba92bc`. No other file changes.
3. `npm ci`, then `npm audit` (0 vulnerabilities), `npm run lint`, `npm run typecheck`, `npm run build`. The lockfile must still be the same blob afterwards.
4. One commit: `chore(deps): bump minimatch to 11.0.25 for GHSA-p9q2-3w37-w9wr`. Normal push of `feat/camp-rules`.

The cloud Tester runs all gates and the full smoke at the new head. No packet is needed: report the pushed head and tree, the exit codes and the audit line. If the blob or tree differs, or a command fails, stop and report. No other change, no merge, no pull request.

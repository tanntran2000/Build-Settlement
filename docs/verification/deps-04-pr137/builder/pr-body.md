## DEPS-04: semver 7.8.6 (lockfile only)

Required CI `quality-gate` fails at "Verify dependencies (npm audit)" for every PR since advisory [GHSA-rfgr-cjwv-66j6](https://github.com/advisories/GHSA-rfgr-cjwv-66j6) was published (2026-12-15T21:16Z). The advisory is a moderate ReDoS in `semver` range parsing, affecting `>=7.0.0 <7.8.6`. It was first seen on PR #136, run 49696842718. `semver` 7.8.5 is a dev-only transitive dependency of the lint tools. No project source imports it, and the game bundle does not include it.

**Change:** `package-lock.json` only, 4+/4−:
- `node_modules/semver` 7.8.5 → 7.8.6 (`version`, `resolved` and `integrity` fields).
- The lockfile's copy of `packages/ui` devDependencies now has `vite` `^6.4.6` → `6.4.6`. npm writes this line itself so the lockfile matches `packages/ui/package.json`. The installed vite stays 6.4.6.

No `package.json`, source, test, `.github/` or CI change.

- **WP:** `docs/superpowers/plans/2026-12-16-deps-04-semver.md` (`docs/deps-04` @ 9a3c00d). The orchestrator dry-run matches the committed lockfile blob `e53161b3`.
- **Builder at 004cd4a:** `npm ci` and `npm audit --audit-level=moderate` report 0 vulnerabilities. Gates 1–7 exit 0, unit 4,090, smoke 554/554.
- **Next:** Claude Tester, Astra review, and evidence in `docs/verification/deps-04-pr<N>/`.

**Owner (Tân), verbatim:** "Mở DEPS-04 nhỏ: chỉ nâng semver lên 7.8.6 trong lockfile (Recommended)"

🤖 Generated with [Claude Code](https://claude.com/claude-code)

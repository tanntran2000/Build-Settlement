# Orchestrator release r3 — TUF smoke HOLD (Playwright Chromium 1255 not installed)

Cause: the repo pins `@playwright/test` 1.65.1, which needs Chromium (and headless shell) revision 1255. TUF has never installed it; CI installs it on every run (`npx playwright install --with-deps chromium`, `.github/workflows/ci.yml:184`). Run 4 smoke: 2 passed, 552 failed, all from the missing browser. Environment fault, no code or test change.

Owner decision (Tân), verbatim: "Cho cài và chạy tiếp"

Worktree W = `<T3>/worktrees/Build-Settlement/p7e-e2a-c15-tuf`. `R` as in the brief.

1. Preserve: move `<delivery>/HOLD.txt` to `<delivery>/released/HOLD-tuf-smoke.txt`. Keep `tuf-smoke.txt` untouched.
2. Install the browser for the pinned Playwright, from W: `R run:tuf-pw-install -- npx playwright install chromium` (no `--with-deps` on Windows). It downloads into the user's ms-playwright cache only; no repo file, lockfile or dependency changes. Then `git -C W status --porcelain` must be empty.
3. `R quiet:tuf-quiet-r3`, then `R smoke:tuf-smoke-r2` (full `CI=1` smoke).
4. Size: `R run:tuf-size -- npx playwright test tests/e2e/first-download.spec.ts --reporter=json`; report the `first-download` annotation (cap 250,000 B; C14 head 206,399 B).
5. Push: `R push:tuf-push tuf-gates tuf-smoke-r2`.
6. Evidence branch and report: steps 12–13 of the brief unchanged (include `released/`, r1/r2 logs and both releases). Note: tests `crafting.spec.ts` and `items.spec.ts` write screenshots under `C:/Users/Admin/.t3/local-drafts/p6a-prC|p6b-prC`; leave that output where it lands and list it in the report.
7. Any failure: HOLD with the exact output and stop.

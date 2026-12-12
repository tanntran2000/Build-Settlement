HEADROOM-01 Builder: GREEN HOLD 3 released by the owner. Fix the H005 count in the test, then finish GREEN steps 2–6 of brief-green.md (everything in it still binds).

Cause (Claude, from your H005 trace): one load attempt. Vite's preload helper inserts `<link rel="modulepreload">` for SoloWeekReport-….js and then runs `import()`; both hit the aborted route, 27 ms apart. The RED contract's count of 1 was wrong for an aborted load; not a product defect.

Owner (Tân), verbatim, 2026-12-11: "Đếm 'không tải lại' (Recommended)". Recorded as WP Correction 4. Binding WP: C:/Users/Admin/.t3/local-drafts/headroom-01/binding-wp-c6435e6.md (SHA-256 b5761ba8efb4337a6514337dc2fa6f37e0fc0346abcf19e11ccd10c5ad781c79) = the WP at c6435e6 on docs/headroom-01.

1. Rename delivery/runner/HOLD.txt to HOLD-3-green-h005-count-released.txt (keep its content). Labels used so far are never reused; use new labels (for example green2-…).
2. Edit only tests/e2e/first-download.spec.ts, H005 only: line 128 `expect(reportRequests).toBe(1);` → `const firstLoadRequests = reportRequests;` then `expect(firstLoadRequests).toBeGreaterThan(0);`. Line 187 `expect(reportRequests).toBe(1);` → `expect(reportRequests).toBe(firstLoadRequests);`. Nothing else in the file; H006–H009 keep `toBe(1)`. Keep LF, no BOM. Record the file SHA-256 after.
3. RUN run:green2-first-download -- npx playwright test tests/e2e/first-download.spec.ts --reporter=line → 9/9 must pass. Record the first-download gzip: read it from the built files (sum of gzip sizes of the js/css that packages/ui/dist/index.html links, the same way the test does) through a runner phase, not from Step 0.
4. Continue with brief-green.md steps 3–6 (targeted suites, typecheck, npm test, commit, tested-head.json, quiet, gates, smoke 504, push, GREEN-REPORT.md). Add the commit body quote "Đếm 'không tải lại' (Recommended)".

Anti-loop: H005 failing again is the second failure on this case: HOLD, no further edit. Any other failing phase is a HOLD; no retry.

Reply with the model and effort used, the phase table, the first-download size, unit and smoke totals and the pushed remote head (or the HOLD).

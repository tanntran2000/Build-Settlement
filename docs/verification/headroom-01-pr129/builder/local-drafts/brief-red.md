HEADROOM-01 Builder: RED tests only. No product edit, no commit, push, PR or merge in this turn.

Your Step 0 HOLD is released. Owner (Tân), verbatim, 2026-12-11: "Sửa hợp đồng test trước"; then "Focus chỉ ở 1280px (Recommended)". Recorded as WP Correction 2.

Binding WP (read Corrections 1–2 fully): C:/Users/Admin/.t3/local-drafts/headroom-01/binding-wp-15b2e33.md (SHA-256 ed3284d9cec449bc60b0b2ff8469a00f8585d336a02f8582b43f67d53b3f21e5) = docs/superpowers/plans/2026-12-11-headroom-01-report-on-demand.md at 15b2e33 on docs/headroom-01. Your STEP0-HOLD.md (SHA-256 12b80cf5c3c01bd06332461553efe2d370fec0cb053e17ad67c262b65b569778) §§6–8 is the RED contract, with one change from Correction 2: the held-load focus cases run at 1280 px only. Keep H001–H005 as written, and H006–H009 (steady, moved control, body after success, body after failure) at 1280 x 900. Drop H010–H013. Expected at base: 7 RED, 2 controls (H002, H004).

Shared runner, mandatory. Run every command through it; do not write, copy or edit any script, runner or config.
- RUN = `node C:/Users/Admin/.t3/local-drafts/_shared/haven-run.cjs C:/Users/Admin/.t3/local-drafts/headroom-01/delivery/runner/headroom-01-run.json`.
- Runner SHA-256 e6bbf3954d698480fd44ca10549f310d6f2f1ef71ccafd539f7176792b5df4f9; config SHA-256 d606beacb57ade20532ef326a2472ae55992322dcba38c8adc6bf5d21d1dec45 (base ca6afd9, branch feat/headroom-01-report-on-demand, 11 paths). Check both first.
- Any runner failure writes HOLD.txt. Stop at once and report; no further attempt. Labels are never reused. The one exception: a `red:` phase whose failure is the predicted RED failure.
- Your own tool errors: one retry by a different method only if no file changed; otherwise HOLD. Write large files in parts, each command under about 8 KB. Keep the file's existing line endings and no BOM (count CR bytes).

Do, in order, one command at a time:
1. RUN run:red-fetch -- git fetch origin
   RUN run:red-status0 -- git status --porcelain   (must be empty; HEAD detached at ca6afd9)
   RUN run:red-switch -- git switch -c feat/headroom-01-report-on-demand ca6afd9410df451b68a6904d62a14ff9e5c6b85d
2. RUN run:red-base-build -- npm run build
3. Edit only tests/e2e/first-download.spec.ts as the contract says: BUDGET 200_000 and the title; PANELS eight names, EAGER two; H003 additions; H005 new; H006–H009 new. Existing control assertions unchanged. Exact assertions only. Each RED case must fail through an explicit assertion predicted in §8, not through an import, compile or timeout error. No new timeout or retry.
4. RUN red:red-first-download -- npx playwright test tests/e2e/first-download.spec.ts --reporter=line
   RUN run:red-typecheck -- npm run typecheck   (`run:`, not `red:`: the RED tests use only existing helpers, so typecheck must pass; a failure is a HOLD)
5. RUN run:red-status1 -- git status --porcelain   (only tests/e2e/first-download.spec.ts modified)

Then HOLD with C:/Users/Admin/.t3/local-drafts/headroom-01/delivery/RED-REPORT.md (UTF-8, written in parts): one row per case (ID, exact test name, predicted first failure from §8, observed first failure line, match yes/no; controls marked with their reason); the file's diff stats and SHA-256 before and after; the runner phases with exit codes. Do not start GREEN: Claude runs this file at base first. Any mismatch between predicted and observed failure is reported, not fixed. Anti-loop: 2 failed attempts on anything is a HOLD; a queued message never overrides a HOLD.

Reply with the model and effort used, the runner phases with exit codes, the pass/fail counts and the report path.

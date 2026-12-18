# Orchestrator release r4 — rerun from quiet after run 5 was stopped (step 10/13)

Cause: run 5 (release r3) stopped at the quiet check, round 3/12, because a game on TUF used about 35 % CPU. Chromium 1255 installed fine (r3 step 2). Smoke, size and push did not run; C15 is not pushed. The stop was the owner's choice, not a code or test fault.

Owner decision (Tân), verbatim, answering the Builder: "Dừng lượt kiểm tra". This release runs only when Tân says TUF is free (no game or other heavy load) and T3 Code is open.

Worktree W = `<T3>/worktrees/Build-Settlement/p7e-e2a-c15-tuf`. `R` as in the brief. Every r3 rule still applies unless changed here.

1. Preserve: keep `<delivery>/STOPPED-tuf-quiet-r3.txt` and the `tuf-quiet-r3` log as they are. If `<delivery>/HOLD.txt` exists, move it to `<delivery>/released/HOLD-tuf-quiet-r3.txt`. Do not delete any log.
2. Check, do not reinstall: `git -C W rev-parse HEAD` must be `8975226fd3f960b596375a576acec263fcd46045` and `git -C W status --porcelain` empty. The Chromium 1255 install from r3 is reused.
3. `R quiet:tuf-quiet-r4`, then `R smoke:tuf-smoke-r2` (full `CI=1` smoke). If a `tuf-smoke-r2` log already exists, use `tuf-smoke-r3` here and in step 5 instead.
4. Size: `R run:tuf-size -- npx playwright test tests/e2e/first-download.spec.ts --reporter=json` (if `tuf-size` exists, `tuf-size-r2`); report the `first-download` annotation (cap 250,000 B; C14 head 206,399 B).
5. Push: `R push:tuf-push tuf-gates <smoke label from step 3>`.
6. Evidence branch and report: steps 12–13 of the brief unchanged. Include `released/`, `STOPPED-tuf-quiet-r3.txt`, the r1–r4 logs and releases r2–r4. List the `C:/Users/Admin/.t3/local-drafts/p6a-prC|p6b-prC` screenshot output in the report and leave it where it lands.
7. Quiet that does not pass within its 12 rounds, or any other failure: HOLD with the exact output and stop. Do not ask to keep waiting; the owner decides when to rerun.

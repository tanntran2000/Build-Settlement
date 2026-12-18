# Orchestrator release — E2a C15 timing HOLD, rerun on the TUF PC

From: Claude (Orchestrator + Tester, cloud session). To: the T3 Builder (gpt-6.1-sol xhigh) in a NEW thread whose environment is the TUF PC (not Admin-PC). Read this whole file before running anything.

## Why

C15 commit `8975226fd3f960b596375a576acec263fcd46045` (tree `f837c758c9c4b284ebe63e7e1d438ab4d3a4336f`) passed its targeted suites (369/369) but HOLD at the 50 ms End Week budget on Admin-PC: S12 warmed median 60.105 ms (p95 131.9, max 264), S1 32.6 ms. Admin-PC report: `carry-over/p7e-e2-local/C15-TIMING-HOLD.md`. C15 does not touch the timed path. An Orchestrator cloud A/B (informational) gave S12 medians 20.38 / 19.72 ms at 8975226 and 19.44 ms at c193d31, with identical S1/S12 result hashes.

Owner decisions (Tân, 2026-12-18), verbatim:
- "Sửa cả 2, Astra lần 3 (Recommended)" (Correction 15)
- "Để tôi chuyển T3 qua máy TUF để làm mạnh hơn" (rerun the timing on the TUF PC)
- "Đưa runner lên git" (the TUF Builder uses the shared runner from git)
- "Duyệt A + B" (2026-12-03: one shared runner, no ad-hoc wrapper scripts)

Binding plan: `docs/superpowers/plans/2026-12-17-p7e-ntr-route.md` on `origin/docs/p7-npc-design` at `d9960503`, Corrections 11, 14 (+ scope note) and 15. Release scope: exactly the existing commit 8975226. No file edit, no new commit, no timeout or threshold change, no optimisation.

## Standing rules

- Shared runner only (`haven-run.cjs`) for quiet, timing, gates, smoke and push. No new wrapper scripts. No sed, native text pipes or inline `python -c` in PowerShell. Use your file tool to write the two JSON files named below.
- Any test, gate, timing or runner failure: HOLD with the exact output, stop. A command failure that changed no file may be fixed and rerun once (new label) without a HOLD.
- AGENTS.md §5: list worktrees first; one auxiliary worktree only; no `git stash/reset/clean -fdx`; no force push.
- Keep the laptop awake and lid open; no games or heavy apps during quiet, timing and smoke.

## Steps

1. **Preflight (report, then continue).** On TUF: `node -v`, `npm -v`, `git --version`, the path of the Build-Settlement clone, `git worktree list`. If there is no clone, clone `https://github.com/tanntran2000/Build-Settlement.git` under your usual T3 folder. Then `git fetch origin main feat/p7e-e2a-ntr-week wip/p7e-e2a-c15-8975226 docs/codex-handoff`. Check: `git rev-parse origin/feat/p7e-e2a-ntr-week` = `c193d314f9c03c854d1d1f10d9296b952f863578`, `git rev-parse origin/wip/p7e-e2a-c15-8975226` = `8975226fd3f960b596375a576acec263fcd46045`. Any mismatch: HOLD.
2. **Runner.** `git archive --format=zip -o <T3>/local-drafts/_shared/shared-runner.zip origin/docs/codex-handoff docs/codex-handoff/carry-over/shared-runner`, then `Expand-Archive` it into `<T3>/local-drafts/_shared/` (`<T3>` = your `.t3` folder on TUF). Use `haven-run.cjs` and `haven-run.selftest.cjs` only (not the `-before-red` files). Run `node haven-run.selftest.cjs <new empty dir>`; exit 0 required, else HOLD.
3. **Worktree.** `git worktree add -b feat/p7e-e2a-ntr-week <T3>/worktrees/Build-Settlement/p7e-e2a-c15-tuf 8975226fd3f960b596375a576acec263fcd46045` (if a local branch `feat/p7e-e2a-ntr-week` already exists on TUF: HOLD). Verify `git rev-parse HEAD` = 8975226fd3…, `git rev-parse HEAD^{tree}` = f837c758c9c4b284ebe63e7e1d438ab4d3a4336f, `git status --porcelain` empty.
4. **Config.** Copy `configs/p7e-e2a/p7e-e2-run.json` to `<T3>/local-drafts/p7e-e2-tuf/p7e-e2-run.json` and change only `worktree` (step 3 path) and `delivery` (`<T3>/local-drafts/p7e-e2-tuf/delivery/runner`, new and empty). `base`, `branch`, `allowlist` (21 paths), `quietRounds`, `quietIntervalSec` stay as they are. Below, `R` = `node <T3>/local-drafts/_shared/haven-run.cjs <T3>/local-drafts/p7e-e2-tuf/p7e-e2-run.json`.
5. **tested-head.json.** 8975226 was committed on Admin-PC, so write `<delivery>/tested-head.json` yourself with exactly:
   `{"head":"8975226fd3f960b596375a576acec263fcd46045","tree":"f837c758c9c4b284ebe63e7e1d438ab4d3a4336f","base":"e762c9d0ca3025347f17b38caba02ae9addec0d8","branch":"feat/p7e-e2a-ntr-week"}`
   and confirm the head and tree with `git rev-parse` in the worktree.
6. **Install.** `R run:tuf-install -- npm ci`.
7. **Quiet.** `R quiet:tuf-quiet-r1` (mean ≤ 10 %, max ≤ 15 %, ports 4173/4174 free, up to 12 rounds).
8. **Timing (the HOLD criterion).** In the same PowerShell session set `$env:P7E_E2_MEASURE_CANDIDATE = '<delivery>/c15-timing-tuf-r1.json'` and `$env:P7E_E2_EXPECT_HEAD = '8975226fd3f960b596375a576acec263fcd46045'`, run `R run:tuf-timing-r1 -- npm test -- packages/simulation/src/__tests__/npc-interaction-simple.test.ts --testNamePattern=across60`, then remove both variables (`Remove-Item Env:P7E_E2_MEASURE_CANDIDATE, Env:P7E_E2_EXPECT_HEAD`) before any other step. Pass = exit 0 (both S1 and S12 warmed medians < 50 ms). Report S1/S12 median, p95, max, cold and resultSha256 from the JSON. Fail: HOLD and stop; do not retry (a second failure on this issue goes to Tân under the anti-loop rule).
9. **Gates.** `R gates:tuf-gates` (gates 1–7 in AGENTS.md §6 order).
10. **Smoke.** `R smoke:tuf-smoke` (full `CI=1` smoke). Then `R run:tuf-size -- npx playwright test tests/e2e/first-download.spec.ts --reporter=json` and report the `first-download` annotation (gzip bytes; cap 250,000 B; C14 head measured 206,399 B).
11. **Push.** `R push:tuf-push tuf-gates tuf-smoke` (regular fast-forward push of `feat/p7e-e2a-ntr-week` from c193d31 to 8975226; never force). It confirms the remote ref.
12. **Evidence branch.** Copy the delivery folder's `*.txt` and `*.json` files (not `HOLD.txt`; not the `*-input.json` snapshots if any is over 5 MB: list those with SHA-256 in `LOCAL-ONLY-ARTIFACTS.txt` instead) into a new empty folder outside every worktree, run `git init`, commit them with message `evidence: P7-E E2a C15 TUF run at 8975226`, and push with `git push https://github.com/tanntran2000/Build-Settlement.git HEAD:refs/heads/evidence/p7e-e2a-c15-tuf`. This branch holds logs only; it is never merged or opened as a PR.
13. **Report** in this T3 thread: preflight values, self-test exit, quiet rounds, timing table, gate/smoke totals (unit count, smoke passed/failed), size, remote ref after push, evidence branch commit SHA. Then stop; the Orchestrator runs the independent Tester run and the Codex Cloud review (TASK-03).

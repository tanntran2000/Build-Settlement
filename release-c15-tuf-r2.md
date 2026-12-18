# Orchestrator release r2 — TUF timing HOLD (oracle hash = CRLF checkout)

Cause (Orchestrator, verified): the oracle `packages/simulation/src/__tests__/fixtures/p7e-e2-main-baseline.json` is committed with LF endings (blob ae891b43…, SHA-256 010bb061277f8e605b58be59c5a67b2f909a307bbe10a7a092e4956382070834). The same bytes with every LF turned into CRLF hash to exactly bf2daf7d31c9e200a8246ef64a2b126263db19c26b11288c4618255d034eb67a, the value received on TUF. TUF's git checks files out with CRLF (core.autocrlf). Tooling fault, no code or test change. Released by the Orchestrator under the tooling-fault rule; Tân informed.

Worktree W = `<T3>/worktrees/Build-Settlement/p7e-e2a-c15-tuf`. Oracle path O = `packages/simulation/src/__tests__/fixtures/p7e-e2-main-baseline.json`.

1. Confirm: `git -C W config --show-origin --get core.autocrlf` and `git -C W ls-files --eol O` (expect `i/lf w/crlf`). Report both. If `w/` is not `crlf`: HOLD.
2. Preserve: move `<delivery>/HOLD.txt` to `<delivery>/released/HOLD-tuf-timing-r1.txt` (create `released/`). Keep `tuf-timing-r1.txt` and `c15-timing-tuf-r1.json` untouched.
3. Fix only O, from git, with LF: `Remove-Item W/O`, then `git -C W -c core.autocrlf=false checkout -- O`. Do not change any git config. Do not touch any other file.
4. Verify: `git -C W ls-files --eol O` shows `w/lf`; `(Get-FileHash -Algorithm SHA256 W/O).Hash` equals 010BB061277F8E605B58BE59C5A67B2F909A307BBE10A7A092E4956382070834; `git -C W status --porcelain` is empty; `git -C W rev-parse HEAD` is 8975226fd3f960b596375a576acec263fcd46045. Any mismatch: HOLD.
5. Continue the brief from step 7 with new labels: `R quiet:tuf-quiet-r2`; timing as step 8 with `P7E_E2_MEASURE_CANDIDATE = '<delivery>/c15-timing-tuf-r2.json'` and label `run:tuf-timing-r2`; then steps 9–13 unchanged. The evidence branch (step 12) includes the r1 logs, `released/` and this release.
6. Any further failure, for any reason: HOLD and stop. No second repair.

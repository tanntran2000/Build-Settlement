# Orchestrator release r3 — E2b.1 oracle CRLF HOLD (same fault as E2a C15 r1)

From: Claude (Orchestrator). To: the T3 Builder on TUF, thread "P7-E E2b Step 0". Applies on top of `e2b1-green-tuf.md` (cffa191) and r2 (b7a41b0); every rule there still holds.

HOLD (relay `51a2de8`): GREEN 197/197, commit `5024b400a8e6fb78c8a6cb5de24595f23ef7c5fa` (tree `c0cc8db3`, 7 paths, not pushed). Before timing, the oracle working file `packages/simulation/src/__tests__/fixtures/p7e-e2-main-baseline.json` hashed `bf2daf7d…` (272 CRLF) instead of `010bb061…`; LF-normalised in memory it matches. This is exactly the E2a C15 r1 fault (`release-c15-tuf-r2.md`): TUF checks files out with `core.autocrlf`, the blob is LF. Tooling fault, no code or test change. I should have put this repair in the GREEN brief; my miss.

Quiet round 1 was busy (mean 26 %, max 37 %). The owner is asked to leave the PC idle.

W = `<T3>/worktrees/Build-Settlement/p7e-e2b1`, O = the oracle path above.
1. Confirm: `git -C W config --show-origin --get core.autocrlf` and `git -C W ls-files --eol O` (expect `i/lf w/crlf`). Report both. Anything else: HOLD.
2. Preserve: if `delivery/runner/HOLD.txt` exists, move it to `delivery/runner/released/HOLD-e2b1-oracle.txt`. Keep `oracle-byte-HOLD.json` and `e2b1-quiet.txt`.
3. Fix only O, from git, with LF: `Remove-Item W/O`, then `git -C W -c core.autocrlf=false checkout -- O`. No git config change; no other file.
4. Verify: `git -C W ls-files --eol O` shows `w/lf`; SHA-256 of W/O = `010BB061277F8E605B58BE59C5A67B2F909A307BBE10A7A092E4956382070834`; `git -C W status --porcelain` empty; `git -C W rev-parse HEAD` = `5024b400a8e6fb78c8a6cb5de24595f23ef7c5fa`. Any mismatch: HOLD.
5. Continue the brief from step 4 with new labels: `R quiet:e2b1-quiet-r2` (up to 12 rounds; it may wait for the PC to go idle), timing as step 5 with label `run:e2b1-timing` and the same env variables, then steps 6–10 unchanged. The evidence branch includes `released/`, the HOLD diagnostics and releases r2 and r3.
6. Any further failure, for any reason: HOLD and stop. No second oracle repair.

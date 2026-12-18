# Orchestrator release — index-refresh HOLD (tooling only, final)

Orchestrator diagnosis (read-only): the 11 paths are `i/lf w/lf` while the rest of the checkout is `w/crlf` under system core.autocrlf=true, so Git reports them modified although `git diff` is empty and every byte matches the tested snapshot. The committed head is unaffected; push does not depend on the working tree.

1. Do NOT run refresh, checkout, reset, stash, clean or any file edit. Leave the working tree as is.
2. Replace the clean-status guard with the byte guard only: the 14 source files plus the frozen oracle must still match their tested hashes, and `git diff` and `git diff --cached` must be empty. Record the 11 stat-only paths in GREEN-REPORT.md.
3. Rebuild at the head and finish the size comparison (base e762c9d0 vs head, cap 250,000 B; must equal the captured 205,963 B or explain).
4. Push 1018fdfba6c8beb37ebc1d03a5410bc9bf44fd1c to origin feat/p7e-e2a-ntr-week (no PR, no force). Confirm the remote ref equals that SHA. Update GREEN-REPORT.md.
5. Any failure: HOLD with the exact output.

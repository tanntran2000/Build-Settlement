# Orchestrator release — size-restore HOLD (tooling only)

Verified by Orchestrator: HEAD 1018fdfba6c8beb37ebc1d03a5410bc9bf44fd1c; `git diff` and `git diff --cached` are empty; the 11 `M` paths are stat-only (autocrlf=true + LF working files). Committed E2a blobs contain no CR bytes. This is a tooling HOLD; Orchestrator releases Option A.

1. Run `git update-index --refresh` once (index/stat only). No checkout, reset, stash, clean or file edit.
2. Confirm `git status --porcelain` is empty and all 14 source files plus the frozen oracle still match their tested hashes. If not, HOLD with the exact output.
3. Continue as already authorized: rebuild at the head, complete the size comparison (base e762c9d0 vs head, cap 250,000 B; must equal the captured 205,963 B or explain), push 1018fdf to origin feat/p7e-e2a-ntr-week (no PR), update GREEN-REPORT.md.
4. No gate rerun is required: gates 1-7 and smoke 554/554 already passed at this exact head.
5. Any failure: HOLD with the exact output.

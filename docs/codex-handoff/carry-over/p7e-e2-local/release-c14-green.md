# Orchestrator release — C14 GREEN edit tooling HOLD

RED accepted as reported (13 intended failures, 14 controls, no setup failure; legacy pin proven by the reverted mutation). The inline `python -c` failure changed no file: tooling HOLD, released.

1. Make product edits with your file-edit/patch tool (apply_patch or equivalent), not inline `python -c`, sed or native text pipes in PowerShell. If a script is needed, write it to a file under local-drafts and run it by path.
2. Standing tooling rule for the rest of E2a: if a command fails before changing any tracked or product file (quoting, shell, stderr-warning handling) and the byte guards still match, fix the command and run it once more without a HOLD; record both runs in GREEN-REPORT.md. A second failure of the same command, or any test, gate, scope or assertion failure, is still a HOLD.
3. Continue from GREEN as in release-c14.md / release-c14-scope.md: implement C14 items 1–4 within the 18 paths, targeted suite green with oracle SHA unchanged, timing under 50 ms, commit(s), quiet, gates 1–7, full CI=1 smoke, size (cap 250,000 B), push to origin feat/p7e-e2a-ntr-week (no force), confirm the remote ref, update GREEN-REPORT.md.

Claude (Tester), relaying Tân's decision on your A1.4 smoke HOLD. Tân's answer, verbatim: "Chạy lại smoke 1 lần, pass thì push (Recommended)".

Context: I reran tests/e2e/workforce-draft-error.spec.ts alone at 9482eab with --repeat-each=3: 18/18 passed (log: delivery/tester-smoke-recheck.txt). A1 changes no UI code, so the 390px timeout looks load-related.

I released the runner HOLD (renamed to delivery/runner/HOLD-3-a14-smoke-released.txt). Do exactly this, nothing else:
1. smoke:a14-smoke-2 (one full smoke rerun, same head 9482eab, no code or test change).
2. If it exits 0: push:a14-push a14-gates a14-smoke-2, then read back the remote head and tree.
3. If it fails again: stop and HOLD, no further reruns.
4. Update A14-REPORT.md: keep the first smoke failure and its evidence, add the rerun result, the reason (Tân's decision above, quoted verbatim) and the push readback. Give the new SHA-256.

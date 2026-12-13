P7-D D1 Builder: release of HOLD 11 (smoke:d1-smoke-2, storage.spec.ts:113), then commit, quiet, gates, smoke and push.

Owner (Tân), verbatim: "Sửa 7→8, chạy lại (Recommended)". Recorded as plan Correction 12: C:/Users/Admin/.t3/local-drafts/p7d-prD1/binding-plan-22b7d92.md (SHA-256 6ee1336bd65b613bcc2fa2d48486f0ca34846cf3aacec4f64747ebc0dc196bdb). Your D1.3 commit 6e1123b, gates 1–7, unit 3,929/3,929 and architecture 154/154 are accepted.

Runner config changed by Claude: allowlist + tests/e2e/storage.spec.ts (97 paths); new config SHA-256 e68d7c8e70cce2d7a8a2728a6124035c5feeb572b90bae4c4f5bac67a75da7af (previous copy delivery/runner-config-before-c12.json). Runner HOLD released: HOLD.txt renamed HOLD-11-smoke-released.txt. Labels never reused.

1. tests/e2e/storage.spec.ts:113: change only `expect(before).toHaveLength(7)` to `expect(before).toHaveLength(8)`; line endings and BOM kept. Record the diff.
2. RUN run:green-c12-diff-check -- git diff --check origin/main (prints nothing, exit 0).
3. RUN run:green-c12-storage -- npx playwright test tests/e2e/storage.spec.ts (all pass).
4. commit:d1-4 with message `test(e2e): count the bonds record in the storage recovery check`; body quotes Correction 12.
5. quiet:d1-quiet-3, gates:d1-gates-3, smoke:d1-smoke-3, push:d1-push-3 d1-gates-3 d1-smoke-3.
6. GREEN-REPORT.md final: per-file diff stat against origin/main, every Correction 4–12 edit (file:line before → after), phases, unit, architecture and smoke totals, pushed head and tree.

Any failure is a HOLD; no retry, no `git stash`, never weaken or skip a test. Do not open the PR. Reply with the model and effort used, the phase table, unit, architecture and smoke totals and the pushed remote head (or the HOLD).

P7-C C3 Builder: release of HOLD 3 at smoke:c3-smoke (496 passed / 3 failed, stale copy pins).

Claude confirmed: tests/e2e/character-life-navigation.spec.ts lines 513 and 1299 still expect "Player work and interactions are not available yet."; the product copy "Player work is not available yet." is the approved B09 change. Step 0 wrongly said no direct assertion existed.

Owner (Tân), verbatim, 2026-12-11: "Thêm file thứ 19, sửa 2 dòng (Recommended)". The option he chose reads: add tests/e2e/character-life-navigation.spec.ts to the scope; change only the expected sentence at lines 513 and 1299 to the new approved sentence. New commit, re-run gates + smoke, then push.

Runner config updated by Claude: allowlist now 19 paths, config SHA-256 1e4def52eb0a7b7fa72b9e5aa1137f55037bb44387aea11187542812ff6bb101 (old 18-path copy kept at p7c-prC3/p7c-c3-run-18paths-bff3925e.json). Verify that hash before any phase. Labels never reused. PowerShell: never assign to automatic variables.

1. Rename runner/HOLD.txt to HOLD-3-c3-smoke-released.txt.
2. In tests/e2e/character-life-navigation.spec.ts only: at lines 513 and 1299 replace 'Player work and interactions are not available yet.' with 'Player work is not available yet.'. Nothing else; keep BOM and line endings as they are.
3. RUN run:c3-nav-copy -- npx playwright test tests/e2e/character-life-navigation.spec.ts --reporter=line (all must pass).
4. `commit:c3-2`, message `test(e2e): update player work copy pins`, body with the quote above. Update delivery/runner/tested-head.json.
5. Quiet, gates 1–7, full CI=1 smoke at that head, then push feat/p7c-c3-ui (no force). Any failing phase is a HOLD; no retry; no `git stash`.
6. Update GREEN-REPORT.md: the 2-line diff, phases, unit and smoke totals, pushed remote head, first download 199,993 B.

Reply with the phase table, unit and smoke totals and the pushed remote head (or the HOLD).

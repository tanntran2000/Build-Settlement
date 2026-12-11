P7-C C3 Builder: release of the budget HOLD at run:astra1-first-download (200,123 B gzip, 123 B over 200,000 B).

Owner (Tân), verbatim, 2026-12-11: "Cho vượt: mức mới 200.250 B (Recommended)". The option he chose reads: keep every fix. Add first-download.spec.ts as the 21st file and only change the 200000 constant to 200250. 127 B remain. The headroom WP before P7-D (already approved) brings it back down.
Owner budget rule, verbatim: "nghiên cứu nếu vượt thì xem điều kiện nó mang lại. Nếu tốt cho gameplay thì có thể cho phép vượt".

Runner config updated by Claude: allowlist now 21 paths (adds tests/e2e/first-download.spec.ts), config SHA-256 5262f2e87edc7c4f0b1d11122d70e786f00ccc1b8678408e663af1f353210fa7 (old 20-path copy at p7c-prC3/p7c-c3-run-20paths-cc75d374.json). Verify the hash first.

1. Rename runner/HOLD.txt to HOLD-astra1-budget-released.txt.
2. In tests/e2e/first-download.spec.ts only: line 7 `const BUDGET = 200_000;` → `const BUDGET = 200_250;` and the test title at line 48 '... under 200,000 B gzip' → '... under 200,250 B gzip'. Nothing else; BOM and line endings kept.
3. Re-run the first download (new label), record the size, then continue brief-astra-fix1.md from step 7 (targeted runs, typecheck, npm test, commit with all three owner quotes of this fix, quiet, gates 1–7, CI=1 smoke, push without force) and step 8 (ASTRA-FIX1-REPORT.md with the budget diff). Any failing phase is a HOLD; no retry; no git stash.

Reply with the phase table, first-download size, unit and smoke totals and the pushed remote head (or the HOLD).

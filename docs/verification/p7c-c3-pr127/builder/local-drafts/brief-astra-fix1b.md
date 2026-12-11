P7-C C3 Builder: release of the scope HOLD in the Astra r1 fix (C3.3).

Owner (Tân), verbatim, 2026-12-11: "Thêm file thứ 20, chỉ thêm 1 block (Recommended)". The option he chose reads: only add 1 new regression test block, do not edit existing tests in that file. The Builder continues the whole P1 + 4 P2 fix.

Runner config updated by Claude: allowlist now 20 paths (adds packages/simulation/src/__tests__/npc-interaction-consent.test.ts), config SHA-256 cc75d37452a22af069a97311aaaeb620d0e0ad9c0c44f422aeda3dfcf6bd1771 (old 19-path copy kept at p7c-prC3/p7c-c3-run-19paths-1e4def52.json). Verify that hash before any phase.

In that file: add exactly one new `it(...)` block (append only; no existing line changed; BOM and line endings kept) that covers both P1 paths through the public command boundary, as in the earlier brief step 1.
Then continue brief-astra-fix1.md from step 1 to step 8 unchanged (RED first, fixes, sizes and the owner budget rule, targeted runs, commit with both quotes, quiet, gates, smoke, push, ASTRA-FIX1-REPORT.md). Any failing phase is a HOLD; no retry; no git stash.

Reply with the phase table, first-download size, unit and smoke totals and the pushed remote head (or the HOLD).

# Orchestrator release — Correction 13 (owner decision), E2a gate 6 HOLD

Owner Tân, 2026-12-18, verbatim: "Thêm file 14, sửa 2 kỳ vọng (Recommended)". Plan Correction 13 is commit 95fa882 on docs/p7-npc-design.

1. Allowlist becomes 14 paths: add packages/simulation/src/__tests__/npc-intents.test.ts, for this change only.
2. Apply Option A exactly as in GREEN-REPORT.md / MISSED-PIN.json: on npc-intents.test.ts:119 change only the two expectations (full report expectation gains the two observed `ntr` warning rows; exact Object.keys order gains `ntr` last). No fixture, other assertion, product or timeout change.
3. Run that test file once; must pass. Commit as `test(simulation): pin ntr report rows in intents test` (1 path).
4. Continue as already authorized at the new head: quiet phase (same limits), gates 1-7, full CI=1 smoke, first-download size base e762c9d0 vs head (cap 250,000 B), push to origin feat/p7e-e2a-ntr-week (no PR), update GREEN-REPORT.md with the owner quote.
5. Any failure: HOLD with the exact output. No other edit or retry.

P7-D D2 Builder: release of GREEN HOLD 1 (green-unit, mansion-week.test.ts:113). Continue GREEN from step 4 of brief-green.md.

Owner (Tân), verbatim, 2026-12-13: "Thêm file, Stress 10→20 (Recommended)". Recorded as plan Correction 19: C:/Users/Admin/.t3/local-drafts/p7d-prD2/binding-plan-e6aac8c.md (SHA-256 e1dccb8ae0de54e601b4d8604847cf978df7314ab01ef5a3554dbc8588d45693) = plan at e6aac8c on docs/p7-npc-design. Read Correction 19 fully.

Runner: HOLD.txt is renamed to HOLD-1-green-unit-released.txt. The config now has 25 paths (adds packages/simulation/src/__tests__/mansion-week.test.ts); new config SHA-256 f568aa0eb4d04561b9e45a6dc10e50af013b8e4e89747e8756fb1696dc61cf21. Check it first. Labels never reused. Never edit any file while the smoke runs.

1. In packages/simulation/src/__tests__/mansion-week.test.ts, in the block `applies only funded Bedroom level %i terms for affection starting at %i` only, change `s.npcs[0].life.stress = 10;` to `s.npcs[0].life.stress = 20;`. Nothing else in the file; keep its line endings and BOM state.
2. RUN run:green-ex-mansion-week -- npx vitest run packages/simulation/src/__tests__/mansion-week.test.ts (all pass).
3. RUN run:green-unit-2 -- npm test (all pass). Any other failure is a new HOLD with evidence; do not fix it.
4. Continue brief-green.md steps 5–7: `commit:d2-2` (message `feat(simulation): npc bonds week`, body with every owner quote: "Giao Step 0 D2 đi"; "Duyệt cả 9 theo A (Recommended)"; "Sửa dòng mock, chạy lại B (Recommended)"; "Thêm file, Stress 10→20 (Recommended)"), then quiet:d2, gates:d2, smoke:d2, push:d2 d2 d2, then GREEN-REPORT.md (add the mansion-week diff and the before/after values to the changed-expectation list).

Do not open the PR. Reply with the model and effort used, the phase table, unit and smoke totals and the pushed remote head (or the HOLD).

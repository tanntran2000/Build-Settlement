P7-D D3 Builder: GREEN HOLD 1 released. Continue GREEN (D3.1, D3.2), gates, smoke and push.

Owner (Tân), verbatim, 2026-12-14: "Đưa bước lộ bí mật vào D3.1 (Recommended)". It is plan Correction 25: C:/Users/Admin/.t3/local-drafts/p7d-prD3/binding-plan-d335316.md (SHA-256 f19cff7b341bc5d6faef1c7abeef6b1c66c4d08f2c6c85ddbdd3848a6eebee8b) = plan at d335316 on docs/p7-npc-design. Read Correction 25. Your option A, exactly: no test changes, still two commits.

Follow brief-green.md (C:/Users/Admin/.t3/local-drafts/p7d-prD3/brief-green.md) with these changes only:
- Step 1 (D3.1) also implements `runSecretStep` (End Week step (f)) and the report `secrets` field, so `npc-arcs.test.ts` passes 32/32 before `commit:d3-1`.
- Step 2 (D3.2) is `ANSWER_SECRET` in npc-secret-command.ts, routing in character-life-command.ts and advertising in character-life-observation.ts.
- Commit bodies carry every owner quote for D3: "Giao Step 0 D3 đi"; "Duyệt cả 6 theo A (Recommended)"; "Sửa 3 test, làm tiếp (Recommended)"; "Đưa bước lộ bí mật vào D3.1 (Recommended)".
- New labels only; `run:green-arcs` was not run, so it may be used now.

Everything else in brief-green.md stands (14 paths, ownership of NPC writes, no pin or timeout changes, quiet → gates → smoke → push, GREEN-REPORT.md written after the smoke; keep this HOLD's report as GREEN-REPORT-HOLD1.md by writing the new report to GREEN-REPORT.md only after renaming the old one with a plain file rename). Anti-loop: 2 failed attempts on anything is a HOLD.

Reply with the model and effort used, the phase table, unit and smoke totals and the pushed remote head (or the HOLD).

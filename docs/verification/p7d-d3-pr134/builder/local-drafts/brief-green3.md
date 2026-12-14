P7-D D3 Builder: GREEN HOLD 2 released. Fix A014's setup, then continue GREEN (D3.1, D3.2), gates, smoke and push.

Owner (Tân), verbatim, 2026-12-14: "Sửa setup A014, làm tiếp (Recommended)". It is plan Correction 26: C:/Users/Admin/.t3/local-drafts/p7d-prD3/binding-plan-24e8f63.md (SHA-256 2f27586694385ef1c301679ada8134074c635e036d5507034fa0fd5ebac01e82) = plan at 24e8f63 on docs/p7-npc-design. Claude confirmed your finding: helpers/npcs.ts appends `maids-quarters` first, so `room-3` is Maids' Quarters.

The runner HOLD is released: Claude renamed delivery/runner/HOLD.txt to HOLD-1-green-arcs-released.txt. Labels are never reused (`green-arcs` is spent).

1. In npc-arcs.test.ts A014 setup only (:184), set `room-3`'s `typeId` to `'bedroom'` before its existing `level = 3` assignment. No other test byte changes; keep LF, no BOM, no EOF blank line.
2. RUN run:green-arcs-2 -- npx vitest run packages/simulation/src/__tests__/npc-arcs.test.ts (32 pass). If A014 still fails, HOLD; do not try a second setup change.
3. Then continue brief-green.md as amended by brief-green2.md from `commit:d3-1` on: D3.2, the per-file runs, typecheck, `npm test`, `commit:d3-2`, quiet → gates → smoke → push, GREEN-REPORT.md after the smoke (first rename the current GREEN-REPORT.md to GREEN-REPORT-HOLD2.md with a plain file rename).
4. Commit bodies carry every owner quote for D3: "Giao Step 0 D3 đi"; "Duyệt cả 6 theo A (Recommended)"; "Sửa 3 test, làm tiếp (Recommended)"; "Đưa bước lộ bí mật vào D3.1 (Recommended)"; "Sửa setup A014, làm tiếp (Recommended)". The GREEN report lists the A014 setup diff next to E01/E02.

Anti-loop: 2 failed attempts on anything is a HOLD. Reply with the model and effort used, the phase table, unit and smoke totals and the pushed remote head (or the HOLD).

P7-D D3 Builder: RED oracle fix only (A024, A025, A029). No product edit, no commit, push, PR or merge in this turn.

Your RED HOLD is released for this fix. Owner (Tân), verbatim, 2026-12-14: "Sửa 3 test, làm tiếp (Recommended)". It is plan Correction 24: C:/Users/Admin/.t3/local-drafts/p7d-prD3/binding-plan-f2400a6.md (SHA-256 e82c585bf7a38ebb1f41f2663ed4deec64d7191e255b78a5fd540670324a20a5) = the plan at f2400a6 on docs/p7-npc-design. Read Correction 24.

Claude's check (done): I re-ran your four files at 5e9c776 and got the same 53 failed / 56 passed, and I recomputed the three oracles from the shipped data (perAction 2, decay 5, cap 10, rival add 2, jealous ×2 at strength 50, jealousyPerTierPercent 50, `runNpcDrives` eases Joy and Sadness only). Your proposed values are right.

Edit only these expected values in packages/simulation/src/__tests__/npc-arcs.test.ts, nothing else:
- A024 (:309–311): `tier === 1 ? 18 : 20` → `tier === 1 ? 23 : 25`; `toBe(10)` → `toBe(15)`; `toBe(95)` → `toBe(100)`.
- A025 (:318–322): `tier === 1 ? 21 : 25` → `tier === 1 ? 26 : 30`; `tier === 1 ? 17 : 18` → `tier === 1 ? 22 : 23`; `tier === 1 ? 30 : 40` → `tier === 1 ? 35 : 45`.
- A029 (:354): the jealousy `toBe(17)` → `toBe(22)`.
Keep LF, no BOM, no EOF blank line.

Same runner and config as before (RUN = `node C:/Users/Admin/.t3/local-drafts/_shared/haven-run.cjs C:/Users/Admin/.t3/local-drafts/p7d-prD3/delivery/runner/p7d-d3-run.json`; check both SHA-256 values first). New labels only:
1. RUN red:red-arcs-2 -- npx vitest run packages/simulation/src/__tests__/npc-arcs.test.ts
2. RUN run:red2-typecheck -- npm run typecheck
3. RUN run:red2-status -- git status --porcelain
4. RUN run:red2-hash-arcs -- git hash-object packages/simulation/src/__tests__/npc-arcs.test.ts

Expected: npc-arcs 30 failed / 2 passed as before; A024 and A025 now fail with their predicted missing-trait first failure (base 22 vs 23, base 24 vs 26), A029 unchanged (missing API). Then HOLD with C:/Users/Admin/.t3/local-drafts/p7d-prD3/delivery/RED2-REPORT.md: the diff, the per-block rows for A024/A025/A029 (predicted vs observed first failure), the new file hash and the runner phases with exit codes. Do not start GREEN. Anti-loop: 2 failed attempts on anything is a HOLD.

Reply with the model and effort used, the runner phases with exit codes, the pass/fail count and the report path.

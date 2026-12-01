# Correction 26 — optimization ready, checkpoint clarification

## 1. Execution choice

The optimization is complete within the three approved product files and one new R4 test file. No performance acceptance run or commit has been made in this round.

The pinned runner requires `assert.equal(git('status', '--porcelain'), '')` at lines 62 and 247. The current instruction says “If perf passes: commit the optimization”. Running that exact unchanged runner on the uncommitted candidate is therefore blocked by its cleanliness precondition.

- **A — Recommended:** allow one local checkpoint commit of the exact candidate below before measurement. Keep the runner, fixtures, sample counts and rules unchanged. If any perf criterion misses, HOLD at that checkpoint; no further optimization and no push. If perf passes, complete exact-head gates/smoke and push as instructed.
- **B:** keep the commit after perf and have Orchestrator specify the authorized way to measure WIP while retaining the pinned runner. No readiness shim, hidden dirty-state suppression, or runner change has been applied.

This question is about the requested execution sequence and the runner's concrete precondition. It is not a new gameplay decision, threshold change, or failed optimization round.

## Reviewable candidate

- Base HEAD: `d258eb88db2ac589423169f1ec18bf3f8b22cb66`, tree `3764cd9a418584a7c7665a405f79b854a69d98ad`.
- Candidate tree: `1a44a197a11eb2b9a7fc2c1745cfe40b655b6848` (written using a separate temporary Git index; no commit, branch switch or worktree creation).
- Exact patch: `c26-candidate.patch`; source snapshots and hashes: `c26-candidate/`, `c26-candidate.json`.
- Product files: `packages/core/src/mansion/furniture.ts`, `packages/core/src/mansion/effects.ts`, `packages/simulation/src/mansion-week.ts`.
- New R4 test file extended: `packages/simulation/src/__tests__/mansion-furniture.test.ts`. All pre-existing assertions remain unchanged.

The dispatch-local plan shares sums by room and recipient group, then shares capped final deltas by hobby match count. Shared groups are deduplicated against the sleeping room. Integer/bps sums retain one final magnitude floor after fit, hobby and cap. `runMansionWeek` applies prepared numeric deltas; the public legacy helper retains the same writes. Player skill furniture totals are prepared once as well.

Eligibility remains live at lookup: contract expiry can clear training without changing an NPC role, so the closing “no training” variant is prepared too. No new saved field, save cache, random draw, rule or value.

## Evidence before measurement

- New prepared-plan test recorded RED on `d258eb8`: missing `npcFurniture` function. Final targeted suite: 78/78; lint/core/simulation typecheck exit 0.
- Frozen final candidate full unit: **3,680/3,680 in 172 files**, exit 0 (`R4.4-c26-frozen-unit.txt`). This validates the candidate tree above; it is not a post-commit exact-head gate.
- Mutation forcing the prepared lookup to treat a renewed/cleared NPC as a trainee failed the exact full-NPC comparison. Source bytes restored.
- `proof-c26.mjs` intercepts successful End Week results for evidence only. It records state and report byte lengths and separate SHA-256 digests for all economic, pace and affordability routes, including the driver’s additional unused style runs, plus both real-codec perf fixtures.
- Baseline and final candidate: **2,162 records, byte-identical digest files**, SHA-256 `8627552ecd52c160c36d974b0836a512c0a065885980fa0c01eec2d4cade656b`.
- Full calibration output remains SHA-256 `81d6ae8433193de1cb7402fff56777a653e3465cfb7e6198a12bf4bbe7059739`; pace remains `5cc2e4f1019e240308f2c21339f47f4894a0888bab444bd5a3d8b43f7076998e`; affordability remains `be2a1c3f4d3d71acecb336c94df9b2dfa11c83bf2c8c2b157c4e63700218b5a4`.
- All 27 frozen pins remain byte-identical. Changes since `d258eb8` are exactly the four authorized files.

The final candidate has not been timed. The previous 0.1525 ms result belongs to `d258eb8` and is not a measurement of this candidate. No final exact-head gate, full smoke, push, PR or merge has been performed for correction 26.

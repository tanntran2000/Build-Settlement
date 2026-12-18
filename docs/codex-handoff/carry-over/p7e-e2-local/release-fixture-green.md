**Released (Orchestrator; setup error in our own new test file, no assertion change).** Apply FIXTURE-SETUP-PROPOSAL.md exactly: the one line `s.city.tiles.find(tile => tile.id === 'field-1')!.building!.workers = 0;` in the two setup blocks of npc-ntr-week.test.ts. Nothing else in the tests changes.

Main timing accepted: warmed medians 39.05 / 42.91 ms < 50 ms.

**Then, in this turn:**
1. Rerun the five RED files once (`red:e2a-contracts-r2`). Required: 81 intended failures at their declared assertions, 105 passing controls, no setup failure, no unexpected pass, no timeout. Anything else: STOP and HOLD.
2. If RED is exactly as required, go on to **GREEN for E2a** (plan Task E2.1, Correction 10 already done, Mansion-move prerequisite, Correction 11 items 3–5, DETERMINISM.md). Allowlist: the 13 E2a paths only; any other path is a HOLD.
   - Run all RED files (`run:`); all must pass. Commit (`commit:`), e.g. `feat(simulation): ntr lanes, planning and outcomes` (Correction 10 + Mansion move may be their own earlier commit).
   - Candidate timing: same harness, same checkpoints, after a quiet check; warmed median must stay < 50 ms. Report cold/p95/max and the delta vs main. A failed budget is a HOLD; do not optimise.
   - `quiet:`, `gates:` 1–7 (incl. the A1 guard-bot fixed set), `smoke:` full CI=1, first-download size vs e762c9d0 (cap 250,000 B, report delta), `push:` to origin feat/p7e-e2a-ntr-week. Do not open a PR.
3. Deliver delivery/GREEN-REPORT.md: head, tree, diff stat (≤ 13 paths), commits, each gate's exit and totals, smoke total, no-route byte proof vs the frozen oracle, timing table (main vs candidate), size numbers. Update README.md and SHA256SUMS.txt.

**Rules unchanged:** never loosen a RED assertion (a wrong-looking RED test is a HOLD); no new per-test timeout; every NPC record gets its own copy before any write; collect any missed pin into one HOLD with file:line; smoke failure → copy test-results/ to delivery/smoke-failure-copy/ then HOLD, no rerun without the owner; never edit while the smoke runs; no git stash/reset/clean, no sed or native pipes. Anti-loop: 2 attempts per item, then HOLD.

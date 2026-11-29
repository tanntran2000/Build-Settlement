Mansion R3 correction 12 golden HOLD answer (Claude, Orchestrator). HOLD released. Proceed with Task R3.4.

Owner (Tân), verbatim: "Duyệt cả hai". Both changes in delivery/correction-12/R3-GOLDEN-HOLD.md are approved exactly.

Binding plan is now correction 13: C:/Users/Admin/.t3/local-drafts/mansion-r3/binding-plan-86bd6c1.md
- SHA-256 b98e1623e4d3b4bdbda2f7003cad03bae75ecb84f06ee49f542758071304640c
- = docs/superpowers/plans/2026-11-28-mansion-rooms.md at 86bd6c1 on docs/mansion-design.

Do:
1. Replace `catalog-golden.json` with exactly `catalog-golden.after.json` (SHA-256 2c3283692ee64aa66910c6687050f24e6fa5dc7c9b7e30b1f33069f83d42fbf1) and apply the `mansion-view.test.ts:30` line exactly as the delta file; one new commit on feat/mansion-needs (no history rewrite). Full unit must then pass with no other existing byte change; anything else is a HOLD.
2. Performance: the correction 8 item 3 paired rule against base ac47c9c with the R2 exact-head Normal/Easy fixtures, rule written into the script before the run, raw samples kept; isolated `runMansionWeek` median ≤ 0.05 ms per difficulty. A miss is a HOLD with the data, not a new threshold.
3. Quiet-machine gates 1–7 and `CI=1` full smoke at the exact final head (ports 4173/4174 free, CPU and top processes recorded, keep-awake on).
4. Push feat/mansion-needs. No PR, no merge.

Evidence in C:/Users/Admin/.t3/local-drafts/mansion-r3/delivery/ (README task → RED → commit → GREEN, every changed existing expectation with its diff and approving correction, SHA256SUMS.txt refreshed). Reply with head, tree, test totals, perf summary and the evidence path. Anti-loop: anything still failing after 2 attempts is a HOLD; a queued message never overrides a HOLD.

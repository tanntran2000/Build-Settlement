Run from the repository root after applying trial.patch to base 1c407ef5fab1cb376277cdc62371ad4fa2e4dcab. Compare the resulting tree with 575f5fa5683020e4f3a50c3d19a63ac6279c24c6. The TUF local commits are not pushed; a cloud verification commit may have a different HEAD while retaining this exact tree. The gate wrapper expects a clean verification snapshot.

1. node <packet>/scripts/build-engines.cjs builds pinned main and current trial/camp bundles. Only the camp fixture bundle overrides enabled:true.
2. node <packet>/scripts/gates.cjs runs gates 1–7; then node <packet>/scripts/final-browser.cjs runs the existing save/import specs with trace off.
3. node <packet>/scripts/camp-deep.cjs runs the actual guard-bot entrypoint, GUARD_BOT_CAMP=1, 20 seeds, both difficulties,104 weeks.
4. node <packet>/scripts/measure-run.cjs MODE for random,pace,money,parity,damage,ordinary; then migration-proof.cjs and away-proof.cjs. The first measurement creates scripts/measurements. money-chart.cjs reads that output.
5. With all other checks stopped, run measure-run.cjs budget. It reads the built UI, times main/trial alternately and writes raw samples and the save artifact.

Replace <packet> with the packet directory. Dependencies and npm stay those of the repository. Helpers write rerun output beneath scripts/; the supplied measurements/ folder remains the TUF record. balance-fed-town.cjs is the unchanged Tester source for provenance; fed-town.cjs is its engine/API adapter. No node -e, shell:true, extra worktree or network fetch is required.

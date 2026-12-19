# E2b changed-line estimate and split decision

Base `d1265edd102df4185ddf4a36d9517952ca05f367`. These are additions plus changed/deleted lines, not a measured product diff. No implementation was written.

| Work | Product | Tests / test support | Fixtures / measurement support | Total |
|---|---:|---:|---:|---:|
| C12 long contact, typed data, validator and post weights | 150 | 190 | 10 | 350 |
| Tier/style/Peek/cover/gossip/cards/report integration | 240 | 540 | 0 | 780 |
| Post absence/distracted and parity/regression matrices | 50 | 160 | 0 | 210 |
| Guard invariants/diagnostics, replay and timing coverage | 0 | 220 | 70 | 290 |
| **Combined** | **440** | **1110** | **80** | **1630** |

Uncertainty: 1350–2000 total. The largest variables are the five-view/catch/approval matrices, independent guard invalid-state checks and behavior-rich timing fixture. Full-file formatting is excluded. New save keys, commands, UI rendering, dependencies and regenerated oracles/goldens contribute zero because they are out of scope.

This is above the plan's approximately 1500-line signal. **Owner decision 5 recommendation:** E2b.1 = C12 long contact (~350), then E2b.2 = the remaining tier/style/discovery/work/guard changes (~1280). Each starts from the previous merged main and independently runs its approved gates/evidence. Alternative: approve one ~1630-line E2b because the behaviors share the End Week step. No split was enacted.

The requested full-union runner config retains the exact brief's base and `feat/p7e-e2b-ntr-behaviour` branch. Do not run it before the owner resolves scope/data/text/timing/split. If split is chosen, issue narrower configs rather than silently reusing the union.

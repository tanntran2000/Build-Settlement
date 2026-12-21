# E3b full END_WEEK dispatch timing

Base: 2fdff2207835a671d79148fab1f1e50530054825, tree 94f8968bf71bfd3d7ce5ca95e748078d98d964fa.

Candidate: 349a776e90b6136dc47260a60622b38cb4d74518, tree df062e6d5118213d96fb3c999c4e23c7f9d64862.

Both runs passed on the first measurement attempt. Every warmed full-dispatch median is strictly under 50 ms. Each checkpoint uses 100 eligible NPCs, one cold dispatch, 32 warmups and 200 samples; cloning, validation, logging and hashing remain outside the timer. Input bytes and result hashes match between base and candidate for all three checkpoints. The cold figures are reported separately; the acceptance cap applies to warmed medians.

| Run | Input | Median ms | p95 ms | Max ms | Cold ms |
|---|---|---:|---:|---:|---:|
| Base | S1 | 20.99040 | 23.56850 | 26.22580 | 51.98100 |
| Candidate | S1 | 21.54540 | 24.03290 | 27.28300 | 45.74520 |
| Base | S12 | 27.04950 | 30.88220 | 32.78650 | 28.95630 |
| Candidate | S12 | 28.86235 | 34.99260 | 39.48770 | 39.12980 |
| Base | B | 25.70935 | 28.95490 | 32.23280 | 25.62850 |
| Candidate | B | 25.74025 | 28.55500 | 29.65970 | 31.55490 |

| Input | Identical input SHA-256 | Base result SHA-256 | Candidate result SHA-256 |
|---|---|---|---|
| S1 | fe0e784d48b78b62c879240420664dba3a68d63d0fd80987ca0d430b1a5b00e0 | 3796bd2c318ad1361bf9ff8b65dc2a2b8b1e1d3fd30f07f022b01470731a567e | 3796bd2c318ad1361bf9ff8b65dc2a2b8b1e1d3fd30f07f022b01470731a567e |
| S12 | 6785fc12317eb107663bc329e2f25cb0f597dd8cd27870599c1d19838f9f8f46 | f77407b830bbd928373ed9e4927e14b3d06e4d18cd657bdb959f2c9d2defdc72 | f77407b830bbd928373ed9e4927e14b3d06e4d18cd657bdb959f2c9d2defdc72 |
| B | 5e6bfc07cd875e9a1f5aa23fd930957dd2d48e7990d05a679e9b670e4f07881a | 738748c71dbb888bb0da8cda8ce53788c67ad595e58ca466281acbebf6744547 | 738748c71dbb888bb0da8cda8ce53788c67ad595e58ca466281acbebf6744547 |

Every cold, warmup and measured result within each checkpoint/run has the same per-run result hash. The frozen oracle remained 010bb061277f8e605b58be59c5a67b2f909a307bbe10a7a092e4956382070834 before and after both measurements.

| Quiet run | Passing round | CPU samples % | Mean % | Peak % | Listeners 4173/4174 |
|---|---:|---|---:|---:|---:|
| Base | 1/12 | 19, 1, 0, 0, 15 | 7.0 | 19 | 0 |
| Candidate | 1/12 | 15, 10, 2, 3, 0 | 6.0 | 15 | 0 |

Each worktree transition ran exactly once. Git produced the candidate working line endings; no LF snapshot was written back and no EOL recovery or transition rerun was needed. The context is recorded in timing-worktree-context.json.

Raw samples and exact input files are retained in e3b-timing-base.json, e3b-timing.json and their S1/S12/B input companions. Runner evidence: e3b-timing-base-prepare.txt, e3b-quiet-base.txt, e3b-timing-base.txt, e3b-timing-candidate-prepare.txt, e3b-quiet-candidate.txt and e3b-timing.txt.

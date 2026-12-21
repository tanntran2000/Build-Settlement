# E3a full END_WEEK dispatch timing

Base: 618a0e9372e9496bcb6b5d7858adf40031d12794, tree a1132ace5cf36de7ed63fcad214ec5ec3c6b8628.

Candidate: 32946978d08775abaab7c7f78ecbf21d258c4e71, tree 94f8968bf71bfd3d7ce5ca95e748078d98d964fa.

Both runs exited 0 on their first measurement attempt. Every warmed median is strictly under 50 ms. Each checkpoint uses 100 eligible NPCs, one cold full END_WEEK dispatch, 32 warmups and 200 samples. Input bytes match between base and candidate. The frozen oracle SHA-256 is unchanged before/after both runs: 010bb061277f8e605b58be59c5a67b2f909a307bbe10a7a092e4956382070834.

| Run | Input | Median ms | p95 ms | Max ms | Cold ms |
|---|---|---:|---:|---:|---:|
| Base | S1 | 20.73605 | 22.78930 | 24.81930 | 40.48470 |
| Candidate | S1 | 20.23135 | 22.43110 | 24.65180 | 40.89060 |
| Base | S12 | 25.99580 | 29.67630 | 33.30240 | 26.80550 |
| Candidate | S12 | 26.19725 | 29.69570 | 32.39240 | 34.80070 |
| Base | B | 25.01580 | 27.56470 | 29.87500 | 28.02120 |
| Candidate | B | 24.45990 | 27.35020 | 28.15520 | 24.56520 |

| Input | Identical input SHA-256 |
|---|---|
| S1 | fe0e784d48b78b62c879240420664dba3a68d63d0fd80987ca0d430b1a5b00e0 |
| S12 | 6785fc12317eb107663bc329e2f25cb0f597dd8cd27870599c1d19838f9f8f46 |
| B | 5e6bfc07cd875e9a1f5aa23fd930957dd2d48e7990d05a679e9b670e4f07881a |

| Run | Input | Result SHA-256 |
|---|---|---|
| Base | S1 | 3796bd2c318ad1361bf9ff8b65dc2a2b8b1e1d3fd30f07f022b01470731a567e |
| Candidate | S1 | 3796bd2c318ad1361bf9ff8b65dc2a2b8b1e1d3fd30f07f022b01470731a567e |
| Base | S12 | f77407b830bbd928373ed9e4927e14b3d06e4d18cd657bdb959f2c9d2defdc72 |
| Candidate | S12 | f77407b830bbd928373ed9e4927e14b3d06e4d18cd657bdb959f2c9d2defdc72 |
| Base | B | 7f3569e5c1c13ee6b455ee9c0515ce6146d096ebedaa86932ce455101024185a |
| Candidate | B | 738748c71dbb888bb0da8cda8ce53788c67ad595e58ca466281acbebf6744547 |

S1/S12 preserve result bytes. B contains LetGo NPCs and exercises the intentionally changed weekly filters; its result hash differs between implementations. Every cold, warmup and measured result within each checkpoint/run has the same result hash.

| Quiet run | Passing round | CPU samples % | Mean % | Peak % | Listeners 4173/4174 |
|---|---:|---|---:|---:|---:|
| Base | 1/12 | 8, 1, 5, 5, 5 | 4.8 | 8 | 0 |
| Candidate | 1/12 | 0, 8, 0, 1, 3 | 2.4 | 8 | 0 |

Raw samples and exact input files are retained in e3a-timing-base.json, e3a-timing.json and their three input-file companions per run. Runner logs: e3a-quiet-base.txt, e3a-quiet-candidate.txt, e3a-timing-base.txt and e3a-timing.txt.

# H1.5 — supplemental exact-head cloud End Week comparison

Measured 2026-12-28 UTC on Dot cloud, Node v24.24.0. Trial head `c6873f5f63068acdc96d996d7b064c246614b292`, tree `8c122288ebebd5047184c9a02a8cf867fea599d2`; base `b8a2b5a38ed1a0c9625798bfe205a02992ff04a3`, tree `95d9a2a3856bd8a6e1a9aee50a099aa5fc2082c9`. Clean checkout; engine metadata and SHA256 in this folder. Used unchanged `engine.cjs` and `measurements.cjs` from committed evidence `bae48163`. `node measurements.cjs timing` and `node measurements.cjs timing-city` sequentially, one run per configuration, both exit 0. The script's timing budget is <50 ms; TUF is the owner's reference host, independently measured in `builder/exact-head-timing`.

| 100-NPC configuration | Main median ms | Trial median ms | Main p95 | Trial p95 | Trial save bytes |
|---|---:|---:|---:|---:|---:|
| 3 known women | 30.513 | 30.797 | 40.863 | 39.279 | 393579 |
| City NPCs | 31.605 | 31.833 | 45.645 | 45.228 | 428800 |

32 warm-ups and 200 alternating AB/BA pairs per case. Raw medians are +0.93% and +0.72%; p95s improve. Trial maximum in first case 117.453 ms is retained, not excluded. The plan's cloud comparison shows no clear regression: paired-resampling bootstrap interval for the median difference (4,000 resamples, Python random seed 168) is [-0.371, +0.951] ms and [-0.589, +1.444] ms, each overlapping zero. This is not a claim that the raw medians decreased. No pass threshold was altered. Save sizes are below 1 MiB. TUF medians 23.462 and 26.125 ms are the controlling hardware budget. No code changes; no guard rerun: the independent Tester has committed the complete 500 distinct seeds × 2 difficulties in the parent evidence.

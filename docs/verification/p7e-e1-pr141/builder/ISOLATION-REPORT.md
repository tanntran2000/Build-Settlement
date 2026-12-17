# P7-E E1 isolated timeout measurements

Head: `3ef56c32a5c140e3ad3a96f90ca80ec51722e2a1`; tree: `df61b491d7d227240d10a664d5115bf8c7b92b13`. Code and every timeout are unchanged. Owner (Tân), 2026-12-17, verbatim: "Chạy riêng rồi chạy lại (Recommended)".

All 25 target measurements passed. The five guard runs also executed the single seed-1 normal baseline prerequisite, as clarified by the Orchestrator; all five baseline controls passed. Selection filters leave other cases unselected without changing any test.

| Group | Run | Target ms | Existing limit ms | Command seconds | UTC start | UTC end | Exit |
|---|---:|---:|---:|---:|---|---|---:|
| u011 | 1 | 803.321 | 5000 | 3.52 | 2026-12-17T11:17:00.281Z | 2026-12-17T11:17:03.801Z | 0 |
| u011 | 2 | 1676.11 | 5000 | 5.224 | 2026-12-17T11:17:29.689Z | 2026-12-17T11:17:34.913Z | 0 |
| u011 | 3 | 1843.221 | 5000 | 6.159 | 2026-12-17T11:17:35.227Z | 2026-12-17T11:17:41.386Z | 0 |
| u011 | 4 | 2231.303 | 5000 | 6.021 | 2026-12-17T11:17:41.721Z | 2026-12-17T11:17:47.742Z | 0 |
| u011 | 5 | 2274.191 | 5000 | 6.369 | 2026-12-17T11:17:48.136Z | 2026-12-17T11:17:54.505Z | 0 |
| acquisition | 1 | 718.428 | 5000 | 3.643 | 2026-12-17T11:18:44.456Z | 2026-12-17T11:18:48.099Z | 0 |
| acquisition | 2 | 1239.984 | 5000 | 4.629 | 2026-12-17T11:18:48.501Z | 2026-12-17T11:18:53.130Z | 0 |
| acquisition | 3 | 894.809 | 5000 | 4.63 | 2026-12-17T11:18:53.402Z | 2026-12-17T11:18:58.032Z | 0 |
| acquisition | 4 | 2015.278 | 5000 | 6.038 | 2026-12-17T11:18:58.292Z | 2026-12-17T11:19:04.330Z | 0 |
| acquisition | 5 | 2495.822 | 5000 | 8.459 | 2026-12-17T11:19:04.713Z | 2026-12-17T11:19:13.172Z | 0 |
| names | 1 | 893.691 | 5000 | 7.134 | 2026-12-17T11:19:47.304Z | 2026-12-17T11:19:54.438Z | 0 |
| names | 2 | 882.398 | 5000 | 3.899 | 2026-12-17T11:19:54.871Z | 2026-12-17T11:19:58.770Z | 0 |
| names | 3 | 884.895 | 5000 | 3.686 | 2026-12-17T11:19:59.011Z | 2026-12-17T11:20:02.697Z | 0 |
| names | 4 | 956.928 | 5000 | 4.467 | 2026-12-17T11:20:03.004Z | 2026-12-17T11:20:07.471Z | 0 |
| names | 5 | 876.342 | 5000 | 4.912 | 2026-12-17T11:20:07.801Z | 2026-12-17T11:20:12.713Z | 0 |
| guard | 1 | 1909.389 | 10000 | 8.304 | 2026-12-17T11:20:29.328Z | 2026-12-17T11:20:37.632Z | 0 |
| guard | 2 | 2033.408 | 10000 | 10.987 | 2026-12-17T11:20:38.113Z | 2026-12-17T11:20:49.100Z | 0 |
| guard | 3 | 1824.967 | 10000 | 9.864 | 2026-12-17T11:20:49.323Z | 2026-12-17T11:20:59.187Z | 0 |
| guard | 4 | 2149.798 | 10000 | 10.93 | 2026-12-17T11:20:59.422Z | 2026-12-17T11:21:10.352Z | 0 |
| guard | 5 | 1863.039 | 10000 | 9.997 | 2026-12-17T11:21:10.617Z | 2026-12-17T11:21:20.614Z | 0 |
| a11y | 1 | 29878 | 120000 | 49.45 | 2026-12-17T11:22:09.077Z | 2026-12-17T11:22:58.527Z | 0 |
| a11y | 2 | 26569 | 120000 | 47.435 | 2026-12-17T11:22:59.005Z | 2026-12-17T11:23:46.440Z | 0 |
| a11y | 3 | 27635 | 120000 | 48.333 | 2026-12-17T11:23:46.701Z | 2026-12-17T11:24:35.034Z | 0 |
| a11y | 4 | 26931 | 120000 | 46.888 | 2026-12-17T11:24:35.311Z | 2026-12-17T11:25:22.199Z | 0 |
| a11y | 5 | 27905 | 120000 | 49.343 | 2026-12-17T11:25:22.531Z | 2026-12-17T11:26:11.874Z | 0 |

Raw JSON files are `e1-isolated-<group>-<run>.json`; full commands, HEAD/tree, output, UTC and exit codes are `runner/e1-isolated-<group>-<run>.txt`. The CSV and JSON preserve baseline durations as well as determinism duration. Each Playwright run has its prior complete test-results copy in `playwright-before-isolated-a11y-<run>/`. No timed-out isolation was retried.

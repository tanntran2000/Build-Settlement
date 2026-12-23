# P7-DESC D3 — delivery part 2

All remaining local runtime evidence is complete at the pushed head. Part 1 remains immutable and its manifest was read back again; it contains RED/GREEN, seven gates, all 15 acceptance bullets and the independent review. No PR was opened; no 500-seed guard ran on TUF.

| Identity | Value |
|---|---|
| Head | 05352b2b1365ad6ae1a0426a5416c96447a9879c |
| Tree | 8ca5866e667464f442f28464d43aa5975064affd |
| Base | 9b821f2b10ff5bc981df5609d19ffb99906e62fa |
| Remote | origin refs/heads/feat/p7desc-d3, confirmed equal to head |
| Builder | Codex on TUF, gpt-6.1-sol, xhigh effort |
| UTC | 2026-12-23T01:40:40.830Z |

| Remaining check | Observed result | Limit | Exit |
|---|---|---|---|
| Full CI=1 smoke-r2 | 614/614 passed, retries 0, one worker | Whole suite | 0 |
| First download | 217773 B gzip; D2b baseline 215323 B; delta 2450 B | <250000 B | 0 |
| End Week ordinary | 31.8175 ms median; 100 NPCs; 200 samples | <50 ms | 0 |
| End Week all-horny-neglected | 31.5931 ms median; 100 NPCs; 200 samples | <50 ms | 0 |
| D3_B01 exhaustion | 65.1417% with harassment vs 60.8750% without; +4.2667 percentage points | <=5 points | 0 |

Raw logs are in runner/. first-download.json records the exact asset list, byte sizes and hashes; artifacts/production-index.html is the measured production entry. end-week-timing.json contains all 400 timed samples, machine data and deterministic output hashes. BALANCE-SUMMARY.json preserves both D2 rows and the D3 row from the single required targeted verbose run. Default-play Corruption is 50. The binding brief gives reference deltas 3.36 at Corruption 0 and 5.10 at Corruption 100; those variants were not rerun on TUF.

The initial smoke had no completed result after the first machine-offline cut-off. smoke-r1 later resumed and ended 613 passed / 1 timeout at tile-local-checkpoint.spec.ts:23, plus two errors outside tests, over 2.3 hours. That offline-interrupted run is retained and is not the certified clean smoke. The Orchestrator explicitly ruled offline cut-offs are not failed attempts, consume no repair and do not cause HOLD. Fresh whole CI=1 smoke-r2 is the certified run. No test, timeout, retry, worker count or threshold changed; only its output directory changed to preserve prior artifacts.

Product/test differences from cloud patches: none; exact supplied final tree retained. No save key, ruleset, dependency, expected value, timeout, threshold or gameplay random draw changed. Fixture repairs: 0/1. Evidence/packaging repair: 1/1, solely the process-local PowerShell verifier invocation policy. Earlier offline-recovery counters are superseded by the Orchestrator ruling. The pre-policy-repair part-1 snapshot is also preserved.

All source branches and worktrees remain. p7e-e4b is clean at the delivered head; primary and unrelated city-navigation worktrees were retained untouched. No worktree, branch, old file or artifact was deleted. Storage reclaimed: 0 B. Part 1 and part 2 each have independent SHA256SUMS.txt manifests; neither contains email addresses, trace.zip, or a file >=5000000 B.

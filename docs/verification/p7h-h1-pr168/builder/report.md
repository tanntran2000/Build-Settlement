# P7-H H1 delivery

**Pushed head: 6db86a58f17e957ee232d9e853ecbe010f449081**

Branch `feat/wander-rules`. Tree `df4d40580a624aec6b2b21b228924ae202e73fd1`. Base `b8a2b5a38ed1a0c9625798bfe205a02992ff04a3`. Owner-approved plan/clarifications `f709b5a783518deceef2708db1cab1b76ba18523`. No PR, review or local smoke was run, as instructed.

| Result | Evidence |
|---|---|
| RED at 28fa6006: 107 failed assertions, 0 passed; one catalog suite cannot collect until its two new-data tests exist. Corrected historical starting state was also checked on main. | red-exact.txt; red-summary.json; red-corrected.txt |
| Final unit: 6318/6318, 260 files, 0 failed/skipped; all 110 new tests pass. Probability: 10,000 draws/chance, 2-point bound, 86.163 s under the unchanged 120 s limit, without worker cap. Prepared bot: 8 games × 4 weeks; all five commands accepted in the dedicated scenario. | gate-6.txt; unit-summary.json; prepared-games.json; prepared-coverage.json |
| Gates 1–7: 0 / 0 / 0 / 0 / 0 / 0 / 0 at this exact head. Architecture 154/154. | gates.json; gate-1.txt through gate-7.txt |
| Guard: 500 seeds, normal, 104-week target, 8 processes; 44888 actual weeks, 160 terminal falls, 0 violations. | guard.json and eight guard shard logs/JSON |
| Sameness: 40 × 30 complete weeks = 1,200; equal to main after removing wander and mapping the ruleset. Three markets: 600 offers + 100 lots byte-identical over 50 seeds. | digest.json; market.json |
| First download: main 240114 B, H1 248061 B gzip; 1939 B below 250,000. Fresh production builds. | download-main.json; download-trial.json; main-ui-build.txt; gate-7.txt |

| TUF End Week, timed alone; 32 warmups + 200 alternating AB/BA pairs | Main median / p95 ms | H1 median / p95 ms | Save B |
|---|---:|---:|---:|
| 100 NPCs + 3 known women in H1 | 24.590 / 27.966 | 24.746 / 28.311 | 393579 |
| 100 city NPCs | 27.718 / 31.272 | 27.673 / 30.927 | 428800 |

Both H1 medians are below 50 ms and both saves below 1 MiB. Main's city counterpart requires Guild source and portable custom ids; all resident stats/life/homes/rival lanes are otherwise identical. See measurement-choices.md and timing*.json.

| Pace, 200/200 joined per policy, zero censored | Spec | Real engine | Difference |
|---|---:|---:|---:|
| Rush median weeks | 14 | 15 | +7.1% |
| Rush median action points | 24 | 29 | +20.8% |
| Rush husband visits, mean / median | 1.9 / — | 2.83 / 2 | Mean +48.9% |
| Careful median weeks | 23 | 14 | -39.1% |
| Careful median action points | 28 | 19 | -32.1% |
| Careful husband visits, mean / median | 0 / — | 0 / 0 | 0 |

**Pace flag:** careful's two medians differ by more than 30%; values were reported, not tuned. Rush husband visits also exceed the small model's mean. Exact policy/resources and all 400 rows are in pace*.json, pace.cjs and measurement-choices.md. The single policy question for the Orchestrator to consolidate is in owner-question.md (Vietnamese). This reporting threshold is not a HOLD.

**Scope:** 1774 changed lines excluding JSON/fixtures, below 2,400. All 55 existing test/support/golden files match the approved list (existing-files.md). The three approved extra product files are acquisition.ts, acquisition-view.ts and simulation/index.ts; no other extra file. Ten new v22 fixtures; all historical archives unchanged. The six formerly red key/command expectations now pass. No existing test outside the list failed.

**Text:** twenty screen-only lines are retained verbatim in h2-deferred-text.md/JSON for lazy outing-text.json later. H1 keeps only source, labels, errors and its six report/history lines; STAY_AWAY says through week. No line was lost. See text-audit.json.

**Commits, in order:**

| Commit | Subject |
|---|---|
| 28fa6006f8ad100ee14b7a70d8b361ef08e72283 | test: wandering women (H1) |
| e7326ddef60da9240e5a48feab8c3d3d14d13305 | feat(core): state for wandering women, ruleset 22 |
| aa02d92bbc567b7d503ddcea37742414e5154b21 | feat(simulation): outings and visits |
| 5c6b333e2c11b58414ef62fefb7b1056b61ff56b | fix(simulation): export the recruitment check |
| 85f2abbf8bb1edd2af7338d20e78a37a9c3e4d1d | feat(simulation): the husband |
| c6d44e181c2135a156ce46ea34fa133855d9f353 | feat(simulation): she comes to stay |
| 486fd049c7f1e5b3fbf3afe1294ea5fec8662d3f | test(simulation): guard bot goes out |
| 1a17836b0013f91858d78c17213c7ebb0788c836 | test(simulation): make the full-roster fixture cheaper |
| 6db86a58f17e957ee232d9e853ecbe010f449081 | test(simulation): separate the roster round trips |

The premature H1.2 typecheck failure is not hidden: aa02d92b lacked recruitCheck's export; 5c6b333e corrected it without rewriting history. The roster timeout was fixed by cheaper valid inputs and separate unchanged round-trip assertions, preserving the default timeout and all tests. Full correction details/logs are in corrections.md. Final gates and long runs use the pushed head above. No HOLD occurred.

Worktree is clean on the pushed feature branch and retained for follow-up fixes. Delivery is local for relay; docs/codex-handoff was not pushed. SHA256SUMS.txt covers shipped files.

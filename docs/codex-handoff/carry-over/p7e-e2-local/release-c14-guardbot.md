Orchestrator release (gate 6 guard-bot timeout HOLD at c193d314).

Owner decision (Tân, verbatim): "Chạy riêng 5 lần (Recommended)".

Released: your Recommendation A exactly.
1. Run the single case `seed 1 normal completes without a guard failure and reloads in Planning` (packages/simulation/src/__tests__/guard-bot.test.ts) 5 times in isolation at unchanged c193d314f9c03c854d1d1f10d9296b952f863578, unchanged 20 s timeout, through _shared/haven-run.cjs only, unique labels/output files. Record each run's duration and the internal baseline/reload timings.
2. On any timeout: stop at once and HOLD with the exact output (no further retry).
3. If all 5 pass: run one fresh quiet phase (same limits), then gates 1-7, full CI=1 smoke, head size measurement (cap 250,000 B), push to origin feat/p7e-e2a-ntr-week (no force), confirm the remote ref, update GREEN-REPORT.md including the 5 run durations.

No source, test, timeout or threshold change is authorized. Any other failure: HOLD with exact output.

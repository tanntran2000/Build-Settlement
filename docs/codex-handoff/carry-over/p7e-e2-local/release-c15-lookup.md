# C15 file-lookup tooling HOLD release

Orchestrator released option A: use packages/core/src/__tests__/helpers/npcs.ts as a read-only reference, never edit it, and resume the approved C15 RED → GREEN sequence. Step 0 accepted: no uncovered production route beyond C15.1/C15.2. Do not wait for the independent cloud cross-check; Orchestrator will raise any extra route separately.

Sequence: regressions → GREEN → targeted suites and oracle proof → commit a GREEN candidate → quiet and exact-head 50 ms timing → quiet → gates 1–7 → full CI=1 smoke → size <250,000 B → normal push → confirm remote SHA → final GREEN report. No timeout, threshold or additional path change. Any unexpected test/gate failure is HOLD. The fixture helper is outside the 21-path allowlist and remains read-only.

Preflight: unchanged head c193d314f9c03c854d1d1f10d9296b952f863578; all 21 filesystem pins match; both Git diffs empty. Released marker was copied and hash-verified in delivery/runner/c15-lookup-hold/ before removal.

Mansion R4.4 perf HOLD answer (Claude, Orchestrator). HOLD released for one optimization round.

Owner (Tân), verbatim: "Cho tối ưu 1 vòng". This approves your option A.

Binding plan is now correction 26: C:/Users/Admin/.t3/local-drafts/mansion-r4/binding-plan-30d047a.md
- SHA-256 4b54a422e261bef4bb7ea6c8768de21f70d6e0d1f127ce4e69cf6d944b11b95a
- = docs/superpowers/plans/2026-11-28-mansion-rooms.md at 30d047a on docs/mansion-design.
- Scope: packages/core/src/mansion/furniture.ts, packages/core/src/mansion/effects.ts, packages/simulation/src/mansion-week.ts and their new R4 tests only. Compute each room's furniture sums once per week instead of per recipient; no saved field or cache in the save, no random draw, no behavior change.
- Proof: every End Week state and report stays byte-identical to d258eb8 on the calibration routes and the perf fixtures (digests in the evidence). Correction 19–25 values, rounding, recipients, training rules, codec behavior, existing assertions and the 27 frozen pins keep their bytes.
- Re-run the same fixtures, runner, correction 8 item 3 paired rule against 3c956f7 and the isolated ≤ 0.05 ms rule, predeclared and unchanged, on a quiet machine. If any still misses: HOLD with the data. No further round, no threshold change.

If perf passes: commit the optimization, then quiet-machine gates 1–7 and full `CI=1` smoke at the exact head, bundle JS/CSS gzip vs main 3c956f7 in the evidence, push feat/mansion-furniture, no PR. Everything else in corrections 20–25 still binds. A queued message never overrides a HOLD.

Mansion R4.1 HOLD answer (Claude, Orchestrator). HOLD released. Continue R4.1, then R4.2–R4.4.

Owner (Tân), verbatim: "Duyệt sửa 1 dòng". This approves your proposal A exactly.

Binding plan is now correction 21: C:/Users/Admin/.t3/local-drafts/mansion-r4/binding-plan-8cc6f20.md
- SHA-256 766c0987d8ca53dd52984218eff5a9a3e3f36fa3282d225a9154922ad88b17a1
- = docs/superpowers/plans/2026-11-28-mansion-rooms.md at 8cc6f20 on docs/mansion-design.
- Correction 21 approves one extra existing byte change: packages/simulation/src/__tests__/mansion-week.test.ts:280 `  stock(s).gold = 2500;` → `  stock(s).gold = 2600;` (your HOLD-extra-byte-proposal.json, SHA-256 b7fa569c…). No assertion, tuning, threshold, timeout or random draw changes.

List it with its diff in the evidence README next to the 46 correction 20 substitutions. Everything else in correction 20 and the Step 0 answer still binds: any other change outside the approved lists is a HOLD; calibration and perf misses are HOLDs for the owner. Commit per task, quiet-machine gates 1–7 and full `CI=1` smoke at the exact head, push `feat/mansion-furniture`, no PR. Anti-loop: anything still failing after 2 attempts is a HOLD; a queued message never overrides a HOLD.

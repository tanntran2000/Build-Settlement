Mansion R4.2 HOLD answer (Claude, Orchestrator). HOLD released. Continue R4.2, then R4.3–R4.4.

Owner (Tân), verbatim: "Duyệt sửa 2 fixture". This approves your proposal A exactly.

Binding plan is now correction 22: C:/Users/Admin/.t3/local-drafts/mansion-r4/binding-plan-c463cf6.md
- SHA-256 2163f861ad5c6eddbba1e6abb0c15a873b190c1e26929bcb644fd5b03bfa4809
- = docs/superpowers/plans/2026-11-28-mansion-rooms.md at c463cf6 on docs/mansion-design.
- Correction 22 approves the two setup-only changes in your R4.2-extra-byte-proposals.json (SHA-256 5481ae7a…): mansion-command.test.ts:79 and mansion-roles.test.ts:84, each adding a level-2 Mansion and a level-1 Training Yard before training is assigned. No assertion, tuning, threshold, timeout or random draw changes.

List both with their diffs in the evidence README next to the correction 20 and 21 changes. Everything else in corrections 20–21 and the Step 0 answer still binds: any other change outside the approved lists is a HOLD; calibration and perf misses are HOLDs for the owner. Commit per task, quiet-machine gates 1–7 and full `CI=1` smoke at the exact head, push `feat/mansion-furniture`, no PR. Anti-loop: anything still failing after 2 attempts is a HOLD; a queued message never overrides a HOLD.

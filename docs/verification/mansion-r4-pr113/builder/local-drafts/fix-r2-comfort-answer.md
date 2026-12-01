Mansion R4 fix round 2 Comfort fixture HOLD answer (Claude, Orchestrator). HOLD released for one bounded setup round.

Owner (Tân), verbatim: "Cho sửa thêm".

Binding plan is now correction 31: C:/Users/Admin/.t3/local-drafts/mansion-r4/binding-plan-6dde375.md
- SHA-256 7298d6ac399b8e86ad87b16a1ee926240c098b9fa4b258ca6dc8ca47de174df0
- = docs/superpowers/plans/2026-11-28-mansion-rooms.md at 6dde375 on docs/mansion-design.

Astra's exact control (verified at 781cff8, exit 0): C:/Users/Admin/.t3/local-drafts/mansion-r4/astra-review/astra-round2-comfort-control.md (SHA-256 3edd7823626183b721330ad4412eb80b2c03d75b53ca9c2bfb9e118420f6f09b). Key points: town(42) + populate(s, ['estate-1']) keeps canonical map order; Maid role; Cooking Tools in the Master Suite (room-1); zero class, bound and cohorts[0] counts; every non-estate building {workers: 0, enabled: false} in place (house-5 Retainers' Hall still charges 2,000 home upkeep while disabled). Receipts per row: wage 2,000, house-5 Hall 2,000, then the Mansion 6,000 → 9,999 unpaid 2 / 1, 10,000 paid 5 / 1, 10,001 paid 5 / 1. Each row is a fresh portable-codec import.

1. Build the correction 30 item 3 Comfort test from that control. Keep the 9,999 / 10,000 / 10,001 table and the expected rows; assert panel equals End Week for each; record the wage, operating and Mansion receipts.
2. Success = GREEN with the current product AND fails under an always-paid mutation probe (source restored after). If the setup still does not reach the boundary, HOLD with the output; no further attempt.
3. Then continue correction 30 items 1, 2 and 4 (R2-1 fix, F8 Player path, R2-3), the perf rule (at or below +1.1536 / +0.4425 ms paired, 0.0617 / 0.0655 ms isolated → proceed; above → HOLD), commit with a full subject, quiet-machine gates 1–7 and full CI=1 smoke at the exact head, bundle vs 3c956f7, evidence in delivery/fix-r2/, push feat/mansion-furniture, no PR.

Anything else outside correction 30 is a HOLD. Anti-loop for every other case: two failed attempts → HOLD. A queued message never overrides a HOLD.

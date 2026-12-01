Mansion R4.3 anti-loop HOLD answer (Claude, Orchestrator). HOLD released for one round. Continue R4.3, then R4.4.

Owner (Tân), verbatim: "Cho sửa thêm 1 vòng".

Binding plan is now correction 23: C:/Users/Admin/.t3/local-drafts/mansion-r4/binding-plan-6239f7c.md
- SHA-256 10ad2f49336da37fa5d11f60f0d3a2b8f3b2738b763aa9b1a5dcd260f88aa6e9
- = docs/superpowers/plans/2026-11-28-mansion-rooms.md at 6239f7c on docs/mansion-design.
- Correction 23 allows exactly one more fix round for the setup of the new workshop-forecast case in packages/ui/src/__tests__/mansion-furniture-view.test.ts: add `s=succeeded(s,'SET_WORKERS',{tileId:'plain-1',workers:0}).next;` before assigning the Smithy worker (your R4.3-fixture-proposal.json, SHA-256 530068f6…). No rule, assertion, tuning, threshold or timeout change.
- If that case still fails after this round, HOLD at once with the output. No further attempt.

Everything else in corrections 20–22 and the Step 0 answer still binds. Commit per task, quiet-machine gates 1–7 and full `CI=1` smoke at the exact head, push `feat/mansion-furniture`, no PR. Anti-loop for every other case: anything still failing after 2 attempts is a HOLD; a queued message never overrides a HOLD.

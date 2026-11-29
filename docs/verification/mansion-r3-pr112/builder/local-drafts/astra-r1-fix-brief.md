Mansion R3 Astra round 1 fix (Claude, Orchestrator). Fix round 1 of 2 (AGENTS.md §4).

Owner (Tân), verbatim: "Duyệt sửa cả 4".

Astra round 1 failed a47773e: C:/Users/Admin/.t3/local-drafts/mansion-r3/astra-review/astra-round1.md (SHA-256 91c7d907c71d16540d4d467016a7c8027b79fa674565f770d71e3c8d0eb05336). Read F1–F4 and their counterexamples fully.

Binding plan is now correction 16: C:/Users/Admin/.t3/local-drafts/mansion-r3/binding-plan-967dc14.md
- SHA-256 723b4212ef40036559b8deaa2f9e920c453a841a29dbc865cc4f8ef5afd2f21e
- = docs/superpowers/plans/2026-11-28-mansion-rooms.md at 967dc14 on docs/mansion-design. "### Correction 16" items 1–4 map to F1–F4; it is binding.

Do, on feat/mansion-needs from a47773e (new commits, no history rewrite, no force push):
1. RED first for F1–F3 on a47773e (record the failure); F4 tests proven by a mutation probe of the derivation they guard.
2. Fix F1 (renewed Suite resident accepts lifelong atomically, codec round trip; fresh Suite entry rules unchanged), F2 (at most one Wife-save `died` per acquisition week in the portable reader, fallback included; single imported Wife round trip and sold/released proof kept), F3 (Planning Security/Authority targets use End Week's grace test and target offset; stress 40 control and city-only unchanged), F4 (the five named dispatch-level cases).
3. No loosened assertion, no catalog, golden or approved-expectation change; list every changed expectation with its item. Stay inside the R3 allowlist plus Step 0 §13.
4. If a fix changes End Week work, re-run the correction 8 item 3 paired rule vs ac47c9c and the isolated runMansionWeek median (≤ 0.05 ms); a new paired miss is a HOLD for the owner.
5. Quiet-machine gates 1–7 and CI=1 full smoke at the exact head (ports 4173/4174 free — I stopped my earlier smoke and freed them; CPU and top processes recorded; keep-awake on), then regular push.

Evidence in C:/Users/Admin/.t3/local-drafts/mansion-r3/delivery/fix-r1/ (README finding → RED → fix → GREEN, gate log .txt with commands, full output, exit codes and UTC times, SHA256SUMS.txt). Reply with pushed head, tree, test totals (architecture, unit, smoke) and the evidence path. Anything outside these four items, or still failing after 2 attempts, is a HOLD; a queued message never overrides a HOLD.

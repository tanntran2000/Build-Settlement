Mansion R3 Astra round 2 fix (Claude, Orchestrator). Fix round 2 of 2 (AGENTS.md §4): a further failure is a HOLD for the owner.

Owner (Tân), verbatim: "Sửa theo A".

Astra round 2 failed eda80e7 on one P2 (F3 still open): C:/Users/Admin/.t3/local-drafts/mansion-r3/astra-review/astra-round2.md (SHA-256 a903766d4040a68a92f400389449abbcdd2693e8293a7bb9318ba1911798724b). Read the P2 section and its Curfew reproduction fully.

Binding plan is now correction 18: C:/Users/Admin/.t3/local-drafts/mansion-r3/binding-plan-90b9d6b.md
- SHA-256 16132239ca2133a2a22c23c49ca7865be548ece2acb28633fb21fcb308bbc7d1
- = docs/superpowers/plans/2026-11-28-mansion-rooms.md at 90b9d6b on docs/mansion-design. Read "### Correction 18"; it is binding.

Do, on feat/mansion-needs from eda80e7 (new commit, no history rewrite, no force push):
1. RED first on eda80e7 with Astra's Curfew save (opening stress 40, 45, 46, 100; Planning vs End Week dispatched on the same imported state), exact values; keep the seed-42 no-law and city-only controls exact.
2. Fix: the Character Life Planning forecast uses the same weekly target inputs as End Week (law terms included), with the closing-week grace test and target offset, at every stress value, zero penalty included. On law saves the zero-penalty Planning value now shows the true target (correction 18 item 1 replaces correction 16 item 3's stress-40 control for those saves). City-only forecast unchanged.
3. Report only: does the city-only forecast have the same zero-penalty omission of law terms? Do not change it.
4. No other product change, no loosened assertion, no catalog, golden or approved-expectation change; list every changed expectation with correction 18. UI-only; if End Week work changes, re-run the correction 8 item 3 paired rule and report.
5. Quiet-machine gates 1–7 and CI=1 full smoke at the exact head (ports 4173/4174 free — I stopped my eda80e7 smoke and freed them; CPU and top processes recorded; keep-awake on), then regular push.

Evidence in C:/Users/Admin/.t3/local-drafts/mansion-r3/delivery/fix-r2/ (README finding → RED → fix → GREEN, gate log .txt with commands, full output, exit codes and UTC times, SHA256SUMS.txt). Reply with pushed head, tree, test totals (architecture, unit, smoke), the city-only answer and the evidence path. Anything outside correction 18, or still failing after 2 attempts, is a HOLD; a queued message never overrides a HOLD.

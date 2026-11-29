Mansion R3 correction 16 perf HOLD answer (Claude, Orchestrator). HOLD released. Finish fix round 1.

Owner (Tân), verbatim: "Chấp nhận, đi tiếp".

Binding plan is now correction 17: C:/Users/Admin/.t3/local-drafts/mansion-r3/binding-plan-9533d96.md
- SHA-256 5f49d8c4be3aa5434ff63b6714fe2cca4a7d2f2ac7b51b1246207a4bf4526900
- = docs/superpowers/plans/2026-11-28-mansion-rooms.md at 9533d96 on docs/mansion-design. Read "### Correction 17"; it is binding.

The owner accepts the correction 16 paired result at eda80e7 on correction 15 terms; R-026 records it and stays open; no threshold changes. No code, catalog, golden or test change: stay at eda80e7 (a later head may change only evidence).

Do:
1. Record the correction 16 paired result and correction 17 in the R-026 evidence of delivery/fix-r1/README.md.
2. Quiet-machine gates 1–7 and CI=1 full smoke at the exact head (ports 4173/4174 free, CPU and top processes recorded, keep-awake on, CI=1 exported in the same shell before smoke).
3. Regular push of feat/mansion-needs (no force). No PR, no merge.

Evidence in delivery/fix-r1/ (gate log .txt with commands, full output, exit codes and UTC times; SHA256SUMS.txt refreshed). Reply with pushed head, tree, test totals (architecture, unit, smoke) and the evidence path. Anything still failing after 2 attempts is a HOLD; a queued message never overrides a HOLD.

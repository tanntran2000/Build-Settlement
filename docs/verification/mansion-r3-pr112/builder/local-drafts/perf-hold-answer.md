Mansion R3.4 perf HOLD answer (Claude, Orchestrator). HOLD released for attribution only.

Owner (Tân), verbatim: "Đo nguyên nhân trước".

Binding plan is now correction 14: C:/Users/Admin/.t3/local-drafts/mansion-r3/binding-plan-fb57e14.md
- SHA-256 657e3b75851bcf5352ea39beb6babbd3d1bce017a152bfedc98a8b6fa70dd841
- = docs/superpowers/plans/2026-11-28-mansion-rooms.md at fb57e14 on docs/mansion-design. Read "### Correction 14"; it is binding.

Do:
1. CPU-profile the paired End Week, base ac47c9c vs head a47773e, the same R2 v15 Normal/Easy fixtures, quiet machine (ports 4173/4174 free, CPU and top processes recorded, keep-awake on). Report top self/total-time differences by function, the Normal p95 tail separately (GC/allocation), and same-work proof (branches, event counts, clone calls with payload digests, rows validated). Name each difference R3 gameplay causes.
2. Avoidable R3 overhead → fix RED first inside the R3 allowlist, no behaviour, catalog or byte change (correction 13 golden and UI line unchanged), then re-run the correction 8 item 3 paired rule unchanged.
3. Gameplay work, shared clone/validation code, anything else, or a fix that still fails → HOLD with the profile and numbers. Nothing is accepted in advance; no threshold, sample count or rule changes.

Do not run gates/smoke or push in this turn unless a fix passes the paired rule and the isolated runMansionWeek ≤ 0.05 ms; then gates 1–7 and CI=1 full smoke at the exact head and push feat/mansion-needs, no PR.

Evidence in C:/Users/Admin/.t3/local-drafts/mansion-r3/delivery/R3.4/ (profiles, raw samples, README, SHA256SUMS.txt refreshed). This is R3 perf fix round 1 of 2 (AGENTS.md §4). A queued message never overrides a HOLD. Reply with the attribution summary, head, tree and the evidence path.

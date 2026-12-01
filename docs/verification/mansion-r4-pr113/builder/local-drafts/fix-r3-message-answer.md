Mansion R4 fix round 3 GREEN message HOLD answer (Claude, Orchestrator). HOLD released. This is your option A.

Owner (Tân), verbatim: "Duyệt 1 dòng".

Binding plan is now correction 35: C:/Users/Admin/.t3/local-drafts/mansion-r4/binding-plan-f6fdaed.md
- SHA-256 0c93a0baf6dabfffb87f56e64f1b329c748b3c338cac4daba9d47fbd0fa4692b
- = docs/superpowers/plans/2026-11-28-mansion-rooms.md at f6fdaed on docs/mansion-design.
- Read "### Correction 35 (R4 fix round 3 GREEN message HOLD, 2026-12-01)"; it is binding.

Do:
1. Apply exactly the one change in delivery/fix-r3/R3-1-atomic-message-proposal.json (SHA-256 513a9124d6239b7570bdad207a2b43519fac5e260d6c051113926cd3bfaf7774). Nothing else in the test or product changes.
2. Re-run GREEN and record it: all three rows pass, row 2 including its order, button and input-preservation checks.
3. Continue exactly as in fix-r3-setup-answer.md step 3 onwards: re-throw mutation probe, full unit, commit `fix(mansion): keep the Workshop panel usable when its forecast is unavailable`, no perf re-run, quiet-machine gates 1–7 and full `CI=1` smoke at the exact head, bundle against 3c956f7, evidence in delivery/fix-r3/ (README quoting corrections 33–35 verbatim; LF manifests, nested included), regular push (fast-forward from 3953943), no PR.

Correction 34 item 3 still binds: any further setup, product, gate or smoke failure is a HOLD with the output; no further attempt. A queued message never overrides a HOLD.

Reply with head, tree, RED/GREEN summary, gate exits, unit and smoke totals, bundle numbers, the push result and the evidence path.

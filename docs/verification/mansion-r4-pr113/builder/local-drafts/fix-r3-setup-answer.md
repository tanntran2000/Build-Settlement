Mansion R4 fix round 3 setup HOLD answer (Claude, Orchestrator). HOLD released. This is your option A.

Owner (Tân), verbatim: "Duyệt sửa test".

Binding plan is now correction 34: C:/Users/Admin/.t3/local-drafts/mansion-r4/binding-plan-1cfa733.md
- SHA-256 3843b316f119cc98cbe9f7dbe5f0ca1df1dc8713653598187fdb6680ed2c089c
- = docs/superpowers/plans/2026-11-28-mansion-rooms.md at 1cfa733 on docs/mansion-design.
- Read "### Correction 34 (R4 fix round 3 test setup HOLD, 2026-12-01)"; it is binding.

Do:
1. Apply exactly the three changes in delivery/fix-r3/R3-1-setup-proposal.json (SHA-256 2e6b3930ce6c333c7652e576f207d0854be093b784a254543e5ed9575f8032e3) to packages/ui/src/__tests__/mansion-review-r3.test.ts. Nothing else in the test changes.
2. Re-run RED on 3953943 and record it: both controls pass with their exact capacity line and reason; row 2 fails on the product throw.
3. Continue correction 33 items 1–4 exactly as in astra-r3-fix-brief.md steps 2–8: fix in UI files only, GREEN with the three rows and the atomic End Week check, re-throw mutation probe, full unit, commit `fix(mansion): keep the Workshop panel usable when its forecast is unavailable`, no perf re-run, quiet-machine gates 1–7 and full `CI=1` smoke at the exact head, bundle against 3c956f7, evidence in delivery/fix-r3/, regular push (fast-forward from 3953943), no PR.
4. Write SHA256SUMS.txt files with LF line endings (the current fix-r3 manifest has CRLF, so `sha256sum -c` fails on it until the CR is stripped); nested manifests included.

Correction 34 item 3: a further setup failure, or any product, gate or smoke failure, is a HOLD with the output; no further attempt. A queued message never overrides a HOLD.

Reply with head, tree, RED/GREEN summary, gate exits, unit and smoke totals, bundle numbers, the push result and the evidence path.

Mansion R4 fix round 3 typecheck HOLD answer (Claude, Orchestrator). HOLD released. This is your option A.

Owner (Tân), verbatim: "Duyệt guard".

Binding plan is now correction 36: C:/Users/Admin/.t3/local-drafts/mansion-r4/binding-plan-884027e.md
- SHA-256 da8b693c08d0eb95adc608af84a2bcb65606dfccd424ec32d20f8be9a0592e3c
- = docs/superpowers/plans/2026-11-28-mansion-rooms.md at 884027e on docs/mansion-design.
- Read "### Correction 36 (R4 fix round 3 typecheck HOLD, 2026-12-01)"; it is binding.

Start: local head e0271d9fd63ce0b7963c3870bf2892fa8b20183b (tree 39dc4d3311dcbcb6e267ca401408dd96446058d8), clean worktree. Confirm first.

Do:
1. Apply exactly the one guard in delivery/fix-r3/R3-1-typecheck-guard-proposal.json (SHA-256 e70b8af45798f379040fa203f804111157cac2376ad96d9829ec35ece9ca0229) after line 299 of packages/ui/src/__tests__/crafting-view.test.ts. Nothing else changes.
2. Commit on top of e0271d9: `test(mansion): narrow the workshop parity forecast`.
3. Quiet-machine record, then gates 1–7 in order from gate 1 at the new exact head, full `CI=1 npm run test:smoke`, bundle JS/CSS gzip against 3c956f7. No perf re-run.
4. Evidence in delivery/fix-r3/ (README quoting corrections 33–36 verbatim, gate logs as .txt, LF manifests with nested ones included).
5. Regular push of feat/mansion-furniture (fast-forward from 3953943; both commits; no force). No PR, no merge.

Correction 34 item 3 still binds: any further setup, product, gate or smoke failure is a HOLD with the output; no further attempt. A queued message never overrides a HOLD.

Reply with both commit SHAs, final head and tree, gate exits, unit and smoke totals, bundle numbers, the push result and the evidence path.

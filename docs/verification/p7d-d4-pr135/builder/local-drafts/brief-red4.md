P7-D D4 Builder: runner HOLD at run:red-typecheck released (HOLD.txt renamed to HOLD-1-red-typecheck-released.txt). Fix the two training report rows, then finish RED. No product edit, no GREEN, commit, push, PR or merge.

Owner (Tân), verbatim, 2026-12-14: "Đổi npcId null → 'a', làm tiếp (Recommended)". Recorded as plan Correction 32. New binding plan copy: C:/Users/Admin/.t3/local-drafts/p7d-prD4/binding-plan-d271bde.md (SHA-256 3ba6b34caf36ba2fa9d6de99b8f7e8d700903351c3e9d5ab763a6e59e15cf0c9) = plan at d271bde on docs/p7-npc-design. Read Correction 32.

Edit only packages/ui/src/__tests__/npc-bonds-view.test.ts, lines 252 (V030) and 292 (V034): in `{ npcId: null, action: 'training', outcome: 'done' }` change `null` to `'a'`. Nothing else; every expected value stays byte-identical; LF, no BOM, no EOF blank line.

Then, with new labels (never reuse one; `run:red-typecheck` is spent):
   RUN red:red-view-4 -- npx vitest run packages/ui/src/__tests__/npc-bonds-view.test.ts   (expect 34 failed / 2 passed, same blocks as round 3)
   RUN run:red-typecheck-2 -- npm run typecheck
   RUN run:red-build -- npm run build
   RUN red:red-e2e -- npx playwright test tests/e2e/npc-bonds.spec.ts --reporter=list
   RUN red:red-e11 -- npx playwright test tests/e2e/npc-actions.spec.ts --reporter=list
   RUN run:red-status -- git status --porcelain
Update RED-REPORT.md as before (keep history; add round 4 rows, the two-line diff, all 46 e2e and 24 npc-actions results with predicted vs observed). Same runner rules, same HOLD rules, same reply; make sure no preview server you started is left running.

P7-D D4 Builder: RED HOLD (V007, round 2) released. Fix the slave fixtures in the new unit test file, then finish the RED brief (brief-red.md steps 4–5). No product edit, no GREEN, commit, push, PR or merge.

Owner (Tân), verbatim, 2026-12-14: "Nô lệ mua thật từ Chợ nô lệ (Recommended)". Recorded as plan Correction 31. New binding plan copy: C:/Users/Admin/.t3/local-drafts/p7d-prD4/binding-plan-dfe2914.md (SHA-256 83b799013747a3809122f35004add5f981e249a51387af629a2521df023deed6) = plan at dfe2914 on docs/p7-npc-design. Read Correction 31.

Claude checked your diagnosis: `populate` builds `guild` NPCs; ACQUISITION_SOURCES = guild, auction-house, slave-market (core/trial/acquisition.ts:10); a guild NPC is servant-only and the id must agree with its source. An existing pattern on main buys a real slave: mansion-intimate-roles.test.ts:141–142 (`succeeded(town(), 'BUILD', { tileId: 'slum-1', typeId: 'slave-market' })`, then `succeeded(s, 'BUY_NPC', { source: 'slave-market', slot: 0, homeTileId: 'estate-1' })`), with `town`, `succeeded` and `market` from simulation/src/__tests__/acquisition-fixture.ts. Reuse those helpers; do not hand-build ids or sources.

Edit only packages/ui/src/__tests__/npc-bonds-view.test.ts:
- Every slave fixture (V007 and the other slave cases near :122, :211, :265) uses an NPC bought through the real slave-market BUY_NPC command, then sets only the case's own fields (arc, secret, road and the like) as §13.0 allows, and passes the real codec before any assertion. Do not set `household.status`, `source`, `legalStatus` or the id by hand for these NPCs.
- If a case's expected values depend on the NPC (name, home, stats), take them from the bought NPC, not from literals of the guild fixture; keep each assertion as exact as before. Nothing else in the file changes; no assertion is loosened or removed; LF, no BOM, no EOF blank line.

Then, with new labels (never reuse one):
   RUN red:red-view-3 -- npx vitest run packages/ui/src/__tests__/npc-bonds-view.test.ts
   (expect: V035 passes as a control; every other block, V007 included, fails at the missing-export assertion)
A further setup failure on these fixtures is a HOLD (Correction 31); do not try again. Otherwise continue brief-red.md step 4 from `run:red-typecheck`, then step 5, with the labels written there. Update RED-REPORT.md (keep earlier rows as history; add round 3 rows and the test-file diff from round 2). Same runner rules, same HOLD rules, same reply.

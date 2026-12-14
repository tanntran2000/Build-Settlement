P7-D D4 Builder: RED HOLD released. Fix the three setup mismatches in the new unit test file, then finish the RED brief (brief-red.md steps 4–5). No product edit, no GREEN, commit, push, PR or merge.

Owner (Tân), verbatim, 2026-12-14: "Sửa setup 3 test, làm tiếp (Recommended)". Recorded as plan Correction 30. New binding plan copy: C:/Users/Admin/.t3/local-drafts/p7d-prD4/binding-plan-a12d154.md (SHA-256 295fd46664ffbbfba66d95de8ba5b0c5b2962c5fc64cf8fc3d4ce51e35ade4bf) = plan at a12d154 on docs/p7-npc-design. Read Correction 30.

Claude checked your diagnosis: the world invariant requires `legalStatus === (status === 'slave' ? 'enslaved' : 'contract_bound')`; and the file-level `npcLifeRandom` mock throws for every caller, including the real END_WEEK in setup.

Edit only packages/ui/src/__tests__/npc-bonds-view.test.ts:
1. Every fixture that makes an NPC a slave (V007 and the others, e.g. the one near :263) also sets `character.legalStatus = 'enslaved'`.
2. The `npcLifeRandom` mock delegates to the real function by default; it throws "A view must not draw random numbers." only while a view or report helper under test runs (e.g. a flag set inside the `view`/helper wrappers). Keep the exact no-draw assertions.
Nothing else in the file changes; no assertion is loosened or removed; keep LF, no BOM, no EOF blank line.

Then, with new labels (never reuse one):
   RUN red:red-view-2 -- npx vitest run packages/ui/src/__tests__/npc-bonds-view.test.ts
   (expect: V035 passes as a control; V007 and V016 fail at the missing-export assertion like the others)
and continue brief-red.md step 4 from `run:red-typecheck`, then step 5, with the same labels as written there. Update RED-REPORT.md (keep the first run's rows as history; add the new run's rows and the diff of the test file between the two runs). Same runner rules, same HOLD rules, same reply.

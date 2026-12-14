P7-D D4 Builder: Astra round 1 FAIL at d54da92 → fix round 1 under Correction 33.

Astra round 1: C:/Users/Admin/.t3/local-drafts/p7d-prD4/astra-review/astra-round1.md (SHA-256 079a9f5a65cc3ef692973f7924d2a5d3d9d62335b17d0becc019a6042f2d281d). Claude verified the P1 in source: an NPC sold or released during Planning is in neither roster captured at TileManagement.svelte:111, so her interaction letter heading reads "Unknown NPC"; her id and name are still in the opening city's society.acquisition.departures for this week (core/trial/acquisition.ts:38; written at simulation/src/npc-acquisition.ts:140).

Binding plan (read Correction 33 fully; Corrections 29–32 still bind): C:/Users/Admin/.t3/local-drafts/p7d-prD4/binding-plan-4ff1996.md (SHA-256 ff6e6ed23c7963621ff455b9bb80231afb323c6b2de3588eef7f2d4f4c8d7fe1), branch docs/p7-npc-design at 4ff1996. Owner (Tân), verbatim, 2026-12-14: "Fix it + add 1 test, C33 (Recommended)". Earlier D4 owner quotes as in your GREEN commit body.

Same runner and config (runner SHA-256 e6bbf3954d698480fd44ca10549f310d6f2f1ef71ccafd539f7176792b5df4f9, config c60a995d894e411f8049bda14d9b9608c3e7c985fde67e852799bf3ab74de3dd, 14 paths). New labels only (suffix -f1). Write evidence in parts, each command under about 8 KB. No sed or native text pipes. PowerShell: never assign to automatic variables. Never edit any file while the smoke runs.

1. RED first: add test E08c to tests/e2e/npc-bonds.spec.ts exactly as C33.2 says (both widths; Release case and real slave-market Sell case, each after a completed Talk; heading shows the departed NPC's name, her original action line in order, no closing-intent line for her, export after "Plan next week" equals NEXT_WEEK on the ended session). No other line of the RED-accepted test files changes.
   RUN run:f1-red -- npx playwright test tests/e2e/npc-bonds.spec.ts -g "E08c|departed" --reporter=list   (must FAIL on the heading at the d54da92 product code; record the failure line. If it passes or fails for another reason, HOLD with the output.)
2. Fix C33.1 in TileManagement.svelte only: add name-only {id, name} context from the opening city's acquisition departures (acquisition.week === opening week) for ids not already in either roster. Keep the "Unknown NPC" fallback for still-unresolved ids.
3. Run, one label each:
   RUN run:f1-view -- npx vitest run packages/ui/src/__tests__/npc-bonds-view.test.ts   (36 pass)
   RUN run:f1-typecheck -- npm run typecheck
   RUN run:f1-unit -- npm test
   RUN run:f1-build -- npm run build
   RUN run:f1-e2e -- npx playwright test tests/e2e/npc-bonds.spec.ts tests/e2e/npc-actions.spec.ts --reporter=list   (46 + 2 new + 24 pass; give the exact count)
   A test still failing after 2 attempts is a HOLD; never change an assertion, value, threshold or timeout.
4. `commit:d4-f1` with message `fix(ui): keep departed npc names in the weekly report`, body with C33 and the owner quote. Then RUN quiet:d4-f1 ; RUN gates:d4-f1 ; RUN run:f1-size-head -- npx playwright test tests/e2e/first-download.spec.ts --reporter=list,json (record bytes vs 198,711 and base 197,880; 200,000 B or more is a HOLD) ; RUN smoke:d4-f1 ; RUN push:d4-f1 d4-f1 d4-f1. Normal push (fast-forward from d54da92), never force.
5. After the smoke, FIX1-REPORT.md in delivery/: the RED failure line from step 1; the TileManagement diff; new SHA-256 of npc-bonds.spec.ts and the diff of that file vs d54da92 (only E08c added); C33.3 byte check redone from git blobs (`git cat-file blob <commit>:<path>`: size, SHA-256, CR count, BOM, final LF for all 13 changed paths at the new head) — state plainly that the GREEN-REPORT rows were computed from the CRLF checkout; first-download bytes; phases with exits; unit, architecture and smoke totals; pushed remote head and tree.

Do not open the PR. Make sure no preview server you started is left running. Reply with model and effort, the phase table, the RED failure line, first-download bytes, unit and smoke totals and the pushed remote head (or the HOLD).

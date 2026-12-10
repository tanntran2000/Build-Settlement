P7-C C2 Builder: Astra round 1 FAIL at 0db894d. Fix C2.6.

Astra report: C:/Users/Admin/.t3/local-drafts/p7c-prC2/astra-review/astra-round1.md (SHA-256 949081ad0d2ce6cfa7f68f148f9deac26c8b33697488ec851ad6aca333e6e193). Read it first; Claude confirmed both P1s (base blob of society-stock-integrity.test.ts starts ef bb bf, head does not; npc-acquisition.ts BUY_NPC / winning bid do not check the pending refusal id).

Owner (Tân), verbatim, 2026-12-10: "Builder sửa cả 2 P1 + 3 P2 (Recommended)". The option he chose reads: commit C2.6 inside the existing 21 files. P1: buying or winning an auction for an NPC whose id equals the pending refusal id → REFUSAL_OPEN, with a test; restore the BOM. P2: the guard applies only to real NPCs; drop the focus when the player has moved on; add the missing assertions. Then re-run quiet, gates, smoke, push, Astra round 2.

Runner config unchanged (21 paths, SHA-256 8a54e96493c0f6e3ad3e964a2621d2651b20c5dac8819b34305a8962b8d0432d). No new file, no other path.

1. RED first (one `red:` run of the affected unit files at 0db894d, expected failures listed in GREEN-REPORT):
   - P1-1 in npc-interaction-consent.test.ts: real-codec fixture (as C022/C025) whose pending refusal npcId equals an open Guild offer's generated id → BUY_NPC fails REFUSAL_OPEN, input bytes, funds, offer and roster unchanged; same for an auction bid that would win the lot. A purchase of an unrelated id and a non-winning bid keep today's behaviour.
   - P2-a: a pending refusal whose npcId is 'player' (orphan) does not block Player EQUIP/UNEQUIP.
   - P2-c: add the Astra-listed assertions in the existing blocks (C020 other NPC renewal + pending target lifelong choices; C030 allowed unequip on another NPC while pending; W019 opening charge/upkeep; W015 new-recruit control without the fixture overwrite). Keep every existing assertion; no new test names needed unless an assertion cannot fit an existing block (then say so in the report).
2. GREEN:
   - P1-1 in packages/simulation/src/npc-acquisition.ts: before publishing a BUY_NPC or a bid that makes the player leader, if the admitted id equals next.player.actions.pending?.npcId (or wherever pending lives) → refusal REFUSAL_OPEN, all-or-nothing.
   - P1-2: restore the three-byte UTF-8 BOM at the start of packages/simulation/src/__tests__/society-stock-integrity.test.ts; afterwards `git diff --numstat 95b4a54 HEAD -- <that file>` must be `1 0`.
   - P2-a in packages/simulation/src/item-command.ts: apply the REFUSAL_OPEN guard only when the target is a roster NPC (never the Player id).
   - P2-b in packages/ui/src/CharacterLifeCity.svelte: focusManage(true) remembers document.activeElement before the await; after the load (success or failure) it moves focus only if document.activeElement is still that element (or body). Synchronous paths unchanged.
3. `run:` the changed unit files, acquisition.spec.ts and first-download.spec.ts (gzip must stay < 200,000 B), typecheck, `npm test`.
4. `commit:c2-6`, message `fix(simulation): guard acquisitions against a pending refusal`, body with the owner quote and the list of P1/P2 fixes. Update delivery/runner/tested-head.json.
5. Then quiet, gates, smoke, push at the new head. Any failing phase is a HOLD; no retry; no `git stash`.
6. Add a C2.6 section to GREEN-REPORT.md.

Reply with the diff stat, RED/GREEN results, the phase table, first-download size, unit and smoke totals, and the pushed remote head.

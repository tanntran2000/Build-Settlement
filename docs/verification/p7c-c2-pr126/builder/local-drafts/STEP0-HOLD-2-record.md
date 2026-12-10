# P7-C C2.0 Step 0 — HOLD 2: evidence write process error

## 0. Owner decision

**0.1 Release this new tool-error HOLD.**

- **A — Recommended:** let the Builder finish Step0 using bounded evidence writes, each safely below Windows’ command-line limit. Preserve STEP0-HOLD-1-partial.md and this error record. This releases read-only preflight/evidence work only, not RED or implementation.
- **B:** retain HOLD and have Claude complete/review the remaining packet.

The resumed brief states: “Any other tool error of your own is a new HOLD.” The attempted complete-packet write failed before execution with:

`exec_command failed: CreateProcess { message: "Rejected(\"Failed to create unified exec process: The filename or extension is too long. (os error 206)\")" }`

I supplied a command exceeding Windows’ command-line length limit. No process was created, and the attempted complete packet was not written. I did not retry it. The writes after that failure record this HOLD only. The exact RED table and final complete inventory remain unfinished and cannot authorize RED.

## Release and identity

Owner (Tân), verbatim2026-12-09: **“Làm tiếp Step 0 (Recommended)”** released HOLD1. The release allowed finishing Step0 only. Binding plan/spec are unchanged.

- Model: **gpt-6.1-sol**, effort **xhigh**.
- Worktree: `C:/Users/Admin/.t3/worktrees/Build-Settlement/qa-g6-closeout-01`.
- Observed clean detached HEAD: `95b4a544a229e2608cf0c3ddf414f57d860bd068`.
- Tree: `9b163c847ceaf14fd832550e6858b7b15d60b3ee`.
- Plan hash: `6a27736427ee681d1119dc15ecf0b113cb22d0f11c707a4efe886960f7ac6add`.
- Spec hash: `385d59625d7e384cc9d880a9beb8618942f79f71d0e4f3f68b3f4e24115e2014`.
- Preserved `STEP0-HOLD-1-partial.md` hash: `e5f818ff2c5847d47a0681fcf041e253e254f557113a1a4d89341271d96c26db`.

No product/test edit, test/build/install/server, branch/worktree operation, commit/push/PR/merge or stash. The resumed reads checked paths before opening them. This failure was an evidence-write invocation error, not a source-read error or a failing product test.

## Additional source findings preserved from the resumed audit

The earlier partial audit remains in STEP0-HOLD-1-partial.md. These findings extend it; they are source conclusions, not empirical GREEN results or new owner approvals.

- The actual Mansion terms implementation is `packages/core/src/mansion/effects.ts:110`, not the absent terms.ts. It compiles NPC furniture at:130, counts current residents/active roles at:162–178, and derives Comfort need at:221. `character-life-command.ts:154–159` recomputes closing terms after departures/role changes, then runs Mansion and home robbery with them.
- Mansion runs after interactions (`character-life-command.ts:133,157`). Request expiry can reduce affection before `mansion-week.ts:42` checks the light-role80 threshold. A Concubine80 with an expired neutral request becomes77, so she must not receive that extra1 relief. Bedroom3 later adds1 affection; a42→39 expiry followed by room+1→40 must not retroactively create a request before the room effect. These pairs belong in the exact RED table.
- P7-A work scaling must precede its exhaustion decision and P7-B stress-hit/term gate. A posted NPC at Stress95 with lazy100 becomes100 (base would99); working=false, stressHits2→3, and a term-end departure follows. This is the diagnostic lazy→P7-B pair; starting96 would hit100 even without lazy and would be a weak diagnostic.
- No new saved field or ruleset is needed. WorldNpc interaction, pending log, outcomes, request notice and report arrays are already v16. Keep validators, upgrades, data and ruleset16 unchanged.
- Current C1 rounding is explicitly pinned by simple.test.ts:251–267: rest from50 ends30/27/23 at lazy0/50/100. Reuse its signed scaled-delta truncation, then clamp(trunc(old+delta)); do not silently alter the strength50 result. A request penalty at impatient50 is delta−4, so affection50→46.
- The lower world-NPC session has only city/outside/npcs and cannot read player.actions itself. Character Life must supply pending context or guard routing. Mansion SET_ROLE also normalizes all NPC roles, so a command targeting another NPC can change the pending NPC’s expired role. NPC equipment is another indirect mutation surface.
- Candidate additional product allowlist paths are mansion-command.ts, item-command.ts and character-life-observation.ts. Core index.ts already star-exports interaction/rules.ts; trial/types.ts already has full InteractionReport, so neither requires an edit. world-npc-apply’s REPLACE can be guarded at Character Life routing.
- Candidate existing-test edits are the legacy oracle’s missing weeksNeglected increment; replacement of the obsolete request placeholder test/message; and neutral flaw strength in the P7-A Stress fixture. No existing timeout, stat expectation or digest should be loosened. The final exact replacement text/hash inventory has not yet been written.
- Request and jealousy algorithms need no random draw. The experience5–10 stream is not named by the binding plan and should be explicitly settled in the completed packet. Valid imported locked/orphan/odd-part pending states and attention on departed NPCs also need explicit behavior rows; no validator tightening is proposed.
- Golden `packages/simulation/src/__tests__/fixtures/catalog-golden.json` SHA256 is `49497882e5d14dbe1bd4390570f9609fa8bdfd7db1376a11fd420ea544d1187d`. Its generator creates no NPCs and never recruits; C2 should preserve bytes, not regenerate it.
- All ten current society-v16 fixtures were read as JSON data and have zero NPCs; their current hashes were captured in tool output. C2 should keep them byte-identical. Generator sample/catalog, historical persistence, item and craft digest pins were inspected and should remain unchanged.
- C1’s accepted100NPC×60week determinism test at simple.test.ts:387–452 and its600000 timeout stay unchanged. The100NPC round-trip’s60000 timeout stays unchanged. Additional C2 deterministic scenarios must not duplicate the slow scenario under a new unapproved timeout.
- Existing Claude tick script SHA256: `b8c97faf48df4d87f3a1d5e9755d3bbf7b8556c8077783b1ccfbb0eeeb1d44fa`, path `C:/Users/Admin/.t3/local-drafts/p7c-prC1/claude-tester/p7c-c1-tick.mjs`. Read only; no execution/edit/copy. Claude owns the later exact-head timing samples.

## Remaining deliverables

Finish the complete15-section packet, full cross-step matrix, exact E1–E4 text/digests, complete byte inventory and named C2.1/C2.2 RED tests with precise fixture values, first failing assertions, controls and diagnostic mutation probe. Put all actual owner choices in section0. Then refresh README/manifest. No RED or implementation until the subsequent explicit brief.

The manifest excludes and lists launcher reply files matching builder-*-reply.txt as UNHASHED, as the resumed brief permits. It covers the other files, including the preserved partial copy and both briefs. This fixes evidence coverage only; it does not make the preflight complete.

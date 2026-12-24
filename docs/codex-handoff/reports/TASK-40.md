# TASK-40 · Independent G4 review · PR #161 · P6-C C2

| Review record | Value |
|---|---|
| Inspected detached head | 531be7584f855c38418598f672630e1fe44fcd92 |
| Tree | 709d595c5b3f08ce76ab44be87d27d1b1488d754 |
| Base | c19d4a1889cac0bcc6ce1a8e4c21889c3ec77004 |
| Mailbox read and rechecked | 5882a52c58edff95095b2b496d9b27963d35a09a |
| UTC / model / launch | 2026-12-24 · GPT-6 Codex Cloud · T3 Claude on TUF, protocol v1.6 |
| Authority | AGENTS §§1,4, plan at 287ff483 including Corrections 1–4, spec §§5–6, p6c-c2-tuf release brief |

| Check | Independent result |
|---|---|
| 1. Scope | Two commits. Ten product files +154/−25 within C2 including the approved household-week.ts. Seven tests. C033 aligns opening Lust without changing expectations, guard properties and self-tests add checks, Letters adds rows. No CI, dependency or existing limit changes. |
| 2. Numbers | Mind 39/40 and 59/60 use strict Light and inclusive Dark boundaries. Sum before ceiling half and cap 8. Piercing rises at 5, 9, 13, 17 subject to max. Light Stress caps at 6 before up to 2 underwear points. Combined outfit deltas clamp once. Trade penalty follows skill cap, floors at zero and applies only at Town Market and Town Hall across the group table. |
| 3. Continuity | End Week snapshots before removal. Same ID toggled retains count. Swapping two identical rings between NPCs gave 1 each. Empty close cleared a stale record. Departures drop the NPC, so its count cannot transfer. Save replay covered. See F2. |
| 4. Return | Three pieces into two spaces returned null with unchanged input. Three spaces succeeded with valid ordering. Seed 7, closed week 3, two Light NPCs at zero obedience, full inventory and one storage space gave the same winner (lower character ID) and identical items in both roster orders. Full/full suppresses removal and letter. See F1. |
| 5. Sharing | Returns copy both sorted arrays and owner map, create returned rows and replace or delete affected owners. Retained entries and unrelated lists can alias within the helper. Sale/release clone first, automatic departures operate on the next city, care clones separately. No caller found writing through to the input. Automatic departures still take equipment away when it cannot all fit. |
| 6. Wear | Breast, vagina, ass and mouth independently enter long wear at week 4. People count first. No long-wear rest, no item contribution to permanent counter, item ceiling 74 without reducing higher values. |
| 7. Lust and scent | One gain across long slots. Player completion, dose and non-underwear pieces suppress drift. Drift stops at base. Post-change rise uses lustOpen, then resets it. Success replaces even an active deadline with closed week + 2. Perfume precedes Heavy, then Alluring, then fallback. Book deferred per Correction 3. |
| 8. Streams | Compared complete End Week results against base sources loaded in memory for seeds 1–10, two NPCs and four closes each without new gear. All 40 equal. New draws use closed week and ID with takeoff, bored or pheromone. Competition affects capacity independently of draws. |
| 9. Gag | Talk, direct mouth action, forced pending mouth answer and own request blocked. Accepting refusal clears it. Player extra operates on the already checked part. Separate NTR encounters are outside the Player Intimacy action. |
| 10. Boredom | Disabled early return gives zero effects and cannot select the bored roll. |
| 11. Bot | checkGear reads opening equipment and old records independently of product helpers and checks closing IDs, weeks, possession and Lust. It repeats the unchecked increment in F2. Sets alone cannot prove uniqueness, which relies on live validation. |
| 12. Budget | Production entry JS + CSS 226,337 B gzip by first-download.spec.ts method, below 250,000. Correction 4 defers timing work to C3. F3 concerns repeated work only. |

| Execution at inspected head | Exit and evidence |
|---|---|
| git diff --check c19d4a18 HEAD | 0, clean |
| npm test -- /gear.test.ts npc-gear-week npc-gear-balance guard-bot-self npc-interaction-consent report-letters | 0, 6 files, 292 passed in 7.07 s |
| npm run build | 0, Vite large chunk warning |
| Node 24.22.3 in-memory Vite probes | 0, including reproduced failures below and 40 comparisons. Second Vite server warned of a WebSocket port conflict. Module loads and assertions completed. |

## Findings

### F1 · P2 · A fourth planning week to reclaim stored gear

`packages/simulation/src/npc-body-week.ts:63` passes the opening week to a helper that adds three. Expiration runs against the closing week at `packages/simulation/src/tile-trial-week.ts:175,198-199`. This exceeds spec §6.4 and differs from finds and crafted items.

Reproduced with town(42), populate one guild NPC at estate-2, actions reset for week 2, long contract, ample stocks, Mind 10, obedience 0, ring ID 1 equipped and inventory full of common rings. Close week 2. The takeoff draw is 0.00658. Storage has expiresWeek 6. The ring remains in planning weeks 3, 4, 5 and 6. Destroy ID 2 in week 6 and CLAIM_STORED_ITEM for ID 1 succeeds. Left untouched it disappears only on opening 7.

Pass the closed week to takeOffItems. Expect expiry after week 5 and absence opening 6. C2_W08 currently asserts the extra week at `packages/simulation/src/__tests__/npc-gear-week.test.ts:122`. Route the expected-value change for owner approval under v1.6 and add a claim/expiry boundary test.

### F2 · P2 · Accepted save can fail End Week on counter overflow

`packages/core/src/condition/gear.ts:30` increments a matching record without guarding the safe integer limit. Decision 4 and `packages/core/src/condition/invariants.ts:22-23` accept the maximum. This requires a crafted record and is unreachable in ordinary play.

In town(42) with one estate-2 NPC, reset actions for week 2, Mind 50, fresh condition and equipped nipple-ring ID 1, set gear.nipple to { itemId: 1, weeks: 9007199254740991 } with nextItemId 2. Live validation, serialization and deserialization all succeeded. END_WEEK returned EXECUTION_ERROR and preserved the input. With max minus one the command succeeded and stored max. The new count otherwise becomes unsafe and fails final validation.

Saturate at Number.MAX_SAFE_INTEGER for matching IDs, preserving all capped effects. Cover max minus one, max and replacement after load. Make the guard oracle check the boundary explicitly.

### F3 · P3 · Repeated equipment scans in the weekly loop

`packages/simulation/src/npc-body-week.ts:31,43,51,58` builds the same worn list for gearWeek, closedGear, stimulation and Light removal. With one Light NPC, one ring, no dose or action, seed 2 closing week 2, an ownKeys counter on the slot map recorded four enumerations even without removal. Each uses Object.entries and flatMap before any equipment change.

Compute worn rows once per NPC before removal and reuse them through internal helpers, preserving the public API, order and salts. This is independent of the accepted timing variation.

## Limits

No full smoke or 500-seed bot per task. Focused tests and probes only. No full suite, separate timing benchmark or exhaustive seed comparison. Departure, care and renewal paths were also reviewed statically. Standalone city End Week and C3 acquisition, book and potion work remain outside C2. No product edits or merge.

VERDICT: FAIL

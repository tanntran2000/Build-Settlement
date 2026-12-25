# TASK-54 · Independent G4 review · PR #165 · Lipstick L1

| Review record | Value |
|---|---|
| Head inspected detached | `66b0f15760b4c7b9213cdfcb8b28f4cacf1d97a7` |
| Tree | `0aa7bc3110ef9f65646b4f3c6932ec9c939ccb07` |
| Base | `49a294090c3bef92bfc2778b3f812ea4ab4c9601` |
| Mailbox read | `1024393327642c32a7f2d6fe1464d05f5bae6a07` · protocol v1.6 |
| Plan and spec | `576ca86d7b28815cf5deb72566fd058c44bd4df6` · plan takes precedence |
| Run | 2026-12-25 UTC · GPT-6 Codex Cloud · launched by T3 Claude on TUF · review only |

| Check | Independent evidence |
|---|---|
| Upgrade and LAW-06 | 63 archived v14–20 Character Life saves decoded twice identically. Detached rows, memory Continue and simulated legacy storage agreed with the decoder. Load preparation succeeded on all 63. All ten v20 upgrades matched their v21 fixtures. |
| Refusals | 43 cases across decoder, load preparation, records, memory and legacy reads. For each version 14–20 injected player prints, scene, a lipstick consumable and each new action separately. Also injected each of seven NPC keys and a stored lipstick into occupied v20. All refused, source objects and stored rows preserved. |
| State | Four scene round trips including an answered scene with a departed NPC, nine malformed scene cases refused including missing NPC/lane. Found two week validation gaps below. |
| Random | Ran the same baseline on base and head. Both matched 2,000 shelf/market/weekly-find tuples and 500 generated NPCs after removing added fields. Generated traits matched the independent draw, 1,509 positives per 10,000 trial IDs at seed 2026. Recruitment uses generateNpc and changes the name only. Upgrade uses world seed and character ID. |
| Data and reachability | Six definitions, prices and tuning match Decisions 1–2. Checked shop allowlists, shelf, wearable market/find filters, recipes and rewards. No L1 source found. Invalid percent, region, combined probability and extra key produced file#path diagnostics. |
| Tests and scope | Four commits, 37 product paths within the list plus approved exceptions, no new DOM/UI dependency in core or simulation. All 57 modified existing TS test/helper paths were in the 63-file approval. Four new tests, 13 fixtures. Ten normalized save pairs matched byte for byte. All three normalized catalog scenarios matched including reports and counts. No BOM or final newline changes found. See golden issue below. |

## Findings

### P2 · Imported effects can outlive the maximum duration

`packages/core/src/lipstick/invariants.ts:17` and `packages/core/src/condition/invariants.ts:20` check only the lower bound on expiry. Decision 4 and spec §§5–6 bound the remaining lifetime even without recording the application week.

Reproduced by upgrading `packages/core/src/lipstick/__tests__/fixtures/occupied-v20.json` at week 7. Try each change separately.

| Change | Latest valid untilWeek | Accepted |
|---|---:|---:|
| Player print from departed, name Mira, cherry, hand | 7 | 8 |
| First NPC print from departed, name Mira, peach, hand | 8 | 9 |
| First NPC lipstick, strawberry | 8 | 9 |
| First NPC lipstick, cherry | 10 | 11 |

All four passed the core session guard, recordsToSession, memory Continue and v21 Import. A far-future expiry can carry the effect indefinitely in practice once L2 uses it. This is new in L1. Check that untilWeek minus the open week is nonnegative and strictly less than the configured duration, using the Peach print and Strawberry wear overrides. Test the last valid week and first invalid week for both kinds of print owner and both wear durations.

### P3 · Detached records accept an expired player print

`packages/persistence/src/session-records.ts:265` checks the scene against the city clock. The player check at line 220 uses the action log week for prints. On the same upgraded fixture leave city week 7, set player.actions.week to 6 and add the Cherry hand print above with untilWeek 6. Round-trip through sessionToRecords and recordsToSession. The reader returns a state for which isCharacterLifeSessionState is false. Continue and Import correctly refuse it. The independent action clock was already present on main, the print discrepancy is new. Apply the same city-week print check as the full session guard before returning current rows and test this mismatch.

### P3 · Golden generation replaces its own expected result

`packages/simulation/src/__tests__/catalog-golden.test.ts:8` adds a write to the tracked oracle before line 9 reads it. With GENERATE_LIPSTICK_GOLDEN=1, even a deterministic change to saved bytes becomes the expected result in that run. This is new relative to main and conflicts with the Step 0 separate-candidate instruction. The default run still compares against the committed file, whose normalized content I independently verified. Remove the write from the test or generate a separate exclusive-create candidate and always assert against the checked-in file.

### P3 · Historical guard promises fields that are absent

`packages/persistence/src/upgrade-v20.ts:18` exports isV20PlayerCharacter as a type predicate for the current PlayerCharacter. On the occupied v20 fixture the predicate returns true but player.prints is undefined. A typed caller can then read player.prints.length and throw. Only the temporary copy receives defaults. New in L1. Return boolean or narrow to Omit<PlayerCharacter, 'prints' | 'scene'> until conversion adds both keys.

## Limits

Independent Node 24.22.3 in-memory TypeScript probes exited 0, including the reproductions above. Used native type stripping, import resolution and unused import elision with no source edits. Vitest and TypeScript CLI were absent. No dependency installation, full smoke, 500-seed guard bot, live IndexedDB/browser run or CI verification. Browser storage coverage used the production read logic with memory rows and a legacy storage stub. Golden write behavior was inspected statically to preserve the checkout. No merge or product changes.

VERDICT: FAIL

# Existing dispatcher tests require an allowlist amendment

Binding WP: Correction 3, docs/r026-perf at `4a5f386050f7095e76c67f00b00fd67c5ed6ff84`.
Owner (Tân), verbatim: "Duyệt correction 3".

The corrected Task 1 RED rerun matched the WP. This finding comes from subsequent source inspection, before production implementation; no additional runtime failure is claimed.

## Conflict

D2 requires `executeCharacterLifeCommand` to use the internal functions in `world-npc-apply.ts`. Four existing cases in `packages/simulation/src/__tests__/character-life-command.test.ts` observe or inject into the old exported functions in `world-npc.ts`:

- Lines 313–329: two parameterized BUILD/ASSIGN_NPC cases assert that `executeWorldNpcCityCommand` / `executeWorldNpcCommand` was called exactly once, including raw command identity, before asserting full result detachment.
- Lines 346–355: two parameterized cases mock those same exports to return an invalid successful result, expecting the dispatcher to reject it with EXECUTION_ERROR and preserve the input.

With D2 implemented, the first pair sees zero calls, and the second pair no longer injects an invalid result. The final-validator safety test would stop exercising its intended boundary.

The WP file allowlist excludes this existing test file and says: "Any other file: HOLD."

## Proposed narrow amendment (not applied)

Add only `packages/simulation/src/__tests__/character-life-command.test.ts` to the allowlist for these adjustments:

1. Add a namespace import of `../world-npc-apply.js`; retain the existing public-handler import, which the legacy parity helper still uses.
2. In the two detachment cases, spy on `applyWorldNpcCommand` or `applyWorldNpcCityCommand` instead. Keep the exact-once and raw-object-identity assertions; use the D3 arguments for the city handler (`world, raw, undefined, 0, undefined, true`). Keep every nested mutation and original-input equality assertion.
3. In the two invalid-output cases, retarget the parameterized handler names and injected success result to those internal functions. Keep the same invalid NPC age, expected EXECUTION_ERROR, and unchanged-input assertion.

No test is deleted, skipped, relaxed or given a larger timeout. The Task 1 new test still independently verifies rejection by both public city-command wrappers.

This is a scope decision for the owner/orchestrator. Production code, existing tests, and the public API remain unchanged pending that decision.

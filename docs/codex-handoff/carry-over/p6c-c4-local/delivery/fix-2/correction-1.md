# One permitted correction to the new C4_E17 oracle

First product candidate: e115327ed470dbf69a5ddf7a16966e5e70f034d9.

The first two-file GREEN attempt measured 53 passed / 2 failed (55), exit 1. Both C4_E17 instances passed every requested display assertion: the second save loaded, the shelf showed its empty message, and no Sold text or rows remained. The final extra full-state assertion failed only at city.revision: the untouched save had 4, while the load transition produced 5. The complete one-line diff is preserved in green-browser.txt.

This is the Builder's mistake in the oracle of a new test, covered by the brief's one-correction allowance. The initial oracle compared with the save file rather than the game's prepared load result. Source inspection of prepareCharacterLifeLoad (character-life-session.ts:52), prepareNpcWorldSessionLoad (world-npc-session.ts:9) and prepareWorldSessionLoad (world-session.ts:8) confirms that loading runs the real LOAD_TRIAL transition. These sources were read only.

Only C4_E17 is corrected: export the live state, call the existing pure prepareCharacterLifeLoad with that live revision and the second save, assert success, and retain toStrictEqual against the complete returned next state. All display assertions, matchers, values and timeouts are unchanged. No new helper file and no product edit. The product diff against the first candidate is empty.

Corrected candidate: 5e9fe3c3f85dda4c16f73297af6d6eb100b901a3. All first-run logs remain. Gates 1–7 are repeated on this candidate, followed by the normal-build measurement and one verification run of the same two browser files under correction-1 names. This consumes the one allowed correction; any further failure requires HOLD.

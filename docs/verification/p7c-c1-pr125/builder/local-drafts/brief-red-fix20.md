P7-C C1 Builder: Claude's RED dry-run is done. My own vitest runs at 4f31c51 match yours: 4 controls pass, 28 fail; 27 fail at the predicted missing-feature boundary.

Test 20 (`ordered rest forecasts use the same paid-wage opening as End Week`) fails in its own setup: `BUILD must succeed: INSUFFICIENT_RESOURCES` (Smithy costs gold 10000, wood 6000, iron 6000 milli; see packages/core/src/data/buildings.json "smithy"). That is a test defect, not a feature failure.

Owner (Tân), verbatim, 2026-12-07: "Sửa fixture rồi GREEN (Recommended)". This turn is the fixture fix only. GREEN comes in a later brief, after Claude checks this run.

Do:
1. In packages/simulation/src/__tests__/npc-interaction-simple.test.ts, change only test 20's setup so every setup command before the loop succeeds (for example, give the active settlement enough gold/wood/iron before BUILD, then keep the per-case gold values the loop sets). Do not change any assertion, any other test, or the other two files. No product edit.
2. Through the shared runner (_shared/haven-run.cjs, the same config), run `red:red-simple-2 -- npx vitest run packages/simulation/src/__tests__/npc-interaction-simple.test.ts`, then `run:red-status-2 -- git status --porcelain`. New labels only; never reuse a label.
3. Expected: still 1 control passes and 17 fail; test 20 now gets past its setup and fails at the missing-feature boundary (for example the v16 hand-authored import or missing interaction state), not at BUILD, SET_WORKERS, ASSIGN_NPC or PLACE_CRAFT_ORDER. If it fails anywhere in the setup again, HOLD and report; do not iterate a second time.
4. Update delivery/RED-REPORT.md: a short note of this fix at the top, the new test-20 row (first failure line), the new SHA-256 of the test file, and the two new runner phases. Then HOLD.

Reply with the model and effort used, the exact diff of the test file, the runner phases with exit codes, the pass/fail count and test 20's first failure line.

# Corrections retained in history

| Location | Cause | Correction / evidence |
|---|---|---|
| New historical save test | occupied-v20 is a raw state, not an envelope; the city departure also needs its reproducible full name to reach the version guard. | Corrected the starting data once; red-corrected.txt and core-tests.txt retain the results. No assertion weakened. |
| apply-core.cjs | Missing closing quote stopped parsing before any product file was written. | Corrected once, then applied successfully. |
| New guard test and shared boundary helper | Headcount accepts successful results only; a dynamic import needed a type; direct cross-package test-helper import conflicted with rootDir. | Narrow the result, type the import, and use the existing @haven/core/testing/npcs export. |
| H1.2 commit aa02d92b | The commit was made before noticing its typecheck failure: recruitCheck was not yet exported. | Kept history intact and added 5c6b333e with the exact export already present in the approved trial. Typecheck passes at the correction head. The aa02d92b head itself is recorded as failing; it is not claimed green. |
| Existing trial cap-test starting state | populate(100) advanced to week 101 but left the known woman's lastMetWeek at 1. | Set it to the fixture's current week; keep NPC_CAP unchanged. h14-starting-state-failure.txt and h14-tests.txt. |
| New prepared-game starting state | Town Market was put on a slum-tier plot. | Staff the existing spec-1 Market instead; assert the complete fixture is live before playing. Eight games × four weeks pass. |
| New 99 → 100 roster test | The combined pair of 100-NPC persistence checks exceeded the unchanged 5-second limit under the unrestricted full suite. | Reuse a valid imported NPC prototype and put the join and release round trips in separate cases. All original assertions remain across the two deterministic cases. No timeout, threshold or worker-cap change. The final full suite passes. |

No existing test outside the approved list failed. No fixture archive was rewritten. No failed fix was repeated twice on one subject. All seven final gates run at the same pushed head.

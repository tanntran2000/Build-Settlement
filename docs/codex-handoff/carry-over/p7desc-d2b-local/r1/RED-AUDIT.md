# RED accepted

Exactly27 failed,183 passed,210 total; child exit1, shared red phase exit0. All27 failures are missing D2b behavior. The repaired Light parity control and Hall move now pass their preconditions. Existing failing tests are only the released N005/N019.

Already-passing new tests are controls/regressions: D2_B01/B02 exercise D2a wear; D2_Y04 notice/lock/let-go/normal candidates retain existing behavior; D2_Y05 neglect5 and D2_Y06 exclusions need no stream; D2_Y10 parity retains strayed and low-bond tier behavior is skipped before the new gate; D2_Y12 preserves resolution of an earlier Encounter; replay seeds0,1,42,2026 already preserve ownership and serialization when the stray feature is absent. The positive counterparts fail. Exact names and failure output are recorded in RED-AUDIT.json and RED-results.json. No build was run at RED.

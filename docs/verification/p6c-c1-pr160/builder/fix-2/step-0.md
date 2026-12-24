# Fix-2 Step 0 and critical review

Base/head before patches: dc59bc2e7ab82c5f52279f54d91aefca8d9a5d75; clean and remote equal. Main remains e83a1512ce24fe08d85aaab5c0a4754d6d46a748. No new worktree or install.
Authority: brief 935a71f829e473af475fdbbc30a3748b92625c98; plan Correction 2 at 435c6ba8ee92e6f5ee3253ba67af486e07a8469f. Owner: “Duyệt thêm 2 file” (world/npc.ts and npc-body-week.ts); prior size decision: “Giữ một PR C1”.

Existing test assertions changed: none. The tests patch only adds rows and named tests: D109 potions row; C1_S07 shelf combinations/prices; C1_I09 Hospital brews; C1_P07 nine historical corruption rows; C1_P08 ten-place positive control; C1_P09 unissued gear ids; C1_P10 expiry through import and End Week. Expected RED is fourteen failures; C1_P08 passes before and after.

Product scope: validate.ts and trial/items.ts tighten potion lists and shelf rarity/count/price. world/npc.ts enforces issued gear ids below nextItemId; actual owner/slot/worn-id matching remains C2 under Correction 2. upgrade-v19.ts freezes the 33-item vocabulary exclusion, ten-place cap and refusal shape; session-records.ts uses that source check and removes the redundant successful-list validation. npc-body-week.ts clears expired pheromone/berserker timers and loveGain; affection reversal, stress and report effects remain C3. No gameplay random draw, dependency, CI check, timeout or threshold changes. Current v20 ownership of future goods is intentionally left valid per the Orchestrator's TASK-37 ruling. This is a Builder patch inspection, not the independent G4 re-review.

Tests: {"added":52,"removed":0}. Product: {"added":28,"removed":9}.

Expected tests tree b28d658d0be6a4ffa215a01d6edcc1df98c76761; final tree c9975d0874be9349ab0720d5241069e3dddad7e5.

Test files:
packages/core/src/condition/__tests__/npc-condition-data.test.ts
packages/core/src/condition/__tests__/npc-gear-state.test.ts
packages/core/src/trial/__tests__/adult-items.test.ts
packages/persistence/src/__tests__/upgrade-v19.test.ts

Product files:
packages/core/src/data/validate.ts
packages/core/src/trial/items.ts
packages/core/src/world/npc.ts
packages/persistence/src/session-records.ts
packages/persistence/src/upgrade-v19.ts
packages/simulation/src/npc-body-week.ts

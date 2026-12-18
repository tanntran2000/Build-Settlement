# Orchestrator release — C14 Step 0 HOLD (brief error; Option A)

The loader path was missing from my C14 description; that is an Orchestrator brief error, released here. Plan note: commit 77594aadc44e6e3a640b14bbe536b46e9abe709f on docs/p7-npc-design.

C14 allowlist is exactly 4 new paths (E2a total 18):
- packages/simulation/src/household-week.ts
- packages/core/src/ntr/invariants.ts
- packages/persistence/src/character-life-save.ts — narrow recovery on the decoded copy before strict validation: drop an incompatible `planned` and its `choice`, create no body act, keep rejecting every other malformed shape. Persisted bytes of the source save are never modified (LAW-06).
- packages/simulation/src/__tests__/npc-ntr-c14.test.ts (new; all five regression groups)

Continue from step 2 of release-c14.md (RED, GREEN, timing, commits, quiet, gates 1–7, smoke, size, push). Any other path or failure: HOLD with the exact output.

P7-C C1 Builder: GREEN HOLD 3 (run:green-upgrade) released. Push, PR and merge are still not allowed.

Claude's diagnosis, checked with a throwaway probe (deleted; worktree unchanged): your upgrade code is not the cause. The RED test `preserves a trained Player and reserves exactly one point when upgrading v15` adds a Training Yard room to the life-5-weeks Mansion, which is level 1, and the Training Yard has `unlockLevel: 2` (core/src/data/mansion.json). The city is then invalid, so `upgradeV15Session` returns null as it should. With the Mansion building raised to level 2 first, `upgradeV15Session(old, 6)` returns the session with `actions = { week: 6, entries: [{ seq: 0, action: 'training', npcId: null, outcome: 'done' }], pending: null }` and 4 points left.

Owner (Tân), verbatim, 2026-12-07: "Sửa test rồi làm tiếp (Recommended)".

Claude renamed delivery/runner/HOLD.txt to HOLD-3-green-upgrade-released.txt (kept as evidence). Runner and config are unchanged.

Do:
1. In packages/persistence/src/__tests__/upgrade-v15.test.ts, in that one test's setup only, before pushing the Training Yard room, set the Mansion tile's building level to 2 (find the tile whose building typeId is 'mansion'). Change no assertion and no other test. Record the exact diff and the new SHA-256 in GREEN-REPORT.md.
2. RUN run:green-upgrade-2 -- npx vitest run packages/persistence/src/__tests__/upgrade-v15.test.ts ; then also RUN run:green-data-2 -- npx vitest run packages/core/src/interaction/__tests__/npc-interaction-data.test.ts and RUN run:green-typecheck-1 -- npm run typecheck.
3. Continue brief-green.md from the C1.1 commit (step 2's commit) through step 6. Add `RUN run:green-typecheck-2 -- npm run typecheck` before the C1.2 commit too.

Note: in this runner a failing test run is a runner failure and a HOLD at once, so the "two fix attempts" line of brief-green.md cannot apply; any failing run is a HOLD. If a failure looks like a RED-test defect, say so in the report with your evidence; do not change the test until released.

Reply as brief-green.md asks, plus the test diff.

P7-D D2 Builder: HOLD at run:fix2-green RELEASED by the owner. Continue fix 2 on PR #132.

Owner (Tân), verbatim: "Đổi ghim thành 15 + số NPC (Recommended)". Recorded as plan Correction 22 at e8cb3f1: C:/Users/Admin/.t3/local-drafts/p7d-prD2/binding-plan-e8cb3f1.md (SHA-256 80315d36fde461bf1454e7a212c210c55dffc0f726ecbb9ea7233ee1c82792ef). Corrections 21 and 22 are binding. Claude renamed runner/HOLD.txt to runner/HOLD-2-fix2-green-clone-pin-released.txt. Keep your uncommitted fix 2 edits (worktree as you left it; confirm with a status phase first).

1. Correction 22 item 1: in packages/simulation/src/__tests__/end-week-checks.test.ts change only the assertion at :109 to `expect(cloneCount).toBe(POST_TASK1_END_WEEK_CLONES + state.npcs.length);` with a one-line comment that Correction 21 clones each NPC once. POST_TASK1_END_WEEK_CLONES stays 15. Preserve that file's line endings and BOM state. This is the only change to an existing assertion that is allowed.
2. run:fix2-green2 with the same five targeted files; then typecheck and `npm test`.
3. commit:fix2 with message `fix(simulation): clone each npc separately in end week and notices; Astra r2` and a body quoting Corrections 21 and 22 and both owner quotes verbatim ("Sửa tận gốc (Recommended)", "Đổi ghim thành 15 + số NPC (Recommended)"). One commit.
4. quiet:fix2-quiet, gates:fix2-gates, smoke:fix2-smoke, push:fix2-push fix2-gates fix2-smoke. Do not edit any file while the smoke runs.
5. After the push: update delivery/ASTRA-FIX2-REPORT.md (keep the HOLD section, add the release, the pin change before → after, phases, totals, pushed head and tree).

Labels never reused. Any failure is a HOLD; no retry, no `git stash`, never weaken or skip a test, no other assertion change, no new path. Do not open or edit the PR. Reply with the model and effort used, the phase table, unit, architecture and smoke totals and the pushed remote head (or the HOLD).

P7-D D1 Builder: release of the GREEN HOLD at run:green-ex-persistence-upgrade-v15, then finish GREEN, gates, smoke and push.

Claude checked your finding: `expectedV17` in upgrade-v15.test.ts:36 sets Player `road` before `actions` is assigned, so the oracle orders `road, actions`; the product order `actions, road` is right (Decision 2, S001). npc-interaction-imports.test.ts:41 has the same pattern.

Owner (Tân), verbatim, 2026-12-12: "Cho sửa cả loại lỗi này (Recommended)". Recorded as plan Correction 4: C:/Users/Admin/.t3/local-drafts/p7d-prD1/binding-plan-ead0d78.md (SHA-256 d3e012d30e2faa25f4c524ab180deeab640db44783f86135585c504349aca8a8). Read it fully. In short: in any D1-edited or D1-new test, an expected-value oracle may reorder keys so Player `road` follows `actions` and session `bonds` follows `npcs`; no value, assertion kind, name or timeout changes; exact JSON byte comparisons stay. List every such edit (file:line, before → after) in GREEN-REPORT.md. Any failure of another kind is a HOLD.

Runner HOLD released by Claude: HOLD.txt renamed HOLD-2-upgrade-v15-released.txt. Same runner and config; labels never reused (use -2 suffixes for re-runs).

1. Fix upgrade-v15.test.ts `expectedV17` (road after actions). Before running more, read the other D1-edited and D1-new tests for the same pattern (npc-interaction-imports.test.ts:41 first) and fix each in the same way, only where the oracle order differs from the product order.
2. RUN run:green-ex-persistence-upgrade-v15-2 -- npx vitest run packages/persistence/src/__tests__/upgrade-v15.test.ts
3. Continue: the remaining existing unit files and the four e2e specs (one run: label each), run:green-typecheck, run:green-unit (npm test); commit:d1-2 (body adds the Correction 3 and 4 quotes); quiet:d1, gates:d1, smoke:d1, push:d1 d1 d1; GREEN-REPORT.md.

No retry on a failure of another kind, no `git stash`, never weaken or skip a test. Do not open the PR. Reply with the model and effort used, the phase table, every Correction 4 edit, unit, architecture and smoke totals and the pushed remote head (or the HOLD).

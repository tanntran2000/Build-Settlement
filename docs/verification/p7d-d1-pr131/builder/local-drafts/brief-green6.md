P7-D D1 Builder: release of the GREEN HOLD at run:green-ex-ui-character-life-session, then finish GREEN, gates, smoke and push.

Claude checked your finding: the 8th stored record is the approved `world:bonds` row (session-records.ts:100, Correction 1 item 2). Your Correction 6 product fix is accepted (End Week 15/15 with the original pin).

Owner (Tân), verbatim: "Sửa 7→8 + cùng loại (Recommended)". Recorded as plan Correction 7: C:/Users/Admin/.t3/local-drafts/p7d-prD1/binding-plan-d820329.md (SHA-256 12ad3fecb353acbd766bcb465f3b8d4c773ff10fe627914d66f8ca6efd90d0e1). Read it fully. In short: character-life-session.test.ts:308 7 → 8; and when any existing test (the four e2e specs included) fails only because the stored record count or record list now includes `world:bonds`, add 1 to that count or add `world:bonds` to that list. No other value, assertion kind, name or timeout changes. List every edit (file:line, before → after) in GREEN-REPORT.md. Any failure of another kind is a HOLD.

Runner HOLD released by Claude: HOLD.txt renamed HOLD-5-records-released.txt. Same runner and config; labels never reused.

1. Before running more, read the four e2e specs and any test not yet run for the same class and fix each per Correction 7.
2. RUN run:green-ex-ui-character-life-session-2 -- npx vitest run packages/ui/src/__tests__/character-life-session.test.ts
3. Continue: the four e2e specs (one run: label each, after a run:green-build -- npm run build), run:green-typecheck, run:green-unit (npm test); commit:d1-2 (body adds the Correction 3–7 quotes); quiet:d1, gates:d1, smoke:d1, push:d1 d1 d1; GREEN-REPORT.md.

No retry, no `git stash`, never weaken or skip a test. Do not open the PR. Reply with the model and effort used, the phase table, every Correction 4–7 edit, unit, architecture and smoke totals and the pushed remote head (or the HOLD).

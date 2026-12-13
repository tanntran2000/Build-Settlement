P7-D D1 Builder: release of HOLD 8 (run:green-typecheck), then finish GREEN, gates, smoke and push.

Your Correction 8 work is accepted: TileManagement.svelte carries `bonds`, mansion-rooms 16/16, the four edited e2e specs 51/51, and the 64-file UI audit is clean.

Owner (Tân), verbatim: "Thêm file + gom phần còn lại (Recommended)". Recorded as plan Correction 9: C:/Users/Admin/.t3/local-drafts/p7d-prD1/binding-plan-b802278.md (SHA-256 3bdce1c504e889605bd43ecc813b8a71d4b35c54e98594ebe07490cf6ce16362). Read it fully.

Runner config changed by Claude: allowlist + packages/ui/src/__tests__/world-npc-session.test.ts (95 paths); new config SHA-256 222d7e7fdf74b2b23e3f247d51158781580200722d411167bce3754bc422b56d (previous copy delivery/runner-config-before-c9.json). Runner HOLD released: HOLD.txt renamed HOLD-8-typecheck-released.txt. Labels never reused.

1. world-npc-session.test.ts: exactly your proposed two-line diff (destructure and return `bonds`). Nothing else; line endings and BOM kept. Record the diff.
2. RUN run:green-typecheck-2 -- npm run typecheck (0 errors).
3. RUN run:green-unit -- npm test. If any test file outside the allowlist fails only by the Correction 5 or 7 class, do not fix it: collect every such file:line with the proposed edit and the failure, and HOLD once with that full list. Any failure of another kind is also a HOLD.
4. If green: commit:d1-2 (body adds the Correction 3–9 quotes and "Thử lại bằng cách khác (Recommended)"); quiet:d1, gates:d1, smoke:d1, push:d1 d1 d1; GREEN-REPORT.md.

No retry, no `git stash`, never weaken or skip a test. Do not open the PR. Reply with the model and effort used, the phase table, unit, architecture and smoke totals and the pushed remote head (or the HOLD).

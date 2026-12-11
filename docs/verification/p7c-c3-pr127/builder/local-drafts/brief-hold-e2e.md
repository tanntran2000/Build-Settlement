P7-C C3 Builder: release of the GREEN HOLD at run:green-e2e (20 passed / 4 failed: E06 and E07 at 1280 and 1600).

Claude checked both against tests/e2e/npc-actions.spec.ts: both are test-oracle defects, not product defects.
- E06: `uninterrupted` is computed from the pre-import state `s`, but the in-game import raises `city.revision` by one, so the expected state differs only in revision (3 vs 4).
- E07: `expect(ids.length).toBeGreaterThanOrEqual(3)` assumes three notice instances are mounted; in the roster iteration the Homes notice is not mounted (forest-1 still selected), so only two are.

Owner (Tân), verbatim, 2026-12-10: "Sửa 2 test rồi đi tiếp (Recommended)". The option he chose reads: E06 exports again after import to get the real state, computes the expected result from it, and checks that state differs from the original only in revision +1. E07 drops "at least 3", uses the real count of notices mounted in each iteration and keeps the no-duplicate-id check. No product code change. Then run the remaining steps.
Also, verbatim: "Giữ C3, xử lý trước P7-D (Recommended)" — first download 199,990 B (10 B headroom) is accepted for C3; no budget work in C3.

Same runner and config. Labels never reused. PowerShell: never assign to automatic variables.

1. Rename runner/HOLD.txt to HOLD-1-green-e2e-released.txt.
2. In tests/e2e/npc-actions.spec.ts only (a new file of this PR), change exactly:
   - E06: after `importLife(page, checkpoint)`, `const reloaded = await exportLife(page);` assert `reloaded` equals `s` with only `city.revision` = s.city.revision + 1 (exact whole-object comparison, e.g. against `{ ...s, city: { ...s.city, revision: s.city.revision + 1 } }`); compute `uninterrupted` with `act(reloaded, 'ANSWER_REFUSAL', { choice: 'force' }).next`; keep every other assertion. Also assert the Force outcome of `act(s, …)` and `act(reloaded, …)` is the same apart from revision (entries, pending, the NPC record).
   - E07: replace `expect(ids.length).toBeGreaterThanOrEqual(3)` with an exact count: the number of `[data-household-notice]` groups mounted in that iteration times the per-notice id count, computed from the DOM, and keep `new Set(ids).size === ids.length`. Do not weaken any other assertion.
3. RUN run:green-e2e-2 -- npx playwright test tests/e2e/npc-actions.spec.ts --reporter=line (all 24 must pass).
4. Continue the GREEN brief from step 5 (targeted suites, typecheck, npm test), step 6 (commit c3-1, body adds the two quotes above), step 7 (quiet, gates, smoke, push) and step 8 (GREEN-REPORT, with the E06/E07 diff). Any failing phase is a HOLD; no retry; no `git stash`.

Reply with the phase table, first-download size, unit and smoke totals and the pushed remote head (or the HOLD).

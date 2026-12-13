P7-D D1 Builder: release of HOLD 10 (gates:d1-gates, gate 1 blank line at EOF), then commit the fix, quiet, gates, smoke and push.

Owner (Tân), verbatim: "Xóa dòng trống, chạy lại (Recommended)". Recorded as plan Correction 11: C:/Users/Admin/.t3/local-drafts/p7d-prD1/binding-plan-ab78e78.md (SHA-256 f64a18b0a7c77146893015edb85a91748a0079ff3bcb40142e14114d58cd4a5e). Your D1.2 commit f8fce38 and the 3,929/3,929 unit run are accepted.

Runner HOLD released: HOLD.txt renamed HOLD-10-gate1-released.txt. Same config (36fe445c…). Labels never reused.

1. packages/core/src/bonds/__tests__/npc-bonds-data.test.ts: remove only the trailing blank line at EOF; exactly one final newline stays; nothing else. Record the diff.
2. RUN run:green-c11-diff-check -- git diff --check origin/main (must print nothing, exit 0, covering committed and working changes).
3. RUN run:green-c11-data -- npx vitest run packages/core/src/bonds/__tests__/npc-bonds-data.test.ts (15/15).
4. commit:d1-3 with message `style(test): drop trailing blank line in npc bonds data test`; body quotes Correction 11.
5. quiet:d1-quiet-2, gates:d1-gates-2, smoke:d1-smoke-2, push:d1-push-2 d1-gates-2 d1-smoke-2.
6. GREEN-REPORT.md final: per-file diff stat against origin/main, every Correction 4–11 edit (file:line before → after), phases, unit, architecture and smoke totals, pushed head and tree.

Any failure is a HOLD; no retry, no `git stash`, never weaken or skip a test. Do not open the PR. Reply with the model and effort used, the phase table, unit, architecture and smoke totals and the pushed remote head (or the HOLD).

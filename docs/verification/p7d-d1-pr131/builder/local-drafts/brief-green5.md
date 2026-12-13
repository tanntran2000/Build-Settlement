P7-D D1 Builder: release of the GREEN HOLD at run:green-ex-simulation-end-week-checks, then finish GREEN, gates, smoke and push.

Claude checked your finding: world-npc-apply.ts:18 clones `session.npcs` and :20 clones `session.bonds` separately, so End Week makes 16 copies against the pinned 15. Your Correction 4 and 5 edits (five listed) are accepted.

Owner (Tân), verbatim, 2026-12-12: "Sửa code, giữ test 15 (Recommended)". Recorded as plan Correction 6: C:/Users/Admin/.t3/local-drafts/p7d-prD1/binding-plan-e5518c5.md (SHA-256 550eab4044860328f8cfbeacaea0280a5e716aa4326f20475163de99abbc4a40). The fix is product-only: in world-npc-apply.ts clone `npcs` and `bonds` together in one `structuredClone` call (for example `const { npcs, bonds } = structuredClone({ npcs: session.npcs, bonds: session.bonds })`) and return both detached values. end-week-checks.test.ts and its value 15 stay unchanged. Record the diff in GREEN-REPORT.md.

Runner HOLD released by Claude: HOLD.txt renamed HOLD-4-clone-released.txt. Same runner and config; labels never reused.

1. Apply the fix. RUN run:green-ex-simulation-end-week-checks-2 -- npx vitest run packages/simulation/src/__tests__/end-week-checks.test.ts (15/15).
2. Re-run the files that exercise this path: run:green-ex-simulation-character-life-command-3 and run:green-imports-2 (npc-bonds-imports).
3. Continue: the remaining existing unit files and the four e2e specs (one run: label each), run:green-typecheck, run:green-unit (npm test); commit:d1-2 (body adds the Correction 3, 4, 5 and 6 quotes); quiet:d1, gates:d1, smoke:d1, push:d1 d1 d1; GREEN-REPORT.md.

No retry, no `git stash`, never weaken or skip a test. Do not open the PR. Reply with the model and effort used, the phase table, unit, architecture and smoke totals and the pushed remote head (or the HOLD).

Orchestrator release: E2a Astra round 2 fixes (plan correction 15).

Astra round 2 at c193d314 (T3 mcp:f17ad0c4-d7d9-4c34-9e73-76047c5e508c): FAIL, 2 P2. Owner (Tân), verbatim: "Sửa cả 2, Astra lần 3 (Recommended)".
Binding: plan docs/superpowers/plans/2026-12-17-p7e-ntr-route.md on origin/docs/p7-npc-design at d996050, Correction 15. Read it in full first; full Astra text is in that thread.

Note: the Orchestrator's own Tester run at c193d314 was stopped (it shared your worktree); its processes are gone. Check ports 4173/4174 free before quiet.

Order:
1. Step 0 (report, then continue without waiting unless a HOLD condition applies): C15.3 sweep. List every command that can change a route-gate input (affection, attraction, household status, residence) and every path that loads a v18 session; for each, file:line and whether it already clears/recovers. Any uncovered route beyond C15.1 and C15.2 = HOLD with file:line, stop before editing.
2. RED: dispatcher regression for C15.1 in packages/simulation/src/__tests__/npc-ntr-c14.test.ts; stored-slot regression for C15.2 in packages/persistence/src/__tests__/session-records.test.ts (exact asserts per C15). Both must fail at c193d314 for the stated reason; existing controls stay green.
3. GREEN: C15.1 reuse the C14.1 gate-cleanup helper in npc-interaction-command.ts (answerRefusal, before final validation); C15.2 reuse the C14.4 narrow recovery function on a detached copy in session-records.ts before isWorldNpcList. No duplicated logic.
4. Allowlist is exactly the 18 paths + npc-interaction-command.ts, session-records.ts, session-records.test.ts = 21. Anything else: HOLD.
5. Targeted suites green, oracle unchanged, 50 ms timing, commit(s), quiet, gates 1-7, full CI=1 smoke, size (cap 250,000 B), push to origin feat/p7e-e2a-ntr-week (no force), confirm the remote ref, update GREEN-REPORT.md.

Standing rules: shared runner _shared/haven-run.cjs only; no sed, native text pipes or inline python -c; a command failure that changed no file may be fixed and rerun once without a HOLD. Any test/gate failure: HOLD with exact output. No timeout or threshold change.

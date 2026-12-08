P7-C C1 Builder: HOLD 10 is released (preserved as delivery/runner/HOLD-10-unit-all-6-released.txt). Push, PR and merge are still not allowed in this turn.

Owner (Tân), verbatim, 2026-12-08: "Tăng timeout test đó (Recommended)". The option he chose reads: only this test gets a 60000 ms timeout, no setup or assertion change; then rerun the full unit suite and typecheck, then commit; logged for the later performance pass.

Do:
1. In packages/simulation/src/__tests__/npc-interaction-imports.test.ts, give only the test "round-trips 100 NPCs with full histories and interaction state within one MiB" (line 190) a timeout of 60000 ms, in the same style as the 600000 timeout in npc-interaction-simple.test.ts. Change nothing else; keep the file's line endings. The file is in the allowlist.
2. RUN run:unit-all-7 (npm test), then run:green-typecheck-5. Any failing run is a HOLD, no retry.
3. commit:c1-2c with message "fix(simulation): order rest recovery and integer action writes" (plus your usual trailer); mention the timeout in the body. Then new status/log labels.
4. Stop and reply with the results table, the new commit, HEAD and tree. Update GREEN-REPORT.md. Do not use `git stash`.

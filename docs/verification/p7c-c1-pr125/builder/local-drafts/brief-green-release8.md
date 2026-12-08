P7-C C1 Builder: GREEN HOLD 8 (run:unit-all-4) released. Push, PR and merge are still not allowed.

Owner (Tân), verbatim, 2026-12-08: "mấy phần hiệu năng nên để làm sau sau khi tổng hợp xong và đầy đủ hết thông tin rồi làm 1 lần giờ tiếp tục build mới đi". Meaning: performance work is deferred until all information is gathered and then done once; keep building now. So no performance change in C1. The only change is a larger timeout for the one slow test, so the suite stops flaking under parallel load.

Claude's diagnosis: the determinism test takes ~55 s alone and 120–123 s inside the full parallel suite (~28 ms per command × ~1,200 commands, a pre-existing per-command cost, not a logic error). It passed in unit-all-2 and timed out in unit-all-4. Your NPC_ACTION fix is correct and passed (16/16).

Claude renamed HOLD.txt to HOLD-8-unit-all-4-released.txt. Config unchanged (SHA-256 01be5563…).

Do:
1. In packages/simulation/src/__tests__/npc-interaction-simple.test.ts, change only the timeout of `preserves deterministic complete End Week for 100 NPCs across60 weeks` from 120000 to 600000. Change nothing else. Keep LF.
2. Keep your two uncommitted observation edits as they are.
3. RUN run:unit-all-5 -- (same command as run:unit-all). Then run:green-typecheck-4.
4. commit:c1-2b with message "fix(simulation): advertise npc action only with npcs" (it now also carries the timeout line; say so in the body), then run:green-status-2 and run:green-log-2.
5. Any failing run is a HOLD; do not retry.
6. Update GREEN-REPORT.md: HOLD 8, the owner quote, the diff, new hashes, the suite and test durations. Do not use `git stash`.

Reply as brief-green.md asks, plus the diff.

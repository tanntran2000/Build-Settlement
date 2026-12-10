P7-C C2 Builder: release of C2 HOLD 5 (core npc.test.ts:46 timed out at 5,365 ms in run:unit-all-2; no assertion failed).

Owner (Tân), verbatim, 2026-12-09: "Chạy lại 1 lần, không sửa (Recommended)". The option he chose reads: the Builder re-runs the full unit suite exactly once, changing nothing, after checking the machine is quiet; if it passes, continue (typecheck, commit C2.2) and record the timing for the performance pass; if it fails again, HOLD and ask the owner about the timeout.

1. Rename the runner's HOLD.txt to HOLD-<n>-unit-all-2-released.txt (next free number).
2. RUN quiet:quiet-unit-3 (the runner's quiet phase) to confirm the machine is quiet, then RUN run:unit-all-3 -- npm test. Change no file before it.
3. If it passes: typecheck, `commit:c2-2` (message `feat(simulation): interaction week, requests and jealousy`; body mentions the routing fix and the stock oracle line with both quotes), status, log, GREEN-REPORT.md (record both unit-all durations and the npc.test.ts timing for the deferred performance pass, with this quote), HOLD for Claude's diff review.
4. If it fails again in any way: HOLD at once with the evidence; no further run.

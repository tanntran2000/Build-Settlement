# Fix-1 round 2 ledger

Authority: owner lifted the HOLD with “Cho sửa test, làm tiếp”, relayed at `bf16c31b`. Binding plan `879492f0df7311ec79004e39db32e6c4dbcd78a6`, clarifications 19–23. The historical HOLD report, patch, logs and manifest remain unchanged.

1. Applied the exact approved two-card fixture correction: purse 0 before End Week; robbery-null assertion after Next Week; then purse 30000. All other lines retained. The two-card test passed on starting product head `6db86a58f17e957ee232d9e853ecbe010f449081`.
2. RED: `r2-red.txt`, exit 1, 221 tests / 172 passed / 49 expected failures. Core limitCases 22, persistence limitCases 22, reserved v21 identity 3, catalog pin/completeness 2. Commit `d9412dd945f44bf74af14e6ffbcf0986376e3d39`.
3. GREEN: shared `hasWanderLogProof` called after structural checks in both the session guard and detached rows; approved `bonusCap` read at both sites; reserved identity scan on the cloned v21 snapshot. No command refusal/text or weekly-step changes. `r2-green-focused.txt`: 221/221, exit 0. `r2-typecheck.txt`: exit 0, Svelte 0 errors/warnings. Commit `3ffe95ff7a89430a49a8ae37afc4b997b6af9800`.
4. Probe protocol: each supplied file runs once, unchanged, in its own independent Vitest invocation with maxWorkers=4. Fuzz: first=1, 60000 ms. Court: seeds 1–40, 104 weeks, chaos mode, chaos=0.35. Both start together; no rerun. The protocol and input SHA256 hashes are in `probe-protocol.json`.

Implementation reading: only the log whose week equals the open city week supplies current-week outing/intimacy evidence. Historical mismatched log weeks remain accepted when no wandering evidence requires otherwise, as clarification 23 explicitly directs. No global clock-equality guard was added.

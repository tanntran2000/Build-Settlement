# P6-C C2 on TUF: HOLD log (relay Claude on TUF)

Builder thread "P6-C C2" `mcp:eb4566d7-d86a-4233-a1fd-fee57ace4859`. Packets attached: `holds/`.

| # | Packet | Cause | Code state | Released |
|---|---|---|---|---|
| 1 | HOLD.md | `node -e` quotes stripped by PowerShell (preflight) | nothing applied | by relay (standing approval); byte integrity of the 3 files confirmed by relay against blobs at 8fd7edc1 |
| 2 | HOLD-resumed.md | same kind: `run.cjs` passed quoted patch path through `cmd /c`, `git apply` exit 128 | branch at c19d4a18, npm ci ok, nothing applied | by Tân, verbatim "Cho T3 làm tiếp C2" relayed by the Orchestrator: helper rewritten to spawnSync argv, shell:false |
| 3 | HOLD-search.md | new kind: optional read-only `rg` with an unexpanded `setup*` path, os error 123 | see below | by relay (standing approval), 05:2xZ: drop extra diagnostics, rerun gates 1-7 at exact head |

State at HOLD 3, verified by the relay with git:
- tests commit 7a76134f, tree 910d04ead3f8902d0cc96ee56c6e5752aac5e0ed (exact)
- product HEAD 531be7584f855c38418598f672630e1fe44fcd92, tree 709d595c5b3f08ce76ab44be87d27d1b1488d754 (exact)
- RED six files: 44 failed / 248 passed (292). Focused GREEN 292/292.
- Gates 1-5 exit 0 (diff check, lint, typecheck, architecture, architecture tests 154). Gate 6 interrupted by the Builder at HOLD, result unknown; gate 7 not run.
- Not pushed yet; no timing yet. Worktree p6c-c1 clean on feat/p6c-c2.

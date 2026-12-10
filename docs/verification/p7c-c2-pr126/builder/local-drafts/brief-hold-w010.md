P7-C C2 Builder: release of the C2.2 HOLD on W010 ("attention outcomes and departed history have explicit meaning").

Claude's finding: the loop reads `r.report!.requests` for every case. In the `['training','done',15]` case no interaction row is written (training stays out of `interactions`, Correction 1 item 5) and there are no requests or expiries, so the report is omitted, as W032 requires. A test defect, not product.

Owner (Tân), verbatim, 2026-12-09: "Ca training kiểm report bị bỏ (Recommended)". The option he chose reads: change only the last statement of the loop body; for the training case assert the report is undefined; every other case still asserts `requests` is `[]` exactly as before; stricter than before, nothing loosened.

1. First rename the runner's HOLD.txt to HOLD-<n>-green-week-1-released.txt (next free number), as before.
2. In packages/simulation/src/__tests__/npc-interaction-week.test.ts, W010 only: replace `expect(r.report!.requests).toStrictEqual([]);` with `if(action==='training')expect(r.report).toBe(undefined);else expect(r.report!.requests).toStrictEqual([]);`. Nothing else; keep LF. Record the new file SHA-256 (replaces 1209f363…0640 as the accepted week hash) and the one-line diff in GREEN-REPORT.md with this quote.
3. Continue C2.2 from where you stopped under new labels: the week file, then simple, character-life-command and npc-life-week files, `npm test`, typecheck, `commit:c2-2`, status, log, report, HOLD. Same rules: any other failure after two fix attempts, any other RED change, or any new timeout is a HOLD.

P7-D D4 Builder: fix round 2 under Correction 34 (test time limit only).

Astra round 2 at 85b049f: VERDICT PASS (astra-review/astra-round2.md, SHA-256 00dec66db660ec982ec649b85c349d246c2f67af92b6d1d5a53113d45808ce57). Claude Tester gates at 85b049f (claude-tester/claude-gates-85b049f.txt, SHA-256 5fd09dbc582d9c8ee21a65e8d530544f9cba015d65cf5878e9b11d5254ab8855): gates 1–5, 7 exit 0, smoke 554/554; gate 6 exit 1, 4,089/4,090 — V035 (packages/ui/src/__tests__/npc-bonds-view.test.ts:295) timed out at 5,372 ms vs the 5,000 ms default under full-suite load (1,003 ms alone; re-run 4,090/4,090, claude-tester/claude-gate6-rerun-85b049f.txt).

Binding plan: C:/Users/Admin/.t3/local-drafts/p7d-prD4/binding-plan-e81c259.md (SHA-256 5179c55293371844a6743121398337d823c858de345c997385fbb626e29bcf47), Correction 34. Owner (Tân), verbatim, 2026-12-14: "Give V035 a 20 s limit, C34 (Recommended)".

Same runner and config; new labels with suffix -f2. No sed or native text pipes. Never edit any file while the smoke runs.

1. In npc-bonds-view.test.ts only, give V035's `it(...)` an explicit `20_000` timeout as its last argument (the repo pattern, e.g. packages/simulation/src/__tests__/catalog-golden.test.ts:13). Nothing else in the file changes. Record the new SHA-256 and the one-line diff.
2. RUN run:f2-view -- npx vitest run packages/ui/src/__tests__/npc-bonds-view.test.ts   (36 pass)
3. `commit:d4-f2` with message `test(ui): give the npc bonds import round trip a 20 s limit`, body with C34 and the owner quote. Then RUN quiet:d4-f2 ; RUN gates:d4-f2 ; RUN run:f2-size-head -- npx playwright test tests/e2e/first-download.spec.ts --reporter=list,json (expect 198,816 B unchanged; ≥200,000 B is a HOLD) ; RUN smoke:d4-f2 ; RUN push:d4-f2 d4-f2 d4-f2. Normal fast-forward push from 85b049f.
4. After the smoke, FIX2-REPORT.md in delivery/: the diff, the new test-file SHA-256, byte check of that blob from git (`git cat-file blob`), phases with exits, unit/architecture/smoke totals, first-download bytes, pushed remote head and tree.

Do not open the PR. Leave no preview server running. Reply with model and effort, the phase table, totals and the pushed remote head (or the HOLD).

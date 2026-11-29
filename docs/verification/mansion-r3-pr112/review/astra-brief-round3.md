MANSION R3 Astra 6.2 round 3. Same review rules as rounds 1–2: review only, no edits, commits, pushes, GitHub comments or merges; no full smoke, no servers, no paired perf runs. Claude Tester is running gates 1–7 and the full smoke in this worktree now, so ports 4173/4174 are busy: no Playwright runs. Single vitest files are allowed for proof.

Target: feat/mansion-needs head 238712456afa98c4cb9aff5925f264162e59ca58, tree 2809ad0ecab5d01de194ce1ee618cc97c5558f07. One fix commit on your round-2 head eda80e7: 2387124 fix(ui): use weekly targets for zero-stress-penalty forecasts (2 files, +36/−2: packages/ui/src/society-view.ts and packages/ui/src/__tests__/mansion-order-forecast.test.ts). Worktree (read only) as before; confirm HEAD and tree first.

Owner (Tân), verbatim, after your round 2: "Sửa theo A". This was R3's last fix round under AGENTS.md §4.

Binding plan, now correction 18: C:/Users/Admin/.t3/local-drafts/mansion-r3/binding-plan-90b9d6b.md (SHA-256 16132239ca2133a2a22c23c49ca7865be548ece2acb28633fb21fcb308bbc7d1). Correction 18 item 1 is the owner's choice for your round-2 P2: the Character Life Planning forecast uses the same weekly target inputs as End Week (law terms included), with the closing-week grace test and target offset, at every stress value; on law saves the zero-penalty value now shows the true target (replacing correction 16 item 3's stress-40 control for those saves); the seed-42 no-law control and the city-only forecast keep their values. Item 3 asked only for a report on the city-only forecast; the Builder reports it has the same pre-existing omission (Curfew city: forecast 10 / 0 / 50 vs End Week 20 / 0 / 50). That is out of R3 scope and goes to the playtest risk register; do not count it as an R3 finding unless R3 made it worse.

Builder evidence: C:/Users/Admin/.t3/local-drafts/mansion-r3/delivery/fix-r2/ (README, curfew-probe-exact-head.txt, gate log exact-head-gates-first.txt, SHA256SUMS.txt 14 files). Builder reports gates 1–7 exit 0 (154 architecture, 3,618 unit in 169 files), CI=1 smoke 459/459. Claude Tester is re-running gates and smoke independently.

Check:
1. Your round-2 P2 is closed at 2387124: rerun your Curfew reproduction (opening stress 40, 45, 46, 100; Planning vs End Week dispatched on the same imported state) and confirm Planning equals End Week at every value, with no jump at the zero/non-zero boundary; seed-42 no-law control (10 / 0 / 40 at 40, 0 / 0 / 30 at 100 after grace) and city-only values unchanged.
2. The new test uses exact assertions and fails on eda80e7.
3. No regression in areas you passed in rounds 1–2 (F1, F2, F4, scope, approved bytes, 121 persistence pins, golden generator/timeouts/mutation guard, needs and Order math, report, roles, Wife save, calibration bytes, UI/copy, LAW-02/03/04); End Week code unchanged since eda80e7.
4. No new partial matcher, loosened assertion, skip or timeout; every change in eda80e7..2387124 is inside the R3 allowlist and correction 18.
5. Evidence matches (head, tree, totals, SHA256SUMS).

Output: C:/Users/Admin/.t3/local-drafts/mansion-r3/astra-review/astra-round3.md (UTF-8, no ? in place of non-ASCII): head and tree checked, closure table, new findings P0–P3 with file:line and why, final line VERDICT: PASS or VERDICT: FAIL (PASS = no P0–P2). Reply with a short summary: verdict, counts, path.

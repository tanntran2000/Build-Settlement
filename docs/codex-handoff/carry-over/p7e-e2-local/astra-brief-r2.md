Independent review round 2: P7-E E2a, PR #142 (https://github.com/tanntran2000/Build-Settlement/pull/142). Read-only review: do not edit, commit, push, install or run builds. You may read files and run `git diff`, `git show`, `gh pr view`.

Head c193d314f9c03c854d1d1f10d9296b952f863578, tree 274795d22491d62886f135b426f5f7fa67074b8e. Base main e762c9d0ca3025347f17b38caba02ae9addec0d8. Four commits, 18 files, about +1205/-12. New since round 1 (head 1018fdf): commit c193d314 only (`git diff 1018fdf c193d314`).

Round 1 (your earlier thread mcp:b74c21c1-aa8a-494d-bc0c-2ad6d8c5d3ee) returned FAIL with 4 P2 + 1 P3. Binding fixes: plan docs/superpowers/plans/2026-12-17-p7e-ntr-route.md on origin/docs/p7-npc-design at 77594aa, correction C14 (738b17a) and its scope note (77594aa):
1. Route gate closing mid-week clears planned/choice before validation (household-week.ts).
2. Two-pass resolve-then-plan (spec §12).
3. Skip-only absence predicate on draw 1 of `ntr-skip:<workWeek>:<npcId>`: Corrupted 25 %, let-go 35 %; mirrored into planned.absent.
4. Planned part must match kind; v18 load recovery drops an incompatible plan (narrow recovery on the decoded copy before strict validation, persistence/src/character-life-save.ts).
5. Legacy RNG pinned to e762c9d values.
Scope: 18 paths = the 14 from round 1 + household-week.ts, core/src/ntr/invariants.ts, persistence/src/character-life-save.ts, new test npc-ntr-c14.test.ts.

Owner decisions (Tân), verbatim:
- "Duyệt cả 5 theo A (Recommended)" (C11)
- "Sửa ở đầu E2, E1 gửi merge (Recommended)" (C10)
- "Thêm file 14, sửa 2 kỳ vọng (Recommended)" (C13)
- "Sửa cả 5, Astra lần 2 (Recommended)" (C14: fix all 5 round-1 findings)
- "Tắt game, chạy lần 3 (Recommended)" and "Chạy riêng 5 lần (Recommended)" (process only: quiet rerun; 5 isolated guard-bot runs after one gate-6 timeout, all passed)

Orchestrator-released fixture change (no owner decision needed; check it): npc-ntr-week.test.ts lines 49 and 51 add 'skip' to the mock helper key type and prefix array only, keeping the [0.999999] fallback; no assertion changed.

Builder results at c193d314: targeted 213/213, unit 4,528, smoke 554/554, size 206,399 B gzip (+2,929 vs base), End Week timing 32/44 ms medians with 100 NPCs.

Check:
1. Each round-1 finding is truly fixed, with a test that fails without the fix (not vacuous).
2. No-route contract still byte-identical to main (whole result, oracle untouched since round 1).
3. Determinism: the new skip draw uses exactly the approved stream/salt/position; no new salt, save key or catalog field beyond C14.
4. v18 load recovery is narrow: drops only an incompatible plan, never other data; invalid saves still fail strict validation (LAW-06).
5. Scope: nothing outside the 18 paths; no dependency, .github, timeout or CI change; nothing from E2b leaking in.

Report findings as P1/P2/P3, each with file:line and a fix. End with a verdict line: PASS or FAIL.

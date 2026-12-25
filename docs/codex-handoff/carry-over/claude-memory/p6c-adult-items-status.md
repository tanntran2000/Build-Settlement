---
name: p6c-adult-items-status
description: P6-C (adult items, underwear, potions, books) frame, spec and plan status; owner decisions of 2026-12-23/24
metadata:
  type: project
---
Frame approved by Tân 2026-12-24, verbatim "Duyệt khung và 11 hướng"; spec v0.1 G1 approved, verbatim "Duyệt spec P6-C". Notes with all his words, spec and plan are on `docs/p7-npc-design`:
- `docs/superpowers/specs/2026-12-23-p6c-adult-items-notes.md`
- `docs/superpowers/specs/2026-12-24-p6c-adult-items-design.md`
- `docs/superpowers/plans/2026-12-24-p6c-adult-items.md` (four PRs C1 to C4, ruleset 20). Approved 2026-12-24, verbatim "Duyệt plan, làm C1"; Correction 1: recipe rows move to C3, the shelf redraws weekly from C1.

C1 was drafted in the cloud and sent to the T3 Builder on 2026-12-24: brief `carry-over/briefs/p6c-c1-tuf.md`, branch `feat/p6c-c1`. Steel rows and the C3 recipe rows are not in it.

Later, not in P6-C: NPCs who buy and use items by themselves (needs an allowance).

**How to apply:** A PR over about 1,500 changed lines without fixtures goes back to him before it is opened. Next free review task: TASK-40.

**C1 is PR #160**, head `6250e515`. Tân: "Giữ một PR C1" and "Duyệt thêm 2 file" (`npc-body-week.ts`, `world/npc.ts`), both 2026-12-24. TASK-37 FAIL, fix-2, TASK-38 FAIL on an older gap, TASK-39 PASS; gates, smoke 635 and CI green. Evidence `docs/verification/p6c-c1-pr160/`. It waits for G5; then G6 and C2. In C2 measure End Week with 100 NPCs who wear 14 pieces (limit 50 ms). Later small task: the standalone `executeWorldNpcCityCommand` End Week leaves ended values on NPCs (tests only call it).

**C1 is closed:** merged 2026-12-24 as `c19d4a18`, G6 PASS (tracker on `docs/codex-orchestrator-handoff`, `359d7653`).

**C2** (weekly rules) was drafted in the cloud and sent to the T3 Builder on 2026-12-24: brief `carry-over/briefs/p6c-c2-tuf.md`, patches `carry-over/p6c-c2-local/`, branch `feat/p6c-c2`, plan Correction 3. Tân: "Duyệt thêm 1 file" (`household-week.ts`). Next for the Orchestrator: Tester pass, the usual 500-seed bot run, PR, TASK-40 in a new Codex thread. For C3: decide how to store which book she read (`bookWeek` alone does not say it was the Lust Book); the Dark-only boredom cost is 8.1 points.

**C2 is closed:** PR #161, merged 2026-12-24 as `560dc753` (head `3eaeeb2c`, same tree), TASK-40 FAIL, TASK-41 PASS, main CI green (unit 5,577, smoke 635), G6 PASS on `docs/codex-orchestrator-handoff`.

**C3** (speed-up, shop, potions, books, condoms, 26 recipe rows) was drafted in the cloud and sent to the T3 Builder on 2026-12-24: brief `carry-over/briefs/p6c-c3-tuf.md`, patches `carry-over/p6c-c3-local/`, branch `feat/p6c-c3`, plan Correction 5. Tân: "Duyệt file và test C3" (three extra product files, twelve existing test files). Next for the Orchestrator: Tester pass, 500 bot seeds at the exact final head, PR, TASK-42 in a new Codex thread.

**C3 is closed:** PR #162, merged 2026-12-25 as `c2611a75` (head `2acd4b30`, same tree) after "Để dot merge". TASK-42, 43 and 44 FAIL, TASK-45 PASS. Main CI green (unit 5,714, smoke 635). G6 PASS on `docs/codex-orchestrator-handoff`, `af9f92af`.

**C4** (screens) was handed to the T3 Builder on 2026-12-25, thread "P6-C C4", branch `feat/p6c-c4` from `c2611a75`: briefs `carry-over/briefs/p6c-c4-tuf.md` (part 1) and `p6c-c4-part2-tuf.md` (part 2), patches `carry-over/p6c-c4-local/`, plan Correction 10. Tân: "Duyệt thêm 1 file", "Duyệt thêm 4 file", "Duyệt sửa 9 file test". He wants code work to go to Codex in T3 early: "sao ko đưa cho đoạn Chat T3 claude trên TUF để giao cho Codex trong T3???" Next for the Orchestrator: Tester pass with the full smoke, read every text, PR, TASK-46 in a new Codex thread, evidence, G5. Record each approval in the plan **before** sending a brief; TUF checks it there.

**C4 is closed, and P6-C with it:** PR #163, merged 2026-12-25 as `49a29409` (head `d3641ba2`, same tree) after "Để dot merge". TASK-46 and 47 FAIL, TASK-48 PASS. Main CI green (unit 5,735, smoke 668). G6 PASS on `docs/codex-orchestrator-handoff`. Next: the End Week speed PR, plan `docs/superpowers/plans/2026-12-25-end-week-speed.md` at `3b55577e` on `docs/p7-npc-design`, which waits for Tân's approval; then lipstick L1 to L3.

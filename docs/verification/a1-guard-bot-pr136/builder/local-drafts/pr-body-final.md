## A1 guard bot

A seeded, test-only bot that plays Haven through real commands and checks game invariants after every step.

- **Spec:** `docs/superpowers/specs/2026-12-15-a1-guard-bot-design.md` (`docs/a1-guard-bot` @ 242f3d3).
- **Plan:** `docs/superpowers/plans/2026-12-15-a1-guard-bot.md`, Corrections 1–8, latest C8 @ b4e3542.
- **Evidence:** [`docs/verification/a1-guard-bot-pr136/`](https://github.com/tanntran2000/Build-Settlement/tree/docs/a1-guard-bot/docs/verification/a1-guard-bot-pr136) on `docs/a1-guard-bot` (d92c6b7).

**Changes (8 files, +1,981/−0, test code plus two re-exports):**
- The bot and its checks:
  - `packages/simulation/src/__tests__/guard-bot/{types,commands,properties,run}.ts`: the bot, invariant checks (P1–P6, headcount), replay, fixed set and deep mode.
  - `guard-bot.test.ts`.
  - `guard-bot-self.test.ts`: byte-frozen since Step 0, 17/17.
  - `guard-bot-fixes.test.ts`: 17 tests, one per Astra fix.
- `packages/core/src/index.ts`: re-exports `deepFreeze` and `createSeededRandom` (Correction 2). No product behaviour change.

**Results at head d642dda (tree 6b302e0):**
- **Claude Tester:** gates 1–7 exit 0 (architecture 154/154, unit 4,131/4,131 across 201 files), and `CI=1` smoke 554/554.
- **Builder:** gates 1–7 exit 0, and the fixed-set standalone median is 20.60 s (budget 30 s).
- **Smoke reruns.** The full smoke failed 553/1 twice, at 9482eab and at d642dda. Both times it was the same Start-screen `Import checkpoint` timeout, on heads with no UI change. Each time the owner approved one full rerun, and both reruns passed 554/554. Targeted repeats passed 18/18 and 15/15. Logged as playtest risk R-040.
- **500-seed run, at 9482eab, bot behaviour unchanged since.**
  - Seeds 1000–1499 × both difficulties × 104 weeks: 1,000 runs, 1,103,092 commands, 474,544 accepted, **no game failure**.
  - Coverage: 48/48 command types tried, 47 accepted at least once.
  - **Never accepted:** `BUILD_DEEP_SHAFT`, 0 builds in 10,253 attempts. Refusals: 7,977 RESEARCH_REQUIRED, 436 not enough resources, 185 not a mine, and other ordinary refusals.
  - In the 50-seed runs, `PLACE_CRAFT_ORDER` and `CANCEL_CRAFT_ORDER` were also never accepted, and the owner accepted 45/48 on that basis (C5). The 500-seed run then accepted them 17 and 9 times.
  - Logged as playtest risk R-039.
- **Deep runs after the fixes:** 50 seeds × 104 weeks at f9f086a and at bcf31a7, no failure. None at d642dda, which changes only the stall check (C8).

**Independent review (Astra):**
- r1 FAIL at 9482eab, fixed in C6.
- r2 FAIL at f9f086a, fixed in C7.
- r3 FAIL at bcf31a7, one P2 on R2, fixed in C8.
- **r4 PASS** at d642dda: R2b only, no findings. Reports are in the evidence folder.
- **Claude's clarification of C7 item 1** (a brief error, recorded in C8): a version-2 P4 fixture keeps both historical tapes and their hashes as evidence. Its replay verdict regenerates two runs from the recorded seed, difficulty and checkpoint. Plain and version-1 replay still dispatch recorded commands exactly.

**Required CI:** `quality-gate` run 49696842718 at d642dda fails only at npm audit. The cause is GHSA-rfgr-cjwv-66j6 (`semver` 7.8.5, dev-only), published 2026-12-15T21:16Z, after the green run 49594043363 at bcf31a7. The owner opened DEPS-04 (a lockfile-only PR). After it merges, `quality-gate` is re-run on this head.

**Owner decisions (Tân, verbatim):**
- Proposal: "Duyệt cả 4 theo đề xuất, làm bot sau P7-D"; "Viết spec A1 đi"
- Spec: "Duyệt spec A1 (Recommended)"; bugs: "C: Sửa hết lỗi trong A1"
- Plan: "Duyệt plan, giao Step 0 (Recommended)"; Step 0: "Duyệt cả 6 theo đề xuất (Recommended)"
- C2: "Mở 2 hàm ra, làm tiếp (Recommended)"; C3: "Thu nhỏ bộ cố định (Recommended)"
- C4: "Dạy bot 5 cách, chạy lại (Recommended)"; C5: "Chấp nhận 45/48, đi tiếp (Recommended)"
- 500 seeds: "Giữ nguyên, chạy tiếp đi"
- Smoke rerun at 9482eab: "Chạy lại smoke 1 lần, pass thì push (Recommended)"
- C6: "Sửa cả 6"; C7: "Sửa cả 4, Astra lần 3 (Recommended)"; C8: "Sửa nhỏ R2, Astra xem lại riêng R2 (Recommended)"
- Smoke rerun at d642dda: "Chạy riêng test 5 lần, rồi chạy lại smoke 1 lần (Recommended)"
- CI audit: "Mở DEPS-04 nhỏ: chỉ nâng semver lên 7.8.6 trong lockfile (Recommended)"

🤖 Generated with [Claude Code](https://claude.com/claude-code)

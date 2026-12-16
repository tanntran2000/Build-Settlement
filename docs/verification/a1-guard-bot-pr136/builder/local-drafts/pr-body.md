## A1 guard bot

A seeded, test-only bot that plays Haven through real commands and checks game invariants after every step. Spec `docs/superpowers/specs/2026-12-15-a1-guard-bot-design.md` (docs/a1-guard-bot @ 242f3d3); plan `docs/superpowers/plans/2026-12-15-a1-guard-bot.md` (latest correction C5 @ 764f4c7).

**Changes (7 files, test code plus two re-exports):**
- `packages/simulation/src/__tests__/guard-bot*.ts` and `guard-bot/{commands,properties,run,types}.ts`: bot, invariant checks, fixed set and deep mode.
- `packages/core/src/index.ts`: re-exports `deepFreeze` and `createSeededRandom` (Correction 2). No product behaviour change.

**Results at head 9482eab (tree d3ce0b9):**
- Self-tests 17/17. Fixed set (seeds 1–2 × normal/easy × 12 weeks) standalone median 13.10 s (budget 30 s).
- Deep run, 500 seeds (1000–1499) × both difficulties × 104 weeks: 1,000 runs, 1,103,092 commands, 474,544 accepted, **no game failure**.
- Coverage: 48/48 command types tried, 47 accepted at least once.
- **Never accepted:** `BUILD_DEEP_SHAFT`: 0 builds in 10,253 attempts. 7,977 refusals were RESEARCH_REQUIRED. Some runs did finish Deep Mining and were then refused for other reasons: 436 for not enough resources, 185 for not being on a mine. In the 50-seed runs, `PLACE_CRAFT_ORDER` and `CANCEL_CRAFT_ORDER` were also never accepted. The owner accepted 45/48 on that basis (C5). The 500-seed run then accepted them 17 and 9 times. No generator change followed. The PLAYTEST-RISK-REGISTER gets an entry in the evidence commit.
- Builder gates 1–7 pass. Smoke first run 553/1: a 390px `workforce-draft-error` case timed out on the Start screen under load. The rerun passed 554/0.

**Owner decisions (Tân, verbatim, 2026-12-15):**
- Spec: "Duyệt spec A1 (Recommended)"; bugs: "C: Sửa hết lỗi trong A1"
- Plan: "Duyệt plan, giao Step 0 (Recommended)"; Step 0: "Duyệt cả 6 theo đề xuất (Recommended)"
- C2: "Mở 2 hàm ra, làm tiếp (Recommended)"; C3: "Thu nhỏ bộ cố định (Recommended)"
- C4: "Dạy bot 5 cách, chạy lại (Recommended)"; C5: "Chấp nhận 45/48, đi tiếp (Recommended)"
- Smoke rerun: "Chạy lại smoke 1 lần, pass thì push (Recommended)"

**Status:** Astra round 1 FAIL (two P1, four P2, all in bot code). Owner (Tân), verbatim: "Sửa cả 6". Fixes follow plan Correction 6 (docs/a1-guard-bot @ 7ec80fa). This PR head will change.

Evidence: `docs/verification/a1-guard-bot-pr<N>/` on docs/a1-guard-bot (added after Tester and Astra review).

🤖 Generated with [Claude Code](https://claude.com/claude-code)


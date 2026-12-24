# P6-C C2 (weekly rules of worn items) — PR #161 verification evidence

- **PR:** https://github.com/tanntran2000/Build-Settlement/pull/161 (`feat/p6c-c2` → `main`)
- **Tested head:** `3eaeeb2c00ff1d59b58deb992463769be1ec538e`
- **Tested tree:** `163e55926a16de267816da47984427733f65e896`
- **Base:** `main` `c19d4a1889cac0bcc6ce1a8e4c21889c3ec77004`, tree `c9975d0874be9349ab0720d5241069e3dddad7e5` (P6-C C1 #160 merged). The PR is 0 behind and 4 ahead.
- **Scope:** 17 files; ten product paths +154 / −25, seven test files +393 / −1. No dependency, ruleset, command or state key change.
- **Plan:** `docs/superpowers/plans/2026-12-24-p6c-adult-items.md`, PR C2 with Corrections 3 and 4.
- **Tester:** Claude (Orchestrator + Tester, cloud). Auxiliary worktree `/home/user/haven-c15`, detached at the head, clean before and after.
- **Builder:** gpt-6.1-sol xhigh on the TUF PC.
- **Date:** 2026-12-24
- **Disclosure:** Claude wrote the product code and the tests, fix-1 included. The Builder checked the patches against the plan, ran RED, GREEN and the gates, and committed them. The Codex Cloud review is the independent check.

## Results at the tested head `3eaeeb2c`

| Check | Result | Source |
|---|---|---|
| 1. `git diff --check origin/main...HEAD` | exit 0 | `tester/gates-1-7-3eaeeb2c.txt` |
| 2. `npm run lint` | exit 0 | same |
| 3. `npm run typecheck` | exit 0 | same |
| 4. `npm run check:architecture` | exit 0 | same |
| 5. `npm run test:architecture` | exit 0 | same |
| 6. `npm test` | exit 0, 5,577 / 5,577 tests in 236 files | same |
| 7. `npm run build` | exit 0 | same |
| Full `CI=1` smoke (cloud container) | exit 0, 635 / 635, no retry, 7.9m | `tester/cloud-smoke-3eaeeb2c.txt` |
| Required CI (Quality Gate CI) | success, run 51532596157: unit 5,577 / 5,577, smoke 635 / 635 | `ci-quality-gate-51532596157.txt` |
| claude-review check | success at this head, run 51532596342, no issues found | GitHub Actions |
| Builder gates 1–7 (TUF) | 7 / 7, unit 5,577 / 5,577 | `builder/fix-1/README.md`, `builder/fix-1/gate-*.txt` |

How the cloud smoke differs from the repo config: a Chromium override (`tester/pw-cloud.config.ts`) and `--workers=4`. The regression bundle is built first, as `pretest:smoke` does. The required CI runs the repo config.

Tester UTC window: 2026-12-24T07:06:35Z (gate 1) → 07:17:08Z (smoke end). No gate and no test was re-run at this head.

## Results at the earlier head `531be758`

| Check | Result | Source |
|---|---|---|
| Tester gates 1–7 and full cloud smoke | 7 / 7, unit 5,576; 635 / 635 | `tester/gates-1-7-531be758.txt`, `tester/cloud-smoke-531be758.txt` |
| Builder gates 1–7 (TUF) | 7 / 7, unit 5,576 | `builder/README.md`, `builder/gate-*-r2.txt` |
| Required CI | success, run 51520940454 | GitHub Actions |

## Measurements

**End Week with 100 NPCs** (200 samples a run, median ms, limit 50 ms). Script and raw data: `tester/end-week-timing/`, `builder/timing-*.json`, `builder/fix-1/timing-*.json`.

| Where and what | Ordinary | All horny and neglected | 14 pieces worn |
|---|---|---|---|
| **TUF, `3eaeeb2c`, runs 1 / 2** | 31.5 / 31.5 | 32.3 / 32.1 | 44.3 / 46.6 |
| **Cloud, `3eaeeb2c`, runs 1 / 2** | 30.9 / 30.1 | 31.3 / 30.4 | 48.4 / 47.1 |
| TUF, `531be758`, runs 1 / 2 | 30.7 / 30.7 | 31.8 / 31.7 | 43.8 / 44.9 |
| Cloud, `531be758`, runs 1 / 2 | 37.5 / 35.6 | 41.8 / 33.2 | **57.7 / 52.7** |
| Cloud, `531be758`, runs 3 / 4 | 33.5 / 28.7 | 32.8 / 28.8 | **50.9** / 45.3 |
| Cloud, `531be758`, runs 5 / 6 | 31.7 / 29.9 | 30.8 / 31.6 | 41.9 / 49.7 |
| Cloud, `main`, same window as runs 5 / 6 | 30.3 / 29.5 | 30.6 / 30.6 | 41.9 / 43.9 |

At the tested head the limit is met in all four runs, by a small margin. At the earlier head the 14-piece case was above it in three of six cloud runs. The shared cloud machine changes its speed between windows. No play can reach this case before C3. The owner decided to keep C2 as it is and to start C3 with a speed-up (plan, Correction 4).

An earlier `main` figure (51.9 and 44.7 ms, quoted in the plan and in TASK-40) came from a scratch copy whose product source equals `main` but whose development dependencies were those of PR #147. It is replaced by the clean checkout above.

| Other measurement | Result | Bound | Raw data |
|---|---|---|---|
| Guard bot at `3eaeeb2c`, 500 seeds (1000–1499) × 2 difficulties, 104 weeks | 1,000 runs, 1,124,970 commands, 0 failures | 0 | `tester/guard-bot/3eaeeb2c/` |
| Guard bot at `3eaeeb2c` with pieces given to NPCs every week, same seeds, 39 weeks, boredom on for every second seed | 1,000 runs, 486,260 commands, 0 failures | 0 | `tester/gear-stress/3eaeeb2c/` |
| Both bots at `531be758`, same seeds | the same totals, 0 failures | 0 | `tester/guard-bot/summary-*.json`, `tester/gear-stress/[0-3].txt` |
| NPC-weeks without work, 20 posted NPCs, 10 seeds, 60 weeks | as shipped 60.4 %, boredom on 63.0 % (+2.6 points) | +5 points | `tester/balance-3eaeeb2c.txt`, the same as at `531be758` |
| The same with all 20 Dark | 58.9 % and 67.0 % (+8.1 points) | none in the plan; told to the owner | same |
| First download (cloud build) | 226,370 B gzip | 250,000 B | sum of the `gzip -c` sizes of the built HTML, JS and CSS |

**Bots at the exact head.** Both long runs were first made on the cloud draft with the tree of `531be758`. After fix-1 only a short run (56 games) followed. A question before G5 asked for the long runs at the new head; both ran there from 2026-12-24T08:02:48Z to 08:57:41Z, in a clean worktree at `3eaeeb2c`. The equal command totals are expected: fix-1 changes one storage week, a limit that no run reaches, and how often a list is built. The gear bot puts a temporary test file (`tester/gear-stress/gear-stress.test.ts.txt`) into the worktree for the run; it was removed afterwards.

## Run history

- **RED and GREEN (TUF).** 44 failed, 248 passed in six files on the tests-only tree `910d04ea`; GREEN 292 / 292.
- **Fix-1 (TUF).** 3 failed, 290 passed on the tests-only tree `1b38c254`; GREEN 293 / 293. The Builder waited for the owner's approval of the changed expected value in C2_W08.
- **Three HOLDs before the first push,** all in helper commands of the Builder, none in code: a `node -e` quotation, a quoted patch path (AGENTS §4, released by the owner), an unexpanded wildcard in an optional search. Gate 6 was interrupted by the third; all seven gates then ran again in order (`-r2`). See `builder/HOLD*.md`.

## Independent review

Codex Cloud, one new thread for PR #161: `6b2cb27b-db38-83ee-952b-d311c9db10bc`. Reports are on `docs/codex-handoff`.

| Round | Head | Report | Verdict |
|---|---|---|---|
| TASK-40 | `531be758` | `reports/TASK-40.md` at `1b7c0b58`, answer `reviews/TASK-40.md` | FAIL: two P2, one P3, all confirmed and fixed in fix-1 |
| TASK-41 | `3eaeeb2c` | `reports/TASK-41.md` at `7dbbb53c`, answer `reviews/TASK-41.md` | **PASS**, no new finding |

**F1, P2.** A piece she takes off with a full inventory stayed in the storage for four planning weeks instead of the three of spec §6.4. **F2, P2.** A week count at the largest exact number, possible only in a save changed by hand, blocked End Week. **F3, P3.** One list was built up to four times for each NPC.

The older line for NPCs who leave (`settleDepartingEquipment`) has the same extra week. It is a separate work package.

## Owner decisions (Tân, verbatim)

- "Duyệt khung và 11 hướng"
- "Duyệt spec P6-C"
- "Duyệt plan, làm C1"
- "Duyệt thêm 1 file" (`simulation/src/household-week.ts`)
- "Cho T3 làm tiếp C2"
- "Tăng tốc ở đầu C3"
- "Duyệt đổi test C2_W08" (the expected storage week 6 becomes 5)
- Standing approval: "Sau này nếu như ko có gì nghiêm trọng cần tôi duyệt thì bạn cứ triển khai với tác vụ kia. Kêu với tác vụ kia cũng vậy" and "Ưu tiên tự động vận hành có lỗi hoặc cần brainstorming quan trọng để tạo tính năng mới thì kêu tôi / Hoặc những lỗi nghiêm trọng cần tôi quyết định"

## Merge

G5 by dot or Tân, as a merge commit (ruleset "Protect Main"). No merge task goes to Codex Cloud.

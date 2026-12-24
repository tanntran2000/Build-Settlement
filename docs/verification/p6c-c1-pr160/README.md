# P6-C C1 (adult items, gear state, ruleset 20) — PR #160 verification evidence

- **PR:** https://github.com/tanntran2000/Build-Settlement/pull/160 (`feat/p6c-c1` → `main`)
- **Tested head:** `6250e5155c6e822dec4c1ad733cd4b60fa58f44b`
- **Tested tree:** `c9975d0874be9349ab0720d5241069e3dddad7e5`
- **Base:** `main` `e83a1512ce24fe08d85aaab5c0a4754d6d46a748`, tree `f7d81886841cc2d31be973ce89f6d6540f5b6aeb` (P7-DESC D5 #159 merged). The PR is 0 behind and 4 ahead.
- **Scope:** 101 paths, +1,445 / −282, 28 product paths (26 of the plan and the two the owner added). Without fixtures 1,428 added and 277 removed lines. New items and state, ruleset 20; no dependency change.
- **Plan:** `docs/superpowers/plans/2026-12-24-p6c-adult-items.md` at `435c6ba8`, PR C1 with Corrections 1 and 2.
- **Tester:** Claude (Orchestrator + Tester, cloud). Auxiliary worktree `/home/user/haven-c15`, detached at the head, clean before and after.
- **Builder:** gpt-6.1-sol xhigh on the TUF PC.
- **Date:** 2026-12-24
- **Disclosure:** Claude wrote the product code and the tests of C1 and of both fixes. The Builder read the patches against the plan, ran RED, GREEN and the gates, and committed them. The Codex Cloud review is the independent check.

## Results at the tested head `6250e515`

| Check | Result | Source |
|---|---|---|
| 1. `git diff --check origin/main...HEAD` | exit 0 | `tester/gates-1-7-6250e515.txt` |
| 2. `npm run lint` | exit 0 | same |
| 3. `npm run typecheck` | exit 0 | same |
| 4. `npm run check:architecture` | exit 0 | same |
| 5. `npm run test:architecture` | exit 0 | same |
| 6. `npm test` | exit 0, 5,530 / 5,530 tests in 233 files | same |
| 7. `npm run build` | exit 0 | same |
| Full `CI=1` smoke (cloud container) | exit 0, 635 / 635, no retry, 8.0m | `tester/cloud-smoke-6250e515.txt` |
| Required CI (Quality Gate CI) | success, run 51499319228: unit 5,530 / 5,530, smoke 635 / 635 | `ci-quality-gate-51499319228.txt` |
| claude-review check | success at this head, run 51499319237, no issues found | GitHub Actions |
| Builder gates 1–7 (TUF) | 7 / 7, unit 5,530 / 5,530 | `builder/fix-2/README.md`, `builder/fix-2/gate-*-fix2.txt` |

How the cloud smoke differs from the repo config: a Chromium override (`tester/pw-cloud.config.ts`) and `--workers=4`. The regression bundle is built first, as `pretest:smoke` does. The required CI runs the repo config.

Tester UTC window: 2026-12-24T03:19:58Z (gate 1 end) → 03:30:59Z (smoke end). No gate and no test was re-run at this head.

## Results at the earlier head `dc59bc2e`

| Check | Result | Source |
|---|---|---|
| Tester gates 1–7 and full cloud smoke | 7 / 7, unit 5,515; 635 / 635 | `tester/gates-1-7-dc59bc2e.txt`, `tester/cloud-smoke-dc59bc2e.txt` |
| Builder gates 1–7 and three browser files (TUF) | 7 / 7, unit 5,515; 105 / 105 | `builder/README.md`, `builder/gate-*-r2.txt`, `builder/browser-r2.txt` |
| Required CI, run 51495702070 | cancelled by the push of fix-2, not a result | GitHub Actions |

## Measurements

**End Week with 100 NPCs** (cloud, 200 samples a run, median ms; limit 50 ms). Script and raw data: `tester/end-week-timing/`.

| Scenario | `main` run 1 / 2 | `dc59bc2e` run 1 / 2 | `main` run 3 | `6250e515` run 1 / 2 |
|---|---|---|---|---|
| Ordinary | 42.0 / 40.5 | 37.4 / 42.8 | 25.8 | 27.0 / 27.0 |
| All horny and neglected | 38.7 / 42.7 | 35.5 / 40.9 | 25.4 | 27.9 / 26.6 |
| All slots worn (8 on `main`, 14 on the head) | 44.5 / 55.6 | 55.6 / 56.2 | 31.3 | 38.3 / 39.3 |

The first four columns come from one time window and the last three from a later one, in which the shared cloud machine was faster. Compare only inside a window. The case with 14 worn pieces crossed 50 ms in the slower window. No play in C1 can reach it, because nothing gives the new items yet. C2 measures it again before C3 sells them (Correction 2, point 6).

| Other measurement | Result | Bound | Raw data |
|---|---|---|---|
| First download (TUF, `6250e515`) | 225,144 B gzip (D5 220,631 B) | 250,000 B | `builder/fix-2/first-download.json` |

The 500-seed guard bot did not run: C1 changes no weekly rule that a normal game can reach. The plan runs it for C2 and C3.

## Run history

- **HOLD 1 (Step 0).** The brief listed four reasons for changed existing tests; the patch had twelve. The Orchestrator listed all twelve; no assertion was loosened.
- **HOLD 2 (gate 6 on TUF).** D306 passed its 5,000 ms limit (5,509 and 5,510 ms): a load checked the whole item list after every row. Fixed in `session-records.ts`, limit unchanged, now 962 ms. See `builder/HOLD-2.md`.
- **RED and GREEN.** C1: 428 failed, 5,049 passed on TUF. Fix-2: 14 failed, 128 passed in four files; GREEN 142 / 142.

## Independent review

Codex Cloud, one thread for PR #160: `6b2c89ba-5c44-83ee-972f-f0fd19e1e0ac`. Reports and reviews are on `docs/codex-handoff`.

| Round | Head | Report | Claude review | Verdict |
|---|---|---|---|---|
| TASK-37 | `dc59bc2e` | `reports/TASK-37.md` at `e3ea8d83` | `reviews/TASK-37.md` at `2b9efbe0` | FAIL: one P1, four P2, one P3, all with save files changed by hand. Five fixed in fix-2, one kept |
| TASK-38 | `6250e515` | `reports/TASK-38.md` at `478cdbc5` | `reviews/TASK-38.md` at `3f72f665` | FAIL: one P2, the standalone NPC-world End Week. Older than this PR and without a caller in the product |
| TASK-39 | `6250e515` | `reports/TASK-39.md` at `c20430cc` | `reviews/TASK-39.md` | **PASS**. The reviewer checked both revisions and withdrew the block |

**The P2 of TASK-38 on `main`.** Repeated in a clean checkout of `e83a1512`: the standalone `END_WEEK` returns an invalid roster for a perfume or a mark that ends this week. Outside its own file, no product code names `executeWorldNpcCityCommand`. It is a later task.

## Owner decisions (Tân, verbatim)

- "Duyệt khung và 11 hướng"
- "Duyệt spec P6-C"
- "Duyệt plan, làm C1"
- "Giữ một PR C1"
- "Duyệt thêm 2 file" (`simulation/src/npc-body-week.ts`, `core/src/world/npc.ts`)
- Standing approval: "Sau này nếu như ko có gì nghiêm trọng cần tôi duyệt thì bạn cứ triển khai với tác vụ kia. Kêu với tác vụ kia cũng vậy" and "Ưu tiên tự động vận hành có lỗi hoặc cần brainstorming quan trọng để tạo tính năng mới thì kêu tôi / Hoặc những lỗi nghiêm trọng cần tôi quyết định". These cover the load-time fix and the reviews.

## Merge

G5 by dot or Tân, as a merge commit (ruleset "Protect Main"). No merge task goes to Codex Cloud.

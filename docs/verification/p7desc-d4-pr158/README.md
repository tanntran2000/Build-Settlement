# P7-DESC D4 (ointments, perfume, surgery, sale value) — PR #158 verification evidence

- **PR:** https://github.com/tanntran2000/Build-Settlement/pull/158 (`feat/p7desc-d4` → `main`)
- **Tested head:** `ab648d3953e1cbbcf6b997746324ae85041751c6`
- **Tested tree:** `9b4c46b38304236a1f3019ef24b2f31ea28650c5`
- **Base:** `main` `238da0e74dd0e2854265969c37d5a853b8b60cd7` (P7-DESC D3 #157 merged). The PR is 0 behind and 2 ahead.
- **Scope:** 25 paths, +579 / −33, 10 product paths. New commands `BUY_CARE`, `APPLY_CARE`, `SURGERY`. No save key, ruleset or dependency change.
- **Plan:** `docs/superpowers/plans/2026-12-22-p7desc-body-outfits.md` at `77d30abb`, Tasks D4.1 and D4.2 with Corrections 4, 5.1 and 6.
- **Tester:** Claude (Orchestrator + Tester, cloud). Auxiliary worktree `/home/user/haven-c15`, detached at the head, clean before and after.
- **Builder:** gpt-6.1-sol xhigh on the TUF PC, shared runner.
- **Date:** 2026-12-23
- **Disclosure:** Claude wrote the product code **and** the tests of D4 and of fix-1. The Builder checked them against the plan, left the product code unchanged, repaired one test fixture (D4_S07) and added three tests. The Codex Cloud review is the independent check.

## Results at the tested head `ab648d39`

| Check | Result | Source |
|---|---|---|
| 1. `git diff --check origin/main...HEAD` | exit 0 | `tester/gates-1-7-ab648d39.txt` |
| 2. `npm run lint` | exit 0 | same |
| 3. `npm run typecheck` | exit 0 | same |
| 4. `npm run check:architecture` | exit 0 | same |
| 5. `npm run test:architecture` | exit 0 | same |
| 6. `npm test` | exit 0, 5,363 / 5,363 tests in 228 files | same |
| 7. `npm run build` | exit 0 | same |
| Full `CI=1` smoke (cloud container) | exit 0, 615 / 615, no retry, 8.8m | `tester/cloud-smoke-ab648d39.txt` |
| Required CI (Quality Gate CI) | success, run 51246596939: unit 5,363 / 5,363, smoke 615 / 615 | `ci-quality-gate-51246596939.txt` |
| claude-review check | success at this head | GitHub Actions run 51246596885 |
| Guard bot, 500 seeds (1000 to 1499), 104 weeks, both difficulties | 1,000 runs, 1,133,595 steps, **0 failures** in P1 to P6, four parts, all exit 0; `BUY_CARE` accepted 2,439 of 13,628, `APPLY_CARE` 279 of 9,845 | `tester/guard-bot-ab648d39/` |
| Random play with Hospitals and scarce Herbs | 120 plays, 44,856 steps, 0 failures | `tester/surgery-herbs-probe/` |
| Builder gates 1–7 (TUF) | 7 / 7, unit 5,363 / 5,363 | `builder/fix-1/GATES.txt` |

How the cloud smoke differs from the repo config: a Chromium override (`tester/pw-cloud.config.ts`) and `--workers=3` to shorten the run. The regression bundle is built first, as `pretest:smoke` does. The required CI runs the repo config.

Tester UTC windows: gates 2026-12-23T04:45:08Z → 04:47:20Z; smoke 2026-12-23T04:47:20Z → 04:56:11Z. No gate was re-run at this head.

The guard bot and the Herbs probe ran before the commit was pushed or checked out, on a worktree with exactly the content of tree `9b4c46b3` (`git diff` against the head was empty afterwards, before any change).

**Why a separate probe.** The guard bot tried 9,428 operations in 500 seeds and none was accepted: a staffed Hospital, Herbs, Money and a worn part rarely meet in random play. The probe starts from a city with two Hospitals of level 1 or 2 and changes the Herbs every week between 0 and 5. It works out the supplied Hospitals without the product code. Results: 10,605 operations tried, 1,233 accepted, 3,135 refused with `NO_HERBS`, none wrong; 3,000 week reports named exactly the expected idle Hospitals, 1,051 of them with a shortage. The probe is not part of the PR.

## Results at the first head `1178bfef`

Fix-1 changes `npc-care-command.ts` and its test file only. It changes no End Week code and no UI. These results are kept with their own head.

| Check | Result | Source |
|---|---|---|
| Tester gates 1–7 and full cloud smoke | 7 / 7, unit 5,356 / 5,356; 615 / 615 | `tester/gates-1-7-1178bfef.txt`, `tester/cloud-smoke-1178bfef.txt` |
| Builder full smoke (TUF, repo config, one worker) | 615 / 615, no retry, 30.5 min | `builder/part-2/runner/r2-smoke.txt` |
| Guard bot, 500 seeds | 1,000 runs, 1,133,595 steps, 0 failures | `tester/guard-bot-1178bfef/` |
| Random play with two operating Hospitals | 100 plays, 37,112 steps, 1,539 operations accepted, 0 failures | `tester/surgery-probe/` |
| Required CI | success, run 51241284658 | GitHub Actions |

## Measurements

| Measurement | Result | Bound | Raw data |
|---|---|---|---|
| End Week, 100 NPCs, ordinary (TUF, `1178bfef`) | median 33.63 ms, p95 39.48 ms | < 50 ms | `builder/part-2/end-week-timing.json` |
| End Week, 100 NPCs, all horny and neglected (TUF, `1178bfef`) | median 33.41 ms, p95 37.49 ms | < 50 ms | same |
| First download (TUF, `ab648d39`) | 219,857 B gzip (D3 217,793 B) | 250,000 B | `builder/fix-1/first-download.json` |

Scripts: `builder/part-2/end-week-timing.mjs`, `builder/fix-1/size.cjs`.

## Run history

- **Two HOLDs before the first commit**, both caused by the Orchestrator's brief and answered at once: a wrong RED total (5,293 in place of 5,279 passed), and a raw file hash that cannot match on Windows because of line ends. Git trees decide since then.
- **RED and GREEN.** D4: 60 failed, 5,279 passed; three added tests 3 failed; GREEN 5,356. Fix-1: 6 failed, 32 passed of 38; GREEN 38 / 38; unit 5,363.
- **Guard bot at `1178bfef`:** a container restart ended the first run. It has no result; the kept run is complete.
- **fix-1 is an owner decision**, not a repair of a defect. No full smoke on TUF for fix-1, by the release: the cloud Tester and the required CI ran it at the exact head.

## Independent review

Codex Cloud, one thread for PR #158: `6b2b4627-bd20-83ec-89dd-4d751c10112f`. Reports and reviews are on `docs/codex-handoff`.

| Round | Head | Report | Claude review | Verdict |
|---|---|---|---|---|
| TASK-31 | `1178bfef` | `reports/TASK-31.md` at `59a5f1b2` | `reviews/TASK-31.md` at `a8eb25bc` | FAIL, two P2: perfume raises the sale value; two Hospitals count the same Herbs. Both followed the approved plan; Correction 5 wrote them out |
| TASK-32 | `1178bfef` | `reports/TASK-32.md` at `c349a122` | `reviews/TASK-32.md` at `5ad63dfd` | PASS, both findings withdrawn |
| TASK-33 | `ab648d39` | `reports/TASK-33.md` at `f8bcce5c` | `reviews/TASK-33.md` at `68908ae6` | **PASS**, no open finding |

After TASK-32 the owner was asked about the Hospital rule and changed it (Correction 6, fix-1).

Moved to D5: a test row for a level 2 Hospital before a level 1 Hospital at 1000 to 1999 Herbs (the code is right, see TASK-33 and the probe); the treatment and surgery buttons with their messages.

## Owner decisions (Tân, verbatim)

- "Duyệt spec v0.2"
- "Duyệt plan, giao D1"
- "Tăng đẹp bộ Lewd" (lewd beauty 2 / 5 / 10)
- "Khi chỉ đủ 1 nơi thì nên chỉ chọn 1 trong 2 nơi sau đó nơi còn lại ko nhận sẽ đc report là fail do thiếu thuốc" (Hospitals share the Herbs, Correction 6)
- Standing approval: "Sau này nếu như ko có gì nghiêm trọng cần tôi duyệt thì bạn cứ triển khai với tác vụ kia. Kêu với tác vụ kia cũng vậy" and "Ưu tiên tự động vận hành có lỗi hoặc cần brainstorming quan trọng để tạo tính năng mới thì kêu tôi / Hoặc những lỗi nghiêm trọng cần tôi quyết định". These cover the D4 release, fix-1 and the reviews.

## Merge

G5 by dot or Tân, as a merge commit (ruleset "Protect Main"). No merge task goes to Codex Cloud.

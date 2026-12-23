# P7-DESC D3 (outfits, exposure, scent, basic set) — PR #157 verification evidence

- **PR:** https://github.com/tanntran2000/Build-Settlement/pull/157 (`feat/p7desc-d3` → `main`)
- **Tested head:** `eb68fbe756ed7bd150711fddff3d963e2adb5fdf`
- **Tested tree:** `ff81c5c79ebddecbe87cc125e5d7486ef0f5f124`
- **Base:** `main` `9b821f2b10ff5bc981df5609d19ffb99906e62fa` (P7-DESC D2b #156 merged). The PR is 0 behind and 2 ahead.
- **Scope:** 46 paths, +1,216 / −139. 16 product paths (523 added lines are item and recipe data). One new command, `SET_BASIC`. No save key, ruleset or dependency change.
- **Plan:** `docs/superpowers/plans/2026-12-22-p7desc-body-outfits.md` at `995e5622`, Tasks D3.1 to D3.4.
- **Tester:** Claude (Orchestrator + Tester, cloud). Auxiliary worktree `/home/user/haven-c15`, detached at the head, clean before and after.
- **Builder:** gpt-6.1-sol xhigh on the TUF PC, shared runner.
- **Date:** 2026-12-23
- **Disclosure:** Claude wrote the product code **and** the tests of D3 and of fix-1. The Builder checked them against the plan and committed them unchanged. The Codex Cloud review is the independent check.

## Results at the tested head `eb68fbe7`

| Check | Result | Source |
|---|---|---|
| 1. `git diff --check origin/main...HEAD` | exit 0 | `tester/gates-1-7-eb68fbe7.txt` |
| 2. `npm run lint` | exit 0 | same |
| 3. `npm run typecheck` | exit 0 | same |
| 4. `npm run check:architecture` | exit 0 | same |
| 5. `npm run test:architecture` | exit 0, 154 / 154 | same |
| 6. `npm test` | exit 0, 5,289 / 5,289 tests in 226 files | same |
| 7. `npm run build` | exit 0 | same |
| Full `CI=1` smoke (cloud container) | **614 passed**, exit 0, 9.8 min | `tester/cloud-smoke-eb68fbe7.txt` |
| Required CI (Quality Gate CI) | success, run 51222915733 on merge ref `a9663081`: unit 5,289 / 5,289, smoke 614 / 614 (19.4 min) | `ci-quality-gate-51222915733.txt` |
| claude-review check | success at this head | GitHub Actions run 51222915640 |

How the cloud smoke differs from the repo config: a Chromium override (`tester/pw-cloud.config.ts`) and `--workers=3` to shorten the run. The regression bundle is built first, as `pretest:smoke` does. The required CI runs the repo config.

Tester UTC windows: gates 2026-12-23T01:55:05Z → 01:57:47Z; smoke 01:57:47Z → 02:07:39Z. No gate was re-run at this head.

## Results at the first head `05352b2b`

Fix-1 changes one line of the item validator, which runs when the data is loaded, and three test files. It changes no game rule or value. These results are therefore kept, and are named here with their own head or tree.

| Check | Result | Source |
|---|---|---|
| Guard bot, 500 seeds (1000 to 1499), 104 weeks, both difficulties | 1,000 runs, 1,106,075 steps, **0 failures** in P1 to P6, four parts, all exit 0; `SET_BASIC` tried 11,902 times, accepted 2,905 | `tester/guard-bot/` |
| Tester gates 1–7 and full cloud smoke | 7 / 7, unit 5,287 / 5,287; 614 / 614 | `tester/gates-1-7-05352b2b.txt`, `tester/cloud-smoke-05352b2b.txt` |
| Builder full smoke (TUF, repo config, one worker) | 614 / 614, no retry | `builder/d3-part-2/runner/smoke-r2.txt` |
| Required CI | success, run 51216536268 | GitHub Actions |

The guard bot ran before the push, on a worktree with exactly the content of tree `8ca5866e667464f442f28464d43aa5975064affd`, the tree of `05352b2b` (checked before and after).

## Measurements

| Measurement | Result | Bound | Raw data |
|---|---|---|---|
| End Week, 100 NPCs, ordinary (TUF, `05352b2b`) | median 31.82 ms | < 50 ms | `builder/d3-part-2/end-week-timing.json` |
| End Week, 100 NPCs, all horny and neglected (TUF, `05352b2b`) | median 31.59 ms | < 50 ms | same |
| End Week on the cloud, same tree | medians 28.2 ms and 26.8 ms | < 50 ms | `tester/end-week-timing-draft.json` |
| Exhaustion through harassment, D3.4: 20 NPCs in rags, 10 seeds, 60 weeks, Corruption 50 (new game) | **+4.27 points** | ≤ 5 points | `builder/d3-part-2/BALANCE-SUMMARY.json`, `builder/d3-part-2/runner/balance.txt` |
| Wear at a 10 % and a 50 % outsider rate | 1.0475 and 45.265 | < 10; 30 to 55 | same |
| First download (TUF, `eb68fbe7`) | 217,793 B gzip (D2b 215,323 B) | 250,000 B | `builder/fix-1/first-download.json` |

Scripts: `builder/d3-part-2/end-week-timing.mjs`, `builder/fix-1/evidence-tools/size-fix1.cjs`. `tester/end-week-timing-draft.json` names the base commit, because D3 was not committed yet.

**For the owner:** the same exhaustion check gives 3.36 points at Corruption 0, 3.81 at 25, 4.63 at 75 and 5.10 at 100. The approved limit of 5 applies to a new game. Codex Cloud measured the same values at 0, 50 and 100 with its own script.

## Run history

- **Machine offline, twice.** The TUF PC went offline during the Builder's smoke on 2026-12-22 (about 16:37 and 23:17 UTC). The first smoke has no result. The second, `smoke-r1`, was interrupted, resumed much later and ended with 613 passed and 1 timeout (`tile-local-checkpoint.spec.ts:23`) over 2.3 hours. It is kept in `builder/d3-part-2/runner/smoke-r1-offline.txt` and does not count. `smoke-r2` ran whole and passed 614 / 614. The Orchestrator changed only the order (push first, smoke after).
- **PowerShell policy.** In part 1 the Builder ran one read-only checksum script with `-ExecutionPolicy Bypass` for that process. No setting of the PC changed. The owner was told; from fix-1 on, checksum checks use Node and this option is not allowed.
- **fix-1.** See the review. RED 2 failed and 66 passed of 68; GREEN 68 / 68; gates 7 / 7. No full smoke on TUF for fix-1, by the release: the cloud Tester and the required CI ran it at the exact head.

## Independent review

Codex Cloud, one thread for PR #157: `6b2b20d9-acfc-83ec-babc-38d30f7f411c`. Reports and reviews are on `docs/codex-handoff`.

| Round | Head | Report | Claude review | Verdict |
|---|---|---|---|---|
| TASK-29 | `05352b2b` | `reports/TASK-29.md` at `a8c2e3e4` | `reviews/TASK-29.md` at `591fd49d` | FAIL: P2, the validator accepted a secondary skill on common work outfits (fixed in fix-1); three P3 |
| TASK-30 | `eb68fbe7` | `reports/TASK-30.md` at `c54db551` | `reviews/TASK-30.md` at `b31d0862` | **PASS**, no open finding for this PR |

Moved to D5: Equipment should show the weekly cost beside the missing pieces of the basic set. Question for the owner, not for this PR: the three Lewd sets have the same effect at three prices, as approved in Decision 9.

## Owner decisions (Tân, verbatim)

- "Duyệt spec v0.2"
- "Duyệt plan, giao D1"
- "outfit nên chia làm 3 loại", "Work outfit: Phù hợp cho từng loại ngành nghề để buff trực tiếp chỉ số cho từng ngành nghề đó. Nếu như làm nghề khác với đồ thì sẽ ko đc bonus buff"
- "bộ cơ bản đc quyền tháo ra / Player đc toàn quyền tháo outfit của NPC"
- Standing approval: "Sau này nếu như ko có gì nghiêm trọng cần tôi duyệt thì bạn cứ triển khai với tác vụ kia. Kêu với tác vụ kia cũng vậy" and "Ưu tiên tự động vận hành có lỗi hoặc cần brainstorming quan trọng để tạo tính năng mới thì kêu tôi / Hoặc những lỗi nghiêm trọng cần tôi quyết định". These cover the D3 release, fix-1 and the reviews.

## Merge

G5 by dot or Tân, as a merge commit (ruleset "Protect Main"). No merge task goes to Codex Cloud.

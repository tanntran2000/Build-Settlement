# Lipstick L1 (items, state, the Tsundere trait, ruleset 21): PR #165 verification evidence

- **PR:** https://github.com/tanntran2000/Build-Settlement/pull/165 (`feat/lipstick-state` → `main`)
- **Tested head:** `225725f566c70895d34c0b9946b9d6f06d609c2c`
- **Tested tree:** `cb5e16ff1369cd556a11811a68cb3cf8c4dbe954`
- **Base:** `main` `49a294090c3bef92bfc2778b3f812ea4ab4c9601` (P6-C C4 #163 merged). The PR is 0 behind and 7 ahead.
- **Scope:** data and state only. No lipstick can be bought or used before L2, no screen changes. No dependency or CI change.
- **Plan:** `docs/superpowers/plans/2026-12-25-lipstick.md` at `576ca86d`, Tasks L1.1 and L1.2 and the "Decision on the L1 Step 0 packet".
- **Tester:** Claude (Orchestrator + Tester, cloud). Auxiliary worktree `/home/user/haven-c15`, detached at the head, clean before and after.
- **Builder:** gpt-6.1-sol xhigh on the TUF PC. The Builder wrote all code and tests.
- **Date:** 2026-12-25 (UTC)

## Results at the tested head `225725f5`

| Check | Result | Source |
|---|---|---|
| 1. `git diff --check origin/main...HEAD` | exit 0 | `tester/gates-1-7-225725f5.txt` |
| 2. `npm run lint` | exit 0 | same |
| 3. `npm run typecheck` | exit 0 | same |
| 4. `npm run check:architecture` | exit 0 | same |
| 5. `npm run test:architecture` | exit 0 | same |
| 6. `npm test` | exit 0, 6,024 / 6,024 tests in 243 files | same |
| 7. `npm run build` | exit 0 | same |
| Full `CI=1` smoke | exit 0, 668 / 668, no retry, 9.1 min, three workers | `tester/cloud-smoke-225725f5.txt` |
| Required CI (Quality Gate CI) | success, run 51802451720: unit 6,024 / 6,024, smoke 668 / 668 (29.1 min) | `ci-quality-gate-51802451720.txt` |
| claude-review check | success at this head, run 51802451730 | GitHub Actions |
| Builder gates 1–7 (TUF) | 7 / 7, unit 6,024 / 6,024 | `builder/fix-1/gates.txt` |

The cloud smoke differs from the repo config in a Chromium override (`tester/pw-cloud.config.ts`) and the number of workers. The regression bundle is built first, as `pretest:smoke` does. The required CI runs the repo config.

## Earlier head

`66b0f157` (before fix-1): Tester gates 7 / 7, unit 5,986, smoke 668 / 668 (`tester/*-66b0f157.txt`); Builder gates 7 / 7 (`builder/gates.txt`), RED in `builder/red.txt`. Fix-1: RED 19 failed / 45 passed and one type error, GREEN 129 / 129. The Builder's first gate 3 of fix-1 failed on the type of a new test (`builder/fix-1/attempt-1-gate-3.txt`); it corrected the type and ran all seven gates again.

## Same game as before

| Check at `225725f5` | Result | Source |
|---|---|---|
| 42 seeds, up to 30 weeks, `main` and head step by step | 15,694 steps, no difference, new fields aside | `tester/compare-games.txt` |
| Saves of `main` from those games (v20) | 126 / 126 upgrade, old content equal | same |
| Archived saves of v14 to v20 | 63 / 63 load, old content equal; v1 to v13 are refused on both versions; `main` refuses v21, as expected | `tester/old-saves.txt` |
| Damaged v20 saves (new action, prints, a real lipstick in consumables, inventory or storage, a wrong label) | refused | same |
| Weeks of prints and worn lipstick, 127 states | the last valid week passes, every other week is refused; core guard, Import and detached rows always agree | `tester/week-limits.txt` |

The line `item ACCEPTED` in `old-saves.txt` is a mistake of that probe: it put a key on an array, which JSON drops, so the save held no lipstick. The lines `consumable`, `inventory` and `storage` below it use real lipsticks.

`tester/step-0-browser.txt` is the run of the old browser tests on the Step 0 trial. It fixed the list of tests that had to change before the owner approved it.

## Measurements

| Measurement | Result | Bound | Raw data |
|---|---|---|---|
| End Week, 100 NPCs, ordinary (cloud, in turn with `main`) | 23.3 ms, `main` 24.7 | not slower than `main`; 50 ms counts on TUF | `tester/end-week.txt`, `end-week-raw.json` |
| End Week, all neglected | 23.3 ms, `main` 24.6 | same | same |
| End Week, fourteen worn pieces | 32.4 ms, `main` 32.5 | same | same |
| First download | 234,879 B gzip | 250,000 B | `tester/first-download-225725f5.txt` |
| Save with 100 NPCs, each with lipstick and six prints (Builder) | 447,791 B | 1,048,576 B | `builder/save-size.json` |

**Not repeated for L1:** the 500-seed guard bot. No rule uses the new state yet; it runs in L2.

## Independent review

Codex Cloud, one thread for PR #165: `6b2e7ec9-697c-83ee-b2b4-52ebf2c69082`. Reports and answers are on `docs/codex-handoff`.

| Round | Head | Report | Verdict |
|---|---|---|---|
| TASK-54 | `66b0f157` | `reports/TASK-54.md` at `4e3eab05`, answer `reviews/TASK-54.md` | FAIL: one P2, three P3, all confirmed and fixed in fix-1 |
| TASK-55 | `225725f5` | `reports/TASK-55.md` at `f45c08e8`, answer `reviews/TASK-55.md` | **PASS**, no finding |

## Owner decisions (Tân, verbatim)

- "Duyệt spec son môi v0.2"
- "Duyệt kế hoạch son môi"
- "kiểm tra audit kỹ lại 1 lượt toàn bộ rồi ra quyết định"
- "Duyệt file và test L1" (six product files outside the plan's list, 63 existing test files, ten save fixtures, one refreshed golden file)
- Standing approval: "Sau này nếu như ko có gì nghiêm trọng cần tôi duyệt thì bạn cứ triển khai với tác vụ kia. Kêu với tác vụ kia cũng vậy" and "Ưu tiên tự động vận hành có lỗi hoặc cần brainstorming quan trọng để tạo tính năng mới thì kêu tôi / Hoặc những lỗi nghiêm trọng cần tôi quyết định"

The Builder copies leave out plan texts, patches and large raw files that its `SHA256SUMS.txt` files also list; those stay in the mailbox under `carry-over/lipstick-l1-local/`.

## Merge

G5 by dot or Tân, as a merge commit (ruleset "Protect Main"). No merge task goes to Codex Cloud.

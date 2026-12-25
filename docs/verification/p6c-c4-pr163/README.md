# P6-C C4 (screens for intimate slots, potions, books, condoms, Drug Store) — PR #163 verification evidence

- **PR:** https://github.com/tanntran2000/Build-Settlement/pull/163 (`feat/p6c-c4` → `main`)
- **Tested head:** `d3641ba290030cecdfddf97a5fba1d52d68b29f4`
- **Tested tree:** `1d913236875ef593be7821d8c810b280a533e94a`
- **Base:** `main` `c2611a75fe41a795b359fbc83963e7454a068d58` (P6-C C3 #162 merged). The PR is 0 behind and 10 ahead.
- **Scope:** 34 files, +837 / −75. Screens, view functions, texts and tests; one line of text logic in core (`describe.ts`). No simulation file, state key, ruleset, save, dependency or CI change.
- **Plan:** `docs/superpowers/plans/2026-12-24-p6c-adult-items.md` at `9b089a4c`, PR C4 with Corrections 10 to 12.
- **Tester:** Claude (Orchestrator + Tester, cloud). Auxiliary worktree `/home/user/haven-c15`, detached at the head, clean before and after.
- **Builder:** gpt-6.1-sol xhigh on the TUF PC.
- **Date:** 2026-12-25 (UTC)
- **Disclosure:** Claude drafted the product code and tests of parts 1 and 2; the Builder reviewed the draft, changed it and added tests. The Builder wrote fix-1, fix-1b and fix-2 alone, from the decisions in Corrections 11 and 12; Claude found the cause of one failing comparison in a new test and gave that one line. The Codex Cloud review is the independent check.

## Results at the tested head `d3641ba2`

| Check | Result | Source |
|---|---|---|
| 1. `git diff --check origin/main...HEAD` | exit 0 | `tester/gates-1-7-d3641ba2.txt` |
| 2. `npm run lint` | exit 0 | same |
| 3. `npm run typecheck` | exit 0 | same |
| 4. `npm run check:architecture` | exit 0 | same |
| 5. `npm run test:architecture` | exit 0 | same |
| 6. `npm test` | exit 0, 5,735 / 5,735 tests in 239 files | same |
| 7. `npm run build` | exit 0 | same |
| Full `CI=1` smoke | exit 0, 668 / 668, no retry, 15.5 min, three workers | `tester/cloud-smoke-d3641ba2.txt` |
| Required CI (Quality Gate CI) | success, run 51753280197: unit 5,735 / 5,735, smoke 668 / 668 (29.8 min) | `ci-quality-gate-51753280197.txt` |
| claude-review check | success at this head, run 51753280151 | GitHub Actions |
| Builder gates 1–7 (TUF) | 7 / 7, unit 5,735 / 5,735 | `builder/fix-2/resume-1-gates-1-7.txt` |

The cloud smoke differs from the repo config in a Chromium override (`tester/pw-cloud.config.ts`) and the number of workers. The regression bundle is built first, as `pretest:smoke` does. The required CI runs the repo config.

## Earlier heads

| Head | Tester | Builder (TUF) |
|---|---|---|
| `6583db36` (part 1) | 117 / 117 in five related browser files | gates 7 / 7; RED 7 failed / 38 passed, GREEN 45 / 45; `builder/part-1/` |
| `d0071a2d` (part 2) | gates 7 / 7, unit 5,729; smoke 658 / 658 | gates 7 / 7; RED 2 failed / 339 passed and one suite that cannot load, GREEN 350 / 350; `builder/part-2/` |
| `7fb69833` (fix-1) | smoke 664 / 664 | gates 7 / 7; RED 8 failed / 12 passed, GREEN 20 / 20 and 355 / 355; `builder/fix-1/` |
| `0af216d5` (fix-1b) | gates 7 / 7, unit 5,734; smoke 666 / 666 | gates 7 / 7; browser RED 2 failed, GREEN 31 / 31; `builder/fix-1/fix1b-*` |
| `d3641ba2` (fix-2) | see above | gates 7 / 7; RED 3 failed / 18 passed and 2 browser failures, GREEN 21 / 21 and 356 / 356; `builder/fix-2/` |

**Builder browser runs that failed first.** Part 2: 61 / 63, the Builder's own new test C4_E11 did not secure its starting state; corrected in the test, then 63 / 63. Fix-1: 111 / 113, the second press of a double click took the focus from the heading (C4_E13); corrected in the product, the test unchanged, then 113 / 113. The push of fix-1b stopped once with a connection reset; the commit on GitHub is the gated one. Fix-2: 53 / 55 twice. Every check of the shelf passed; a comparison of the whole game in the new test C4_E17 failed, first on the revision that a load adds, then because `toStrictEqual` also compares the kind of object: a prepared load holds the outside map in objects without a prototype, as on `main`, an exported save does not. The Builder stopped, the owner released one line, and the comparison now reads both sides from JSON: 55 / 55.

## Measurements

| Measurement | Result | Bound | Raw data |
|---|---|---|---|
| First download (cloud build at `d3641ba2`) | 232,369 B gzip | 250,000 B | `tester/first-download-d3641ba2.txt` |
| First download (Builder, Windows, own method) | 232,892 B gzip | 250,000 B | `builder/fix-2/resume-1-first-download.json` |
| Text contrast of the five new panels at 1280 and 375 px, at `d3641ba2` | lowest 5.37 (disabled buttons), 8.05 (heading "Intimate"), 9.76 (all other text) | 4.5 | `tester/contrast/` |

`tester/contrast/repro.spec.ts` retries findings 3 and 5 of TASK-46 in a browser. At `d0071a2d` a double click took the shelf from 4 offers to 2 and Escape left the hovered tip open. At `d3641ba2` the shelf goes from 4 to 3 and the tip closes first. Its third test found the text "Sold 4 Money is held…" at `7fb69833`, which fix-1b corrects.

**Not repeated for C4:** the 500-seed guard bot and the End Week time. No simulation file and no rule changed since #162.

## Independent review

Codex Cloud, one thread for PR #163: `6b2df1ea-cfcc-83ee-95cf-bbcfc28210b8`. Reports and answers are on `docs/codex-handoff`.

| Round | Head | Report | Verdict |
|---|---|---|---|
| TASK-46 | `d0071a2d` | `reports/TASK-46.md` at `aef6ca50`, answer `reviews/TASK-46.md` | FAIL: five P2, one P3, all confirmed and fixed in fix-1 |
| TASK-47 | `0af216d5` | `reports/TASK-47.md` at `df699462`, answer `reviews/TASK-47.md` | FAIL: one P2, one P3, both confirmed and answered in fix-2 |
| TASK-48 | `d3641ba2` | `reports/TASK-48.md` at `1c270ceb`, answer `reviews/TASK-48.md` | **PASS**, no finding |

**AGENTS §4.** Both findings of TASK-47 belong to subjects of TASK-46 (the chance of removal, the shelf). Claude stopped and asked the owner before fix-2. The Builder stopped once more when its new test failed twice, and the owner released the one-line change.

## Owner decisions (Tân, verbatim)

- "Duyệt khung và 11 hướng"
- "Duyệt spec P6-C"
- "Duyệt plan, làm C1"
- "ok đồng ý sửa cả hai" (one Escape per layer in C4)
- "Duyệt thêm 1 file" (`packages/core/src/character/describe.ts`)
- "sao ko đưa cho đoạn Chat T3 claude trên TUF để giao cho Codex trong T3???"
- "Duyệt thêm 4 file" (`CharacterLifeCharacters.svelte`, `CharacterLifeCity.svelte`, `lazy-panel.ts`, `WorkshopPanel.svelte`)
- "Duyệt sửa 9 file test" (Correction 10.4)
- "Duyệt sửa 6 lỗi C4" (Correction 11: `CharacterLifeShell.svelte` and new expected values in tests that C4 added)
- "Duyệt sửa lượt 2 C4" (Correction 12, asked under AGENTS §4)
- "Duyệt sửa test C4_E17" (Correction 12.4)
- Standing approval: "Sau này nếu như ko có gì nghiêm trọng cần tôi duyệt thì bạn cứ triển khai với tác vụ kia. Kêu với tác vụ kia cũng vậy" and "Ưu tiên tự động vận hành có lỗi hoặc cần brainstorming quan trọng để tạo tính năng mới thì kêu tôi / Hoặc những lỗi nghiêm trọng cần tôi quyết định"

The Builder copies leave out the plan, briefs, patches, built pages and browser result folders that its `SHA256SUMS.txt` files also list; those stay in the mailbox under `carry-over/p6c-c4-local/delivery/`.

## Merge

G5 by dot or Tân, as a merge commit (ruleset "Protect Main"). No merge task goes to Codex Cloud.

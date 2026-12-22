# P7-E E4b (NTR Body history, report lines, Brothel date, UI) — PR #151 verification evidence

- **PR:** https://github.com/tanntran2000/Build-Settlement/pull/151 (`feat/p7e-e4b-ntr-body-history` → `main`). This is the last P7-E PR.
- **Tested head:** `0121cd446496a01f951627108728a29890161e1d`
- **Tested tree:** `7c3e2345fe551ff73133d1595e79b4342507a4c8`
- **Base:** `main` `a098d4d962e27c52c590fdae30a208ff6441e96b` (E4a #150 merged). The PR is 0 behind and 4 ahead.
- **Commits:**
  - `84250807`: E4b GREEN, 15 paths.
  - `fd2034bb`: Correction 20, `exact: true` on one selector in `tests/e2e/household.spec.ts`.
  - `cf39bd46`: fix-1 (TASK-18 P2 and P3, and one Orchestrator P3).
  - `0121cd44`: fix-2 (TASK-19 P3).
  - Whole PR: 16 paths, UI and tests only. No core, simulation, persistence or save change.
- **Tester:** Claude (Orchestrator + Tester, cloud). Auxiliary worktree `/home/user/haven-c15`, detached at the head, clean before and after.
- **Builder:** gpt-6.1-sol xhigh on the TUF PC, shared runner.
- **Date:** 2026-12-22

## Results at the tested head `0121cd44`

| Check | Result | Source |
|---|---|---|
| 1. `git diff --check origin/main...HEAD` | exit 0 | `tester/gates-1-7-0121cd44.txt` |
| 2. `npm run lint` | exit 0 | same |
| 3. `npm run typecheck` | exit 0 | same |
| 4. `npm run check:architecture` | exit 0 | same |
| 5. `npm run test:architecture` | exit 0, 154 / 154 | same |
| 6. `npm test` | exit 0, 4,843 / 4,843 tests in 213 files | same |
| 7. `npm run build` | exit 0 | same |
| Full `CI=1` smoke (cloud container) | **610 passed**, exit 0, 7.4 min | `tester/cloud-smoke-0121cd44.txt` |
| Required CI (Quality Gate CI) | success, run 50948844407 on merge ref `dd0a1b6f`: unit 4,843 / 4,843 (213 files), smoke 610 / 610 (24.7 min) | `ci-quality-gate-50948844407-smoke.txt` |
| claude-review check | success | GitHub Actions |

How the cloud smoke differs from the repo config: a Chromium override (`tester/pw-cloud.config.ts`) and `--workers=3` to shorten the run. The Builder's full smoke and the required CI run the repo config.

Tester UTC windows: gates from 2026-12-22T01:54:24Z; smoke 01:56:01Z → 02:03:27Z. No gate was re-run.

Builder results at `0121cd44` (TUF; `builder/fix2/`):

| Check | Result |
|---|---|
| Fix-2 RED, before the product edit | 56 browser cases; only `E4B_FIX2_COUNT` failed, at both widths |
| Focused GREEN | unit 56 / 56, browser 144 / 144 |
| Gates 1–7 | all exit 0; unit 4,843 / 4,843 |
| Full `CI=1` smoke | 610 / 610 |
| First download | 209,862 B gzip (cap 250,000 B; E4a 209,716 B) |

Earlier heads:
- `fd2034bb`, Tester: gates 1–7 exit 0, unit 4,843, smoke 604 / 604 (`tester/*-fd2034bb.txt`).
- `cf39bd46`, Tester: gates 1–7 exit 0 (`tester/gates-1-7-cf39bd46.txt`). Claude stopped its smoke there when TASK-19 returned FAIL, because the head was about to change. The Builder's smoke at that head passed 608 / 608 (`builder/fix1/`).

Screenshots (1280 px, at the tested head): `screenshots/npc-ntr-body-history-1280.png` and `screenshots/npc-ntr-body-details-1280.png`. The Orchestrator viewed both: the text is legible, the Count header is on one line, and the image slots are empty as designed.

No separate timing run was made, per Correction 19 item 4. The `across60` case runs inside `npm test` and passes.

## Run history

- **RED** (`896b7a5c`): stopped at typecheck. Claude ran the whole patch in the cloud and found the other authoring errors. RED r1 (`f2e7fcb9`) accepted: unit 56 / 14 / 42, browser 138 / 40 / 98, 0 unexpected.
- **GREEN** (`06b3a866`): the full smoke stopped at `household.spec.ts:37`, a pin that Step 0 missed. Owner: "Duyệt thêm file" → Correction 20 (`6c8a5be5`). Pushed `fd2034bb`.
- **TASK-18 FAIL:** part and gift selections survived a revision change (P2); a vacuous empty-bar check (P3). Claude added the wrapped Count header (P3). Fix-1 (`214c2440`).
- **TASK-19 FAIL:** those three are closed; a new P3, long counts overlapped the partner text. The fix-1 brief caused it. Fix-2 (`b588243f`).
- **TASK-20 PASS.**

## Independent review

Codex Cloud, one thread for PR #151: `6b29bd5a-45bc-83ec-ad78-42aeb189a0a0`. Reports and reviews are on `docs/codex-handoff`.

| Round | Head | Report | Claude review | Verdict |
|---|---|---|---|---|
| TASK-18 | `fd2034bb` | `reports/TASK-18.md` at `12465cbd` | `reviews/TASK-18.md` at `b588243f` | **FAIL**, 1 P2 and 1 P3, both confirmed and fixed |
| TASK-19 | `cf39bd46` | `reports/TASK-19.md` at `25a98e1d` | `reviews/TASK-19.md` at `b588243f` | **FAIL**, 1 new P3, confirmed and fixed |
| TASK-20 | `0121cd44` | `reports/TASK-20.md` at `10915cbb` | `reviews/TASK-20.md` at `7b4c13cc` | **PASS**, no open findings |

## Owner decisions (Tân, verbatim)

- "Duyệt plan, giao E1 (Recommended)" (plan approval)
- "tiếp tục làm và xây đi"
- "Duyệt và dọn" (Correction 19)
- "Duyệt thêm file" (Correction 20)
- Standing approval: "Sau này nếu như ko có gì nghiêm trọng cần tôi duyệt thì bạn cứ triển khai với tác vụ kia. Kêu với tác vụ kia cũng vậy" and "Ưu tiên tự động vận hành có lỗi hoặc cần brainstorming quan trọng để tạo tính năng mới thì kêu tôi / Hoặc những lỗi nghiêm trọng cần tôi quyết định". These cover the RED repair, fix-1, fix-2 and the reviews.

## Merge

G5 by dot or Tân, as a merge commit (ruleset "Protect Main"). No merge task goes to Codex Cloud.

# P7-DESC D2a (weekly body wear, marks and everyday harassment) — PR #155 verification evidence

- **PR:** https://github.com/tanntran2000/Build-Settlement/pull/155 (`feat/p7desc-d2a-body-week` → `main`)
- **Tested head:** `27186bccb1d64e316f77042e32812d4b7ce4a89d`
- **Tested tree:** `e5a63e957b246ab799d275efb9ba880e2c94ac76`
- **Base:** `main` `0f302a91df67a86387c4622d06b5c8dcf6055d7c` (P7-DESC D1c #154 merged). The PR is 0 behind and 1 ahead.
- **Scope:** 14 released paths (8 product, 6 tests), +526 / −28. No data, save key, ruleset, command or screen change.
- **Plan:** `docs/superpowers/plans/2026-12-22-p7desc-body-outfits.md` at `995e5622`, Tasks D2.1 and D2.2 with Correction 3.
- **Tester:** Claude (Orchestrator + Tester, cloud). Auxiliary worktree `/home/user/haven-c15`, detached at the head, clean before and after.
- **Builder:** gpt-6.1-sol xhigh on the TUF PC, shared runner.
- **Date:** 2026-12-22
- **Disclosure:** Claude wrote the product code as a trial patch and repaired the fixtures of eight new tests (r1). The Builder wrote the tests, checked the patch and committed it. The Codex Cloud review is the independent check.

## Results at the tested head `27186bcc`

| Check | Result | Source |
|---|---|---|
| 1. `git diff --check origin/main...HEAD` | exit 0 | `tester/gates-1-7-27186bcc.txt` |
| 2. `npm run lint` | exit 0 | same |
| 3. `npm run typecheck` | exit 0 | same |
| 4. `npm run check:architecture` | exit 0 | same |
| 5. `npm run test:architecture` | exit 0, 154 / 154 | same |
| 6. `npm test` | exit 0, 5,111 / 5,111 tests in 220 files | same |
| 7. `npm run build` | exit 0 | same |
| Full `CI=1` smoke (cloud container) | **612 passed**, exit 0, 10.3 min | `tester/cloud-smoke-27186bcc.txt` |
| Required CI (Quality Gate CI) | success, run 51050494738 on merge ref `7dfbfdeb`: unit 5,111 / 5,111, smoke 612 / 612 (20.7 min) | `ci-quality-gate-51050494738.txt` |
| claude-review check | success, no comment posted on the PR | GitHub Actions run 51050494640 |

How the cloud smoke differs from the repo config: a Chromium override (`tester/pw-cloud.config.ts`) and `--workers=3` to shorten the run. The regression bundle is built first, as `pretest:smoke` does. The Builder's full smoke and the required CI run the repo config.

Tester UTC windows: gates 2026-12-22T11:49:53Z → 11:52:17Z; smoke 11:52:21Z → 12:02:41Z. No gate was re-run.

Builder results at `27186bcc` (`builder/r1/`): RED 50 failed and 275 passed of 325; GREEN 325 / 325; gates 1–7 exit 0, unit 5,111 / 5,111; full smoke 612 / 612 (28.0 min); first download 214,663 B gzip (cap 250,000 B; `main` 213,487 B). Script: `builder/measurement-first-download.ts`; raw JSON: `builder/r1/first-download.json`. Letters overflow measurements at 1280 and 1600 px: `builder/r1/metrics/`.

## Run history

- **RED HOLD (`builder/red/`):** seven new tests had fixtures that the game itself refuses (a save in the report phase, a processor on a field tile, buildings changed by hand). Claude rebuilt them with real commands, and one assertion that could not run on `main`; the released expectations stayed. This was attempt 1 of 2 on that issue, and it did not recur.
- **r1:** RED, GREEN, gates, smoke and push in one turn.
- **`runner/RECOVERED-EVIDENCE-HOLD.txt`:** the Builder's own source-review script failed once and was repaired once. No product or test file was involved.
- **Packaging HOLD (`runner/HOLD.txt`, `POST-SEAL-ERROR.txt`):** the Builder's checksum list was broken by a PowerShell API that does not exist there. That list is not copied here. Claude built `SHA256SUMS.txt` in this folder from the files as committed.

## Independent review

Codex Cloud, one thread for PR #155: `6b2a64a1-19f4-83ec-9645-174bd5bfe099`. Report and review are on `docs/codex-handoff`.

| Round | Head | Report | Claude review | Verdict |
|---|---|---|---|---|
| TASK-26 | `27186bcc` | `reports/TASK-26.md` at `5bd637a2` | `reviews/TASK-26.md` at `80f79b95` | **PASS**, no P1 or P2, two nonblocking P3 |

P3 dispositions: (1) test D2_W06 checks the load only after the weekly reset, so D2b adds the check before it; (2) the Letters sentence does not say how much Stress it caused; the text is the approved one, so this is a question for the owner in D5.

## Owner decisions (Tân, verbatim)

- "Duyệt spec v0.2"
- "Duyệt plan, giao D1"
- "Ok theo A đi" (plan Correction 3, `995e5622`: the split into D2a and D2b, and what an active post means)
- Standing approval: "Sau này nếu như ko có gì nghiêm trọng cần tôi duyệt thì bạn cứ triển khai với tác vụ kia. Kêu với tác vụ kia cũng vậy" and "Ưu tiên tự động vận hành có lỗi hoặc cần brainstorming quan trọng để tạo tính năng mới thì kêu tôi / Hoặc những lỗi nghiêm trọng cần tôi quyết định". These cover the fixture repair, r1 and the review.

## Merge

G5 by dot or Tân, as a merge commit (ruleset "Protect Main"). No merge task goes to Codex Cloud.

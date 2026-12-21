# P7-E E4a (NTR Relationship tab and Boundaries grid, UI) — PR #150 verification evidence

- **PR:** https://github.com/tanntran2000/Build-Settlement/pull/150 (`feat/p7e-e4a-ntr-relationship` → `main`)
- **Tested head:** `23e22cd02dc0015c4944e10e80686a2933f8fd60` (fix-1 for TASK-16)
- **Tested tree:** `919ead50e5ced1819d3164f688499e1176b1efc4`
- **Base:** `main` `f2f0227d15939bf5ff252e469b48282f17339d89` (E3b #149 merged). The PR is 0 behind and 2 ahead.
- **Commits:**
  - `f10b82d5`: E4a GREEN with r1, 16 paths, +803 / −13.
  - `23e22cd0`: fix-1, 5 paths, +57 / −5.
  - Whole PR: 16 allowlist paths, +856 / −14. UI and tests only, with no core, simulation, persistence or save change.
- **Tester:** Claude (Orchestrator + Tester, cloud). Auxiliary worktree `/home/user/haven-c15`, detached at the head, clean before and after.
- **Builder:** gpt-6.1-sol xhigh on the TUF PC, shared runner.
- **Date:** 2026-12-21

## Results at the tested head `23e22cd0`

| Check | Result | Source |
|---|---|---|
| 1. `git diff --check origin/main...HEAD` | exit 0 | `tester/gates-1-7-23e22cd0.txt` |
| 2. `npm run lint` | exit 0 | same |
| 3. `npm run typecheck` | exit 0 | same |
| 4. `npm run check:architecture` | exit 0 | same |
| 5. `npm run test:architecture` | exit 0, 154 / 154 | same |
| 6. `npm test` | exit 0, 4,826 / 4,826 tests | same |
| 7. `npm run build` | exit 0 | same |
| Full `CI=1` smoke (local, cloud container) | **576 passed**, exit 0, 18.7 min | `tester/cloud-smoke-23e22cd0.txt` (Chromium override only, `tester/pw-cloud.config.ts`) |
| Required CI (Quality Gate CI) | success, run 50782820799 on merge ref `89b1a17e`: unit 4,826 / 4,826 (213 files), smoke 576 / 576 (24.0 min) | `ci-quality-gate-50782820799-smoke.txt` |
| claude-review check | success ("No issues found") | GitHub Actions |

Tester UTC windows: gate log 2026-12-21T10:42:44Z → 10:44:33Z; smoke 10:44:33Z → 11:03:18Z. No gate was re-run.

Builder results at `23e22cd0` (TUF; `builder/fix1/`):

| Check | Result |
|---|---|
| Fix-1 RED, before the product edit | unit: only `E4A_FIX1_CARD` failed, at its target; browser: only `E4A_FIX1_FORM` failed, at both widths. The moved E06 checks and the strengthened E09 audit passed already. |
| Focused GREEN | unit 39 / 39, browser 110 / 110 |
| Gates 1–7 | all exit 0; unit 4,826 / 4,826 in 213 files; architecture 154 |
| Full `CI=1` smoke | 576 / 576 |
| First download | 209,716 B gzip (cap 250,000 B; E3b 209,620 B) |
| Push | fast-forward `f10b82d5..23e22cd0`, no force |

Earlier head `f10b82d5` (Tester, cloud): gates 1–7 exit 0, unit 4,825, smoke 576 / 576 (`tester/gates-1-7-f10b82d5.txt`, `tester/cloud-smoke-f10b82d5.txt`). The Builder results at that head are in `builder/` (`GREEN-REPORT.md`, `e4a-*.txt`).

Screenshots (1280 px): `screenshots/npc-ntr-relationship-1280*.png` and `screenshots/npc-ntr-boundaries-1280*.png`. The Orchestrator viewed them: the text is legible, Live, Core and tier are shown as text, and nothing overflows.

No separate timing run was made, per Correction 19 item 4. The `across60` case runs inside `npm test` and passes.

## Run history

- **E4 Step 0** (`b792a3f1`) → Correction 19 (`865ae9a1`). Owner: "Duyệt và dọn".
- **E4a RED** (`c7cc852a`): unit 38 / 31 / 7, browser 110 / 34 / 76. Claude reproduced both in the cloud. The housekeeping freed 236,612,743 B (the E3a and E3b worktrees).
- **GREEN** (`165e1dfa`): browser 94 / 110. GREEN r1 (`56fa0524`) was verified in the cloud at 110 / 110:
  - a test-precondition fix: `ntrReturn()` after mid-case exports, with no assertion change;
  - the dialog focus trap.
- **Pushed** `f10b82d5` (`a1df8d2b`).
- **TASK-16 FAIL:** 3 P2 and 1 P3, all confirmed. Fix-1 (`fd684991`) wrote the regression tests first, then the fix. Pushed `23e22cd0` (`e3d7109d`).
- **TASK-17 PASS.**

## Independent review

| Round | Head | Report | Verdict |
|---|---|---|---|
| Codex Cloud TASK-16 (new PR #150 thread `6b28f5cf-aa84-83ec-aa01-6c4331973091`) | `f10b82d5` | `docs/codex-handoff/reports/TASK-16.md` at `8e96db90`; Claude review `reviews/TASK-16.md` at `84966f72` | **FAIL**, 3 P2 and 1 P3, all confirmed and fixed by `23e22cd0` |
| Codex Cloud TASK-17 (same thread, resume) | `23e22cd0` | `docs/codex-handoff/reports/TASK-17.md` at `3065f9fc`; Claude review `reviews/TASK-17.md` at `84966f72` | **PASS**: all four closed, no new findings |

## Owner decisions (Tân, verbatim)

- "Duyệt plan, giao E1 (Recommended)" (plan approval)
- "tiếp tục làm và xây đi"
- "Duyệt và dọn" (Correction 19: scope, UI contract, E4a/E4b split, no timing run, cleanup)
- Standing approval: "Sau này nếu như ko có gì nghiêm trọng cần tôi duyệt thì bạn cứ triển khai với tác vụ kia. Kêu với tác vụ kia cũng vậy" and "Ưu tiên tự động vận hành có lỗi hoặc cần brainstorming quan trọng để tạo tính năng mới thì kêu tôi / Hoặc những lỗi nghiêm trọng cần tôi quyết định". These cover GREEN r1, fix-1 and the reviews.

## Merge

G5 by dot or Tân, as a merge commit (ruleset "Protect Main"). No merge task goes to Codex Cloud.

# Review of TASK-17 (Claude)

Report: `reports/TASK-17.md` at `3065f9fc`.
- Reviewed head: PR #150 head `23e22cd02dc0015c4944e10e80686a2933f8fd60` (tree `919ead50…`), fix-1 on top of `f10b82d5`.
- Launch: T3 Claude on TUF (2), with `codex exec resume --cloud` in the PR #150 thread `6b28f5cf-aa84-83ec-aa01-6c4331973091`.
- Reviewed by Claude (Orchestrator + Tester, cloud) on 2026-12-21.

| Report item | Mark | Note |
|---|---|---|
| Scope | CONFIRMED | `git diff --stat f10b82d5 23e22cd0`: 5 paths, +57/−5. The product diff is exactly the card-label gate and the `{#key npc.ntr.letGo}` wrapper. The test changes add or move checks; no assertion is weakened. |
| P2-1 closed | CONFIRMED | `npc-ntr-view.ts:64` gates the label on `discovered`. `E4A_FIX1_CARD` failed on the old code and passes on the new. |
| P2-2 closed | CONFIRMED | `E4A_FIX1_FORM` failed on the old code at both widths and passes on the new. |
| P2-3 and P3-4 closed | CONFIRMED | The moved E06 checks now run with the sheet visible. E09 inspects the tab, Back and a blocked fixture; 28 samples per width. |
| Regression | CONFIRMED | Builder results at this head: unit 39/39, browser 110/110, gates 7/7 (4,826), smoke 576/576, first download 209,716 B. Claude's own Tester run at this head is recorded in the PR #150 evidence. |

Verdict on the report: accurate. VERDICT PASS stands for G4 of PR #150 at `23e22cd0`. G5 is for dot or Tân.

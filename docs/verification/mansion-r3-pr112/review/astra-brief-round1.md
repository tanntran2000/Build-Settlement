MANSION R3 Astra 6.2: independent review of Mansion PR R3 (Player needs: stress, Lust, Arousal; Concubine and Wife roles; the Wife's death save; Master Suite and Dungeon terms; stress penalty on Order targets).

Rules for this review:
- Review only: do not edit product files, commit, push, comment on GitHub or merge.
- Do not run the full smoke, paired perf or servers. Claude Tester is running gates 1–7 and the full smoke in this worktree now, so ports 4173/4174 are busy: no Playwright runs. Single vitest files are allowed when you need proof.

Target
- Branch `feat/mansion-needs` (pushed, no PR yet), head `a47773e4ca7f01e3e61f3f33512e227d4e281361`, tree `dffc95743124881560bb4133089cd6cb5143d4f0`.
- 6 commits on main `ac47c9cb9957e37a8e0cb2466b54fbf79a8c57fb` (tree `1b9a6b1a892f188400379539a1806c31b90dc0d7`): `f4fb514`, `1dbe2f9`, `0a1b254`, `d205bdf`, `5c517bd`, `a47773e`. 43 files, +997/−158.
- Worktree (read only): `C:/Users/Admin/.t3/worktrees/Build-Settlement/qa-g6-closeout-01`. Confirm HEAD and tree first.

Owner (Tân), verbatim:
- "Thiết kế phòng Mansion"; "Duyệt hết"; "Chọn A1 + S1"; "Ân hạn 8 tuần"; "Duyệt G1"; "Duyệt, giao R1"
- R2: "Dot đã merg và xanh"
- R3: "Giao R3 Step 0"; Step 0: "Duyệt cả 7 theo A"; golden HOLD: "B: lệch mục tiêu"; second golden HOLD: "Duyệt cả hai"; perf HOLD: "Đo nguyên nhân trước"; profile HOLD: "Chấp nhận, đi tiếp"

Binding documents (read fully). All drafts are in `C:/Users/Admin/.t3/local-drafts/mansion-r3/`.
- Spec v0.1: `binding-spec-150131e.md` (SHA-256 `b9c9cdd81e018def94c03cbfc186398df5cb8c25c3e2dd663a0602469d86af76`). R3 reads §6.1 (Concubine, Wife, gate, death save, lifelong), §6.3 (Master Suite, Dungeon), §7 (needs).
- Plan with corrections 1–15: `binding-plan-cce8176.md` (SHA-256 `91c75740af470efca0c19d11fcd04fc701840541ed00ffa7c04c33d2fe524fc0`) = `docs/superpowers/plans/2026-11-28-mansion-rooms.md` at `cce8176` on `docs/mansion-design`. R3 scope: Tasks R3.0–R3.4; Decisions 6 (R3 part), 7 (needs fields), 9 (Wife save), 10 (needs); allowlist "PR R3" plus Step 0 HOLD §13; Review Focus 2 (R3 part), 4, 5; Global Constraints. Corrections 11–15 are R3's owner decisions; standing rules from corrections 3, 4, 7, 8 and 10 still bind.
- Step 0: `STEP0-HOLD.md`, `STEP0-byte-inventory.json`, `step0-answer.md`.
- Builder evidence: `delivery/` (`README.md`, `SHA256SUMS.txt` 341 files, `existing-expectations.diff`, `correction-12/`, `R3.4/` with the paired perf HOLD, `attribution/` profile and the exact-head gate log `R3.4/exact-head-gates-first.txt`).
- `AGENTS.md`.

Check, at minimum
1. **Scope.** Every changed path is in the R3 allowlist or Step 0 HOLD §13. The only changed existing test/fixture bytes are the twelve correction 11 `existingByteChanges` plus the two correction 13 items (golden → SHA-256 `2c3283692ee64aa66910c6687050f24e6fa5dc7c9b7e30b1f33069f83d42fbf1`, `mansion-view.test.ts:30` line), exactly. Other digests, the 121 persistence pins, the golden generator, timeouts and the Hospital-upkeep mutation guard unchanged. No loosened assertion, removed case, partial matcher, new timeout or skip. No ruleset bump, no save upgrade.
2. **Needs (Decision 10, correction 11 item 3, correction 12).** Stress, Lust, Arousal math in integers with the spec-fixed values (grace 8 weeks, Arousal 35/week, Lust requirement max 10, lustPoints 1/2/3, `arousalStressMax`). Penalty `p = floor(10 × max(0, stress − 40)/60)` from opening stress and the closing week's grace test, applied as a target offset: Security drifts toward `max(0, securityTarget − p)`, Authority toward `max(0, authorityTarget − p)`; nothing subtracted after drift. `p = 0` → every Order value and draw byte-identical; city-only report unchanged. Check every reader of Authority/Security after that point (crime, robbery chance, Money).
3. **Report (1A).** `report.mansion` gains, after `authority`: `stress {before,after}`, `arousal {before,after}`, `lust`, `lustRequirement`, `lustPoints`, `graceActive`, in that order, transient. Steward `Needs` row reserved next to `Mansion` and `Household upkeep`; four-row cap kept; others fill loss → gain → muted.
4. **Roles (2A, 4A).** `SET_ROLE` concubine from fucktoy, fewer than 4 else `ROLE_CAP`; wife from concubine with affection ≥ 80 and 2 expert sexExp parts else `WIFE_GATE`; Wife present → `ROLE_CAP`; servant Wife becomes lifelong (no wage, no term) in the same command, all-or-nothing (serialized before/after equal on refusal). Master Suite entry needs an active fucktoy/concubine/wife role; an incumbent whose role ends keeps her bed through notice and renewal; the reader accepts `role: null` in the Suite; staff role in the Suite stays `SUITE_ROLE_ONLY`. Dungeon relief once per week and terms only on intimate-role residents. Every leave path (sell, release, contract end, move to the Hall, `died`) clears role in the same command or week; Concubine count drops; a new Wife can be set after the Wife leaves.
5. **Wife save (5A, Decision 9).** Replaces the fatal path only when a Wife is present; writes `{ kind: 'died', id, name }`, name reserved before offers draw, roster proof valid, health `min(100, health + 20)`, report line; no new random draw; same result on reload; the narrow imported-identity `died` fallback cannot be abused by other saved states. Check through the real portable codec.
6. **Invariants.** LAW-02 (core/simulation pure, UI dispatches commands only), LAW-03 (determinism, no new random stream), LAW-04 (clamps 0–100, no negative Gold, all-or-nothing).
7. **Calibration (7A).** 18/18 cells, R3.3 targets (good: Fucktoy by W8, Concubine by W20, stress < 40 in W9–40; bad: no intimate roles, stress reaches 40 in W12–20), 6/6 levy cases; Bad route uses first-unpaid and reports literal first-zero separately; values TRIAL in `mansion.json`, validated. Reproduce at least one cell.
8. **Performance.** The owner accepted the measured End Week shift (correction 15); do not re-litigate it. Check only that the evidence states the paired data and the profile truthfully, that the isolated `runMansionWeek` median ≤ 0.05 ms holds, and that no R3 code adds avoidable per-NPC or per-End-Week work outside `runMansionWeek`.
9. **UI and copy.** Needs panel, role picker promotions, Suite refusal and Steward row: English only, spec names, mechanics only (all NPCs adult women 18+), disabled reasons, keyboard path from the preceding control at 1280 and 1600 in the browser specs (read the specs; do not run them); no other games named.
10. **Evidence.** Builder gates 1–7 exit 0 at `a47773e` (154 architecture, 3,602 unit in 168 files), `CI=1` smoke 456/456; logs name head and tree; `delivery/SHA256SUMS.txt` matches.

Output
- Write `C:/Users/Admin/.t3/local-drafts/mansion-r3/astra-review/astra-round1.md` (UTF-8, no `?` in place of non-ASCII characters) with: head and tree checked; a per-file ledger; findings P0–P3, each with file:line and why; final line `VERDICT: PASS` or `VERDICT: FAIL` (PASS means no P0–P2).
- Reply in this thread with a short summary: the verdict, the finding counts and the file path.

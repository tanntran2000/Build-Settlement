MANSION R4 Astra 6.2: independent review of Mansion PR R4 (furniture catalog, Money purchase, slots, fit and hobby bonuses, the per-stat furniture cap, Training Yard, Furnish panel, room upkeep by level).

Rules for this review:
- Review only: do not edit product files, commit, push, comment on GitHub or merge.
- Do not run the full smoke, paired perf or servers. Claude Tester is running gates 1–7 and the full smoke in this worktree now, so ports 4173/4174 are busy: no Playwright runs. Single vitest files are allowed when you need proof.

Target
- Branch `feat/mansion-furniture` (pushed, no PR yet), head `9112b09d17d9edc95e788fd7d14ed7afefa0a3b6`, tree `1a44a197a11eb2b9a7fc2c1745cfe40b655b6848`.
- 5 commits on main `3c956f790bfd2e16ddfb5e8cf8cfba616b5cdaa9` (tree `2809ad0ecab5d01de194ce1ee618cc97c5558f07`): `4a02ab3` furniture, `7042a4f` training yard, `6991b2c` Furnish panel, `d258eb8` calibration, `9112b09` per-room furniture sums. 38 files, +1,130/−100.
- Worktree (read only): `C:/Users/Admin/.t3/worktrees/Build-Settlement/qa-g6-closeout-01`. Confirm HEAD and tree first.

Owner (Tân), verbatim:
- "Thiết kế phòng Mansion"; "Duyệt hết"; "Chọn A1 + S1"; "Ân hạn 8 tuần"; "Duyệt G1"; "Duyệt, giao R1"; R3 merge "Dot đã merg và xanh"
- R4 values: his rules "nên để giá tăng theo số buff …" and "… upkeep sẽ càng lớn nhưng đừng để nó quá gây khó khăn cho Player …" (quoted in full in correction 19), then "Duyệt cả hai" (correction 19)
- "Giao R4 Step 0"; Builder model "Đổi Builder thành Sol 6.1 Xhigh fast"; Step 0 "Duyệt cả 7" (correction 20)
- Fixture HOLDs "Duyệt sửa 1 dòng" (21), "Duyệt sửa 2 fixture" (22); anti-loop "Cho sửa thêm 1 vòng" (23), "Cho làm tiếp" (24); keyboard and bundle "Duyệt cả hai" (25); perf "Cho tối ưu 1 vòng" (26), "Chấp nhận, đi tiếp" (27)

Binding documents (read fully). All drafts are in `C:/Users/Admin/.t3/local-drafts/mansion-r4/`.
- Spec v0.1: `binding-spec-150131e.md` (SHA-256 `b9c9cdd81e018def94c03cbfc186398df5cb8c25c3e2dd663a0602469d86af76`). R4 reads §6.3 (Training Yard), §7.2, §8 (furniture).
- Plan with corrections 1–27: `binding-plan-9f883a2.md` (SHA-256 `c1a112c93abd8607025618fe4064a4acf4bd36804c94bd1bdfee4663f739bcef`) = `docs/superpowers/plans/2026-11-28-mansion-rooms.md` at `9f883a2` on `docs/mansion-design`. R4 scope: Tasks R4.0–R4.4, the R4 commands and refusal codes, Decision 7 `training` field, allowlist "PR R4", Review Focus 2, Global Constraints. Corrections 19–27 are R4's owner decisions; standing rules from corrections 3, 4, 7 and 8 still bind.
- Step 0: `STEP0-HOLD.md`, `STEP0-byte-inventory.json`, `step0-answer.md`; HOLD answers `r41-hold-answer.md`, `r42-hold-answer.md`, `r43-hold-answer.md`, `r43-c23-answer.md`, `r43-c24-answer.md`, `r44-perf-answer.md`, `c26-checkpoint-answer.md`, `c26-perf-accept.md`.
- Builder evidence: `delivery/` (`README.md`, `SHA256SUMS.txt` 489 files, `approved-existing-test-diff.patch`, `CALIBRATION-TABLES.md`, `calibration-r4.json`, `R4.4-PERF-HOLD.md`, `c26/`, `final/` gate logs and `gate-summary.json`, `final/bundle-comparison.txt`).
- `AGENTS.md`.

Check, at minimum
1. **Scope and bytes.** Every changed path is in the R4 allowlist or the 26 approved `outsideAllowlist` files (correction 20 item 6). Changed existing test bytes are exactly the 46 correction 20 `existingByteChanges`, the correction 21 line (`mansion-week.test.ts:280` 2500 → 2600) and the two correction 22 setups (`mansion-command.test.ts:79`, `mansion-roles.test.ts:84`); the 27 unchanged pins keep their bytes. No loosened assertion, removed case, partial matcher, new timeout or skip. No ruleset bump, no save upgrade.
2. **Prices and catalog (correction 19).** 2 Money per buff point; the 16 rows exactly as the correction 19 table (effects, BP, prices); Single Bed 5 BP, role +10 % = 1 BP; `furnitureResaleBps` 5000; room `upkeepMilli` `[0, 200, 400]` for all 8 types; upkeep order unchanged (building + rooms, difficulty, Maids' Quarters, Accountant, Comfort-short).
3. **Commands (correction 20 items 1 and 6).** `BUY_FURNITURE`, `MOVE_FURNITURE`, `SELL_FURNITURE`, Mansion `SET_TRAINING { npcId | 'player', skill | null }` disjoint from city `SET_TRAINING { target }`. Money equality leaves 0, one milli short `NOT_ENOUGH_MONEY`, the held robbery excess guard, resale floor; `FURNITURE_LIMIT`, `SLOT_FULL`, `BED_IN_USE`, `TRAINEE_LIMIT`; Single Bed takes no slot (up to 3); every refusal leaves serialized state byte-identical.
4. **Recipients, cap and rounding (correction 20 items 2, 3, 5).** Residence furniture → residents; Training Yard → trainees; Pen and Quill → active Accountant wherever she sleeps, role effects only, fit scales the extra 1000 bps; Dungeon furniture → active Fucktoy/Concubine/Wife. Per resident and stat: sum (hobby included), cap signed magnitude at `furnitureStatCap` 5, one floor of the magnitude, restore sign (−1 × 1.5 → −1); room Player-stat total capped the same way; room and role terms outside the cap; Comfort per room capped at 5, added once, no hobby Comfort. sexExp +N to one part (lowest tier, lowest exp, part order), no new draw. Unpaid upkeep turns furniture off.
5. **Training (correction 20 item 4).** Mansion residents and the Player keep training until changed, cleared or leaving; Hall NPC one closing week, saved post kept, transient roster exclusion, cleared and resumed next week; unpaid week gives no gain; gain 1 (2 at level 3), cap 100, report `gain` = actual delta; limits 2/4/6 with the Player; over-limit or no-Yard import refused through the real codec; pending-renewal import with `weeksLeft > 0` accepted, masked, no place, no gain, no return after Renew; every leave path clears `training` (Review Focus 2).
6. **The optimization (correction 26).** `9112b09` shares furniture sums per room/recipient group with no behavior change: check the claim of 2,162 byte-identical End Week digests against `d258eb8` (reproduce at least one route), no saved cache, eligibility still checked at apply time.
7. **Invariants.** LAW-02 (core/simulation pure, UI dispatches commands only), LAW-03 (determinism, no new random stream), LAW-04 (clamps 0–100, Money/Gold never negative, all-or-nothing), LAW-06 (codec refusals keep the original save).
8. **Calibration (correction 19 item 5, correction 20 item 7).** 18/18 cells; Good Normal ≥ +2.0 and Good Easy ≥ +6.0 Gold a week; Average and Bad in range; affordability routes report-only as specified. Reproduce at least one cell.
9. **Performance and bundle.** The owner accepted the measured perf shift (correction 27) and the bundle overshoot (correction 25); do not re-litigate them. Check only that the evidence states the numbers truthfully, that no R4 code adds avoidable per-NPC or per-End-Week work, and that nothing outside R4 scope adds bundle weight.
10. **UI and copy.** Furnish panel and Training Yard: English only, spec names, mechanics only (all NPCs adult women 18+); any UI quote uses the same rules and inputs as End Week, boundaries included (R3 F3 lesson); disabled reasons with aria-describedby; keyboard paths with real Tab/keys from the preceding control at 1280 and 1600, no programmatic focus or `selectOption` (read the specs; do not run them); no other games named.
11. **Evidence.** Builder gates 1–7 exit 0 at `9112b09` (3,680 unit in 172 files), `CI=1` smoke 461/461; logs name head and tree; `delivery/SHA256SUMS.txt` matches.

Output
- Write `C:/Users/Admin/.t3/local-drafts/mansion-r4/astra-review/astra-round1.md` (UTF-8, no `?` in place of non-ASCII characters) with: head and tree checked; a per-file ledger; findings P0–P3, each with file:line and why; final line `VERDICT: PASS` or `VERDICT: FAIL` (PASS means no P0–P2).
- Reply in this thread with a short summary: the verdict, the finding counts and the file path.

# TASK-08 · review · PR #144 · P7-E E2b.1 long contact

- Kind: review (official independent G4 review, protocol v1.5). A review task never authorises a merge.
- PR: https://github.com/tanntran2000/Build-Settlement/pull/144, branch `feat/p7e-e2b1-long-contact`
- Commit to inspect: `bbcdcf3e203af1c5c77bb33fd4280da0b1bc7bb1` · tree `e1f88dd5cac803419677d8053b2a1fe8b623f72b` (pushed PR head)
- Base: `main` `d1265edd102df4185ddf4a36d9517952ca05f367`. `main` has since moved to `76c5435a` (PR #143, `AGENTS.md` only).
- Binding plan/spec: `docs/superpowers/plans/2026-12-17-p7e-ntr-route.md`, Correction 16 (item 2 and the E2b.1 bullet), and spec v0.10 §5.1.1 on `origin/docs/p7-npc-design` at `9e870f8b`. Step 0 `DETERMINISM.md` long-contact rows: `docs/codex-handoff/carry-over/p7e-e2b-local/` at `8c25605`.
- Thread: a new Codex Cloud thread for PR #144 (one thread per PR).
- Time budget: 90 min
- Output: `docs/codex-handoff/reports/TASK-08.md`

## Context

Two commits:
- `5024b400`: GREEN, 7 paths.
- `bbcdcf3e`: one test line. D001 reads `NPC_NTR` through `unknown` before the cast, as D003 does. The accepted RED line failed `tsc` with TS2352. The owner approved this edit.

RED (accepted, Builder relay `27f87091`): 197 tests, 160 passed, 37 intended failures, all C16_ / E2B1_ / D001–D003. Claude reproduced this in the cloud at `d1265edd`.

Owner decisions (Tân), verbatim:
- "Duyệt cả 5 theo A" (Correction 16)
- "Duyệt gửi r5" (includes the one-line test edit)

Results at the head so far:
- Claude Tester (cloud), gates 1–7: all exit 0; unit 4,561 / 4,561 (209 files); architecture 154 / 154; worktree clean before and after. The cloud smoke could not run (browser revision); it is not evidence.
- Builder (TUF, shared runner), same head:
  - focused GREEN 197 / 197; gates 7/7;
  - `CI=1` smoke 554 / 554;
  - first download 206,873 B gzip;
  - End Week timing S1 median 26.122 ms, S12 31.041 ms (cap 50). Result hashes are equal to E2a.
  - Raw logs: `docs/codex-handoff/carry-over/p7e-e2b1-local/delivery/` at `9fa8e026`.
- Required CI on PR #144: running.

## Checks

1. Data (Correction 16 item 2):
   - `regulars.familiarFace` is `{ basePercent: 10, liveDivisor: 4, postBonusPercent: 15, capPercent: 60 }`.
   - `postClassWeights` has exactly the 16 manager buildings, with keys in the order merchants, luminaries, free, makers, bound.
   - The rows match the Step 0 `DETERMINISM.md` table. Drug-store uses the Slum clientele weights.
2. Threshold:
   - It reads Strangers Live before this event's gain or rerouting, with no rounding of Live / 4.
   - +15 applies only when `venue === 'post'` and her current post is a manager building.
   - An unposted Hall resident keeps the Slum fallback and gets no post bonus.
   - The cap is 60.
   - Check `packages/core/src/ntr/rules.ts` and `packages/simulation/src/npc-ntr-week.ts` for the order of reads and writes.
3. Draws: familiar face, class and name stay draws 1, 2 and 3 of `ntr-regular`. No new draw, salt or draw position. Class weights = post (or venue) weights × existing class populations. Venue weights are unchanged.
4. Validator: base, bonus and cap are integers in [0, 100]; the divisor is an integer in [1, 100]; every post row covers exactly the 16 buildings, with nonnegative integer weights and a positive sum. The error messages are exactly the ones the RED pins.
5. Tests are not vacuous:
   - the 37 RED cases fail at `d1265edd` and pass at the head;
   - the 30 % extra-act edges (`npc-ntr-week.test.ts` around 197–201, `npc-ntr.json` around 225/229) are unchanged.
6. The second commit changes one line of `npc-ntr-data.test.ts` and does not weaken D001.
7. Scope: exactly the 7 paths (`git diff --name-only d1265edd bbcdcf3e203af1c5c77bb33fd4280da0b1bc7bb1`).
   - No E2b.2 work: no text keys, timing helper, tier behaviour or gossip.
   - No dependency, `.github`, timeout, threshold, persistence, UI or save-shape change.
   - The frozen oracle `p7e-e2-main-baseline.json` is untouched.
8. Save compatibility: the catalog field rename from `familiarFacePercent` must not touch any save or snapshot shape (the catalog is static data). Confirm that no save path reads it.

Read-only on code. You may run unit tests and typecheck in the cloud; do not run the full smoke. Report P1/P2/P3 with `file:line`, reproduction and fix. Last line `VERDICT: PASS` or `VERDICT: FAIL`.

# TASK-11 · review · PR #146 · P7-E E2b.2 tier behaviour, Peek cover, gossip, guard bot

- Kind: review (official independent G4 review, protocol v1.6). A review task never authorises a merge.
- PR: https://github.com/tanntran2000/Build-Settlement/pull/146, branch `feat/p7e-e2b2-ntr-behaviour`
- Commit to inspect: `ff34a58db1945ea26bbd87db3ede0a7718396cc2` · tree `327e0f85072483db1e9c01e98c359db6688d4bd4` (pushed PR head)
  - `1db3bf9e` is the E2b.2 commit on `000cf974`: 19 paths, +756/−33.
  - `ff34a58d` is the GitHub "update branch" merge of `main` `6183641e` (PR #145, two e2e lines), done before review so that one review covers the merge head. `git diff 1db3bf9e ff34a58d` equals `git diff 000cf974 6183641e`.
- Base: `main` `6183641ebbb7b2d5ee1e166b462cf6eda01eba44` (0 behind).
- Binding:
  - plan `docs/superpowers/plans/2026-12-17-p7e-ntr-route.md` at `e54faba1` on `origin/docs/p7-npc-design`, Correction 16 items 1, 3 and 4, and Correction 17;
  - spec v0.10;
  - Builder Step 0 `BEFORE-AFTER.md`, `DETERMINISM.md` and `allowlist.json` under `docs/codex-handoff/carry-over/p7e-e2b2-local/` at `f753efe3`.
- Thread: a new Codex Cloud thread for PR #146 (one thread per PR).
- Time budget: 90 min
- Output: `docs/codex-handoff/reports/TASK-11.md`

## Context

- RED was accepted after releases r2–r4 (`a60d2468`): 84 intended failures and 256 passing controls. Claude reproduced this in the cloud.
- GREEN r1 (`38be4c8d`) fixed the Builder's helper syntax. It also corrected four hand-authored expected values in `npc-ntr-behaviour.test.ts`, with owner approval:
  - Ledger of Plenty is legendary, with secondary bonus +4, so management 81 → 85 (the test had 87);
  - distracted floor(85 × 0.7) = 59 (the test had 60);
  - wheat 2120 (the test had 2140).
- Test edits after RED, all approved by the owner:
  - r2: two typing lines;
  - r3: `C16_DATA_DIVISOR` accept input from `EXPECTED` to `currentData()`;
  - GREEN r1: the four values above.
- Claude's cloud GREEN (the same helper and test fix applied to the accepted RED) produced the same tree as the pushed `1db3bf9e`: `0aecea33`.

Owner decisions (Tân), verbatim:
- "Duyệt cả 5 theo A" (Correction 16)
- "A đi" (Correction 17, timing base 000cf974)
- "Duyệt gửi RED r2 E2b.2"; "Duyệt gửi RED r3 E2b.2"; "Duyệt gửi RED r4 E2b.2"; "Duyệt gửi GREEN E2b.2"; "Duyệt gửi GREEN r1"
- standing approval (mailbox v1.6): "Sau này nếu như ko có gì nghiêm trọng cần tôi duyệt thì bạn cứ triển khai với tác vụ kia. Kêu với tác vụ kia cũng vậy" (this review launch and the update from main fall under it)

Builder results (TUF, shared runner) at `1db3bf9e`:
- GREEN 340/340; typecheck 0, lint 0;
- gates 7/7: unit 4,633, architecture 154;
- `CI=1` smoke 554/554; first download 208,159 B gzip (cap 250,000);
- quiet round 1 (5 % / 9 %);
- timing warmed medians, base `000cf974` → candidate: S1 20.782 → 21.639 ms, S12 26.390 → 27.050 ms, B 24.975 → 25.179 ms (all under 50).
- Raw logs: `docs/codex-handoff/carry-over/p7e-e2b2-local/delivery/` at `6e08113f`.

## Checks

1. **Scope.**
   - `git diff --name-only 000cf974 1db3bf9e` is within the 19 allowlist paths.
   - The frozen `p7e-e2-main-baseline.json` is untouched.
   - No persistence, UI, CI, dependency, `.github`, timeout, threshold or save-shape change.
2. **Text data.**
   - `text.unidentifiedMan = "a man"`;
   - `text.confrontation = "{name} has an unanswered confrontation."`;
   - catalog fields, validator rules with the exact messages the tests pin;
   - gossip reuses the existing event template and report variants (no `gossip` variant).
3. **Determinism** (Step 0 `DETERMINISM.md`).
   - New streams only: `ntr-cover`, `ntr-caught`, `ntr-view`, `ntr-excuse`, `ntr-gossip`, each `:<W>:<npcId>`, and each consumed only where the table allows, with the stated call order and strict thresholds.
   - `ntr-regular` draws 1–3 and the E2a/E2b.1 pins are unchanged.
   - No shared cursor between streams.
4. **Absent/distracted post rule.**
   - The same result through `buildItemWeekContext` and through the raw `readonly WorldNpc[]` form of `resolveWorkshopOperation`.
   - No double scaling; equipped skills floored once; working traits kept.
   - Check that the four corrected expected values (85 / 59 / 2120) follow from the unchanged item rules and are not fitted to a product bug.
5. **Tier behaviour.**
   - Tier loss at the integer-mean bond gate.
   - Style score, cover at exact thresholds, caught cap 3, views, public forced-clear Peek.
   - Hidden Leave excuses, approved and let-go paths, Willing jealousy scaling.
   - Every NPC record is copied before any write (R-038).
   - Report or confrontation text never describes acts graphically.
6. **Guard bot.** Tier diagnostics and invariants (`guard-bot/*.ts`) are test support only and change no product behaviour.
7. **Timing helper.** It names `000cf974` as the base, with the identical S1/S12/behaviour-checkpoint inputs on base and candidate. The `across60` timeout is unchanged and the oracle hash is unchanged.
8. **Test edits after RED.** Exactly the r2, r3 and GREEN r1 lines listed above; no assertion weakened.
9. **Update from main.** `ff34a58d` has parents `1db3bf9e` and `6183641e`; it adds only the PR #145 lines and does not interact with E2b.2.

The review is read-only on code. You may run unit tests, typecheck and lint in the cloud; do not run the full smoke. Report P1/P2/P3 findings with `file:line`, reproduction and fix. The last line is `VERDICT: PASS` or `VERDICT: FAIL`.

# TASK-18 · review · PR #151 · P7-E E4b Body history, report lines, Brothel date (UI)

- **Kind:** review. This is the official independent G4 review under protocol v1.6. A review task never authorises a merge.
- **PR:** https://github.com/tanntran2000/Build-Settlement/pull/151, branch `feat/p7e-e4b-ntr-body-history`.
- **Commit to inspect:** `fd2034bbf6144edf4d00ba9134ca13f3ca3e9eee`, tree `715546e709b897d7c9be598cd03ceda5ccdf680b`. This is the pushed PR head. It has two commits on `main` `a098d4d9`:
  - `84250807`: E4b GREEN, 15 paths;
  - `fd2034bb`: the Correction 20 selector fix in `tests/e2e/household.spec.ts`.

  In total: 16 paths, +575 / −26.
- **Base:** `main` `a098d4d962e27c52c590fdae30a208ff6441e96b`. E4a (#150) is merged; the PR is 0 commits behind.
- **Binding documents:**
  - plan at `6c8a5be5`: Corrections 19 and **20**, plus Corrections 4 and 5;
  - spec v0.10 §13 and §13.1;
  - Builder E4 Step 0 (`b792a3f1`: `VIEWS.md`, `BEFORE-AFTER.md`, `E2E-PLAN.md`);
  - E4b `STEP0-CHECK.md`, RED r1 (`f2e7fcb9`) and the GREEN relays under `carry-over/p7e-e4b-local/`.
- **Thread:** a new Codex Cloud thread for PR #151 (one thread per PR).
- **Time budget:** 90 min.
- **Output:** `docs/codex-handoff/reports/TASK-18.md`.

## Context

- **E4b scope.** UI only; no core, simulation, persistence, catalog or save change.
  - `npcBodyView` and the Body history tab:
    - a five-part grid with empty image slots;
    - a details page with Back to grid, previous/next, the `how` segmented bar (Together, Cheating, Shared) with text labels and counts, and act rows with partners;
    - regular names only when discovered; "You" and "Strangers" as pinned;
    - Earlier rows.
  - The History tab drops the per-part counters.
  - Report NTR lines are grouped under the NPC, before the closing intent.
  - Date venue picker: Tavern or Brothel, with the Brothel guard and its disabled reason.
  - Final tab order: Profile, Skills, 18+, Relationship, Body history, History.
- **RED r1** (`f2e7fcb9`, after the authoring fixes in r1 `87bba491`):
  - unit: 56 tests, 14 failed, 42 passed;
  - browser: 138 tests, 40 failed, 98 passed;
  - 0 unexpected.

  Claude reproduced the unit result in the cloud. No test was edited after RED, apart from the Correction 20 line.
- **GREEN.** The focused run passed: unit 56/56, browser 138/138, gates 7/7 with unit 4,843. The full smoke then stopped at the missed pin `household.spec.ts:37`: a non-exact `'History'` selector also matched "Body history".
  - Owner, verbatim: "Duyệt thêm file" → Correction 20 adds `exact: true` on that line only.
  - Claude verified the fix in the cloud with the E4b code: household 2/2.
- **Builder results at `fd2034bb`:** see the relay under `carry-over/p7e-e4b-local/delivery/`.
- **Lessons from TASK-16, applied from the start in E4b:**
  - disclosure-gated labels;
  - transient UI resets when state changes;
  - presence and absence checks run while the view is visible;
  - E09 covers tabs, Back, previous/next and blocked states.

Owner decisions (Tân), verbatim:
- "Duyệt và dọn" (Correction 19);
- "Duyệt thêm file" (Correction 20);
- standing approval (mailbox v1.6): "Sau này nếu như ko có gì nghiêm trọng cần tôi duyệt thì bạn cứ triển khai với tác vụ kia. Kêu với tác vụ kia cũng vậy".

## Checks

1. **Scope.**
   - `git diff --name-only a098d4d9 fd2034bb` is the 15-path E4b subset plus `tests/e2e/household.spec.ts`. All are inside the 22-path union of Corrections 19 and 20.
   - `household.spec.ts` changes only `exact: true` on line 37.
   - No core, simulation, persistence, catalog, dependency, CI, timeout or threshold change.
2. **LAW-02.**
   - `npcBodyView` is pure; frozen and aliased input are not mutated.
   - The date venue goes to the existing `NPC_ACTION`, with `expectedRevision`.
3. **Body history.** The grid and details match spec §13.1 and Correction 4:
   - `how` counts are exact and shown as text;
   - partners are masked until discovered;
   - Earlier rows follow §13.1;
   - an empty body gives zero bars and no fabricated rows;
   - image slots are empty.
4. **Transient UI.**
   - An open details view resets when the NPC or data changes.
   - Back returns focus to the card that opened it, across previous/next.
   - No stale form or selection survives a state change.
5. **History and report.**
   - Only the per-part counters are removed from History; unrelated rows stay, for example "Outsider partners".
   - NTR lines appear under their NPC, before the closing intent, including the Una pin. Reports without NTR are unchanged.
6. **Date venue.**
   - Default Tavern behaviour is unchanged.
   - Brothel needs a built Brothel; the exact reason shows when it is missing.
   - A real Brothel dispatch gives export parity.
   - A stored Brothel refusal survives export and import.
7. **Accessibility.**
   - Six tabs in order.
   - E09 covers every new control at 1280 and 1600, including blocked states.
   - 320/375 reflow passes.
   - Tiers are text.
   - Copy is English, short and non-graphic.
8. **Test integrity.**
   - All eight RED files are unchanged after RED.
   - The only later test edit is the Correction 20 line.
   - No assertion is weakened, and no check is vacuous: each runs while its view is visible.
9. **Bundle.** New UI stays inside the lazy NPC sheet chunk or the report chunk. The first download is under 250,000 B (E4a: 209,716 B).

The review is read-only on code. You may run unit tests, typecheck, lint and build in the cloud; do not run the full smoke. Report P1/P2/P3 findings with `file:line`, reproduction and fix. The last line is `VERDICT: PASS` or `VERDICT: FAIL`.

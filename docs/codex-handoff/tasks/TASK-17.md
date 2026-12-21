# TASK-17 · review · PR #150 · re-review after fix-1 (TASK-16 findings)

- **Kind:** review (official independent G4 re-review, protocol v1.6). A review task never authorises a merge.
- **PR:** https://github.com/tanntran2000/Build-Settlement/pull/150, branch `feat/p7e-e4a-ntr-relationship`.
- **Commit to inspect:** `23e22cd02dc0015c4944e10e80686a2933f8fd60`, tree `919ead50e5ced1819d3164f688499e1176b1efc4`. This is the pushed PR head: one fix commit on top of `f10b82d5`, the head you reviewed in TASK-16. It changes 5 paths, +57 / −5, all inside the 16-path E4a allowlist.
- **Base:** `main` `f2f0227d15939bf5ff252e469b48282f17339d89`.
- **Binding:** as TASK-16, plus the fix release `carry-over/briefs/e4a-fix1-tuf.md` (`fd684991`).
- **Thread:** the PR #150 thread (resume).
- **Time budget:** 45 min.
- **Output:** `docs/codex-handoff/reports/TASK-17.md`.

## Context

TASK-16 (`8e96db90`) returned FAIL with three P2 findings and one P3. Claude confirmed all four in source. Fix-1 ran under the owner's standing approval. Owner, verbatim: "Sau này nếu như ko có gì nghiêm trọng cần tôi duyệt thì bạn cứ triển khai với tác vụ kia. Kêu với tác vụ kia cũng vậy".

The four fixes:
1. **P2-1.** In `npc-ntr-view.ts`, the confrontation card label uses `NPC_NTR.text.unidentifiedMan` whenever the card's lane is not in `discovered`, `strangers` included. The Boundaries grid rows keep `laneName()`, so the Strangers row still says "Strangers". New unit case `E4A_FIX1_CARD`.
2. **P2-2.** `NpcSheet.svelte` wraps `NpcActionsPanel` in `{#key npc.ntr.letGo}`, so an open Intimacy form resets on Let her go. New e2e step `E4A_FIX1_FORM` in E06.
3. **P2-3.** E06's Date and Intimacy absence checks now run before the final export, while the sheet and the "Let go" status are visible. A positive check for a retained action was added.
4. **P3-4.** `auditNtrControls` now measures the focused Relationship tab and "Back to Relationship", then audits a blocked fixture.

The Builder's results at `23e22cd0` are in the mailbox relay under `carry-over/p7e-e4a-local/delivery/`. Claude's Tester run at this head is listed in the PR evidence.

## Checks

1. **Scope.** `git diff --stat f10b82d5 23e22cd0` covers exactly `NpcSheet.svelte`, `npc-ntr-view.ts`, `npc-ntr-view.test.ts`, `npc-ntr.helpers.ts` and `npc-ntr.spec.ts`. No existing assertion is weakened: the removed lines are moved checks, and their assertions are unchanged.
2. **P2-1 closed.** Rerun your TASK-16 reproduction (Shadow view, nothing discovered, a strangers card):
   - the card reads "a man · Encounter · Week 2";
   - the grid's Strangers row reads "Strangers";
   - with `strangers` discovered, the card reads "Strangers · …".
3. **P2-2 closed.** After Let her go, the actions panel remounts. No part selector, Continue or "Cancel intimacy" remains. Retained actions (Talk, Praise, Discipline, Order rest) still show.
4. **P2-3 closed.** E06's absence checks run while the NPC sheet is visible, and they would fail if Date or Intimacy were present.
5. **P3-4 closed.** The E09 audit inspects the tab, Back and a blocked fixture at both widths, with the existing thresholds.
6. **No regression.** Every TASK-16 check that passed still holds.

The review is read-only on code. You may run unit tests, typecheck, lint and build in the cloud. Do not run the full smoke. Report P1/P2/P3 findings with `file:line`, reproduction and fix. The last line is `VERDICT: PASS` or `VERDICT: FAIL`.

# Review of TASK-16 (Claude)

Report: `reports/TASK-16.md` at `8e96db90`.
- Reviewed head: PR #150 head `f10b82d57c34663c4caa4abffed76b2290cded10` (tree `bb9e0ca5…`).
- Launch: T3 Claude on TUF (2) launched it in a new PR #150 thread, `6b28f5cf-aa84-83ec-aa01-6c4331973091`.
- Reviewed by Claude (Orchestrator + Tester, cloud) on 2026-12-21.

| Finding | Mark | Note |
|---|---|---|
| P2-1: an obscured card reveals "Strangers" | CONFIRMED | `npc-ntr-view.ts:13,63`: `laneName()` returns "Strangers" with no discovery check, and the card text uses it. Spec §7.3 and Correction 2 require "a man". The grid row stays "Strangers". |
| P2-2: an open Intimacy form survives Let her go | CONFIRMED | `NpcSheet.svelte:175` mounts `NpcActionsPanel` once. Its local `mode` (`NpcActionsPanel.svelte:10`) is never reset when the action list shrinks. |
| P2-3: E06 absence checks are vacuous | CONFIRMED | The checks at `npc-ntr.spec.ts:108–110` run after `exportLife()`, which has left the NPC sheet. |
| P3-4: E09 skips the new tab and Back | CONFIRMED | `auditNtrControls` never inspects either, and it audits an enabled fixture only. |
| Other checks (scope, LAW-02, context, bundle, RED integrity) | ACCEPTED | Consistent with Claude's cloud runs at that head: unit 38/38, browser 110/110 across the 4 specs, Tester gates 1–7 and smoke 576. |

Verdict on the report: accurate. VERDICT FAIL stands for `f10b82d5`.
- All four findings are in scope.
- Fix-1 was released automatically under the owner's standing approval (`carry-over/briefs/e4a-fix1-tuf.md`, `fd684991`).
- Re-review: TASK-17, in the same thread.

---
name: p6a-items-status
description: "P6-A items COMPLETE 2026-11-14 (#93 core, #94 week rules, #95 UI); main e859177; lessons on Step 0, quiet gates, evidence manifests"
metadata:
  node_type: memory
  type: project
  originSessionId: e7d04773-dfa7-4a71-9bc5-09bb6a13d94b
  modified: 2026-11-14T16:06:05.452Z
---

**P6-A COMPLETE (2026-11-14).** PR A #93 (main 5e9674e), PR B #94 (main 2c04321), PR C #95 (main e859177, tree 49f6b676; main CI 43611865888, 2,488 unit, smoke 370). G6 entries are in tracker commit e6bdde3 on docs/codex-orchestrator-handoff. Evidence: docs/verification/p6a-pr93, -pr94 (3acfafd), -pr95 (058f815) on docs/p6a-items-design. Plan corrections 1–10 are in the plan on that branch (037d7ee).

**Why it matters:** next planned work (per the queue) is P6-B, then P7, Mansion, P6-C; each needs Tân to start it. Open follow-up: wire the DATA-01 error-log refs to call sites (P7).

**How to apply (lessons from P6-A):**
- Always run a Builder Step 0 preflight HOLD listing every existing test a PR changes; Tân approves the exact before → after list. Builder still missed one (P11) in PR C, so expect a late addition.
- Run gates only with nothing else heavy on the machine: never run Astra or another job in parallel with Claude's gates. `lord-health.test.ts:73` (60-week Calm game) sits near its 5 s limit under parallel load; Tân chose "Rerun, no timeout change".
- SHA256SUMS: exclude only the top-level manifest (nested `SHA256SUMS.txt` files must be listed); verify with `git -c core.autocrlf=false archive <commit> <dir>` + `sha256sum -c`. dot held #94 for this.
- dot holds G5 when an owner decision is only an interpretation (Market discount rule); ask Tân before G5 for any Builder "ruling".
- Art: Claude does not draw; see [[claude-orchestrates-codex-draws]]. NPC paper-doll silhouette is an owner-approved Codex reference traced to SVG by the Builder.

Related: [[data-storage-direction]], [[p6-items-design-notes]], [[evidence-in-git-mandatory]].

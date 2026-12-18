---
name: plan-deviations-need-owner
description: "Any deviation from an approved plan, even process-only (e.g. TDD order), goes to Tân before Claude accepts it; dot holds G5 otherwise"
metadata:
  node_type: memory
  type: feedback
  originSessionId: e7d04773-dfa7-4a71-9bc5-09bb6a13d94b
  modified: 2026-11-11T06:04:43.258Z
---

Claude must not accept a Builder's deviation from an approved plan on its own, even a process-only one such as the TDD order (full RED list before implementation). Ask Tân first and record the verbatim answer.

**Why:** On UI-TITLE-01 PR #87 (2026-11-11), the Builder implemented the A2 components before the full RED list existed. Claude said "keep the code, add the tests, note it". dot then held G5 because plan line 134 requires the owner's OK for plan changes and compliance could not be established. Tân resolved it with "Accept the deviation", but the hold cost a full round trip.

**How to apply:**
- When a Builder reports doing something out of plan order, stop and ask Tân with the options (accept or redo) before telling the Builder to continue.
- Record the decision in the evidence README and the PR body.
- Never relabel later RED runs as pre-implementation RED.

Related: [[evidence-in-git-mandatory]], [[t3-orchestrator-role]].

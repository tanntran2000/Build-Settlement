---
name: evidence-in-git-mandatory
description: "Tân 2026-11-10 — every PR's exact-head evidence must be committed under docs/verification/<wp>-pr<N>/ before G5; only dot or Tân merges"
metadata:
  node_type: memory
  type: feedback
  originSessionId: e7d04773-dfa7-4a71-9bc5-09bb6a13d94b
  modified: 2026-11-17T13:47:34.356Z
---

Tân (2026-11-10), after the Codex-period audit: "tôi đồng ý việc Dot hoặc tôi sẽ là người merg" and "tôi đồng ý cách lưu của bạn lên git. Hãy đưa nó lên làm mục bắt buộc để từ sau các agent sẽ làm theo cách này". Written into AGENTS.md G5 + new §6 by PR #86.

**Why:** dot's action review refused to merge PR #85 until gate logs and the 375 px trace were inspectable; Codex kept PR B evidence local-only and ran merges itself.

**How to apply:**
- Before sending any PR to dot, commit `docs/verification/<wp-id>-pr<N>/`: README (head, tree, base, results table), gate 1–7 log as `.txt` (`*.log` is git-ignored), smoke/unit totals, scripts + raw results + a sample artifact (hash the rest), review verdicts with T3 ids. Link it from the PR body; refresh on every head change.
- Read the whole spec (including Risks) and every plan B4/verification item before rulings or G5 (PR #85 lesson).
- Check UTF-8 survives (Vietnamese quotes) before committing.
- Never merge; dot or Tân merges. See [[t3-orchestrator-role]], [[codex-orchestrator-handoff-2026-11]].

- Evidence-copy lesson (#92, 2026-11-13): when curating Builder drafts into git evidence, include the measurement scripts (*.mjs/*.py) and at least one raw artifact for every measurement (bundle, perf); list the rest with SHA-256 in LOCAL-ONLY-ARTIFACTS.txt. dot holds G5 otherwise (AGENTS.md §6.2).
- PR-body lesson (#99, 2026-11-17): dot wants a clickable hyperlink to the evidence folder (`https://github.com/<repo>/tree/<full-sha>/docs/verification/<wp>-pr<N>`) and to the evidence commit in the PR body, not just the path as text.

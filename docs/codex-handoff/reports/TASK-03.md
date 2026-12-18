# TASK-03 · G4 review of PR #143

Head ce8ac0fa24a0c8c77b220a1543c6efea2e3faa6e · tree ffa31bb37bdadec0a881468b385ec3b81c3e4c3d
Mailbox 997286e3a0f2032489d8d2d6e9396db0157adcb2 · 2026-12-18 UTC · GPT-6 Codex Cloud · scheduled fallback after 100 minutes without a report

| Check | Result | Evidence |
|---|---|---|
| Scope | PASS | Detached HEAD and tree matched. git diff --numstat e762c9d0 HEAD returned only AGENTS.md +3/−2. git diff --check exited 0. No CI or code changes. |
| G5 | Partial | AGENTS.md:61–62 requires written delegation, approved scope, mailbox merge task with Human approval, same-head Cloud PASS, Tester pass and §6 evidence, current green CI, up-to-date base and matching GitHub head. Missing approval or stale evidence blocks merge. |
| Separation | PASS | Lines 61–62 retain exclusions for Orchestrator, Builder and Tester, own authorship, self-approval and protection bypass. LAW-08 unchanged. |
| Consistency | FAIL | G4:60 and §4:67–70 remain compatible. G6:63 and §6:110 still require the tracker update. Mailbox v1.2 forbids the new operation. |
| Quotes | PASS | Python strict UTF-8 read and equality checks against all three TASK-03 quotes passed, exit 0. No replacement character or question mark in changed lines. |
| Evidence | PASS | AGENTS.md:108 matches mailbox README.md:29 on report path and commit SHA. |

## Findings

**P2 · AGENTS.md:62 conflicts with docs/codex-handoff/README.md:16,48.** Even with every G5 condition satisfied, the mailbox prohibits any PR merge. Its ban on merging the mailbox itself at line 9 should remain. Suggested wording for G5 — “Cloud delegation remains inactive until the mailbox protocol explicitly permits a separate merge task under all G5 conditions. Review tasks never authorize merge.” Coordinate the protocol update separately. Assign G6 tracker publication to an authorized writer, since Cloud can only publish reports.

**P3 · AGENTS.md:62 leaves enforcement of the final head check implicit.** A client can read head A, then issue an unconditional merge after a push of B. This would violate the stated rule. Suggested wording — “Require a server-side expected head SHA equal to the approved task SHA and enforced up-to-date base protection. If unsupported or mismatched, HOLD and refresh review and evidence for any new head.”

## Limits

This PR would delegate authority to the reviewer. This report exercises no such authority. Compared quotes to the task and existing text only. No live branch settings, CI runs or merge operations verified. Documentation review only, no product tests or G5 certification.

VERDICT: FAIL

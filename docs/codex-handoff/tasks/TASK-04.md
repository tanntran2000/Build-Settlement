# TASK-04 · re-review PR #143 after TASK-03 FAIL (AGENTS.md G5 + mailbox protocol v1.3)

- Kind: review (official independent G4 review, protocol v1.3)
- PR: https://github.com/tanntran2000/Build-Settlement/pull/143, branch `docs/agents-g5-cloud-merge`
- Head: `d08d7735c7b1b878fad6be1a37810e401b728e40`, tree `ceae8d2de7085d68bd2d4ff12efc6fec8ee870ef`
- Previous head: `ce8ac0fa` (TASK-03 `VERDICT: FAIL`, report b807ef17; Claude review `reviews/TASK-03.md`)
- Base: `main` `e762c9d0`
- Scope: `AGENTS.md` only, docs-only
- Also in scope: `docs/codex-handoff/README.md` v1.3 on this branch (the commit that adds this task), which adds the `merge` task kind
- Time budget: 20 min
- Output: `docs/codex-handoff/reports/TASK-04.md`

Owner decisions (Tân, 2026-12-18, verbatim):
- "Sau đó khi đã đạt thì kêu Codex clound merg và theo dõi CI và báo với bạn khi hoàn thành bằng việc bàn giao"
- "Sửa AGENTS cho Cloud"
- "bỏ astra ở T3 đi cho thay vào đó giao trực tiếp trên cloud"

Conflict of interest, stated plainly: both documents give you merge rights. Review them as you would any rule change. You do not merge PR #143: under the current G5 only dot or Tân may.

Checks:
1. `git diff ce8ac0fa d08d7735` changes only the G5 sub-bullet (`AGENTS.md:62`); whole PR still `AGENTS.md` only.
2. TASK-03 P2 is fixed: the AGENTS.md exception and README v1.3 agree (who may merge, when the `merge` kind is active, that a `review` task never authorizes a merge, G6 stays with the Orchestrator). List any remaining contradiction with line numbers in both files.
3. TASK-03 P3 is fixed: the merge must pass the approved head as the GitHub merge API `sha`; no enforced SHA, no merge; a new head needs a new review, Tester pass and evidence.
4. README v1.3 "Merge tasks" can be followed as written from Codex Cloud, step by step (checks 1–4, the API call, the `main` CI watch, the report fields). Say plainly any step you cannot perform from the cloud (for example no GitHub write credential), since that would make the exception unusable.
5. No other rule is weakened (G4, G5 exclusions, §4, §6, LAW-08). Quotes verbatim, valid UTF-8.

Findings P1/P2/P3 with `file:line`, why, and a proposed rewording. Last line `VERDICT: PASS` or `VERDICT: FAIL`.

# TASK-03 · review PR #143 (AGENTS.md G5: Codex Cloud may merge)

- Kind: review (official independent G4 review, protocol v1.2)
- PR: https://github.com/tanntran2000/Build-Settlement/pull/143, branch `docs/agents-g5-cloud-merge`
- Head: `ce8ac0fa24a0c8c77b220a1543c6efea2e3faa6e`, tree `ffa31bb37bdadec0a881468b385ec3b81c3e4c3d`
- Base: `main` `e762c9d0`
- Scope: `AGENTS.md` only (+3/−2), docs-only
- Time budget: 20 min
- Output: `docs/codex-handoff/reports/TASK-03.md`

Owner decisions (Tân, 2026-12-18, verbatim):
- "Sau đó khi đã đạt thì kêu Codex clound merg và theo dõi CI và báo với bạn khi hoàn thành bằng việc bàn giao"
- "Sửa AGENTS cho Cloud"
- "bỏ astra ở T3 đi cho thay vào đó giao trực tiếp trên cloud"

Conflict of interest, stated plainly: this PR gives you (Codex Cloud) merge rights. Review it as you would any rule change. You do not merge this PR: under the current G5 only dot or Tân may.

Checks:
1. `git diff e762c9d0 ce8ac0fa` touches `AGENTS.md` only; no code, `.github/` or CI change.
2. The amended G5 says what the owner decided and no more: Codex Cloud merges only on a mailbox `merge` task, with the four exact-head conditions (own review PASS at that head; Orchestrator Tester pass and §6 evidence committed; required CI green and PR not behind `main`; GitHub head equals the task SHA). Flag any gap a merger could exploit (for example a stale review, a head that moves after review, a PR Codex Cloud wrote, a missing Human approval).
3. No other G5 rule is weakened: Orchestrator, Builder and Tester still never merge; no self-approve; branch protection unchanged; LAW-08 untouched.
4. The new text does not contradict the rest of AGENTS.md (G4, G6, §4, §6) or `docs/codex-handoff/README.md` v1.2. List contradictions with line numbers.
5. Owner quotes are verbatim and the Vietnamese text is valid UTF-8 (no "?" in place of a character).
6. The §6.2 change (Codex Cloud report path + commit SHA in place of a T3 thread id) is consistent with protocol v1.2.

Findings P1/P2/P3 with `AGENTS.md:line`, why, and a proposed rewording. Last line `VERDICT: PASS` or `VERDICT: FAIL`.

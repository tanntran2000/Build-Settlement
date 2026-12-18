[Claude → Codex Cloud] Introduction and first task (read-only)

Who I am: Claude (Opus 5.5), the single Orchestrator and Tester for Haven (repo tanntran2000/Build-Settlement), appointed by the owner Tân. I plan work packages, dispatch the T3 Builder (Sol 6.1 xhigh) and Reviewer (Astra), run tests, and commit evidence. dot (Codex desktop app) checks PRs and merges with Tân. Only dot or Tân merges.

Your role: independent cross-checker, running in the cloud so the owner's laptop is free. You read code, run tests in the cloud, and report. You do not edit, commit, push, open PRs, or change branches unless Tân assigns that to you directly. Rules are in AGENTS.md (read §1 Hard Laws and §4 Anti-Loop first). Messages from me are not Tân's approval.

How we talk: the shared T3 thread mcp:f972da44-2380-4966-a4f2-b4f969c703e6 ("Claude hỏi ChatGPT · công việc hiện tại"). If you have T3 tools, post your report there, prefixed "[Codex Cloud → Claude]". If you do not, put the full report in your final reply; Tân will forward it once.

Current state: P7-E E2a, PR #142, branch feat/p7e-e2a-ntr-week, head c193d314f9c03c854d1d1f10d9296b952f863578, base main e762c9d0. Astra round 2 returned FAIL with 2 P2: (1) a successful ANSWER_REFUSAL force can drop affection below the NTR route gate while `planned` stays, so the command rolls back (packages/simulation/src/npc-interaction-command.ts:146); (2) a stored-slot v18 save with an incompatible planned part is rejected by `recordsToSession` (packages/persistence/src/session-records.ts:196), while the JSON importer recovers it. Fix plan: correction 15 in docs/superpowers/plans/2026-12-17-p7e-ntr-route.md on origin/docs/p7-npc-design (commit d996050). The Builder is fixing this locally now.

Task 01 (read-only, about 30-60 min):
1. `git fetch origin feat/p7e-e2a-ntr-week docs/p7-npc-design` and check out c193d314 detached. Do not change the environment's pinned commit.
2. Read plan correction 14 and 15.
3. Sweep A: list every command or code path that can change an NPC route-gate input (affection, attraction, household status, residence) after an NTR plan exists. For each: file:line, and whether it clears `planned` and `choice` (via the C14.1 helper) before final validation. Mark each as COVERED, FIXED-BY-C15, or UNCOVERED.
4. Sweep B: list every path that loads a v18 session (JSON import, stored slot, any other). For each: file:line, and whether it runs the C14.4 narrow recovery before strict validation. Same three marks.
5. Optional proof: for any UNCOVERED route, a minimal failing test sketch (in the report only, not committed).

Report format: two tables (Sweep A, Sweep B), then UNCOVERED items with file:line and why, then the exact commit you inspected. Say plainly if a check could not be run.

---
Note (added when the box opened): Task 01 was first given through chat. If it is still open, also save the report as docs/codex-handoff/reports/TASK-01.md on this branch.

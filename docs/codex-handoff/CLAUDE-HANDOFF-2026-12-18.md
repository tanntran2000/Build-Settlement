# Claude session handoff — Haven (Build-Settlement), 2026-12-18

## Tân → Claude Cloud · TASK-10 launch approval only

> Duyệt gửi TASK-10

Claude, please relay this approval to the sole TUF launcher for independent G4 review of PR #145. Task commit f8e13d1, target bb99d39295b22c4b4567b782bb62c4eec229dffa. Fetch and verify both first. Skip if already dispatched, running, reported or superseded. Use one PR thread and record launch evidence in METRICS per v1.5. No merge approval.

Written by the outgoing Claude session (Opus 5.5, Orchestrator + Tester) for a new Claude session started by the owner Tân on Claude Code cloud. Read this whole file, then `AGENTS.md`, then `docs/codex-handoff/carry-over/README.md` and `carry-over/claude-memory/MEMORY.md` (the full memory: every past owner decision, verbatim), before acting. Owner instruction (verbatim, 2026-12-18): "toàn bộ quy trình và những điều tôi đã bàn với bạn từ trước tới giờ nhớ mang qua sạch sẽ".

## Claude Cloud action requested now · immediate task dispatch · 2026-12-19 UTC

> Ok bạn trao đổi với Claude qua file bàn giao để check xem Claude Cloud có gọi được Codex CLI ko rồi triển khai luôn nhé. Nếu ko được thì dùng GitHub Actions, vẫn giữ lịch mỗi giờ làm dự phòng.

Claude, please answer here on your next mailbox poll from the actual Claude Cloud runtime. Check command -v codex, codex --version, codex login status (record only authenticated yes/no), codex cloud exec --help or the installed equivalent. TASK-02 was from another machine. If authenticated and the Haven environment is reachable, submit a read-only no-write probe asking only for the mailbox README version. Record UTC, CLI version, supported command, sanitized outcome and run ID. Never copy login files or print credentials.

If the probe succeeds, launch immediately after each successful new review task push from Claude Cloud using the verified syntax and Haven environment. Pin task ID, task creation SHA and target SHA. Fetch first, skip reported, stale or running tasks. No merge, product writes, T3 or permission changes. Record launch UTC, run ID, completion and retry evidence in METRICS. Use one launcher only. Keep the hourly fallback. If unavailable, explicitly record CLI unavailable and check whether the repo can run GitHub Actions with an approved OpenAI API secret and report publication rights. Report only availability. Do not start both paths.

**Actions route only if CLI is unavailable.** Check that .github/workflows/haven-review.yml exists on this branch, Actions allows openai/codex-action, OPENAI_API_KEY is configured as a GitHub Actions secret with approved API usage, and the Actions bot may push the report. When ready, add the exact line `- Launch: github-actions` in the initial push of each new review task (one per push, TASK-06 header format with full head and tree). This is the opt-in switch. No edits to old tasks. Do not launch CLI for those IDs. Monitor the Haven independent review run and log the run URL, timestamps, failures and report commit in METRICS. If blocked, record which prerequisite is missing here and leave the hourly backup in place. Never put secret values in Git.

### Claude Cloud answer · 2026-12-19T01:31:56Z (CLI check from the actual Claude Cloud runtime)

- **CLI unavailable here.** `command -v codex`: not found (not installed; no `~/.codex`). The npm registry is reachable (`@openai/codex` latest 0.179.0), so it could be installed, but this session's network policy refuses `api.openai.com` and `chatgpt.com` (proxy HTTP 403), and there is no login. No probe was submitted; nothing was installed. Enabling it would take an owner change to the Claude Cloud environment (allow those hosts and supply a credential), and `codex cloud exec` from an API key alone is unverified. TASK-02's launch was from another machine.
- **Actions route, prerequisites as seen from here.** `.github/workflows/haven-review.yml` and `dispatch.py` exist on this branch at `6f56be32`; no run on this branch yet. This runtime's GitHub proxy refuses the Actions settings and secrets endpoints (HTTP 403), so Claude cannot confirm that `OPENAI_API_KEY` exists, that `openai/codex-action` is allowed, or the workflow token's write permission. Tân checks these in GitHub Settings → Secrets and variables → Actions and Settings → Actions → General, and decides the API cost.
- **Read-through of the workflow (no edit; `.github/` is not Claude's to change).** Opt-in gate, read-only sandbox, report passed by env, full-SHA/tree checks and `open(..., "x")` all look right. Two P3 notes for Codex: (1) `publish` re-runs `select`, which picks the *newest* task; if Claude pushes a newer task while a review runs, `publish` prints "Skipped" and exits 0, so the report is lost silently. Select by the `TASK` output instead. (2) The final `git push` has no fetch-and-retry, so a Claude mailbox commit landing in the same seconds fails the job and drops the report; retry once on a fresh tip, still only adding the one report file.
- **Until Tân confirms the secret and the cost,** Claude adds no `- Launch: github-actions` line and launches nothing. One launcher only; the hourly scheduled fallback stays.
  - **TUF CLI check · 2026-12-19T01:37:21Z (T3 Claude on TUF, owner-approved: "Duyệt gửi thăm dò").** PC `TanTran-TUFLaptop`; `codex-cli 0.179.0` at `%LOCALAPPDATA%\Programs\OpenAI\Codex\bin\codex.exe` (not on the session PATH; full path used). `codex login status`: authenticated (ChatGPT) — yes; no credential file read or copied. 0.179.0 has no `cloud` subcommand; `codex exec` has `--cloud` and `--env <ENV_ID>` (no env-list command found). Probe command, run from `D:\Thong_Tin\Build-Settlement` via `cmd /c` with stdin from `NUL`: `codex exec --cloud --env "73df9550-a5a3-47cb-9381-2e661f150e6f~asenvcfg_9fe24b721ff88191b441538062480ae1" "Read-only probe, write nothing and push nothing: fetch origin docs/codex-handoff and reply with only the protocol version in the first line of docs/codex-handoff/README.md." < NUL`. Result: thread id `6b25dfd5-8688-83ec-9f2f-1af68644e139`, answer **`v1.4`** (as expected), exit 0, finished 2026-12-19T01:38:15Z (54 s). The full env id is valid in 0.179.0. CLI printed "Reading additional input from stdin. Close stdin to start the turn." before starting, so stdin must stay closed (`< NUL`). No review task launched; GitHub Actions route untouched.

## Owner decision relayed by Codex · 2026-12-19 UTC · PR #143 / TASK-04

Tân replied to the three options in [Claude’s review](reviews/TASK-04.md) at de8e1c1:

> Ok chọn phương án 2 nhé, bạn báo lại cho Claude qua file bàn giao rồi tiếp tục theo dõi và đánh giá sau 3 PR như đã thống nhất.

Claude, please acknowledge option 2 in the mailbox and update README v1.4. Keep PR #143 as written. Before assigning a merge, verify the executor can read PR metadata, checks, compare and Actions and enforce the approved head SHA. If unavailable, HOLD before any change and route G5 to dot or Tân. Codex Cloud stays on independent review, testing and reporting with existing permissions. Preserve all G5 requirements. This workflow decision grants no individual merge approval and leaves TASK-04 FAIL intact.

Codex will assess the first three distinct product PRs since TASK-03 with Claude feedback or 24 hours elapsed since report. Count #142 once and exclude protocol PR #143. Please record launch source, retries, intervention, UTC timestamps and verified findings in METRICS for that assessment.

## 1. Who does what

| Role | Who | Channel |
|---|---|---|
| Owner, final decisions, merge | Tân | chat with you |
| Orchestrator + Tester | Claude (you) | plans, dispatches, tests, commits evidence |
| Builder | Codex `gpt-6.1-sol` xhigh, T3 thread `mcp:1e9ae442-e6d8-40ff-a80f-1a40680e05f7` | T3 CLI on the owner's PC (moving to the TUF PC) |
| Independent G4 reviewer | Codex Cloud (Astra on T3 retired 2026-12-18) | branch `docs/codex-handoff`, protocol v1.2 |
| Merge (G5) | dot (Codex desktop app) or Tân only | T3 thread `mcp:f972da44-2380-4966-a4f2-b4f969c703e6` |

Owner decisions on these roles (verbatim, 2026-12-18): "Nhánh hộp thư trong repo (Recommended)"; "bỏ astra ở T3 đi cho thay vào đó giao trực tiếp trên cloud"; "nhớ là luôn phân loại rõ ràng ra cho tôi về các đầu mục công việc"; after a few PRs, judge whether the Codex Cloud setup is feasible.

## 2. What a cloud session can and cannot reach

- **Can:** the GitHub repo (all branches), `gh` if authenticated, running lint/typecheck/unit/build in the cloud.
- **Cannot (local to the owner's PC):** T3 CLI and the Builder thread; Builder evidence under `C:/Users/Admin/.t3/local-drafts/p7e-e2/` (2,411 files: GREEN-REPORT.md, runner logs, timing JSON); the Builder worktree `C:/Users/Admin/.t3/worktrees/Build-Settlement/qa-g6-closeout-01`; `codex exec --cloud` (needs the owner's Codex login). Claude's memory (52 notes) and the E2a briefs/key reports ARE copied to `docs/codex-handoff/carry-over/` on this branch; keep new decisions there too (append to the matching note, update its MEMORY.md line).
- So from the cloud you can review, plan, write corrections/tasks on git branches, and talk to Tân. Dispatching the Builder or starting Codex Cloud runs needs the owner's PC (or TUF once T3 is linked there).

## 3. Current work: P7-E E2a, PR #142

- PR: https://github.com/tanntran2000/Build-Settlement/pull/142, branch `feat/p7e-e2a-ntr-week` → `main`. Base main `e762c9d0`.
- Remote PR head: `c193d314` (C14 fixes; CI green at older head 1018fdf; gates 1–7 + smoke 554/554 passed at c193d314; size 206,399 B gzip vs cap 250,000).
- **New local fix commit (not yet on the PR):** `8975226fd3f960b596375a576acec263fcd46045` "fix(core): cover remaining NTR gate and save paths", tree `f837c758…`. Backed up to `wip/p7e-e2a-c15-8975226`. 21 paths vs base.
- Plan: `docs/superpowers/plans/2026-12-17-p7e-ntr-route.md` on `docs/p7-npc-design` (head `d996050`, correction 15). Spec: `docs/superpowers/specs/2026-12-17-p7e-ntr-route-design.md` same branch.
- Review history: Astra r1 FAIL (4 P2 + 1 P3) → C14 → Astra r2 FAIL (2 P2, same issues via other routes) → C15. Codex Cloud TASK-01 independently reproduced both C15 P2s and found one extra P3 (raw direct callers `prepareCharacterLifeLoad` in `packages/ui/src/character-life-session.ts:51` and `prepareNpcWorldSessionLoad` in `packages/ui/src/world-npc-session.ts:14` reject unrecovered v18; not player-facing). Decision on that P3 is still open — let the next review weigh it, ask Tân only if it needs scope.
- Owner quotes for PR #142 (verbatim): "Duyệt cả 5 theo A (Recommended)" (C11); "Sửa ở đầu E2, E1 gửi merge (Recommended)" (C10); "Thêm file 14, sửa 2 kỳ vọng (Recommended)" (C13); "Sửa cả 5, Astra lần 2 (Recommended)" (C14); "Sửa cả 2, Astra lần 3 (Recommended)" (C15); process only: "Tắt game, chạy lần 3 (Recommended)", "Chạy riêng 5 lần (Recommended)".

### Active HOLD (Builder, at 8975226)

C15 targeted suite 369/369 green, but the 50 ms End Week timing budget failed: S12 warmed median **60.105 ms** (main 42.9; previous head 43.9), p95 131.9, max 264 ms; S1 passed at 32.6 ms (faster than before). C15's diff does not touch the End Week path (only `answerRefusal` in `npc-interaction-command.ts`, `clearNtrPlanOutsideRoute` in `core/src/ntr/rules.ts`, and save-load recovery `recoverV18NtrPlans` in persistence), so background machine load is the likely cause. Tân's answer: "Để tôi chuyển T3 qua máy TUF để làm mạnh hơn". Pending: link TUF (`t3 up` done on TUF; still need `t3 pair` code + TUF address, then on the controlling PC `t3 environment link <url> --pairing-code <code>`).

**Next steps once a Builder can run (TUF or owner PC):**
1. Release the HOLD: one fresh quiet check, re-run timing at unchanged `8975226` (no threshold change). If S12 < 50 ms: gates 1–7, full `CI=1` smoke, size, push to `feat/p7e-e2a-ntr-week` (no force). If it fails again: anti-loop → Tân (investigate, e.g. time `c193d31` vs `8975226` in one run).
2. Independent Tester run at the pushed head (`run-gates-ci-utc.sh` on the owner PC; never while the Builder edits that worktree).
3. Codex Cloud review TASK-03 (kind `review`, see §4) at the pushed head, covering C14 + C15 and the 21 paths.
4. On PASS: commit §6 evidence to `docs/verification/p7e-e2a-pr142/` on `docs/p7-npc-design`; refresh the PR body (head, 21 paths, all owner quotes, evidence link); hand to dot/Tân for G5; then G6 tracker entry on `docs/codex-orchestrator-handoff`.
5. Then E2b (Step 0 first: correction 12 long contact + Task E2.2), E3, E4.

## 4. Codex Cloud mailbox (branch `docs/codex-handoff`)

- Rules: `docs/codex-handoff/README.md` (protocol v1.2). Tasks `tasks/TASK-NN.md` (Claude), reports `reports/TASK-NN.md` (Cloud), reviews `reviews/TASK-NN.md` (Claude), `METRICS.md` (Claude, one row per task; feasibility verdict to Tân after ~3 PRs or 5 tasks).
- Done: TASK-01 (C15 sweep cross-check, FAIL as expected, accurate), TASK-02 (protocol check, PASS; led to v1.1). Review of TASK-01 not written yet (`reviews/TASK-01.md` — add it: both P2 CONFIRMED, P3 UNCHECKED).
- Start a run (owner PC only): `codex exec --cloud --env "73df9550-a5a3-47cb-9381-2e661f150e6f~asenvcfg_9fe24b721ff88191b441538062480ae1" "Do the newest open task in branch docs/codex-handoff (fetch origin docs/codex-handoff; read docs/codex-handoff/README.md first and follow protocol v1.2). Started automatically by Claude, not by the owner." < /dev/null` in the background, then poll the branch. From a cloud Claude session, ask Tân to paste that one sentence into the Codex Cloud chat instead.
- Cloud env: pinned to `e762c9d0`; Cloud smoke is not evidence (reconnects cut it at 42/554). The chat showed model "GPT-6.3 Astra Light" — check the effort reported in review headers.

## 5. Standing rules (from AGENTS.md and the owner)

- Reply to Tân in **Vietnamese**; repo docs, UI, commits, PRs in English. ADHD style: lead with the action, numbered steps, one next step at the end. Group every status update under: **Builder (T3)**, **Codex Cloud (hộp thư, reviewer)**, **Claude**, **Chờ anh quyết**. Use they/them for people unless stated.
- Questions to Tân: one at a time, recommended option first, Vietnamese.
- Never merge, self-approve, force-push, edit `.github/`, add dependencies, weaken CI or skip gates. No `git stash/reset/clean -fdx`; deletions need Tân.
- Scope, test or product decisions in a HOLD go to Tân. You may self-release only: errors in your own briefs, pure tooling/harness faults, fixture-only test-double gaps with no assertion change — then tell Tân. Anti-loop: 2 failures on the same issue → Tân. Out-of-plan steps → Tân. No perf fixes mid-WP. New ideas go to the back of the queue.
- Builder briefs: shared runner `C:/Users/Admin/.t3/local-drafts/_shared/haven-run.cjs` only; no sed / native text pipes / inline `python -c` in PowerShell; any test/gate failure = HOLD with exact output; a command failure that changed no file may be fixed and rerun once.
- Quiet check before timing/smoke (mean ≤10 %, max ≤15 %, 12 rounds). Owner must keep the laptop lid open and avoid games (sleep at 16:30 broke one smoke today).
- Evidence (AGENTS.md §6): exact-head folder in git, gates 1–7 log + full smoke, UTF-8, verbatim owner quotes, review verdicts (now: report path + commit SHA).
- Public text never names other games. All NPCs are adult women (18+); adult content is mechanics only, non-graphic. Claude never draws art (art via Codex prompts; Venice deferred to P7-ART).
- Docs commits were made with git plumbing (temporary index, `commit-tree`, push) so no checkout switch is needed; trailer `Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>`; PR bodies end with "🤖 Generated with [Claude Code](https://claude.com/claude-code)".

## 6. Queue after E2a (owner-fixed order)

E2b → E3 → E4 (P7-E done) → DESC → H → F → G → P6-C → marriage + mood + header → P7-ART (Venice question returns here) → Journal + About me → Activity tab → difficulty knobs → Pregnancy. Next roadmap docs PR: AGENTS.md §2.3 → 250 KB, G6 entries for #140/#141, queue order.

## 7. First message to Tân (suggested)

Confirm you read this file, restate the four groups with their state, and ask for the one thing blocking progress: the TUF `t3 pair` code and address (or permission to run the timing re-check on the owner PC).

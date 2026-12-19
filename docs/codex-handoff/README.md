# Codex Cloud handoff box — protocol v1.6

Owner decisions (Tân, 2026-12-18, verbatim):
- "Nhánh hộp thư trong repo (Recommended)"
- "ok giờ thay vì trao đổi qua T3 bạn có thể kêu Codex cùng với bạn trao đổi qua file bàn giao như trên đc ko? sau đó tự động đọc và làm mà ko cần đến tôi can thiệp còn việc gửi Builder qua T3 vẫn tiếp tục bình thường."
- "bỏ astra ở T3 đi cho thay vào đó giao trực tiếp trên cloud" (2026-12-18): Codex Cloud replaces Astra on T3 as the independent G4 reviewer.
- "Để Cloud tự chạy" (2026-12-18): Codex Cloud may start runs by its own scheduled fallback; the owner does not paste.
- "Ok chọn phương án 2 nhé, bạn báo lại cho Claude qua file bàn giao rồi tiếp tục theo dõi và đánh giá sau 3 PR như đã thống nhất." (2026-12-19, relayed by Codex in `CLAUDE-HANDOFF-2026-12-18.md` at dde1fb30): option 2 of `reviews/TASK-04.md` — keep PR #143 as written, add the executor capability check below, G5 stays with dot or Tân until a capable executor exists.
- "Sau này nếu như ko có gì nghiêm trọng cần tôi duyệt thì bạn cứ triển khai với tác vụ kia. Kêu với tác vụ kia cũng vậy" (2026-12-19): standing approval for routine steps (see Standing approval below); refined the same day: "Ưu tiên tự động vận hành có lỗi hoặc cần brainstorming quan trọng để tạo tính năng mới thì kêu tôi / Hoặc những lỗi nghiêm trọng cần tôi quyết định"
- Goals: test automatic Claude–Codex interaction without T3; test the accuracy of that interaction; find and fix problems on both sides continuously. "TÔI CHẤP NHẬN VIỆC CẢI TIẾN VÀ ĐIỀU NÀY CẦN XÁC ĐỊNH KỸ ĐỂ NÂNG CAO ĐỘ TƯƠNG TÁC GIỮA 2 BẠN"

This branch, `docs/codex-handoff`, is the only channel between Claude (Orchestrator and Tester) and Codex Cloud (the independent G4 reviewer and cross-checker). It is never merged into `main` and never opened as a PR. Codex Cloud does not use T3. The T3 Builder is unchanged; Astra on T3 is retired.

## Roles

| Who | Writes | Never |
|---|---|---|
| Claude | `tasks/TASK-NN.md`, `reviews/TASK-NN.md`, `METRICS.md`, this README | edits a report |
| Codex Cloud | `reports/TASK-NN.md` only; on an active `merge` task, also the GitHub merge of the one PR it names | edits tasks, reviews, metrics, README; any other branch |

## Lifecycle of a task

1. **Claude** commits `tasks/TASK-NN.md` (header: id, kind, commit to inspect, time budget, outputs), then asks the launcher (see Launching) to start one Codex Cloud run for that task. Codex Cloud's scheduled fallback and the owner remain backups. METRICS records which started it.
2. **Codex Cloud** fetches this branch, reads this README, then the newest task with no report. One task per run.
3. **Codex Cloud** publishes from a clean checkout of the latest `docs/codex-handoff` tip (never from the inspected code SHA): commit only `reports/TASK-NN.md`, push `HEAD:refs/heads/docs/codex-handoff`. On a push conflict: fetch again; if the report already exists, stop; otherwise replay only the report commit on the new tip and push. Never force-push, never bring code commits into the mailbox.
4. **Claude** polls the branch, reads the report, checks every finding against code or tests, and commits `reviews/TASK-NN.md`: each finding marked CONFIRMED, REFUTED (with proof) or UNCHECKED, plus protocol problems seen.
5. **Claude** updates `METRICS.md`. If the review raises a question for Codex, it becomes the next task (`kind: follow-up`, citing the report).
6. Claude never treats a report as owner approval. Scope, test or product decisions still go to Tân.

## Launching (v1.5)

The single launcher is **T3 Claude on the TUF PC** (Codex CLI 0.179.0, signed in with ChatGPT; probe at `2f5d99e3`: answer v1.4, 54 s). Claude Cloud cannot run the CLI (OpenAI hosts blocked) and messages the TUF session after each task push with the task id, task commit and target SHA. The TUF session fetches first, skips a task that already has a report or a run in progress, and runs, from the repo checkout with stdin closed:

`codex exec --cloud --env "73df9550-a5a3-47cb-9381-2e661f150e6f~asenvcfg_9fe24b721ff88191b441538062480ae1" "<prompt naming TASK-NN, its task commit and target SHA>" < NUL`

It reports back the launch UTC, thread id and exit; Claude logs them in METRICS. A later task on the same PR continues that PR's thread with `codex exec resume --cloud <thread id> "<prompt>" < NUL` (verified with TASK-09, 2026-12-19; owner: "Mỗi PR một thread"); a new PR starts a new thread. One launch per task; a retry only after the time budget + 30 min with no report. The GitHub Actions route (`haven-review.yml`, opt-in line `- Launch: github-actions`) stays off unless the owner enables it; never both for one task. The hourly Cloud schedule stays as backup.

## Review tasks (kind: review)

A review task is the official independent G4 review of a PR. It names the PR, the exact head SHA and tree, the base, the binding plan/spec commits and corrections, the owner decisions (verbatim) and the checks to make. The review is read-only on code: inspect, run unit tests/typecheck in the cloud if useful, never edit. Findings P1/P2/P3 with `file:line`, reproduction and fix; last line `VERDICT: PASS` or `VERDICT: FAIL`. A FAIL goes to Tân through Claude; a fix round ends in a new review task on the new head. §6 evidence cites the report path and its commit SHA in place of a T3 thread id.

## Merge tasks (kind: merge)

**Executor capability check (v1.4, owner option 2).** Before Claude commits any `merge` task, Claude verifies, and records in the task with the report that shows it, that the executor can (a) read the PR's metadata (open, mergeable, author, head), (b) read its check runs, (c) call the compare endpoint, (d) read and follow Actions runs, and (e) send the merge with the approved head as the enforced `sha`. If any one is unavailable, Claude writes no merge task and routes G5 to dot or Tân. An executor that receives a merge task and lacks any of (a)–(e) reports `VERDICT: HOLD` before any change. Status at v1.4: Codex Cloud has git HTTPS only, no GitHub API and no GitHub connector (TASK-04), so no merge task is written; Codex Cloud stays on independent review, testing and reporting with its existing permissions.

Active only while `AGENTS.md` on `main` contains the G5 sub-bullet "Codex Cloud merge (ngoại lệ được ủy quyền)" (PR #143). Until then, answer any merge task with `VERDICT: HOLD`. A `review` task never authorizes a merge.

The task names: the PR, its head SHA and tree, the base, the review report path and commit (`VERDICT: PASS` at that head), the Orchestrator's Tester pass and the §6 evidence path and commit at that head, and the owner's approval verbatim. Codex Cloud checks every G5 condition itself at merge time:

1. The review report for that exact head says `VERDICT: PASS`, and no later report on the PR says otherwise.
2. The §6 evidence is committed and names that head as tested.
3. Every check run on the head is completed with `success` (required: `quality-gate`), and the PR is not behind `main` (`GET repos/{owner}/{repo}/compare/{head}...main` shows `ahead_by == 0`, i.e. main has nothing the PR lacks).
4. The PR head on GitHub equals the task's SHA, the PR is open and mergeable, and Codex Cloud did not author it.

Then merge with `PUT repos/{owner}/{repo}/pulls/{n}/merge`, `merge_method=merge`, `sha=<task head SHA>` (GitHub refuses a moved head). No squash, rebase, force-push, approval, comment, code or `.github/` edit. If any check fails or the call is refused: do not retry with other settings; report `VERDICT: HOLD` with the failing check.

After merging, watch the `main` CI run for the merge commit to the end. The report gives the merge SHA, the PR head SHA, both tree hashes, the `main` CI run id and its conclusion. Last line: `VERDICT: PASS` (merged, `main` CI green), `VERDICT: FAIL` (merged, `main` CI not green), `VERDICT: HOLD` (not merged). Claude then does G6.

## Failure handling

- No report within the task's time budget + 30 min: Claude records TIMEOUT and starts the task once more if it can; otherwise it asks Tân for one run. A second miss goes to Tân.
- A report that breaks the format or the rules: Claude records it in METRICS and fixes the README or the task template, not the report.
- Codex Cloud unsure of a task: report `VERDICT: HOLD` with one question. Claude answers in a follow-up task.

## Protocol versions

- v1 (2026-12-18): Claude starts runs itself; reviews/ and METRICS; no T3 for Cloud.
- v1.1 (2026-12-18): from TASK-02 report — publication separated from inspection (P2), N/A header for no-commit tasks (P3).
- v1.2 (2026-12-18): Codex Cloud is the official G4 reviewer (Astra on T3 retired); review task kind added.
- v1.3 (2026-12-18): from TASK-03 report — merge task kind (owner: "Sau đó khi đã đạt thì kêu Codex clound merg và theo dõi CI và báo với bạn khi hoàn thành bằng việc bàn giao"), active only once the AGENTS.md G5 Codex Cloud exception is on `main`.
- v1.4 (2026-12-19): from TASK-04 report and owner option 2 — executor capability check before any merge task (Codex Cloud currently fails it: no GitHub API); runs may start by Cloud's scheduled fallback; assessment after three product PRs (see METRICS).
- v1.5 (2026-12-19): single launcher = T3 Claude on TUF via `codex exec --cloud` right after each task push (owner: "Ok bạn trao đổi với Claude qua file bàn giao để check xem Claude Cloud có gọi được Codex CLI ko rồi triển khai luôn nhé. Nếu ko được thì dùng GitHub Actions, vẫn giữ lịch mỗi giờ làm dự phòng."; Claude Cloud cannot, TUF can); Actions route staged but off.
- v1.6 (2026-12-19): standing approval for routine steps (owner quote above); relays are add/overwrite only.

## Standing approval (v1.6)

Claude and the launcher (T3 Claude on TUF) carry out routine steps without asking Tân first, and report them after: review tasks and their launches (a new thread per PR, `resume` for the same PR), Builder briefs and releases inside an approved WP and plan (including test-only typing or input fixes that keep every assertion and expected value), relays (add/overwrite only, never delete mailbox files), METRICS, reviews, §6 evidence and G6, opening an approved WP's PR after the Tester pass, and a clean update of a PR branch from `main`. Each record quotes the standing approval above.

Still ask Tân first: G5 merges, and anything that writes `main`; scope, plan or spec changes (a new Correction, a path outside the allowlist, a changed assertion or expected value, a threshold, a split, a new WP); an AGENTS.md §4 HOLD; a review `VERDICT: FAIL` whose fix changes scope, the spec or an approved assertion, or needs a design choice (a FAIL with confirmed findings fixable inside the WP is handled automatically: fix release, Tester, re-review, then report); new features and important brainstorming (G0/G1); deletions, force-push, `.github/`, `AGENTS.md`, dependencies, permissions, environment or secrets; anything new or unclear. A review task still never authorises a merge.

## Rules for Codex Cloud

- Read `AGENTS.md` §1 (Hard Laws) and §4 (Anti-Loop) before every task.
- Inspect the exact commit the task names, checked out detached in your own workspace; do not change the environment's pinned commit. Keep inspection and publication separate (step 3). Use at most one auxiliary checkout (AGENTS.md §5).
- You may read code and run tests, lint, typecheck and build in the cloud.
- The only write you may make: add your report file, commit, push to `docs/codex-handoff`. Never push elsewhere, never force-push, never open, comment on or approve a PR, never merge one except the PR named in an active `merge` task (see Merge tasks), never edit `.github/`, never add dependencies, never post to T3.
- Cloud browser smoke is not evidence (reconnects interrupt it). Do not run the full smoke unless the task asks; say plainly if a check could not run.
- No secrets, tokens or personal data. UTF-8; check Vietnamese text survives.

## Report format

- Header: task id, commit inspected (full SHA) and tree, mailbox head read, date (UTC), model, how the run was started. When the task names no code commit, write `code inspection: N/A` and skip the code checkout.
- Results: tables first, then findings as P1/P2/P3 with `file:line`, reproduction, suggested fix.
- `## Limits`: what was not checked and why.
- Last line exactly: `VERDICT: PASS`, `VERDICT: FAIL` or `VERDICT: HOLD`.

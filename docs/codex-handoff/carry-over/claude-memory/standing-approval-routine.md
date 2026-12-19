---
name: Standing approval for routine steps
description: Tân 2026-12-19 — Claude and T3 Claude on TUF proceed with routine steps without asking; only serious items go to Tân
type: feedback
---
Owner (Tân), 2026-12-19, verbatim: "Sau này nếu như ko có gì nghiêm trọng cần tôi duyệt thì bạn cứ triển khai với tác vụ kia. Kêu với tác vụ kia cũng vậy"

Refined the same day, verbatim: "Ưu tiên tự động vận hành có lỗi hoặc cần brainstorming quan trọng để tạo tính năng mới thì kêu tôi / Hoặc những lỗi nghiêm trọng cần tôi quyết định"

**Why:** each routine send needed Tân twice (cloud chat + TUF session), which stalled the pipeline (TASK-10 waited ~15 min; RED r2–r4 each waited).

**How to apply** (Claude cloud and T3 Claude on TUF alike):

Proceed without asking, and report after:
- briefs and releases to the Builder inside an approved WP and plan (RED, GREEN, gates, smoke, push of the WP's feature branch), including test-only typing or input fixes that keep every assertion and expected value;
- Codex Cloud review tasks and their launches (new thread per PR, resume for the same PR);
- relays (add/overwrite only), METRICS, reviews, §6 evidence, tracker G6;
- opening the PR of an approved WP after the Tester pass; updating a PR branch from `main` when the merge is clean.

Still ask Tân first (serious):
- G5 merge (dot or Tân only), anything that writes `main` directly;
- scope, plan or spec changes: a new Correction, a path outside the allowlist, a changed assertion or expected value, a threshold, a WP split, a new WP (G1);
- an AGENTS.md §4 HOLD (second failed attempt on one issue: AGENTS.md requires reporting it to the Human);
- a review VERDICT FAIL whose fix would change scope, the spec, an approved assertion or expected value, or needs a design choice. A FAIL with confirmed findings that can be fixed inside the WP without any of these is handled automatically: fix release, Tester, re-review, then report;
- deletions (worktrees, evidence, branches), force-push, `.github/`, AGENTS.md, dependencies, permissions, environment or secrets;
- new features and important brainstorming (G0/G1);
- anything the owner has not decided before, or anything unclear.

**TUF session confirmation:** Tân confirmed in the T3 Claude on TUF session, verbatim: "Đồng ý áp dụng quyền duyệt sẵn" (2026-12-19).

**Batching (quota):** Tân 2026-12-19, verbatim: "có thể gom nhiều thứ lại làm 1 lần đc ko? làm nhỏ vầy tốn quota quá" → "Ok làm vậy đi". Report to Tân only at G5-ready, serious errors needing a decision, or brainstorming; per PR do update-from-main BEFORE review, then Tester + PR + one review + evidence in one pass; TUF messages Claude only at run end (pushed or HOLD); fix small execution errors in the cloud first and send one complete release; batch mailbox commits.

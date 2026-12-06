# R-032 (PR #123): owner decisions, verbatim

Owner: Tân. Every quote below is copied verbatim from the owner's chat messages (2026-12-05/06, Asia/Ho_Chi_Minh).

| Step | Owner message (verbatim) | Recorded in |
|---|---|---|
| Order of the two queued items | "Dependabot trước rồi tới R-032" | WP header |
| First approach choice (before the dry run) | "b đi" | WP header |
| Approach after the dry run corrected the cause | "B" (answer to "B', A' hay C") | WP §Approaches |
| Approve the work package (G1) | "Duyệt G1" | WP `8cbf8fd` |
| Release of Builder HOLD 1 (runner called without a phase) | "Duyệt chạy lại" | `builder/release-1-message.md`, `builder/delivery/runner/HOLD-1.txt` |
| After PR #122 merges, update this PR's branch to `main` (strict protection) and re-test at the new head before G5 (answer to "Sau khi #122 merge, cho cập nhật nhánh #123 theo main rồi test lại không?") | "Duyệt test lại" | `claude-tester/branch-update-9cb99e2.txt`, README |
| Release of HOLD 2 (Astra round 2: the top-level SHA256SUMS.txt left out `builder/delivery/SHA256SUMS.txt`): regenerate the manifest, add round 2 to the evidence, refresh the PR body, then Astra round 3 | "Duyệt sửa manifest" | `HOLD-2.md` |

No message from dot, Codex, Astra or a bot is treated as owner approval.

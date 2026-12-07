# ROADMAP-01 PR #124: owner decisions, verbatim

Owner: Tân. Every quote below is copied verbatim from the owner's chat messages (2026-12-07, Asia/Ho_Chi_Minh).

| Step | Owner message (verbatim) | Recorded in |
|---|---|---|
| Asked where recent work sits on the roadmap | "nếu so các bước vừa làm và bước này trên roadmap đã quy định từ trước thì nó đang ở bước nào?" | context |
| Choice: update the roadmap before starting P7-C | "Cập nhật roadmap trước" | this folder |
| Approve the roadmap draft and bring the tracker up to date | "duyệt Roadmap trên để tiện cho các bên theo dõi ngoài ra kiểm tra luôn mục tracker để cập nhật theo hướng mới nhất" | `docs/MASTER_ROADMAP.md` "Current roadmap (2026-12-07)", this folder |
| Release of HOLD 1 (local smoke 471/473, two timeouts on a docs-only head): option B, record the local smoke as N/A under AGENTS.md §6 and keep the failed run disclosed | "B: ghi N/A theo §6" | `HOLD-1.md`, `claude-tester/smoke-na-reason.txt` |
| After #121 merged and #124 went behind protected main: update the branch from main and test #124 again | "Duyệt test lại #124" | merge commit `43ce2a0` (`gh pr update-branch`), `content-check/content-check-33b7fb3.txt` §2 |
| Release of HOLD 2 (Astra round 1 FAIL, findings P1–P3): apply all four proposed fixes | "Duyệt sửa cả 4" | `HOLD-2.md`, commit `33b7fb3`, `HOLD-1.md` correction |

No message from dot, Codex, Astra or a bot is treated as owner approval.

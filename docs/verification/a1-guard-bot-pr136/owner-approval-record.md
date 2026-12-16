# A1 guard bot PR #136: owner approvals

Owner: Tân. Every quote below is verbatim and listed in order. Each was given in the Claude chat, as an answer to one of Claude's AskUserQuestion dialogs or as a typed message. No message from dot, Codex, Astra or a bot counts as owner approval.

| # | Quote | Decision | Recorded in |
|---|---|---|---|
| 1 | "Duyệt cả 4 theo đề xuất, làm bot sau P7-D" | Bots and writing proposal: guard bot right after P7-D, before P7-E | spec `242f3d3` header |
| 2 | "Viết spec A1 đi" | Write the A1 spec | spec `242f3d3` header |
| 3 | "C: Sửa hết lỗi trong A1" | Every game bug the bot finds is fixed inside A1 | spec `242f3d3` (decision 10) |
| 4 | "Duyệt spec A1 (Recommended)" | G1 approval of the spec | spec `242f3d3` |
| 5 | "Duyệt plan, giao Step 0 (Recommended)" | G1 approval of the plan; start Step 0 | plan `2e56275` |
| 6 | "Duyệt cả 6 theo đề xuất (Recommended)" | The six Step 0 decisions | Correction 1 `853fe0c` |
| 7 | "Mở 2 hàm ra, làm tiếp (Recommended)" | Two core re-exports (`deepFreeze`, `createSeededRandom`) | Correction 2 `c19cc9e` |
| 8 | "Thu nhỏ bộ cố định (Recommended)" | Smaller fixed set, so it stays within the 30 s budget | Correction 3 `cd002a4` |
| 9 | "Dạy bot 5 cách, chạy lại (Recommended)" | Generator reach G01–G05 | Correction 4 `962b323` |
| 10 | "Chấp nhận 45/48, đi tiếp (Recommended)" | Accept 45/48 coverage; no more generator work | Correction 5 `764f4c7` |
| 11 | "Giữ nguyên, chạy tiếp đi" | Keep the planned 500-seed run (about 4 h 17 min) | A1.4 brief `brief-a14.md` |
| 12 | "Chạy lại smoke 1 lần, pass thì push (Recommended)" | Smoke 553/1 at `9482eab` (390 px Start-screen timeout): one full rerun, push if it passes | Correction 6 `7ec80fa`; `brief-a14-rerun.md` |
| 13 | "Sửa cả 6" | Astra round 1 FAIL: fix F1–F6 | Correction 6 `7ec80fa` |
| 14 | "Sửa cả 4, Astra lần 3 (Recommended)" | Astra round 2 FAIL: fix R1–R4 (R5 included) | Correction 7 `b78caaf` |
| 15 | "Sửa nhỏ R2, Astra xem lại riêng R2 (Recommended)" | Astra round 3 FAIL (one P2 on R2): R2b only; Astra round 4 on R2 only | Correction 8 `b4e3542` |
| 16 | "Chạy riêng test 5 lần, rồi chạy lại smoke 1 lần (Recommended)" | Smoke 553/1 at `d642dda` (`outside.spec.ts` Start-screen timeout): a targeted ×5 repeat, then one full rerun | `brief-fix3-rerun.md` |
| 17 | "Mở DEPS-04 nhỏ: chỉ nâng semver lên 7.8.6 trong lockfile (Recommended)" | Required CI audit fails on GHSA-rfgr-cjwv-66j6, published after the last green run. Fix it in a separate lockfile-only WP, not in this PR | DEPS-04 WP `9a3c00d` on `docs/deps-04` |
| 18 | "Merge main vào nhánh A1, chạy lại kiểm tra (Recommended)" | After DEPS-04 PR #137 merges, merge `main` into this branch. Run fresh CI and a full re-test, because re-running the old CI would reuse the old checkout | `brief-merge-main.md`; merge `32472f7` |
| 19 | "Chạy lại smoke 1 lần, giữ máy thức (Recommended)" | The Builder smoke at `32472f7` was 552/2: both failures hit at the moments the laptop woke from sleep. One full rerun, with a keep-awake hold | `brief-merge-smoke-rerun.md`; `MERGE-REPORT.md` |
| 20 | "Chạy lại smoke 1 lần, anh giữ máy mở nắp (Recommended)" | The Tester smoke at `32472f7` was 553/1 (`ERR_NETWORK_IO_SUSPENDED` during a laptop sleep). One Tester smoke rerun, with the lid kept open | `claude-tester/smoke-rerun-32472f7.txt` |

Two messages from the owner, verbatim, about merge state: "136 đã merg và xanh" and "136 đã xanh và merg". When Claude checked, PR #136 was still open. The first message matched DEPS-04 PR #137, which was merged with main CI green. The second matched PR #136's fresh CI, which was green at `32472f7`. Neither was treated as a G5 decision. The owner also relayed: "Dot báo 136 chưa đủ điều kiện merf".

Earlier standing rules also applied:

- "mấy phần hiệu năng nên để làm sau sau khi tổng hợp xong và đầy đủ hết thông tin rồi làm 1 lần giờ tiếp tục build mới đi" (no performance fixes in the middle of a WP).
- Claude's own clarification of Correction 7 item 1 was a brief error, not an owner decision. It is recorded in Correction 8 and in `builder/local-drafts/brief-fix2-r1-answer.md`.

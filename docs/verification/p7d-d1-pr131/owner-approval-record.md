# P7-D PR D1 (#131): owner approvals

Owner: Tân. Every quote is verbatim, in order, as given in the Claude chat (answers to Claude's AskUserQuestion dialogs, or typed messages), except rows 4–7, which the owner gave in the Builder's T3 thread. No message from dot, Codex, Astra or a bot is treated as owner approval.

| # | Quote | Decision | Recorded in |
|---|---|---|---|
| 1 | "Duyệt P7-D, NPC-VOICE làm ngay sau P7-D" | G1 approval of the P7-D spec v0.1; NPC-VOICE follows P7-D | spec `4881a19` |
| 2 | "Duyệt plan, giao D1" | G1 approval of the P7-D plan; hand PR D1 to the Builder | plan `dab4006` |
| 3 | "Duyệt cả 5 theo A (Recommended)" | Step 0 HOLD: the five D1 decisions, all option A | Correction 1 `ae2e89a` |
| 4 | "Use run: for passing checks (Recommended)" | RED: expected-pass checks run as `run:` phases (T3) | Correction 2 `2d7e10e` |
| 5 | "Defer those fixture/hash edits to GREEN (Recommended)" | RED: society-v17 fixture and hash edits move to GREEN (T3) | Correction 2 `2d7e10e` |
| 6 | "Approve the 49→101 pin correction (Recommended)" | RED: upgrade-v15 save growth pin 49 → 101 (T3) | Correction 2 `2d7e10e` |
| 7 | "Preserve the historical input shape (Recommended)" | RED: v14-load historical argument keeps three keys (T3) | Correction 2 `2d7e10e` |
| 8 | "Sửa 2 chỗ test (Recommended)" | GREEN HOLD: v16-load test oracle fix | Correction 3 `fda43c0` |
| 9 | "Cho sửa cả loại lỗi này (Recommended)" | GREEN HOLD: oracle key-order class fix | Correction 4 `ead0d78` |
| 10 | "Sửa 2 dòng + cùng loại (Recommended)" | GREEN HOLD: missing `bonds` in test projections | Correction 5 `2017890` |
| 11 | "Sửa code, giữ test 15 (Recommended)" | GREEN HOLD: one `structuredClone` for npcs + bonds | Correction 6 `e5518c5` |
| 12 | "Sửa 7→8 + cùng loại (Recommended)" | GREEN HOLD: `world:bonds` record count 7 → 8 | Correction 7 `d820329` |
| 13 | "Thử lại bằng cách khác (Recommended)" | GREEN HOLD 6: the Builder's 7 → 8 edit command failed in PowerShell before running (no file changed); retry another way | Correction 7 `d820329` (no new correction) |
| 14 | "Thêm file, mang bonds theo (Recommended)" | GREEN HOLD: `TileManagement.svelte` carries `bonds` | Correction 8 `46433fc` |
| 15 | "Thêm file + gom phần còn lại (Recommended)" | GREEN HOLD: `world-npc-session.test.ts` joins; collect the rest | Correction 9 `b802278` |
| 16 | "Thêm file, thêm trường (Recommended)" | GREEN HOLD: W015 adds `lastRefusedWeek: null` | Correction 10 `e1d2691` |
| 17 | "Xóa dòng trống, chạy lại (Recommended)" | Gate 1 HOLD: drop EOF blank line | Correction 11 `ab78e78` |
| 18 | "Sửa 7→8, chạy lại (Recommended)" | Smoke HOLD: `storage.spec.ts:113` 7 → 8 | Correction 12 `22b7d92` |
| 19 | "Chạy lại smoke rồi push (Recommended)" | Smoke stopped by a report edit; re-run, then push | Correction 13 `7af6f6a` |
| 20 | "Builder sửa P1 + 2 P2 + P3 (Recommended)" | Astra round 1 FAIL: fix all four findings | Correction 14 `914d6fd` |
| 21 | "Sửa `1 as const`, đi tiếp (Recommended)" | Fix HOLD: typecheck literal in U005 fixture | Correction 15 `59a6723` |
| 22 | "Sửa 2 P2 rồi review vòng 3 (Recommended)" | Astra round 2 FAIL: fix both P2, then round 3 | Correction 16 `88c88e1` |

Standing rule also applied: "mấy phần hiệu năng nên để làm sau sau khi tổng hợp xong và đầy đủ hết thông tin rồi làm 1 lần giờ tiếp tục build mới đi" (no performance fixes mid-WP).

# HEADROOM-01 PR #129: owner approvals

Owner: Tân. Every quote is verbatim, in order, as given in the Claude chat (answers to Claude's AskUserQuestion dialogs, or typed messages). No message from dot, Codex, Astra or a bot is treated as owner approval.

| # | Quote | Decision | Recorded in |
|---|---|---|---|
| 1 | "Cứ làm theo hướng cũ miễn thật kỹ và chắc" | Keep the original headroom direction; be thorough | WP G1 |
| 2 | "Tải sau màn báo cáo (Recommended)" | Lazy-load the week report body | WP G1 |
| 3 | "Trả về 200.000 B (Recommended)" | First-download cap returns to 200,000 B | WP G1 |
| 4 | "Tải sau + giữ nút ở ngoài (Recommended)" | Plan next week stays in the eager shell | WP G1 |
| 5 | "Ok duyệt" | G1 approval of the WP (`b45a9ff`) | WP G1 |
| 6 | "Cho làm tiếp, sửa nháp gọn hơn (Recommended)" | Step 0 HOLD 1: continue with a smaller draft | Correction 1 (`88d19e9`) |
| 7 | "Chuyển luôn signedMilli (Recommended)" | Move `signedMilli` to `report-labels.ts` | Correction 1 |
| 8 | "Giữ locked, chỉ bỏ onnextweek (Recommended)" | Keep the `locked` prop; remove only `onnextweek` | Correction 1 |
| 9 | "Thêm 3 file, chỉ đổi chỗ tìm nút (Recommended)" | Three test files added; locator change only | Correction 1 |
| 10 | "Sửa hợp đồng test trước" | RED HOLD 2: fix the test contract first | Correction 2 (`15b2e33`) |
| 11 | "Focus chỉ ở 1280px (Recommended)" | Focus checks at 1280 px only | Correction 2 |
| 12 | "Mở HOLD, đọc file trực tiếp (Recommended)" | Open the HOLD; read files directly | Correction 3 (`a17d396`) |
| 13 | "Cho dùng Get-Content (Recommended)" | Builder may use literal Get-Content reads | Correction 3 |
| 14 | "Cho làm GREEN (Recommended)" | Start GREEN after Claude's RED dry-run | Correction 3 |
| 15 | "Đếm 'không tải lại' (Recommended)" | GREEN HOLD 3: H005 counts "no reload" (`firstLoadRequests`) | Correction 4 (`c6435e6`) |
| 16 | "Dừng, xem lại toàn bộ" | GREEN HOLD 4: stop and review everything | Correction 5 (`17e0fcb`) |
| 17 | "A đi" | Take option A for robbery focus | Correction 5 |
| 18 | "Giờ tôi đi ngủ hãy cứ làm đi" | Continue autonomously; stop at any HOLD | Standing instruction |
| 19 | "A2: focusLifeReport về đúng code cũ (Recommended)" | GREEN HOLD 5: `focusLifeReport` back to the base body exactly | Correction 6 (`b7e9701`) |
| 20 | "Thêm file 12, chờ báo cáo hiện (Recommended)" | CI fail 48919582911: add the helper as path 12; tests wait for the lazy report | Correction 7 (`4a40db9`) |

Standing rule also applied: "mấy phần hiệu năng nên để làm sau sau khi tổng hợp xong và đầy đủ hết thông tin rồi làm 1 lần giờ tiếp tục build mới đi" (no performance fixes mid-WP).

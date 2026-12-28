# P7-H H2 — fix-1

Pushed head: `789dd9e5d0be6be49e3e97c07ec34cf60f209ff2`, branch `feat/wander-screens`.
Tree: `4c48f25756d1cc6240025bee9b9efbdd5841469f`. Base: `0e803b4bf4689addf07eb7630ad0877834f38835`. Remote bằng HEAD; worktree sạch.

Phạm vi: hai sửa lỗi theo brief fix-1, trong standing approval “Duyệt file và test H2”; point 29 áp dụng cho chọn nhà. Không mở PR, review hay merge. Các commit cũ giữ nguyên.

```text
3b7fb36447b2ac5b55847f6a75074b39b66f5908 test(ui): cover home selection and outing text recovery
789dd9e5d0be6be49e3e97c07ec34cf60f209ff2 fix(ui): keep home selection and recover outing text
```

| Lỗi | RED đã thấy trước code | GREEN |
|---|---|---|
| P2 — home box | Hai browser cases còn option rỗng khi có nhà | Duyệt mọi option ở fixture có một hoặc hai nhà trống: text, reason, aria-disabled và nhà thực tế của NPC sau Persuade đều khớp; kích hoạt nút bị chặn bằng bàn phím không đổi state. Placeholder chỉ còn khi không có nhà. |
| P3 — outing-text | Unit thiếu loader hồi phục; reminder và city letter không hiện sau khi mạng trở lại | Loader dùng chung chia sẻ promise, bắt lỗi, ghi PANEL_LOAD_FAILED một lần và bỏ promise lỗi; lần đổi session/report phase thử lại. Request thứ hai tải thành công; không có pageerror hay UNHANDLED_REJECTION. End Week/Plan next week dùng được. |

RED: 1 unit fail / 29 pass; 4 browser fail. GREEN: unit mới trong file đạt 30/30; bốn browser cases mới đạt 4/4. RED commit `3b7fb364`; GREEN commit `789dd9e5`. Logs: red-unit, red-browser, green-cases.

| Gate | Kiểm tra | Kết quả trên pushed head |
|---|---|---|
| 1 | Diff check | exit 0 |
| 2 | Lint | exit 0 |
| 3 | Typecheck | exit 0 |
| 4 | Architecture policy | exit 0 |
| 5 | Architecture tests | exit 0 |
| 6 | Unit | exit 0 |
| 7 | Normal build | exit 0 |

Unit **6528/6528**; architecture **154/154**; browser **148/148**. Browser gồm outing.spec.ts, first-download.spec.ts, lipstick.spec.ts, character-life-navigation.spec.ts; normal build trước browser, --trace off. Không chạy full smoke. Logs gate-1 đến gate-7 và browser.

character-life-navigation.spec.ts: 67/67; first-download.spec.ts: 11/11; lipstick.spec.ts: 41/41; outing.spec.ts: 29/29.

First download sau fix-1: **235318 B gzip**, trên H2.0 **1243 B**, còn **257 B** dưới trần +1500 B. H2.0 = 234075 B từ packet Step 0 `3c059e32`; trước fix-1 = 235224 B từ delivery `6c0b80cf`. Cùng phương pháp gzip các eager module scripts, modulepreloads và stylesheets trong dist/index.html; outing-text vẫn lazy. Xem logs/first-download.txt.

Chỉ sáu file H2: bốn file sản phẩm AcquaintanceCard.svelte, CharacterLifeShell.svelte, SoloWeekReport.svelte, lazy-panel.ts; hai file test H2 outing-view.test.ts và outing.spec.ts. Không đổi body của test cũ; helper fixture thêm seed tùy chọn, mặc định 42 giữ nguyên. Không đổi rule, copy, core describe.ts, schema, budget, timeout hay fixture lịch sử. Dòng thay đổi (thêm + xóa, không JSON): sản phẩm 26, tests 122. Không có ảnh mới hay golden file cần làm lại.

Ghi nhận sửa lỗi tooling/test: chờ card lazy trước khi đọc options; fixture dispatch dùng seed 123456 đã xác nhận Persuade thành công. Playwright không click nút aria-disabled, nên test dùng Tab/Enter. City report retry được đổi theo phase vì NEXT_WEEK giữ nguyên số tuần. Ngoại lệ starting-state trong brief được dùng một lần: so state trước/sau từ Export, thay vì so revision 0 của fixture với revision 1 sau Import; lượt sau cả bốn cases qua. Các lệnh đọc rg trên Windows dùng thư mục và -g thay wildcard đường dẫn. Những điều chỉnh này không nới assertion hay timeout. Xem green-first.txt và green-start-state.txt. **HOLD: không.**

Packet chỉ gồm văn bản, logs ngắn và SHA256SUMS.txt; không có email, secret, đường dẫn máy, trace.zip, JSON report hay file trên 5 MB. Chỉ push feat/wander-screens theo fast-forward. Giữ auxiliary worktree để Tester chạy lại; trial và rules không đổi, không tạo worktree/clone/dependency mới; thu hồi 0 B.

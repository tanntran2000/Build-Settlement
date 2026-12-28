# P7-H H1 — End Week tại exact final head

Head đo: `c6873f5f63068acdc96d996d7b064c246614b292`; tree `8c122288ebebd5047184c9a02a8cf867fea599d2`. Main đối chứng: `b8a2b5a38ed1a0c9625798bfe205a02992ff04a3`; tree `95d9a2a3856bd8a6e1a9aee50a099aa5fc2082c9`. Máy TUF; v24.22.1; 16 logical processors. Trong JSON, trial là exact final head.

| Cấu hình | Main median ms | Main p95 ms | Head median ms | Head p95 ms | Save main B | Save head B |
|---|---:|---:|---:|---:|---:|---:|
| 100 NPC + 3 người quen | 23.070 | 28.198 | 23.462 | 27.408 | 392695 | 393579 |
| 100 NPC city | 25.879 | 29.305 | 26.125 | 30.327 | 429401 | 428800 |

Hai median head đều dưới 50 ms. Chênh median so với main: +1.70% và +0.95%; báo nguyên số đo, không tối ưu hay chạy lại để chọn kết quả.

Phương pháp giữ nguyên: seed 42, fixture cũ, 32 warm-ups mỗi variant, 200 cặp AB/BA luân phiên; clone ngoài timer, lệnh END_WEEK thật, kiểm tra thành công và vẫn đủ 100 NPC. Median là trung bình sorted[99]/[100], p95 là sorted[190] như script trước. Các mainInputHash/trialInputHash khớp bằng chứng cũ cho cả hai cấu hình. Raw 200 giá trị mỗi variant được giữ trong timing.json và timing-city.json.

Lượt 3 người quen dùng đúng fix-1/timing: open week 2, ba city key tuần 1. Lượt 100 city dùng đúng delivery/timing-city: open week 20, nữ trưởng thành 30–49; main chưa có source city nên bản đối chứng đổi source sang guild và dùng custom id, giữ các chỉ số còn lại như script cũ. Vì thế kích thước save city của hai variant không bắt buộc bằng nhau.

Script fixture/timer/warm-up/loop/thống kê không đổi. Chỉ thêm serialize main và mainSaveBytes sau toàn bộ vùng đo; metadata head/tree được gắn ngoài vùng đo. measurements-source.cjs là bản byte-exact từ fix-1; nhánh city khớp delivery. Hash script và engine nằm trong protocol.json và engine-*.json. Mỗi engine dựng từ đúng commit; main dùng git-show loader ở base b8a2b5a3. Không build UI, không chạy suite hay bot.

Hai cấu hình chạy riêng, tuần tự, không có tác vụ phụ của Builder trong vùng đo. Bốn snapshot trước/sau đều không thấy job build/test/bot khác; CPU tổng trước warm-up 12% / 8%, sau mỗi lượt 0% / 0%. Dịch vụ nền T3/MCP và hệ điều hành được giữ nguyên, không dừng ứng dụng của người dùng; chi tiết nằm trong isolation.json.

Đã trả worktree về `feat/wander-screens` tại `789dd9e5d0be6be49e3e97c07ec34cf60f209ff2`, tree `4c48f25756d1cc6240025bee9b9efbdd5841469f`; git status --porcelain trống. Không sửa code, commit, push hay tạo worktree. Không tạo build output trong repository. Đã xóa đúng tên ba output tạm, tổng 2169019 B; mọi packet cũ được SHA-verified không đổi.

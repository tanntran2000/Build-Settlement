# P7-H H2 — final head

Pushed head: `5d830c68c0a3458fa712b2cbf7b7e92f8d454e8d`, branch `feat/wander-screens`.
Tree: `4c48f25756d1cc6240025bee9b9efbdd5841469f`. Main: `e5a11fbb689f17bc386287d978df66de4a5e9847`, tree `8c122288ebebd5047184c9a02a8cf867fea599d2`.

Tân, verbatim: “ok cho Builder tạo merge commit của origin/main (e5a11fbb) trên nhánh feat/wander-screens rồi push nhánh đó, xong làm tiếp các bước Claude cloud đã giao”. Ngoại lệ merge được dùng đúng một lần, trên feature branch. Parents: `789dd9e5d0be6be49e3e97c07ec34cf60f209ff2` và `e5a11fbb689f17bc386287d978df66de4a5e9847`. Merge không conflict, tree bằng đúng tree trước merge, không có thay đổi code. Đã push ngay sau kiểm tree; remote bằng HEAD. Không rebase, squash, amend, reset, stash, clean, force-push hay mở PR.

| Gate | Kết quả trên head mới |
|---|---|
| 1 — git diff --check origin/main...HEAD | exit 0; origin/main = e5a11fbb |
| 2 — lint | exit 0 |
| 3 — typecheck | exit 0; 0 errors / 0 warnings |
| 4 — check:architecture | exit 0; no violations/cycles/errors |
| 5 — test:architecture | exit 0; 154/154 |
| 6 — unit | exit 0; 6528/6528 |
| 7 — normal build | exit 0 |

First download: **235322 B gzip**. Cùng phương pháp của first-download.spec.ts; chỉ JS/CSS eager được khai báo trong HTML. Trên H2.0 (234075 B) 1247 B, dưới trần +1500 B. Logs gate-1 đến gate-7 và first-download. Không chạy full smoke; cloud Tester phụ trách.

## End Week timing

| Town | Main median ms | Main p95 ms | Head median ms | Head p95 ms | Chênh median đo được |
|---|---:|---:|---:|---:|---:|
| 100 NPC + 3 người quen | 23.147 | 27.219 | 23.601 | 27.243 | +1.96% |
| 100 NPC city | 25.525 | 28.603 | 25.562 | 28.908 | +0.15% |

Hai median head đều dưới 50 ms. Head đo được chậm hơn main 1.96% / 0.15%; không tối ưu hoặc chạy lại để chọn kết quả. Chỉ một lượt đo mỗi town sau toàn bộ gates, tuần tự, không chạy tác vụ phụ của Builder trong vùng đo.

Giữ protocol exact-head-timing: seed 42; 100 NPC + 3 người quen ở open week 2, city keys tuần 1; 100 NPC city ở open week 20, tuổi 30–49. Mỗi variant 32 warm-ups, 200 cặp AB/BA luân phiên; structuredClone và tạo command ngoài timer; timer chỉ bao execute END_WEEK thật. Mỗi lệnh thành công và vẫn đủ 100 NPC. Median = trung bình sorted[99]/[100], p95 = sorted[190] như script cũ. Raw 200 giá trị mỗi variant được giữ trong timing.json và timing-city.json.

**Thay đổi theo brief mới:** cả main và head đều ruleset 22, nên main nhận cùng input state với trial; không upgrade v21, không đổi city source sang guild và không đổi NPC ids. mainInputHash = trialInputHash cho cả hai town; cả hai trialInputHash cũng khớp packet exact-head-timing cũ. Constructor fixture, vòng warm-up/đo và thống kê giữ nguyên; chỉ bỏ adapter cũ và đổi threshold assertion thành cờ báo cáo. Hai engine bundle từ đúng commit bằng git-show loader, không checkout hay sửa source. Hash engine, script và fixture nằm trong hai timing JSON; portable scripts được kèm để kiểm tra.

Node v24.22.1, TUF, 16 logical processors. Năm snapshot trước dựng engine và trước/sau hai lượt đo đều có competingJobs = []; CPU tổng trước warm-up 7% / 7%. Giữ các dịch vụ T3/MCP và hệ điều hành; không dừng ứng dụng của người dùng. Xem logs/isolation.txt. Save bytes main/head: 393579/393579 và 428800/428800.

Đã xóa đúng tên main-engine.cjs, trial-engine.cjs, engine-main.json, engine-trial.json rồi xóa thư mục tạm rỗng: **1797849 B output tạm**. Không xóa dữ liệu cũ. Worktree sạch trên feat/wander-screens tại head/tree nêu trên; trial và rules giữ nguyên. Không tạo worktree/clone, không cài dependency. Logs cleanup và merge-and-push ghi bằng chứng. Packet không chứa đường dẫn máy, email, secret hay file trên 5 MB.

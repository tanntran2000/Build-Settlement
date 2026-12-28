# P7-H H2 fix-3 — final head

Pushed head: `40861c3d0565299fe75cfef54be2fd712291b49e`. Tree: `8c4a7afd6ff6fa441f2a1bf0fc0b5d1e356ebc87`. Branch: `feat/wander-screens`, PR #169.
Base sửa lỗi: `ed6677e11f9f5de39b3d88326e5405a9fd1ba540`; main cho gate 1 và timing: `e5a11fbb689f17bc386287d978df66de4a5e9847` (ruleset 22).
Tân, 2026-12-28, verbatim: “Duyệt sửa H2 lượt 3”. Plan point 35: `cf5f5263`. Brief `c5f726e5`, `carry-over/briefs/p7h-h2-fix-3-tuf.md`; review TASK-65 `cfa8361b`, `docs/codex-handoff/reports/TASK-65.md`.

## Commits và RED/GREEN

1. RED `040c9b6feadaa53a9a4dcde08ea1d37c519ff5b5` — `test(ui): cover outing remount retries and draft lifetimes`.
2. GREEN `40861c3d0565299fe75cfef54be2fd712291b49e` — `feat(ui): keep outing choices outside closed panels`.

RED chạy trên code base trước sửa product: 10 fail / 1 pass trong 11 ca, rồi 2/2 fail cho panel result. Tổng **12 fail / 1 pass** trong **13 ca mới**. GREEN đầu tiên trên worktree đạt **58/58**, gồm đủ 45 ca cũ giữ nguyên. Lượt final-head bên dưới gắn lại mọi kiểm tra với commit/tree đã push. Blob test RED và GREEN giống nhau: `a5c6d144d66dca624a9321a3057a71089c9e1062`.

| Nhóm | RED fail/pass | GREEN tại head cuối |
|---|---:|---:|
| Retry OutingPanel, AcquaintanceCard, outing-text; trước/sau End Week | 5/1 | 6/6 |
| Đóng panel/card: không còn control, export không đổi, mở lại dùng được | 2/0 | 2/2 |
| Nhà/phần giữ qua đóng, quà và visit result mất | 2/0 | 2/2 |
| Outing rỗng và Persuade result mất khi đóng Go out | 2/0 | 2/2 |
| Quà đã chọn mất khi đổi tuần; nhà/phần giữ nguyên | 1/0 | 1/1 |

Ca AcquaintanceCard sau End Week đã pass ở RED vì chồng của người thứ hai tạo boundary mới; giữ làm hồi quy. Fixture này bắt đầu với một chồng tại cổng và người thứ hai sắp có chồng đến: End Week xử lý chồng cũ bằng Back off theo luật hiện hành, rồi chồng mới mở. Sáu ca retry đều khôi phục mạng, đóng/mở rồi Threaten thành công, không Import/reload thêm; không unhandled rejection.

## Thay đổi và phạm vi

Một object plain `OutingMemory` thuộc City, được thay khi uiEpoch đổi; chứa expanded, các matter ids đã thấy và lựa chọn home/part theo woman id. City ghi nhận arrival kể cả panel chưa tải được, nên mở tất cả chồng mới cùng lúc, focus người đầu và không tự mở lại matter cũ sau đóng tay. Panel/card đọc memory khi mount và lưu lựa chọn; đóng thực sự unmount boundary. Result, gift, focus request và opener ở component không được lưu vào memory. Gift cũng bị xóa khi đổi tuần theo điểm 35; kiểm tra item còn tồn tại của fix-2 giữ nguyên.

Chỉ năm file được duyệt: `CharacterLifeCity.svelte`, `OutingPanel.svelte`, `AcquaintanceCard.svelte`, `outing-view.ts` (type), `tests/e2e/outing.spec.ts`. Product **+32/−21**, test **+97/−0**; không JSON thay đổi. Không đổi luật, số, text, core, simulation, dependency, fixture, golden hoặc test cũ. `LazyPanel.svelte` và `lazy-panel.ts` nguyên trạng. Không tạo ảnh mới. Type import từ City được xóa khi build nên không kéo outing copy vào tải đầu.

## Gates và browser tại head cuối

| Gate | Kết quả |
|---|---|
| 1 — git diff --check origin/main...HEAD | exit 0; origin/main = e5a11fbb |
| 2 — lint | exit 0 |
| 3 — typecheck | exit 0; 0 errors / 0 warnings |
| 4 — check:architecture | exit 0; violations/cycles/errors rỗng |
| 5 — test:architecture | exit 0; 154/154 |
| 6 — unit | exit 0; 6528/6528 |
| 7 — normal build | exit 0 |

Browser sau normal build, `--trace off`: **177/177**, exit 0.
- `character-life-navigation.spec.ts`: 67/67
- `first-download.spec.ts`: 11/11
- `lipstick.spec.ts`: 41/41
- `outing.spec.ts`: 58/58

45 ca outing cũ đều pass không đổi assertion, tên, timeout hay threshold; mọi hành vi fix-2 được giữ. 375 px không tràn ngang, contrast text tối thiểu 5.365:1. Không full smoke trên TUF; cloud Tester phụ trách. Các log đầy đủ nằm trong `logs/`, đã bỏ đường dẫn máy.

First download **235431 B gzip**, trên H2.0 (234075 B) **1356 B**, trong trần +1500 B và dưới 250000 B. So với fix-2 (235383 B): +48.00 B. Panel/card/copy outing vẫn lazy; log nêu từng eager JS/CSS và phương pháp cùng first-download.spec.ts.

## End Week timing tại head cuối

| Town | Main median ms | Main p95 ms | Head median ms | Head p95 ms | Chênh median |
|---|---:|---:|---:|---:|---:|
| 100 NPC + 3 người quen | 24.673 | 28.211 | 25.337 | 28.835 | +2.69% |
| 100 NPC city | 27.051 | 30.841 | 27.288 | 31.066 | +0.88% |

Hai median dưới 50 ms. Chênh median đo được +2.69% / +0.88%; không tối ưu hoặc chạy lại để chọn số. Mỗi town một lượt sau gates/browser; chạy tuần tự, Builder chỉ chờ trong vùng đo. Năm snapshot competingJobs = []; giữ dịch vụ T3/MCP và hệ điều hành.

Giữ protocol exact-head-timing: seed 42, 32 warm-ups mỗi variant, 200 cặp AB/BA luân phiên. Clone và tạo command ngoài timer, chỉ execute END_WEEK thật trong timer. Lệnh đều thành công, vẫn đủ 100 NPC. Median = trung bình sorted[99]/[100]; p95 = sorted[190]. Town 3 người quen ở open week 2; city town ở open week 20, toàn bộ là người trưởng thành. Hai JSON lưu đủ 200 giá trị mỗi variant, hash script/fixture/engine, commit và tree.

Cả main và head đều ruleset 22, nhận **cùng input state**: không upgrade, không đổi city source thành guild, không swap source. mainInputHash = trialInputHash ở cả hai town và khớp reference trial input cũ. Engine dựng từ git-show đúng commit. Portable scripts được kèm theo; Node v24.22.1, 16 logical processors. Save bytes main/head: 393579/393579 và 428800/428800.

## Tình trạng cuối

Đã xóa đúng tên bốn output engine tạm và thư mục rỗng: **1797849 B** thực sự thu hồi. Worktree sạch trên feat/wander-screens tại head/tree ở đầu; remote bằng HEAD. Giữ worktree H2 sẵn có cho PR; trial và rules nguyên trạng. Không worktree/clone/dependency mới; không merge, reset, amend, stash, clean, force-push, PR mới hoặc yêu cầu review.

Thư mục final-head của fix-2 được giữ nguyên: **53 checksum** và manifest SHA256 `d310157ff34a4208b92f6b15f4168d8f897a83af878f468a036b500a55e526e7` đã được kiểm lại. Packet này nằm riêng trong final-head-fix-3; không chép đè dữ liệu cũ, không push docs/codex-handoff.

**HOLD: không.** GREEN đạt ngay lần đầu; không dùng lượt sửa bổ sung. Không có lỗi script hoặc fixture phải sửa lại. Open points, missing text, fixture/golden/screenshot cần tạo lại: **none**.

# P7-H H2 fix-2 — final head

Pushed head: `ed6677e11f9f5de39b3d88326e5405a9fd1ba540`. Tree: `352bffdcb2c310e243e1ef2b990871dc237cf820`. Branch: `feat/wander-screens`, PR #169.
Base sửa lỗi: `5d830c68c0a3458fa712b2cbf7b7e92f8d454e8d`; main dùng cho gate 1 và timing: `e5a11fbb689f17bc386287d978df66de4a5e9847` (ruleset 22).
Brief: `e0551e1b`, `carry-over/briefs/p7h-h2-fix-2-tuf.md`; TASK-64: `f7fc8dc5`, `docs/codex-handoff/reports/TASK-64.md`. Sửa thường lệ trong các file H2 theo standing approval “Duyệt file và test H2”.

## Commits và RED/GREEN

1. RED `b8b3292206f7ea2daa4db70dee979da039e54e3f` — `test(ui): cover wandering view state lifetimes`.
2. GREEN `ed6677e11f9f5de39b3d88326e5405a9fd1ba540` — `feat(ui): scope wandering drafts to their session and week`.

RED chạy trên code cũ tại base, trước mọi sửa product: 13 fail / 3 pass trong 16 ca mới. GREEN giữ nguyên blob test của RED: `4120896a8cf4fd8acaf7332e275e927c966068f7`. Lượt GREEN đầu tiên đạt 45/45, gồm 29 ca cũ và 16 ca mới. Lượt final-head bên dưới xác nhận lại tại đúng commit/tree đã push.

| Điểm | RED | GREEN tại head cuối | Hành vi nay hoạt động |
|---|---|---|---|
| 1 — tất cả chồng mới | 2 fail, 2 pass | 4/4 | Hai/ba thẻ cùng mở khi panel đã mở hoặc đã đóng; focus người đầu, trả lời lần lượt giữ các thẻ còn lại và count reminder đúng. |
| 2 — tuần mới | 4 fail | 4/4 | Threaten, Talk, outing rỗng, Persuade bị từ chối đều mất result cũ; giữ disclosure, nhà, phần đã chọn và report trước. |
| 3 — đóng tay / Import | 5 fail, 1 pass | 6/6 | Levy không mở lại matter cũ; cả ba chiều Import và pending focus từ Report không mang UI của save trước. |
| 4 — item đã mất | 2 fail | 2/2 | Quà dùng trên thẻ khác và đồ được equip đều về placeholder, Gift có lý do khóa; unequip trả lại không tự chọn. |

Chỉ bốn file: `CharacterLifeCity.svelte`, `OutingPanel.svelte`, `AcquaintanceCard.svelte`, `tests/e2e/outing.spec.ts`. Product +52/−20 dòng; test +164/−2 (hai dòng import mở rộng; mọi body test cũ giữ nguyên). Không đổi core, simulation, luật, số, text, dependency, fixture hay golden. Không tạo ảnh mới.

Đã đọc một lượt toàn bộ state cục bộ của ba component. UI của phụ nữ vắng mặt được bỏ theo key/id; state/focus của save cũ bỏ theo uiEpoch; result và opener bỏ khi đổi tuần; lựa chọn item kiểm tra theo gifts hiện hành, kể cả component đang ẩn. Giữ component lazy sau lần mở đầu để nhà/phần và disclosure không mất khi đóng. Quiet save chưa mở vẫn chưa tải panel/card. Không phát hiện vấn đề ngoài bốn điểm cần mở rộng phạm vi.

## Gates và browser tại head cuối

| Gate | Kết quả |
|---|---|
| 1 — git diff --check origin/main...HEAD | exit 0; origin/main = e5a11fbb |
| 2 — lint | exit 0 |
| 3 — typecheck | exit 0; 0 errors / 0 warnings |
| 4 — check:architecture | exit 0; violations/cycles/errors đều rỗng |
| 5 — test:architecture | exit 0; 154/154 |
| 6 — unit | exit 0; 6528/6528 |
| 7 — normal build | exit 0 |

Browser sau normal build, `--trace off`: **164/164**, exit 0.
- `character-life-navigation.spec.ts`: 67/67
- `first-download.spec.ts`: 11/11
- `lipstick.spec.ts`: 41/41
- `outing.spec.ts`: 45/45

375 px không tràn ngang; contrast text tối thiểu 5.365:1 trong outing spec hiện hành. Không chạy full smoke trên TUF; cloud Tester phụ trách tại head đã gửi ngay sau push. Log gate 1–7 và browser đầy đủ trong `head-ed6677e1/logs/`, đã bỏ đường dẫn máy.

First download **235383 B gzip**: trên H2.0 (234075 B) **1308 B**, dưới trần +1500 B và 250000 B. Trên packet 5d830c68 (235322 B) 61 B. Đo từ eager JS/CSS của index.html cùng phương pháp first-download.spec.ts; panel/card/copy outing vẫn lazy.

## End Week timing tại head cuối

| Town | Main median ms | Main p95 ms | Head median ms | Head p95 ms | Chênh median |
|---|---:|---:|---:|---:|---:|
| 100 NPC + 3 người quen | 24.649 | 28.246 | 24.057 | 27.356 | -2.40% |
| 100 NPC city | 26.596 | 29.998 | 26.501 | 30.504 | -0.36% |

Cả hai median dưới 50 ms. Chênh median đo được -2.40% / -0.36%; không tối ưu hay chạy lại để chọn số. Mỗi town một lượt đo sau tất cả gates/browser, chạy tuần tự và không chạy tác vụ phụ của Builder trong vùng đo. Năm snapshot đều competingJobs = []; giữ dịch vụ T3/MCP và hệ điều hành của người dùng.

Giữ nguyên exact-head-timing: 32 warm-ups mỗi variant; 200 cặp AB/BA luân phiên; structuredClone và tạo command ngoài timer; chỉ execute END_WEEK thật nằm trong timer. Mỗi lệnh thành công, vẫn 100 NPC. Median = trung bình sorted[99]/[100], p95 = sorted[190]. Seed 42; town có 3 người quen tại open week 2; city town tại open week 20, toàn bộ là người trưởng thành. Hai raw JSON có đủ 200 giá trị mỗi variant, hash engine/script/fixture và commit/tree.

Cả main và head đều ruleset 22: **cùng input state**, không upgrade, không đổi city source thành guild. mainInputHash = trialInputHash ở hai town và cùng reference trial input cũ. Engine dựng từ git-show đúng commit; không checkout/swap source. Portable scripts kèm theo để tái hiện. Node v24.22.1; 16 logical processors. Save bytes main/head 393579/393579 và 428800/428800.

## Bảo toàn và tình trạng cuối

Bằng chứng cũ tại 5d830c68 giữ nguyên như phần phụ: `packet-5d830c68.md`, `manifest-5d830c68.original.txt`, hai timing JSON ở root và các log cũ. Đã đối chiếu từng checksum cũ (entry packet.md trỏ bản archive). Bằng chứng có hiệu lực cho fix-2 nằm tại `head-ed6677e1/`; một `SHA256SUMS.txt` ở root bao phủ tất cả cũ và mới.

Đã xóa đúng tên bốn output engine tạm và thư mục rỗng: 1797849 B thực sự thu hồi. Worktree sạch trên feat/wander-screens tại head/tree ở đầu; remote bằng HEAD; trial và rules giữ nguyên. Giữ worktree thực thi sẵn có cho nhánh H2; không thêm worktree/clone/dependency. Không merge, reset, amend, stash, clean, force-push, tạo PR hoặc yêu cầu review.

Sửa lỗi chuẩn bị/bằng chứng, mỗi trường hợp một lần: batch fixture RED dùng identity phụ nữ ổn định sau đổi thứ tự và reason có ưu tiên husband; audit body test chuẩn hóa CRLF của Git để bỏ false positive; lệnh đọc revision được quote literal và đường dẫn đọc được sửa sau khi tra danh sách file; scanner packet phân biệt đường dẫn Unix tuyệt đối với cụm disclosure/home/part trong tên test. Lượt verify gọi sau khi scanner dừng chỉ báo manifest chưa phủ file mới; được chạy lại sau khi tạo manifest thành công. Không có lần sửa product thứ hai: GREEN đạt ngay lượt đầu. Không sửa assertion/timeout/threshold test cũ. **HOLD: không.** Open points: không. Không có text mới cần quyết định.

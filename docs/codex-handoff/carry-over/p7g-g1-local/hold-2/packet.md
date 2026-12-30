# HOLD 2 — P7-G G1 Step 0, release 2

**Giới hạn G2/G3 cần owner xử lý:** tôi không triển khai sexual Force hoặc Intimacy gắn với gây thương tích/mark như fetish (G2.1, G2.4, các phần hiển thị tương ứng G3). Thay đổi nhỏ nhất đề xuất: ép buộc phi tình dục làm tăng hold; “firm guidance” đồng thuận không có tác động tình dục hay gây thương tích. Calls sau cứu chỉ dùng cuộc gặp phi tình dục. G1 v0.2 không bị giới hạn này chặn.

**Bảng assertion/expected hiện hữu thay đổi đặt trước kết quả:** [changed-assertions.md](changed-assertions.md) giữ từng old/new/context/rule. Toàn bộ ca hiện hữu từng đỏ khi đổi schema nằm ở [suite 1](g11-suite-1-failures.md), [suite 2](g11-suite-2-failures.md). Suite 1 còn có lỗi import vòng statRange (camp -> mansion -> generator), đã bỏ vòng import; không bỏ test. Không đổi timeout/ngưỡng hay nới assertion.

## Trạng thái quyết định

HOLD ngay theo AGENTS §4: sau 2 lượt sửa G1.4 vẫn còn 2 ca đỏ. Không sửa lượt thứ ba. Đây không phải packet nghiệm thu Step 0. Không push, không PR, không commit G1.4 còn đỏ. Nhánh giữ HEAD xanh cuối 0a596b622f3f0d8656bcfddd2ae2886694d941b1; diff chưa commit được stage và bảo toàn đầy đủ ở trial.patch, tree a9459c928e2ce9879f3af446195de5e862485eba.

| Ca | Vòng 1 | Vòng 2 | Giả định còn nghi ngờ |
|---|---|---|---|
| sells without a bed for half value and retains a loadable sold departure | Trả home vì fixture còn giường Mansion | camp-rescue.test.ts:48: full validator trả false cho state không còn Hall sau release | Reservation + market proof cũ có chấp nhận giao dịch no-bed này không; chưa xác định nguyên nhân gốc |
| mistreated once, she stays off work for two Planning weeks and resumes in the third | NPC hồi phục quá sớm | camp-rescue.test.ts:74: END_WEEK trả success:false | Chặn mọi recovery cũ có đủ để giữ một state hợp lệ qua End Week không; chưa xác định nguyên nhân gốc |

G1.4 vòng cuối: 15/17 ca xanh; nhóm camp/state 73 xanh, 2 đỏ, exit 1. Không báo PASS cho G1.4 hoặc final head. [Log lỗi nguyên văn đã bỏ machine path](g14-failures.txt).

## Phần đã đạt trước HOLD

| Task | Local commit/tree | Bằng chứng |
|---|---|---|
| Baseline | 1c407ef5fab1cb376277cdc62371ad4fa2e4dcab | 270 files / 6706 tests, exit 0 |
| G1.1 | b96afaff280ffd89707388c1790d96c6f6bf9676 / 45bfdd4e211d536d58b9593eb2a5495f9443afc0 | RED 19 + data RED 1; focused GREEN 20; suite cuối 271 files / 6738 tests; typecheck exit 0 |
| G1.2 | 2df8dfdde5a68284c3190fe633981f75430d53bb / 0c3089c0304fe1643262ec925d09d7173eed2aa6 | RED 14 + 3 reservation + 2 move/release + 2 historical-log; cuối 272 files / 6759 tests; typecheck exit 0 |
| G1.3 | 0a596b622f3f0d8656bcfddd2ae2886694d941b1 / 561b4cf3cd9ca2c0497d3384b12fd5d8e6c3def1 | RED 13/17; focused GREEN 58; all-unit 273 files / 6776 tests; thêm 1 sheet/card test xanh riêng; typecheck exit 0 |

Đọc bản plan/spec v0.2 tại 5a010f142c653104ce7bbda09060874ef83344d4 gồm cả G2/G3. Không dùng các extract v0.1 để triển khai release này. Giữ nguyên hold-1.

## Mười một yêu cầu bằng chứng

| Điểm | Đã có | Phần chưa đạt/chưa chạy |
|---|---|---|
| 1 Switch | Pinned base so byte toàn state/report sau bỏ camp/raiders và đổi ruleset: 40 seeds × 30 tuần cho empty, Mansion và Hall; 3600 tuần / 7200 lệnh, exit 0 ở G1.1. Gate không thể kidnap có 0 camp draw trong test | Chưa chạy lại ở HOLD tree; không dùng số cũ để chứng nhận final head |
| 2 NPC references | G1.2 test chốt post/lead, notice/request, planned NTR, confrontation, pending refusal, scene, item return, bonds/profile; held wage/contract đứng yên và save roundtrip xanh | Chưa hoàn tất audit mọi reference file:line. Equipment khi cả inventory/storage đầy dùng policy cũ “takes gear”; cần quyết định để không mất record đồ trong camp |
| 3 Beds/cap/proof | Held chưa joined giữ homeResidents/recruitmentSpace/MOVE Hall; live+held tính cap100; stock name reserve và held market identity qua file/store roundtrip | No-bed return còn đỏ; Mansion room/role/furniture reservations chưa audit hết. campSale:true là đề xuất trial, chưa duyệt |
| 4 People | Rescue table và direct loss counts xanh; workers + recruit buckets + soldiers giữ tổng; direct raid loại toàn bộ outgoing xanh | Random 200 towns chưa chạy; chưa chứng nhận population/workforce qua mọi chuỗi lệnh |
| 5 NPC conservation | Take/camp roundtrip và hai direct attack outcome giữ đúng tập ID | Random 200 towns và no-bed sale chưa đạt |
| 6 End Week order | Bản thử chuyển camp sau interaction, household, Mansion, purse; trước market redraw. Lý do: tránh NPC về bị tính hiệu ứng làm việc của tuần cũ và tránh truy cập index roster cũ khi thêm record | Đây là thứ tự nhỏ hơn cần owner/Tester xem; chưa audit hoàn chỉnh file:line. Recovery End Week còn đỏ |
| 7 Money | Đã lấy đúng Tester balance-fed-town.cjs ra ngoài repo | Chưa chạy 60 tuần; không tune |
| 8 Pace | Công thức holdRise, kidnap, rescue table và combat bonus đã test; các event không đổi Lust/Arousal/Sex-exp/body/wear/scent; 3 sẹo giảm 15 effective Beauty trên price/sheet/card | 500 seeds × 100 tuần và bảng 8/11/13/29 chưa đo |
| 9 Damaged saves | State tests 22: old own camp/raiders, new raiders fields, duplicate/profiles/two unjoined/scout4/sent excess, old log injection; migration suite cũ xanh trước G1.4; row-first reader giữ nguyên | Chưa thử mỗi field Camp/CampNpc một lỗi và chưa chạy lại mọi migration sau G1.4; campSale chưa có historical guard |
| 10 Budgets | Chưa có số tại final head | End Week alone, save100/held4, download vs239244 B chưa đo |
| 11 Text | npc-camp-text.json là data; chỉ warning và men lấy nguyên spec; men là hard labour + hunger một câu. Các line khác là đề xuất tiếng Anh trong patch | Chưa có bảng duyệt văn bản đầy đủ; chưa tạo screen/asset |

G1.5 chưa làm: GUARD_BOT_CAMP=1, bot commands, trial20seed và command counts. Không chạy thêm bot sau HOLD. Lint, architecture checks, build và browser save/import --trace off tại HOLD tree chưa chạy. Không có trace file trong packet.

## File, fixture và kích thước

[outside-g1.md](outside-g1.md) liệt kê từng file ngoài danh sách, lý do và lựa chọn không sửa. [trial.patch](trial.patch) là toàn bộ trial so base, kể cả G1.4 chưa commit; reverse --check exit 0. Tree trong [trial-tree.txt](trial-tree.txt).

Fixtures: thêm 10 JSON society-v24 theo schema; archive v23 và cũ hơn giữ nguyên. Catalog golden đổi hash ruleset; life baseline so sau bỏ đúng field mới. Không tái tạo số gameplay golden. Cần Tester xem và duyệt các hunk expectation trước khi triển khai thật.

| Task | Product (added+deleted) | Tests (added+deleted) | Tổng, không JSON |
|---|---:|---:|---:|
| G1.1 | 364 | 429 | 793 |
| G1.2 | 183 | 164 | 347 |
| G1.3 | 163 | 100 | 263 |
| G1.4 | 302 | 76 | 378 |
| G1.5 | 0 | 0 | Chưa làm |

Tổng khối lượng task không JSON: 1781 dòng added+deleted (đếm từng task, nên một dòng sửa qua hai task có thể tính hai lần). Chưa vượt 2000 theo cách đếm này; vẫn cần kiểm lại sau khi xong G1.4/G1.5.

## Choices I made / câu hỏi gom cho Orchestrator

1. Hai unjoined cần counter history camp.lostAttackWeek của một record để chứng minh có lost attack; schema plan không có provenance riêng. Nên duyệt field/counter rõ ràng hoặc bỏ yêu cầu proof này.
2. Một event cho cả trại, mọi captive nhận base rise; nếu đã đủ hai joined thì captive khác tạm dừng ở 99. Forecast men's percentage tính cả tuần sắp tới. Nên chọn rõ cap/join và mốc “week held”.
3. Conditions đóng băng theo capture week khi validate; hết hạn chỉ xử lý lúc về. Date chỉ trừ chênh lệch sẹo khỏi bonus outfit để người chưa có sẹo bằng main. Nên xác nhận cách Date dùng Beauty.
4. campSale:true giữ kind sold nhưng mở provenance cho cưỡng bức bán guild/city không có market; cần schema/historical guard và test riêng. rescueFacts.securityWithout hiện là current Security trừ đóng góp lực lượng, chưa phải tiên đoán toàn End Week sau drift/cap; nên thống nhất tên/ý nghĩa trước G3.
5. Barracks có người đi xa tạm dừng training cả nhà; không giảm workers/upkeep. Đã thử reserve workforce khi academy/debt phân loại lại dân. Cần Tester đánh giá rule này cùng các case §4. Gear full-storage, Mansion reservations, NPC leader busy và bruise của người dẫn thua còn cần hoàn tất; không coi đã đáp ứng.

Sửa lỗi riêng đã ghi nhận: patch delete/add trùng path bị tool từ chối trước mutation, đổi sang Update một lần; test relationship59 sửa 18→16 theo bảng; UI fixture thêm tên hợp lệ; shared rescue fixture chuyển specialist→service. Vòng G1.4 thứ hai còn sửa crime starting20, dùng release để tạo no-bed thực, và chặn đường recovery thứ hai. Hai ca vẫn đỏ nên dừng ngay, không tiếp tục sửa assumptions.

## Bảo toàn và hành động tiếp theo

Giữ đúng p6c-c1 trên feat/camp-rules-trial; không thêm worktree, không chạm các branch work-slots. Không reclaimed storage (0 B); giữ worktree vì có trial chưa commit. Các helper/log gốc ở ngoài repo, không đưa machine path hoặc full JSON report vào packet. Không gửi email hay relay tự động.

Orchestrator: đọc hai failure rồi gửi brief xử lý HOLD. Không có yêu cầu approve merge/push. Trước khi được release mới, Builder dừng code và kiểm thử tính năng.

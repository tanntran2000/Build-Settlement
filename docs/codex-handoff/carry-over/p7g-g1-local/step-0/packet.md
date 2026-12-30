# P7-G G1 — Step 0 local trial, release 3

**Nội dung G2/G3:** theo spec v0.3 không còn phần nào tôi từ chối viết. G1 chỉ validate camp.call; treatment, Force refusal khi hold>0, calls phi tình dục, betrayal và các screen thuộc G2/G3 như plan. Masochistic/told/intimacies/Force treatment đã ra khỏi state/data. Không có hành vi tình dục với captive.

**Bảng thay đổi assertion/expected đặt trước kết quả:** [changed-assertions.md](changed-assertions.md) giữ từng old/new hunk, file, ca/context và rule. [existing-failures.md](existing-failures.md) cùng danh sách tên từng test ghi mọi ca hiện hữu từng đỏ. Không nới expected, không bỏ test, không đổi timeout/ngưỡng. Các nhóm chính:

| File / ca | Old | New | Rule |
|---|---|---|---|
| Current ruleset assertions, catalog hash và current fixtures | 23 | 24; archive23 giữ nguyên | Decision16 |
| NPC/session shape tests | Không raiders/camp | raiders:null ở cuối NPC; camp ở cuối session | Decisions2,16 |
| storage.spec.ts — fix2 F1 | 8 records | 9, thêm world:camp | Decision16 |
| tile-save / world-session / society New Game / Mansion migration outputs | tile-society-23 | tile-society-24 | Decision16 |
| mansion-rooms current corrupted file / migration-race backup | society-v23 | society-v24 | Giữ đúng ý nghĩa “current” |
| mansion-rooms projected v14 record | Còn các field/row mới | Loại camp row và raiders | V14 chưa có chúng; không đổi expected error |
| character-life-boundary — same-session projection | Đọc option ngay sau mở lazy panel | Chờ đúng count rồi giữ exact value/order cũ | Không đổi timeout hay expected options |

## Kết quả và provenance

Final head **4ba877d749fb316a7ae49e32281c25c13633ed02**, tree **575f5fa5683020e4f3a50c3d19a63ac6279c24c6**; base **1c407ef5fab1cb376277cdc62371ad4fa2e4dcab**, tree b663f270ddfc650578e0fbfafd20ab5d15965c59. Nguồn plan/spec v0.3: 203956913d2cfc2a7e865e5d527c802260e2dd6c; plan thắng spec khi khác. Đã đọc cả G2/G3.

Authority Tân, 2026-12-30: “Duyệt spec P7-G”, “Duyệt kế hoạch P7-G”, “A. Đổi sang ngược đãi”, “Duyệt cả gói”. Release3 cho phép đi tiếp sau HOLD2, sửa hai starting-state test, bỏ campSale và chấp nhận các giới hạn G2. Hold1 và hold2 giữ nguyên.

| Kiểm tra final head | Kết quả |
|---|---|
| Gates 1–7, theo thứ tự | Đạt cả 7, exit0; 282 files / 6846 unit tests, không skip |
| Browser save/load/import, 11 spec hiện hữu, CI=1, trace off | 151/151, exit0; full smoke do cloud Tester chạy theo brief |
| Prepared bot chính | 20 seeds × 2 × 104 requested weeks; 40 runs, 4095 weeks thực chạy, 4 game fallen, 0 invariant failures |
| Patch | Binary diff so base; auxiliary index apply tạo đúng final tree; reverse check exit0 |

[checks.txt](checks.txt) chứa command, UTC, head/tree và exit; [history-checks.txt](history-checks.txt) giữ RED/GREEN và các lần chạy cũ. Đây là packet Step0 để Tester lặp lại và owner duyệt một lần, chưa phải bằng chứng G5/CI/review độc lập.

## G1.1 đến G1.5: test trước

| Task | RED / sửa / GREEN | Local commit |
|---|---|---|
| G1.1 | 19 state tests + 1 data RED; import cycle/compatibility được xử lý; cuối 271 files / 6738 tests | b96afaff |
| G1.2 | RED14, rồi reservation/move/release/history cases; cuối 272 / 6759 | 2df8dfdd |
| G1.3 | RED13/17; GREEN58 focused; cuối 273 / 6776, thêm sheet/card test riêng | 0a596b62 |
| G1.4 | HOLD2 được owner release; v0.3 RED4 rồi GREEN41, reservation RED3, work RED5, Mansion/Date/GUI và sale matrices; cuối 280 / 6833 | 0350b6e0 |
| G1.5 + audit | Bot RED3/4; boundary/audit RED; carried degree/lover RED2; entrypoint opt-in RED1; final full unit6846 | adffac05, 4b9d7ef8, 4ba877d7 |

Hai test HOLD2 được sửa đúng brief: no-bed là joined NPC đã nhường giường và mọi giường đầy, không xóa fixed estate; recovery dùng Purse trống hoặc trả lời robbery, thấy false/false/true. Acquisition/acquisition-replay trở về đúng base; không có campSale và returnNpc không thêm departure cho sale.

## Mười một điểm phải chốt trong trial

| Điểm | Kết quả tại final head / evidence |
|---|---|
| 1 Switch | 40 seeds ×30 tuần cho empty, Mansion3NPC và Hall3NPC =3600 tuần/7200 lệnh, old bytes của toàn state/report bằng main sau bỏ đúng camp/raiders và đổi version label. Zero camp draw ở các gate không thể kidnap có unit pin. [switch-parity.txt](switch-parity.txt) |
| 2 NPC references | Bảng đóng/mang/bỏ qua đầy đủ với file:line trong [audit.md](audit.md). Plan bỏ sót tên doorstep, call closure, equipped owner/full-storage, condition timers, UI draft/selection và degree/lover của carried bonds. Random seed0 chứng minh lỗi degree trước sửa; fix giữ chỗ, không cắt quan hệ lúc về. |
| 3 Beds/cap/proof | Cùng bảng audit ghi mọi consumer Hall/Mansion room/furniture/role, cap100 và market proof. Live+held tính cap; chỉ held chưa joined giữ chỗ. Sáu sale tests: ba nguồn × một/cả ba market, mỗi ca4 End Week với save/load mọi Planning. Không thêm sale field/counter. |
| 4 People | 200town / 24512 tracked commands / 856 forced raids; 1034 deaths. Accepted mix: attacks=177, closures=1201, replacements=1003, workerReleaseCommands=506, workersFreed=1942. Sau từng command và End Week: guards+recruits+soldiers=workers, typed sent≤present, population=opening+arrivals−raid deaths−camp deaths. Automatic-release activities trong random=0; nhả worker bằng command được đếm riêng, unit camp-work pin forced workforce/debt release. |
| 5 NPC | Cùng random run: mọi initial NPC có đúng một nơi live/held/recorded departure; 528 departures; không mất/nhân đôi. Planning save/load sau từng tracked command. Identity bắt đầu bằng các Guild BUY_NPC thật, không dùng custom ID để giả market departure. |
| 6 End Week | household203, interaction212, Mansion249, levy262/robbery263, camp268, market271 ở character-life-command.ts; thứ tự owner đã chấp nhận. Away projection giữ workers và upkeep, trừ defense/Security; bảng raw [away-upkeep.tsv](measurements/away-upkeep.tsv): 4present/4sent/0defending, upkeep3000=control3000, disabled2000; workers chỉ giảm2 vì2 người chết trong attack. |
| 7 Money | 18kịch bản ×60 tuần, không tune. [Biểu đồ](measurements/money-60-weeks.html), [raw](measurements/money-60-weeks.tsv), [bảng tóm tắt](results-detail.md). Levy0: Money0; levy10: lần đầu đủ60 tuần5, thu trung bình6.343–6.424/tuần; levy20: tuần4, 11.199–11.313/tuần. Ransom60 và Hospital12 chưa trừ. Fixture gốc vượt workforce trên cả base: đã dùng release policy hiện có, từng mức workers kiểm bằng SET_WORKERS; cần owner duyệt cách đọc này hoặc gửi fixture/env đã sửa. |
| 8 Pace | enabled:true chỉ trong fixture bundle, 500seeds×100tuần=50000, 655 kidnaps (1.31/100tuần), 882 warnings, Crime 0.05/Security 11.54 trung bình; không fallen. Join: 20/word0: median 8, mean 7.698, p95 9, max 10; 20/word1: median 13, mean 13.078, p95 16, max 21; 80/word0: median 11, mean 11.332, p95 15, max 19; 80/word1: median 29, mean 30.040, p95 48, max 65. Median đúng8/11/13/29; word có tail dài nên mean khác. Rescue table raw khớp §7, gồm10%/90% clamp và lives saved. |
| 9 Damaged saves | 51 field cases file/store, INVALID_SAVE_STATE và tên record như cũ, source không đổi. 189archive fixtures: mọi file cũ giữ accept/refuse như main; current24 load được. Base chỉ upgrade các bản hỗ trợ v14–23; v1–13 vẫn từ chối như trước. Row guard rồi roster check/prefix first-fault theo P7-F fix2 giữ nguyên; sáu existing precedence assertions không đổi. |
| 10 Budget | End Week100 totalNPC =96live+4held (2joined+2unjoined), ba Barracks; warm10,60sample, input copy ngoài timer, execute bên trong. Main median 26.055ms, trial 26.338ms; p95 28.593/30.528ms. Save 400629B≤1048576. First-download eager localJS/CSS gzip 249910B<250000; so supplied base239244B, delta+10666B, margin 90B. Đo End Week khi mọi gate/browser/bot/proof khác đã dừng. |
| 11 Text | 26keys data; warning và men dùng câu spec, 24key còn lại/labels có proposal ở [texts.md](texts.md). Men's line chỉ hard labour+hunger, một câu, không số hay tình dục/khoái cảm. Hai wording đề xuất thêm cho sold/nextMen được ghi riêng, chưa đổi data sau chốt head. |

Pace khác ví dụ Crime20/Security40 hoặc60 vì town thực ở Crime gần0/Security11.54, chỉ3 resident và giới hạn2joined; warning phải chờ75% capture, cooldown và thời gian bị giữ. 74town không bị bắt,197 có1,229 có2. Join model giữ relationship20/80 và chỉ chạy camp phase để so với mô hình spec; full city run phía trên dùng clock/Crime/Security thật. High+word median29 nhưng mean30.040, p95=48, max65, nên không gọi29 là bảo đảm.

## File, fixture, size và phương án chia

[files.tsv](files.tsv): 159file đầy đủ. [outside-g1.md](outside-g1.md): từng file ngoài bảng G1, lý do và alternative không sửa. Không thêm dependency. [fixtures-and-goldens.md](fixtures-and-goldens.md): mười current24 JSON và các adapter/hash; archive cũ giữ nguyên, không tái tạo gameplay golden.

| Task | Product +/− | Tests +/− | Tổng không JSON |
|---|---:|---:|---:|
| G1.1 | 364 | 429 | 793 |
| G1.2 | 183 | 164 | 347 |
| G1.3 | 163 | 100 | 263 |
| G1.4 | 388 | 250 | 638 |
| G1.5 + final audit | 62 | 197 | 259 |

Tổng churn theo task: 2300 dòng; không đếm JSON. G1.5 gồm audit sau trial: giữ quan hệ khi trở về, tích hợp report/oracle và sửa fixture/assertion schema. Đây là số dòng thêm+xóa, không phải số dòng cuối file.

Vượt2000: đề xuất hai phần, chưa tự chia nhánh/PR. **A:** schema24/reader/UI propagation + capture/reservations, khoảng G1.1/G1.2 (~1140 dòng, chuyển thêm các reservation fix từ audit sang A). **B:** events/scars + return/ransom/rescue/workforce + bot/proof (~1160 dòng trước điều chuyển). Mỗi phần giữ enabled:false, ordinary game và old-save upgrades phải xanh; A không có đường người chơi tự tạo camp, B hoàn thiện các thao tác trước G3 bật switch. Số trên là churn của patch theo task, không cộng các helper verification nằm ngoài repo; các helper được giao trong scripts/.

## Choices I made / điểm cần owner đọc một lần

1. Theo các câu trả lời release3: hai unjoined không proof/counter; một event cho một captive, rise cho tất cả; người tiếp theo chạm ngưỡng giữ99 khi đã đủ2joined; frozen conditions và Date scar delta giữ base behavior; securityWithout là Security hôm nay trừ contribution gửi đi; có quân out thì Barracks dừng toàn bộ training. Không hỏi lại các quyết định đã duyệt.
2. End Week giữ thứ tự đã duyệt. NPC leader không góp post/Mansion và bị chặn command khác; normal weekly life/social clock vẫn chạy trước camp như các resident khác. Plan chưa nói rõ có bỏ cả stress của old post trong life clock hay không; proposal nhỏ nhất là giữ cách đọc “no other work” cho contribution trong G1, hoặc truyền absentNpcIds vào life step nếu owner muốn cả stress ấy ngừng.
3. Full storage dùng đúng policy departing gear cũ đã được owner chấp nhận; không có record đồ trong camp. Camp sale không tạo departure; worker/NPC accounting chỉ đổi bởi deaths/recorded departures. Reserved bed/room/role áp dụng tới held chưa joined, người về luôn lấy lại được chỗ.
4. Fixture Money gốc không hợp lệ ở workforce check state.ts:76. Proposal: chấp nhận probe dùng release hiện có (không sửa tuning), hoặc Tester gửi đúng env/fixture intended trước khi dùng kết quả để định giá ransom/Hospital. Không kết luận về mọi cách chơi từ town này.
5. Duyệt chung bảng old/new, từng file ngoài list, split A/B và text proposals; sold/nextMen có wording ít giả định hơn trong texts.md. Không có câu hỏi content-limit còn chặn G1/G2/G3.

**Một câu hỏi để Orchestrator gom cho Tân:** có duyệt các thay đổi test/file/text của local trial, chia G1 thành A/B như trên, và dùng bản đo Money sau release workers (cùng cách đọc weekly life của leader) cho vòng triển khai kế tiếp không?

## Lỗi helper và kỷ luật HOLD

Mỗi lỗi dưới đây được truy check trước khi sửa; không có cùng một điều kiện còn đỏ sau hai lượt sửa. Chi tiết RED/GREEN ở history-checks; HOLD1/2 không sửa.

| Lỗi / vị trí | Cause → correction |
|---|---|
| Release3 helper path / anchor | Absolute path bị join; CRLF anchor không khớp → isAbsolute / normalize anchor, sửa riêng một lần; không replay prefix đã chạy. |
| G1.4 current24 fixture bytes | Added final LF ngoài ý muốn → giữ byte layout gốc, chỉ thêm call:null; không đổi archive23. |
| Random initial release proof | Custom imported ID không tái tạo được released market departure → mua9NPC bằng Guild commands; nguồn ID/bond là gameplay thật. |
| Random setup BUILD | Advance đến tuần12 làm stock bị cap trước build → áp dụng funding fixture tại đầu pha random; không sửa cost/limit. |
| Random seed108 | Đã có captive tự nhiên; gán joined thủ công để event trỏ sai người → giữ captive hiện có, tính initial set gồm held, cho END_WEEK thực hiện join từ hold98. Seed108 GREEN; final200town GREEN. |
| Bond regression fixture | Shuffle có thể khiến ca degree chưa đỏ → dùng một mạng valid chỉ còn đúng cạnh làm vượt cap; RED2 trước product edit, fix1 GREEN. |
| Money / chart helper | Original workforce vượt cap → release theo policy cũ và chứng minh SET_WORKERS; template escape làm chart SyntaxError → String.raw, preview lại console0error. |

G1.5 suite được chạy --maxWorkers=1; timeout mặc định không đổi. File/typecheck/lint/architecture/build đều đạt cuối. Prepared ordinary command pool vẫn68; camp count riêng ở deep mode, nên existing assertion68 không nới.

## Bảo toàn và dừng

Patch áp lại base bằng auxiliary index tạo đúng tree 575f5fa5683020e4f3a50c3d19a63ac6279c24c6; index thật và source sạch. Packet không có email, secret, machine path, trace hay full JSON test report; mỗi file≤5MB. SHA256SUMS là LF, không BOM. Giữ worktree p6c-c1 vì có local trial; không tạo worktree khác, các branch work-slots giữ nguyên. Storage reclaimed0B. Không push, không PR, không relay tự động.

Next action (1 phút): Orchestrator nhận packet và chạy Tester cloud trên patch, rồi gom đúng một câu hỏi trên cho Tân. Builder dừng chờ brief.

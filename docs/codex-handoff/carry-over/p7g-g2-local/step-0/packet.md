Base: `e7391919c1433bbe0f2f6e55b4f3d56c31b1d022` · tree `e1d58980af0192a549f66c28a359b6a7f415fbbb`

Trial: `fabff80dbb34ac8d357396f37de19501cee762a8` · tree `228867cb10188a49f64c48da2237c1e000d5378c`

## Giá trị kỳ vọng của test cũ thay đổi — xin duyệt riêng

| File / test | Cũ | Mới trong trial | Quy tắc đòi hỏi |
|---|---|---|---|
| `packages/persistence/src/__tests__/camp-v03.test.ts` / `validates a nonsexual call only for a returned Hall resident this or next week` | Fixture ở tuần 1; call hợp lệ `[1,2]`, ngoài cửa sổ `3`; hold 10, chưa có leader/lane | Fixture take → return hold 40 → END_WEEK → NEXT_WEEK, ở tuần 2; hợp lệ `[2,3]`, ngoài cửa sổ `4`; có leader/lane | Plan D11: hold ≥20, leader tự do, đã ở nhà từ tuần trước. Cửa sổ vẫn đúng hai tuần; không nới assertion |

Driver mới trong Step 0 cũng có một kỳ vọng setup được sửa, tách khỏi test cũ:

| Driver mới | Kỳ vọng sai ban đầu | Assertion thay thế | Chứng cứ / luật |
|---|---|---|---|
| `money.cjs`, ransom lần hai sau let-go robbery | Trả thành công và trừ80 | Giá vẫn80; khi chỉ còn70.25 phải `NOT_ENOUGH_MONEY`, input giữ nguyên | Log `money.txt` và `money-gross-final.txt`; `canSpendMoney`, LAW-04. Không sửa giá hoặc cấp thêm tiền để ép thành công |

## Những test cũ khác sửa fixture

| File / test | Thay đổi | Assertion |
|---|---|---|
| `packages/simulation/src/__tests__/camp-work.test.ts` / `closes an unused call when its resident moves into the Mansion` | Cùng thay fixture hold 10/no leader/tuần đầu bằng take → return hold 40 → hai lệnh chuyển tuần | Giữ nguyên |
| Cùng file / `closes the validated call slot when its NPC is released` | Như trên; dùng helper `callTown` | Giữ nguyên |

Không sửa timeout, bỏ test, giảm số seed hay nới ngưỡng. Fixtures/golden phải tạo lại: **none**. Chỉ sửa setup của ba test trên; các archive/golden cũ giữ nguyên.

## Phạm vi và thẩm quyền

Step 0 cục bộ của G2; `enabled` trong dữ liệu sản phẩm vẫn `false`, chưa có màn hình camp. Dùng worktree và nhánh local được giao, không push, không mở PR. Nhánh G1 giữ nguyên. Nguồn: plan và spec v0.3 tại `docs/p7-npc-design` commit `91b95c2aa97b6c154812b801161af22a8675acb0`; plan thắng khi khác nhau.

Tân, 2026-12-30, nguyên văn: **"Duyệt spec P7-G"**, **"Duyệt kế hoạch P7-G"**, **"Duyệt cả gói"**. Đây là quyền làm trial; những thay đổi test/file và lựa chọn dưới đây còn được Orchestrator gom để hỏi chủ dự án một lần trước PR. Không tự nhận đã đạt G5.

## Room — bước riêng, làm trước G2

`CharacterProfile` và `PotionPanel` đi qua `LazyPanel retryable`. Chỉ yêu cầu tải lần đầu khi mở; component đã tải được giữ để giữ tab. Luồng focus bàn phím giữ nguyên. `CharacterLifeCity` truyền `visible` tới `InsideCity` để hoàn tất Brew khi đang ở Reports không lén tải PotionPanel. Sáu test mới kiểm tra chunk, focus/tab, Brew/tab, hoàn tất Brew khi ẩn và retry cho cả hai panel. Các spec trình duyệt cũ chạm sheet, Potion hoặc load save được liệt kê trong `measurements/browser-files.txt`.

Tải đầu trước room **248.731 B** → sau room **243.578 B**, giảm **5.153 B**. Đây là tổng gzip JS/CSS module, preload và stylesheet của HTML entry, cùng phép đo cho sau G2. Không cộng các chunk chỉ tải khi mở panel. Kết quả cuối và phần dư cho G3 nằm trong bảng tải bên dưới.

## G2.1 → G2.4: test trước, rồi code

| Bước | RED | GREEN / unit sau bước |
|---|---|---|
| Room | Test deferred chunk thất bại; riêng Brew ở tab Reports có RED thực tế sau sửa setup import | 5/5 ban đầu, 6/6 sau ca Reports; unit 6.923 |
| G2.1 | 17 ca thiếu xử lý sau khi sửa đúng workforce fixture | 23 ca ban đầu + 1 hồi quy báo cáo tiền; toàn bộ 6.946 ở mốc bước |
| G2.2 | 16/17 ca ban đầu RED; G1 đã chặn encounter leader nên một ca sẵn xanh; sau đó thêm biên | 23 ca ban đầu; unit 6.969; thêm hồi quy Follow tại cap và hai ca bắt lại |
| G2.3 | 12/16 RED; bốn hành vi G1 đã có | 16/16; unit 6.985 |
| G2.4 | 4/4 thiếu prepared start/pool/strict EXECUTION_ERROR | 52/52 targeted cùng S12; unit 6.989 ở mốc bước |

Log RED/GREEN và sửa setup đều giữ trong `runs/`. Số unit cuối là số ở cổng 6 cuối, không dùng tổng tại mốc giữa làm kết quả cuối.

## Save: không thêm trường, không thêm ruleset

G1 đã dành đủ `Camp` và `Raiders` cho G2. Vẫn ruleset 24. Ba `LogAction` mới là `campInside`, `campCallStop`, `campCallFollow`; tiền tố `camp` đã nằm trong cơ chế từ chối dữ liệu camp giả ở migration v23. Thêm liên kết giữa các trường vào validator; bảng vòng đời kế tiếp được viết trước code G2. Không sửa archive save.

Surgery nhận `part:null` để trị một scar bằng giá Surgery hiện tại, không phải trường save mới; scar không ghi đè `life.beauty`. Bệnh nhân giữ nhà và post dự phòng, nhưng bị loại khỏi bonus post/Mansion.

## Trạng thái đang mở và chuyển trạng thái khác

Kết quả chi tiết: `measurements/g2-edges.tsv`, 299 dòng thăm dò, từ admission, call và caught tạo bằng lệnh thật. Mỗi lệnh bị từ chối giữ nguyên input; mỗi kết quả thành công load được. Có probe save cấu trúc khác nhau và kết hợp field không hợp lệ, không chỉ kiểm kiểu từng field. Patient thực sự chuyển từ Hall vào phòng Mansion và vẫn load được.

| Trường hợp | Kết quả |
|---|---|
| Refusal mở | Admit của chính NPC bị `REFUSAL_OPEN`; Stop/Follow/Inside không đi qua refusal; thẻ leader không dùng AP và có thể trả lời |
| Scene mở của NPC | Chặn Admit/Stop/Follow/Inside bằng `SCENE_OPEN`; không đóng scene để vượt kiểm tra; patient + scene bị từ chối khi load |
| Confrontation | Admission/Inside không xử lý confrontation không liên quan; Follow mở confrontation `leader/harassment` hiện tại; `allow` là `UNKNOWN_LANE`, Plead dùng luật cũ |
| Notice | Renewal không cho NPC dẫn quân; request của patient không chấp nhận Intimacy; vẫn có thể decline. Admission không tự ký lại contract |
| Robbery / meeting đang mở | Không thanh toán thay; các giao dịch miễn AP/có đủ Money vẫn dùng kiểm tra hiện tại. End Week phải giải quyết crisis/robbery theo luật sẵn có; các probe ghi từng refusal |
| Hết AP | Stop/Follow/Inside bị `NO_ACTION_POINTS`; Admit/Discharge/Leader không tự thêm phí AP ngoài plan |
| Action log cũ | Không dựng được bằng chứng inside/healed giả; lệnh dùng AP/treatment từ chối `STALE_COMMAND`; Leader không cần action log |
| Hospital thay loại, đóng hoặc bỏ nhân sự | Xuất viện ngay cùng giao dịch; không mất nhà/post. Save vẫn tự nhận patient với Hospital không hợp lệ bị từ chối |
| Hospital hạ level | Hiện không có lệnh downgrade. Import level 1 đủ staff với một patient hợp lệ; quá capacity bị chặn. Reconcile giữ theo thứ tự id trong capacity |
| Patient được bán / thả | Lệnh SELL_NPC thật sau BUY_NPC slave-market → take/return → Admit bán được và dọn patient; servant không được bán theo luật cũ. Release được |
| Patient chuyển nhà / trang bị | Được. NPC equipment thật (`rare-weapon`) được; đồ của Player bị `KIND_MISMATCH` theo luật cũ |
| Patient được giao post / đề bạt / training / dẫn attack | Đều `NPC_BUSY`; post đang dự phòng vẫn có thể bỏ giao việc |

## Switch, RNG và thứ tự End Week

Không NPC `raiders`: 40 seed × 30 tuần cho mỗi empty/Hall/Mansion, tổng **3.600 tick, 7.200 lệnh**, giống `main` từng byte; **4.007 draw crime** cùng giá trị/thứ tự. Instrument chỉ bọc stream crime trong engine đo, không sửa sản phẩm. Regression kiểm tra không gọi stream camp-call/betray khi không có ứng viên; leader gặp riêng không cần draw. Không đổi stream bot thường.

Thứ tự có `file:line` chính xác ở bảng tự sinh phía dưới: city crime/betrayal dùng context đầu tuần → cộng hold/letter của betrayal → NPC/NTR hiện tại → giải cứu và bắt leader → giải call đã hẹn (capture/quiet đã đóng nó) → Hospital/jail bonus → Haunted/reset healed/inside → hết quiet → dự báo kidnap/event/call. NPC về nhà trong bước giải cứu có `homeWeek` bằng tuần đích nên không được gọi hay phản bội trong lượt đó.

Không rule NTR cũ nào lập `encounter` cho lane leader. Meeting chỉ tăng lane Live 6/Core theo tỷ lệ data và hold 5; Follow còn mở confrontation. Test so sánh nguyên vẹn Lust, Arousal, body, sexExp, condition/print và Player prints. Không scene, Peek, wear, scent. Không Masochistic.

## Những lỗi phát hiện và cách xử lý

| Ca cũ thất bại | Vị trí/cause | Fix trong trial |
|---|---|---|
| `camp-rescue.test.ts`: hai ca `mistreated once, she works again in her third week: an empty Purse` và `...: the robbery answered` | G1 trả NPC mistreated hold 10 nhưng Haunted=true, trái điều kiện dưới20 | Return dọn Haunted dưới20; assertion cũ giữ nguyên |
| Test call save và hai test camp-work ở đầu packet | Fixture G1 còn hold10/no leader/tuần đầu | Chỉ thay setup/cửa sổ tương đối; xin duyệt ở bảng đầu |
| `camp-guard-bot.test.ts`: `GUARD_BOT_CAMP starts with one captive, a staffed Barracks and the switch enabled`; `the prepared camp bot completes twenty weeks with the extended invariants`; `reports rescue losses as facts for conservation and observation` | Prepared garrison recruits hard-code 3, catalog là 4 | Dùng `NPC_POSTS.training.weeks`, không sửa assertion |
| Typecheck ba lỗi report labels | Ba LogAction mới chưa có label | Thêm label từ data, không thêm screen |
| `away10` seed5, tuần23; `starve19` các INVALID TAKE | Follow có thể đưa hold ở nhà tới100; take cũ luôn `joined:false`, trái invariant joined iff100 | Test Follow95→100 và lost attack RED, fix lần1: bắt lại100 gia nhập nếu còn chỗ; nếu đầy giữ99 như luật camp hiện có; có dòng joined cũ |
| `starve19` Follow nhiều lần | `n.ntr.caught++` vượt `NPC_NTR.peek.caughtMax` tại ntr validator | Test lặp Follow RED, fix lần1: clamp đúng cap cũ |
| `whole12` ransom/attack/both | Sửa tay id cohort `weekly_middle`→`x` được loader nhận rồi End Week dereference id cứng | Control không camp trên `main` và trial đều cùng `EXECUTION_ERROR`. Ghi lỗi nền, không mở rộng G2 để sửa; save nguồn giữ nguyên |
| Lượt unit trung gian khi sáu job pace đang chạy | Một test mới Follow còn RED; sáu test cũ timeout: lipstick-guard prepared start; npc-body-balance D2_B02 và D3_B01; wander-guard 10.000 rolls; npc-descriptions D5_T12; core/world/npc seeded full names | Không sửa timeout/assertion. Lượt này bị thay thế vì source đang đổi; cổng cuối chạy sau khi dừng job nặng |
| `tests/e2e/smoke.spec.ts` / `regression build cannot overwrite or enter the production artifact` | Suite dài build regression từ source fabff trong khi production còn c604; key hash entry mới không có trong production | Giữ nguyên assertion. Build cả hai ở head cố định và chạy lại; không đổi test |

`starve19` cuối: 900 End Week, 4.072 save checks, không lỗi mới; còn đúng hai `LEADER RESTED` là expectation sai đã nêu trong brief. `away10` cuối: 300 End Week, 3.871 lệnh, 96 trở về đúng giường, 0 lỗi. Raw giữ cả lần đầu và lần chạy lại; không gọi log còn lỗi nền/known expectation là xanh hoàn toàn.

## Choices I made — xin chủ dự án chốt cùng một lần

1. Giữ post của patient làm reservation, không có bonus; admission không thêm AP; Talk/Gift được, Date/Intimacy/training/post/attack lead không được. Không thêm subsystem hay field.
2. Hospital tính batch: thiếu spendable Money thì cả batch không điều trị/không trừ tiền, giữ admission. Jail trừ2 trước; không trả được thì không có bonus3, term cố định còn giữ và có thư. Bonus jail một lần/NPC/tuần nếu có điều trị thật, không nhân đôi khi dùng cả hai cách.
3. Execute +5 đóng góp vào target Security mỗi tuần trong thời hạn; không cộng dồn5 vào stat mỗi tuần. Giữ tên đã chết trong record leader sẵn có, gated bằng executed, để chọn tên khác khi hết quiet. Jail/execute cho lane mới0, ransom giữ người/lane cũ.
4. Follow vẫn Plead được sau Let her go; validator chỉ cho phép các card leader tồn tại trong trạng thái đó. `allow` leader luôn `UNKNOWN_LANE`. Nếu chủ dự án muốn Follow bị chặn trong trạng thái này, cần đổi điều kiện call và test tương ứng.
5. G2 tạo đường hold100 ở nhà: khi bị bắt lại, xử lý gia nhập ngay nếu đủ slot; khi đầy dùng99 theo quy tắc cap có sẵn. Không tự chuyển NPC ở nhà sang camp khi hold chạm100.

Các sửa setup/script một lần và chứng cứ guard/lệnh thật nằm trong `progress.md`; không có trường hợp sửa sản phẩm quá hai vòng trên một test case. Không tăng số đo hay sửa data cân bằng để đạt mô hình.

## Điểm mở / mâu thuẫn / text còn thiếu — đề nghị cho câu hỏi chung

| Điểm | Đề nghị |
|---|---|
| Spec nêu Hospital có 8/17% raid betrayal nhưng đồng thời cấm patient phản bội | Giữ điều kiện gameplay hiện tại, sửa mô tả mô hình thành0% khi nằm viện liên tục đủ tiền; báo riêng các tuần không điều trị/không admission |
| Chỉ còn vài trăm byte cho G3 dưới249.000 | G3 làm room tiếp trước khi thêm UI/text; chưa đổi ngưỡng. G2 không tune/bỏ test để lấy dung lượng |
| Corruption `weekly_middle`→`x` có sẵn trên main | Đề nghị ghi ticket riêng; nếu muốn chặn trong G2 cần duyệt guard cohort identity ngoài bảng field G2. Trial không làm mất/ghi đè save nguồn |
| Tên executed vẫn nằm trong `camp.leader` | Duyệt cách tái dùng field này, hoặc cần schema/field mới cho previousName; phương án hiện tại nhỏ hơn và không migration |
| Let her go + Follow; unpaid jail; batch care; Security target | Duyệt năm lựa chọn ở trên cùng bảng file/test. Không tự coi đây là quyết định mới của Tân |
| Card/biên nhận ngay sau lựa chọn leader thuộc G3 | Đề xuất English data: `The bandit leader was executed. The camp will be quiet for sixteen weeks.` / `The bandit leader is in jail. His upkeep is 2 Money a week.` / `You took 50 Money for his release. He will return after eight weeks.` Chưa thêm màn hình hay giả báo cáo G3 |

## Giới hạn của kết quả Step 0

20 seed × 2 độ khó × 104 tuần cho mỗi bot là trial, chưa phải gate 500 × 2 × 104 của G5. Recovery policy dùng lệnh thật: giải card/robbery/refusal, Stop call, Talk/Gift/Date khi có thể; patient chỉ Talk/Gift; có gifts từ fixture, Purse120 và Levy20, không tự cấp thêm mỗi tuần. `Crime20/60` là mức khởi đầu, không ghim stat: full End Week vẫn đổi Crime. NPC bị bắt lại là censored, không giả tính hồi phục. So sánh model và mẫu đều ghi denominator trong bảng kết quả.

Pace đầu tại d8183e72 đã được giữ trong attempts; sau hai fix Follow-cap/recapture, sáu mode đều được chạy lại từ engine ở head cuối và có meta HEAD/tree riêng. Bot20, unit/gates, browser và timing cuối nêu head riêng. Đây vẫn là Step 0, chưa thay thế toàn bộ gate G5. Full smoke do cloud Tester chạy trên patch; local chạy danh sách browser được giao, trace off. Không mở PR, không có CI/independent review/merge để tự ghi PASS.

Helper metadata ban đầu dùng alias `exports` đã cũ sau `module.exports` của esbuild: meta pace ghi `undefined`, dù suffix trong file engine đã có đúng SHA. `engine-metadata-repair.tsv` ghi hash trước/sau và hash body; chỉ sửa export metadata, body game giữ nguyên từng byte. Bản meta gốc giữ trong `attempts/metadata-undefined`, bản hiệu chỉnh ghi rõ hậu kiểm. Parser tổng hợp TSV được sửa một lần để giữ cột failure rỗng cuối dòng, có kiểm đủ số cột; không bỏ seed/lỗi để qua kiểm tra.

Môi trường giữ: checkout chính đang có sẵn và đúng worktree được giao; không tạo clone/worktree/node_modules mới, không cài dependency. Storage thu hồi: **0 B**; không xóa hay di chuyển tài sản để giả tiết kiệm.


## Bảng vòng đời và liên kết field

# G2 lifecycle and load contract (written before G2 product changes)

All week numbers use the sole city clock. Closing week W resolves into Planning/report week W+1. A home arrival in W+1 receives the home warning there; it is ineligible for call/betrayal during that transition. All rejected commands preserve the complete session.

| Field | Sets / clears | Together with other fields on load |
|---|---|---|
| camp.call | Forecast after existing NTR planning; stop/follow or due meeting clears; taking/departing/moving to Mansion/admitting/keeping inside/leader capture clears | Resident with raiders, hold >=20, homeWeek < call.week, Retainers' Hall, no patient/inside, leader free, no competing NTR plan/scene; current or next week only. Normal forecasting uses the current destination clock week and therefore skips this week's arrivals |
| camp.caught | Won rescue, new camp-only draw; ANSWER_LEADER clears | Same named leader exists; jailed=null, executed=false, quietUntil=null; no call/plan/event; pending answer retained through End Week |
| camp.jailed | ANSWER_LEADER jail; quiet expiry clears | Same name as leader; caught=null, executed=false, quietUntil strictly future, no call/plan/event |
| camp.executed | ANSWER_LEADER execute; quiet expiry clears | Retain the executed leader's name in leader until replacement; caught/jailed=null, quietUntil strictly future, no call/plan/event or held NPC; leader lane removed |
| camp.quietUntil | execute +16, jail +12, ransom +8; expiry clears | While future there is no call/plan/event. A jail/execution needs it; expired marker cannot retain jail/execution. Ransom retains same leader/name; replacement after jail/execution excludes previous name |
| raiders.hold | return/camp events; agreed actions/Hospital reduce; Discipline +3, meeting +5, betrayal +10 | Integer 0..100. Only a held joined NPC requires exactly 100; home NPC may be at any hold |
| raiders.haunted | return after mistreatment or hold>=60; any treatment clears below20 | At home cannot remain true below20; no rule derives it from current hold alone because source mistreatment history is not retained at home |
| raiders.homeWeek | return sets current clock, capture nulls | Household raiders always non-null homeWeek <= city week; held always null. First home week has healed=0 until a voluntary action and no pending call |
| raiders.inside | KEEP_INSIDE requires danger/free leader, AP proof; closing-week home step clears | At home; action log is this week and contains done campInside for her; cannot coexist with a call. Later agreed care may remove the danger while inside stays true until End Week, so load proves the action instead of requiring danger again |
| raiders.patient | ADMIT_NPC Hospital id; discharge / no further hold / invalid Hospital / departure / capture clears | Home NPC with hold>0, valid enabled fully staffed Hospital; patients <= level. She keeps bed and reserved post but has no effective post/Mansion work. No training, date/intimacy pending, call or NTR encounter plan |
| raiders.healed | Agreed Talk/Gift/Date/Intimacy add actual reduction capped5; home weekly step/capture/return clears | Integer0..5; >0 requires current-week successful eligible action(s), <= sum of their configured reductions. Hospital and jail bonus do not count toward own-time cap |
| raiders.scars | camp men increases to3; Hospital surgery removes one | Integer0..3, Beauty calculated from base minus5 each; never mutates base Beauty for scar surgery |
| raiders.wornOutUntil | mistreated return sets homeWeek+2 | Null or homeWeek+2, upper bound by current week+2; work gating uses sole clock. Held may carry an old past marker from an earlier stay |

## Choices I made (trial proposals)

1. Patient retains her post reservation; admission blocks assignment/promotion/training and Date/Intimacy, but permits unassignment, home move, equipment, release/sale and Talk/Gift. Admission with an active target scene, refusal or attack leadership refuses. No extra AP cost for admission/discharge or leader answer (plan only charges stop/follow/inside).
2. Replacing/pausing/un-staffing a Hospital discharges its patients atomically, retaining their home and post; reducing capacity retains patients in id order only up to level. There is no downgrade command today; impossible imported combinations are rejected.
3. A weekly Hospital batch is all-or-nothing for the Purse, using spendable Money after existing charges. An unpaid batch treats nobody, charges nothing, retains eligible admissions and prints one plain line. Operating needs enabled/full workforce/Herbs/upkeep as today's Hospital does.
4. Admission and inside cancel a future NTR encounter/call but do not settle an unrelated confrontation. Leader capture closes leader calls, plans and events immediately, before any due meeting. The existing non-leader NTR rules never schedule the leader.
5. Quiet expiry is processed before forecasting and after home treatment; jailed bonus/cost and executed Security apply for each of the promised closing weeks. No replacement-name field is needed: on expiry choose a different name before dropping the jailed/current leader.

G2.3 readings before product: retain the executed name in the existing leader record, gated by executed, so replacement can exclude it without adding save state. A new leader after execute/jail gets a fresh lane; ransom keeps the existing man/lane. Security +5 contributes to the weekly Security target through the existing order engine. Jail charges 2 before the Hospital batch; when spendable Money cannot pay 2 it charges nothing, grants no treatment bonus, and retains the fixed jail term with a letter. The +3 is once per NPC per week with any real own/Hospital treatment. Caught/quiet states cannot retain captives, calls, plans or events: a won rescue already returned or sold everyone.

These are proposed trial choices, not new owner approvals. Validator work follows this table; any unavoidable exception is recorded here and in packet.md.


## Số đo cuối và bằng chứng

Bước 5/5: packet local; không push/PR. Local gates ở đúng head trên: **Tests  6993 passed (6993)**, 7 lệnh exit0. Browser trace off: **1 passed (11.8s); 772 passed (11.9m)**. Full smoke cloud còn chờ. Thời điểm, command, stdout/stderr và exit code ở `runs/final-gates.txt`, `runs/final-browser.txt`, `runs/performance.txt`; không dùng lượt trung gian lẫn source làm kết quả cuối.

### Bot 20 seed × 2 độ khó ×104

| command | tried | accepted |
|---|---|---|
| ADMIT_NPC | 884 | 448 |
| KEEP_INSIDE | 327 | 323 |
| ANSWER_CALL | 59 | 59 |
| ANSWER_LEADER | 3 | 3 |
| ANSWER_LEADER/execute | 2 | 2 |
| ANSWER_LEADER/jail | 0 | 0 |
| ANSWER_LEADER/ransom | 1 | 1 |
| CAMP_GUARD | 39 | 39 |
| CAMP_ANSWER | 14873 | 105 |
| CAMP_ANSWER/word | 7310 | 27 |
| CAMP_ANSWER/scout | 7114 | 26 |
| CAMP_ANSWER/ransom | 38 | 16 |
| CAMP_ANSWER/attack | 411 | 36 |
| attack/lead | 107 | 10 |
| attack/mixed | 227 | 30 |
| attack/sell | 2 | 1 |

Bot thường: xem `ordinary-20-seeds.tsv`; mọi game phải baselineSame=true, không có violation. Camp: `camp-20-seeds.tsv`. Các lựa chọn bằng0 cũng được giữ trong báo cáo; không bù seed để làm đẹp số. EXECUTION_ERROR là violation kết thúc game ở cả hai chế độ.

### Testers trên trial cuối

| job | exit | knownBaseCohortFaults | knownWrongRested | unknownFaults |
|---|---|---|---|---|
| matrix | 0 | 0 | 0 | 0 |
| whole-ransom | 0 | 1 | 0 | 0 |
| whole-attack | 0 | 1 | 0 | 0 |
| whole-both | 0 | 1 | 0 | 0 |
| graft-single | 0 | 0 | 0 | 0 |
| graft-pairs | 0 | 0 | 0 | 0 |
| away | 0 | 0 | 0 | 0 |
| starve | 0 | 0 | 2 | 0 |

Cohort corruption là lỗi nền đã có control main; hai LEADER RESTED là expectation sai được brief nêu trước. Không che các dòng này thành PASS. Mọi unknownFaults phải bằng0.

### Pace 500 seed mỗi Crime khởi đầu / mode

| mode | startingCrime | recovered | censored | minWeeks | medianWeeks | maxWeeks | meanWeeks | raidRecoveredPercent | raidAllPercent | meanCallsAll |
|---|---|---|---|---|---|---|---|---|---|---|
| own | 20 | 484 | 16 | 16 | 17 | 21 | 16.927685950413224 | 2.8925619834710745 | 3 | 2.104 |
| own | 60 | 477 | 23 | 16 | 17 | 24 | 17.450733752620547 | 13.417190775681343 | 13.8 | 2.218 |
| hospital50 | 20 | 500 | 0 | 10 | 10 | 10 | 10 | 0 | 0 | 0 |
| hospital50 | 60 | 500 | 0 | 10 | 10 | 10 | 10 | 0 | 0 | 0 |
| hospital80 | 20 | 500 | 0 | 8 | 8 | 8 | 8 | 0 | 0 | 0 |
| hospital80 | 60 | 500 | 0 | 8 | 8 | 8 | 8 | 0 | 0 | 0 |
| hospital100 | 20 | 500 | 0 | 7 | 7 | 7 | 7 | 0 | 0 | 0 |
| hospital100 | 60 | 500 | 0 | 7 | 7 | 7 | 7 | 0 | 0 | 0 |
| both50 | 20 | 500 | 0 | 8 | 8 | 8 | 8 | 0 | 0 | 0 |
| both50 | 60 | 500 | 0 | 8 | 8 | 8 | 8 | 0 | 0 | 0 |
| both80 | 20 | 500 | 0 | 7 | 7 | 7 | 7 | 0 | 0 | 0 |
| both80 | 60 | 500 | 0 | 7 | 7 | 7 | 7 | 0 | 0 | 0 |

Spec: own tốt nhất16, thường20; Hospital7–10; raid betrayal own14/29%, Hospital8/17%. Trong game Crime đổi theo Security/order, không giữ20/60 suốt lượt; town có Barracks nên Crime giảm nhanh. Own dùng quan hệ ban đầu80 và gifts có sẵn, nên thường gần17 hơn20. Hospital đủ tiền liên tục thì điều kiện patient chặn cả betrayal và call, nên0% là hệ quả luật chứ không tune số. Cột raidRecoveredPercent dùng đúng những ca đã hồi phục làm mẫu số; raidAllPercent dùng toàn500. Censored là bị bắt lại trước hồi phục. Calls tính số card đã thấy, không lẫn số cuộc gặp. `pace-first200.tsv` là 200 seed đầu theo cùng policy; `pace-recovery200.tsv` dừng tại ca hồi phục thành công thứ200 và vẫn tính mọi seed censored trước đó. Không chọn lại mẫu theo kết quả.

### Money bên cạnh Levy

| town | difficulty | levyPercent | levyMoney | netPurseAfterOtherCosts | hospital12Share | jail2Share | secondRansom80Weeks |
|---|---|---|---|---|---|---|---|
| opening | normal | 10 | 2.675 | 2.675 | 4.4859813084112155 | 0.7476635514018692 | 29.90654205607477 |
| opening | normal | 20 | 5.351 | 5.351 | 2.242571481965988 | 0.3737619136609979 | 14.950476546439917 |
| opening | easy | 10 | 5.708 | 5.708 | 2.102312543798178 | 0.35038542396636296 | 14.01541695865452 |
| opening | easy | 20 | 11.418 | 11.418 | 1.0509721492380453 | 0.17516202487300755 | 7.0064809949203015 |
| prepared | normal | 10 | 5.012 | 5.012 | 2.394253790901836 | 0.3990422984836393 | 15.961691939345572 |
| prepared | normal | 20 | 10.024 | 10.024 | 1.197126895450918 | 0.19952114924181966 | 7.980845969672786 |
| prepared | easy | 10 | 10.518 | 10.518 | 1.1409013120365088 | 0.19015021867275145 | 7.606008746910058 |
| prepared | easy | 20 | 21.036 | 21.036 | 0.5704506560182544 | 0.09507510933637572 | 3.803004373455029 |

Hospital12 và jail2 mỗi tuần; cả hai14. Ở town prepared normal, Levy20 đem10.024, Hospital riêng đã cao hơn; ransom lần hai80 tương đương7.98 tuần Levy đó (chưa chi khác). Giá và Money thực tế dùng milli; bảng đổi sang Money. Lệnh ransom thứ nhất trừ60; sau robbery để mất tiền, lần hai cần80 nhưng chỉ còn70.25 nên từ chối nguyên tử. Không sửa giá để đủ trả.

Mốc plan Clarifications after G1 point6 là khoảng6.4 Money ở Levy10 và11.3 ở Levy20, trên town G1 đã thả worker để hợp luật workforce. Với mốc đó Hospital12 bằng187.5%/106.2% Levy; jail2 bằng31.3%/17.7%; ransom80 cần12.5/7.08tuần trước chi khác. Hai town trong bảng trên là opening/prepared hiện tại nên input kinh tế khác; G2 không đổi công thức Levy hoặc giá.

### End Week — 10 process mỗi engine, luân phiên, chạy riêng

| engine | run | samples | medianMs | p95Ms | maxMs | meanMs |
|---|---|---|---|---|---|---|
| main | 1 | 60 | 25.870499999999993 | 30.109800000000178 | 30.627200000000016 | 26.181883333333325 |
| trial | 1 | 60 | 27.852699999999913 | 32.515699999999924 | 33.139999999999986 | 28.08837666666668 |
| main | 2 | 60 | 27.601400000000012 | 32.048 | 33.183700000000044 | 27.873295000000002 |
| trial | 2 | 60 | 25.933299999999917 | 30.888099999999895 | 31.789900000000216 | 26.30607666666665 |
| main | 3 | 60 | 26.885099999999966 | 31.458699999999908 | 33.12049999999999 | 26.903208333333325 |
| trial | 3 | 60 | 28.712800000000016 | 38.40210000000002 | 41.26030000000014 | 29.069425000000013 |
| main | 4 | 60 | 26.273099999999886 | 31.040199999999913 | 33.73339999999996 | 26.87041833333335 |
| trial | 4 | 60 | 27.485800000000154 | 31.598500000000058 | 39.908500000000004 | 27.763731666666647 |
| main | 5 | 60 | 26.069300000000112 | 30.892299999999977 | 31.02589999999998 | 26.445658333333313 |
| trial | 5 | 60 | 26.244000000000142 | 29.161299999999983 | 31.792899999999918 | 26.335188333333324 |
| main | 6 | 60 | 26.434099999999944 | 30.876699999999914 | 32.97970000000009 | 26.74286333333334 |
| trial | 6 | 60 | 26.212800000000016 | 30.63639999999998 | 31.986899999999878 | 26.628426666666666 |
| main | 7 | 60 | 27.777199999999993 | 30.323599999999715 | 30.936300000000074 | 27.676849999999988 |
| trial | 7 | 60 | 27.59310000000005 | 34.46710000000007 | 35.25559999999996 | 28.014318333333296 |
| main | 8 | 60 | 29.16039999999998 | 38.80759999999998 | 41.77749999999992 | 30.042738333333318 |
| trial | 8 | 60 | 26.358100000000036 | 29.34140000000002 | 32.79480000000012 | 26.558436666666672 |
| main | 9 | 60 | 26.845299999999952 | 30.575399999999945 | 33.36539999999991 | 27.032346666666665 |
| trial | 9 | 60 | 27.4529 | 30.709600000000023 | 31.39989999999989 | 27.497841666666652 |
| main | 10 | 60 | 26.765499999999975 | 30.055499999999938 | 36.04179999999997 | 26.824301666666667 |
| trial | 10 | 60 | 27.804000000000087 | 31.383499999999913 | 41.7822000000001 | 27.922026666666664 |

Mỗi process chỉ nạp một engine; cùng raw fixture100 NPC tổng cộng, full camp4 (2joined/2held), ba Barracks, Hospital level2 đủ2patient và một call. 20 warmups,60 sample/process. Toàn bộ median phải dưới50ms; xem p95/max riêng để không giấu jitter. `perf-*-*.tsv` là raw từng process.

| mainMeanOfProcessMediansMs | trialMeanOfProcessMediansMs | meanPairedDeltaMs | minPairedDeltaMs | maxPairedDeltaMs | maxTimedSampleMs | timedSamples |
|---|---|---|---|---|---|---|
| 26.968189999999982 | 27.164950000000033 | 0.1967600000000509 | -2.8022999999999456 | 1.9821999999999207 | 41.7822000000001 | 1200 |

Trung bình median của10process: main26.968ms, trial27.165ms, chênh+0.197ms. Chênh từng cặp từ−2.802 đến+1.982ms; không kết luận overhead bằng0. Cả1.200 sample đều dưới50ms, max41.782ms. Lượt này là TUF; phép đo cloud thuộc lượt Tester tiếp theo.

### Save và first download

| head | tree | npcs | held | bytes | limit |
|---|---|---|---|---|---|
| fabff80dbb34ac8d357396f37de19501cee762a8 | 228867cb10188a49f64c48da2237c1e000d5378c | 100 | 4 | 401081 | 1048576 |

| head | tree | file | gzipBytes |
|---|---|---|---|
| fabff80dbb34ac8d357396f37de19501cee762a8 | 228867cb10188a49f64c48da2237c1e000d5378c | assets/index-Dx1qjRzV.js | 243195 |
| fabff80dbb34ac8d357396f37de19501cee762a8 | 228867cb10188a49f64c48da2237c1e000d5378c | assets/index-cRB5J9XA.css | 5441 |
| TOTAL | 248636 |  |  |

Raw save `perf-fixture.save.txt` round-trip; raw gzip JS/CSS, HTML entry và hash uncompressed trong `measurements/download/`. Không có fixture/golden cần tái tạo để đổi expected.

### Thứ tự với vị trí code

| Bước | Vị trí |
|---|---|
| Betrayal chọn trong crime, trước điều trị | `packages/simulation/src/crime-week.ts:28` |
| Cộng hold sau betrayal và tạo thư có tên | `packages/simulation/src/character-life-command.ts:183` |
| Giải cứu/capture leader trước meeting | `packages/simulation/src/camp-week.ts:67` |
| Giải call đến hạn | `packages/simulation/src/camp-week.ts:79` |
| Hospital/jail, Haunted và reset | `packages/simulation/src/camp-home.ts:43` |
| Quiet expiry sau treatment, trước forecasts | `packages/simulation/src/camp-week.ts:87` |
| Call forecast sau NTR/treatment | `packages/simulation/src/camp-week.ts:95` |

## Files ngoài bảng G2, kể cả room

Bảng G2 trong plan chỉ liệt kê vùng rộng; đánh dấu thận trọng theo đường dẫn. Bảng đủ49file ở `measurements/files.tsv`; test harness G2.4 là code dưới `__tests__`, không ship trong product.

| File | Vì sao | Phương án không sửa |
|---|---|---|
| `packages/core/src/character/validate.ts` | Nối proof patient/healed/inside vào cả load và live guard | Không có thì field đúng riêng lẻ vẫn sai khi ghép |
| `packages/core/src/data/npc-camp-text.json` | Letters/refusals là data, nhãn action dùng lại cùng nguồn | Không sửa thì phải hard-code text trong logic |
| `packages/core/src/index.ts` | Export helper core qua ranh giới package hiện tại | Import xuyên nội bộ sẽ tạo lệ thuộc không cần thiết |
| `packages/core/src/mansion/effects.ts` | Patient không tạo Mansion bonus | Chỉ chặn UI vẫn để bonus chạy |
| `packages/core/src/mansion/rules.ts` | Một điều kiện patient cho City/Mansion post activity | Lặp kiểm tra ở từng nơi dễ lệch |
| `packages/core/src/ntr/invariants.ts` | Chỉ card leader được tồn tại sau Let her go để Follow/Plead dùng được | Chặn Follow ở Let her go; cần chốt nghĩa khác |
| `packages/core/src/ntr/rules.ts` | Patient và người có call không có encounter route cạnh tranh | Dọn sau khi đã tiêu draw sẽ vi phạm stream |
| `packages/core/src/trial/items.ts` | Context transient đưa nguy hiểm, quiet Security và Hospital hoạt động vào tick | Quét lại hoặc thêm state lưu đều lớn hơn |
| `packages/core/src/trial/types.ts` | Optional betrayer trong crime report để gọi đúng tên và cộng hold | Suy đoán từ text không đáng tin |
| `packages/persistence/src/__tests__/camp-v03.test.ts` | Test/fixture nghiệm thu và hồi quy; tên test ở packet | Không thêm thì thiếu bằng chứng regression |
| `packages/simulation/src/__tests__/camp-bot-home.test.ts` | Test/fixture nghiệm thu và hồi quy; tên test ở packet | Không thêm thì thiếu bằng chứng regression |
| `packages/simulation/src/__tests__/camp-calls.test.ts` | Test/fixture nghiệm thu và hồi quy; tên test ở packet | Không thêm thì thiếu bằng chứng regression |
| `packages/simulation/src/__tests__/camp-home-fixture.ts` | Test/fixture nghiệm thu và hồi quy; tên test ở packet | Không thêm thì thiếu bằng chứng regression |
| `packages/simulation/src/__tests__/camp-home.test.ts` | Test/fixture nghiệm thu và hồi quy; tên test ở packet | Không thêm thì thiếu bằng chứng regression |
| `packages/simulation/src/__tests__/camp-leader.test.ts` | Test/fixture nghiệm thu và hồi quy; tên test ở packet | Không thêm thì thiếu bằng chứng regression |
| `packages/simulation/src/__tests__/camp-recapture.test.ts` | Test/fixture nghiệm thu và hồi quy; tên test ở packet | Không thêm thì thiếu bằng chứng regression |
| `packages/simulation/src/__tests__/camp-work.test.ts` | Test/fixture nghiệm thu và hồi quy; tên test ở packet | Không thêm thì thiếu bằng chứng regression |
| `packages/simulation/src/__tests__/guard-bot/commands.ts` | Test/fixture nghiệm thu và hồi quy; tên test ở packet | Không thêm thì thiếu bằng chứng regression |
| `packages/simulation/src/__tests__/guard-bot/run.ts` | Test/fixture nghiệm thu và hồi quy; tên test ở packet | Không thêm thì thiếu bằng chứng regression |
| `packages/simulation/src/camp-call.ts` | Tách xử lý Stop/Follow/Inside và meeting không tình dục | Gộp vào camp-command sẽ trộn nhiều trách nhiệm |
| `packages/simulation/src/camp-leader.ts` | Tách lifecycle leader/quiet/cleanup | Gộp vào camp-week khó rà soát thứ tự |
| `packages/simulation/src/camp-move.ts` | Clear Haunted dưới20 và gia nhập khi bắt lại hold100 | Không sửa thì load hoặc End Week bị EXECUTION_ERROR |
| `packages/simulation/src/camp-rescue.ts` | Capture đóng plan/call trước meeting; thư joined khi bắt lại100 | Dọn muộn sẽ có cuộc gặp với leader trong tù |
| `packages/simulation/src/character-life-command.ts` | Nối commands, thứ tự tick, reconcile và report tiền sau điều trị | Một dispatcher khác làm lệch transaction hiện tại |
| `packages/simulation/src/household-week.ts` | Agreed request chữa hold, patient không Intimacy và call được dọn | Bỏ qua request tạo lỗ trong cap5/proof |
| `packages/simulation/src/mansion-command.ts` | Chặn training của patient ở dispatcher hiện tại | Chỉ chặn đường City vẫn còn đường Mansion |
| `packages/simulation/src/npc-care-command.ts` | Surgery scar dùng giá/cap/Herbs hiện tại | Tạo command Surgery riêng là subsystem thừa |
| `packages/simulation/src/npc-ntr-command.ts` | allow leader UNKNOWN_LANE trước các guard khác; Plead card leader | Không sửa thì Follow tạo card không giải được |
| `packages/simulation/src/tile-trial-week.ts` | Ghi Hospital thực sự được vận hành vào context transient | Kiểm tra đủ staff nhưng thiếu funding có thể vẫn chữa |
| `packages/ui/src/CharacterLifeCharacters.svelte` | Room đã được giao riêng: lazy load, visible, retry, focus/tab | Không sửa thì không có chỗ dưới trần first download |
| `packages/ui/src/CharacterLifeCity.svelte` | Room đã được giao riêng: lazy load, visible, retry, focus/tab | Không sửa thì không có chỗ dưới trần first download |
| `packages/ui/src/InsideCity.svelte` | Room đã được giao riêng: lazy load, visible, retry, focus/tab | Không sửa thì không có chỗ dưới trần first download |
| `packages/ui/src/lazy-panel.ts` | Room đã được giao riêng: lazy load, visible, retry, focus/tab | Không sửa thì không có chỗ dưới trần first download |
| `packages/ui/src/report-labels.ts` | Ba LogAction mới bắt buộc có label để typecheck; đọc từ data | Bỏ label hoặc cast sẽ nới kiểu |
| `tests/e2e/camp-room.spec.ts` | Room đã được giao riêng: lazy load, visible, retry, focus/tab | Không sửa thì không có chỗ dưới trần first download |

## Kích thước theo task — cộng thêm và xóa, không JSON

| task | kind | changedLines |
|---|---|---|
| G2.1 | product | 199 |
| G2.1 | test | 215 |
| G2.2 | JSON | 27 |
| G2.2 | product | 171 |
| G2.2 | test | 222 |
| G2.3 | product | 46 |
| G2.3 | test | 89 |
| G2.4 | test | 74 |
| Room | product | 21 |
| Room | test | 92 |

Tổng không JSON **1129 dòng**, dưới2.000; không cần đề xuất tách. Shared files quy về task có trách nhiệm chính trong files.tsv, không đếm đôi. JSON được báo riêng, không biến thành fixture để né trần.

## Text data mới/đổi

Không có câu G2 English nguyên văn bắt buộc trong spec; các dòng sau là đề xuất đơn giản theo ý nghĩa spec. Không thêm mô tả tình dục/cảnh/Peek cho leader.

| Place | Line | Nguồn / trạng thái |
|---|---|---|
| `npc-camp-text.json#forceUnavailable` | Force is not offered while she is recovering from the camp. | Đề xuất English; ý nghĩa theo spec §9–11 / plan D10–13 |
| `npc-camp-text.json#patientBusy` | She is a Hospital patient this week. | Đề xuất English; ý nghĩa theo spec §9–11 / plan D10–13 |
| `npc-camp-text.json#hospitalUnavailable` | Choose an operating Hospital with a free bed. | Đề xuất English; ý nghĩa theo spec §9–11 / plan D10–13 |
| `npc-camp-text.json#hospitalFull` | This Hospital has no free patient bed. | Đề xuất English; ý nghĩa theo spec §9–11 / plan D10–13 |
| `npc-camp-text.json#noTreatmentNeed` | She does not need treatment for the camp's hold. | Đề xuất English; ý nghĩa theo spec §9–11 / plan D10–13 |
| `npc-camp-text.json#treatmentMoney` | There is not enough Player Money for Hospital treatment. | Đề xuất English; ý nghĩa theo spec §9–11 / plan D10–13 |
| `npc-camp-text.json#treatmentUnpaid` | The Hospital could not treat anyone: not enough spendable Money. | Đề xuất English; ý nghĩa theo spec §9–11 / plan D10–13 |
| `npc-camp-text.json#treated` | The Hospital treated {name} for the camp's hold. | Đề xuất English; ý nghĩa theo spec §9–11 / plan D10–13 |
| `npc-camp-text.json#homeDanger` | {name} is home, but the bandit leader still has a hold on her. | Đề xuất English; ý nghĩa theo spec §9–11 / plan D10–13 |
| `npc-camp-text.json#callAnswer` | Choose Stop or Follow for her call. | Đề xuất English; ý nghĩa theo spec §9–11 / plan D10–13 |
| `npc-camp-text.json#alreadyInside` | She is already staying inside this week. | Đề xuất English; ý nghĩa theo spec §9–11 / plan D10–13 |
| `npc-camp-text.json#noDanger` | There is no camp danger to prevent for her this week. | Đề xuất English; ý nghĩa theo spec §9–11 / plan D10–13 |
| `npc-camp-text.json#noCall` | There is no call for her to answer this week. | Đề xuất English; ý nghĩa theo spec §9–11 / plan D10–13 |
| `npc-camp-text.json#callWarning` | The bandit leader has asked {name} to meet him next week. | Đề xuất English; ý nghĩa theo spec §9–11 / plan D10–13 |
| `npc-camp-text.json#metLeader` | {name} met the bandit leader. They talked and made plans. | Đề xuất English; ý nghĩa theo spec §9–11 / plan D10–13 |
| `npc-camp-text.json#betrayal` | {name} helped the bandits during this week's crime. | Đề xuất English; ý nghĩa theo spec §9–11 / plan D10–13 |
| `npc-camp-text.json#insideAction` | Keep her inside | Đề xuất English; ý nghĩa theo spec §9–11 / plan D10–13 |
| `npc-camp-text.json#stopCallAction` | Stop the call | Đề xuất English; ý nghĩa theo spec §9–11 / plan D10–13 |
| `npc-camp-text.json#followCallAction` | Follow her to the leader | Đề xuất English; ý nghĩa theo spec §9–11 / plan D10–13 |
| `npc-camp-text.json#leaderAnswer` | Choose Execute, Jail or Take a ransom for the leader. | Đề xuất English; ý nghĩa theo spec §9–11 / plan D10–13 |
| `npc-camp-text.json#noLeaderCard` | There is no captured leader waiting for an answer. | Đề xuất English; ý nghĩa theo spec §9–11 / plan D10–13 |
| `npc-camp-text.json#jailUnpaid` | The jail could not be paid: not enough spendable Money. Treatment received no jail bonus. | Đề xuất English; ý nghĩa theo spec §9–11 / plan D10–13 |
| `npc-camp-text.json#jailPaid` | The jail was paid {money} Money for another week. | Đề xuất English; ý nghĩa theo spec §9–11 / plan D10–13 |
| `npc-camp-text.json#newLeader` | A new bandit leader has risen: {name}. | Đề xuất English; ý nghĩa theo spec §9–11 / plan D10–13 |
| `npc-camp-text.json#leaderBack` | {name} has returned to the bandits. The quiet weeks are over. | Đề xuất English; ý nghĩa theo spec §9–11 / plan D10–13 |

Các refusal dùng lại nguyên văn hôm nay: `The plan changed. Refresh the action before retrying.` (stale); `Read the report, then choose Plan next week.` (phase); `Answer the pending refusal first.`; `Answer the scene with her first.`; `No action points remain this week.`; `Select a known lane.`; lỗi nội bộ `The action failed validation; the original session was preserved.`. Chúng được dùng ở camp-home/call/leader, scene/NTR helpers hiện có; không phải letter mới.

## Patch và bàn giao

`trial.patch` là `git diff --binary BASE HEAD`; isolated index áp patch từ base dựng lại đúng tree `228867cb10188a49f64c48da2237c1e000d5378c` (`measurements/patch-proof.txt`). `SHA256SUMS.txt` dùng LF/UTF-8 không BOM. Không email, đường dẫn máy, credential, trace.zip hay full JSON report; mỗi file ≤5MB. Chưa có PR/CI/review độc lập/G5.

Đích mailbox khi Orchestrator chuyển: `docs/codex-handoff/carry-over/p7g-g2-local/step-0/packet.md`. Giữ nhánh local và worktree để chờ brief. **Thao tác tiếp theo dưới2 phút:** đọc bảng expected/test và Choices I made rồi gom một câu hỏi cho Tân.

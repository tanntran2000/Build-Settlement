# Rà soát tham chiếu và số đếm G1

Đối chiếu source trực tiếp vì graph codebase-memory có index cũ và không phủ các file camp mới. Các dòng dưới đây tính từ trial; bảng file đầy đủ và diff đi cùng packet.

## NPC rời roster: đóng, mang theo, hay bỏ qua

| Nơi lưu / nơi dùng | takeNpc xử lý | Lý do / đường khép kín |
|---|---|---|
| `packages/simulation/src/camp-move.ts:7` roster + profile cùng index | Mang theo | Lấy đúng NPC/profile rồi splice cả hai; thêm đúng một `CampNpc`. Return thêm cùng record, không generate lại. |
| `packages/simulation/src/camp-move.ts:15` `postTileId`, `postLead` | Đóng | Clear post/lead; `settlePostLeads` tại dòng 25 chọn lại helper. |
| `packages/simulation/src/camp-move.ts:15` household request/notice | Đóng | Request nằm trong `household.notice`, không có queue request riêng. |
| `packages/simulation/src/camp-move.ts:15` household training | Đóng | Không chiếm training yard khi bị giữ. |
| `packages/simulation/src/camp-move.ts:16` NTR planned, choice, confrontation, doorstep | Đóng | Không còn card/scene có thể tác động tới NPC đã rời roster. Doorstep là chỗ bảng plan chưa gọi tên riêng. |
| `packages/simulation/src/camp-move.ts:9` Player scene | Đóng nếu cùng NPC | `player.scene` là liên kết sống; các print lịch sử bên dưới không phải scene. |
| `packages/simulation/src/camp-move.ts:10` Player pending refusal | Đóng nếu cùng NPC | Giữ action entry đã tiêu AP; không hoàn AP vì bị bắt. |
| `packages/simulation/src/camp-move.ts:11` camp warning plan | Đóng nếu cùng NPC | Không để warning tham chiếu một người đã bị giữ. |
| `packages/simulation/src/camp-move.ts:12` camp.call | Đóng nếu cùng NPC | Slot G2 được G1 validate; G1 không tạo cuộc hẹn. Chỗ mới của v0.3. |
| `packages/simulation/src/camp-move.ts:13` bonds | Mang theo | Tách toàn bộ cạnh có endpoint này vào `CampNpc.bonds`. |
| `packages/simulation/src/npc-bonds-week.ts:83` degree + lover của endpoint ở nhà | Mang theo dưới dạng giữ chỗ | Cạnh frozen vẫn chiếm giới hạn 5 và lover. Đây là chỗ plan bỏ sót; random seed 0 đã tạo được lỗi return trước sửa. Cạnh tới người đã rời cả hai roster không giữ chỗ nữa. |
| `packages/simulation/src/camp-move.ts:73` khôi phục bonds | Mang theo | Chỉ nối tới người còn ở nhà; nếu endpoint kia vẫn held, chuyển cạnh sang row của người ấy. Nếu endpoint đã rời, bỏ qua cạnh đó. |
| `packages/simulation/src/household-week.ts:110` equipped item owners | Đóng qua policy cũ | `settleDepartingEquipment`: đồ về kho; nếu toàn bộ không vừa thì bỏ owner map theo policy departing gear hiện có. Owner đã chấp nhận, không thêm field để giữ gear trong camp. |
| `packages/simulation/src/camp-move.ts:18` raiders + leader lane | Mang theo / khởi tạo | Giữ scars/hold cũ khi có, reset trạng thái về nhà/treatment; thêm lane leader ở cuối nếu thiếu. |
| `packages/simulation/src/camp-move.ts:17` orderedRest | Đóng | Chỉ thị làm việc của tuần ở nhà không chạy trong camp. |
| `packages/core/src/world/npc-household.ts:70` home, room, role | Mang theo và giữ chỗ nếu chưa joined | Không trả giường cho người khác. Joined thả giường; về lại thì chọn chỗ còn trống hoặc bán theo quy tắc. |
| `packages/simulation/src/household-week.ts:21` wages/contract | Mang theo, đóng băng | Household chỉ chạy trên roster sống. Camp không trả wage, không giảm contract. |
| `packages/core/src/world/npc.ts:34` life, intent, arc, secret, body, condition | Mang theo | Không có ID NPC khác trong intent/arc/secret. Timer condition frozen theo capture week; hết hạn dọn khi về. Camp event không sửa sexual stats/body/wear/scent. |
| `packages/core/src/interaction/types.ts:8` Player action entries | Bỏ qua có chủ ý | Đây là lịch sử AP đã chi, không phải lệnh còn chờ; validator không đòi NPC còn ở roster. |
| `packages/core/src/condition/types.ts:29` prints; `packages/core/src/ntr/types.ts:23` body/history; report rows | Bỏ qua có chủ ý | Bằng chứng lịch sử có thể nhắc người vắng mặt; không chạy hành động lên người ấy. Không viết lại lịch sử. |
| `packages/core/src/wander/types.ts:6` acquaintances, meeting, husband | Bỏ qua | Acquaintance được xóa khi đã tuyển; không phải liên kết sống đến resident. Husband/regular là identity riêng, không phải resident ID. |
| `packages/core/src/trial/items.ts:251` workedAt, post teams, neighbours; command roster snapshots | Bỏ qua có chủ ý | Context chỉ sống trong End Week; mọi consumer chạy trước take ở camp phase. Không serialize context. |
| `packages/simulation/src/camp-week.ts:63` attack answer / NPC leader | Caller tiêu thụ trước khi take | `camp.answer=null` rồi resolve attack, sau đó mới giải warning. Không có answer còn trỏ tới NPC bị đưa vào camp. |
| `packages/ui/src/CharacterLifeCharacters.svelte:29` selection, draft, errors | Không phải game state | Selection rơi về Player khi ID mất; drafts được lọc theo người còn ở Hall (dòng 41); openWork kiểm tra còn resident (dòng 54). Error cũ không hiện trên một NPC khác. |
| `packages/persistence/src/session-records.ts:127` detached character records | Mang theo qua world:camp | Held không có character row thứ hai; profile/bonds nằm trong camp row. Một record world:camp thêm vào store. |

Các chỗ plan chưa gọi tên riêng: doorstep; unused call khi move/release; gear owner map khi kho đầy; frozen condition timers; UI selection/drafts; carried bond degree và lover; historical action entries/prints; các context làm việc tạm thời. Không có NPC ID trong garrison, craft queue hay city cohorts cần chuyển vào camp.

## Giường, phòng, vai trò, cap và market proof

| Nơi kiểm tra | Cách đếm held |
|---|---|
| `packages/core/src/camp/rules.ts:20` allCampNpcs | Live + mọi held: roster cap, reserve tên, market draw/proof. |
| `packages/core/src/camp/rules.ts:24` campResidents | Live + held chưa joined: một occupancy roster cho giường/phòng/role. |
| `packages/core/src/world/npc-household.ts:70` homeResidents | Tham số held cộng riêng người chưa joined; caller dùng một trong hai cách, không cộng hai lần. |
| `packages/core/src/camp/invariants.ts:32` hasCampBedReservations | Giường toàn home + Mansion room/suite role; joined không giữ chỗ. |
| `packages/core/src/camp/invariants.ts:50` cap | `held.length + npcs.length <= 100`, tổng held tối đa 4, chưa joined tối đa 2, joined tối đa 2. |
| `packages/core/src/world/npc.ts:118` row/live roster | Guard cũ giới hạn riêng live <=100; camp guard thêm tổng, không thay các archive guard cũ. |
| `packages/simulation/src/npc-acquisition.ts:98` recruitmentSpace | Mansion nhận composite occupancy; Hall dùng homeResidents với held. |
| `packages/simulation/src/npc-acquisition.ts:107` recruitCheck | BUY, BID và PERSUADE cùng tính live + held cho cap100. |
| `packages/simulation/src/world-npc.ts:48` MOVE_NPC_HOME | Hall đọc held reservation; Mansion đi qua cùng room check. |
| `packages/simulation/src/mansion-command.ts:70` furniture | Không lấy/bán chiếc giường đang được held chưa joined giữ. |
| `packages/simulation/src/mansion-command.ts:90` role; `:110` room | Role duy nhất và room/suite dùng campResidents. |
| `packages/simulation/src/camp-move.ts:34` returnNpc | Trừ chính row đang về, cộng held khác chưa joined; thử old bed, rồi chỗ thường còn trống. Joined xóa role cũ trước khi tìm chỗ. |
| `packages/ui/src/acquisition-view.ts:45`, `:74`; `AcquisitionPanel.svelte:73`, `:123` | Free beds và disable recruitment tính held; count cap truyền live + held. |
| `packages/ui/src/CharacterLifeCity.svelte:79`, `:86`, `:173` | Free homes và Beds used đọc occupancy composite. |
| `packages/ui/src/mansion-view.ts:44`, `:86`, `:141`, `:166` | Furniture, role, room picker và occupied count cùng reservation; không dựng card tương tác cho captive. |
| `packages/ui/src/outing-view.ts:40` | Homes dùng recruitmentSpace chung; PERSUADE dùng recruitCheck chung. |
| `packages/core/src/character/validate.ts:124`, `packages/persistence/src/session-records.ts:289` | Market proof nhận live + held; identity held vẫn tái tạo từ acquisition key/name salt sau save/load. |
| `packages/simulation/src/character-life-command.ts:271`, `:276` | Draw thị trường sau camp hoặc rebuild dùng allCampNpcs. Sale xong row biến mất trước draw; không thêm departure/field cho camp sale. |

`packages/core/src/trial/acquisition.ts` và `acquisition-replay.ts` bằng base byte-for-byte. Sáu test sale: Guild/Auction House/Slave Market × một hoặc cả ba market, bốn End Week và save/load mỗi Planning. Archive guards và cap của các phiên bản cũ không đếm camp vì phiên bản đó chưa có camp.

## End Week và quân đi xa

| Thứ tự / nguồn | Kết luận |
|---|---|
| `packages/simulation/src/character-life-command.ts:196` life, `:203` household, `:212` interaction, `:249` Mansion, `:262` levy, `:263` robbery, `:268` camp, `:271` market | Đúng thứ tự owner đã chấp nhận. Người về sau phase làm việc không được nhận thêm công của tuần vừa đóng; profile/index không bị market proof đọc giữa giao dịch. |
| `packages/core/src/camp/rules.ts:35` campAway | Phân bổ theo map order: guards, recruit buckets, trained; typed sent không vượt present. |
| `packages/core/src/camp/rules.ts:49` defendingCity | Chỉ projection để tính phòng thủ, không trừ workers/employment/upkeep của city thật. |
| `packages/simulation/src/order-week.ts:6`, `packages/simulation/src/crime-week.ts:64` | Outgoing không tạo Security và không chết trong raid ở nhà. |
| `packages/simulation/src/garrison-week.ts:15` | Barracks có bất kỳ người đi xa thì dừng toàn bộ training tuần ấy. |
| `packages/simulation/src/society-facilities.ts:44` | Nhả workers không đụng người đang ở ngoài; trim đúng recruit/soldier ở nhà. |
| `packages/simulation/src/camp-rescue.ts:19`, `character-life-command.ts:270` | Attack deaths trừ dân một lần; report immigration.populationAfter cập nhật sau camp. |
| `packages/core/src/camp/rules.ts:70` securityWithout | Security hôm nay trừ contribution của quân gửi đi; không dự báo drift/caps của End Week. Comment ghi rõ theo release3. |

Point 4/5 được đo bằng random run riêng, kiểm sau từng lệnh thành công và End Week, save/load mọi Planning. Dân có thể tăng do immigration: phương trình thực tế là opening + arrivals - raid deaths - camp deaths; không có lần giảm dân nào do guard/recruit chuyển nhãn hoặc NPC đổi roster.

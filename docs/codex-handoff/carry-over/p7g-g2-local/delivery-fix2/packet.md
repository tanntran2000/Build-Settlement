Pushed head: `9f586f7822dd9c072bb8a71cc5049f85b0ae5fbc` · tree `f10fa6615d8049177f2557f829bcdad7573be1ce`

Base PR: `8b6494043fb988815bfc6645bf9ebe1829a91fc8` · tree `4999de4d0eb09265e55d73308b0d5d708161b3d6`; main `e7391919c1433bbe0f2f6e55b4f3d56c31b1d022`.

## Assertion cũ thay đổi — theo patch được duyệt

| File / test | Cũ → mới | Quy tắc |
|---|---|---|
| camp-home-fix1.test.ts / SET_ENABLED, SET_WORKERS, REPLACE (3 ca) | Patient null ngay, history có discharge → patient vẫn ở tile qua reload, không dangerous/không assign; End Week xả bed và có đúng1 line, tuần sau không lặp | Point12 thay history bằng discharge ở đầu camp step |
| camp-home.test.ts / closure | patient null ngay → patient service-1 tới End Week; state vẫn hợp lệ | Point12, tên test đổi tương ứng |

Patch bổ sung5 ca: mở lại Hospital; discharged rồi bị taken cùng tuần; answered scene ask/silent/follow. Không sửa test ngoài hai file của patch. Không test cũ khác thất bại ở RED/GREEN, không nới assertion khác, timeout, seed hay CI. Fixtures/golden tạo lại: **none**.

## Thẩm quyền và phạm vi

Tân, 2026-12-31, nguyên văn: **"Cho sửa lượt 2 G2"**; plan `45827d67584064d9e4426642ee97b5607aca82fa`, Clarifications after G2 Step0 point12, kết thúc HOLD AGENTS§4 của discharge. Đã đọc report/answer TASK-79 tại mailbox `0be9715576b7f1328a857133ec2a0d129ac48df1`. Ba blocking findings được nhận; không tự mở rộng sang bốn mục for-later.

RED `6db395f29ba2456b956840500ecdd3af60780d0f`; GREEN `9f586f7822dd9c072bb8a71cc5049f85b0ae5fbc`. Patch LF 7.089 B, SHA256 `b6e4d8e16fd2016416bfdb4e60576285e3ccfb6acb893eed3eb06b4139b25856`, kiểm hash và apply --check trước commit RED. Normal push đúng feat/camp-home sau gates; remote head đã kiểm. Không đổi PR body, không merge, không mailbox push.

[files.tsv](measurements/files.tsv): đúng4 product file +2 test file, không file ngoài brief. Fix2 72 dòng thêm/xóa, toàn bộ không JSON (28 product, 44 test). Diff/commits/tree trong measurements/. Text/data cân bằng/thuật toán RNG không đổi; enabled=false, ruleset24, không field save mới.

## RED → GREEN và thứ tự

| Nhóm | RED | GREEN |
|---|---|---|
| Đóng/giảm workers/thay Hospital | 3 fail | Bed giữ trong Planning/save/load, mọi patient limit giữ tới End Week, discharge đúng1 line |
| Hospital mở lại | 1 fail | Giữ bed, điều trị8 khi vận hành lại, không discharge |
| Discharge rồi taken | 1 fail | Hai line có mặt, discharge đứng trước taken; held record patient=null |
| Answered scene | 3 fail | Open scene vẫn SCENE_OPEN; ask/silent/follow → admit → reload → End Week thành công |
| Test closure cũ | 1 fail | Giữ service-1 tới End Week theo point12 |

Target RED:9 fail/33 pass. Full RED:9 fail/7.015 pass =7.024 trong297 files, chỉ hai file patch fail. Target GREEN:42/42 ở lần sửa product đầu tiên; gate6 xác nhận toàn bộ exact committed head. Không có lượt fix thất bại hoặc HOLD mới.

character-life-command không còn gọi/import reconcilePatients. Crime draw đọc patient opening state. Trong runCampWeek: betrayal line → reconcilePatients → answers/attack → event/kidnap → call → runCampHomeWeek/treatment → quiet expiry. runCampHomeWeek vẫn reconcile khi gọi riêng. Discharge chỉ clear bed và push line; không writer/search history hoặc week argument. Vì patient chưa bị discharge trong Planning, người được release ở đó không có line phải chuyển tiếp.

Exact-head anchors: character-life-command.ts:277 chuyển report vào camp; camp-week.ts:57 betrayal line, :58 reconcile, :68 attack, :71 kidnap, :81 call, :88 treatment/Haunted và :89 quiet expiry. camp-home.ts:7 chỉ clear/push; :47 giữ reconcile cho lời gọi runCampHomeWeek riêng.

Saved patient chỉ cần tile có building; không đòi Hospital đang mở/đủ staff/còn capacity ở bước load. Các hạn chế hold>0, training, plan, refusal và các proof khác giữ nguyên; riêng patient scene chỉ cấm unanswered. Admission thực tế vẫn cần Hospital có staff/Herbs/capacity/Money. Không thay thuật toán/thêm random draw.

Không Masochistic; Force vẫn từ chối khi hold>0; leader call/meeting không có sexual scene/Peek/print/wear/scent hoặc thay Lust/Arousal. Các fix TASK-78 khác giữ nguyên.

## Gates và browser ở pushed head

| Gate | Exit / total |
|---|---|
|1 diff --check origin/main...HEAD|0|
|2 lint|0|
|3 typecheck|0|
|4 check:architecture|0|
|5 test:architecture|0;154 checks|
|6 npm test|0;7.024/7.024,297 files|
|7 build|0|

[Full gates](runs/final-gates.txt) có head/tree/UTC/output theo đúng thứ tự; [driver](gates.mjs). [Push](runs/push.txt) exit0 sau gates. [Browser](runs/final-browser.txt), [driver](final-browser.mjs): normal UI build → regression build → artifact-isolation1/1 riêng →772/772 trong [49 spec Step0](measurements/browser-files.txt), tổng **773/773**, --trace off. Không full smoke local; Tester/cloud ở final head còn chờ.

[First download](measurements/first-download.tsv): **248818 B**, dưới250.000B, dư1182B. Raw entry gzip + head/tree/hash trong artifacts/. Cloud trial248.805B chỉ để đối chiếu, không thay số TUF. [Save mẫu](measurements/save-size.tsv):100NPC/4held, **401081 B**, dưới1.048.576B; raw save có identity sidecar. Long runs lặp hai phép đo ở phase cuối.

## Gate lines G2.1–G2.4 nguyên văn

### G2.1

- [ ] RED: Talk, Gift, Date and an agreed Intimacy take 1, 1, 3 and 4 from the hold, 5 a week at most; a refusal heals nothing; Force is refused while her hold is above 0; Discipline adds 3; a Hospital takes 8, with medical 80 in the lead 11; a level 2 Hospital has two places; without Money nobody is treated and nothing is paid; a patient has no post bonus and refuses Date and Intimacy; Haunted ends below 20; surgery on a scar costs today's price, removes one and gives back 5 Beauty.

Proof: camp-home.test.ts, camp-corrections.test.ts và camp-home-fix1.test.ts PASS gate6. Point12 thay immediate discharge bằng giữ patient tới End Week; scene chỉ chặn khi unanswered. Các treatment/Force/Discipline/Herbs/capacity/payment/scar tests khác vẫn PASS.

### G2.2

- [ ] RED: a call is announced one week before, can be stopped, or followed and confronted; it changes no Lust, Arousal, body record, print or scent; none in the Mansion, for a patient, for one kept inside or without a leader; no betrayal in her first week home or without a letter before it; a serious raid with a betrayal kills 4 where 2 died and saves nobody; a robbery takes 150 %; without a dangerous NPC every crime draw equals `main`.

Proof: camp-calls.test.ts và camp-home-fix1.test.ts PASS gate6. Patient của Hospital đóng vẫn bị loại khỏi crime/betrayal và giới hạn patient tới camp step. Không thêm RNG/stream; sameness40×30 mọi crime draw ở final head còn OPEN trong long runs.

### G2.3

- [ ] RED: the chance is 10 + 10 × scouting + 2 × (force − strength) between 5 and 60; the three answers give 16, 12 and 8 quiet weeks and their effects; caught or jailed he calls nobody and plans nothing; after the quiet weeks a new leader has a new name, the ransomed one the old; an open card at End Week keeps him in the cells and changes nothing.

Proof: camp-leader.test.ts, camp-corrections.test.ts và camp-home-fix1.test.ts PASS gate6. Clarification1 thay nửa câu cuối về unanswered card bằng END_WEEK → CARD_PENDING. Capture vẫn đọc plan sau attack; discharge được ghi trước taken.

### G2.4

- [ ] The same gate list as G1.5, with the new commands and a prepared start with two NPCs at home with a hold. Also: 200 recoveries played by the bot rules with and without the Hospital; the share of betrayals in a raid is reported beside the model of the spec (8 to 29 %).

Proof: camp-bot-home.test.ts PASS gate6. Prepared two home NPCs/new commands/lead/mixed/sell/strict EXECUTION_ERROR giữ nguyên. Full500×2×104 mỗi bot, sameness, recovery200, timing/save/download final head OPEN/RUNNING. Model Hospital8/17% bị clarification9 thay bằng0 vì patient không betray; không tune số.

Inherited G1.5 (nguyên văn):

- [ ] The guard bot knows `CAMP_GUARD` and `CAMP_ANSWER`; `GUARD_BOT_CAMP=1` starts with a held NPC, a Barracks and `enabled` true. The ordinary bot keeps every draw.

- [ ] **Before G5, at the exact final head:** ordinary bot 500 seeds × 2 difficulties × 104 weeks; camp bot 500 seeds × 2 × 104 weeks; sameness 40 seeds × 30 weeks against `main`; End Week on TUF and in the cloud against `main`; save size; first download.

Proof: bot command/prepared/strict-error tests PASS gate6. Các lượt dài final head và cloud timing còn OPEN; TUF timing10 process mỗi engine, lần lượt, median<50ms. Không dùng mẫu nhỏ thay full gate.

## For later — được point12 ghi lại, ngoài fix2

| Edited-save item | Trạng thái |
|---|---|
| Attack leader life.working=false loads (main cũng có) | Không sửa |
| Reset inside cho Keep inside trả AP lần hai | Không sửa |
| Hạ healed cho vượt cap theo log | Không sửa |
| Tăng ntr.caught tới limit làm Follow EXECUTION_ERROR | Không sửa; state gốc giữ nguyên |

## Long runs và bàn giao

Đã dừng đúng master25416 và children11344/11408, xác nhận0 còn lại. Giữ20 file cũ trong long-runs/superseded-8b649404/, thêm SUPERSEDED và SHA256SUMS-SUPERSEDED; archive7302 vẫn nguyên. Snapshot cuối ordinary200/1000 games,0 violations là superseded, không tính gate.

Fresh detached PID **16420**, current head/tree trong STARTED và footer mọi result. Ordinary500×2×104 →camp500×2×104 →sameness40×30 →200 completed recoveries mỗi starting Crime20/60 không/có Hospital →timing/save/download cuối và một mình. Đếm command/choice, raid/robbery betrayal, calls met, leaders taken; EXECUTION_ERROR là violation cả hai mode. Chưa chờ và chưa báo verdict.

Master kiểm head/tree/clean, dừng nếu source đổi; không tự fix/retry. Archives bị loại khỏi manifest mới, giữ manifest riêng. SHA256SUMS LF/noBOM ghi trước LONG-RUNS-DONE.txt cuối cùng. Driver đã qua mẫu nhỏ với final-head engines; preflight download trước UI build không dùng làm gate.

[CI snapshot](runs/ci-snapshot.txt) chỉ là trạng thái tại UTC ghi trong log; không thay Tester/review final head. Điểm OPEN: long runs, cloud timing/full smoke và independent review. Không có câu hỏi mới cho Tân; không có lỗi script/path/setup cần sửa trong fix2.

Worktree/nhánh trial giữ nguyên, không worktree mới; thu hồi0B. Thao tác tiếp theo dưới2 phút: relay delivery-fix2 packet cho Orchestrator.

Base: `e7391919c1433bbe0f2f6e55b4f3d56c31b1d022` · tree `e1d58980af0192a549f66c28a359b6a7f415fbbb`

Pushed head: `7302a6bfda0e8daedf03180fbb77ea9ba195b479` · tree `dc554a46179bfc3777c6930dcaed9a4b7407bc6e`

## Assertion cũ thay đổi

| File / test | Cũ → mới | Quy tắc |
|---|---|---|
| `camp-leader.test.ts` / unanswered leader card | Bỏ kỳ vọng End Week thành công và camp giữ nguyên; thay bằng ba ca `CARD_PENDING` bất biến, rồi chọn execute/jail/ransom để đi tiếp | Clarification 1 thay nửa câu cuối G2.3 |
| `camp-v03.test.ts` / nonsexual call window (đã duyệt Step 0) | Setup tuần 1 `[1,2]`/`3` → take/return/advance tuần 2 `[2,3]`/`4`; vẫn cửa sổ hai tuần | Clarifications G2 approval và D11, homeWeek |

Setup cũ khác: hai ca `camp-work.test.ts` dùng cùng callTown đã duyệt; `camp-sale-markets.test.ts` trả lời leader bằng execute trước khi đi tiếp (point 8). Assertion của ba ca này giữ nguyên. Không có test cũ khác thất bại ở RED hoặc GREEN; không nới assertion, timeout, seed hay ngưỡng. Fixtures/golden phải tạo lại: **none**.

## Thẩm quyền, commits và phạm vi

Tân, 2026-12-31, nguyên văn: **"Duyệt file và test G2"**. Nguồn plan/spec v0.4 tại `dffaa8dc1f00fc432561e6e6f596c110a3a8c959`, Clarifications after G2 Step 0 points 1–10. Các lời duyệt trước: "Duyệt spec P7-G", "Duyệt kế hoạch P7-G", "Duyệt cả gói".

Trial giữ nguyên `fabff80dbb34ac8d357396f37de19501cee762a8`, tree `228867cb10188a49f64c48da2237c1e000d5378c`. RED `9879e2e11f58ee280df6f0c25176d88bb718178b`; GREEN `7302a6bfda0e8daedf03180fbb77ea9ba195b479`. Normal push `feat/camp-home` đã xác nhận remote đúng head. Không mở PR.

[files.tsv](measurements/files.tsv): 51 file = 49 file đã duyệt + đúng hai ngoại lệ của patch (corrections và sale-markets). So với trial: 9 file, 134 dòng thêm/xóa, trong đó product GREEN +23/−11; toàn G2 1258 dòng thêm/xóa, 1227 không tính JSON. [changed-lines.tsv](measurements/changed-lines.tsv) tách task/product/test. Dưới 2.000 dòng. Không đổi số trong npc-camp.json; enabled=false, ruleset 24, không thêm field save.

Không dùng Masochistic; Force bị từ chối khi hold>0; cuộc gọi/gặp leader không có sexual scene, Peek, print, wear, scent, hoặc thay Lust/Arousal. Không tạo worktree; nhánh trial, camp-rules và camp-rules-trial giữ nguyên. Worktree được giữ cho Tester; dung lượng thu hồi: 0 B.

## RED → GREEN

Patch test LF 10.081 B, SHA256 `c2f73d674f010d38b3031b3f0e2de28faa059b25f2dcb1d0e3ead20d4ede87a8`, đã kiểm hash và apply --check trước commit RED. Target RED: 10 fail/2 pass; toàn bộ RED: 10 fail/6.994 pass, chỉ 12 ca corrections. Target GREEN: 12/12, lần sửa product đầu tiên. GREEN targeted chạy với working edits trên RED; gate 6 chứng minh lại toàn bộ ở exact GREEN head.

| Điểm | RED của corrections | GREEN / chứng cứ |
|---|---|---|
| Leader card | execute/jail/ransom: 3 fail; stale/robbery/fallen đã pass | CARD_PENDING sau crisis/robbery; 3 lựa chọn đi tiếp; gate 6 |
| Doctor map | resting lead fail; working lead đã pass | Map có mặt là nguồn duy nhất; thiếu entry dùng medicalFrom; gate 6 |
| Hospital lines | Idle và discharge: 2 fail | Idle đúng một lần; discharge có tên; gate 6 |
| Keep inside | onRoute fail | Bỏ inside khỏi onRoute, patient vẫn bị chặn; gate 6 |
| Admission | training và attack: 2 fail | NPC_BUSY/admitBusy, input bất biến; gate 6 |
| Discipline; order | recovered hold fail | Hold chỉ +3 khi >0; sort ids bằng `<`/`>` (diff tĩnh), capacity/admission/save tests trong gate 6. Patch không có RED riêng cho comparator |

Bốn text data đúng nguyên văn trong brief: `hospitalIdle`, `discharged`, `admitBusy`, `leaderPending`; xem [correction-diff.txt](measurements/correction-diff.txt). Hai chữ `patientBusy` hiện có giữ nguyên.

## Gates và browser ở pushed head

| Gate | Exit / kết quả |
|---|---|
| 1 diff --check origin/main...HEAD | 0 |
| 2 lint | 0 |
| 3 typecheck | 0 |
| 4 check:architecture | 0 |
| 5 test:architecture | 0; 154 checks |
| 6 npm test | 0; 7.004/7.004, 295 files |
| 7 build | 0 |

[Gates đầy đủ](runs/final-gates.txt) có head/tree, UTC, output và exit theo đúng thứ tự; [driver](gates.mjs) gồm phép đo gzip entry. [Push](runs/push.txt) exit 0 sau gates. [Browser driver](final-browser.mjs) giữ đúng danh sách và thứ tự đã chạy.

[Browser](runs/final-browser.txt): normal UI build → regression build → artifact-isolation 1/1 riêng → 772/772 trong [49 spec của Step 0](measurements/browser-files.txt), `--trace off`; tổng 773/773, exit 0. Không chạy full smoke. Không có ca cũ thất bại. Full smoke và independent Tester ở final head do cloud thực hiện, còn OPEN.

[First download](measurements/first-download.tsv): entry JS gzip 243.374 B + CSS 5.441 B = **248.815 B**, nhỏ hơn 249.000 B, dư **185 B**. Artifact gzip và hash trong `artifacts/`. Room Step 0: 248.731 → 243.578 B; số đo final đã gồm mọi corrections.

## Gate lines G2.1–G2.4, nguyên văn và chứng cứ

### G2.1

- [ ] RED: Talk, Gift, Date and an agreed Intimacy take 1, 1, 3 and 4 from the hold, 5 a week at most; a refusal heals nothing; Force is refused while her hold is above 0; Discipline adds 3; a Hospital takes 8, with medical 80 in the lead 11; a level 2 Hospital has two places; without Money nobody is treated and nothing is paid; a patient has no post bonus and refuses Date and Intimacy; Haunted ends below 20; surgery on a scar costs today's price, removes one and gives back 5 Beauty.

Proof: `camp-home.test.ts` (own cap/refusal/Force/Hospital/capacity/payment/patient/scar), `camp-corrections.test.ts` (doctor/idle/discharge/admit/Discipline), `camp-leader.test.ts` (jail bonus), `camp-v03.test.ts` (save). Tất cả PASS trong gate 6; RED Step 0 ở packet đã nhận. Clarification 2 bổ sung Discipline chỉ khi hold>0.

### G2.2

- [ ] RED: a call is announced one week before, can be stopped, or followed and confronted; it changes no Lust, Arousal, body record, print or scent; none in the Mansion, for a patient, for one kept inside or without a leader; no betrayal in her first week home or without a letter before it; a serious raid with a betrayal kills 4 where 2 died and saves nobody; a robbery takes 150 %; without a dangerous NPC every crime draw equals `main`.

Proof: `camp-calls.test.ts` (announce/Stop/Follow/nonsexual/exclusions/first week/draw/raid/robbery), `camp-home.test.ts` (patient encounters), `camp-corrections.test.ts` (inside route); PASS gate 6. Mọi crime draw qua 40×30 ở final head: **OPEN — detached phase sameness**.

### G2.3

- [ ] RED: the chance is 10 + 10 × scouting + 2 × (force − strength) between 5 and 60; the three answers give 16, 12 and 8 quiet weeks and their effects; caught or jailed he calls nobody and plans nothing; after the quiet weeks a new leader has a new name, the ransomed one the old; an open card at End Week keeps him in the cells and changes nothing.

Proof: `camp-leader.test.ts` (chance/clamps, answers, quiet expiry, cleanup/save) và `camp-calls.test.ts` (leader lane/UNKNOWN_LANE); PASS gate 6. **Clarification 1 thay nửa câu cuối** về open card bằng END_WEEK → CARD_PENDING; ba ca corrections chứng minh. Không dùng kỳ vọng cũ.

### G2.4

- [ ] The same gate list as G1.5, with the new commands and a prepared start with two NPCs at home with a hold. Also: 200 recoveries played by the bot rules with and without the Hospital; the share of betrayals in a raid is reported beside the model of the spec (8 to 29 %).

Proof: `camp-bot-home.test.ts` (prepared two home NPCs, commands, attack lead/mixed/sell, EXECUTION_ERROR), gate 6 PASS. Long runs final head **OPEN/RUNNING**: 500×2×104 mỗi bot, đếm mọi command/choice và event; 200 completed recoveries cho mỗi Crime khởi đầu 20/60 có/không Hospital, giữ censored, báo share cạnh model. Không dùng mẫu nhỏ làm bằng chứng cho gate đầy đủ.

Inherited G1.5 (nguyên văn):

- [ ] The guard bot knows `CAMP_GUARD` and `CAMP_ANSWER`; `GUARD_BOT_CAMP=1` starts with a held NPC, a Barracks and `enabled` true. The ordinary bot keeps every draw.

- [ ] **Before G5, at the exact final head:** ordinary bot 500 seeds × 2 difficulties × 104 weeks; camp bot 500 seeds × 2 × 104 weeks; sameness 40 seeds × 30 weeks against `main`; End Week on TUF and in the cloud against `main`; save size; first download.

Proof: prepared fixture/pool và ordinary draw tests trong gate 6; long-run master xếp ordinary → camp → sameness → own recovery → Hospital recovery → timing/save/download. TUF End Week 10 fresh process mỗi engine, median<50 ms, save≤1.048.576 B và download<249.000 B còn **OPEN** đến khi phase cuối xong. Cloud End Week exact head còn **OPEN** để Tester chạy.

## Chạy dài, bàn giao và điểm còn chờ

Đã khởi động detached, PID 28432; [launch log](runs/detached-launch.txt). Kết quả được relay vào `docs/codex-handoff/carry-over/p7g-g2-local/long-runs/`; `LONG-RUNS-DONE.txt` chỉ được ghi cuối, sau SHA256SUMS.txt. Theo dõi PROGRESS.txt; chưa có kết luận PASS cho long runs. Driver kiểm head/tree/clean và dừng nếu source đổi; head mới phải chạy lại.

Các driver đã qua syntax và mẫu nhỏ (ordinary/camp 1 seed × 2 difficulties × 2 weeks, 1 recovery mỗi mode, sameness 1×1, save/download); counter khớp coverage của bot, không đếm mutation probes. Đây chỉ là kiểm driver. Save mẫu exact head: 100 NPC, 4 held, 401.081 B; phép đo gate được lặp trong phase cuối.

Một lỗi lệnh đọc hash được sửa một lần: PowerShell diễn giải `HEAD^{tree}` chưa quote; chạy lại với chuỗi đã quote. Chỉ lệnh đọc, không đổi state hay test. Không có lượt sửa product thất bại; không có HOLD.

Launcher .ps1 bị ExecutionPolicy chặn trước khi chạy. Cùng lệnh CIM được gọi trực tiếp một lần, ReturnValue 0; không đổi ExecutionPolicy. Lỗi chỉ thuộc cách khởi chạy driver, đã ghi trong launch log.

Parser packet ban đầu đọc nhầm tên hai test PASS `fix-1 failed ...` thành fail. Đã truy đúng hai dòng `ok` trong browser log và sửa một lần để chỉ đọc dòng tổng kết; tổng vẫn 1+772 PASS, exit 0. Không đổi test hoặc chạy lại browser.

Không có câu hỏi mới cho Tân. Điểm mở duy nhất: kết quả long runs và lượt Tester/cloud ở đúng final head, rồi Orchestrator mới mở PR. Packet không phải yêu cầu G5.

Thao tác tiếp theo dưới 2 phút: relay delivery packet và kiểm tra STARTED.txt/PROGRESS.txt; chờ LONG-RUNS-DONE.txt trước khi relay kết quả dài.

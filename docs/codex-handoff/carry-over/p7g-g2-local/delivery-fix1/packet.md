Pushed head: `8b6494043fb988815bfc6645bf9ebe1829a91fc8` · tree `4999de4d0eb09265e55d73308b0d5d708161b3d6`

Base PR: `7302a6bfda0e8daedf03180fbb77ea9ba195b479` · tree `dc554a46179bfc3777c6930dcaed9a4b7407bc6e`; main `e7391919c1433bbe0f2f6e55b4f3d56c31b1d022`.

## Assertion cũ đổi trong fix-1

| Test trong camp-corrections.test.ts | Cũ → mới | Quy tắc |
|---|---|---|
| Hospital without Herbs | Global hospitalIdle exact string và đếm line → thay {name} rồi đếm đúng một line cho patient | Point11: idle riêng từng patient |
| Hospital loses staff | Không chứa template hospitalIdle → không có line chứa “did not operate” sau khi đã discharge | Point11: template mới có tên; vẫn cấm idle khi patient đã rời |

Chỉ hai text checks được patch chủ dự án giao thay đổi. Không test cũ nào khác thất bại ở RED/GREEN; không đổi test khác, assertion, seed, timeout hoặc ngưỡng CI. Fixtures/golden tạo lại: **none**.

## Thẩm quyền và commits

Tân, 2026-12-31, nguyên văn: **"Duyệt sửa G2 và đặt mốc"**, plan `f6ead8a86dfb1a8b51622014fe6e803be764e10f`, Clarifications after G2 Step0 point11. Đã đọc report và answer TASK-78 tại mailbox `abda5d06210a33043fba9d07a35bbe54f021d194`; nhận cả tám findings. Review bar đã duyệt: ordinary-play/save-loss blocks; edited-save-only không mất save gốc ghi lại để sửa sau.

RED `c0f220f3c20b2b2b417b7def2cef13214b86908f` (test patch LF 14.279 B, SHA256 `643afb7fd28366075342646963382735003a3cbb6ec195f74ea6ea9c6fc0703d`, kiểm hash/apply --check trước khi áp dụng); GREEN `8b6494043fb988815bfc6645bf9ebe1829a91fc8`. Normal push đúng `feat/camp-home`, remote head đã đối chiếu. PR #174 giữ nguyên body; không merge, không mailbox push.

[files.tsv](measurements/files.tsv): đúng tám product file và ba test file của brief. Fix1 223 dòng thêm/xóa; 220 không tính JSON (69 product, 151 test). Diff và commit/tree ở measurements/. Không dependency, CI hoặc file sản phẩm ngoài danh sách. enabled=false, ruleset24 và field save giữ nguyên.

## RED → GREEN cho tám findings

| Finding | RED | GREEN / proof trong hai file mới |
|---|---|---|
| Capture và warning cũ | 1 fail EXECUTION_ERROR | Đọc plan sau resolveCampAnswer; capture bỏ warning/take, reload và ANSWER_LEADER đi tiếp; ca attack không capture vẫn take PASS |
| Away scene chọn leader | 2 fail, free/jailed | Lọc leader trước weights/index/fallback; cảnh dùng strangers, lane leader giữ nguyên |
| View meeting | 2 fail | Tên leader · Meeting · Week; chỉ Plead, cả sau Let go; không boundary row; discovered lane hiện tên |
| Discharge im lặng | 3 fail: close/staff/replace | addRecent có closing-week; reload vẫn có line, letter một lần, tuần sau không lặp. Voluntary ADMIT null không ghi discharge |
| Herbs dùng trùng | 2 fail | suppliedHospitals dùng tile order chung admission/surgery; insufficient refusal; exact Herbs debit; idle tên đúng patient |
| Leader card encounter | 1 fail | Validator chỉ harassment, cả trước/sau Let go |
| Returned NPC / leader / lane | 1 fail, bảy corrupt combinations | Có leader; lane đúng iff chưa executed; không leader card khi caught/quiet; jailed/ransomed lane vẫn legal |
| Attack leader busy | 1 fail | Shared live/save proof cấm patient/training/wornOut/scene/refusal; hai command order giữ NPC_BUSY |

Target RED: 13 fail/14 pass; full RED: 13 fail/7.006 pass = 7.019, đúng hai file mới fail. Target GREEN: 27/27, lần sửa product đầu tiên. Target GREEN ở working edits trên RED; gate6 xác nhận lại exact committed head. Không có fix vòng hai hoặc HOLD.

Text đúng nguyên văn: hospitalIdle = "{name}'s Hospital did not operate this week. She was not treated."; meeting = "Meeting". Discharge dùng recent history hiện có, dedup theo tuần và line, không thêm field save. Helpers không tiêu RNG; awayLane của NPC không có leader giữ nguyên thứ tự/weights/draws.

Không Masochistic; Force vẫn bị từ chối khi hold>0; leader call/meeting không có sexual scene/Peek/print/wear/scent hoặc thay Lust/Arousal. Không nới body/scene guard.

## Gates và browser ở exact pushed head

| Gate | Exit / total |
|---|---|
| 1 git diff --check origin/main...HEAD | 0 |
| 2 lint | 0 |
| 3 typecheck | 0 |
| 4 check:architecture | 0 |
| 5 test:architecture | 0; 154 checks |
| 6 npm test | 0; 7.019/7.019 |
| 7 build | 0 |

[Full gate output](runs/final-gates.txt) có UTC/head/tree và thứ tự 1–7; [driver](gates.mjs). [Normal push](runs/push.txt) sau gates, exit0. [Browser driver](final-browser.mjs): normal UI build, regression build, artifact-isolation 1/1 riêng rồi 772/772 trong [49 spec Step0](measurements/browser-files.txt), tổng **773/773**, `--trace off`, exit0. Không full smoke local; Tester cloud sẽ chạy.

[First download](measurements/first-download.tsv): **249,051 B** gzip, dưới **250.000 B**, dư **949 B**; raw entry gzip + metadata/hash trong artifacts/. Trần 250.000 B được point11 duyệt; số cloud trial 249.021 B chỉ để đối chiếu, không thay số đo TUF.

[Save mẫu](measurements/save-size.tsv): 100 NPC, 4 held, **401.081 B**, dưới 1.048.576 B. Raw save + sidecar head/tree/hash trong artifacts/. Bộ chạy dài lặp lại ở phase cuối; chưa có verdict timing.

## Gate lines G2.1–G2.4 nguyên văn

### G2.1

- [ ] RED: Talk, Gift, Date and an agreed Intimacy take 1, 1, 3 and 4 from the hold, 5 a week at most; a refusal heals nothing; Force is refused while her hold is above 0; Discipline adds 3; a Hospital takes 8, with medical 80 in the lead 11; a level 2 Hospital has two places; without Money nobody is treated and nothing is paid; a patient has no post bonus and refuses Date and Intimacy; Haunted ends below 20; surgery on a scar costs today's price, removes one and gives back 5 Beauty.

Proof: camp-home.test.ts, camp-corrections.test.ts và camp-home-fix1.test.ts PASS trong gate6 (treatment, Force, Discipline>0, medical, batch Money, capacity, patient, scar, discharge, Herbs). RED Step0 được giữ trong packet trước.

### G2.2

- [ ] RED: a call is announced one week before, can be stopped, or followed and confronted; it changes no Lust, Arousal, body record, print or scent; none in the Mansion, for a patient, for one kept inside or without a leader; no betrayal in her first week home or without a letter before it; a serious raid with a betrayal kills 4 where 2 died and saves nobody; a robbery takes 150 %; without a dangerous NPC every crime draw equals `main`.

Proof: camp-calls.test.ts và hai file fix1 PASS gate6 (nonsexual call/Follow, exclusions, first-home week, raid/robbery, scene leader exclusion). Sameness 40×30 và every crime draw ở final head: OPEN trong detached long runs.

### G2.3

- [ ] RED: the chance is 10 + 10 × scouting + 2 × (force − strength) between 5 and 60; the three answers give 16, 12 and 8 quiet weeks and their effects; caught or jailed he calls nobody and plans nothing; after the quiet weeks a new leader has a new name, the ransomed one the old; an open card at End Week keeps him in the cells and changes nothing.

Proof: camp-leader.test.ts, camp-corrections.test.ts và camp-home-fix1.test.ts PASS gate6 (chance/answers/expiry, card priority, capture clears obsolete warning). Clarification1 thay nửa câu cuối về unanswered card bằng END_WEEK → CARD_PENDING.

### G2.4

- [ ] The same gate list as G1.5, with the new commands and a prepared start with two NPCs at home with a hold. Also: 200 recoveries played by the bot rules with and without the Hospital; the share of betrayals in a raid is reported beside the model of the spec (8 to 29 %).

Proof: camp-bot-home.test.ts PASS gate6 (two returned NPCs, new commands, lead/mixed/sell, EXECUTION_ERROR). Full ordinary/camp 500×2×104, sameness, recovery200, TUF timing/save/download: OPEN/RUNNING; cloud timing và Tester ở final head còn OPEN. Hospital betrayal model đã được clarification9 thay bằng 0 vì patient không thể betray. Không tune số.

Inherited G1.5 (nguyên văn):

- [ ] The guard bot knows `CAMP_GUARD` and `CAMP_ANSWER`; `GUARD_BOT_CAMP=1` starts with a held NPC, a Barracks and `enabled` true. The ordinary bot keeps every draw.

- [ ] **Before G5, at the exact final head:** ordinary bot 500 seeds × 2 difficulties × 104 weeks; camp bot 500 seeds × 2 × 104 weeks; sameness 40 seeds × 30 weeks against `main`; End Week on TUF and in the cloud against `main`; save size; first download.

Proof: new bot commands/prepared start/strict EXECUTION_ERROR PASS gate6; các gate dài nêu trên vẫn OPEN cho đến sentinel final head. TUF timing cuối và một engine mỗi process, mười main/mười current, median<50 ms; save100NPC/4held≤1.048.576 B; download<250.000 B theo point11. Cloud End Week exact head còn OPEN.

## Chạy dài và bàn giao

Đã dừng đúng master28432 cùng hai children1680/2172 và xác nhận còn0. Toàn bộ19 file cũ được giữ trong long-runs/superseded-7302a6bf/, thêm SUPERSEDED.txt và SHA256SUMS-SUPERSEDED.txt. Snapshot cuối ordinary416/1000 games, 0 violations; đây là kết quả dang dở đã superseded, không là bằng chứng gate.

Fresh detached master PID **25416**, head/tree ở STARTED.txt và mọi result. Thứ tự: ordinary500×2×104 → camp500×2×104 → sameness40×30 → 200 completed recoveries mỗi starting Crime20/60 không Hospital → có Hospital → timing/save/download cuối và chạy một mình. EXECUTION_ERROR là violation ở cả hai bot; đếm mọi command/choice, betrayal raid/robbery, calls met, leaders taken. Không chờ long runs trong lượt này.

Master dừng nếu head/tree/source đổi, không tự retry/fix. Source scripts và engine hashes đi cùng long-runs; archive cũ nằm ngoài manifest mới. SHA256SUMS.txt LF/noBOM được ghi trước LONG-RUNS-DONE.txt cuối cùng. Kết quả dài hiện **OPEN/RUNNING**; không báo PASS trước sentinel. Driver đã qua mẫu nhỏ với final-head engines; phép đo download của preflight trước build không dùng làm gate.

Một truy vấn rg dùng glob ở đối số path gặp Windows error123; sửa một lần sang bộ lọc -g. Chỉ lệnh đọc, không đổi code/fixture và không chạy lại test. Dùng CIM trực tiếp để khởi động hidden independent process, không đổi ExecutionPolicy. Worktree và nhánh trial giữ nguyên, không tạo worktree; thu hồi0B.

Một hunk chỉnh driver packet có dấu escape thừa nên apply_patch từ chối trước khi sửa file; đã đọc dòng thực tế và sửa hunk một lần. Không chạm source sản phẩm, test hay head đã push.

Điểm mở: long runs và Tester/cloud review ở final head. Không có câu hỏi mới cho Tân. Thao tác tiếp theo dưới2 phút: relay delivery-fix1 packet cho Orchestrator.

[CI snapshot](runs/ci-snapshot.txt) lúc 06:41:33 UTC: PR head đúng, 1 passed/1 pending/0 failed, required quality-gate còn pending. Đây là snapshot, không báo CI đã hoàn tất; Tester/review final head còn chờ.

# P7-G G1: lượt dài ở head đã review

Packet: **carry-over/p7g-g1-local/fix-4/**. Head **206a61d1d2a629bf2b2d40ef36a1af7093787264**, tree **e1d58980af0192a549f66c28a359b6a7f415fbbb**, nhánh **feat/camp-rules**, [PR #172](https://github.com/tanntran2000/Build-Settlement/pull/172). TASK-77 **PASS**, mailbox **46609b2857c6185e89d9ee1ead61f747f90eba0d**; release mới cho phép các lượt dài đúng head này. **Không sửa product/test và không push** trong lượt đo. Base main **1c407ef5fab1cb376277cdc62371ad4fa2e4dcab**; base tổng hợp các fix **7d1af185dae0abf4dacca9b4dda2dedc6065fbd2**.

| Test/fixture đã được duyệt thay đổi | Trước | Sau |
|---|---|---|
| camp-state.test.ts, held fixture | không có lane leader | thêm lane leader0/0 theo patch fix-1 |
| camp-fix1.test.ts, fixture joined, patch fix-1b | event cho mọi held | chỉ event cho người chưa joined |
| camp-guard-bot.test.ts, patch fix-1b | không truyền timeout riêng | 20000ms, được duyệt; assertion giữ nguyên |
| Các expectation hiện có khác | bản đã duyệt | giữ nguyên |

| Đợt | RED lỗi/đạt (exit1) | GREEN đạt (exit0) |
|---|---:|---:|
| fix-1 | 27/24 | 51/51 |
| fix-1b | 5/31 | 36/36 |
| fix-2 | 14/2 | 16/16 |
| fix-3 | 5/2 | 7/7 |
| fix-4 | 6/1 | 7/7 |

Tất cả **17 commit fix-1 → fix-4**, gồm fix-1b: [commits](commits.txt). [RED/GREEN logs](red-green.txt). Bảy cổng **đúng head/tree cuối** đã đạt: diff, lint, typecheck, check:architecture, test:architecture, unit, build, đều **exit0**; unit **6923/6923**,289files; architecture154/154. [Gate exits](gate-exits.tsv), [log ngắn](checks.txt). Đây là bằng chứng cùng head đã chạy trước review; không lấy gate ở head cũ thay thế.

Phạm vi các fix gộp: **14 product files**, +100/−50, và7test files; [files](files.tsv), [theo từng đợt](round-files.tsv). Fix-1: lanes, equipment, garrison release, opening rescue facts, leader contract/Stress, save bounds/proof, joined sale. Fix-1b: captive age/training/home/room/role. Fix-2: tên, tuần log, Suite, leader boundary. Fix-3: bonds tổng hợp, refusal trước AP. Fix-4: doorstep, điều kiện plan/capacity, stale action week. Không đổi tuning, text, dependency/lockfile hoặc CI trong các fix này.

Các lượt ở b4637d67,fc744c53,9b7267f2 và lượt bot tại206a61d1 bị cắt do sự cố máy/server lúc khoảng13:30Z đều **VOID**. Lượt cùng head bị cắt ở13:29:53Z,350ordinary+259camp=609games; không tính lại các game đó. Giữ nguyên 278 raw files: [hashes](void-raw-hashes.tsv), cùng toàn bộ111files của thư mục trước sự cố: [preserved](preserved-reviewed-folder.tsv).

Theo quyết định phục hồi của Orchestrator, **parity0khác biệt và first download248727B giữ nguyên**, không chạy lại: [hashes bản gốc/bản copy raw](retained-evidence.tsv). **Bot chạy lại toàn bộ từ seed0**, không resume; timing/save đo mới sau đó. Mọi kết quả được dùng đều ở đúng head đã PASS; không dùng kết quả của head cũ. [Phục hồi](recovery.txt).

| Mode | Games | Tuần thực | Fallen | Vi phạm | Kidnaps | Answers | Won/lost | Ransoms | Joined/sold | EXEC primary/probe |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| ordinary | 1000 | 91038 | 294 | 0 | 0 | 0 | 0/0 | 0 | 0/0 | 0/0 |
| camp | 1000 | 101755 | 83 | 0 | 28 | 3969 | 369/608 | 544 | 134/0 | 0/0 |

Mỗi mode: **500seeds ×2difficulties ×104tuần yêu cầu**. Mọi game chưa fallen đạt104tuần; game fallen dừng theo runGuard hiện có.16shards exit0; đủ2000cặp seed/difficulty duy nhất; counter từng game khớp tổng shard. EXECUTION_ERROR đếm được ở wrapper ngoài repository, tách primary và refusal probe; không sửa luật bot. [Tổng](bots/summary.tsv), [lệnh camp](bots/commands.tsv), [cách đếm](bots/method.txt), [matrix](matrix.txt), [shard logs](shard-logs.txt). Khởi tạo captive fixture không tính là kidnap; bắt attack leader đếm riêng.

**Tắt switch:** 3towns ×40seeds ×30tuần = **3600tuần /7200lệnh**; state và report khớp byte với main sau khi bỏ field/version mới. Town gồm empty,Mansion và NPC thực sự ở Retainers’ Hall. [Parity](switch-parity.txt), [log](parity-run.txt). Parity và build tải đầu đã hoàn tất trước sự cố, được giữ nguyên theo release phục hồi. Head/tree được kiểm tra trước mỗi game/seed/run và ghi ở footer logs.

**End Week chạy riêng:** mọi job bot/parity/build đã dừng; [CPU/process preflight](idle-preflight.txt). Hai tiến trình measure nối tiếp, **mỗi tiến trình chỉ nạp một engine** (cache kiểm tra đúng1). Mỗi engine10warm-up +60samples độc lập; clone input ngoài timer, dispatcher nằm trong timer. Main100NPC ở nhà; G1 **96resident +4held**,2joined, camp đầy,3Barracks. Baseline fixture trước capture khớp hoàn toàn sau projection. Median main **28.840ms**, G1 **30.518ms <50ms**; p95 34.844/35.633ms. [Budget](budget.tsv), [log](budget-run.txt), [main samples](timing-main.tsv), [G1 samples](timing-trial.tsv).

Save100NPC trong đó4held: **400629B ≤1048576B**, round-trip đúng; [size/hash](save.tsv). First download từ **normal UI build trước sự cố, được chấp nhận giữ nguyên**: **248727B <249000B**, còn **273B**; [download](download.txt), [từng file gzip](first-download-files.tsv), [build](download-build.txt). Raw save/fixtures giữ ngoài packet; [hashes](fixture-hashes.tsv).

[Nguồn harness](scripts/README.md), [script hashes](script-sources.tsv), [engine build](engine-builds.tsv). Không claim full smoke/browser mới ở TUF trong release này; cloud review PASS được dẫn nguồn riêng. [Bảo toàn](preservation.txt): các packet cũ/raw VOID không đổi; giữ p6c-c1 và trial branch để review, không cleanup, thu hồi0B. [Source/remote](source-check.txt) vẫn đúng head. Packet không có email,machine path,secret,trace/full JSON test report hoặc file>5MB; SHA256SUMS dùng LF,không BOM.

Một sửa lỗi công cụ: Windows chặn việc gọi file preflight.ps1 theo execution policy, trước khi đo. Đã dùng các lệnh đọc Get-Process/Get-CimInstance trực tiếp, không đổi policy; preflight thật exit0 rồi mới chạy timing. [Lệnh đọc](scripts/idle-preflight-commands.txt). Không chạy lại bot/parity/download/timing vì lỗi công cụ này. Sold=0: không quan sát được sale hoàn tất trong ma trận bot; kiểm tra sale nằm ở unit/review đã dẫn, không tự nhận bot đã bao phủ sale.

Tiếp theo (1phút): Orchestrator nhận packet và ghép bằng chứng cloud ở đúng head đã duyệt.

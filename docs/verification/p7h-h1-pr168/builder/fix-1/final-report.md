# P7-H H1 fix-1 — hoàn tất round 2

Pushed head: `3ffe95ff7a89430a49a8ae37afc4b997b6af9800`. Tree: `3a1edcac3b526b8613ec2fd2389e05019bfa15f9`. Branch: `feat/wander-rules`, PR #168. Push fast-forward, exit 0. Không sửa PR, không review, không merge.

Base main: `b8a2b5a38ed1a0c9625798bfe205a02992ff04a3`; start fix-1: `6db86a58f17e957ee232d9e853ecbe010f449081`; plan: `879492f0df7311ec79004e39db32e6c4dbcd78a6` (19–23). Owner gỡ HOLD bằng “Cho sửa test, làm tiếp”, brief `bf16c31b`.

## Commits và RED/GREEN

- d9412dd945f44bf74af14e6ffbcf0986376e3d39 test: edited saves of wandering women (H1 fix-1)
- 3ffe95ff7a89430a49a8ae37afc4b997b6af9800 fix: wandering women agree with the week's log

RED trên product head xuất phát: 221 tests, 172 PASS, 49 FAIL đúng mục tiêu, exit 1. Test hai card GREEN ngay từ đầu sau sửa fixture chính xác được duyệt. Các lỗi: 22 core limits, 22 persistence limits, 3 tham chiếu v21, 2 pin/completeness bonusCap. GREEN focused: 221/221, exit 0; typecheck trước commit GREEN exit 0.

Final unit ở exact pushed head: **6434/6434**, 0 FAIL, 0 pending, 260 files. Tất cả 7 gate chạy đúng thứ tự ở head trên, exit: 0, 0, 0, 0, 0, 0, 0. Architecture checks và architecture tests PASS; chi tiết count trong gate-5.txt. Không chạy smoke.

## Kết quả thực chạy

| Kiểm tra | Kết quả |
|---|---|
| Fuzz, file gốc chạy một lần, 60 s, seed 1 | 6910 trạng thái thử; 1398 hợp lệ; 9952 lệnh; found = {} |
| Court, file gốc chạy một lần | 40 seeds × 104 = 4160 End Weeks; 22856 lệnh thử, 19364 thành công; bad = []; maxKnown = 3; chaos 0.35 |
| Guard bot sau push | 40 seeds (1000–1039), target 104 tuần, 4 processes; 3628 tuần thực chơi; 10 fallen; 0 violations |
| End Week 100 NPC + 3 known, TUF | main 25.336 ms → fix-1 25.161 ms median (-0.174 ms; -0.69%); dưới 50 ms |
| First download production, gzip JS/CSS eager | main 240114 B → fix-1 248436 B; dưới budget 250000 B |

Timing chạy riêng, sau các job chậm; 32 warmups, 200 cặp AB/BA luân phiên. Cả input main và fix-1 ở open week 2; ba người quen có city key tuần 1 nên không cần tạo log giả tuần hiện tại. Clone ngoài timer; lệnh End Week thực; xác nhận 100 NPC và guard hợp lệ. Save fixture 393579 B. Baseline là đúng main b8a2b5a3, không phải head trước fix. Production UI main được build riêng rồi trả lại branch và build feature; hash download feature giữ nguyên.

## Phạm vi và khác biệt

16 file sửa trong fix-1: 7 product, 9 test/support mới của PR. Không file ngoài allowlist; không sửa existing test từ main; không sửa npc-wander-week.ts, text hay thêm refusal. 227 dòng thay đổi fix-1 ngoài JSON; toàn nhánh 1943 dòng ngoài JSON/fixtures, dưới 2400.

| File | Dòng thay đổi từ start |
|---|---:|
| packages/core/src/character/validate.ts | +3/−2 |
| packages/core/src/data/npc-wander.json | +1/−1 |
| packages/core/src/data/validate.ts | +1/−1 |
| packages/core/src/wander/__tests__/catalog.test.ts | +27/−0 |
| packages/core/src/wander/__tests__/invariants.test.ts | +6/−2 |
| packages/core/src/wander/__tests__/limits.ts | +39/−0 |
| packages/core/src/wander/invariants.ts | +36/−1 |
| packages/persistence/src/__tests__/upgrade-v21.test.ts | +25/−0 |
| packages/persistence/src/session-records.ts | +3/−2 |
| packages/persistence/src/upgrade-v21.ts | +8/−2 |
| packages/simulation/src/__tests__/wander-fixture.ts | +1/−0 |
| packages/simulation/src/__tests__/wander-guard.test.ts | +3/−3 |
| packages/simulation/src/__tests__/wander-husband.test.ts | +22/−2 |
| packages/simulation/src/__tests__/wander-join.test.ts | +9/−8 |
| packages/simulation/src/__tests__/wander-visits.test.ts | +14/−5 |
| packages/simulation/src/npc-wander-command.ts | +1/−1 |

Một hàm hasWanderLogProof dùng chung cho session guard và detached rows. Current-week proof chỉ đọc log có tuần bằng open city week; không thêm equality cho mọi save. bonusCap=60 có validation và được dùng ở cả hai nơi; mọi numeric leaf được pin độc lập. Migration quét city key trong id/npcId/from trên bản clone, giữ nguyên source và chấp nhận opaque departed refs cũ.

## HOLD và môi trường

HOLD cũ được giữ nguyên đầy đủ, gồm report.md/hold.json/patch/log và SHA256SUMS.hold.txt. Chẩn đoán robbery reserve đã được cloud xác nhận (excessMilli 8750). Fixture sửa đúng chỉ dẫn: Purse 0 trước End Week, robbery null sau Next Week, rồi cấp 30000. Không có HOLD mới.

Probe chạy đồng thời trong hai invocation độc lập, maxWorkers=4; từng file chỉ chạy một lần, không rerun. Court đủ 40 seeds trong một worker nên mất 237.60 s thay vì khoảng một phút; protocol và hash input được ghi rõ. Hai bản .test.ts tạm đã xóa theo tên. Không chạy lại 500 seeds, pace hoặc sameness trong fix-1; bằng chứng cũ nằm ở packet delivery trước.

Giữ worktree được giao trên feat/wander-rules tại pushed head, sạch, để Tester/Orchestrator tiếp tục PR #168. Không tạo worktree/branch mới. Các packet cũ được xác minh SHA và không thay đổi.

Architecture tests: **154/154 PASS**. Probability test: 10000 draws mỗi chance, giới hạn 2 điểm, 87555.42719999999 ms < 120000 ms; full suite không cap worker.

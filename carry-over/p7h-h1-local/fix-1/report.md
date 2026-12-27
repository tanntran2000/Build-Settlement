# P7-H H1 fix-1 — HOLD

Chưa push. Head local và origin: `6db86a58f17e957ee232d9e853ecbe010f449081`; tree head: `df4d40580a624aec6b2b21b228924ae202e73fd1`. Không có commit mới.

Kế hoạch ràng buộc: `879492f0df7311ec79004e39db32e6c4dbcd78a6`, điểm 19–23. Base main: `b8a2b5a38ed1a0c9625798bfe205a02992ff04a3`.

## Điểm dừng

AGENTS §4: hai lượt thất bại trên cùng chủ đề phải HOLD. Test mới “opens two per-woman cards after one Talk each at 98 and answers each independently” tạo đủ hai card và trả card đầu, nhưng Pay card thứ hai lỗi `NOT_ENOUGH_MONEY` tại `wander-husband.test.ts:21`. Test này chưa được chứng minh GREEN từ đầu.

Giả định đáng nghi: Purse 30000 sau End Week đủ cho hai lần Pay 15000. Đọc mã cho thấy `canSpendMoney` còn giữ lại `purse.robbery.excessMilli` (`core/src/character/purse.ts:45`); chưa đo giá trị reserve trong fixture, nên đây là chẩn đoán tạm thời. Không sửa lần thứ hai. Cần Orchestrator đánh giá fixture/robbery trước khi tiếp tục; điểm 20 đã quyết định luật hai card, không cần hỏi lại Tân về luật đó.

## RED thực chạy

- Lượt đầu: 224 tests, 173 PASS, 51 FAIL, exit 1; 8 files. 3 tests guard/probability PASS, 10000 draws mỗi chance, giới hạn 2 điểm giữ nguyên.
- Một lượt sửa fixture: cấp lại Purse sau Next Week cho test hai card; phục hồi actions.week theo city.week sau populate lên tuần 101 cho test roster cap. Không giảm/bỏ assertion.
- RED sau sửa: 221 tests, 171 PASS, 50 FAIL, exit 1; 7 files. Không chạy lại 3 tests guard đã PASS.
- 49 FAIL đúng mục tiêu: 22 core limitCases + 22 persistence limitCases + 3 reserved identity v21 + 2 bonusCap/catalog completeness. 1 FAIL fixture hai card là HOLD.
- Không có existing test của main nào được sửa; chưa chạy toàn suite, không kết luận chúng đều PASS.

Có một lỗi gọi script tổng hợp: truyền đường dẫn tuyệt đối cho helper nhận tên file tương đối; đã sửa một lần, không ảnh hưởng test run.

## Phạm vi và trạng thái

Chỉ 9 file test/support mới của PR thay đổi, không có product edit, không staged, không sửa npc-wander-week.ts. Diff đã lưu trong hold-uncommitted.patch và còn nguyên ở worktree được giao trên feat/wander-rules. Không tạo worktree/branch mới. Không commit, push, sửa PR hay review.

| File | Dòng thay đổi |
|---|---:|
| packages/core/src/wander/__tests__/catalog.test.ts | +27/-0 |
| packages/core/src/wander/__tests__/invariants.test.ts | +6/-2 |
| packages/core/src/wander/__tests__/limits.ts | +39/-0 |
| packages/persistence/src/__tests__/upgrade-v21.test.ts | +25/-0 |
| packages/simulation/src/__tests__/wander-fixture.ts | +1/-0 |
| packages/simulation/src/__tests__/wander-guard.test.ts | +3/-3 |
| packages/simulation/src/__tests__/wander-husband.test.ts | +21/-2 |
| packages/simulation/src/__tests__/wander-join.test.ts | +9/-8 |
| packages/simulation/src/__tests__/wander-visits.test.ts | +14/-5 |

GREEN, gates 1–7, fuzz/court, bot40, timing và first download chưa chạy vì HOLD. Không báo PASS hay số đo cũ thay cho head mới. Không có cây sản phẩm fix-1; tree ở trên là tree của head xuất phát.

Bước tiếp theo: Orchestrator đọc lỗi test hai card trong red-corrected.txt và cho phép xử lý fixture sau HOLD.

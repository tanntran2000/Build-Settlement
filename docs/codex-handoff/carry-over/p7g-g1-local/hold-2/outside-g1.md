# File ngoài danh sách G1

Mỗi dòng là một file, gồm cả test/fixture mà bảng Files không liệt kê. Tất cả chỉ nằm trong local trial.

| File | Lý do | Cách không sửa file |
|---|---|---|
| packages/core/src/__tests__/catalog-data.test.ts | Test hoặc adapter/fixture schema cho field bắt buộc mới; chưa sửa assertion tính toán để che lỗi. | Bỏ bằng chứng hoặc không thể chạy suite; không chọn. |
| packages/core/src/__tests__/helpers/npcs.ts | Test hoặc adapter/fixture schema cho field bắt buộc mới; chưa sửa assertion tính toán để che lỗi. | Bỏ bằng chứng hoặc không thể chạy suite; không chọn. |
| packages/core/src/bonds/__tests__/npc-bonds-state.test.ts | Test hoặc adapter/fixture schema cho field bắt buộc mới; chưa sửa assertion tính toán để che lỗi. | Bỏ bằng chứng hoặc không thể chạy suite; không chọn. |
| packages/core/src/character/__tests__/session.test.ts | Test hoặc adapter/fixture schema cho field bắt buộc mới; chưa sửa assertion tính toán để che lỗi. | Bỏ bằng chứng hoặc không thể chạy suite; không chọn. |
| packages/core/src/character/__tests__/validate.test.ts | Test hoặc adapter/fixture schema cho field bắt buộc mới; chưa sửa assertion tính toán để che lỗi. | Bỏ bằng chứng hoặc không thể chạy suite; không chọn. |
| packages/core/src/character/session.ts | Factory/type/giường/action log phải mang field mới theo Decisions 2,4,9,16. | Thiếu field bắt buộc, sai giường hoặc command AP bị validator từ chối. |
| packages/core/src/character/types.ts | Factory/type/giường/action log phải mang field mới theo Decisions 2,4,9,16. | Thiếu field bắt buộc, sai giường hoặc command AP bị validator từ chối. |
| packages/core/src/condition/__tests__/npc-condition-state.test.ts | Test hoặc adapter/fixture schema cho field bắt buộc mới; chưa sửa assertion tính toán để che lỗi. | Bỏ bằng chứng hoặc không thể chạy suite; không chọn. |
| packages/core/src/condition/invariants.ts | Dùng tuần bị bắt để kiểm tra hạn điều kiện bị đóng băng; resident vẫn dùng tuần hiện tại. | Xóa/đổi mùi trong trại, trái ràng buộc v0.2. |
| packages/core/src/data/check.ts | Data/check, report type hoặc context cần đọc state/camp mới. | Không nối nơi đọc thì API mới không tham gia tuần/save. |
| packages/core/src/data/tuning.json | Data/check, report type hoặc context cần đọc state/camp mới. | Không nối nơi đọc thì API mới không tham gia tuần/save. |
| packages/core/src/interaction/__tests__/npc-interaction-data.test.ts | Test hoặc adapter/fixture schema cho field bắt buộc mới; chưa sửa assertion tính toán để che lỗi. | Bỏ bằng chứng hoặc không thể chạy suite; không chọn. |
| packages/core/src/interaction/invariants.ts | Factory/type/giường/action log phải mang field mới theo Decisions 2,4,9,16. | Thiếu field bắt buộc, sai giường hoặc command AP bị validator từ chối. |
| packages/core/src/interaction/types.ts | Factory/type/giường/action log phải mang field mới theo Decisions 2,4,9,16. | Thiếu field bắt buộc, sai giường hoặc command AP bị validator từ chối. |
| packages/core/src/mansion/__tests__/shape.test.ts | Test hoặc adapter/fixture schema cho field bắt buộc mới; chưa sửa assertion tính toán để che lỗi. | Bỏ bằng chứng hoặc không thể chạy suite; không chọn. |
| packages/core/src/ntr/__tests__/npc-ntr-state.test.ts | Test hoặc adapter/fixture schema cho field bắt buộc mới; chưa sửa assertion tính toán để che lỗi. | Bỏ bằng chứng hoặc không thể chạy suite; không chọn. |
| packages/core/src/ntr/rules.ts | Leader lane ở cuối; G1 không lập encounter leader trước G2. | Hàm cũ xóa lane hoặc tự chọn lane leader. |
| packages/core/src/trial/__tests__/crime.test.ts | Test hoặc adapter/fixture schema cho field bắt buộc mới; chưa sửa assertion tính toán để che lỗi. | Bỏ bằng chứng hoặc không thể chạy suite; không chọn. |
| packages/core/src/trial/__tests__/crisis.test.ts | Test hoặc adapter/fixture schema cho field bắt buộc mới; chưa sửa assertion tính toán để che lỗi. | Bỏ bằng chứng hoặc không thể chạy suite; không chọn. |
| packages/core/src/trial/__tests__/items.test.ts | Test hoặc adapter/fixture schema cho field bắt buộc mới; chưa sửa assertion tính toán để che lỗi. | Bỏ bằng chứng hoặc không thể chạy suite; không chọn. |
| packages/core/src/trial/__tests__/law.test.ts | Test hoặc adapter/fixture schema cho field bắt buộc mới; chưa sửa assertion tính toán để che lỗi. | Bỏ bằng chứng hoặc không thể chạy suite; không chọn. |
| packages/core/src/trial/__tests__/order.test.ts | Test hoặc adapter/fixture schema cho field bắt buộc mới; chưa sửa assertion tính toán để che lỗi. | Bỏ bằng chứng hoặc không thể chạy suite; không chọn. |
| packages/core/src/trial/__tests__/outside.test.ts | Test hoặc adapter/fixture schema cho field bắt buộc mới; chưa sửa assertion tính toán để che lỗi. | Bỏ bằng chứng hoặc không thể chạy suite; không chọn. |
| packages/core/src/trial/__tests__/society-p7b.test.ts | Test hoặc adapter/fixture schema cho field bắt buộc mới; chưa sửa assertion tính toán để che lỗi. | Bỏ bằng chứng hoặc không thể chạy suite; không chọn. |
| packages/core/src/trial/__tests__/society.test.ts | Test hoặc adapter/fixture schema cho field bắt buộc mới; chưa sửa assertion tính toán để che lỗi. | Bỏ bằng chứng hoặc không thể chạy suite; không chọn. |
| packages/core/src/trial/acquisition-replay.ts | Thử campSale:true trên departure kind sold để phân biệt bán sau cứu với bán guild/city thông thường; CHƯA đạt test no-bed. | Không có provenance mới: proof cũ từ chối guild/city hoặc sale không có Slave Market; cần owner chọn quy tắc. |
| packages/core/src/trial/acquisition.ts | Thử campSale:true trên departure kind sold để phân biệt bán sau cứu với bán guild/city thông thường; CHƯA đạt test no-bed. | Không có provenance mới: proof cũ từ chối guild/city hoặc sale không có Slave Market; cần owner chọn quy tắc. |
| packages/core/src/trial/items.ts | Data/check, report type hoặc context cần đọc state/camp mới. | Không nối nơi đọc thì API mới không tham gia tuần/save. |
| packages/core/src/trial/types.ts | Data/check, report type hoặc context cần đọc state/camp mới. | Không nối nơi đọc thì API mới không tham gia tuần/save. |
| packages/core/src/world/__tests__/npc-generator.test.ts | Test hoặc adapter/fixture schema cho field bắt buộc mới; chưa sửa assertion tính toán để che lỗi. | Bỏ bằng chứng hoặc không thể chạy suite; không chọn. |
| packages/core/src/world/__tests__/npc-life.test.ts | Test hoặc adapter/fixture schema cho field bắt buộc mới; chưa sửa assertion tính toán để che lỗi. | Bỏ bằng chứng hoặc không thể chạy suite; không chọn. |
| packages/core/src/world/__tests__/session.test.ts | Test hoặc adapter/fixture schema cho field bắt buộc mới; chưa sửa assertion tính toán để che lỗi. | Bỏ bằng chứng hoặc không thể chạy suite; không chọn. |
| packages/core/src/world/npc-generator.ts | Factory/type/giường/action log phải mang field mới theo Decisions 2,4,9,16. | Thiếu field bắt buộc, sai giường hoặc command AP bị validator từ chối. |
| packages/core/src/world/npc-household.ts | Factory/type/giường/action log phải mang field mới theo Decisions 2,4,9,16. | Thiếu field bắt buộc, sai giường hoặc command AP bị validator từ chối. |
| packages/core/src/world/npc-price.ts | Decision 15: npcBeauty cho giá và Date; không chỉnh base Beauty. | Thay life.beauty sẽ tính trừ sẹo hai lần và mất giá trị gốc. |
| packages/persistence/src/__tests__/camp-state.test.ts | Test hoặc adapter/fixture schema cho field bắt buộc mới; chưa sửa assertion tính toán để che lỗi. | Bỏ bằng chứng hoặc không thể chạy suite; không chọn. |
| packages/persistence/src/__tests__/character-life-save.test.ts | Test hoặc adapter/fixture schema cho field bắt buộc mới; chưa sửa assertion tính toán để che lỗi. | Bỏ bằng chứng hoặc không thể chạy suite; không chọn. |
| packages/persistence/src/__tests__/fixtures/society-v24/life-5-weeks.json | Test hoặc adapter/fixture schema cho field bắt buộc mới; chưa sửa assertion tính toán để che lỗi. | Bỏ bằng chứng hoặc không thể chạy suite; không chọn. |
| packages/persistence/src/__tests__/fixtures/society-v24/life-crime-death.json | Test hoặc adapter/fixture schema cho field bắt buộc mới; chưa sửa assertion tính toán để che lỗi. | Bỏ bằng chứng hoặc không thể chạy suite; không chọn. |
| packages/persistence/src/__tests__/fixtures/society-v24/life-crime-raid.json | Test hoặc adapter/fixture schema cho field bắt buộc mới; chưa sửa assertion tính toán để che lỗi. | Bỏ bằng chứng hoặc không thể chạy suite; không chọn. |
| packages/persistence/src/__tests__/fixtures/society-v24/life-crime-robbery.json | Test hoặc adapter/fixture schema cho field bắt buộc mới; chưa sửa assertion tính toán để che lỗi. | Bỏ bằng chứng hoặc không thể chạy suite; không chọn. |
| packages/persistence/src/__tests__/fixtures/society-v24/life-crime-wound.json | Test hoặc adapter/fixture schema cho field bắt buộc mới; chưa sửa assertion tính toán để che lỗi. | Bỏ bằng chứng hoặc không thể chạy suite; không chọn. |
| packages/persistence/src/__tests__/fixtures/society-v24/life-demand-card.json | Test hoặc adapter/fixture schema cho field bắt buộc mới; chưa sửa assertion tính toán để che lỗi. | Bỏ bằng chứng hoặc không thể chạy suite; không chọn. |
| packages/persistence/src/__tests__/fixtures/society-v24/life-laws.json | Test hoặc adapter/fixture schema cho field bắt buộc mới; chưa sửa assertion tính toán để che lỗi. | Bỏ bằng chứng hoặc không thể chạy suite; không chọn. |
| packages/persistence/src/__tests__/fixtures/society-v24/life-new-game.json | Test hoặc adapter/fixture schema cho field bắt buộc mới; chưa sửa assertion tính toán để che lỗi. | Bỏ bằng chứng hoặc không thể chạy suite; không chọn. |
| packages/persistence/src/__tests__/fixtures/society-v24/life-rebellion-last-week.json | Test hoặc adapter/fixture schema cho field bắt buộc mới; chưa sửa assertion tính toán để che lỗi. | Bỏ bằng chứng hoặc không thể chạy suite; không chọn. |
| packages/persistence/src/__tests__/fixtures/society-v24/new-game.json | Test hoặc adapter/fixture schema cho field bắt buộc mới; chưa sửa assertion tính toán để che lỗi. | Bỏ bằng chứng hoặc không thể chạy suite; không chọn. |
| packages/persistence/src/__tests__/item-records.test.ts | Test hoặc adapter/fixture schema cho field bắt buộc mới; chưa sửa assertion tính toán để che lỗi. | Bỏ bằng chứng hoặc không thể chạy suite; không chọn. |
| packages/persistence/src/__tests__/items-rebuild-order.test.ts | Test hoặc adapter/fixture schema cho field bắt buộc mới; chưa sửa assertion tính toán để che lỗi. | Bỏ bằng chứng hoặc không thể chạy suite; không chọn. |
| packages/persistence/src/__tests__/npc-life-records.test.ts | Test hoặc adapter/fixture schema cho field bắt buộc mới; chưa sửa assertion tính toán để che lỗi. | Bỏ bằng chứng hoặc không thể chạy suite; không chọn. |
| packages/persistence/src/__tests__/session-records.test.ts | Test hoặc adapter/fixture schema cho field bắt buộc mới; chưa sửa assertion tính toán để che lỗi. | Bỏ bằng chứng hoặc không thể chạy suite; không chọn. |
| packages/persistence/src/__tests__/society-new-game-fixture.test.ts | Test hoặc adapter/fixture schema cho field bắt buộc mới; chưa sửa assertion tính toán để che lỗi. | Bỏ bằng chứng hoặc không thể chạy suite; không chọn. |
| packages/persistence/src/__tests__/society-v9-fixture.test.ts | Test hoặc adapter/fixture schema cho field bắt buộc mới; chưa sửa assertion tính toán để che lỗi. | Bỏ bằng chứng hoặc không thể chạy suite; không chọn. |
| packages/persistence/src/__tests__/upgrade-v14.test.ts | Test hoặc adapter/fixture schema cho field bắt buộc mới; chưa sửa assertion tính toán để che lỗi. | Bỏ bằng chứng hoặc không thể chạy suite; không chọn. |
| packages/persistence/src/__tests__/upgrade-v15.test.ts | Test hoặc adapter/fixture schema cho field bắt buộc mới; chưa sửa assertion tính toán để che lỗi. | Bỏ bằng chứng hoặc không thể chạy suite; không chọn. |
| packages/persistence/src/__tests__/upgrade-v16.test.ts | Test hoặc adapter/fixture schema cho field bắt buộc mới; chưa sửa assertion tính toán để che lỗi. | Bỏ bằng chứng hoặc không thể chạy suite; không chọn. |
| packages/persistence/src/__tests__/upgrade-v17.test.ts | Test hoặc adapter/fixture schema cho field bắt buộc mới; chưa sửa assertion tính toán để che lỗi. | Bỏ bằng chứng hoặc không thể chạy suite; không chọn. |
| packages/persistence/src/__tests__/upgrade-v18.test.ts | Test hoặc adapter/fixture schema cho field bắt buộc mới; chưa sửa assertion tính toán để che lỗi. | Bỏ bằng chứng hoặc không thể chạy suite; không chọn. |
| packages/persistence/src/__tests__/upgrade-v19.test.ts | Test hoặc adapter/fixture schema cho field bắt buộc mới; chưa sửa assertion tính toán để che lỗi. | Bỏ bằng chứng hoặc không thể chạy suite; không chọn. |
| packages/persistence/src/__tests__/upgrade-v20.test.ts | Test hoặc adapter/fixture schema cho field bắt buộc mới; chưa sửa assertion tính toán để che lỗi. | Bỏ bằng chứng hoặc không thể chạy suite; không chọn. |
| packages/persistence/src/__tests__/upgrade-v21.test.ts | Test hoặc adapter/fixture schema cho field bắt buộc mới; chưa sửa assertion tính toán để che lỗi. | Bỏ bằng chứng hoặc không thể chạy suite; không chọn. |
| packages/persistence/src/__tests__/upgrade-v22.test.ts | Test hoặc adapter/fixture schema cho field bắt buộc mới; chưa sửa assertion tính toán để che lỗi. | Bỏ bằng chứng hoặc không thể chạy suite; không chọn. |
| packages/persistence/src/index.ts | Nối upgrade cũ và export/reader schema 24. | Mỗi đường legacy load không lên được state hiện tại. |
| packages/persistence/src/upgrade-v22.ts | Nối upgrade cũ và export/reader schema 24. | Mỗi đường legacy load không lên được state hiện tại. |
| packages/persistence/src/world-session-save.ts | Nối upgrade cũ và export/reader schema 24. | Mỗi đường legacy load không lên được state hiện tại. |
| packages/simulation/src/__tests__/baseline.test.ts | Test hoặc adapter/fixture schema cho field bắt buộc mới; chưa sửa assertion tính toán để che lỗi. | Bỏ bằng chứng hoặc không thể chạy suite; không chọn. |
| packages/simulation/src/__tests__/camp-held.test.ts | Test hoặc adapter/fixture schema cho field bắt buộc mới; chưa sửa assertion tính toán để che lỗi. | Bỏ bằng chứng hoặc không thể chạy suite; không chọn. |
| packages/simulation/src/__tests__/camp-rescue.test.ts | Test hoặc adapter/fixture schema cho field bắt buộc mới; chưa sửa assertion tính toán để che lỗi. | Bỏ bằng chứng hoặc không thể chạy suite; không chọn. |
| packages/simulation/src/__tests__/camp-taken.test.ts | Test hoặc adapter/fixture schema cho field bắt buộc mới; chưa sửa assertion tính toán để che lỗi. | Bỏ bằng chứng hoặc không thể chạy suite; không chọn. |
| packages/simulation/src/__tests__/catalog-golden.test.ts | Test hoặc adapter/fixture schema cho field bắt buộc mới; chưa sửa assertion tính toán để che lỗi. | Bỏ bằng chứng hoặc không thể chạy suite; không chọn. |
| packages/simulation/src/__tests__/character-life-command.test.ts | Test hoặc adapter/fixture schema cho field bắt buộc mới; chưa sửa assertion tính toán để che lỗi. | Bỏ bằng chứng hoặc không thể chạy suite; không chọn. |
| packages/simulation/src/__tests__/craft-week-replay.test.ts | Test hoặc adapter/fixture schema cho field bắt buộc mới; chưa sửa assertion tính toán để che lỗi. | Bỏ bằng chứng hoặc không thể chạy suite; không chọn. |
| packages/simulation/src/__tests__/crisis-fixtures.test.ts | Test hoặc adapter/fixture schema cho field bắt buộc mới; chưa sửa assertion tính toán để che lỗi. | Bỏ bằng chứng hoặc không thể chạy suite; không chọn. |
| packages/simulation/src/__tests__/fixtures/p7d-d1-path-diff.ts | Test hoặc adapter/fixture schema cho field bắt buộc mới; chưa sửa assertion tính toán để che lỗi. | Bỏ bằng chứng hoặc không thể chạy suite; không chọn. |
| packages/simulation/src/__tests__/household-week.test.ts | Test hoặc adapter/fixture schema cho field bắt buộc mới; chưa sửa assertion tính toán để che lỗi. | Bỏ bằng chứng hoặc không thể chạy suite; không chọn. |
| packages/simulation/src/__tests__/law-fixture.test.ts | Test hoặc adapter/fixture schema cho field bắt buộc mới; chưa sửa assertion tính toán để che lỗi. | Bỏ bằng chứng hoặc không thể chạy suite; không chọn. |
| packages/simulation/src/__tests__/npc-bonds-imports.test.ts | Test hoặc adapter/fixture schema cho field bắt buộc mới; chưa sửa assertion tính toán để che lỗi. | Bỏ bằng chứng hoặc không thể chạy suite; không chọn. |
| packages/simulation/src/__tests__/npc-homes.test.ts | Test hoặc adapter/fixture schema cho field bắt buộc mới; chưa sửa assertion tính toán để che lỗi. | Bỏ bằng chứng hoặc không thể chạy suite; không chọn. |
| packages/simulation/src/__tests__/npc-interaction-imports.test.ts | Test hoặc adapter/fixture schema cho field bắt buộc mới; chưa sửa assertion tính toán để che lỗi. | Bỏ bằng chứng hoặc không thể chạy suite; không chọn. |
| packages/simulation/src/__tests__/npc-interaction-simple.test.ts | Test hoặc adapter/fixture schema cho field bắt buộc mới; chưa sửa assertion tính toán để che lỗi. | Bỏ bằng chứng hoặc không thể chạy suite; không chọn. |
| packages/simulation/src/__tests__/npc-life-week.test.ts | Test hoặc adapter/fixture schema cho field bắt buộc mới; chưa sửa assertion tính toán để che lỗi. | Bỏ bằng chứng hoặc không thể chạy suite; không chọn. |
| packages/simulation/src/__tests__/smithy-data.test.ts | Test hoặc adapter/fixture schema cho field bắt buộc mới; chưa sửa assertion tính toán để che lỗi. | Bỏ bằng chứng hoặc không thể chạy suite; không chọn. |
| packages/simulation/src/__tests__/wander-visits.test.ts | Test hoặc adapter/fixture schema cho field bắt buộc mới; chưa sửa assertion tính toán để che lỗi. | Bỏ bằng chứng hoặc không thể chạy suite; không chọn. |
| packages/simulation/src/camp-rescue.ts | Data/check, report type hoặc context cần đọc state/camp mới. | Không nối nơi đọc thì API mới không tham gia tuần/save. |
| packages/simulation/src/garrison-week.ts | G1.4: giữ công nhân/quân đi xa qua release/training và loại khỏi phòng thủ; bản thử chưa nghiệm thu. | Lưu away trong City hoặc bỏ bảo toàn lính; cần đổi state/phạm vi. |
| packages/simulation/src/npc-interaction-command.ts | Decision 15: npcBeauty cho giá và Date; không chỉnh base Beauty. | Thay life.beauty sẽ tính trừ sẹo hai lần và mất giá trị gốc. |
| packages/simulation/src/npc-interaction-week.ts | G1.4: chặn hai đường hồi phục trong hai tuần worn out; End Week vẫn đỏ. | Một cờ ở camp-week bị ghi đè bởi recovery cũ. |
| packages/simulation/src/npc-life-week.ts | G1.4: chặn hai đường hồi phục trong hai tuần worn out; End Week vẫn đỏ. | Một cờ ở camp-week bị ghi đè bởi recovery cũ. |
| packages/simulation/src/npc-ntr-week.ts | Leader lane ở cuối; G1 không lập encounter leader trước G2. | Hàm cũ xóa lane hoặc tự chọn lane leader. |
| packages/simulation/src/society-facilities.ts | G1.4: giữ công nhân/quân đi xa qua release/training và loại khỏi phòng thủ; bản thử chưa nghiệm thu. | Lưu away trong City hoặc bỏ bảo toàn lính; cần đổi state/phạm vi. |
| packages/simulation/src/society-week.ts | G1.4: giữ công nhân/quân đi xa qua release/training và loại khỏi phòng thủ; bản thử chưa nghiệm thu. | Lưu away trong City hoặc bỏ bảo toàn lính; cần đổi state/phạm vi. |
| packages/simulation/src/tile-trial-week.ts | G1.4: giữ công nhân/quân đi xa qua release/training và loại khỏi phòng thủ; bản thử chưa nghiệm thu. | Lưu away trong City hoặc bỏ bảo toàn lính; cần đổi state/phạm vi. |
| packages/ui/src/TileManagement.svelte | Truyền camp qua save/load và command result; Beauty dùng một hàm theo Decision 15; label AP mới. Không có screen mới. | Giữ reader cũ sẽ mất camp, hoặc thẻ hiển thị Beauty sai. |
| packages/ui/src/__tests__/camp-beauty.test.ts | Test hoặc adapter/fixture schema cho field bắt buộc mới; chưa sửa assertion tính toán để che lỗi. | Bỏ bằng chứng hoặc không thể chạy suite; không chọn. |
| packages/ui/src/__tests__/character-life-session.test.ts | Test hoặc adapter/fixture schema cho field bắt buộc mới; chưa sửa assertion tính toán để che lỗi. | Bỏ bằng chứng hoặc không thể chạy suite; không chọn. |
| packages/ui/src/__tests__/npc-interaction-forecast.test.ts | Test hoặc adapter/fixture schema cho field bắt buộc mới; chưa sửa assertion tính toán để che lỗi. | Bỏ bằng chứng hoặc không thể chạy suite; không chọn. |
| packages/ui/src/__tests__/v14-load.test.ts | Test hoặc adapter/fixture schema cho field bắt buộc mới; chưa sửa assertion tính toán để che lỗi. | Bỏ bằng chứng hoặc không thể chạy suite; không chọn. |
| packages/ui/src/__tests__/v16-load.test.ts | Test hoặc adapter/fixture schema cho field bắt buộc mới; chưa sửa assertion tính toán để che lỗi. | Bỏ bằng chứng hoặc không thể chạy suite; không chọn. |
| packages/ui/src/__tests__/v17-load.test.ts | Test hoặc adapter/fixture schema cho field bắt buộc mới; chưa sửa assertion tính toán để che lỗi. | Bỏ bằng chứng hoặc không thể chạy suite; không chọn. |
| packages/ui/src/__tests__/v18-load.test.ts | Test hoặc adapter/fixture schema cho field bắt buộc mới; chưa sửa assertion tính toán để che lỗi. | Bỏ bằng chứng hoặc không thể chạy suite; không chọn. |
| packages/ui/src/__tests__/world-session.test.ts | Test hoặc adapter/fixture schema cho field bắt buộc mới; chưa sửa assertion tính toán để che lỗi. | Bỏ bằng chứng hoặc không thể chạy suite; không chọn. |
| packages/ui/src/acquisition-view.ts | Truyền camp qua save/load và command result; Beauty dùng một hàm theo Decision 15; label AP mới. Không có screen mới. | Giữ reader cũ sẽ mất camp, hoặc thẻ hiển thị Beauty sai. |
| packages/ui/src/character-life-session.ts | Truyền camp qua save/load và command result; Beauty dùng một hàm theo Decision 15; label AP mới. Không có screen mới. | Giữ reader cũ sẽ mất camp, hoặc thẻ hiển thị Beauty sai. |
| packages/ui/src/npc-sheet-view.ts | Truyền camp qua save/load và command result; Beauty dùng một hàm theo Decision 15; label AP mới. Không có screen mới. | Giữ reader cũ sẽ mất camp, hoặc thẻ hiển thị Beauty sai. |
| packages/ui/src/report-labels.ts | Truyền camp qua save/load và command result; Beauty dùng một hàm theo Decision 15; label AP mới. Không có screen mới. | Giữ reader cũ sẽ mất camp, hoặc thẻ hiển thị Beauty sai. |
| packages/ui/src/world-npc-session.ts | Truyền camp qua save/load và command result; Beauty dùng một hàm theo Decision 15; label AP mới. Không có screen mới. | Giữ reader cũ sẽ mất camp, hoặc thẻ hiển thị Beauty sai. |
| packages/ui/src/world-session.ts | Truyền camp qua save/load và command result; Beauty dùng một hàm theo Decision 15; label AP mới. Không có screen mới. | Giữ reader cũ sẽ mất camp, hoặc thẻ hiển thị Beauty sai. |

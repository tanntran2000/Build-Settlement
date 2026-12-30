| File | Việc cần làm khi triển khai thật |
|---|---|
| packages/core/src/__tests__/catalog-data.test.ts | Cập nhật hash catalog do ruleset24/data mới; không sửa các số cân bằng cũ. |
| packages/persistence/src/__tests__/fixtures/society-v24/life-5-weeks.json | Tạo current24 từ archive23 chỉ thêm schema/field; bản trial đã có. |
| packages/persistence/src/__tests__/fixtures/society-v24/life-crime-death.json | Tạo current24 từ archive23 chỉ thêm schema/field; bản trial đã có. |
| packages/persistence/src/__tests__/fixtures/society-v24/life-crime-raid.json | Tạo current24 từ archive23 chỉ thêm schema/field; bản trial đã có. |
| packages/persistence/src/__tests__/fixtures/society-v24/life-crime-robbery.json | Tạo current24 từ archive23 chỉ thêm schema/field; bản trial đã có. |
| packages/persistence/src/__tests__/fixtures/society-v24/life-crime-wound.json | Tạo current24 từ archive23 chỉ thêm schema/field; bản trial đã có. |
| packages/persistence/src/__tests__/fixtures/society-v24/life-demand-card.json | Tạo current24 từ archive23 chỉ thêm schema/field; bản trial đã có. |
| packages/persistence/src/__tests__/fixtures/society-v24/life-laws.json | Tạo current24 từ archive23 chỉ thêm schema/field; bản trial đã có. |
| packages/persistence/src/__tests__/fixtures/society-v24/life-new-game.json | Tạo current24 từ archive23 chỉ thêm schema/field; bản trial đã có. |
| packages/persistence/src/__tests__/fixtures/society-v24/life-rebellion-last-week.json | Tạo current24 từ archive23 chỉ thêm schema/field; bản trial đã có. |
| packages/persistence/src/__tests__/fixtures/society-v24/new-game.json | Tạo current24 từ archive23 chỉ thêm schema/field; bản trial đã có. |
| packages/simulation/src/__tests__/fixtures/p7d-d1-path-diff.ts | Adapter fixture dùng field của đúng phiên bản; không tái tạo giá trị gameplay. |

Không thay archive society-v1 đến society-v23. Mười JSON current24 đã tạo trong trial; chín life fixture được migration probe đọc, một city fixture được unit kiểm.

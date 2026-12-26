# P7-H wandering women: brainstorming notes

**Status:** notes, not a spec. Nothing here is approved for code. The spec (G1) comes after the brainstorm.

## Owner's starting idea (2026-11-17, verbatim)

"Khả năng cao Khi Player có các event như đi dạo,mua sắm,vui chơi,... trong city sẽ gặp các Phụ nữ có chồng (Mature) nếu như thấy hứng thú Player sẽ xây dựng relationship các NPC đó nếu vượt 80 point thì sẽ có 30% Player thuyết phục thành công NPC đó về làm việc lúc này NPC sẽ ko tính là slave mà là servant. Trước lúc đó ( khoảng thời gian xây dựng quan hệ ) NPC đó sẽ là 1 NPC wandering trong city và Player có thể bắt gặp và trò chuyện, đi date. Nếu Relatioship trên 50 point sẽ mở khóa tính năng 18+"

Placement: "Ngay sau P7-DESC (Recommended)" (2026-12-07); P6-C and lipstick were put before it later.

## What the game has today (`main` `b8a2b5a3`)

- Reusable: Talk, Gift, Date, the relationship meters, consent, History, the action point budget (5 a week, max 12).
- Missing: an outing action, a husband, and an NPC the Lord does not own. Every NPC today is a slave, a servant or a lifelong retainer, and Force covers slaves and servants.
- There is no single "relationship" number; the 50 and 80 marks need a meter (proposal pending).
- All NPCs are adults; the generator uses ages 18 to 55. The idea asks for 30 to 49.

## Decisions

1. **How a meeting starts** (2026-12-27): "A. Tự chọn nơi đi". An outing costs 1 action point; the Player picks the place (market, Tavern, street); each place tends to bring a different kind of woman; an outing can also meet nobody.
2. **The husband** (2026-12-27): "A. Có thanh nghi ngờ". A suspicion meter rises with meetings, gifts and lipstick prints and falls while the Lord stays away. When it is full he confronts the Lord, who pays, threatens him or backs off.
3. **After she leaves him** (2026-12-27): "A. Chồng thành tình địch". The husband becomes her first regular in the NTR lanes, with some old attachment, and can win her back if the Lord neglects her.

## Proposed by Claude, told to the owner, not objected to so far

- The 50 and 80 marks use Affection.
- At most 3 wandering women known at once.

## Open

- What a failed persuasion costs.
- Whether a wandering woman leaves when the Lord ignores her.

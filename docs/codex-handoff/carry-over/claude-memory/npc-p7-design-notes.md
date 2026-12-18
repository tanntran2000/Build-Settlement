---
name: npc-p7-design-notes
description: "Tân's 2026-11-03 NPC design decisions for P7: no starter NPCs, Auction House/Guild/Slave Market, Lust, Arousal, Mind (Light/Dark) — mechanics only, all NPCs 18+"
metadata:
  node_type: memory
  type: project
  originSessionId: e7d04773-dfa7-4a71-9bc5-09bb6a13d94b
  modified: 2026-11-17T10:46:07.237Z
---

Design input for P7 (NPCs). These are decisions Tân stated in chat with Claude on 2026-11-03. They are not a spec yet. Write all of it as mechanics only, with every character 18+, and nothing graphic.

**NPC status sheet (Tân, 2026-11-12):** four stacked card-tabs that the Player can switch between.

1. **Profile:**
   - origin (background);
   - birth year, in game years;
   - hobbies;
   - current traits;
   - relationship with the Player (affection).
2. **Skills:** management, technical, medical, combat, negotiation.
3. **18+:** Lust, Arousal, Beauty and **Sex-exp**.
   - Sex-exp has **5 body parts**: Hand, Mouth, Breast, Vagina, Ass.
   - Each part has **3 levels**: Novice (0/100), then Professional (0/200), then Expert (0/300).
   - Each sexual act gives 5–10 exp to the part involved.
4. **History:** two parts, with the Player and with outsiders.
   - **Dates:** dates with outsiders or with NPCs who have a high relationship with this NPC. Separately, the count of dates with the Player by date category, so the Player can see what NPC A has done. Tân sees this as a QOL and variety feature.
   - **18+ history:** sex counts with the Player and with outsiders, by the 5 parts.

Mechanics only; no graphic text.

**NPC sheet decisions (Tân, 2026-11-12):**
1. **No Health for NPCs.** An NPC is removed only in two ways:
   - by the Player: sold to the Slave Market, or got rid of;
   - by a life-or-death event, for example killed after a kidnapping or dying to save the Player from an attack. Write these non-graphically.
2. **NPC Stress sits on tab 2.**
   - It rises each week while the NPC works at a work building (Hospital, Farm, Smithy, Barracks…). Work in the **Mansion causes no stress**.
   - At 100% the Player must rest the NPC: a date, 18+ intimacy, the Tavern, or later stress-relief buildings.
   - **High Authority plus high intimacy with the Player halves the rise.** Tân's example: Lumber Yard +4%/week drops to +2%.
3. **Sex-exp stops at Expert.** Higher levels raise the sale value at the Slave Market.
4. **NPCs age each game year** (40 weeks).
   - Tân proposed the age titles "18–29 teen, 30–49 Mature" and asked for a 50+ title.
   - Claude flagged that the word "teen" reads as under-18, and proposed "Young Adult".
5. **Hobbies boost dates** that match them.
6. **History also shows the NPC's sexual and intimacy needs.** If the Player does not meet them, the NPC finds outsiders on her own: the **NTR route**.
8. **Age titles (Tân, 2026-11-12):** 18–29 **Young Adult**, 30–49 **Mature**, 50+ **Granny**. Tân: "Đổi seasoned thành Granny đi". Every NPC is 18 or older.
9. **At NPC stress 100%** the NPC only **stops working**, so her post bonus is lost until she rests. There is **no runaway**. Tân: "chỉ ngưng làm việc thôi ko bỏ trốn".
7. **History counters must be extensible:** keyed counters that can gain new categories later. Claude proposed counters plus the last 20 events per NPC, because the save is capped at 1 MiB.

**All named NPCs are female (Tân, 2026-11-11):** "Tất cả NPC có tên đc quy định là nữ (Female) ko có nam". NPC generation and acquisition produce female adult NPCs only.

**Acquisition.** Verbatim: "ko nên để NPC ban đầu. Tôi muốn hướng tới Player tự chọn và mua NPC. Nên có 2 Building như "Hội đấu giá" nơi cho phép mua NPC nô lệ hợp lệ và chỉ NPC corruption thấp và Guild nơi thuê NPC ko phải nô lê (servant). Ngoài ra ở khu vực slum nên nó 1 building là Slave market nơi bán các Slave NPC có corruption cao".
- The game has no starter NPCs. The Player picks and buys every NPC.
- NPCs come from three buildings:
  - **Auction House**: legal slaves, low Mind only.
  - **Guild**: hired servants, who are not slaves.
  - **Slave Market** (Slum tier): high-Mind slaves.
- This refines §7 of the decisions doc, which said "buy a slave / recruit a resident".

**Lust.** Each NPC has a Lust stat on its sheet.
- It has a fixed base value. It rises over time when the Player asks the NPC for 18+ intimate actions or gives it 18+ work, such as working at the Brothel or serving at the Tavern.
- Higher Lust raises the chance that the NPC accepts tasks and actions.
- Low Lust makes the NPC, slaves included, tend to refuse sex with other NPCs, with residents and with the Player.
- Higher Lust also makes 18+ traits more likely.
- Lust items give a **temporary** Lust bonus that runs out over turns.

**Player actions and turns (Tân, 2026-11-03).** Verbatim: "Player có 5 action mỗi tuần có thể tăng dựa trên chỉ số thể lực của Player hoặc item hoặc event hoặc nhiều hướng sau này sẽ phát triển nhưng tối đa là 12. Mỗi action mà Player sử dụng sẽ tính là 1 turn ví dụ Lust pill có hiệu lực 3 turn thì khi Player sử dụng 3 action sẽ hết. Dùng nhiều lust pill hiệu sau lần thứ 2 sẽ giảm đi nhưng vẫn không tăng turn".
- The Player has **5 actions per week**. Player stamina, items, events and later systems can raise this, to a hard **maximum of 12**.
- **1 action = 1 turn.** Temporary effects count down in Player actions, not in weeks. For example, a Lust Pill lasting 3 turns ends after the Player has used 3 actions.
- **Stacking:** from the 2nd Lust Pill onward the effect is weaker (diminishing returns), and stacking never extends the duration.
- This is a new core action-point economy. Today the game has End Week and planning commands, but no per-week Player action budget. It needs its own design, likely with P7 or with the city events in P8.

**Arousal.** A bar.
- Its weekly rise scales with Lust.
- When Arousal is high, the NPC seeks a partner on its own:
  - It first tries partners it has a high relationship with.
  - If the Player refuses, or if the other NPC's Arousal is low, it turns to an outside resident, which happens as a random event.

**Mind.** Tân: "Chỉ số corruption của NPC ko nên ghi như vậy mà chuyển thành mind".
- This replaces "corruption" as the per-NPC stat.
- **Shape (Tân, 2026-11-03):** "Mind nên để theo dạng so sánh 2 cực với điểm bắt đầu là chính giữa thanh. Đầu bên trái là ligh còn đầu bên phải là dark. Mỗi hành động sẽ cộng vào 1 trong 2 chỉ số này hoặc trừ 1 trong 2 chỉ số này để Player nhìn vào và biết".
  - Mind is one bipolar bar. A new NPC starts at the centre, Light is the left end and Dark the right end.
  - Each action pushes the bar toward Light or toward Dark, by adding to one side or subtracting from it, so the Player can read the NPC's leaning at a glance.
  - This matches the city-level Light/Dark Corruption axis and Free Cities' paired opposite axes.
  - Acquisition: the Auction House sells NPCs on the Light half; the Slave Market sells NPCs on the Dark half. Exact thresholds are open.
- **Dark ("whore")**: raises every 18+ behaviour with city people, which raises city corruption. The NPC seeks outsiders, not relationship-based partners. The venue is the Brothel.
- **Light ("Nymph maiden")**: also raises 18+ behaviour, but with people the NPC knows, preferring high relationships and the Player. This keeps the city Light. The venue is the Tavern.

**Existing code hooks:**
- the need `intimacy`;
- the relationships `attraction` and `dependency`;
- the emotions `jealousy`, `shame` and `stress`.

**Corruption materials (Tân, 2026-11-03, idea for P6 crafting):** two materials stand for the two poles. **Pink** stands for lust and desire (Dark). **White** stands for purity that is still shy (Light). Forged in as secondary materials, they shift Mind and Lust. Tân confirmed the names **Rose Quartz** and **Maiden Pearl** ("Keep these names", 2026-11-03). The effects below are Claude's draft:
- **Pink, "Rose Quartz" (Dark):** prefix "Rose". While worn: Mind drifts toward Dark each week, and Lust gets a bonus while equipped. Sources: Brothel, Slave Market, Black Market, Dark events.
- **White, "Maiden Pearl" (Light):** prefix "Pearl". While worn: Mind drifts toward Light each week, Lust is lower, and the "shy" nuance means more refusals and more `shame`. Sources: Tavern, Light events, Hospital/Herb lines.
- **Both at once:** the "Blush" prefix, which raises Lust while drifting Mind toward Light. This is the Nymph maiden archetype.
- Grades Shard / Crystal / Heart set the effect strength.
- The Mind bar uses white on the Light (left) end and pink on the Dark (right) end.

**Status (Tân, 2026-11-03):** "giữ đi khi vào P7 hãy chỉnh sửa sau. Các phần mà tôi vừa nêu chỉ là ý tưởng sẽ cần bạn xem xét và so sánh lại với mọi thứ đã build."
- Keep today's 3 starter NPCs until P7, and change them there.
- Everything in this file is an idea. Before writing any spec, review it and compare it against what is already built: the society classes, the Bound, the NPC records and relationships, the city Corruption axis, the existing needs and emotions.

**NPC crime chain (Tân, 2026-11-04, during P8-B2 brainstorm; placement not decided yet):** verbatim: "Nên thêm event có thể làm bị thương NPC hoặc nặng hơn là cưỡng hiếp hoặc bắt cóc NPC. Khi bắt cóc Player phải cử lính ở barrack đến giải cứu. Trong lúc bị giam tỉ lệ 40% - 100% NPC sẽ bị cưỡng hiếp và sau bị 5 lần NPC sẽ trở thành một trong số người của cướp. Các lần sau khi Player cử lính đi thì tỉ lệ sẽ 60% - 80% gặp lại NPC đó. Player có thể bắt giam hoặc giêt NPC. Nếu bắt giam thì Player có thể thuyết phục để trở lại với tỉ lệ 20% và tăng dần lên 70%. Hoặc Player có thể bán ngược lại cho Black market".
- Crime events can injure an NPC, or worse, sexually assault or kidnap one (outcome and stats only, never graphic; all NPCs 18+).
- Kidnap → the Player sends Barracks soldiers on a rescue. Each captive week: 40–100% chance of an assault; after 5 the NPC defects and joins the gang.
- Later rescue missions meet that NPC again 60–80% of the time. The Player can imprison or kill them; an imprisoned NPC can be persuaded back (20%, rising to 70%) or sold to the Black Market (building does not exist yet).
- **Placement (Tân, 2026-11-04): "P7, after NPC rebuild (Recommended)"** — build it in P7 once NPCs are rebuilt with Mind and the Black Market exists; P8-B2 stays city crime events only.

**NPC appearance (Tân, 2026-11-05):** shared a pixel-art reference — one adult woman, same pose, three outfits (base crop top/shorts, pink sheer hoodie set, red bridal veil robe). Verbatim: "về sau để tạo sự đa dạng NPC tôi chỉ cần thay Kiểu tóc, màu tóc,màu da, màu quần áo,... Nhìn chung thay đổi màu nhưng giữ form để tạo độ đa dạng". Direction: layered paper-doll (body/skin, face, hair style, outfit, accessories) on one fixed pose, plus palette swaps (key colour ramps mapped to skin/hair/cloth ramps), appearance ids stored per NPC and picked by the seed. The AI image has thousands of anti-aliased colours, so it must be redrawn into indexed-palette layers before swaps work. Placement: P7 (with the existing full-body placeholder in the character profile). Image not yet saved to the repo. Tân already has a base NPC model (the leftmost figure, base underwear layer) and 6 poses for the red outfit; the art folder lives on the home TUF laptop, and an earlier Claude Code drawing session exists at https://claude.ai/code/cshk_01MZML9teFvRYuKs4ieEp7JWP1MpEzLC1pzVpFrNb51B49 (needs sign-in; Tân will show both from home). Plan proposed: NPC style guide (docs) → asset conversion tool WP → layering/recolor in P7. **Existing pipeline (read from that session, 2026-11-05):** on the home TUF a Claude Code session already runs an art pipeline: base body `B01`, poses `P00`–`P05`, outfits `O01` (red, palette locked) and `O03 Prism Pink` (1/6 poses done); Codex generates each image from a prompt that attaches the approved P00 as reference; Claude's `outfit-sprite.py` quantizes it to a per-outfit GIMP palette (`O03-palette.gpl`, 40 outfit colours; sprite ~61 colours total) and keeps cool tones for iridescence; review images (`raw-vs-k40.png`, `ramp-zoom.png`); approved items go to `library/outfits/<id>/` (sprite, raw gen, palette, design-notes.md) and a catalog with status, palette, lessons and `by_pose`. Lesson logged there: never attach images taken from the web when generating. For Haven P7: map this library/catalog into game assets and add colour-key ramps for recolouring.

**NPC AI approach (outside advice Tân shared, 2026-11-04; not a decision yet):**
- Use **Utility AI + a simple state machine**: utility scores choose *what* to do each week from needs, emotions, personality, relationships and environment (several can be active at once, with different weights); the state machine holds the current behaviour. Add **GOAP** only if NPCs must plan multi-step paths toward a goal.
- Readability: a breakdown panel of the NPC's variables and the reason for its choice, plus visible animations in context.
- Method before any spec: write many scenarios — how an NPC gets into a state, what it does, how the Player sees it, which states can coexist and which take priority.
- Same scoring idea can drive the v0.1 test bots (see [[playtest-risk-register]]). Budget: < 50 ms per weekly tick for ~100 NPCs (deterministic, seeded).

**Soldiers and NPC building slots (Tân, 2026-11-05, during P8-C brainstorm; placement pending):** verbatim: "Về mục WF trong barrack và Watchtower. Sau khi triển khai WF nên tính và cho đó là số lính trong city. Mỗi building có từ 2 - 3 slot để cho NPC vào làm việc nhằm làm tăng bonus cho building."
- Workers assigned to the Barracks and the Watch House should count as the city's soldiers (today only Barracks workers are "soldiers", e.g. raid casualties; there is no Soldiers stat).
- Each building gets 2–3 NPC work slots that raise its bonus (today: one NPC manager post per building, for Handoff). Likely P7.
- **Placement (Tân, 2026-11-05): "(1) WP nhỏ sau P8-C, (2) P7 (Recommended)"** — (1) soldier count is a small WP right after P8-C (Soldiers stat; raids may kill Watch House staff too); (2) NPC slots go to P7.

**Soldiers, expeditions and Barracks NPCs (Tân, 2026-11-05, "Start soldier WP" brainstorm), verbatim:** "Số lính ở đây dùng để xác định bao nhiêu? với một lượng lính cụ thể khi có trong thành thông qua WF sẽ tạo nên hiệu ứng bonus vào security / Ngoài ra khi thám hiểm ở map ngoài thì số lượng lính nhiều sẽ tăng khả năng thám hiểm được item và unlock land có tài nguyên khai thác / Sau mỗi đợt thám hiểm sẽ có tỉ lệ chết - mất đi số lính trong WF và phải assige lại / Trong barrack khi đưa NPC vào thì mở khóa tính năng train lính. Hằng tuần sẽ có 1 số lượng dân trong thành xung phong thành lính / SLot khác sẽ làm cho lượng bonus tăng nhẹ thêm / NPC đc assigne vào trong barrack sẽ ko bị ám sát hoặc bắt cóc trong event crime".
- **Split chosen: "WP lính nay; thám hiểm sau P6; NPC vào P7 (Recommended)".**
- Soldier WP (now): soldiers = Barracks + Watch House workers (WF); a Security bonus by soldier count.
- Expedition sub-project (after P6, needs items): more soldiers → better odds of finding items and unlocking outside land with resources; each expedition has a death rate that removes soldiers from WF (re-assign needed).
- P7 (with NPC building slots): an NPC in the Barracks unlocks soldier training; weekly citizen volunteers become soldiers; other slots add a small bonus; Barracks NPCs are immune to assassination/kidnap in NPC crime events.

**Claude's suggestions, not confirmed:**
- Cap NPC count by housing plus Authority, with a hard cap of 100 (the AGENTS perf budget).
- Forcing a refusing NPC is Dark-only and raises `resentment` and `fear`.

**P7 focus = interactions (Tân, 2026-11-17), verbatim:** "vậy trước mắt cứ làm P7 trước đi. Nhớ ghi rõ kết cấu, cách thức và hướng nủa NPC. Tập trung mạnh vào việc tương tác giữa NPC - Player, NPC-NPC, NPC với người dân trong thành (NTR Route)".
- P7 before P6-C. Write the NPC structure, mechanisms and direction clearly.
- Three interaction axes get the weight: NPC–Player, NPC–NPC, NPC–city residents (NTR route).
- Claude's direction doc: `docs/superpowers/specs/2026-11-17-p7-npc-direction.md` (branch docs/p7-npc-design), plus a revised P7 split. Split v0.2 approved 2026-11-17 ("Approve v0.2 split (Recommended)"): A core → B acquisition → C NPC↔Player → D intent engine + NPC↔NPC bonds → E NPC↔residents (NTR) → F work slots → G crime chain; ART separate. Open for the C/D/E specs: NTR on/off setting, per-NPC house rule (Free/Discreet/Faithful), named regulars, lovers + Mind pull, force on refusal.

**NTR = bond + neglect (Tân, 2026-11-17), verbatim:** "như đã biết thì các ero game 18+ được quy đinh với tình tiết nam và nữ. Nhưng hiện 100% NPC sẽ là nữ nên việc quan hệ này vẫn tạo được nhưng sẽ thiếu thốn về ham muốn. Chính vì đánh vô tâm lý này khi NPC có mức độ thân mật với Player cao nếu trong thời gian nhất định Player ko để mắt đến thì sẽ có ham muốn phát sinh với dân trong city (Nam - nữ). Đối với mối quan hệ NPC - NPC (nữ - nữ) sẽ hiếm gặp hơn. Vì game này xoay quanh vấn đề giữa các NPC và Player nên việc tạo ra các sự kiện NTR bên cạnh sự kiện thân mật giữa NPC và Player là cần thiết".
- NTR trigger: high intimacy with the Player + Player neglects her for a set time → desire for male city residents.
- NPC–NPC (female–female) is rarer and leaves desire partly unmet.
- NTR events are a core event line beside Player–NPC intimacy events.
- Claude had explained NTR / netorase / netori.

**NTR answers (Tân, 2026-11-17 dialog), verbatim where quoted:**
- NTR setting: "Always on" (no off switch).
- Lost / kidnap: "trong quá trình NPC bị bắt cóc bởi tụi cướp. Nếu về relationship với Player thấp thì khả năng NTR và quay theo phe cướp cao hơn. Lúc đó NPC sẽ đối đầu và buff sức mạnh và tỉ lệ thành công trong các vụ ám sát. Nếu Player cử quân bắt về thì phải gây dựng lại relationship từ đầu và độ tin tưởng với Player thấp. Cách khác đơn giản hơn là bán cho slave market".
- House rule Free/Faithful: "Keep Free/Faithful (Recommended)".
- Netori: "Khả năng cao Khi Player có các event như đi dạo,mua sắm,vui chơi,... trong city sẽ gặp các Phụ nữ có chồng (Mature) nếu như thấy hứng thú Player sẽ xây dựng relationship các NPC đó nếu vượt 80 point thì sẽ có 30% Player thuyết phục thành công NPC đó về làm việc lúc này NPC sẽ ko tính là slave mà là servant. Trước lúc đó ( khoảng thời gian xây dựng quan hệ ) NPC đó sẽ là 1 NPC wandering trong city và Player có thể bắt gặp và trò chuyện, đi date. Nếu Relatioship trên 50 point sẽ mở khóa tính năng 18+".
**Apartment, obedience, slave vs servant (Tân, 2026-11-17), verbatim:** "NTR chỉ diễn ra đối với các NPC nằm ngoài mainson. Có nghĩa là dựa trên số ô đất đã quy định trong thành nên mở rộng ra thêm vì sẽ có một số building mới. Trước mắt cần xây apartment (hoặc tên khác tùy bạn lựa chọn) cho NPC. ( Xem kỹ lại số ô trong city) / NPC nên có thêm tỉ số vâng lời và khả năng suy nghĩ theo ý thích (Giống free cities) Điều này tạo nên mức độ đa dạng trong việc xây Quality of Life (QOL) để việc tạo ra các event sẽ đa dạng và thu hút hơn (Bạn hãy đối chiếu và suy nghĩ có hợp lý ko?) / Tương tự mainson nơi Player sống thì Aparment là nơi các Player sống. Player sẽ có 2 dạng là Slave (các nô lệ mua từ slave market, bắt được trong lúc thám hiểm, ngăn chặn cuộc tấn công của cướp,...). Đối với dạng slave thì mức sống ko cần quá sang trọng / Loại thứ 2 là servant khác với slave. NPC loại này cần điều kiện làm việc tối thiểu và căn phòng tối thiểu để hoạt động và sinh hoạt. Ngoài ra cũng có thời gian cố định là Player thuê họ. Nếu hết thời gian sẽ có event thuê loại. Nếu như servant đó có độ relationship với Player cao thì ko cần chờ đến hết thời hạn NPC đó sẽ ngỏ lời mong muốn phục vụ trọn đời đối với Player / có thể nghiên cứu cách tiếp cận về các chức vụ NPC trong game Master of Ranaa tại folder D:\NghienCuuTiemNang\Masters of Raana".
- NTR only for NPCs living outside the Mansion; NPCs live in a new NPC housing building (Apartment); city plots may need to grow for new buildings.
- New NPC stats: obedience + own-will/preferences, for QOL and event variety.
- "Aparment là nơi các Player sống" read as "các NPC sống" (likely slip; confirm). Two NPC kinds: Slave (bought, captured on expeditions, taken from bandit attacks; low living standard) and Servant (minimum work conditions and room, fixed hire term, re-hire event at term end; high relationship → she offers lifelong service early).
- **Answers (Tân, 2026-11-17), verbatim:** "1. nơi các NPC sống. Aparment ko chứa dân trong city. Apartment chỉ chứa tối đa 25 NPC ở cấp 1 và thêm 25 NPC nữa ở cấp 2. Nếu muốn đạt 100 NPC chỉ có cách xây 2 apartment / 2. nên có thêm expansion / 3. servant vẫn có thể trở thành concubine/wife và đảm nhận các công việc như mọi NPC khác về các đầu mục công việc trong game. Servant trọn đời ko cần lương / 4. Hợp lý cách này ổn" (4 = servant contract 20 weeks TRIAL).
  - Apartment = NPC-only housing, 25 NPCs at level 1, 50 at level 2; 100 NPCs needs 2 Apartments.
  - City plots: add an expansion (Claude read it as a new outer ring; confirm).
  - Servants can become Concubine/Wife and take any job; lifelong servants need no wage.
  - Decided (dialog, 2026-11-17): "Mansion core into P7-B (Recommended)"; obedience + affection 4-quadrant model and own-will traits "Accept both (Recommended)"; name "Retainers' Hall (Recommended)"; "100 total, Mansion included (Recommended)". Open: expansion shape (4th ring vs more plots), for the P7-B spec. Direction doc v0.4 §12.
- Written into direction doc v0.3 (§7.10 bandits, §11 wandering women / netori); placement of the netori sub-project (P7-H) still needs Tân.

**Why:** Tân wants Player-driven NPC acquisition and NPC inner life, per [[haven-product-vision]].

**How to apply:**
- Use this as the brainstorm input when P7 starts.
- Confirm the open points first.
- P7 comes after P6 in the current order: [[society-design-decision-log]].

Study input for P7 traits and stat labels (2026-11-13): [[household-management-study-lessons]].

# P7-G crime chain: brainstorming notes

**Status:** notes, not a spec. Nothing here is approved for code. The frame and the spec (G1) come after the brainstorm.

## Order

Owner (Tân), 2026-12-30, verbatim: "làm P7-G trước nhưng thêm mới các event về NTR giống như cách làm trước vào khi NPC bị bắt. Điều này cần brainstorming". P7-G comes before Expedition. The rescue is therefore a small way of its own to send soldiers out; Expedition can use it later.

## Earlier words of the owner

- 2026-11-17: "trong quá trình NPC bị bắt cóc bởi tụi cướp. Nếu về relationship với Player thấp thì khả năng NTR và quay theo phe cướp cao hơn. Lúc đó NPC sẽ đối đầu và buff sức mạnh và tỉ lệ thành công trong các vụ ám sát. Nếu Player cử quân bắt về thì phải gây dựng lại relationship từ đầu và độ tin tưởng với Player thấp. Cách khác đơn giản hơn là bán cho slave market"
- 2026-11-05: "NPC đc assigne vào trong barrack sẽ ko bị ám sát hoặc bắt cóc trong event crime"
- 2026-11-17: "NTR chỉ diễn ra đối với các NPC nằm ngoài mainson"
- 2026-12-17: the last tier of NTR is a lasting state and she stays in the city; defection waits for P7-G.

## What the game has today (`main` `1c407ef5`)

- Reusable: the weekly crime roll with four events (robbery, smear, raid, and an attempt on the Lord's life from crime 70) and its severity, soldiers trained in the Barracks, the NTR lanes (Live and Core, four tiers, named regulars, a warning one week ahead with Intervene, Peek and Leave), letters, the Slave Market.
- Missing: a bandit gang as something that lasts, an NPC who is away from the city for weeks, sending soldiers out, a Black Market. No NPC can be kidnapped or murdered today.

## Limits kept

All NPCs are adult women. Text is short, evocative and never graphic; no act is described, and an assault is never shown or written as something she enjoys. Pictures stay empty frames.

## Decisions

1. **Brainwashing and betrayal** (2026-12-30), verbatim: "ngoài việc đó ra thì nếu như NPC bị corrupt quá nhiều lần từ raider + ở lâu ngày ko đc giải cứu thì việc cố ấy bị tẩy não để theo phe cướp càng cao. Lúc này sẽ tăng tỉ lệ % thành công của event cướp lên Player (nhưng phải vừa đủ đừng để quá mạnh) / Sau khi đc player cứu về thì phải có phương án chữa trị tâm lý nếu ko các event cướp tới khả năng cô ấy phản bội sẽ tăng (mở cửa thành, chỉ dẫn cướp,...) Điều này khiến gây tổn hại nghiêm trọng đến binh lính"
2. **Treatment after a rescue** (2026-12-30), verbatim: "A. Ở bên và Hospital". The Player spends action points with her (talk, care, rest from work); a Hospital with an NPC skilled in medicine makes it faster. Treatment works without a Hospital, only slower.
3. **Price of the treatment** (2026-12-30, refines 2), verbatim: "chữa trị Hospital sẽ tốn phí và cao. Player có thể tự chữa trị miễn phí bằng cách xây dựng relationship bằng đi date, quan hệ tình dục nhẹ nhàng,.... NPC sẽ dần dẫn theo Player trở lại (cách này rất chậm nhưng miễn phí)". Two roads: the Hospital is fast and costs much Gold; the Player's own time with her costs no Gold and is very slow.
4. **The rescue** (2026-12-30), verbatim: "cả 3 phương án đi / khi mang lính đi thì có thể chọn dựa trên số lính ở trại. Lính càng nhiều + tinh nhuệ thì tỉ lệ thành công càng thăng và ngược lại". The three ways offered were: scout for the camp and then attack; attack at once; send an NPC skilled in combat to lead. The soldiers come from the Barracks; more soldiers and better trained ones raise the chance.
5. **Who pulls her in the camp** (2026-12-30): "thủ lĩnh và cả đàn em". The rest of the answer is summarised here in neutral words, because this repository is public:
   - The leader wins her fast: his lane grows strongly.
   - When the bandits come near the city, she may leave her post to meet him. Lipstick prints and an event the Player can see give it away.
   - The leader can leave her to his men. Each time breaks her further, and she joins the bandits sooner. Its effects on her are heavy, slow to heal and in the end lasting. *(What the men do was changed by decision 8.)*
   - The owner also asked for a chance that the camp leaves her with a masochistic trait and a higher desire. Claude's answer is below.
6. **The masochistic trait** (2026-12-30), verbatim: "A. Tách làm hai". The camp can leave her Haunted, which treatment removes. Masochistic is a preference some adult NPCs are generated with; the Player finds it out with her, always by consent. The camp never causes it.
7. **The leader falls** (2026-12-30), verbatim: "A. Bắt được khi thắng". A won rescue can also take the leader; a stronger force and better scouting raise that chance. The Player then executes him (Security up), jails him (her treatment goes faster) or takes a ransom for him (Gold, he comes back later). Without him nobody calls her away and the gang is weak for a time, until a new leader rises.
8. **No sexual violence** (2026-12-30), verbatim: "A. Đổi sang ngược đãi". The Builder and Claude both decline to write the assault of a captive. The men mistreat her instead: beating, hunger, confinement, hard labour; bruises, two weeks worn out, and scars that take Beauty until surgery. Nothing sexual happens in the camp; the leader wins her with words and gifts.
9. **The package** (2026-12-30), verbatim: "Duyệt cả gói". Masochistic leaves P7-G (it replaces the second half of decision 6). Force is not offered with an NPC while she is in treatment. Her meetings with the leader stay as an event with a letter, stopping her, catching them and a confrontation, but without any sexual scene and without lipstick (it changes that part of decision 5).

## Proposed by Claude, before the frame

- One meter, the bandits' hold on her, 0 to 100. It rises each week she is held and more after each event, faster when her relationship with the Player is low. At 100 she joins the bandits, who then succeed more often, up to a cap.
- After a rescue the hold stays until it is treated. While it stays, a raid can bring a betrayal: she opens the gate or shows the way. The higher the hold, the higher the chance.
- Both roads can run together. TRIAL: from a hold of 80, about 6 to 8 weeks with the Hospital and about 16 to 20 weeks without. The Player's own road still costs action points.
- Date and Intimacy count only when she agrees, with today's consent. Force never heals: it raises the hold.
- The three ways are one action: scouting is optional and adds to the chance, an NPC leader is optional and adds more, and the attack can start in any week. A trained soldier counts as two. The chance stays between 10 % and 90 %; the screen shows it with the expected losses.
- Soldiers who are out give no Security that week. A lost attack kills some of them, the bandits move the camp and the scouting starts again. A leader can be wounded or taken in a lost attack; she is asked about before the attack.
- Ransom stays as a sure way: dear, and it makes the bandits stronger.
- Abuse never gives her a taste for abuse. Instead the camp can leave her "Haunted": more Stress, she refuses more often and is drawn back to the leader; treatment removes it. Desire rises with the leader's lane only. A masochistic preference can exist as something an adult NPC is generated with, found out with the Player and always by consent.
- A betrayal doubles the soldiers killed in that raid (today 1 to 3) and trained soldiers save nobody in it. A warning line always comes first.

## Frame v0.1 (every number is TRIAL)

Approved by the owner on 2026-12-30, verbatim: "Duyệt khung P7-G". The spec is `2026-12-30-p7g-crime-chain-design.md`.

1. **Taken.** Kidnapping is a new crime event. Only an NPC who lives outside the Mansion and has no post in the Barracks can be taken, one at a time. A letter warns one week before; moving her, posting her in the Barracks or 1 action point to guard her prevents it. Her bed stays hers and her wage and contract stand still.
2. **Held.** One event each week, with one answer: send her word, scout for the camp, pay the ransom, attack, or do nothing. The hold (0 to 100) and the leader's lane rise by week and event, faster with a low relationship. His men may mistreat her (decision 8).
3. **Rescue.** One screen: soldiers from the Barracks, trained ones count double, scouting and an NPC leader optional; chance 10 to 90 % and losses shown first.
4. **She joins them** at hold 100. The gang does better in robbery, raids and assassination, up to 10 points in all. She can still be taken back by a rescue: her relationship then starts again from nothing with low trust, or she is sold at the Slave Market. Rescued before 100, she keeps her relationship and loses some trust.
5. **Home again.** Hold stays, and she can be Haunted. Two treatments: Hospital (Gold, fast) and the Player's own time (no Gold, very slow). Both can run together.
6. **Betrayal.** While hold is left she may leave work to meet the leader when bandits are near, with traces the Player can find. In a raid she can open the gate: twice the dead, trained soldiers save nobody. A warning always comes first; keeping her inside costs 1 action point and stops it for that week.
7. **The leader** can be taken in a won rescue, as in decision 7.
8. **Masochistic** as a preference some NPCs are generated with, found out by consent.

**Not in P7-G:** journeys on the outside map (Expedition), a Black Market, several gangs, pictures (P7-ART).

**Size:** larger than P7-F; three PRs are expected (taken, held and rescued; home, treatment, betrayal and leader; screens). The plan decides.

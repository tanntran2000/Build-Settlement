# P7-E — NPC ↔ city men: the NTR route (design spec v0.2)

**Status:** v0.10 **G1 approved** by the owner (Tân), 2026-12-18, verbatim: "Duyệt v0.10 (Recommended)": v0.10 adds long contact to how regulars appear (§5.1.1, decision 24); it changes E2b only. v0.9 **G1 approved** by the owner (Tân), 2026-12-17: v0.9 moves the NTR bars to a Relationship tab (§13, decision 23); v0.8 adds "How it happened" per body part (§13.1, decision 22); v0.7 was approved verbatim: "Duyệt v0.7 (Recommended)" (v0.7 adds the five peek views, §7.3, decision 21; v0.6 was approved with "Duyệt v0.6 (Recommended)"). v0.5 (`a005eb2`) was **G1 approved** by the owner (Tân), 2026-12-17, verbatim: "Duyệt P7-E"; v0.6 only replaces Watch with Peek (§7.2, decisions 19–20) and records the plan's approved style rule (§9.1, plan `ffe0771` Decision 12). Claude's calls in §17 stand as written. It was rewritten after the owner's brainstorm of 2026-12-17 (v0.1 `6682272` is superseded). The implementation plan comes next; this document alone does not authorise code, a push or a PR.

- **Base:** `main` `d363679` (MAINT-01 #140). Ruleset today `tile-society-17`.
- **Direction:** `2026-11-17-p7-npc-direction.md` v0.5 §5.5, §6.3, §7, §12 — §7.2–§7.6 are replaced by this spec. P7-C spec `2026-12-07-p7c-npc-player-design.md`; P7-D spec `2026-12-12-p7d-intents-bonds-design.md`.
- **Reference study:** a structure-only study of one reference game, owner-supplied (local note `docs/research/2026-12-17-ntr-reference-study.md`, not committed). Nothing is copied; every mechanic below is rebuilt on Haven's weekly loop.

All NPCs are female adults (18+). Adult content is mechanics only: stats, counters, outcomes and short non-graphic report lines. UI and data text is English. Public text never names other games. Every number marked TRIAL is a starting value for balance and lives in a data file.

## 1. Intent

The NTR route is a slow pull, not a single punishment. Men in the city first harass an NPC; she is embarrassed or annoyed. If it keeps happening and the Player is not there for her, she starts to enjoy it, pulls away from him, and slips away from work to meet men. A Light NPC hides it and makes excuses; a Dark NPC does it in the open and wants him to see. At the deepest level she stays in the city but refuses him and looks down on him.

The Player has two answers: **prevent** it (attention, protection, stepping in) or **approve** it (set what she may do and with whom). Everything he approves stops being betrayal.

The Player should feel: "I can see her slipping, I know who is pulling her, and I chose what happened — by acting, by allowing it, or by not being there."

## 2. Authority (owner decisions, verbatim)

Earlier decisions (Tân, 2026-11-17 unless noted):
1. P7 focus: "Tập trung mạnh vào việc tương tác giữa NPC - Player, NPC-NPC, NPC với người dân trong thành (NTR Route)".
2. NTR trigger = a close bond plus neglect; NTR is "Always on".
3. "NTR chỉ diễn ra đối với các NPC nằm ngoài mainson".
4. Defection to the bandits needs P7-G (direction §7.10).
5. Roadmap (2026-12-16): "road-map -> gói dọn -> P7-E còn voice từ từ tính".

P7-E brainstorm (Tân, 2026-12-17):
6. Scope: "Đủ vòng NTR, 'Lost' chờ P7-G (Recommended)".
7. Timings: "Chậm hơn (x2)".
8. Brothel: "Mở Brothel + nơi hẹn hò (Recommended)".
9. The owner's route, verbatim:
   > NTR sẽ xảy ra theo từng mức độ
   > Ban đầu đối tượng tiếp cận NPC chỉ theo hướng Harrasment (đụng chạm mông,ngực,môi,bộ phận sinh dục,...). Thái độ lúc này là ngượng ngùng hoặc khó chịu khi bị harrasment
   > sau khi bị harrasment quá nhiều + Player ko quan tâm thì NPC sẽ sinh ra cảm giác thích thú và rời xa từ từ player. Thái độ lúc này sẽ né tránh và ngượng ngùng với Player. Thỉnh thoảng NPC đó sẽ biến mất (ko làm việc) để đi giao hợp với các NPC nam ở ngoài tại các khu vực như brothel, DJ bar, slum,....
   > Ngoài ra NTR có 2 dạng đc kê thêm vào như NTR kín -> hoạt động khiến Player ko biết hoặc tạo các tiếng động, hành động lúc Player tỏ ra nghi vấn. Vẫn ham muốn NTR nhưng ko muốn Player phát hiện
   > NTR public -> hoạt động các hành động giao cấu tại nơi đông người hoặc ngay trước mặt Player và tỏ ra ý muốn player thấy được nó. Player thấy đc thì mức độ pleasure và tinh thần tăng
   > ở mức độ cuối sẽ có % từ chối giao hợp với Player và sẽ có những thái độ khinh thưởng hoặc tỏ ra ko muốn cùng Player. Tần suất biến mất trong lúc làm việc tăng mạnh hơn. Hầu hết ở mức độ cuối NTR Public sẽ trở nên mạnh và nhiều hơn
10. Hidden or public: "theo Mind: Light thì kín, Dark thì công khai / Ngoài ra kết hợp với tính cách hoặc trait".
11. Final level: "Ở lại, mức cuối là trạng thái kéo dài (Recommended)" — this replaces decision "Bỏ trốn khỏi thành (Recommended)" given earlier the same day.
12. The men: "Vài gã quen mặt có tên (Recommended)".
13. Player answers: "nên có 2 cách là ngăn chặn và chấp thuận".
14. From the reference study: "Live/Core (Recommended)", "Thanh riêng cho từng gã (Recommended)", "Báo trước + 3 lựa chọn (Recommended)", "Bảng ranh giới".
15. Letting her go: "Khi NPC trở nên quá sâu thì Player có thể buông và cho NPC hoạt động như bình thường nhưng tỉ lệ lơ đãng và trốn việc để gặp tình nhân vẫn cao khiến hiệu suất công việc giảm" (§9.3).
16. Body history: "tôi cần NPC có bản thiết kế status cơ thể giống như thế này" (owner screenshots of a body-history panel), placed by "Gộp vào P7-E (Recommended)" (§13.1).
17. Future body parts: "sau này sẽ thêm các bộ phận khác như armpit, foot,... nhưng là cơ chế sau này trước mắt chưa cần nhưng nên chuẩn bị để nhớ" (§13.1, §14).
18. Meaning of letting her go: "\"Buông\" có nghĩa là người chơi (Player) sẽ ko để tâm hay cố gắng tạo quan hệ với NPC đó nữa và cho NPC tự do làm" (§9.3).
19. Peeking: "tôi khá thích cơ chế có địa điểm mà NPC đó lén lút giao hợp với người khác và Player có thể chọn để rình và xem trộm", placed by "Gộp vào P7-E (Recommended)" (§7.2).
20. What a peek gives: "Arousal Player + có thể bị bắt gặp (Recommended)" (§7.2).
21. Peek views: "2 mức là mức chỉ thấy bóng đen sau vật thể như bạn đề xuất / Mức thấy được mờ là cơ thể của 2 người nhưng bị mờ do: ánh đèn, hơi nước, rèm che... / còn 3 mức là / Thấy toàn bộ cơ thể 2 người như hình / Thấy chỉ 1 nửa cơ thể NPC (Nữ) và toàn thân với Nam / Thấy toàn bộ cơ thể NPC (nữ) và 1 phần cơ thể (thường dương vật, tay, chân,..) của nam"; values approved with "Duyệt v0.7 (Recommended)" (§7.3).
22. How it happened: "thêm vào cùng tính năng tính số lần quan hệ đối với từng bộ phận" (§13.1, §14). Marriage: "Thêm cơ chế hôn nhân" — a new idea, queued after P7-E, not in this spec.
23. Relationship tab: "Tab Relationship riêng (Recommended)" (§13). Journal, moods (Horny/Lonely) and the About me / perspective / loved gifts profile: "Xếp sau P7-E (Recommended)" — queued, not in this spec.
24. Who seduces her: "Thêm 'tiếp xúc lâu' vào E2b (Recommended)" — long contact makes a regular more likely, and the regular comes from the place she spends time (§5.1.1). Making every man in the city an individual is not in this spec.

## 3. Goals, non-goals, anti-goals

**Goals**
1. Per-NPC NTR lanes — one per named regular (at most 3) and one for strangers — each with Live and Core values 0–100 and four tiers (§5).
2. Harassment and encounter events, warned one week ahead, with three Player choices (§6, §7).
3. Tier behaviour: discomfort, avoidance, absences from work, refusal and contempt (§8).
4. Hidden and public styles from Mind and traits; discovery and confrontation (§9).
5. A per-NPC Boundaries grid; approved events raise a separate Sharing value instead of NTR (§10).
6. The Brothel: buildable in the Slum, a venue and a Player date venue (§11).
7. A Body history tab: per body part, its tier, a recorded count, and counts per act with the partners recorded (§13.1).

**Non-goals (later phases)**
- Defection to the bandits on kidnap, rescue missions (P7-G). P7-G reads the lanes defined here.
- Posting NPCs to work at the Brothel, Brothel income, paid encounters (P7-F).
- Wandering women and netori (P7-H). Descriptions, outfits (P7-DESC). Illustrations (P7-ART).
- Pregnancy: a large future mode the owner plans after the first playtest build (2026-12-17); not part of P7-E. Nothing here should block it (the body record and lanes keep partner identity).
- A new "DJ bar" building: P7-E uses the Tavern at night, the Brothel and the Slum ring as venues; a new building is a separate owner decision.

**Anti-goals (a failure even if it works)**
- An NPC reaching the final level with no warning line the Player could have read first.
- Graphic text in any report line, letter or label.
- A Mansion NPC, or an NPC with no bond to the Player, losing anything to the route.
- Any change to the result of a week for a save with no NPC on the route.

## 4. Who is on the route

Same gate as v0.1: she lives in a Retainers' Hall (not the Mansion) and her bond to the Player — the integer mean of `affection` and `attraction` — is at least 40 (TRIAL). While the gate is closed no new event is planned for her and her Live values settle toward Core (§5.2); her Core values never fall. Moving her into the Mansion is the strongest protection.

A Dark NPC with no bond may still visit the Brothel by her own intent: behaviour, not NTR, no lane change.

## 5. Lanes, Live and Core

### 5.1 Lanes
Each NPC on the route has up to four lanes: **Strangers** (anonymous men) and up to **3 named regulars**. A regular is a light record `{ name, class }` drawn by seed from the five classes, weighted by class size and venue (Tavern → Merchants and Luminaries; Brothel and Slum → Makers and Bound; TRIAL). A new regular appears when a stranger-lane harassment event rolls a "familiar face" (TRIAL 30 %) and she has fewer than 3. Each lane has `live` and `core`, 0–100.

#### 5.1.1 Long contact (decision 24, E2b)
The Strangers lane stands for every man in the city. The longer she is in contact with them, the more likely one of them becomes a named regular.
- **Familiar-face chance** after a stranger-lane harassment = 10 % + Strangers Live / 4, plus 15 % when the event happens at her own post, capped at 60 % (all TRIAL, in `npc-ntr.json`). Strangers Live already carries the contact: every harassment raises it, quiet weeks let it settle.
- **Where he comes from:** a regular met at her post is drawn from the classes that work there (the post's own class weights in data); one met at a venue keeps the venue weights of §5.1.
- Still at most 3 regulars and 4 lanes. No new save key: contact is read from existing state (Strangers Live, her post, the event venue). E2a ships the flat 30 % first; E2b replaces it with this rule and moves no other draw.

### 5.2 Live and Core
- **Live** drives behaviour now. **Core** is a lasting floor: Live never falls below it.
- Each NTR gain adds its full amount to Live and a share to Core (TRIAL 25 %).
- Each week with no event in a lane, its Live settles toward Core by 2 (TRIAL).
- The NPC's **level** is the tier of her highest Live lane. Her **lead man** is that lane.

### 5.3 Tiers (owner levels, decision 9)
| Live | Tier | Owner's level |
|---|---|---|
| 0–24 | **Pure** | harassed; embarrassed or annoyed; still turns to the Player |
| 25–49 | **Curious** | starts to enjoy it; avoids him, shy around him; slips away now and then |
| 50–74 | **Willing** | slips away more; hidden or public encounters |
| 75–100 | **Corrupted** | final level (lasting): refuses him by chance, contempt, slips away often, mostly public |

## 6. Weekly events and warnings

End Week plans at most **one event per NPC for the next week** (TRIAL) and writes a warning line in the report. The event resolves in the following End Week.

- **Chance to plan an event:** base from her highest Live tier (Pure 10 %, Curious 20 %, Willing 30 %, Corrupted 45 %; TRIAL, already halved for decision 7), + `weeksNeglected` × 3 %, + city Corruption / 10 %, + her Arousal / 20 %, capped at 70 %.
- **Kind:** **Harassment** while every lane is Pure; from Curious on, an **Encounter** (she slips away to a venue) or Harassment, weighted by tier.
- **Man:** a lane picked by weight (Live + 10); Strangers or a regular.
- **Venue:** her post's building for harassment; the Tavern (night), the Brothel if built, or the Slum ring for encounters.
- **Warning line:** one vague report line naming her and the venue, never the man (TRIAL text in data), e.g. "Someone keeps lingering near her at the Tavern."

## 7. Player choices on a warned event

During planning, the Player may answer a warned event on the NPC sheet. If he does nothing, **Leave** applies.

| Choice | Cost | Effect |
|---|---|---|
| **Intervene** | 1 action point | a seeded roll: success stops the event and lowers that lane's Live by 5; failure lets it happen and the Player does not see it. Chance = 70 % − 15 % per tier above Pure + her trust / 5 %, clamped [10 %, 90 %] (TRIAL) |
| **Peek** | 1 action point | the event happens; the Player goes to its hiding spot and watches it unseen (§7.2) |
| **Leave** | — | the event happens unseen (a public event is still seen, §9.1) |

An event the Boundaries grid allows (§10) still shows its warning, but Intervene is the only choice that changes it; Peek and Leave let it run as approved (a Peek still gives the Player's Arousal, never a catch).

### 7.1 Outcomes (unapproved)
- **Harassment:** that lane Live +4 (+2 more if `weeksNeglected` ≥ her threshold from v0.1 §5.1, doubled: 4/6/10); her Stress +3 while Pure; her Arousal +10.
- **Encounter:** that lane Live +6; she misses work that week (post bonus lost, §8); Arousal → 0, `intimacy` met; Sex-exp +5–10 to one part; history counter "with outsiders" +1; a Light NPC gains `shame` +5; a Dark NPC adds city Corruption +1 (capped +3 per city per week).

### 7.2 Peek (owner decisions 19–20)
- **Hiding spot:** each venue has one spot in data (TRIAL text): post "a gap in the storeroom door", Tavern "the back room", Brothel "the wagon behind the Brothel", Slum "a boarded window in the alley". The warning names the venue, never the spot or the man.
- **Scene:** the report and her sheet show a short line ("You watched through a boarded window in the alley.") and an image frame for the spot. Images stay empty until P7-ART; the frame reads well empty.
- **Result:** the Player's Arousal by view (§7.3). On an unapproved event, the event is **discovered** (§9.2) unless she covers it (§9.1).
- **Caught:** on a hidden, unapproved event, a seeded roll (TRIAL 15 %) means she notices him. The report says so. Her `caught` count rises by 1 (max 3):
  - Light (style < 50): she hides harder: her cover chance +10 per catch.
  - Dark (style ≥ 50 after the catch): her style score +10 per catch, so she turns public sooner.
  - A public event is never "caught": she wants to be seen.

### 7.3 Peek views (owner decision 21)
A peek that is not covered shows one of five views (seeded, TRIAL):
1. **Obscured or clear:** 50 % / 50 %; a public event is always clear.
2. **Obscured views**, chosen by the spot's cover in data (tent, screen, wall → Shadow; steam, curtain, lamp glare → Blur). The event is discovered but the man is **not identified**: its confrontation card reads "a man" and his lane stays hidden.
   - **Shadow:** dark shapes behind the cover. Player Arousal +5.
   - **Blur:** both bodies, blurred by light, steam or a curtain. Player Arousal +10.
3. **Clear views**, one of three with equal chance:
   - **Both:** both bodies in full. The man is identified. Arousal +15.
   - **Him:** half of her, all of him. The man is identified. Arousal +10.
   - **Her:** all of her, part of him. The man is not identified. Arousal +15.
- An identified man's lane is shown on her sheet as discovered. Each view has an image slot per venue in data, empty until P7-ART; more views need data only.

## 8. Tier behaviour

| Tier | Toward the Player | Work |
|---|---|---|
| Pure | none | none |
| Curious | consent −5 for date and intimacy; affection −1 per week | Encounters cost her post that week |
| Willing | consent −10; affection −1 per week; jealousy toward his other close NPCs halved | as Curious, encounters more often (§6) |
| Corrupted | consent −20, and a 25 % chance to refuse intimacy outright (refusal uses the P7-C refusal flow); affection −2 per week; respect −1 per week (contempt) | an extra 25 % weekly chance to skip work even with no event |
| Corrupted, let go (§9.3) | none | skips work 35 % of weeks; post bonus −30 % in weeks she works |

All values TRIAL. The weekly affection loss stops at her bond gate (40): the route never removes itself by pushing her below the gate.

## 9. Hidden and public

### 9.1 Style
Each NPC has a **style score** = her Mind (0 Light … 100 Dark) + her existing preference and flaw values (TRIAL, plan Decision 12: `novelty` +15, `roleplay` +10, `privacy` −20, `tenderness` −10, `proud` −10, `impatient` +5, `greedy` +5) + 10 per catch if Dark (§7.2). No new traits. Score ≥ 50 → **public**, else **hidden**. The score is read each event, so a Light NPC can turn public as her Mind darkens.
- **Hidden:** the event is unknown unless discovered. The report shows an **excuse** line instead ("She said she was helping at the Tavern late."). Peek on a hidden event has a chance she covers it (TRIAL 20 %, +10 per catch for a Light NPC): the Player sees only the excuse and it stays undiscovered.
- **Public:** the event is always discovered. If the Player chose Peek, the event "shows off": her Joy +10 and Stress −10 (decision 9: "Player thấy đc thì mức độ pleasure và tinh thần tăng").

### 9.2 Discovery and confrontation
- An unapproved event becomes **discovered** by Peek, by being public, or by gossip (a close friend, P7-D closeness ≥ 60, has a 25 % weekly chance to tell; TRIAL).
- Each discovered unapproved event creates one **Confrontation** card on her sheet, answered with no action point:
  - **Plead:** that lane Live −10, then −7, −5, −3… for each later plea on the same NPC (TRIAL); never below Core.
  - **Allow from now:** adds that man (or Strangers) and that event kind to her Boundaries grid (§10).

- Undiscovered events never create cards. Approved events never create cards.

### 9.3 Let her go (owner decisions 15 and 18)
When her level is **Corrupted**, the sheet offers **Let her go** (no action point, confirmed by a dialog). It means the Player gives up on her as a partner: he stops caring for the relationship and leaves her free.
- **The relationship stops:** Date and Intimacy are no longer offered to her; she makes no requests to the Player; she leaves the attention count (no `weeksNeglected`, no jealousy toward or from her over the Player); her bond arc (P7-D) stops advancing. Talk, Praise, Discipline and Order rest stay, as with any household member.
- **No more conflict:** the Corrupted rows of §8 toward the Player (consent penalty, refusal chance, affection and respect loss) stop; her Confrontation cards are cleared and no new ones are made; no warning choices are offered.
- **She is free:** her encounters still happen, as open report lines; her lanes keep their values and still grow; they never raise Sharing (the Player did not share her, he let her go).
- **Work suffers:** she skips work 35 % of weeks (TRIAL); in weeks she works, her post bonus is cut by 30 % (TRIAL, "distracted").
- She stays in the household: she can still be moved, posted or sold as today.
- Let her go is lasting in P7-E: it cannot be undone. P7-G may read it (a let-go NPC is more likely to turn on a kidnap).

## 10. Boundaries grid (approve)

Per NPC, a grid of **who** (Strangers, each named regular) × **what** (Harassment, Encounter). Every cell starts **Not allowed**. The Player can set cells at any time on her sheet (no action point), refused while a P7-C refusal or notice is pending.

An allowed event:
- raises her **Sharing** value (Live/Core like a lane, same 25 % Core share) instead of the man's NTR lane;
- never creates a Confrontation, never adds tier behaviour of §8 by itself;
- still applies the encounter outcomes of §7.1 except affection loss and jealousy;
- shows in the report as an open line (it is not hidden).

Sharing has tiers for the UI only (Loyal 0–24, Intrigued 25–49, Open 50–74, Shared 75–100). It has no effect in P7-E beyond the report; later phases (P7-F paid work, endings) may read it.

## 11. The Brothel

Unchanged from v0.1 §11: `brothel` becomes buildable in the Slum ring (TRIAL cost and upkeep), it is an encounter venue and a Player date venue with no hobby match; posting NPCs to work there waits for P7-F. One ruleset bump to `tile-society-18`.

## 12. Order inside End Week

After the P7-D intent and bond steps, before the report:
1. Gate check (§4).
2. Resolve last week's warned events with the Player's choices (§7), outcomes (§7.1), discovery (§9).
3. Gossip discovery (§9.2).
4. Tier behaviour (§8) and settling (§5.2).
5. Plan next week's events and write warnings (§6).

All rolls use new seeded streams of their own.

## 13. UI (PC first)

- **NPC sheet, Relationship tab** (new tab, owner decision 23; it replaces the "Outside" block planned for the Profile tab): one card per bar, each with Live, Core and tier label — her bond with the Player, each lane, Sharing and her style (hidden / public) — plus a Boundaries line and button. Its content: her level and lead man **only for what is discovered**, otherwise the last warning or excuse line; each lane as a bar with a Core mark (Strangers, regulars by name); her Sharing bar; the warned event with Intervene / Peek buttons; after a Peek, the scene line and the spot's image frame; Confrontation cards; a Boundaries button opening the grid; at Corrupted, a Let her go button with a confirm dialog, and a "let go" label afterwards.
- **Week report:** warnings, excuses, discovered events and tier-up lines grouped under the NPC, P7-D letter style. A tier-up line is written in her voice, short and non-graphic (TRIAL text in data).
- **Build menu:** the Brothel. **Date:** the Brothel as a venue.
- The E09 focus-ring audit covers the new buttons at 1280 and 1600 px.

### 13.1 Body history tab (owner decision 16)
A new tab on the NPC sheet, **Body history**, replacing the per-part sex counters now on the History tab (the 18+ tab keeps Lust, Arousal, Beauty).
- **Grid:** one card per body part, the five parts Haven already uses (Hand, Mouth, Breast, Vagina, Ass). Each card: an image slot, the part name, her Sex-exp tier for that part (Novice, Professional, Expert, as today), the total recorded count, and "Open details".
- **Details page:** "Back to grid", previous/next part buttons, the image slot, and one row per act for that part: the act name, its count, and the partners recorded ("You", each regular by name, "Strangers"), or "No recorded partners".
- **Parts and acts come from data, not code:** the part list and each part's acts are entries in the data file, and the record is keyed by their ids, so later parts (the owner named armpit and foot, decision 17) are a data addition plus their image slots, with no save shape change. P7-E ships only the five parts below.
- **Acts per part (TRIAL list in data, labels short and clinical):** Hand — Handjob; Mouth — Kissing, Oral, Swallow; Breast — Groped, Breast play; Vagina — Groped, Fingering, Sex, Creampie; Ass — Groped, Anal. "Groped" is what harassment events record (§7.1): the part touched is drawn by seed from Breast, Vagina, Ass and Mouth (a forced kiss counts as Kissing).
- **Images:** empty frames in P7-E. Claude does not draw; the art step (P7-ART) fills them. The page must read well with no image.
- Player intimacy actions (P7-C) and NTR encounters both write to this record; Sex-exp gains stay as today.

- **How it happened (owner decision 22):** each part's details page shows a segmented bar with counts above the act rows: **Together** (with the Player), **Cheating** (an unapproved event), **Shared** (an event the Boundaries grid allowed). Every act recorded on a part adds 1 to exactly one of the three. The "Earlier" rows count as Together for the Player and Cheating for outsiders.

## 14. Data, save and checks

- **New per-NPC state:** `ntr: { lanes: [{ manId: 'strangers' | regular id, live, core }], regulars: [{ id, name, class }], sharing: { live, core }, pleas, planned: { kind, laneId, venue } | null, choice: 'intervene' | 'peek' | null, caught: 0–3, lastView: view id | null, confrontations: [{ id, laneId, kind, week }], letGo: boolean, boundaries: { [laneId]: { harassment: boolean, encounter: boolean } } }`. Confrontation cards are capped at 5 per NPC (oldest dropped). About 300 bytes per NPC; 100 NPCs stay far inside the 1 MiB cap.
- **Body record per NPC:** `body: { [part]: { acts: { [act]: { [partnerKey]: count } }, how: { together, cheating, shared } } }`, partner keys `player`, `strangers` and regular ids; zero entries are not stored. Old per-part counters migrate into a single row per part labelled "Earlier" with partners "You" and "Strangers", so no history is lost. About 300 bytes per NPC at most.
- One save version bump in E1, with a migration: empty lanes, no regulars, Sharing 0, nothing planned, all cells Not allowed, `letGo` false.
- **Data file** `npc-ntr.json` with validator (DATA-01 pattern): every TRIAL value above, venue and class weights, regular names, warning, excuse and tier-up texts.
- **Invariants:** Live ≥ Core; all values in [0, 100]; at most 3 regulars and 4 lanes; a planned event only for a gated NPC; a Mansion NPC has no planned event and no new Live gain; confrontations only for unapproved discovered events and never while `letGo`; `letGo` only at Corrupted or above Core 75 at the time it was set.
- **A1 guard bot:** gains the new commands and invariants; the 500-seed run reports, per seed, how many NPCs reach each tier by week 40 (report only).

## 15. Delivery (4 PRs, the P7-D pattern)

| PR | Content |
|---|---|
| **E1** | state, save bump and migration (including the body record and the old counters), data file and validator, invariants, `caught` field; no behaviour change |
| **E2** | End Week: gate, lanes, Live/Core, regulars, event planning and warnings, outcomes, tier behaviour, style, gossip |
| **E3** | Player commands: Intervene, Peek, Confrontation answers, Let her go, Boundaries grid, Sharing; the Brothel unlock and ruleset bump |
| **E4** | UI: sheet block and buttons, boundaries grid, Body history tab, report lines, build menu, date venue |

## 16. Risks

- **Size:** this is larger than v0.1 (four lanes, a grid, three choices). Mitigation: E2 can split into E2a (lanes, events, outcomes) and E2b (tier behaviour, style, gossip) if Step 0 shows it is too big.
- **Balance:** event chances and the Core share decide whether the route is common or rare. The A1 bot's tier counts per 500 seeds are the check; every value is TRIAL in data.
- **Readability:** four bars per NPC can overwhelm; the sheet shows lanes only once something is discovered.
- **Text tone:** every warning, excuse and tier-up line is reviewed for non-graphic wording.

## 17. Calls made by Claude (check while reading)

1. Bond gate = mean of affection and attraction ≥ 40, as v0.1.
2. "Slower x2" is kept by halving the event chances against the reference-style pace and doubling the neglect thresholds (4/6/10).
3. At most one planned event per NPC per week; warnings never name the man.
4. Intervene success uses her tier and her trust, because the Player has no skills yet.
5. Venues for "DJ bar": the Tavern at night; no new building.
6. The style score reads her existing preference and flaw (plan Decision 12, approved); no new traits.
7. Confrontation answers are Plead / Allow from now. The earlier "Release her" answer is replaced by Let her go (§9.3), offered only at Corrupted and lasting. After it, Date and Intimacy are closed to her and her bond arc stops; Talk, Praise, Discipline and Order rest stay.
8. Sharing has no gameplay effect in P7-E beyond the report.
9. Corrupted's weekly affection and respect losses stop at the bond gate, so the final level lasts (decision 11).
10. Confrontation cards capped at 5 per NPC.
11. Body history keeps Haven's five parts (not four) and the act list above; a regular who is later replaced keeps his name in her record.
12. Old per-part counters become an "Earlier" row instead of being guessed into acts.
13. The difficulty knobs in the owner's screenshot (NTR gain, Core pressure, recovery speed) are a new idea and go to the back of the queue, not into P7-E.
14. Peek values (TRIAL): Player Arousal +15, catch 15 %, cover +10 or style +10 per catch, at most 3 catches; one hiding spot per venue; the Activity tab in the owner's screenshots (who was involved, how it happened, body mix) is a new idea and goes to the back of the queue.

## 18. Open questions for the owner (G1)

None beyond approving the spec and the calls in §17.

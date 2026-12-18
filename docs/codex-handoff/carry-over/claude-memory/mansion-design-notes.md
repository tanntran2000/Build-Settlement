---
name: mansion-design-notes
description: "Tân 2026-11-11 design input for the Player's Mansion (staff roles Maid/Guard/Accountant/Fucktoy→Concubine→Wife, comfort, health regen, assassination guard) plus Player health rules from P6 brainstorming"
metadata:
  node_type: memory
  type: project
  originSessionId: e7d04773-dfa7-4a71-9bc5-09bb6a13d94b
  modified: 2026-11-11T14:25:18.634Z
---

Design input Tân gave on 2026-11-11 while brainstorming P6-A Items. It is not a spec yet. Write it as mechanics only, with every character 18+ and nothing graphic.

## Player health (planned for P6-A)

Tân, verbatim: "Health: hết máu = game over. Máu của Player đc tính 100%, cơ chế bảo toàn và phục hồi (regen) theo hình thức passive cơ bản 1% mỗi tuần, hospital sẽ cộng thêm 1% nữa và có NPC phục vụ và giải tỏa (giống cocubine trong free cities) sẽ cộng thêm 1% nữa. Các item phục hồi như heal potion I - II - III sẽ cộng thẳng 5% - 10% - 15% vào máu. Các equipment sẽ cộng thêm từ (1% - 5%) máu".

**Rules:**
- 0 health means game over. That is a change: the current code floors wound damage at 1 health.
- Passive regen is +1 per week. An operating Hospital adds +1. A Concubine adds +1, from the Mansion.
- Heal Potion I/II/III restores +5/+10/+15 instantly.
- Equipment adds +1 to +5. Claude proposed reading this as extra weekly regen; Tân has not confirmed.
- Health is capped at 100.

## Mansion (Tân, verbatim, abridged)

"Player sẽ sống trong 1 mainson (1 Building cơ bản khi bắt đầu vào game sẽ có sẵn, sẽ có upkeep như những building khác) và sẽ có cơ chế upgrade để mở rộng. Về cơ bản ban đầu sẽ có 10 slot và upgrade đc thêm 2 lần nữa, mỗi lần cộng thêm 10slot tối đa 30 slot".

**The building:**
- It exists from New Game and has weekly upkeep like any other building.
- It has 10 staff slots, and each of 2 upgrades adds 10, for a maximum of 30.

**Staff:**
- **Who fills the slots (Q1):** every slot is filled only by **named NPCs**, assigned by role. There are no resident workers in the Mansion.
- **Role limits (Q3):** Maid, Guard and Fucktoy have no per-role cap. The Player assigns NPCs to roles freely within the slot total.

**Roles:**
- **Maid:** provides Comfort, which grows with the number of people in the Mansion.
  - If Comfort is short, Mansion upkeep is multiplied by 1.5 and the Player's stress changes. Tân wrote "giảm" (falls); this is probably a slip for "rises" and still needs confirming. The stress mechanic itself is to be discussed later.
  - **Head Maid:** one NPC the Player picks, giving bonus Comfort.
- **Guard:** lowers the success chance of assassination events against the Player.
  - **Captain:** one NPC, giving a bonus to that reduction.
- **Accountant:** exactly one slot. Lowers Mansion upkeep and gives the Player Authority.
- **Fucktoy:** lowers the Player's stress and arousal.
  - **Concubine:** a Fucktoy can be promoted, up to **4**. A Concubine lowers stress further and adds a little Authority. Per the health rule above, a Concubine also gives +1 regen.
- **Wife:**
  - **How she is unlocked:** a Concubine who reaches a set fame/renown and "sexexp" level can be married by the Player.
  - **Bonuses:** only one slot. She boosts the Mansion stats like the special roles do, except the Accountant's.
  - **Death save:** when an assassination would kill the Player, the Wife takes the death and **dies permanently (Q2)**, and the Player gains +20 health immediately.

## Fit with the code (Claude, 2026-11-11)

- **Buildings:** the existing upkeep and upgrade model fits.
- **Assassination:** the existing rule is Crime ≥ 90 and Security < 30, then 50% fatal and otherwise a wound. Guards lower that 50%.
- **Authority:** has a formula that new terms can be added to.
- **Missing pieces:** Comfort, the Player stress mechanic, arousal, sexexp, renown and NPC acquisition (P7: no starter NPCs, all NPCs bought) do not exist yet.

**Scope (Tân OK, 2026-11-11, "ok sau P7"):** the Mansion is its own sub-project after P7. P6-A keeps only health regen, Heal Potions, equipment, and a reserved hook for the Concubine regen.

**Comfort fix (Tân):** "Comfort không đủ thì stress của Player tăng là đúng ý của tôi". When Comfort is short, the Player's stress **rises**.

## Player stress (Tân, 2026-11-11, verbatim)

"Stress tăng khi không đủ fucktoy có trong mainson. Nhưng ko đc vượt quá con số 10 fucktoy. Khi đạt đủ 10 slot fucktoy thì Player sẽ ngưng tăng chỉ số stress. Nếu nhiều hơn 10 fucktoy sẽ có bonus về authority. Chỉ số stress càng cao thì authority giảm … Ngoài ra tỉ lệ security trong city cũng giảm".

**Rules:**
- Stress rises while the Mansion has fewer than 10 Fucktoys.
- With 10 Fucktoys, stress stops rising.
- More than 10 Fucktoys gives an Authority bonus.
- Higher stress lowers **Authority** (bad decisions anger residents) and **Security** (poor troop training).
- The Player character already has an unused `emotions.stress` field (0–100).

**Decided (Tân, 2026-11-11):**
1. **Weekly rise scales with the shortfall** below 10 Fucktoys. A Concubine counts as 2 and the Wife as 3. Verbatim: "hợp lý tôi đồng ý cách này".
2. **Weekly fall scales with the number of Fucktoys** in the Mansion. Side sources also count: Tavern, items or drugs, high Comfort. Verbatim: "Stress giảm số fucktoy có trong mainson. Vài nguồn phụ bạn nói có thể tính vào".
3. **No penalty below 40.** From 40 and up, the Authority and Security penalty grows. Claude proposed a maximum of about −10 each at stress 100; this is still a draft. Verbatim: "dưới 40 thì không phạt bắt đầu từ 40% trở lên bắt đầu phạt".
4. **The Light route has its own relief:** a high-relationship Concubine or Wife, and the Tavern. Verbatim: "ok tôi đồng ý".

Stress mechanics switch on with the Mansion sub-project. Before that, the Player's stress is not penalised.

## Player Lust and Arousal (Tân, 2026-11-11, summary of verbatim input)

Mechanics only, with no graphic description in specs or UI text.

**Lust:**
- It rises with the Player's 18+ actions with NPCs: slowly per action, but faster when the actions are frequent.
- Actions come in two families:
  - **wholesome:** training together, a restaurant meal, giving a gift. These raise affection between the NPC and the Player.
  - **18+:** these raise Lust for both the NPC and the Player.
- **Lust sets the minimum Fucktoy count** needed to be satisfied. Every 10% of Lust adds to the requirement; the example is "Lust 30% needs at least 4 Fucktoys", rising up to 10.
- Higher Lust makes Arousal rise faster.

**Arousal (the Player's sexual need):**
- It rises "+5% per day" up to 100. The game runs in weeks, so this needs converting.
- The higher it is, the more stress it adds, up to +10 stress per week.
- **A date (wholesome)** adds 1–5 Arousal. More with a high-corruption NPC (Mind Dark) or a high-beauty NPC. At most +20 per date.
- **Masturbate** lowers Arousal by up to 40%, with diminishing returns. At most 3 in a row; after that it gives no satisfaction and no reduction. A sex action resets the counter.
- **Sex actions** lower Arousal.
- **Relationship gates actions:** with low affection only basic actions are available; more intimate actions unlock as the relationship rises.

**Fit with the code (Claude):**
- The NPC→Player `Relationship8D` exists (trust, affection, attraction, respect, fear, resentment, dependency, familiarity) but is unused. It is a natural gate.
- The Tavern exists.
- Gifts could use P6 items.
- The Player action budget (5/week, max 12) comes from [[npc-p7-design-notes]].
- The Player has no Lust or Arousal field yet, and NPC beauty does not exist.
- Days do not exist; the game runs in weeks.

**Decided (Tân, 2026-11-11):**
1. **Lust → minimum Fucktoys** = floor(Lust/10) + 1, capped at 10: 0–9 → 1, 30–39 → 4, 90–100 → 10. The stress shortfall is measured against **this** requirement, not a fixed 10. Verbatim: "đúng rồi".
2. **Date Arousal:** a base of +1 to +5, scaled by NPC Mind Dark and beauty, capped at +20 per date. Verbatim: "hợp lý rồi".
3. **Sex-action relief:**
   - basic actions, available while the relationship is low: −7 to −10% Arousal;
   - intimate actions unlocked by a close relationship: deeper, up to −70%.
4. **Masturbate costs 1 Player action.**

**Time rule (Tân):** "vì game ko có ngày nên mọi thông tin ngày nên quy về tuần". Every per-day value converts to per-week. Arousal +5%/day becomes about **+35/week**, plus a Lust term.

**Scope:** P7 / Mansion, not P6-A.

Related: [[npc-p7-design-notes]], [[haven-product-vision]], [[pc-first-mobile-later]], [[household-management-study-lessons]] (title influence, household climate, prestige needs staff).

## Mansion rooms (Tân, 2026-11-28)

Tân's input was "Trong manson có tổng cộng 8 loại phòng đặc thù. Nếu Player assign NPC đúng job vào đúng phòng sẽ đc bonus". Mansion NPCs count toward the 100 NPC cap (`npcCap`). The rooms do not raise it.

**Approved, verbatim "Duyệt hết":** Claude's English names and 6 fixes.

**Names:**
- Master Suite (Player; Fucktoy/Concubine/Wife; the Wife sleeps with the Player for a bonus)
- Maids' Quarters (contains the Head Maid's Room)
- Guard Quarters (contains the Captain's Room)
- Training Yard (any NPC the Player picks, and the Player)
- Vault (Player Money; not "Treasury", which means city Gold)
- Bedrooms (any NPC; furniture adds bonus)
- Dungeon (violent 18+ acts; mechanics only)
- Throne Room (events and reports; upgrades add Authority)

**Fixes:**
1. Residence rooms take beds from the 10/20/30 total; function rooms (Training Yard, Vault, Dungeon, Throne Room) take none.
2. The Accountant works in the Vault: lowers upkeep and raises the Money safe amount (Money spec §6.6 hook).
3. The Wife and up to 4 Concubines sleep in the Master Suite. Fucktoys live in Bedrooms but count as serving the Master Suite, or the Suite grows with upgrades.
4. Training Yard: a Hall NPC who trains leaves her city post that week; Player training costs 1 of the 5 weekly actions.
5. The Throne Room is the in-world frame of the existing Report/event tab, not a new screen; upgrades raise Authority.
6. Dungeon lowers Player stress and Arousal and raises NPC obedience, at the cost of NPC fear and resentment and Mind toward Dark.

**Scope:** one design covering rooms and roles together.

**Next:** Tân describes room upgrades and furniture.

## Room upgrades and furniture draft (2026-11-28)

**Draft sent by Claude:**
- Rooms have 3 levels.
- Furniture is bought with Money, at most 1 of each per room. It gives ×1.5 in the right room and a bonus on a hobby match.
- Bedroom 1→4 beds; Quarters hold 10 in bunks.

**Tân's edits ("Sửa vài chỗ"):**
1. "Các phòng nâng cấp trong manson chỉ chứa tối đa 30 NPC nhưng có thể sắp xếp để NPC ở riêng hoặc ở chung. Khi max 30NPC thì dù có xây thêm room cũng ko add vô đc".
2. "Nên thiết kế manson theo hướng dễ phát triển và mở rộng trong tương lai". Plan: data-driven room and furniture catalogs.
3. "Việc tạo save mới có ảnh hưởng tới Gameplay ... Nếu có thì hãy hạn chế".
   - Fact: there is no save migration today; every ruleset bump (now tile-society-14) makes old saves unplayable.
   - Proposal: one bump for the whole Mansion project, plus the first v14→v15 upgrade.

## Design v0.1 committed (2026-11-28)

- **Owner choices:** "Chọn A1 + S1" (Mansion level keeps 10/20/30; one ruleset bump to tile-society-15 plus the first v14→v15 save upgrade) and "Ân hạn 8 tuần" (Player stress/Arousal pressure starts after 8 weeks, also counted from the upgrade).
- **Spec:** docs/superpowers/specs/2026-11-28-mansion-rooms-design.md on branch docs/mansion-design at e7b429b (base main 8d37d16).
- **Proposed split:**
  - R1 rooms + save upgrade
  - R2 staff roles
  - R3 Player needs + intimate roles
  - R4 furniture + Training Yard
- **Builder check:** done; 6 of its questions settled as Claude calls (§14 items 8–11).
- **Next:** owner G1 approval, then the plan.

2026-11-28 Tân "Duyệt G1" → spec status commit e18e7ac. Plan docs/superpowers/plans/2026-11-28-mansion-rooms.md at b6797f7 (docs/mansion-design): R1 rooms+v15+upgrade, R2 staff roles+calibration+perf, R3 needs+Wife save, R4 furniture+training. Awaiting owner plan approval, then Builder R1 Step 0 (NEW T3 thread, sol xhigh).
2026-11-28 Tân "Duyệt, giao R1" → plan approval commit 150131e. R1 Builder NEW thread mcp:5934f9e4-9a70-4589-a5f5-6a5b67f931fa (sol xhigh verified), worktree qa-g6-closeout-01 detached 8d37d16, drafts C:/Users/Admin/.t3/local-drafts/mansion-r1/ (binding plan ff267e50…, spec b9c9cdd8…). Step 0 HOLD expected at STEP0-HOLD.md.
2026-11-28 R1 Step 0 HOLD (7 decisions). Tân "Duyệt 1A 2A 4B 5A" (4B = Single Bed uses no furniture slot, up to 3 per Bedroom; 2A = title-screen import uses OLD/DAMAGED mapping; 5A = Mansion recruit auto-placed in first free non-Suite room). Orchestrator accepted 3A/6A/7A. Plan correction 1 at 257c48e (binding 3f405eba…). step0-answer.md sent; Builder proceeds R1.1–R1.5 on feat/mansion-rooms, push only.
2026-11-28 R1.1 HOLD (4 npc-generator hash pins) → Tân "Duyệt A"; correction 2 at 7d02236 (binding aa229075…); answer sent, Builder continues R1.
2026-11-28 R1.1 21ebd56, R1.2 42ee9cf committed. R1.3 HOLD (craft-week hashes) → Tân "Duyệt A + luật": correction 3 a512455 (binding 9445ccc4…) = standing rule: hash literals changed only by v15 fields with a projection proof need no new HOLD in R1; answer sent.
2026-11-28 R1 pushed feat/mansion-rooms d306f68 (tree 3b69492a), Builder gates 1-7 pass (3,479 unit, 154 arch), smoke 439/439. Astra R1 thread mcp:98be5e79-ee6d-417f-a048-344aab2f88d7 (astra high verified, settings restored). Next: Astra verdict, then Claude tester run, PR, evidence docs/verification/mansion-pr<N>/.
2026-11-28 Astra R1 r1 FAIL at d306f68 (1 P1 v14 Continue no-IndexedDB lost save, 7 P2, 2 P3). Tân "Duyệt sửa cả 10" → correction 4 8e4dbbc (binding 39ed9147…; item 7 changes Decision 1: ids from catalog). Fix brief sent to Builder mcp:5934f9e4.
2026-11-28 R1 fixes pushed b3d1278 (tree f3417d01; d927b16, b163990, 046633d, b3d1278), Builder gates pass 3,494 unit, smoke 442/442; evidence delivery/fix-r1/. Astra round 2 sent in mcp:98be5e79.
2026-11-28 Astra R1 r2 FAIL at b3d1278 (P1 R2-01 damaged v14 slot overwritten by migrateSlot when meta row missing; P2 Main menu volatile save, bed fitRooms, substring toThrow). Tân "Duyệt sửa vòng 2" → correction 5 a32b543 (binding bcbbf13e…); LAST fix round before §4 HOLD. Brief sent to Builder.
2026-11-28 R1 fix r2 pushed b636564 (tree 94f60e00), 3,498 unit, smoke 446/446, evidence delivery/fix-r2/ (94 sums OK). Astra r3 FAIL: P2 carried (injected store without validation callback can write migration marker; memory-store.ts:22, indexeddb-store.ts:40, character-life-session.ts:122), P3 new (title shows "No local checkpoint" + damaged alert; CharacterLifeApp.svelte:27). §4 HOLD to Tân.
2026-11-28 Tân "Sửa thêm 1 vòng nhỏ" (exception to §4, 2 items only) → correction 6 624c8da (binding 5ae1eeed…). Fix r3 brief sent to Builder mcp:5934f9e4; evidence to delivery/fix-r3/.
2026-11-28 fix r3 02246aa (tree 7d6ba6d5) Astra r4 PASS 0 findings. Claude gates 154/3,501, smoke 450/450 (09:18-10:01Z). PR #110 opened; evidence docs/verification/mansion-r1-pr110 at ba43385 on docs/mansion-design (215 sums, 74 local-only). G5 sent to dot mcp:f972da44. Note: git archive with autocrlf=true converts to CRLF; verify with -c core.autocrlf=false.
- 2026-11-28: R1 COMPLETE. PR #110 merged 10:38Z as main 13cf5b1 (tree 7d6ba6d = head 02246aa), main CI 46136151320 green (3,501 unit, 450 smoke, audit 0). G6 tracker 5bf057e on docs/codex-orchestrator-handoff. Next: R2 (needs owner go); furniture price calibration before R4.
- 2026-11-28: Tân "Giao R2 Step 0". New Builder thread mcp:c544949a (Sol 6.2 xhigh priority verified), worktree qa-g6-closeout-01 detached at main 13cf5b1, brief .t3/local-drafts/mansion-r2/brief-step0.md, HOLD file STEP0-HOLD.md there.
- 2026-11-28: R2 Step 0 HOLD (5 decisions) → Tân chose all A: "Luôn hiện (Recommended)"; "Giữ giảm Combat (Recommended)"; "Phòng tự tác dụng (Recommended)"; "Gỡ ngay (Recommended)"; "Đo đủ 8 vai trò (Recommended)". Plan correction 7 at 00df6a7 (binding copy SHA 8ab7b6da…). Builder told to implement R2.1–R2.5 on feat/mansion-roles from 13cf5b1, push, no PR.

- 2026-11-28: R2 head a601047 (tree d43f08f); Claude tester gates 1–7 + CI=1 smoke 452/452 (38.2 min) PASS. Astra r1 (mcp:22f00934, high) FAIL 0/0/4 P2/2 P3: F1 Guard float rounding, F2 pending renewal keeps Captain seat, F3 Normal p95 perf unresolved, F4 per-room upkeep missing, F5 keyboard e2e, F6 5% levy pace evidence. Tân "Duyệt sửa cả 6" → correction 8 commit 348e31b (plan SHA 29aaa096…), fix brief mansion-r2/astra-r1-fix-brief.md sent to Builder mcp:c544949a (xhigh verified). This is R2 fix round 1 of 2 (§4).
- 2026-11-28: R2 fix r1 head bded79d (local, 3 commits) closed F1/F2/F4/F5/F6 focused; F3 HOLD: paired End Week +1.46/+1.75 ms median (Normal/Easy), slices outside runMansionWeek ~0.07 ms. Tân "Đo nguyên nhân trước" → correction 9 12e8de8 (profile first; R2 overhead → fix; gameplay work → accept into R-026; else HOLD). Uses R2 fix round 2 of 2. Brief mansion-r2/f3-hold-answer.md.
- 2026-11-28: correction 9 profile at bded79d: identical work (116 clones, 400 NPC rows), Mansion own work ~0.05–0.1 ms, residual in shared clone/validation flips sign. Tân "Chấp nhận, đi tiếp" → correction 10 25aadfe (accept shift into R-026, stays open). Builder sent to run gates+smoke+push at bded79d (c9-hold-answer.md).
- 2026-11-28/29: R2 bded79d (tree 1b9a6b1) Claude gates+smoke 452/452 (16:25–17:08Z); Astra r2 mcp:16ddc9f8 PASS 0 findings. PR #111 opened (feat/mansion-roles → main, base 13cf5b1). Evidence docs/verification/mansion-r2-pr111/ commit 43d8dd6 on docs/mansion-design (176 files + manifest; 148 local-only incl. 128 cpuprofiles). G5 sent to dot thread mcp:f972da44 (g5-to-dot.md). Next: dot merge → G6 tracker entry on docs/codex-orchestrator-handoff; then R3 Step 0.
- 2026-11-29: R2 COMPLETE. #111 merged 2026-11-28T17:44:38Z (account tanntran2000; Tân "Dot đã merg và xanh"), main ac47c9c, tree 1b9a6b1 = head tree; main CI 46172103364 SUCCESS (3,554 unit, 452 smoke). G6 tracker b711664 on docs/codex-orchestrator-handoff. Later PRs measure perf against ac47c9c. Next: R3 Step 0 (Player needs, intimate roles) only when Tân says; furniture price calibration before R4.
- 2026-11-29: R3 Step 0 HOLD (mcp:8f8eb18b) 7 decisions (Steward Needs row reserved, Suite incumbent keeps bed on contract end, stress penalty from opening stress, Dungeon → intimate roles only, Wife-save died fallback for imports, 12 byte changes + 60-week golden second review, Bad route first-unpaid). Tân "Duyệt cả 7 theo A" → correction 11 5add92f. Builder sent step0-answer.md, branch feat/mansion-needs from ac47c9c.
- 2026-11-29: R3 local head 0a1b254 (3 commits), calibration 18/18 after 2 retunes (Concubine stress 5, Arousal 65). Golden HOLD: penalty subtracted after drift (drift 5/3) drove Authority 48→0, Security 15→0. Tân "B: lệch mục tiêu" → correction 12 ea9582c: penalty offsets the drift target; recalibrate ≤2 rounds; new golden HOLD incl. mansion-view.test.ts:30 line (not yet approved). Sent golden-hold-answer.md.
- 2026-11-29: correction 12 done local 5c517bd (target offset, Concubine Arousal relief 29, 18/18 + 6/6). Golden Security 5 / Authority 36 / Crime 3, Gold ≈ −4%. Tân "Duyệt cả hai" (golden 2c328369… + mansion-view.test.ts:30 line) → correction 13 86bd6c1. Builder sent golden2-answer.md for R3.4.
- 2026-11-29: R3.4 head a47773e (golden + UI line, 3,602 unit). Paired perf FAIL vs ac47c9c: Normal +0.7649 ms median / +4.83 p95, Easy +0.44 median; isolated runMansionWeek 0.0046 ms PASS. Tân "Đo nguyên nhân trước" → correction 14 fb57e14 (CPU profile; R3 overhead → fix; gameplay/shared code → HOLD for owner, nothing pre-accepted). Sent to Builder; R3 perf round 1 of 2.
- 2026-11-29: correction 14 profile HOLD (round 1/2): same work on base/head; R3 own work mansionTerms +0.02, runMansionWeek +0.01 ms; biggest shifts shared isWorldNpcList/structuredClone, sign flips Normal vs Easy; profiled run head faster than base; Normal p95 +4.83 unattributed. Waiting Tân decision.
- 2026-11-29: Tân "Chấp nhận, đi tiếp" → correction 15 cce8176 (accept R3 shift, R-026 open, R4 measures vs R3 merged head). Builder sent perf-accept-answer.md: gates 1–7 + CI=1 smoke + push at a47773e. Next: Claude tester gates, Astra r1, evidence, PR, G5 dot.
- 2026-11-29: Builder pushed feat/mansion-needs a47773e (154 arch, 3,602 unit, 456 smoke). Claude tester gates+smoke started 07:20Z (claude-tester/); Astra r1 thread mcp:cadcd25e-3cf1-4cf0-835e-8ceb48253e36 (verified astra/high, settings restored).
- 2026-11-29: Astra r1 FAIL at a47773e: F1 P2 renewed Suite resident lifelong accept → EXECUTION_ERROR (invariants.ts:69); F2 P2 codec accepts 2 Wife deaths/week (acquisition-replay.ts:136); F3 P2 Planning forecast ignores stress offset (society-view.ts:154); F4 P3 missing dispatch-level tests. Calibration, bytes, perf evidence OK. Waiting Tân.
- 2026-11-29: Tân "Duyệt sửa cả 4" → correction 16 967dc14 (F1–F4, RED first, perf re-run only if End Week work changes). Claude tester smoke at a47773e stopped (gates 1–7 passed), orphans killed. Fix brief astra-r1-fix-brief.md sent to Builder; review fix round 1 of 2.
- 2026-11-29: fix r1 eda80e7 (tree 1adada14…, local, not pushed): F1–F4 fixed, 59 focused unit, 5/5 F4 mutations. F2 touches Wife-save roster proof so paired perf re-run: Normal +0.5700 median (limit 0.0007), Easy +0.2304 median, Easy p95 +6.02; isolated 0.0046/0.0041 PASS; benchmark output digests same as C13. HOLD → waiting Tân.
- 2026-11-29: Tân "Chấp nhận, đi tiếp" → correction 17 9533d96 (accept fix r1 perf on C15 terms). Builder sent fix-r1-perf-accept.md: gates+smoke+push at eda80e7. Next: Claude tester, Astra r2 (new thread, model swap).
- 2026-11-29: Builder pushed eda80e7 (154 arch, 3,614 unit/169 files, 459 smoke). Claude tester started 08:43Z; Astra r2 thread mcp:ef4f71fd-3a84-4541-9e37-8d2f9a1e9903 (verified, settings restored).
- 2026-11-29: Astra r2 FAIL at eda80e7: F1/F2/F4 closed; F3 open — society-view.ts:159 returns original city at p=0 (orderFacts without law terms), so with Curfew Planning Security 10 at stress 45 then 19 at 46, End Week 20→19. Zero-penalty underestimate pre-existing. Claude tester gates 1–7 PASS at eda80e7, smoke running. Waiting Tân: A = forecast uses weekly inputs incl. laws at all stress (Planning=End Week), B = forecast − p only.
- 2026-11-29: Tân "Sửa theo A" → correction 18 90b9d6b (Planning forecast uses End Week weekly inputs incl. laws at every stress; law saves now show true target; seed-42 + city-only controls kept; report-only check of city-only forecast for risk register). Claude smoke at eda80e7 stopped (gates 1–7 PASS; post-abort x are artifacts). Builder fix r2 = last round.
- 2026-11-29: fix r2 pushed 2387124 (tree 2809ad0e…, 154 arch, 3,618 unit, 459 smoke). City-only forecast has same pre-existing law omission → R-032 on docs/playtest-risk-register 2ddda1a (+ R-026 Mansion addendum). Claude tester started 09:50Z; Astra r3 mcp:2f4ddbcd-3b38-4013-82ba-aa966cf835e1.
- 2026-11-29: Astra r3 PASS at 2387124 (0 findings, 202 Curfew cases). PR #112 opened (feat/mansion-needs → main), bound. Evidence staging in scratchpad/r3pr (stage.py, owner-approval-record.md) → docs/verification/mansion-r3-pr112/ after Claude smoke finishes.
- 2026-11-29: Claude tester 2387124 gates 1–7 + 459/459 smoke (40.7 min). Evidence docs/verification/mansion-r3-pr112/ at 38e24c9 (ec2724d + manifest fix for nested SHA256SUMS; 239/239 OK from git archive). PR body updated. Tân "Smoke xong thì gửi G5 cho dot luôn" → G5 sent to dot thread mcp:f972da44 (g5-to-dot.md). Next: dot verdict → G6 tracker entry on docs/codex-orchestrator-handoff; then R4 (furniture price calibration first).
- 2026-11-29: R3 COMPLETE. PR #112 merged 10:54:15Z (account tanntran2000; Tân "Dot đã merg và xanh"), main 3c956f7 (parents ac47c9c, 2387124), tree 2809ad0 = head tree. Main CI run 46254577308 SUCCESS (3,618 unit / 169 files, 459 smoke). G6 tracker entry b98eaed on docs/codex-orchestrator-handoff. Next: Tân decides furniture price calibration → R4 Step 0 (perf measured against 3c956f7). Later: R-026 perf WP, R-032 fix (back of queue).
- 2026-11-29: R4 values decided. Tân rules: furniture price rises with buff count, max +5, buffs rise evenly (no inflation); room upkeep rises with level but not too hard, scaled by difficulty. Tân "Duyệt cả hai" → plan correction 19 10b0b8d on docs/mansion-design (plan SHA-256 9a9b9648…): 2 Money per buff point (1–5 BP; Single Bed 5 BP, role +10 % = 1 BP), 16-piece table, per-resident/stat furniture cap 5 after fit+hobby, room upkeepMilli [0,200,400] via existing difficulty upkeepBps, R4 calibration Good Normal net ≥ +2 Gold/wk, Good Easy ≥ +6, miss → HOLD. Next: R4 Step 0 only when Tân says to start it.
- 2026-11-29: Tân "Giao R4 Step 0" → worktree qa-g6-closeout-01 detached at 3c956f7, graph rebuilt (260 communities); drafts C:/Users/Admin/.t3/local-drafts/mansion-r4/ (binding-plan-10b0b8d.md 9a9b9648…, spec 150131e, brief-step0.md a49e872e…); NEW Builder thread mcp:4b73fc59-40ef-477d-8c5c-b32fed83280c (sol xhigh verified). Waiting STEP0-HOLD.
- 2026-11-29: first R4 thread mcp:4b73fc59 failed (Codex weekly usage limit, nothing written). Tân "tôi đã reset hạn mức rồi / Đổi Builder thành Sol 6.1 Xhigh fast" → T3 settings model gpt-6.1-sol (xhigh, priority; backup mansion-r4/settings-backup-before-sol61.json); NEW Builder thread mcp:e542f240-b606-4719-90b6-d07235b08d73 (6.1 sol xhigh priority verified), brief brief-step0-sol61.md a003a44f…. Waiting STEP0-HOLD.
- 2026-11-30: R4 Step 0 HOLD (1f104eca…, inventory f692c76c…: 46 existing byte changes, 26 outside-allowlist files, 27 unchanged pins; no ruleset bump). Tân "Duyệt cả 7" (item 4 = Claude version: Mansion/Player training persistent, Hall one week) → correction 20 87d9582 (binding 19efd298…); step0-answer.md 95e603b9… sent to Builder mcp:e542f240; branch feat/mansion-furniture; next R4.1–R4.4, push, no PR.
- 2026-11-30: R4.1 HOLD (fixture: mansion-week.test.ts:280 Gold 2500 short 28 milli at R4 upkeep 2200) → Tân "Duyệt sửa 1 dòng" → correction 21 8cc6f20 (binding 766c0987…): 2500→2600 only; answer r41-hold-answer.md sent to mcp:e542f240.
- 2026-11-30: R4.1 committed 4a02ab3 (3,648 unit). R4.2 HOLD (2 old fixtures training without Yard) → Tân "Duyệt sửa 2 fixture" → correction 22 c463cf6 (binding 2163f861…); answer sent to mcp:e542f240.
- 2026-11-30: R4.2 committed 7042a4f (3,667 unit). R4.3 anti-loop HOLD (new view test setup, Makers busy) → Tân "Cho sửa thêm 1 vòng" → correction 23 6239f7c (binding 10ad2f49…); answer sent.
- 2026-11-30: c23 round fixed setup; remaining fail = planned RED → HOLD (c23 item 2 too strict, Claude wording) → Tân "Cho làm tiếp" → correction 24 e8e3989 (binding 47f202df…). Lesson: in an extra-round correction, separate setup failure from the expected RED.
- 2026-11-30: R4.3 HOLD (keyboard focus select→Move fails 2 runs; bundle 204,592 gzip vs 200 KB, main R3 198.2 KB) → Tân "Duyệt cả hai" → correction 25 3d3ab67 (binding 0f9689ed…): one focus round; bundle accepted for R4 only, R-033 9ea63ea, later code-split WP.
- 2026-11-30: R4.3 committed 6991b2c (keyboard fixed, 3,673 unit); R4.4 d258eb8 calibration 18/18 PASS (Good N +4.41, E +9.86; calibration JSON byte-identical to R3), perf HOLD (isolated runMansionWeek 0.1525 ms vs 0.05; Normal pooled median +0.41) → Tân "Cho tối ưu 1 vòng" → correction 26 30d047a (binding 4b54a422…); answer sent.
- 2026-11-30: c26 candidate tree 1a44a197 (3,680 unit, 2,162 End Week digests = d258eb8). Builder asked commit-before-perf (pinned runner needs clean tree); Claude approved A as sequencing clarification (not plan change), c26-checkpoint-answer.md 95b477d2…; perf re-run running.
- 2026-11-30: c26 checkpoint 9112b09 perf HOLD (isolated 0.0637/0.0656, paired median +0.39/+0.21) → Tân "Chấp nhận, đi tiếp" → correction 27 9f883a2 (binding c1a112c9…); Builder running gates+smoke+push. R-026 R4 addendum c697587 on docs/playtest-risk-register.
- 2026-11-30: Builder pushed feat/mansion-furniture 9112b09 (tree 1a44a197; gates 1–7, 3,680 unit/172, smoke 461/461; calibration 18/18; bundle 205,153 vs main 198,432; delivery 489 files). Claude tester run started 06:52Z (claude-tester/, keep-awake on). Astra r1 NEW thread mcp:ffc11ea6-0322-4a60-b7fd-ec464d73a5f2 (astra high verified; settings restored to 6.1-sol xhigh).
- 2026-11-30: Claude tester at 9112b09: gates 1–7 exit 0 (3,680 unit), smoke 461/461 first run 41.0 min (06:52–07:38Z). Astra r1 (mcp:ffc11ea6, astra-round1.md 82375e75…) FAIL 0/0/5/5: F1 Vault non-Pen furniture buffs Accountant; F2 Mansion panel Comfort uses current Gold not End Week receipt; F3 Hall trainee workshop forecast ignores life.working; F4 Medicine Cabinet healthLine throws on MAX_SAFE Gold; F5 missing browser cases (clear training, 3 beds+2 pieces, held-Money 1-milli); P3 F6 same-room bed move code, F7 Sell enabled on unrepresentable credit, F8 empty furniture still computes, F9 training picker rescans roster, F10 move draft keyed by index. Waiting Tân fix decision.
- 2026-11-30: Tân "Sửa cả 10" → correction 28 baef18a (binding b1624955…; perf rule: at/below c27 accepted values proceed, above → HOLD); astra-r1-fix-brief.md 3ddc6ca5… sent to Builder mcp:e542f240; evidence → delivery/fix-r1/.
- 2026-11-30: fix r1 local 8f0e27e (tree ec67509; 3,688 unit; browser 10/10) perf HOLD (paired +1.1536/+0.4425 > c27; isolated ok) → Tân "Chấp nhận, đi tiếp" → correction 29 41b9267 (binding 9651fdcb…; reword commit subject); sent. R-026 fix r1 addendum 6eba7a2.
- 2026-11-30: Builder pushed 781cff8 (tree ec67509, reworded from 8f0e27e; gates 1–7, 3,688 unit/174, smoke 469/469; bundle 205,659). Claude tester run at 781cff8 started 14:09Z. Astra r2 NEW thread mcp:73a62ed7-b76d-4b8d-bf8a-db1d71a9b497 (astra high verified; settings restored 6.1-sol xhigh); last round before §4 HOLD.
- 2026-11-30: Astra r2 (mcp:73a62ed7, astra-round2.md ffa0d1a3…) FAIL 0/0/1/3: 9 of 10 closed; R2-1 P2 workshop quote pre-wage Gold (End Week pays wages first; return week 2,000 milli quote 1 vs 0); F8 Player path; R2-2 Comfort test never unpaid; R2-3 repeated recipient guard. Claude tester 781cff8 gates 1–7 pass, smoke stopped (superseded, ports freed). Tân "Sửa cả 4" → correction 30 09b1d81 (binding 93e6a801…); astra-r2-fix-brief.md bba2ca5b… sent; fix round 2/2; evidence delivery/fix-r2/.
- 2026-11-30: fix r2 Comfort fixture §4 HOLD (fix-r2/HOLD.md 8ece4585…); asked Astra mcp:73a62ed7 for its exact control (astra-round2-comfort-control.md). Tân "Cho sửa thêm" → correction 31 6dde375; answer to Builder after Astra file arrives.
- 2026-11-30: Astra control astra-round2-comfort-control.md 3edd7823… (house-5 disabled Hall still charges 2,000; 9,999 unpaid / 10,000 paid). fix-r2-comfort-answer.md sent to Builder mcp:e542f240.

- 2026-11-30 fix r2 perf HOLD at local 3953943 (Easy +0.6165/0.0732 over c29) → Tân "Chấp nhận, đi tiếp" → correction 32 fbeadc2 (binding 8d8ae690…), R-026 addendum 8155ba5 (lesson: "at or below last accepted" rule too tight vs noise). Builder released for gates/smoke/bundle/push (fix-r2-perf-accept.md). Next: Claude tester at new head, Astra round 3; r3 FAIL = HOLD (fix rounds used up).
- 2026-11-30 Builder pushed 3953943 (gates 1–7 exit 0, 3698 unit, smoke 469/469, bundle 205,791 B, evidence delivery/fix-r2/final/). Claude tester run started (claude-tester/claude-gates-1-7-and-smoke-3953943.txt). Astra round 3 thread mcp:69f185e5 (brief astra-brief-round3.md; settings restored to 6.1 xhigh).
- 2026-11-30 Astra round 3 FAIL (astra-round3.md f8a25e63…): R2-1/F8/R2-2/R2-3 closed, F1–F10 hold; NEW R3-1 P2 = WorkshopPanel throws on render when imported servant unpaidWeeks=MAX_SAFE_INTEGER and Gold 1 milli short of wage (payNpcWages in items-view.ts:121 unguarded; End Week returns atomic EXECUTION_ERROR). §4 fix rounds used up → HOLD for Tân. Tester run at 3953943 still running.
- 2026-11-30 Claude tester at 3953943: gates 1–7 exit 0, 3698/3698 unit (176 files), smoke 469/469 (39.7 min); log claude-tester/claude-gates-1-7-and-smoke-3953943.txt. Still HOLD on Astra R3-1 for Tân.
- 2026-11-30 Tân "Sửa thêm 1 vòng" → correction 33 ac29a69 (binding 3c5ce7ec…): one extra fix round R3-1 only (workshopForecast unavailable on projection failure, "Capacity unavailable this week."), no perf re-run; brief astra-r3-fix-brief.md sent to Builder; evidence delivery/fix-r3/. Next: Tester + Astra round 4 (R3-1 + diff only); any FAIL = HOLD.
- 2026-11-30 fix r3 HOLD (delivery/fix-r3/HOLD.md 56b25c45…): row 2 RED reproduced product throw; controls failed on Builder harness bugs (<li> regex ignored Svelte scoped class attrs; queue cap written 3 not 6). Proposal A R3-1-setup-proposal.json (2e6b3930…) 3 test-only lines. Lesson repeated (c23): "setup failure after one attempt → HOLD" wording catches harness bugs; next time allow one harness fix when product RED is reproduced. fix-r3 manifest has CRLF lines → ask LF.
- 2026-12-01 Tân "Duyệt sửa test" → correction 34 1cfa733 (binding 3843b316…): apply 3 test lines, re-RED, continue c33; any further failure = HOLD. Sent fix-r3-setup-answer.md (asks LF manifests).
- 2026-12-01 fix r3 HOLD #2 (HOLD.md 1c6b188d…): RED ok after c34; GREEN row 2 renders unavailable but test expected city-executor error message; shipped Character Life catch message is "The action failed validation; the original session was preserved." (character-life-command.ts:156, verified). Proposal R3-1-atomic-message-proposal.json (513a9124…) 1 test line. Candidate uncommitted: items-view.ts try/catch → undefined, WorkshopPanel shows "Capacity unavailable this week.". Waiting for Tân.
- 2026-12-01 Tân "Duyệt 1 dòng" (declined delegating harness fixes to Claude) → correction 35 f6fdaed (binding 0c93a0ba…); sent fix-r3-message-answer.md.
- 2026-12-01 fix r3 HOLD #3 at gate 3 (HOLD.md d669555a…): local commit e0271d9 tree 39dc4d33 (not pushed); GREEN 3/3, mutation ok, unit 3701/177; typecheck 2 errors crafting-view.test.ts:304-305 forecast possibly undefined (new return type). Proposal R3-1-typecheck-guard-proposal.json (e70b8af4…): 1 guard line in existing test after line 299. Waiting for Tân.
- 2026-12-01 Tân "Dừng, xem lại" on HOLD #3 (guard line). Nothing sent to Builder; e0271d9 stays local. Presented review: 3 HOLDs all test-side; options guard / panel-only wrapper / ship 3953943 with risk.
- 2026-12-01 Tân "Duyệt guard" → correction 36 884027e (binding da8b693c…): 1 guard line in crafting-view.test.ts after 299, commit test(mansion): narrow the workshop parity forecast, gates from 1 + smoke + push. Sent fix-r3-guard-answer.md.
- 2026-12-01 Builder pushed e0271d9 + 0163ec5 (tree d3e9f122…): gates 1–7 exit 0, 3701 unit/177, smoke 469/469 (49.3 min), bundle 205,805 B; evidence delivery/fix-r3/ (final-c36/). Claude tester run started (claude-gates-1-7-and-smoke-0163ec5.txt). Astra round 4 thread mcp:3ae8ba89 (astra-brief-round4.md), settings restored 6.1 xhigh.
- 2026-12-01 Astra round 4 PASS at 0163ec5, 0 findings (astra-round4.md 0c8ed8a9…, thread mcp:3ae8ba89). Main still 3c956f7 (no rebase). Next: tester result → open PR → evidence docs/verification/mansion-r4-pr<N>/ (mirror mansion-r3-pr112 layout; staging pattern b4-tester/stage-evidence.py) → G5 to dot.
- 2026-12-01 Claude tester 0163ec5: gates 1–7 exit 0, 154 arch, 3701/177, smoke 469/469 40.1 min. PR #113 opened + bound; evidence docs/verification/mansion-r4-pr113/ at d9e2b3d on docs/mansion-design (794/794 from git archive with core.autocrlf=false — autocrlf=true makes archive CRLF; patch files with author email kept local-only). PR body updated. G5 draft mansion-r4/g5-to-dot.md waiting on quality-gate run 46563989393 (CI_RESULT placeholder).
- 2026-12-01 PR #113 CI quality-gate FAIL (run 46563989393): smoke 467/469; mansion-furniture.spec.ts:56 (1280+1600) reload right after Save locally, then Continue stays disabled (60 s timeout). Local runs (Builder x3, Claude x3 on Windows) pass. Other specs wait for "Saved in this browser." (character-life.spec.ts:281) before reload → likely race. Artifact playwright-failure 11 MB not downloaded (needs Tân OK). G5 not sent.
- 2026-12-01 Artifact confirmed (Tân "Tải artifact trước"): after reload page shows "No local checkpoint"; trace: reload starts 2.7 ms after Save locally click; saveLocally awaits async saveLocalCharacterLife (TileManagement.svelte:229-236) → test race, product fine. Proposed 1-line fix: wait for Planning checkpoints status "Saved in this browser." (as character-life.spec.ts:281) before reload at mansion-furniture.spec.ts:56. Needs correction 37 + owner OK.
- 2026-12-01 Tân "Duyệt sửa 1 dòng" → correction 37 7ac90cf (binding ce63b7ce…): 1 wait line in mansion-furniture.spec.ts between 55/56, commit test(mansion): wait for the local save before reload; evidence delivery/ci-fix/. Brief ci-smoke-fix-brief.md sent. Then Claude tester + Astra round 5 (diff only) + CI rerun; then refresh evidence folder mansion-r4-pr113 + PR body, G5.
- 2026-12-01 CI-fix HOLD (infrastructure): commit 4f0c393 tree 70adfdb9 LOCAL (not pushed), single spec 10/10, gates 1–7 exit 0 (3701), full smoke NOT started: quiet window CPU mean 50.6%/max 62% (machine busy; "browser" processes). Bundle 205,807 (+2 B build SHA only). Builder rec A: same-head re-run when quiet. Waiting for Tân.
- 2026-12-02 R4 head 11f6813 (merge of main 27ea1c9 after DEPS-01): Claude Tester run 2 gates 1–7 exit 0, smoke 469/469 41.6 min (run 1 cut at 279/469 by a session restart; quiet sampler is claude-tester/quiet-sample.ps1 + quiet-then-run.sh). Required CI quality-gate 46665199919 success. Astra r5 PASS (mcp:3a364749). Evidence refreshed: docs/verification/mansion-r4-pr113/ at 444a420 on docs/mansion-design (943/943 from archive; staging needs the \?\ long-path prefix). PR body updated. G5 sent to dot 2026-12-02 (g5-to-dot-11f6813.md). Next: G6 after merge (tracker on docs/codex-orchestrator-handoff).
- 2026-12-02 R4 COMPLETE: #113 merged 78b6632 (tree de2ba9e = head 11f6813); its main CI 46797513040 failed only at npm audit (minimatch); closed by first green main CI 46874629427 at e2f4b78 (after DEPS-02 #115). G6 tracker 2b41f8a on docs/codex-orchestrator-handoff. Mansion plan R1–R4 done; queued (owner OK each): R-026 perf, R-033 code-split, R-032.

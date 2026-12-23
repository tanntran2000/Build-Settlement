---
name: p7-desc-g0
description: P7-DESC (NPC descriptions, outfits, body condition) G0 brainstorm with Tân, 2026-12-22; frame APPROVED, spec v0.2 and plan APPROVED, D1 Step 0 sent to the Builder
metadata:
  type: project
---
Tân 2026-12-22, verbatim: "về tính năng tiếp theo cần brainstorming với tôi để lên khung ý tưởng trước rồi mới bắt đầu triển khai".

**How to apply:** go through five parts, one question at a time, and play each back: (1) purpose, (2) description sections and tone, (3) outfits, (4) body condition and Hospital, (5) screens. Then one short frame for his approval, then spec, plan, Builder.

What `main` 2d9baa37 already has:
- Appearance: 3 skin tones, 3 hair colours, 2 builds in the generator, so many NPCs read alike. `describeShort` / `describeLong` build text from data.
- Outfits: NPCs wear items (top, bottom, shoes, set), but the description names only the job outfit.
- Beauty: affects the sale price and the looks word only; no effect on dates or intimacy.
- Body record: 5 parts, totals per act, partner and how; nothing per week. No good/bad condition.
- Price: `conditionFactor` is reserved and fixed at 1.
- Hospital: potions and Player regen; no surgery.

Owner direction, Tân 2026-12-22 (all NPCs are adult women; text stays non-graphic):
- **Purpose:** the Player sees at a glance what an NPC has been through. He sent a sample "body status" board: the NPC standing dressed in the middle, dots on body regions, a framed close-up per region. Sample regions: mouth, armpit, hand, leg, chest, belly, buttocks, and genitals shown as a locked book.
- **Screen:** pointing at a region shows only that region's frame, verbatim: "nên trỏ con chuột đến bộ phận nào thì cơ thể đó mới hiện ra".
- **Condition:** little harassment and little use keeps a part fresh; much of it wears the part down, and the picture changes.
- **Recovery:** both ways, verbatim: "tôi nghĩ cả 2". Rest recovers a part slowly; ointments (Drug items) speed it up; heavy use with no rest makes the wear permanent, and then only medicine or surgery restores it.
- **Scent:** fresh parts smell pleasant. High Dark Mind or special items give an arousing pheromone that attracts men. Very frequent use (many partners, much Brothel work) wears parts faster, recovers rarely, and gives a heavy scent. Scent can be improved, and clients differ in the scent they like.

Claude's proposals, not yet confirmed:
- 4 condition levels per part; the 5 recorded parts wear, while armpit, belly and leg only show wounds; bruises and scratches are a separate layer that fades.
- Level 4 for 4 weeks without rest becomes permanent.
- Ointment I/II/III made at the Hospital or Drug Store, like the Heal Potions.
- P7-DESC stores scent and its effect on men already in the game; client tastes and Brothel work wait for P7-F, which adds Brothel posts.
- Frames ship empty; art comes at P7-ART. Claude does not draw nude or sexual images or write prompts for them.

More owner direction, Tân 2026-12-22:
- **Pheromone:** "Cả lợi lẫn hại". It brings risk (more harassment, faster wear, more NTR risk) and benefit (better intimacy with the Player, later Brothel earnings).
- **Outfits, three kinds:**
  - Work: made for one profession and boosts that profession only, verbatim: "Nếu như làm nghề khác với đồ thì sẽ ko đc bonus buff".
  - Casual: for unimportant routine work; easy to find; adds comfort and beauty.
  - Lewd: for work such as the Brothel; strongly attracts men. A Light Mind NPC dislikes it and gets a debuff; a Dark Mind NPC gets the opposite.
- **Exposure:** each outfit has its own level. More exposure means easier work and more harassment.
- **Underwear:** its own layer; each kind gives comfort or desire.
- **Accessories:** adult toys, necklace, ring, perfume and similar items support the NPC.

Facts on `main`: necklace, ring and earrings already exist; clothing gives skill stats for any post, not for one profession; NPCs have no comfort stat (proposal: comfort lowers Stress). Underwear was placed in P6-C on 2026-11-11 ("P6-C with 18+ items (Recommended)").

More owner direction, Tân 2026-12-22 (underwear):
- Underwear has its own slot, apart from the outfit.
- An NPC arrives with a basic set: rags, a plain bra and plain panties.
- No outfit gives the state naked. No bra gives braless, which makes her look more lewd. No panties gives pantieless: uncomfortable, but arousing for an NPC with high Dark Mind.

Claude's proposals, not yet confirmed: two underwear slots (bra, panties); the basic set cannot be sold and comes back by itself when better clothes come off; NPCs in older saves get the basic set on upgrade; basic underwear is part of P7-DESC, while special underwear and adult toys are P6-C, moved to right after P7-DESC.

Owner, Tân 2026-12-22, verbatim: "bộ cơ bản đc quyền tháo ra / Player đc toàn quyền tháo outfit của NPC". So every worn item, the basic set included, can be taken off; she cannot refuse, and only the state effects follow. This replaces Claude's idea that the basic set comes back by itself. The basic set stays with her, so the Player can put it back on at any time. The split between P7-DESC and P6-C was asked twice and not answered; put it in the frame for his approval instead of asking again.

Tone, Tân 2026-12-22: "Gợi hình" (evocative, 1–2 sentences per section; restrained for intimate parts). A five-part frame was shown in chat; he then asked to compare it with what Haven has. Conflicts found on `main` 2d9baa37, with Claude's proposed fixes (not yet confirmed):
1. **Harassment gate.** `onRoute` needs a Retainers' Hall home and bond >= 40, with at most one planned event a week. So lewd clothes, exposure, scent and wear do nothing for Mansion or low-bond NPCs. Fix: a separate everyday harassment for any NPC working a city post outside the Mansion; it affects condition, marks and Stress, and never moves the NTR lanes. P7-E gate stays.
2. **Brothel work** is the main wear source he named, but Brothel posts come with P7-F. Until then only Player intimacy, everyday harassment and NTR events wear parts down.
3. **Price.** `npcValueMilli` sets both buying and selling (sell share 60%). Buying a worn NPC, healing her and selling could pay if the condition factor goes below about 0.6. Fix: a floor above that. Casual outfits must not raise the Beauty used for the sale price, because the clothes come back to the Player.
4. **Clothes** boost one skill for any post today. Work outfits must match the post; the 12 NPC clothing items need re-sorting.
5. **Taking clothes off** needs inventory space (cap 50), and selling an NPC needs storage space (cap 10). The basic set should be a flag on the NPC, outside both.
6. **Force rule (P7-C):** lifelong servants cannot be forced, while the Player may now undress anyone. Fix: allowed, with a larger trust and affection loss for lifelong servants.
7. **No NPC Health** (2026-11-12): bruises and scratches affect looks and Stress only.
8. **Body history tab** (E4b) already has five part cards with image frames. The body map replaces its grid and keeps the details page.
9. **Intimate slots** (nipple, vagina, anus; NPC only) were decided 2026-11-11 for accessories; bra and panties are new, separate slots.
10. **Roadmap:** the fixed order of 2026-12-17 has P6-C after P7-G; moving it needs his explicit OK.

Owner, Tân 2026-12-22, on conflict 1: he chose A, everyday harassment for every NPC who works outside the Mansion (chance from outfit and scent; it wears the body and adds Stress), and added, verbatim: "Nếu như NPC quá Horny và quá lâu ko quan hệ hoặc có sự quan tâm từ Player thì khả năng NPC sẽ tự kiếm đàn ông khác bên ngoài và tự từ từ đi vào NTR. Nhưng với độ thiện cảm cao >80% thì NPC chỉ làm masturbate chứ ko kiếm đàn ông ngoài. Lúc này event ham muốn Player sẽ xuất hiện".

What this changes on `main`:
- P7-E lets only NPCs with bond >= 40 onto the route. A very horny, long-neglected NPC with a lower bond may now enter it too.
- P7-E lets very close NPCs (80+) count as neglected after only 4 weeks. Above 80 affection she now never seeks men; she relieves herself and asks for the Player.
- The request notice exists (P7-C: Arousal >= 80, affection >= 40; ignored or refused = affection -3). So ignoring a woman above 80 lowers her affection until the protection ends. No extra rule is needed.

Claude's proposals, not yet confirmed: Horny = Arousal >= 80; "too long" = 6 weeks without attention; self-relief halves Arousal and causes no wear; harassment can still happen above 80; Mansion stays exempt; five PRs because the scope grew.

**G0 APPROVED 2026-12-22**, Tân verbatim: "Duyệt khung P7-DESC". The proposals above were approved with the frame, and P6-C moves to right after P7-DESC.

Spec v0.1: `docs/superpowers/specs/2026-12-22-p7desc-body-outfits-design.md` on `docs/p7-npc-design`, waiting for his G1 approval. Then the plan, his approval, and only then the Builder. Five PRs. Everyday harassment adds 10 wear and blocks rest that week, because one a week would otherwise never wear a part.

Owner comment on spec v0.1, Tân 2026-12-22, verbatim: "Tự đi tìm đàn ông: Ko cần có cảnh báo nhưng sẽ biểu thị trên lịch sử". Spec v0.2: straying happens in the same End Week with no warning, report line or choice; it shows only in her History and Body details. P7-E events that follow keep their warnings. G1 still open.

**G1 spec APPROVED 2026-12-22**, Tân verbatim: "Duyệt spec v0.2". Plan written: `docs/superpowers/plans/2026-12-22-p7desc-body-outfits.md` on `docs/p7-npc-design`, five PRs D1–D5, waiting for his approval. The plan lists 7 points where it differs from the spec (saved weekly load, one-ointment check, allowed Encounters above 80 affection, counter keys, sale scent, surgery timing, Casual notice). After approval: send D1 Step 0 to T3 on TUF.

**Plan APPROVED 2026-12-22**, Tân verbatim: "Duyệt plan, giao D1" (includes the 7 differences). D1 Step 0 brief: `docs/codex-handoff/carry-over/briefs/p7desc-d1-step0-tuf.md`.

**D1 Step 0 decisions APPROVED 2026-12-22**, Tân verbatim: "Duyệt cả 4 theo A" (plan Correction 1): 95 paths; split into D1a (data) and D1b (state + upgrade); reuse the `p7e-e4b` folder on TUF, delete nothing; contract details, `appearance.outfit` stays `role_default`. D1a brief: `briefs/p7desc-d1a-tuf.md` (RED, GREEN, gates, smoke and push in one turn).

**D1a MERGED 2026-12-22**: PR #152 → `main` `118ab4ff` (TASK-21 FAIL 2 P2, fix-1, TASK-22 PASS; evidence `76a50901`). D1b brief: `briefs/p7desc-d1b-tuf.md` (91 paths, snapshot to push in one turn, branch `feat/p7desc-d1b-condition-state`).

**D1b MERGED 2026-12-22**: PR #153 → `main` `3bd5b84c` (TASK-23 PASS first time; evidence `b2c998e3`). Three HOLDs on the way (unlisted UI pins, script buffer, slow provenance test); each release was trialled in the cloud first.

**New PR D1c**, Tân verbatim: "Thêm PR vóc dáng" and "Duyệt số vóc dáng" (plan Correction 2, `b5529139`): height, weight and measurements follow the build. Branch `feat/p7desc-d1c-figure`, brief `briefs/p7desc-d1c-tuf.md` (`6751e346`, 6 paths, tested patches). Then D2 (first rule-changing PR) to D5.

**Art direction**, Tân 2026-12-22: pictures must match the NPC's skin, hair and figure; one drawn form per shape, recoloured per NPC. Notes: `docs/superpowers/specs/2026-12-22-p7art-direction-notes.md` on `docs/p7-npc-design`.

**D1c MERGED 2026-12-22**: PR #154 → `main` `0f302a91` (TASK-24 FAIL 2 P2, fix-1, TASK-25 PASS; evidence `57f031dc`).

**D2 split APPROVED 2026-12-22**, Tân verbatim: "Ok theo A đi" (plan Correction 3, `995e5622`): D2a (wear, marks, everyday harassment) and D2b (horny rule, straying, balance and speed).

**D2a MERGED 2026-12-22**: PR #155 → `main` `3e628b3e` (TASK-26 PASS first time; evidence `a8d4ac53`). D2b: briefs `briefs/p7desc-d2b-tuf.md` and `briefs/p7desc-d2b-r1-tuf.md` (`0be91bda`), branch `feat/p7desc-d2b-horny-rule`, thread "P7-DESC D2b". Question for him in D5: should Letters show how much Stress a harassment caused?

**D2b MERGED 2026-12-22**: PR #156 → `main` `9b821f2b` (TASK-27 FAIL, fix-1, TASK-28 PASS; evidence `51ba4d6a`; main CI 51098806609 green). D3: brief `briefs/p7desc-d3-tuf.md` (`3288b078`), branch `feat/p7desc-d3`, thread "P7-DESC D3"; tests and product both drafted in the cloud, target tree `8ca5866e`. Exhaustion check: 4.27 points at a new game's Corruption 50 (limit 5), but 5.10 at Corruption 100: tell him with the D3 merge request. Questions for him in D5: show the Stress of a harassment in Letters? A way out of lasting `strayed`?

**D3 MERGED 2026-12-23**: PR #157 → `main` `238da0e7` (TASK-29 FAIL 1 P2, fix-1, TASK-30 PASS; evidence `674df071`; main CI 51228830520 green).

**Lewd sets get beauty 2 / 5 / 10**, Tân 2026-12-23 verbatim: "Tăng đẹp bộ Lewd" (plan Correction 4, `d9f5373d`), shipped with D4. D4: brief `briefs/p7desc-d4-tuf.md` (`b2fedd67`), branch `feat/p7desc-d4`, thread "P7-DESC D4", target tree `d48f51a0`. Next review task: TASK-31. For D5: treatment buttons in the Body tab, the weekly cost beside missing basic pieces, the Casual notice.

**D4 MERGED 2026-12-23**: PR #158 → `main` `89fe94f8` (TASK-31 FAIL, both points withdrawn in TASK-32 PASS; fix-1, TASK-33 PASS; evidence `3e016749`; main CI 51253085111 green). Owner rule in fix-1, plan Correction 6: Hospitals share the Herbs, the one without says "Surgery failed: this Hospital is short of Herbs."

**D5** (last PR of P7-DESC): drafted in the cloud with tests, target tree `a3aa9b3e`. Next review task: TASK-34.

**D5 MERGED 2026-12-23**: PR #159 → `main` `e83a1512` (TASK-34 FAIL, fix-1, TASK-35 FAIL, fix-2, TASK-36 PASS; evidence `439b3fcd`; main CI 51280820578 green). Tân verbatim: "Duyệt thêm 3 file". **P7-DESC IS COMPLETE.** Later, small: care buttons slow with 100 NPCs (check without a copy in `npc-care-command.ts`); one Escape closes the Actions tooltip and the card. Lesson: review the preview of a new screen with the pointer and the keyboard mixed before release. Next: P6-C, design talk with him first. Next free review task: TASK-37.

# Gate lines nguyên văn

Nguồn plan cd98444a466f39e80b8bf7890fdef89119718b5f. Các dòng checkbox giữ nguyên văn, không tự đánh dấu điều còn mở.

### Task G1.1: state, data, upgrade

- [ ] RED: a v23 save with 100 NPCs loads with `camp` = `emptyCamp()` and `raiders` null; a v23 save with an own `camp` is refused and its text stays; an NPC in both lists, three held who have not joined, scouting 4, more soldiers sent than the Barracks has, and a held NPC without a profile are each refused; 30 weeks without anyone in a Retainers' Hall equal `main`.

Evidence: packages/persistence/src/__tests__/camp-state.test.ts (100-NPC v23 upgrade, own camp/raiders, malformed duplicate/profile/three-held/scouting/sent); camp-damage.test.ts; camp-v03.test.ts. 30-week equality: switch-parity.txt (40 seeds each empty/Mansion/Hall). GREEN: final 6857 unit tests and commit b96afaff.

- [ ] GREEN, run, commit.

Evidence: packages/persistence/src/__tests__/camp-state.test.ts (100-NPC v23 upgrade, own camp/raiders, malformed duplicate/profile/three-held/scouting/sent); camp-damage.test.ts; camp-v03.test.ts. 30-week equality: switch-parity.txt (40 seeds each empty/Mansion/Hall). GREEN: final 6857 unit tests and commit b96afaff.

### Task G1.2: she is taken

- [ ] RED: `kidnapPercent(20, 40)` is 4, `(0, 100)` is 1, `(100, 0)` is 10; guarded, moved to the Mansion or posted in the Barracks she stays; taken, her post has the best helper as lead, her items are in storage, her bed is counted, her wage is not paid; each open card of Review Focus 1 is closed; nobody is planned while the gang is quiet, before week 12, or while `enabled` is false.

Evidence: packages/simulation/src/__tests__/camp-taken.test.ts (chance table, zero draw gates, guard/safety, all open cards, helper/items/bed/wages, cap/proof); camp-reservations.test.ts. GREEN: final unit gate and commit 2df8dfdd.

- [ ] GREEN, run, commit.

Evidence: packages/simulation/src/__tests__/camp-taken.test.ts (chance table, zero draw gates, guard/safety, all open cards, helper/items/bed/wages, cap/proof); camp-reservations.test.ts. GREEN: final unit gate and commit 2df8dfdd.

### Task G1.3: a week in the camp

- [ ] RED: `holdRise(39)` is 8, `(40)` is 6, `(70)` is 4; word takes 6 from the hold and 2 from the lane, never below Core; a week of `men` gives hold 12, Stress 20 and one bruise and one scar, the fourth adds no scar; no camp event changes Lust, Arousal, Sex-exp, any body part or its record; three scars take 15 from Beauty in her price and on her sheet; `slip` only from a relationship of 60; the event that runs is the one announced a week before; at hold 100 she has joined and her bed is free; with one joined the chance of a crime event is 5 points higher.

Evidence: packages/simulation/src/__tests__/camp-held.test.ts (rise, word/Core, men/scars, protected stats, slip, announced court, joined bed, crime); packages/ui/src/__tests__/camp-beauty.test.ts (price/sheet). GREEN: final unit gate and commit 0a596b62.

- [ ] GREEN, run, commit.

Evidence: packages/simulation/src/__tests__/camp-held.test.ts (rise, word/Core, men/scars, protected stats, slip, announced court, joined bed, crime); packages/ui/src/__tests__/camp-beauty.test.ts (price/sheet). GREEN: final unit gate and commit 0a596b62.

### Task G1.4: the rescue and the ransom

- [ ] RED: at Crime 20, 4 guards give 26 %, 4 trained 42 %, 8 trained 74 %, at Crime 60 with three scoutings 40, 56 and 88 %; combat 80 adds 15; won at 74 % costs 1 less the lives saved; lost with 8 sent costs 4 less 2; the workers, garrison, workforce and population add up after both; soldiers who are out do not count in Security or in a raid of that week; a lost attack sets scouting to 0; the NPC who led comes home with Stress 100 or is held; after a ransom she is home with her hold and strength is 3 higher, 4 weeks later 2; who had joined comes back with Trust 5, hold 70 and a relationship from the start; without a bed she is sold for half; mistreated once, she works again in her third week at home and not before; `SOLDIERS_OUT` for the three city commands.

Evidence: packages/simulation/src/__tests__/camp-rescue.test.ts (six rescue rows, combat/losses, population, away upkeep/Security/raid, scout reset, ransom fade, joined return, no-bed sale, recovery, SOLDIERS_OUT); camp-work.test.ts (leader outcomes, absent work); camp-sale-markets.test.ts; camp-reservations.test.ts. GREEN: final unit gate and commit 0350b6e0.

- [ ] GREEN, run, commit.

Evidence: packages/simulation/src/__tests__/camp-rescue.test.ts (six rescue rows, combat/losses, population, away upkeep/Security/raid, scout reset, ransom fade, joined return, no-bed sale, recovery, SOLDIERS_OUT); camp-work.test.ts (leader outcomes, absent work); camp-sale-markets.test.ts; camp-reservations.test.ts. GREEN: final unit gate and commit 0350b6e0.

### Task G1.5: bot and proof

- [ ] The guard bot knows `CAMP_GUARD` and `CAMP_ANSWER`; `GUARD_BOT_CAMP=1` starts with a held NPC, a Barracks and `enabled` true. The ordinary bot keeps every draw.

Evidence: packages/simulation/src/__tests__/camp-guard-bot.test.ts (prepared start, ordinary command pool, 20-week property run, report losses); camp-guard-provenance.test.ts; guard-bot.test.ts; bots/*.tsv, switch-parity.txt and budget.tsv at final head. OPEN: cloud End Week comparison at this exact final head is assigned to the cloud Tester after push; earlier cloud trial is not final-head evidence.

- [ ] **Before G5, at the exact final head:** ordinary bot 500 seeds × 2 difficulties × 104 weeks; camp bot 500 seeds × 2 × 104 weeks; sameness 40 seeds × 30 weeks against `main`; End Week on TUF and in the cloud against `main`; save size; first download.

Evidence: packages/simulation/src/__tests__/camp-guard-bot.test.ts (prepared start, ordinary command pool, 20-week property run, report losses); camp-guard-provenance.test.ts; guard-bot.test.ts; bots/*.tsv, switch-parity.txt and budget.tsv at final head. OPEN: cloud End Week comparison at this exact final head is assigned to the cloud Tester after push; earlier cloud trial is not final-head evidence.

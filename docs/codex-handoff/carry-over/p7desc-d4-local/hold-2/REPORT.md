# P7-DESC D4 r1 — HOLD at checksum check

Head: 238da0e74dd0e2854265969c37d5a853b8b60cd7
Head tree: ff81c5c79ebddecbe87cc125e5d7486ef0f5f124
Base: 238da0e74dd0e2854265969c37d5a853b8b60cd7
Branch: feat/p7desc-d4
Remote ref: refs/heads/feat/p7desc-d4
Remote head: absent; nothing pushed
Delivery: C:/Users/ADMIN/.t3/local-drafts/p7desc-d4/r1
Model: gpt-6.1-sol; effort: xhigh

r1-prepare exit 0: origin/main, HEAD, branch and exact original tests-only tree 47cee9067e0dea41196213c5031e5bbf9de26507 verified. hold-1 copied byte-exact to C:/Users/ADMIN/.t3/local-drafts/p7desc-d4-hold-1; its 56-file manifest read back. Original runner/HOLD.txt renamed to HOLD-1-count-answered.txt exactly as released.

r1-add-tests exit 0: scripts/add-tests.cjs ran once, applying the accepted D4_S06 x2, D4_S07 and longer A03/A05.

r1-tests-tree exit 1: the raw file SHA-256 was 22e981860656cfa6b2da94942ca20341091c0f728a0fe61d7fff5fbed39c2196, while the release pins 7fea3232c85cb740d1bb46c7f496cc9a14188a7ecc7935ef0060902a2fd7b89d for LF. The check stopped before computing a candidate tree and created r1/runner/HOLD.txt. That stop file remains intact. No repair, rerun of add-tests, short RED or product application followed. The evidence repair allowance was already used, so execution remains HOLD.

Read-only handoff diagnostics: canonical LF SHA-256 is 7fea3232c85cb740d1bb46c7f496cc9a14188a7ecc7935ef0060902a2fd7b89d; actual candidate Git tree is b6c066b57cb6ae7cfc6a73c76f3d7679cc1e270b. There are 176 CRLF endings among 215 total newlines; BOM=false; core.autocrlf=true. These results distinguish raw Windows file bytes from the LF content stored by Git. This diagnosis does not release the HOLD or change a file in the worktree.

The original RED is accepted by r1: 60 failed / 5279 passed / 5339 total in 228 files, test exit 1 and expected-RED runner exit 0. The missing 14 cases depend on product catalog rows, as explained by r1. No second full RED was run. Short RED, GREEN 5356, typecheck, commit, gates 1-7, push, smoke 615, download bytes and End Week timing remain unrun.

No fixture repair was used. No product/source expectation, timeout, rule, limit or Git setting was changed. Existing branches and worktrees were retained, including p7e-e4b; no reset, stash, clean or deletion. Storage reclaimed: 0 B. RED.patch and FINAL.patch both preserve the actual tests-only state at this HOLD; the raw care-test file is also supplied as a snapshot.

Next action: authorize the checksum check to compare canonical LF bytes, or specify an authorized line-ending normalization, before continuing.

# D4 independent bullet-to-test review

Sources: plan at d9f5373d, Tasks D4.1/D4.2, Decision 10 and Correction 4; spec sections 10/11. The approved plan's current-week surgery and sale scent without clothes take precedence over the older spec wording.

Test keys below resolve to `packages/simulation/src/__tests__/npc-care-command.test.ts` unless another file is named. Assertions compare complete original/next sessions and round-trip the persistence codecs where `ok`, `refused` and `reload` are used.

| Requirement | Test proving the behavior | Independent review |
|---|---|---|
| D4.1 wear 80 becomes 70 / 60 / 45 | D4_A01, three ointment cases | Compares entire expected session, consumed item, one changed part, revision and retained worn counters on other parts. |
| D4.1 III clears permanent; I/II keep permanent and floor at 75 | D4_A02, five cases; D4_A05 | Includes III at 100/75, I at 90/78 and II at 90. |
| D4.1 repeat same part gives CARE_USED | D4_A03 | Checks unchanged serialized state after refusal. |
| D4.1 another part works in same week; first part works next week | D4_A03 | Uses real END_WEEK/NEXT_WEEK and codecs. |
| D4.1 no action point | D4_A01 | Exact actionPointsLeft before/after, full session equality. |
| D4.1 four perfume weeks, natural scent in fifth | D4_A04, fresh/rose | Compares exact weeks and scent at offsets 0,1,2,3,4; perfume becomes null. |
| D4.1 every refusal preserves item, Money and state | D4_B02/B03, D4_A03/A05, D4_S03/S04 | Byte-identical original session after malformed fields, stale revision, phase, unknown target/item, pending refusal, no need, no room, unavailable shop and insufficient funds. |
| D4.1 care separate from potions; no Player Use | ui/src/__tests__/care-items.test.ts D4_V01/V02; tests/e2e/items.spec.ts D4 | Actual Svelte server render proves region buttons and inventory; dispatcher also rejects USE_CONSUMABLE for care. Browser test exercises keyboard purchase and refused purchase. |
| D4.1 five item prices, shops, three recipes and Heal Potion fees | D4_B01/B03; core/src/__tests__/items-catalog.test.ts and recipes-catalog.test.ts | Both shop types, exact Money deltas; fixed green-leaf brew, same-family herb upgrades, 1000/2000/4000 fees and malformed cross-line recipes. |
| D4.2 wear 100 permanent becomes 0 nonpermanent, Money -20000, Stress +10 | D4_S01 | Full next-session equality also proves other parts retained, worn reset and Stress cap at 100. |
| D4.2 no post bonus or everyday harassment this week; works next week | D4_S02; ui D4_V03 | Real economic wheat difference, absent postSkills, no harass stream, retained post and restored next-week skills/stream; forecast also changes. |
| D4.2 one/two operating Hospitals permit one/two patients | D4_S03 | Global patient count follows Decision 10; another operation on same NPC is refused. |
| D4.2 closed/understaffed Hospital refused | D4_B03 | Also covers missing Herbs/upkeep Gold with unchanged session. |
| D4.2 Review Focus 2, sale | D4_S05 | Patient has perfume and equipment; sale credits exact price, removes her and equipment mapping, returns item to storage, allows another patient now and next week. |
| D4.2 Review Focus 2, release | D4_S07 (added) | Covers the other departure command with perfume/equipment, no payout, removed profile/flags, returned item and next-week Hospital reuse. |
| D4.2 12000 value sells for 7560 / 6840 / 6019 / 5472 at mean 0/30/60/80 | core/src/world/__tests__/npc-generator.test.ts D4_P01 | Thirteen rows include level edges, fractional mean 24.8, mixed parts and maximum wear. |
| D4.2 npcValueMilli and shop/lot/rivals unchanged over 50 seeds | core D4_P03 and simulation D4_P04 | Hashes pin original buying and lot/rival rows; these two tests intentionally pass before product. |
| D4.2 buying then selling at wear 0 always loses Money | core D4_P03 | 50 seeds x three sources, with maximal Pleasant scent after resetting condition. |
| Correction 4.1 beauty 2/5/10, Date +0/+1/+2, exposure 3 and comfort 0 | core/src/trial/__tests__/outfits.test.ts D3_I01; core/src/condition/__tests__/outfit.test.ts D3_O03; simulation npc-interaction-consent.test.ts D3_K02; ui items-view.test.ts | All three catalog rows and rare/epic actual Date gains are asserted; existing consent/exposure/harassment tests remain active. |
| Correction 4.2 REFUSAL_OPEN only for refusing NPC; others treated; care still bought | D4_A05 (extended) | Both APPLY_CARE/SURGERY refused on pending target, another NPC receives perfume and surgery, BUY_CARE succeeds. |
| Correction 4.3 I/II at permanent wear 75 give NO_NEED and keep item | D4_A05 (extended) | Both weak ointments now tested independently with identical whole-session bytes. |
| Correction 4.4 one operation per NPC even across two Hospitals | D4_S03 | CARE_USED on second part at other Hospital before global capacity is full. |
| Correction 4.5 worn resets below 75, retained at/above 75 | D4_A01/A03 (A03 extended); D4_S01 | Below 75 resets to zero; 90->80 and 95->75 keep worn 3; surgery resets. |
| Correction 4.6 perfume untilWeek exactly W+3 | D4_A04 | Stored object equality plus real four-week expiry. |
| Correction 4.7 planned NTR event during surgery is retained and resolves | D4_S06 (added, harassment/encounter) | Exact planned object remains after SURGERY and save/load; real End Week records the due event while post bonus/everyday harassment stay absent. |

Product review: ten product paths exactly match the D4 allowlist. State changes happen on a detached clone with final whole-session validation. Command keys/revision/phase checks and target-only refusal checks are present. Care rules/prices remain data-driven; no save key, ruleset, dependency, timeout or threshold is changed. Surgery absence reuses ntrPostAbsent; planned event resolution is separate. Sale calculation uses mean wear and natural/perfumed scent without outfit, retaining the public signature. Recipe validation rejects potion/ointment cross-line upgrades. Care shop region remains outside Potion shop, preserving the existing three Buy buttons.

Test differences from supplied patches: add D4_S06 (two cases) and D4_S07 (one case); extend D4_A05 for Ointment II at its permanent floor and another NPC's surgery; extend D4_A03 at exactly wear 75. These close coverage gaps, with no approved expectation changed. Product patch remains byte-exact.

Release r1 accepts the original RED count and these drafted additions. The additions were applied exactly once. They have not run: the subsequent raw-byte checksum check failed before short RED. See REPORT.md and STATUS.json for the raw/LF checksum distinction. No assertion in this table is a claim of GREEN.
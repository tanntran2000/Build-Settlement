# P7-DESC D4 — HOLD at original RED

Head: 238da0e74dd0e2854265969c37d5a853b8b60cd7
Tree at HEAD: ff81c5c79ebddecbe87cc125e5d7486ef0f5f124
Base: 238da0e74dd0e2854265969c37d5a853b8b60cd7
Worktree: C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p7e-e4b
Branch: feat/p7desc-d4
Remote ref: refs/heads/feat/p7desc-d4
Remote head observed: absent; nothing pushed
Delivery: C:/Users/ADMIN/.t3/local-drafts/p7desc-d4
Model: gpt-6.1-sol; effort: xhigh

Full unit original RED: 60 failed / 5279 passed / 5339 total. Test process exit 1; red: runner exit 0 as designed. The following summary check exited 1 because the required passed count was 5293. Required total is 5353, so 14 expected cases are absent from this run. Exact supplied tests tree: 47cee9067e0dea41196213c5031e5bbf9de26507, matching the brief. No unit timeout was found in the 60 failed assertions.

HOLD cause: the released test-count assumption does not match test collection on this TUF run, despite byte-exact supplied tests/tree. No rule, expected value, limit, timeout or environment setting was changed to force the total. No product patch, additional test, build, GREEN run, commit, gate, push, smoke, size measurement or timing measurement was executed after the HOLD.

The two follow-on runner invocations add-coverage-tests and additional-red were rejected before execution because HOLD.txt existed. They made no source change and ran no test.

Differences from supplied patches: repository content equals d4-tests.patch only, exact RED tree. The product patch is retained unmodified as input. The independent review drafted three extra cases (planned harassment/encounter during surgery and releasing a patient), plus assertions for Ointment II NO_NEED, another NPC's surgery during a refusal and worn retention at exactly 75. Those drafts are preserved in scripts/add-tests.cjs but not applied. RED.patch and FINAL.patch both describe the actual tests-only working tree at HOLD.

Repairs: one permitted evidence-command repair was used when a source lookup named three nonexistent paths (read-ntr-context exit 2). Its HOLD file was preserved as runner/HOLD-evidence-lookup-preserved.txt; corrected path discovery exited 0. No test-fixture repair was used. The subsequent count mismatch is an acceptance HOLD, not a packaging error; runner/HOLD.txt remains in place.

Retention: reused p7e-e4b; kept every existing branch and worktree. Nothing was reset, stashed, cleaned or deleted. Reclaimed storage: 0 B.

Next action for the relay: reconcile the missing 14 collected tests against the cloud command/environment and release a corrected brief or environment instruction before another attempt.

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

HOLD at the original RED run: 60 failed / 5279 passed = 5339, rather than the released 5353. The exact original RED tree matches 47cee9067e0dea41196213c5031e5bbf9de26507. The additions and extensions described above are drafted in p7desc-d4-add-tests.cjs only; none has been applied or executed. Labels marked added/extended in this table describe the proposed coverage repair, not an existing passing test. Product was not applied. Existing-test mappings are from source review and the original RED run, not a GREEN claim. REPORT.md records execution status and all differences.

Packaging diagnostic clarification: the first successful packaging pass matched the Vitest stack-frame name runWithTimeout as a timeout mention. Before delivery, classification was restricted to the actual first-line error message; no unit timeout occurred. Both packaging executions exited 0, raw failures remain unchanged, and acceptance HOLD was never cleared.
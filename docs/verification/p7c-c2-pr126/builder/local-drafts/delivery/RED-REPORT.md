# P7-C C2 RED report — HOLD before GREEN

Builder: **gpt-6.1-sol / xhigh**, 2026-12-09. Base/HEAD `95b4a544a229e2608cf0c3ddf414f57d860bd068`, tree `9b163c847ceaf14fd832550e6858b7b15d60b3ee`, branch `feat/p7c-c2-consent`. No product edit, commit, push, PR or merge.

Owner: “Duyệt cả 5 theo A (Recommended)”, recorded in plan Correction5. Binding plan SHA256 `9dcc0369b28eca6948b6857903a9cabfec44b6b6706ca58491bc532d95e050ad`; runner `e6bbf3954d698480fd44ca10549f310d6f2f1ef71ccafd539f7176792b5df4f9`; config `50cf413178b0bf7178cea655e645b223fb34e45be37004fbed461c18100d1fd9`, all checked before setup. Spec unchanged. Earlier Step0 HOLDs/releases remain preserved; no own-tool-error retry was needed in this RED turn.

The two new files contain exactly43+33 named blocks from §15. All76 first outcomes match their predicted boundaries:64missing-feature failures and12passing controls. Every failure is an explicit assertion; none is an import/transform/fixture-setup exception. Passing the first boundary does not prove assertions behind it; Claude still independently checks all fixtures and typecheck before GREEN.

Phase details and final completion state are appended after the block tables. The final typecheck mode is `run:red-typecheck`, approved in chat: “Use run:red-typecheck (Recommended)”; a successful typecheck must not be sent to a red-mode runner that expects failure. The E4 P7-A control file’s mode clarification is recorded with its eventual phase below.

## New blocks — exact first failures and controls

File C=`packages/simulation/src/__tests__/npc-interaction-consent.test.ts`; W=`packages/simulation/src/__tests__/npc-interaction-week.test.ts`. Full source log paths are under delivery/runner. Match compares the first observed boundary to the approved contract, not implementation completeness.

| File | ID | Test name | Predicted failure/control from §15 | Observed first failure line and test location | Match |
| --- | --- | --- | --- | --- | --- |
| C | C001 | consent clamps and all four band edges are exact | Missing core export consentChance | AssertionError: Missing core export consentChance: expected 'undefined' to be 'function' // Object.is equality — packages/simulation/src/__tests__/npc-interaction-consent.test.ts:68:12 | yes |
| C | C002 | status and action terms use the shipped values | Missing core export consentChance | AssertionError: Missing core export consentChance: expected 'undefined' to be 'function' // Object.is equality — packages/simulation/src/__tests__/npc-interaction-consent.test.ts:75:12 | yes |
| C | C003 | factors sort absolute terms stably and omit zero terms | Missing core export consentChance | AssertionError: Missing core export consentChance: expected 'undefined' to be 'function' // Object.is equality — packages/simulation/src/__tests__/npc-interaction-consent.test.ts:80:10 | yes |
| C | C004 | keyed rolls and experience do not advance existing streams | Missing core export actionRoll | AssertionError: Missing core export actionRoll: expected 'undefined' to be 'function' // Object.is equality — packages/simulation/src/__tests__/npc-interaction-consent.test.ts:85:14 | yes |
| C | C005 | force clamps bands and ignores Mind | Missing core export forceChance | AssertionError: Missing core export forceChance: expected 'undefined' to be 'function' // Object.is equality — packages/simulation/src/__tests__/npc-interaction-consent.test.ts:92:149 | yes |
| C | C006 | formula fractions are retained until final chance rounding | Missing core export consentChance | AssertionError: Missing core export consentChance: expected 'undefined' to be 'function' // Object.is equality — packages/simulation/src/__tests__/npc-interaction-consent.test.ts:98:125 | yes |
| C | C007 | privacy and novelty scale and use only last week | Missing core export consentChance | AssertionError: Missing core export consentChance: expected 'undefined' to be 'function' // Object.is equality — packages/simulation/src/__tests__/npc-interaction-consent.test.ts:102:208 | yes |
| C | C008 | Intimacy requires a valid selected part atomically | first missing-part call returns INVALID_COMMAND,expected BAD_PART | AssertionError: expected { success: false, error: { …(2) } } to strictly equal { success: false, error: { …(2) } } — packages/simulation/src/__tests__/npc-interaction-consent.test.ts:106:85 | yes |
| C | C009 | Date requires an enabled fully staffed Tavern | absent Date returns INVALID_COMMAND,expected NO_TAVERN | AssertionError: expected { success: false, error: { …(2) } } to strictly equal { success: false, error: { …(2) } } — packages/simulation/src/__tests__/npc-interaction-consent.test.ts:110:31 | yes |
| C | C010 | consent commands preserve revision phase and lock refusals | stale Date returns INVALID_COMMAND,expected STALE_COMMAND | AssertionError: expected { success: false, error: { …(2) } } to strictly equal { success: false, error: { …(2) } } — packages/simulation/src/__tests__/npc-interaction-consent.test.ts:115:31 | yes |
| C | C011 | Date applies exact Music and roleplay effects | supported Date success assertion false (INVALID_COMMAND) | AssertionError: NPC_ACTION must succeed: INVALID_COMMAND: expected false to be true // Object.is equality — packages/simulation/src/__tests__/npc-interaction-consent.test.ts:129:261 | yes |
| C | C012 | completed consent actions clamp every written stat | Date success assertion false (INVALID_COMMAND) | AssertionError: NPC_ACTION must succeed: INVALID_COMMAND: expected false to be true // Object.is equality — packages/simulation/src/__tests__/npc-interaction-consent.test.ts:132:125 | yes |
| C | C013 | refusal spends one point and writes only pending state | attempt success assertion false (INVALID_COMMAND) | AssertionError: NPC_ACTION must succeed: INVALID_COMMAND: expected false to be true // Object.is equality — packages/simulation/src/__tests__/npc-interaction-consent.test.ts:136:374 | yes |
| C | C014 | every selected part gains seeded experience and correct Mind | Intimacy success assertion false (INVALID_COMMAND) | AssertionError: NPC_ACTION must succeed: INVALID_COMMAND: expected false to be true // Object.is equality — packages/simulation/src/__tests__/npc-interaction-consent.test.ts:139:446 | yes |
| C | C015 | Accept preserves the spent point and gains exact integer trust | ANSWER_REFUSAL returns UNSUPPORTED_ACTION,expected success | AssertionError: ANSWER_REFUSAL must succeed: UNSUPPORTED_ACTION: expected false to be true // Object.is equality — packages/simulation/src/__tests__/npc-interaction-consent.test.ts:142:254 | yes |
| C | C016 | completed history uses one line and safe exact counters | first Intimacy success assertion false (INVALID_COMMAND) | AssertionError: NPC_ACTION must succeed: INVALID_COMMAND: expected false to be true // Object.is equality — packages/simulation/src/__tests__/npc-interaction-consent.test.ts:145:143 | yes |
| C | C017 | open refusal blocks all point spending NPC actions | CONTROL already passes for C1 actions; Date/Intimacy guards covered C010/C013 | PASS — control: already passes for C1 actions; Date/Intimacy guards covered C010/C013 | yes |
| C | C018 | open refusal blocks Player joining but permits free clearing | CONTROL existing joining/free-clear behavior passes | PASS — control: existing joining/free-clear behavior passes | yes |
| C | C019 | pending NPC cannot change training | first target training returns success,expected REFUSAL_OPEN | AssertionError: expected { success: true, next: { …(5) } } to strictly equal { success: false, error: { …(2) } } — packages/simulation/src/__tests__/npc-interaction-consent.test.ts:157:116 | yes |
| C | C020 | notice guards distinguish target mutation from point spending | first pending-target renewal succeeds,expected REFUSAL_OPEN | AssertionError: expected { success: true, next: { …(5) } } to strictly equal { success: false, error: { …(2) } } — packages/simulation/src/__tests__/npc-interaction-consent.test.ts:160:114 | yes |
| C | C021 | pending slave cannot be sold or released | first SELL succeeds,expected REFUSAL_OPEN | AssertionError: expected { success: true, next: { …(5) } } to strictly equal { success: false, error: { …(2) } } — packages/simulation/src/__tests__/npc-interaction-consent.test.ts:164:144 | yes |
| C | C022 | acquisition of other NPCs does not consume the pending point | CONTROL current handlers already ignore unrelated pending | PASS — control: current handlers already ignore unrelated pending | yes |
| C | C023 | pending target cannot assign unassign or move home | first ASSIGN succeeds,expected REFUSAL_OPEN | AssertionError: expected { success: true, next: { …(5) } } to strictly equal { success: false, error: { …(2) } } — packages/simulation/src/__tests__/npc-interaction-consent.test.ts:171:31 | yes |
| C | C024 | invalid refusal answers and lifelong force are exact | no-pending ANSWER_REFUSAL returns UNSUPPORTED_ACTION | AssertionError: expected { success: false, error: { …(2) } } to strictly equal { success: false, error: { …(2) } } — packages/simulation/src/__tests__/npc-interaction-consent.test.ts:174:70 | yes |
| C | C025 | locked orphan and odd-part pending imports remain safe | locked force returns UNSUPPORTED_ACTION,expected NPC_LOCKED | AssertionError: expected { success: false, error: { …(2) } } to strictly equal { success: false, error: { …(2) } } — packages/simulation/src/__tests__/npc-interaction-consent.test.ts:177:69 | yes |
| C | C026 | reload between refusal and answer preserves exact force result | initial consent attempt unsupported | AssertionError: NPC_ACTION must succeed: INVALID_COMMAND: expected false to be true // Object.is equality — packages/simulation/src/__tests__/npc-interaction-consent.test.ts:182:445 | yes |
| C | C027 | replacing the pending NPC post is refused atomically | first replacement succeeds,expected REFUSAL_OPEN | AssertionError: expected { success: true, next: { …(5) } } to strictly equal { success: false, error: { …(2) } } — packages/simulation/src/__tests__/npc-interaction-consent.test.ts:185:68 | yes |
| C | C028 | role normalization cannot mutate a pending NPC indirectly | direct target role succeeds,expected REFUSAL_OPEN | AssertionError: expected { success: true, next: { …(5) } } to strictly equal { success: false, error: { …(2) } } — packages/simulation/src/__tests__/npc-interaction-consent.test.ts:188:40 | yes |
| C | C029 | pending Mansion room movement is refused | target move succeeds,expected REFUSAL_OPEN | AssertionError: expected { success: true, next: { …(5) } } to strictly equal { success: false, error: { …(2) } } — packages/simulation/src/__tests__/npc-interaction-consent.test.ts:191:156 | yes |
| C | C030 | pending NPC equipment cannot be changed | target equip succeeds,expected REFUSAL_OPEN | AssertionError: expected { success: true, next: { …(5) } } to strictly equal { success: false, error: { …(2) } } — packages/simulation/src/__tests__/npc-interaction-consent.test.ts:194:149 | yes |
| C | C031 | unrelated city furniture item and purse commands stay available | CONTROL already permitted; guards must not become a blanket city lock | PASS — control: already permitted; guards must not become a blanket city lock | yes |
| C | C032 | answering a paid Date does not recheck a changed Tavern | ANSWER_REFUSAL unsupported | AssertionError: ANSWER_REFUSAL must succeed: UNSUPPORTED_ACTION: expected false to be true // Object.is equality — packages/simulation/src/__tests__/npc-interaction-consent.test.ts:204:140 | yes |
| C | C033 | Date affection feeds the next P7-A halving decision | Date unsupported | AssertionError: NPC_ACTION must succeed: INVALID_COMMAND: expected false to be true // Object.is equality — packages/simulation/src/__tests__/npc-interaction-consent.test.ts:207:144 | yes |
| C | C034 | force costs precede the lifelong notice check | Date unsupported | AssertionError: NPC_ACTION must succeed: INVALID_COMMAND: expected false to be true // Object.is equality — packages/simulation/src/__tests__/npc-interaction-consent.test.ts:210:163 | yes |
| C | C035 | Date preserves the existing posted recovery rule | Date unsupported | AssertionError: NPC_ACTION must succeed: INVALID_COMMAND: expected false to be true // Object.is equality — packages/simulation/src/__tests__/npc-interaction-consent.test.ts:214:144 | yes |
| C | C036 | Intimacy Player Arousal is Mansion opening input | Intimacy unsupported | AssertionError: NPC_ACTION must succeed: INVALID_COMMAND: expected false to be true // Object.is equality — packages/simulation/src/__tests__/npc-interaction-consent.test.ts:217:92 | yes |
| C | C037 | next consent reads the jealousy written this week | Missing core export consentChance (assert helper before scenario) | AssertionError: Missing core export consentChance: expected 'undefined' to be 'function' // Object.is equality — packages/simulation/src/__tests__/npc-interaction-consent.test.ts:220:3 | yes |
| C | C038 | forced Date applies action then exact servant costs | ANSWER_REFUSAL unsupported | AssertionError: ANSWER_REFUSAL must succeed: UNSUPPORTED_ACTION: expected false to be true // Object.is equality — packages/simulation/src/__tests__/npc-interaction-consent.test.ts:223:38 | yes |
| C | C039 | forced Intimacy applies every cost and scaled resentment | ANSWER_REFUSAL unsupported | AssertionError: ANSWER_REFUSAL must succeed: UNSUPPORTED_ACTION: expected false to be true // Object.is equality — packages/simulation/src/__tests__/npc-interaction-consent.test.ts:226:271 | yes |
| C | C040 | failed force locks without completing any action | ANSWER_REFUSAL unsupported | AssertionError: ANSWER_REFUSAL must succeed: UNSUPPORTED_ACTION: expected false to be true // Object.is equality — packages/simulation/src/__tests__/npc-interaction-consent.test.ts:229:445 | yes |
| C | C041 | a locked NPC still accepts the five simple actions | locked Date returns INVALID_COMMAND,expected NPC_LOCKED | AssertionError: expected { success: false, error: { …(2) } } to strictly equal { success: false, error: { …(2) } } — packages/simulation/src/__tests__/npc-interaction-consent.test.ts:232:59 | yes |
| C | C042 | imported fractional force stats become clamped integers | ANSWER_REFUSAL unsupported | AssertionError: ANSWER_REFUSAL must succeed: UNSUPPORTED_ACTION: expected false to be true // Object.is equality — packages/simulation/src/__tests__/npc-interaction-consent.test.ts:237:218 | yes |
| C | C043 | observation advertises refusal only while pending in Planning | pending action list lacks ANSWER_REFUSAL | AssertionError: expected [ Array(14) ] to strictly equal [ Array(15) ] — packages/simulation/src/__tests__/npc-interaction-consent.test.ts:241:336 | yes |
| W | W001 | requests use exact Arousal and affection edges for all statuses | first positive80/40 remains null | AssertionError: expected null to be 'request' // Object.is equality — packages/simulation/src/__tests__/npc-interaction-week.test.ts:35:335 | yes |
| W | W002 | request cap uses descending Arousal then ordinal id | report undefined,expected exact requests | AssertionError: expected undefined to strictly equal { actions: [], …(2) } — packages/simulation/src/__tests__/npc-interaction-week.test.ts:38:236 | yes |
| W | W003 | another notice prevents a new request | CONTROL C1 creates no requests and preserves notices | PASS — control: C1 creates no requests and preserves notices | yes |
| W | W004 | request acceptance is no-roll Intimacy with one point | first valid request accept has extra part→INVALID_COMMAND,expected success | AssertionError: ANSWER_NOTICE must succeed: INVALID_COMMAND: expected false to be true // Object.is equality — packages/simulation/src/__tests__/npc-interaction-week.test.ts:44:304 | yes |
| W | W005 | decline and expiry scale impatient toward zero | first decline returns C1 WRONG_NOTICE | AssertionError: ANSWER_NOTICE must succeed: WRONG_NOTICE: expected false to be true // Object.is equality — packages/simulation/src/__tests__/npc-interaction-week.test.ts:48:308 | yes |
| W | W006 | term end replaces request without an expiry penalty | CONTROL existing household overwrite already does this | PASS — control: existing household overwrite already does this | yes |
| W | W007 | lifelong offer takes priority over an open request | CONTROL existing household priority already passes | PASS — control: existing household priority already passes | yes |
| W | W008 | jealousy uses eligibility halving cap and decay exactly | first eligible case20,expected24 | AssertionError: expected 20 to be 24 // Object.is equality — packages/simulation/src/__tests__/npc-interaction-week.test.ts:57:398 | yes |
| W | W009 | jealous scaling follows the approved base-cap order | first case remains20,expected30 | AssertionError: expected 20 to be 30 // Object.is equality — packages/simulation/src/__tests__/npc-interaction-week.test.ts:61:319 | yes |
| W | W010 | attention outcomes and departed history have explicit meaning | first A remains20,expected22 | AssertionError: expected 20 to be 22 // Object.is equality — packages/simulation/src/__tests__/npc-interaction-week.test.ts:64:507 | yes |
| W | W011 | neglect resets only for completed attention | first attention retains3,expected0 | AssertionError: expected [ 3, +0 ] to strictly equal [ +0, 1 ] — packages/simulation/src/__tests__/npc-interaction-week.test.ts:67:291 | yes |
| W | W012 | End Week accepts pending before attention and report reset | first trust50.5,expected52 | AssertionError: expected 50.5 to be 52 // Object.is equality — packages/simulation/src/__tests__/npc-interaction-week.test.ts:71:191 | yes |
| W | W013 | an orphan or departing pending target never blocks End Week | first action outcome refused,expected refusalAccepted | AssertionError: expected 'refused' to be 'refusalAccepted' // Object.is equality — packages/simulation/src/__tests__/npc-interaction-week.test.ts:74:228 | yes |
| W | W014 | lazy work uses shipped scaled values before rounding | strength50 gives4,expected5 | AssertionError: expected 4 to be 5 // Object.is equality — packages/simulation/src/__tests__/npc-interaction-week.test.ts:77:264 | yes |
| W | W015 | renewing a servant resets exactly the forced term counter | renewed forced counter2,expected0 | AssertionError: expected { …(5) } to strictly equal { …(5) } — packages/simulation/src/__tests__/npc-interaction-week.test.ts:80:411 | yes |
| W | W016 | forced renewal threshold is one versus two at term end | forced2 NPC remains,expected[] | AssertionError: expected [ 'npc_w1_guild_0' ] to strictly equal [] — packages/simulation/src/__tests__/npc-interaction-week.test.ts:83:200 | yes |
| W | W017 | lazy exhaustion reaches the household stress-hit term gate | base reports no exhausted id (Stress99); first exact exhausted list fails | AssertionError: expected [] to strictly equal [ 'npc_w1_guild_0' ] — packages/simulation/src/__tests__/npc-interaction-week.test.ts:86:282 | yes |
| W | W018 | term end removes training before Mansion reads a request holder | CONTROL C1 household term expiry and Mansion training already behave this way | PASS — control: C1 household term expiry and Mansion training already behave this way | yes |
| W | W019 | forced departure reaches closing Mansion roster and equipment | survivors still[A,B],expected[B] | AssertionError: expected [ 'npc_w1_guild_0', 'npc_w2_guild_0' ] to strictly equal [ 'npc_w2_guild_0' ] — packages/simulation/src/__tests__/npc-interaction-week.test.ts:93:560 | yes |
| W | W020 | departure filtering precedes request and neglect processing | first roster has A,expected onlyB | AssertionError: expected [ 'npc_w1_guild_0', 'npc_w2_guild_0' ] to strictly equal [ 'npc_w2_guild_0' ] — packages/simulation/src/__tests__/npc-interaction-week.test.ts:96:323 | yes |
| W | W021 | rest recovery does not replay household updates | CONTROL existing ordered step sequence already passes | PASS — control: existing ordered step sequence already passes | yes |
| W | W022 | ordered rest recovers once and merges report ids | CONTROL C1 Astra recovery already passes; no new neglect assertion in this control | PASS — control: C1 Astra recovery already passes; no new neglect assertion in this control | yes |
| W | W023 | Order rest then unassign retains relief and clears the flag | CONTROL Correction4 behavior already passes at95b4a54 | PASS — control: Correction4 behavior already passes at95b4a54 | yes |
| W | W024 | rest recovery feeds the later Bedroom Stress effect | CONTROL existing C1 recovery plus late Mansion room effect passes | PASS — control: existing C1 recovery plus late Mansion room effect passes | yes |
| W | W025 | request expiry precedes Mansion light-role eighty check | first affection80,expected77 (base Player stress10 instead11) | AssertionError: expected 80 to be 77 // Object.is equality — packages/simulation/src/__tests__/npc-interaction-week.test.ts:111:269 | yes |
| W | W026 | expiry eligibility is checked before Bedroom affection gain | first final affection43,expected40 | AssertionError: expected 43 to be 40 // Object.is equality — packages/simulation/src/__tests__/npc-interaction-week.test.ts:114:376 | yes |
| W | W027 | neglect overflow refuses the whole week atomically | base END_WEEK succeeds,expected failure | AssertionError: expected { success: true, next: { …(5) }, …(1) } to strictly equal { success: false, error: { …(2) } } — packages/simulation/src/__tests__/npc-interaction-week.test.ts:117:79 | yes |
| W | W028 | an unanswered lifelong offer can yield a request after cooldown stamp | notice null,expected request | AssertionError: expected null to be 'request' // Object.is equality — packages/simulation/src/__tests__/npc-interaction-week.test.ts:120:131 | yes |
| W | W029 | an expired eligible request can reissue in the same week | first affection50,expected47 | AssertionError: expected 50 to be 47 // Object.is equality — packages/simulation/src/__tests__/npc-interaction-week.test.ts:123:158 | yes |
| W | W030 | request notices preserve active Mansion roles and trainees | first new notice null,expected request | AssertionError: expected [ null, null ] to strictly equal [ 'request', 'request' ] — packages/simulation/src/__tests__/npc-interaction-week.test.ts:126:344 | yes |
| W | W031 | lock clearing precedes next Planning and logs reserve training | first locktrue,expectedfalse | AssertionError: expected true to be false // Object.is equality — packages/simulation/src/__tests__/npc-interaction-week.test.ts:129:124 | yes |
| W | W032 | interaction reports omit only all-empty and freeze exact arrays | request-only report undefined,expected object | AssertionError: expected undefined to strictly equal { actions: [], …(2) } — packages/simulation/src/__tests__/npc-interaction-week.test.ts:133:277 | yes |
| W | W033 | complete C2 command replays preserve bytes and reports | first IntimacyB success assertion false (INVALID_COMMAND) | AssertionError: NPC_ACTION must succeed: INVALID_COMMAND: expected false to be true // Object.is equality — packages/simulation/src/__tests__/npc-interaction-week.test.ts:136:1089 | yes |

## Existing-file RED outcomes and controls

| File | Block | Predicted boundary | Observed first failure | Match |
| --- | --- | --- | --- | --- |
| npc-interaction-simple.test.ts | E2 — ANSWER_NOTICE on an imported request follows C2 choice rules atomically | missing-part accept BAD_PART versus C1 WRONG_NOTICE | AssertionError at refuse:89 / block:468; received WRONG_NOTICE / Request notices are not available yet., expected BAD_PART / Choose a valid part only for Intimacy. | yes |
| character-life-command.test.ts | E3 — full-session parity through two week cycles | new independent oracle expects neglect1,base remains0 | AssertionError at block:124; three weeksNeglected fields expected1/received0 | yes |
| character-life-command.test.ts | E3 — accepts null-prototype command data with identical complete results | same missing weekly neglect increment through legacy oracle | AssertionError at block:285; three weeksNeglected fields expected1/received0 | yes |

The18other simple-action tests pass as controls for already-shipped C1 actions,points,history,Order rest,recovery and the long100NPC replay. The33other Character Life cases pass as controls for current delegation,diagnostic ordering,cloning and save behavior. E4 retains all original P7-A assertions and isolates flaw strength0; its control result is recorded in the final run table. Existing assertions were not weakened or deleted. First-failure matches do not validate hidden branches after that failure; Claude’s independent fixture audit is still required.

## Exact E1–E4 diffs and after hashes

Diffs below are the approved exact replacements, checked against the resulting working-file hashes. CRLF/LF is preserved in source; these evidence code fences use LF. No change to either new test file was made after its RED run.

### packages/simulation/src/__tests__/npc-interaction-simple.test.ts

Source line endings: LF. Before SHA256: 546697e2708bd7b60f9721cecc8afd1d9039e2212d7ef7d285f13622128199ca. Approved and actual after SHA256: **465f923313c1b7e05148faccc6bb4dbab8498fc692e4b800abb4ad8ea6351b45** — match.

E1 at original line 30: C2 replaces the unavailable request placeholder

```diff
-  WRONG_NOTICE: 'Request notices are not available yet.',
+  WRONG_NOTICE: 'Choose Accept or Decline for this request.',
```

E2 at original line 454: Replace the C1 request-unavailable behavior with exact C2 choice behavior for all three statuses

```diff
-it('ANSWER_NOTICE on an imported request fails WRONG_NOTICE with bytes unchanged', () => {
-  for (const status of ['servant', 'slave', 'lifelong'] as const) {
-    const candidate = handAuthoredV16(fixture());
-    if (status === 'slave') {
-      candidate.npcs[0].household.source = 'slave-market'; candidate.npcs[0].household.status = 'slave';
-      candidate.npcs[0].household.contract = null; candidate.npcs[0].character.legalStatus = 'enslaved';
-      const generated = core.generateNpc(candidate.outside.seed, 1, 'slave-market', 0);
-      generated.npc.household.home = 'estate-2';
-      candidate.npcs = [{ ...generated.npc, interaction: structuredClone(EMPTY) }]; candidate.profiles = [generated.profile];
-    } else if (status === 'lifelong') { candidate.npcs[0].household.status = 'lifelong'; candidate.npcs[0].household.contract = null; }
-    Reflect.set(candidate.npcs[0].household, 'notice', 'request');
-    const state = imported(candidate), npcId = state.npcs[0].character.id;
-    for (const choice of ['accept', 'decline', 'renew', 'release']) refuse(state, 'ANSWER_NOTICE', { npcId, choice }, 'WRONG_NOTICE');
-  }
-});
+it('ANSWER_NOTICE on an imported request follows C2 choice rules atomically', () => {
+  for (const status of ['servant', 'slave', 'lifelong'] as const) {
+    const candidate = handAuthoredV16(fixture());
+    if (status === 'slave') {
+      candidate.npcs[0].household.source = 'slave-market'; candidate.npcs[0].household.status = 'slave';
+      candidate.npcs[0].household.contract = null; candidate.npcs[0].character.legalStatus = 'enslaved';
+      const generated = core.generateNpc(candidate.outside.seed, 1, 'slave-market', 0);
+      generated.npc.household.home = 'estate-2';
+      candidate.npcs = [{ ...generated.npc, interaction: structuredClone(EMPTY) }]; candidate.profiles = [generated.profile];
+    } else if (status === 'lifelong') { candidate.npcs[0].household.status = 'lifelong'; candidate.npcs[0].household.contract = null; }
+    candidate.npcs[0].household.will = { preference: { id: 'privacy', strength: 0 }, flaw: { id: 'impatient', strength: 0 } };
+    candidate.npcs[0].character.relationshipToPlayer.affection = 50;
+    Reflect.set(candidate.npcs[0].household, 'notice', 'request');
+    const state = imported(candidate), npcId = state.npcs[0].character.id, before = bytes(state);
+    refuse(state, 'ANSWER_NOTICE', { npcId, choice: 'accept' }, 'BAD_PART');
+    const declined = ok(state, 'ANSWER_NOTICE', { npcId, choice: 'decline' }).next;
+    const expected = structuredClone(state);
+    expected.npcs[0].character.relationshipToPlayer.affection = 47;
+    expected.npcs[0].household.notice = null;
+    expected.city.revision += 1;
+    expect(declined).toStrictEqual(expected);
+    expect(bytes(state)).toBe(before);
+    for (const choice of ['renew', 'release']) refuse(state, 'ANSWER_NOTICE', { npcId, choice }, 'WRONG_NOTICE');
+  }
+});
```

### packages/simulation/src/__tests__/character-life-command.test.ts

Source line endings: CRLF. Before SHA256: 26c0f57a17b548a4174d2f7b508edf274e354b55a2367531446858cd17dc9caf. Approved and actual after SHA256: **1c0e4ca1a0e5e828f28bb6f46c36737a028afb36369eda8e1a65a55d4adbd580** — match.

E3 at original line 50: Independent legacy oracle accounts for the approved weekly neglect increment

```diff
-      npc.household.contract!.weeksLeft--;
+      npc.household.contract!.weeksLeft--;
+      npc.interaction.weeksNeglected++;
```

### packages/simulation/src/__tests__/npc-life-week.test.ts

Source line endings: CRLF. Before SHA256: e1af4760dd7559a9f2267d0b9f8cf1d390f9fb704dfd794f40697032edb647dc. Approved and actual after SHA256: **76d33d697f27592a84006e2ab4a82949f2163334166e9ab2507803ccebd4d03d** — match.

E4 at original line 26: Isolate unscaled P7-A Stress tests; every existing assertion stays unchanged

```diff
-  for (const npc of s.npcs) npc.life.history = { counters: {}, recent: [] };
+  for (const npc of s.npcs) {
+    npc.life.history = { counters: {}, recent: [] };
+    npc.household.will.flaw.strength = 0;
+  }
```

## Five test-file SHA256 values

| File | SHA256 |
| --- | --- |
| packages/simulation/src/__tests__/npc-interaction-consent.test.ts | dcf270d351fa84648b53af9ba2c2275ac29915a1ef22a4b5956f1ba649014b72 |
| packages/simulation/src/__tests__/npc-interaction-week.test.ts | 1209f3639c8eb3d6fcfa8f71c425ef4928c4c9a67fdd1c2aa552b86b24908640 |
| packages/simulation/src/__tests__/npc-interaction-simple.test.ts | 465f923313c1b7e05148faccc6bb4dbab8498fc692e4b800abb4ad8ea6351b45 |
| packages/simulation/src/__tests__/character-life-command.test.ts | 1c0e4ca1a0e5e828f28bb6f46c36737a028afb36369eda8e1a65a55d4adbd580 |
| packages/simulation/src/__tests__/npc-life-week.test.ts | 76d33d697f27592a84006e2ab4a82949f2163334166e9ab2507803ccebd4d03d |

## Runner phases

| Phase | Child exit | Runner exit | Duration from log | Result |
| --- | --- | --- | --- | --- |
| fetch | 0 | 0 | 2.098 s | PASS; completed |
| status | 0 | 0 | 0.257 s | PASS; completed |
| switch | 0 | 0 | 0.359 s | PASS; completed |
| ci | 0 | 0 | 27.471 s | PASS; completed |
| red-consent | 1 | 0 | 6.929 s | Expected RED; completed |
| red-week | 1 | 0 | 6.140 s | Expected RED; completed |
| red-simple | 1 | 0 | 53.003 s | Expected RED; completed |
| red-clc | 1 | 0 | 9.448 s | Expected RED; completed |

The mode correction for red-typecheck is explicitly approved. The next file (E4/P7-A) is a passing control; its runner-mode clarification is pending at the time this section is assembled. Final phase rows and completion state follow after that decision.

### Remaining completed phases

| Phase | Child exit | Runner exit | Duration from log | Result |
| --- | --- | --- | --- | --- |
| red-life | 0 | 0 | 7.320 s | PASS; completed |
| red-typecheck | 0 | 0 | 76.075 s | PASS; completed |
| red-status | 0 | 0 | 0.256 s | PASS; completed |

## Final results and disposition

| File/check | Passed | Failed | Total | Vitest duration |
| --- | --- | --- | --- | --- |
| npc-interaction-consent.test.ts | 4 | 39 | 43 | 3.80s |
| npc-interaction-week.test.ts | 8 | 25 | 33 | 3.53s |
| npc-interaction-simple.test.ts | 18 | 1 | 19 | 50.41s |
| character-life-command.test.ts | 33 | 2 | 35 | 5.78s |
| npc-life-week.test.ts | 43 | 0 | 43 | 3.19s |
| Total | 106 | 67 expected RED | 173 | five separate runs |

Typecheck passed in all five stages: core,simulation,persistence,content,UI. Svelte-check:0errors/0warnings. Runner exits are0 for every phase; RED Vitest child exits1 are expected. No runner HOLD.txt was created. No test was rerun, weakened or changed after its RED run; no observed prediction mismatch was fixed.

Mode correction: red-typecheck used run mode with explicit chat approval “Use run:red-typecheck (Recommended)”. E4/P7-A is also a passing control. A separate mode clarification was requested; no separate answer had arrived before execution. I applied the same successful-check treatment to run:red-life, stating the assumption before running. The red-life label, test command,source bytes and assertions were unchanged; it passed43/43 with child0/runner0. This runner-mode deviation is explicit for Claude’s review, not represented as a separate owner quote.

The final red-status log contains exactly three modified files (character-life-command.test.ts,npc-interaction-simple.test.ts,npc-life-week.test.ts) and two untracked files (npc-interaction-consent.test.ts,npc-interaction-week.test.ts). HEAD/tree remain the base; test hashes above identify the uncommitted RED additions. No product edit,commit,push,PR,merge,stash,new wrapper or config edit. npm ci installed dependencies as authorized; no dependency manifest/lockfile change appears in status.

**HOLD before GREEN.** Claude independently runs these exact files at95b4a54, checks all fixtures and the real codec (including paths behind an initial missing-feature assertion), and verifies typecheck before product implementation. The diagnostic message mutation probe belongs after the missing NO_TAVERN implementation exists; it was not attempted in this RED-only turn.

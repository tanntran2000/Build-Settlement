# E2a RED actual results — fixture setup HOLD

Head e762c9d0ca3025347f17b38caba02ae9addec0d8, tree 3a986f020969da8e5793260ae29d3a55758a3dbc. Shared runner red:e2a-contracts-r1. Command UTC 2026-12-18T01:58:55.942Z–01:59:14.072Z; exit 1; runner RED phase exit 0 because it expects non-zero. Semantic verdict: HOLD.

77 intended target failures, 4 setup failures, 105 passing controls; no skips, todos, timeouts, retries or unexpected passes. All 186 cases below are actual Vitest results. Test durations are per case; the exact raw messages and suite UTC windows are in RED-RESULTS.json and red-e2a-contracts-r1.json. Vitest does not provide an individual UTC start for each case.

## packages/persistence/src/__tests__/upgrade-v17.test.ts

| Test | Expected | Actual | Classification | Expected line | Failing assertion | Duration ms |
|---|---|---|---|---|---|---|
| U001 exports the historical version constant | passed | passed | PASS CONTROL | existing control | N/A — passed | 5.2913 |
| U002 adds only ntr and body and the ruleset while preserving exact old bytes | passed | passed | PASS CONTROL | existing control | N/A — passed | 111.9421 |
| U003 upgrades City World and NPC World without crossing formats | passed | passed | PASS CONTROL | existing control | N/A — passed | 70.3286 |
| U004 chains occupied v14 input all the way to v18 | passed | passed | PASS CONTROL | existing control | N/A — passed | 66.3129 |
| U004 chains occupied v15 input all the way to v18 | passed | passed | PASS CONTROL | existing control | N/A — passed | 48.0018 |
| U004 chains occupied v16 input all the way to v18 | passed | passed | PASS CONTROL | existing control | N/A — passed | 36.6057 |
| U005 loads portable v17 and detaches stored rows without rewriting historical input | passed | passed | PASS CONTROL | existing control | N/A — passed | 138.1854 |
| U006 requires and validates original v17 bonds with the exact row error | passed | passed | PASS CONTROL | existing control | N/A — passed | 237.4086 |
| U007 migrates empty counters and preserves them through both persistence paths | passed | passed | PASS CONTROL | existing control | N/A — passed | 107.5386 |
| U007 migrates positive outsider counters and preserves them through both persistence paths | passed | passed | PASS CONTROL | existing control | N/A — passed | 92.7008 |
| U007 migrates existing withPlayer counters and preserves them through both persistence paths | passed | passed | PASS CONTROL | existing control | N/A — passed | 78.8434 |
| U007 migrates large counters and preserves them through both persistence paths | passed | passed | PASS CONTROL | existing control | N/A — passed | 79.2410 |
| U007 migrates alias fallback counters and preserves them through both persistence paths | passed | passed | PASS CONTROL | existing control | N/A — passed | 91.4607 |
| U007 migrates precedence counters and preserves them through both persistence paths | passed | passed | PASS CONTROL | existing control | N/A — passed | 87.1239 |
| U007 migrates present zero counters and preserves them through both persistence paths | passed | passed | PASS CONTROL | existing control | N/A — passed | 85.0677 |
| U007 migrates present zero keeps outsider counters and preserves them through both persistence paths | passed | passed | PASS CONTROL | existing control | N/A — passed | 76.9881 |
| U007 migrates both partners with precedence counters and preserves them through both persistence paths | passed | passed | PASS CONTROL | existing control | N/A — passed | 66.7220 |
| U007 migrates alias and outsider counters and preserves them through both persistence paths | passed | passed | PASS CONTROL | existing control | N/A — passed | 57.1217 |
| U007 migrates zero-only counters counters and preserves them through both persistence paths | passed | passed | PASS CONTROL | existing control | N/A — passed | 50.8499 |
| U007 migrates aggregate counters only counters and preserves them through both persistence paths | passed | passed | PASS CONTROL | existing control | N/A — passed | 81.0952 |
| U007 migrates maximum outsider counters and preserves them through both persistence paths | passed | passed | PASS CONTROL | existing control | N/A — passed | 68.3390 |
| U007 migrates maximum Player counters and preserves them through both persistence paths | passed | passed | PASS CONTROL | existing control | N/A — passed | 60.2035 |
| U008 refuses missing field without changing the old data | passed | passed | PASS CONTROL | existing control | N/A — passed | 18.0368 |
| U008 refuses extra old field without changing the old data | passed | passed | PASS CONTROL | existing control | N/A — passed | 21.4048 |
| U008 refuses wrong saved week without changing the old data | passed | passed | PASS CONTROL | existing control | N/A — passed | 21.6218 |
| U008 refuses wrong supplied week without changing the old data | passed | passed | PASS CONTROL | existing control | N/A — passed | 18.9038 |
| U008 refuses accessor without changing the old data | passed | passed | PASS CONTROL | existing control | N/A — passed | 17.3621 |
| U009 keeps v13 refused and current missing body unrepairable | passed | passed | PASS CONTROL | existing control | N/A — passed | 786.8624 |
| U009 keeps v13 refused and current broken sum unrepairable | passed | passed | PASS CONTROL | existing control | N/A — passed | 42.3851 |
| U009 keeps v13 refused and current missing how unrepairable | passed | passed | PASS CONTROL | existing control | N/A — passed | 52.8644 |
| U010 owns new records independently even when old NPC counters share an object | passed | passed | PASS CONTROL | existing control | N/A — passed | 31.8397 |
| U011 round trips 100 full NPC records within the unchanged 1 MiB cap | passed | passed | PASS CONTROL | existing control | N/A — passed | 2387.4700 |
| C9F1 rejects a v14 checkpoint containing a v18-only Brothel without changing its source | passed | passed | PASS CONTROL | existing control | N/A — passed | 56.7885 |
| C9F1 rejects a v15 checkpoint containing a v18-only Brothel without changing its source | passed | passed | PASS CONTROL | existing control | N/A — passed | 47.6189 |
| C9F1 rejects a v16 checkpoint containing a v18-only Brothel without changing its source | passed | passed | PASS CONTROL | existing control | N/A — passed | 27.0853 |
| C9F1 rejects a v17 checkpoint containing a v18-only Brothel without changing its source | passed | passed | PASS CONTROL | existing control | N/A — passed | 21.5001 |
| C9F3 rejects letGo with a pending choice through the save validator | passed | passed | PASS CONTROL | 278 | N/A — passed | 44.9626 |
| C9F3 rejects letGo with a pending confrontation through the save validator | passed | passed | PASS CONTROL | 278 | N/A — passed | 36.7676 |

## packages/simulation/src/__tests__/mansion-command.test.ts

| Test | Expected | Actual | Classification | Expected line | Failing assertion | Duration ms |
|---|---|---|---|---|---|---|
| unlocks Guard Quarters with Mansion level 2 and charges all three resources | passed | passed | PASS CONTROL | existing control | N/A — passed | 82.2302 |
| refuses when there is no gold | passed | passed | PASS CONTROL | existing control | N/A — passed | 36.5675 |
| refuses when there is no wood | passed | passed | PASS CONTROL | existing control | N/A — passed | 30.5388 |
| refuses when there is no iron | passed | passed | PASS CONTROL | existing control | N/A — passed | 27.1208 |
| refuses a third Bedroom at Mansion level 1 | passed | passed | PASS CONTROL | existing control | N/A — passed | 34.1117 |
| upgrades a Bedroom, charges level costs, and refuses level 4 | passed | passed | PASS CONTROL | existing control | N/A — passed | 49.4059 |
| requires a room on Mansion entry, clears the post, and clears the household fields on exit | passed | passed | PASS CONTROL | existing control | N/A — passed | 186.6172 |
| counts the moving NPC once when keeping a full room and refuses another occupant | passed | passed | PASS CONTROL | existing control | N/A — passed | 165.8020 |
| refuses a Hall resident entering a full Mansion with an unused Bedroom | passed | passed | PASS CONTROL | existing control | N/A — passed | 60.1673 |
| transfers one of 100 residents and refuses commands against a 101-NPC roster | passed | passed | PASS CONTROL | existing control | N/A — passed | 741.7014 |
| recruits into the first available furnished Mansion bed and keeps the existing payload | passed | passed | PASS CONTROL | existing control | N/A — passed | 55.0556 |
| processes a loaded died departure when resolving the week | passed | passed | PASS CONTROL | existing control | N/A — passed | 64.4610 |
| admits a loaded Concubine entering the Master Suite through either move command | passed | passed | PASS CONTROL | existing control | N/A — passed | 114.1604 |
| E2A_MANSION a failed entry is atomic and a successful entry clears the pending plan and choice | failed | failed | INTENDED TARGET FAILURE | 169 | mansion-command.test.ts:169 | 78.9598 |

## packages/simulation/src/__tests__/npc-interaction-simple.test.ts

| Test | Expected | Actual | Classification | Expected line | Failing assertion | Duration ms |
|---|---|---|---|---|---|---|
| Talk spends one point and changes exactly familiarity3 trust2 | passed | passed | PASS CONTROL | existing control | N/A — passed | 267.4649 |
| Gift consumes exactly the selected single storage item at each shipped rarity | passed | passed | PASS CONTROL | existing control | N/A — passed | 479.6517 |
| Praise meets recognition and applies respect3 mind-2 | passed | passed | PASS CONTROL | existing control | N/A — passed | 52.6561 |
| Discipline changes fear5 resentment4 obedience3 mind2 | passed | passed | PASS CONTROL | existing control | N/A — passed | 53.2856 |
| clamps every affected stat at both legal endpoints | passed | passed | PASS CONTROL | existing control | N/A — passed | 406.4114 |
| scales greedy Talk and Gift at strength0 50 100 | passed | passed | PASS CONTROL | existing control | N/A — passed | 289.7693 |
| scales tenderness and proud with one final truncation | passed | passed | PASS CONTROL | existing control | N/A — passed | 308.9486 |
| Order rest suppresses post once and applies rest5 plus scaled extra15 at End Week | passed | passed | PASS CONTROL | existing control | N/A — passed | 637.4749 |
| a sixth action fails without changing any serialized byte | passed | passed | PASS CONTROL | existing control | N/A — passed | 106.1414 |
| Player Training Yard join spends one point and leaving refunds none | passed | passed | PASS CONTROL | existing control | N/A — passed | 307.8265 |
| a valid imported full log cannot refill through clear rejoin or reload | passed | passed | PASS CONTROL | existing control | N/A — passed | 132.9686 |
| reports exact NPC actions and omits interactions on an empty or training-only week | passed | passed | PASS CONTROL | existing control | N/A — passed | 115.7591 |
| records one safe history increment and one recent line per completed action | passed | passed | PASS CONTROL | existing control | N/A — passed | 154.3383 |
| refuses stale revision and invalid payload atomically | passed | passed | PASS CONTROL | existing control | N/A — passed | 391.6692 |
| preserves deterministic complete End Week for 100 NPCs across60 weeks | failed | failed | INTENDED TARGET FAILURE | 440 | npc-interaction-simple.test.ts:440 | 3462.3501 |
| ANSWER_NOTICE on an imported request follows C2 choice rules atomically | passed | passed | PASS CONTROL | existing control | N/A — passed | 157.8816 |
| AstraP1: Order rest recovers an exhausted posted NPC exactly once | passed | passed | PASS CONTROL | existing control | N/A — passed | 66.4815 |
| AstraP2: Talk truncates imported fractional familiarity to an integer | passed | passed | PASS CONTROL | existing control | N/A — passed | 20.0278 |
| control: an empty week already omits the interactions property entirely | passed | passed | PASS CONTROL | existing control | N/A — passed | 18.0911 |

## packages/simulation/src/__tests__/npc-interaction-week.test.ts

| Test | Expected | Actual | Classification | Expected line | Failing assertion | Duration ms |
|---|---|---|---|---|---|---|
| Seek Player can ask below the old Arousal and affection edges | passed | passed | PASS CONTROL | existing control | N/A — passed | 809.9207 |
| request cap uses descending Seek Player score then ordinal id | failed | failed | INTENDED TARGET FAILURE | 38 | npc-interaction-week.test.ts:38 | 120.9756 |
| another notice prevents a new request | passed | passed | PASS CONTROL | existing control | N/A — passed | 88.2328 |
| request acceptance is no-roll Intimacy with one point | passed | passed | PASS CONTROL | existing control | N/A — passed | 725.0164 |
| decline and expiry scale impatient toward zero | passed | passed | PASS CONTROL | existing control | N/A — passed | 205.8778 |
| term end replaces request without an expiry penalty | passed | passed | PASS CONTROL | existing control | N/A — passed | 98.7604 |
| lifelong offer takes priority over an open request | passed | passed | PASS CONTROL | existing control | N/A — passed | 68.8407 |
| jealousy uses eligibility halving cap and decay exactly | passed | passed | PASS CONTROL | existing control | N/A — passed | 422.5655 |
| jealous scaling follows the approved base-cap order | passed | passed | PASS CONTROL | existing control | N/A — passed | 306.6145 |
| attention outcomes and departed history have explicit meaning | passed | passed | PASS CONTROL | existing control | N/A — passed | 330.6076 |
| neglect resets only for completed attention | passed | passed | PASS CONTROL | existing control | N/A — passed | 768.4003 |
| End Week accepts pending before attention and report reset | passed | passed | PASS CONTROL | existing control | N/A — passed | 55.3021 |
| an orphan or departing pending target never blocks End Week | passed | passed | PASS CONTROL | existing control | N/A — passed | 114.5643 |
| lazy work uses shipped scaled values before rounding | passed | passed | PASS CONTROL | existing control | N/A — passed | 51.1561 |
| renewing a servant resets exactly the forced term counter | passed | passed | PASS CONTROL | existing control | N/A — passed | 141.5506 |
| forced renewal threshold is one versus two at term end | passed | passed | PASS CONTROL | existing control | N/A — passed | 98.0887 |
| lazy exhaustion reaches the household stress-hit term gate | passed | passed | PASS CONTROL | existing control | N/A — passed | 29.3365 |
| term end removes training before Mansion reads a request holder | passed | passed | PASS CONTROL | existing control | N/A — passed | 110.1262 |
| forced departure reaches closing Mansion roster and equipment | passed | passed | PASS CONTROL | existing control | N/A — passed | 38.4486 |
| departure filtering precedes request and neglect processing | passed | passed | PASS CONTROL | existing control | N/A — passed | 33.1510 |
| rest recovery does not replay household updates | passed | passed | PASS CONTROL | existing control | N/A — passed | 64.8348 |
| ordered rest recovers once and merges report ids | passed | passed | PASS CONTROL | existing control | N/A — passed | 73.9489 |
| Order rest then unassign retains relief and clears the flag | passed | passed | PASS CONTROL | existing control | N/A — passed | 52.5907 |
| rest recovery feeds the later Bedroom Stress effect | passed | passed | PASS CONTROL | existing control | N/A — passed | 63.2393 |
| request expiry precedes Mansion light-role eighty check | passed | passed | PASS CONTROL | existing control | N/A — passed | 41.1535 |
| intent selection precedes Bedroom affection gain | passed | passed | PASS CONTROL | existing control | N/A — passed | 55.3275 |
| neglect overflow refuses the whole week atomically | passed | passed | PASS CONTROL | existing control | N/A — passed | 30.4997 |
| an unanswered lifelong offer can yield a request after cooldown stamp | passed | passed | PASS CONTROL | existing control | N/A — passed | 21.4025 |
| an expired eligible request can reissue in the same week | passed | passed | PASS CONTROL | existing control | N/A — passed | 24.6395 |
| request notices preserve active Mansion roles and trainees | passed | passed | PASS CONTROL | existing control | N/A — passed | 37.2479 |
| lock clearing precedes next Planning and logs reserve training | passed | passed | PASS CONTROL | existing control | N/A — passed | 88.0931 |
| interaction reports omit only all-empty and freeze exact arrays | passed | passed | PASS CONTROL | existing control | N/A — passed | 117.6048 |
| complete C2 command replays preserve bytes and reports | passed | passed | PASS CONTROL | existing control | N/A — passed | 733.4793 |

## packages/simulation/src/__tests__/npc-ntr-week.test.ts

| Test | Expected | Actual | Classification | Expected line | Failing assertion | Duration ms |
|---|---|---|---|---|---|---|
| E2A_BASELINE zero gives complete main result bytes | passed | passed | PASS CONTROL | 86 | N/A — passed | 400.1768 |
| E2A_BASELINE mansion gives complete main result bytes | passed | passed | PASS CONTROL | 86 | N/A — passed | 249.5744 |
| E2A_BASELINE hall-39 gives complete main result bytes | passed | passed | PASS CONTROL | 86 | N/A — passed | 180.3777 |
| E2A_BASELINE mixed gives complete main result bytes | passed | passed | PASS CONTROL | 86 | N/A — passed | 187.9193 |
| E2A_TIER Live 0 is pure | failed | failed | INTENDED TARGET FAILURE | 24 | npc-ntr-week.test.ts:24 | 27.2325 |
| E2A_TIER Live 24 is pure | failed | failed | INTENDED TARGET FAILURE | 24 | npc-ntr-week.test.ts:24 | 2.5496 |
| E2A_TIER Live 25 is curious | failed | failed | INTENDED TARGET FAILURE | 24 | npc-ntr-week.test.ts:24 | 2.4678 |
| E2A_TIER Live 49 is curious | failed | failed | INTENDED TARGET FAILURE | 24 | npc-ntr-week.test.ts:24 | 1.8826 |
| E2A_TIER Live 50 is willing | failed | failed | INTENDED TARGET FAILURE | 24 | npc-ntr-week.test.ts:24 | 3.4232 |
| E2A_TIER Live 74 is willing | failed | failed | INTENDED TARGET FAILURE | 24 | npc-ntr-week.test.ts:24 | 3.7387 |
| E2A_TIER Live 75 is corrupted | failed | failed | INTENDED TARGET FAILURE | 24 | npc-ntr-week.test.ts:24 | 1.5791 |
| E2A_TIER Live 100 is corrupted | failed | failed | INTENDED TARGET FAILURE | 24 | npc-ntr-week.test.ts:24 | 1.6127 |
| E2A_LEVEL uses the highest lane and ordinal lane order for ties | failed | failed | INTENDED TARGET FAILURE | 24 | npc-ntr-week.test.ts:24 | 32.9909 |
| E2A_GATE Hall bond 39/39 gives false | failed | failed | INTENDED TARGET FAILURE | 24 | npc-ntr-week.test.ts:24 | 16.9640 |
| E2A_GATE Hall bond 39/40 gives false | failed | failed | INTENDED TARGET FAILURE | 24 | npc-ntr-week.test.ts:24 | 12.2274 |
| E2A_GATE Hall bond 40/40 gives true | failed | failed | INTENDED TARGET FAILURE | 24 | npc-ntr-week.test.ts:24 | 8.9239 |
| E2A_GATE Hall bond 40/41 gives true | failed | failed | INTENDED TARGET FAILURE | 24 | npc-ntr-week.test.ts:24 | 12.0464 |
| E2A_GATE Mansion closes even at bond 100 | failed | failed | INTENDED TARGET FAILURE | 24 | npc-ntr-week.test.ts:24 | 10.8599 |
| E2A_CHANCE tier Live 0 uses exact arithmetic and cap | failed | failed | INTENDED TARGET FAILURE | 24 | npc-ntr-week.test.ts:24 | 10.0687 |
| E2A_CHANCE tier Live 25 uses exact arithmetic and cap | failed | failed | INTENDED TARGET FAILURE | 24 | npc-ntr-week.test.ts:24 | 10.6560 |
| E2A_CHANCE tier Live 75 uses exact arithmetic and cap | failed | failed | INTENDED TARGET FAILURE | 24 | npc-ntr-week.test.ts:24 | 10.1705 |
| E2A_CLOSED gate settles only Live and leaves full legacy body and report bytes | failed | failed | INTENDED TARGET FAILURE | 44 | npc-ntr-week.test.ts:44 | 21.6090 |
| E2A_CLOSED expired bond cancels the pending plan and choice without a gain | failed | failed | INTENDED TARGET FAILURE | 44 | npc-ntr-week.test.ts:44 | 16.5498 |
| E2A_SETTLE no event settles every lane by two without lowering Core | failed | failed | INTENDED TARGET FAILURE | 44 | npc-ntr-week.test.ts:44 | 16.0228 |
| E2A_PLAN chance edge 0.099999 plans true | failed | failed | INTENDED TARGET FAILURE | 44 | npc-ntr-week.test.ts:44 | 17.9041 |
| E2A_PLAN chance edge 0.1 plans false | failed | failed | INTENDED TARGET FAILURE | 44 | npc-ntr-week.test.ts:44 | 19.4661 |
| E2A_PLAN Pure reserves five draws and picks harassment part at 0 | failed | failed | INTENDED TARGET FAILURE | 44 | npc-ntr-week.test.ts:44 | 14.7307 |
| E2A_PLAN Pure reserves five draws and picks harassment part at 0.25 | failed | failed | INTENDED TARGET FAILURE | 44 | npc-ntr-week.test.ts:44 | 13.9143 |
| E2A_PLAN Pure reserves five draws and picks harassment part at 0.5 | failed | failed | INTENDED TARGET FAILURE | 44 | npc-ntr-week.test.ts:44 | 13.9463 |
| E2A_PLAN Pure reserves five draws and picks harassment part at 0.75 | failed | failed | INTENDED TARGET FAILURE | 44 | npc-ntr-week.test.ts:44 | 21.5016 |
| E2A_PLAN Live 25 kind edge 0.499999 is encounter | failed | failed | INTENDED TARGET FAILURE | 44 | npc-ntr-week.test.ts:44 | 16.7661 |
| E2A_PLAN Live 25 kind edge 0.5 is harassment | failed | failed | INTENDED TARGET FAILURE | 44 | npc-ntr-week.test.ts:44 | 23.6861 |
| E2A_PLAN Live 50 kind edge 0.699999 is encounter | failed | failed | INTENDED TARGET FAILURE | 44 | npc-ntr-week.test.ts:44 | 23.2284 |
| E2A_PLAN Live 50 kind edge 0.7 is harassment | failed | failed | INTENDED TARGET FAILURE | 44 | npc-ntr-week.test.ts:44 | 13.7204 |
| E2A_PLAN Live 75 kind edge 0.849999 is encounter | failed | failed | INTENDED TARGET FAILURE | 44 | npc-ntr-week.test.ts:44 | 13.8779 |
| E2A_PLAN Live 75 kind edge 0.85 is harassment | failed | failed | INTENDED TARGET FAILURE | 44 | npc-ntr-week.test.ts:44 | 20.7428 |
| E2A_PLAN Live plus ten lane weighting at 0 selects strangers | failed | failed | INTENDED TARGET FAILURE | 44 | npc-ntr-week.test.ts:44 | 24.0443 |
| E2A_PLAN Live plus ten lane weighting at 0.08333333333333333 selects r1 | failed | failed | INTENDED TARGET FAILURE | 44 | npc-ntr-week.test.ts:44 | 29.6179 |
| E2A_PLAN Live plus ten lane weighting at 0.4166666666666667 selects r2 | failed | failed | INTENDED TARGET FAILURE | 44 | npc-ntr-week.test.ts:44 | 21.8755 |
| E2A_PLAN Live plus ten lane weighting at 0.999999 selects r2 | failed | failed | INTENDED TARGET FAILURE | 44 | npc-ntr-week.test.ts:44 | 31.7279 |
| E2A_PLAN preserves a future event and choice without early resolution or duplicate warning | failed | failed | INTENDED TARGET FAILURE | 44 | npc-ntr-week.test.ts:44 | 27.3426 |
| E2A_WARNING uses the actual post name, never a selected regular name | failed | failed | INTENDED TARGET FAILURE | 44 | npc-ntr-week.test.ts:44 | 26.2880 |
| E2A_REGULAR familiar-face edge 0.299999 creates true | failed | failed | SETUP FAILURE - HOLD | 44 | npc-ntr-week.test.ts:39 | 16.4978 |
| E2A_REGULAR familiar-face edge 0.3 creates false | failed | failed | SETUP FAILURE - HOLD | 44 | npc-ntr-week.test.ts:39 | 15.7668 |
| E2A_REGULAR caps named men at three without replacing their records or history | failed | failed | INTENDED TARGET FAILURE | 44 | npc-ntr-week.test.ts:44 | 16.2400 |
| E2A_HARASS mouth writes kissing once with the cheating sum | failed | failed | INTENDED TARGET FAILURE | 44 | npc-ntr-week.test.ts:44 | 23.6833 |
| E2A_HARASS breast writes groped once with the cheating sum | failed | failed | INTENDED TARGET FAILURE | 44 | npc-ntr-week.test.ts:44 | 25.9595 |
| E2A_HARASS vagina writes groped once with the cheating sum | failed | failed | INTENDED TARGET FAILURE | 44 | npc-ntr-week.test.ts:44 | 19.1504 |
| E2A_HARASS ass writes groped once with the cheating sum | failed | failed | INTENDED TARGET FAILURE | 44 | npc-ntr-week.test.ts:44 | 24.4298 |
| E2A_HARASS bond 80 neglected 3 gains Live 4 | failed | failed | INTENDED TARGET FAILURE | 44 | npc-ntr-week.test.ts:44 | 17.6259 |
| E2A_HARASS bond 80 neglected 4 gains Live 6 | failed | failed | INTENDED TARGET FAILURE | 44 | npc-ntr-week.test.ts:44 | 19.6207 |
| E2A_HARASS bond 60 neglected 5 gains Live 4 | failed | failed | INTENDED TARGET FAILURE | 44 | npc-ntr-week.test.ts:44 | 19.9568 |
| E2A_HARASS bond 60 neglected 6 gains Live 6 | failed | failed | INTENDED TARGET FAILURE | 44 | npc-ntr-week.test.ts:44 | 17.6455 |
| E2A_HARASS bond 40 neglected 9 gains Live 4 | failed | failed | INTENDED TARGET FAILURE | 44 | npc-ntr-week.test.ts:44 | 16.2231 |
| E2A_HARASS bond 40 neglected 10 gains Live 6 | failed | failed | INTENDED TARGET FAILURE | 44 | npc-ntr-week.test.ts:44 | 16.1347 |
| E2A_HARASS clamps stats and lane values and does not add Pure stress at Curious | failed | failed | INTENDED TARGET FAILURE | 44 | npc-ntr-week.test.ts:44 | 21.1351 |
| E2A_ENCOUNTER hand writes handjob and exact Leave outcomes | failed | failed | INTENDED TARGET FAILURE | 44 | npc-ntr-week.test.ts:44 | 25.9683 |
| E2A_ENCOUNTER mouth writes oral and exact Leave outcomes | failed | failed | INTENDED TARGET FAILURE | 44 | npc-ntr-week.test.ts:44 | 25.8220 |
| E2A_ENCOUNTER breast writes breastPlay and exact Leave outcomes | failed | failed | INTENDED TARGET FAILURE | 44 | npc-ntr-week.test.ts:44 | 34.6550 |
| E2A_ENCOUNTER vagina writes sex and exact Leave outcomes | failed | failed | INTENDED TARGET FAILURE | 44 | npc-ntr-week.test.ts:44 | 40.2284 |
| E2A_ENCOUNTER ass writes anal and exact Leave outcomes | failed | failed | INTENDED TARGET FAILURE | 44 | npc-ntr-week.test.ts:44 | 33.6378 |
| E2A_EXTRA mouth oral swallow edge 0.299999 creates true | failed | failed | INTENDED TARGET FAILURE | 44 | npc-ntr-week.test.ts:44 | 35.1530 |
| E2A_EXTRA mouth oral swallow edge 0.3 creates false | failed | failed | INTENDED TARGET FAILURE | 44 | npc-ntr-week.test.ts:44 | 30.2394 |
| E2A_EXTRA vagina sex creampie edge 0.299999 creates true | failed | failed | INTENDED TARGET FAILURE | 44 | npc-ntr-week.test.ts:44 | 33.2029 |
| E2A_EXTRA vagina sex creampie edge 0.3 creates false | failed | failed | INTENDED TARGET FAILURE | 44 | npc-ntr-week.test.ts:44 | 23.4620 |
| E2A_DARK four encounters cap city corruption gain at three per week | failed | failed | INTENDED TARGET FAILURE | 44 | npc-ntr-week.test.ts:44 | 33.3902 |
| E2A_SHARED approved harassment raises Sharing and the shared body bucket | failed | failed | INTENDED TARGET FAILURE | 44 | npc-ntr-week.test.ts:44 | 29.6287 |
| E2A_SHARED approved encounter raises Sharing and the shared body bucket | failed | failed | INTENDED TARGET FAILURE | 44 | npc-ntr-week.test.ts:44 | 26.9338 |
| E2A_DETERMINISM reload and reversed roster storage preserve complete state and ordinal warnings | failed | failed | INTENDED TARGET FAILURE | 44 | npc-ntr-week.test.ts:44 | 90.0817 |
| E2A_STREAMS NTR cannot move existing seeded random cursors | failed | failed | INTENDED TARGET FAILURE | 44 | npc-ntr-week.test.ts:44 | 29.9418 |
| E2A_PUBLIC End Week resolves a due plan and preserves the input with independently owned nested records | failed | failed | INTENDED TARGET FAILURE | 229 | npc-ntr-week.test.ts:229 | 59.6281 |
| E2A_REGULAR post uses Slum weights multiplied by city class population | failed | failed | INTENDED TARGET FAILURE | 44 | npc-ntr-week.test.ts:44 | 30.4080 |
| E2A_REGULAR with 1 existing men adds a successor without reusing a name | failed | failed | SETUP FAILURE - HOLD | 44 | npc-ntr-week.test.ts:39 | 20.6848 |
| E2A_REGULAR with 2 existing men adds a successor without reusing a name | failed | failed | SETUP FAILURE - HOLD | 44 | npc-ntr-week.test.ts:39 | 19.5501 |
| E2A_PLAN produces one next-week plan per NPC and ordinal warnings without reordering storage | failed | failed | INTENDED TARGET FAILURE | 44 | npc-ntr-week.test.ts:44 | 27.1424 |
| E2A_VENUE Brothel built false draw 0 selects tavern | failed | failed | INTENDED TARGET FAILURE | 44 | npc-ntr-week.test.ts:44 | 22.5581 |
| E2A_VENUE Brothel built false draw 0.499999 selects tavern | failed | failed | INTENDED TARGET FAILURE | 44 | npc-ntr-week.test.ts:44 | 23.8263 |
| E2A_VENUE Brothel built false draw 0.5 selects slum | failed | failed | INTENDED TARGET FAILURE | 44 | npc-ntr-week.test.ts:44 | 24.0775 |
| E2A_VENUE Brothel built true draw 0 selects tavern | failed | failed | INTENDED TARGET FAILURE | 44 | npc-ntr-week.test.ts:44 | 22.8667 |
| E2A_VENUE Brothel built true draw 0.3333333333333333 selects brothel | failed | failed | INTENDED TARGET FAILURE | 44 | npc-ntr-week.test.ts:44 | 21.7564 |
| E2A_VENUE Brothel built true draw 0.6666666666666666 selects slum | failed | failed | INTENDED TARGET FAILURE | 44 | npc-ntr-week.test.ts:44 | 24.1604 |
| E2A_RELOAD a real seeded next-week plan repeats after a codec reload | failed | failed | INTENDED TARGET FAILURE | 44 | npc-ntr-week.test.ts:44 | 48.5467 |

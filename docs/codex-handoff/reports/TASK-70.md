# TASK-70 · PR #171 · P7-F F2 · Independent G4 review

| Field | Value |
|---|---|
| Inspected detached | 43dfb620c3aff27c9b2b1299ff56af4525931fea |
| Tree | 4aff556a7df4233c63e5967fa792e2a6a213c43b |
| Base | c1b2e54464e4045b6ee85da7afe7b9322218353f |
| Mailbox read and rechecked | d000faae1cd5e622a5d0f0c2b1ca9361c4cf4647 |
| Plan and spec | 7afaf1c0165914746d8570b3b6cb12a8b47cba1f, clarifications 18–28 first |
| Run | 2026-12-29 UTC · Codex Cloud, GPT-6 · launched by T3 Claude on TUF · protocol v1.6 |

## Results

| Check | Evidence and result |
|---|---|
| Scope | Feature branch head and tree match. 14 commits, 43 files, +941/−138. git diff --check exited 0. Allowed files and existing test changes agree with points 25–27 and delivery/tables/test-changes.md. No dependency, CI or ruleset change. |
| Training | Independent Node probes exited 0. Eight empty/full cases at Combat 69/70 reached capacity in 8/5 and 12/7 weeks with constant population. Two empty camps sharing one idle Free worker gave service-1 the only volunteer. Crime and worker release precede training. Current working lead and funding gate advancement. Guards sign only after spare places with idle workers run out. |
| Raid and Security | Severe raids with 0 through 12 soldiers passed death, population and draw-count assertions. Code takes Watch House workers, then guards citywide, youngest recruits first across camps, then soldiers. Four soldiers with the test's neutral population give targets 30/34 including base 15. Only funded soldiers add Security. Seed 42, Crime 60, four soldiers, 52 independent weekly inputs compared against the base crime-week.ts using the same core helpers. All 85 draws and event kinds matched. |
| Watch and screens | Working NPCs cover a paid enabled empty Watch House. The forecast can miss that guard. Team totals share core arithmetic including rival exclusions, but attendance and operating conditions diverge below. |
| Preview | WeakMap keyed by session. Three drafts left the session JSON unchanged. A successful UNASSIGN_NPC changed the forecast from 2 to 0. The reason and duration use a different opening state. |
| Close and replace | Source review found a nonempty garrison guard, captured revision, single confirm dispatch, Cancel and native cancel handler for Escape, focus restoration and loader retry. Browser tests cover Cancel, replacement and retry. Escape and retry during a pending confirmation were not independently exercised. |
| Reports | Two synthetic camps gave one line each for 3 volunteers, 3 graduates and paused training with Security retained. Captain details include all rows, roster lookup supplies names and optional arrays default to empty. |
| Sameness, bot and size | Delivery logs final-sameness, final-ordinary-commands, guard-aggregate and final-head-size record 1,200/1,200 equal weeks, 10/10 ordinary command traces equal, 1,000 ordinary and 500 prepared games, 239,212 B gzip (+1,390 B). Ordinary selection retains the original draw sites. Final gate logs and browser packet record 6,695 unit, 154 architecture and 135 browser passes. |

## Findings

### P2 · A working guard appears absent and the crime forecast is wrong

`packages/ui/src/society-view.ts:171-179`, `packages/ui/src/posts-view.ts:22-35,45-52,69-74`. Compare `packages/simulation/src/character-life-command.ts:117-124`.

Reproduced with successful END_WEEK commands. Start createCharacterLifeSession with seed 42, DEFAULT_PLAYER_DRAFT and name Keeper, use withNpcs with the first NPC_TEST_KEYS entry, set settlement gold to 10000000 and post her as Combat 70 lead at service-1. Set affection 45, attraction 35, loveGain 10, doses.love to this week and a planned encounter this week (strangers, slum, mouth, absent true). With an enabled level 1 Watch House and zero workers, crimeChanceRow(planningOrderCity(s)) gives **9%**, END_WEEK gives **7%**. With a level 1 Barracks, two workers and one zero-week recruit instead, the card says paused and away, **4 weeks** left and **2 next volunteers**. End Week takes two volunteers including one guard and uses the three-week pace.

Settling the potion drops the bond below 40 before attendance. Planning Order pays wages but skips that step, while the team and training terms read the original NPCs. Main already omits settlement in planningOrderCity and uses a raw crime row. The new guard forecast, team and training contradictions are F2 issues. Share the simulation's opening preparation for attendance, skills and operating forecasts, including hypothetical postings. Keep the cached weekly result. Add this boundary case for both buildings.

### P2 · Unstaffed workshops promise orders and a Hospital short of Herbs can be misdiagnosed

`packages/ui/src/posts-view.ts:46-52,74-75`, `packages/simulation/src/craft-week.ts:45-49`, `packages/ui/src/items-view.ts:199-208`.

Use the same funded seed without the potion or encounter. Give the lead Technical and Medical 100. An enabled level 1 Smithy at spec-1 or Hospital at service-1 with zero workers passes END_WEEK validation. Each team shows **+2 orders** and working while the operation's byTile result is idle for staff and crafting capacity is zero. A fully staffed Hospital short of Herbs also gets the unpaid-upkeep text because the generic operating set excludes it. Main already distinguishes these reasons in the crafting forecast. The new cards lose that distinction.

Use the existing workshop operation status and reason for crafting posts in both views. Test actual capacity and reasons with zero workers, partial staffing and missing Herbs. The 16-type table in `packages/ui/src/__tests__/posts-view.test.ts:24-28` uses zero workers and fixed expected parts on a single tile, so it cannot establish End Week parity.

### P2 · An unpaid Market still discounts purchases while both post views show zero

`packages/ui/src/posts-view.ts:46-47,74-75`, `packages/simulation/src/tile-trial-week.ts:232-236`.

Seed 42 as above without potion or encounter, default spec-1 Market, no workers anywhere, zero gold, five Free residents and zero common Makers, Luminaries and Merchants. Sync the active cohort count to societyPopulation. Post the lead at spec-1. The operation reports unpaid upkeep and the team total is **0%**. Successful END_WEEK runs with Negotiation 100 versus 50 give first offer prices **4500 versus 5000**. The enabled Market rule already exists on main. The discrepancy comes from the new blanket operating check. Share the enabled-market discount calculation with the views and retain the best-market rule. Cover the unpaid case without changing simulation outcomes.

### P3 · A vanished draft is reported as full and loses its tile label

`packages/ui/src/PostTeam.svelte:43-49`. Draft a post, replace that building with a non-post building and reopen Work. The fallback says every place is taken, the repeated row is empty and Assign still submits the missing tile. Main also permits stale submission but labels the unavailable tile. This is recoverable by choosing another row and the dispatcher protects state. Render one tile-named unavailable choice and reuse it below the select. Preserve the approved refusal behavior for an existing full post.

## Limits

Independent runtime checks used Node 24 in-memory TypeScript loading with workspace import resolution and type-only import elision. No installed project dependencies were present. I did not install any, rerun Vitest, build, browser suites, full smoke or the long bot runs. Packet measurements are attributed above. The draw comparison isolates crime selection and does not assert identical evolving worlds with active training. No code edits or merge.

VERDICT: FAIL

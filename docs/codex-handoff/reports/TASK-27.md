# TASK-27 · Independent G4 review of PR #156 · P7-DESC D2b

| Field | Value |
| --- | --- |
| Inspected commit | `0c57d0d6a260e349d98b7c181cab8458d9656001` (fetched PR head, detached) |
| Tree | `25dd764686b98c92cd3a2d01c8c05d6de9868425` |
| Base | `3e628b3e88464cf55ec9478abfb1e091379ca79b` |
| Mailbox head read | `9accec9a033535e8aed9280491766f1a03721497` · protocol v1.6 |
| Run | 2026-12-22 UTC · GPT-6 Codex Cloud · launched by T3 Claude on TUF |
| Authority | Tân's approved plan at `995e5622`, D2.3–4, Decision 7 and Correction 3 over spec v0.2 §§9, 15. Briefs at `0862ca5b`, `0be91bda`, `b4f2f27e`, `f2f701ef`. |

## Results

| Check | Independent evidence at the inspected head |
| --- | --- |
| Scope | Two commits, exactly the 8 product and 9 test paths released (product +90/−41), +452/−48. Tree equals r2. No D3–5, data, save key, ruleset, command surface, dependency, CI, timeout or threshold changes. Diff check clean. |
| Planned outcomes | In-memory Node trace of both checkouts wrapped the real seeded RNG and compared ordered salt/value pairs, full state, tally and report. All 768 comparisons matched (seeds 0–23 × mind 20/90 × permission off/on × empty/full regulars × city gain 0/3 × two event kinds). Affection 70 isolated the refactor. Of 384 mouth Encounters, 256 gave load 2 and 128 gave 3, always two extra-stream draws. Only harassment creates regulars, observed 56 times. |
| Straying | Independent probabilities for neglected weeks 5–14 were 0, 30, 35, 40, 45, 50, 55, 60, 65, 70 percent, then 70 through 20. Seeds 0–99 at each week gave 914 hits in 1,600 inputs. Zero draws at 5, four per eligible hit or miss thereafter. Mansion, let-go and resolved Encounter excluded. Stopped or cancelled events never enter the resolved set. |
| Effects | Venue, part and XP follow the chance draw. One cheating act on Strangers, +6 Live, +1 Core, load 2, dated recent entry, outsider and strayed counters. No extra draw, regular, discovery, confrontation, absence or direct report. Existing next-week plans survive a stray. Dark uses the remaining weekly allowance before everyday harassment. |
| Requests | 3,000 paired intent cases including 28 tie draws matched base on chosen intent and RNG. Ranking uses the pre-intent band, then Seek Player score and ID, capped at three. Open notices block selection, lock and let-go remove the score row. Mansion and drifts keep ordinary eligibility. Ignored requests expire before reselection, costing 3 base affection each time, so an initially loyal NPC can lose protection. |
| Protection | Above 80 is captured before tier loss. Five draws, same weighted lane, harassment at the post unless that lane explicitly allows an Encounter. Missing grid entries default to false in UI and planner. Earlier Encounters run. A converted Strangers harassment can still acquire a regular at resolution under P7-E. With fixture(1, 42), affection 81, Strangers Live 35 and step seed 180, the five planning draws produced harassment and resolution added r1 at Live 4 with an empty grid. Approval then reads the original event lane, record attribution uses the resolved lane. This does not schedule an Encounter for a new lane. |
| Gate and recovery | All 404 combinations of bond 0–100, flag and Hall/Mansion agreed across onRoute, live validator and guard oracle for a pending plan. 1,818 tier checks across three tiers, 101 affection values and six attractions found no increase. Clearing requires maximum Live below 25 and completed attention. State clears correctly, report does not (P2 below). |
| Commands and safety | Both save codecs round-tripped Planning checkpoints around Peek, Mansion move, Hall return, release and Let her go including the following week. Frozen inputs at maximum safe strayed and self-relief counts returned EXECUTION_ERROR unchanged, with successful controls. Body records and loaded parts are replaced on write. Shared inputs and reverse order passed focused tests. |
| Test integrity | Six focused Vitest files, 210/210, exit 0. N005 and N019 retain Rest and apply the released request rule. W06 checks load before consumption. D2_Y11 retains a positive allowed branch and a separate five-draw assertion. The balance test varies the base rate and uses real body steps, 200 seeds × 104 weeks, four parts. Means 1.0475 at 10% and 45.265 at 50%. D2_Y10 misses the stale report. |

### Seeded play

I ran 104 real End Week and Next Week cycles for each policy and seed (3, 42, 91), two Hall NPCs per run, starting affection 85/20, mind 20/90, lust 90, stocked town and long contracts. I used Talk for attention, ignored requests, answered robberies with let-go and picked the first available crisis option. Both save codecs were checked every 26 weeks. These are stress scenarios, with 624 NPC-weeks per policy.

| Talk frequency | Strays by seed | Dark strays total | Flag clearings | Stale warnings | Final city Corruption by seed |
| --- | --- | --- | --- | --- | --- |
| Weekly | 0 / 0 / 0 | 0 | 0 | 0 | 30 / 30 / 30 |
| Every eighth week starting immediately | 4 / 4 / 4 | 9 | 12 | 3 | 30 / 30 / 30 |
| Never | 6 / 5 / 4 | 7 | 0 | 0 | 31 / 32 / 30 |

Peak city Corruption was 48 in every run. Dark strays did not produce a runaway trend here. Without attention the initially loyal NPC first strayed in simulation weeks 10, 10 and 8. No command progression deadlock occurred. Recovery has a permanent limit under the approved mechanics. Strangers Core reached 28, 51 and 67 in the neglected runs. Once Core reaches 25, neither passive settlement nor pleading can lower Live below 25. Attention alone can never clear that flag. Mansion relocation still closes the route and release remains available. Weekly Talk prevents neglect but does not offset all relationship losses.

## Findings

### P2 · Recovery leaves a warning for a cancelled event

`packages/simulation/src/npc-interaction-week.ts:88-95` retains the warning emitted at `packages/simulation/src/npc-ntr-week.ts:234-235` even after the body step clears strayed and line 90 cancels the plan. `packages/ui/src/report-letters.ts:315` displays that row. The player cannot Peek or Intervene.

1. Use `fixture(1, 1)` in `packages/simulation/src/__tests__/npc-horny-week.test.ts`, set weeksNeglected to 20 and use the real RNG. End Week, then Next Week. The NPC has strayed with Strangers Live 6 and Core 1.
2. Execute NPC_ACTION Talk, then End Week. The NPC is below bond 40, has received attention and has no lane at 25. The returned plan is null, yet interactions.ntr contains a warning about someone lingering at the Retainers' Hall.
3. A shorter reproduction starts at `fixture(1, 3)` with strayed true and Strangers Live 6, Core 0. Talk, End Week, Next Week. The first planning draw is 0.02838034. The plan is gone, both save codecs round-trip, and NTR_CHOOSE peek returns NO_EVENT.

After route cleanup, discard only warning rows for NPCs whose next-week plan was cleared. Preserve all resolved-event rows, other NPCs' warnings and the warning of a surviving plan on a stray. Extend D2_Y10 to check the report as well as planned and choice, keeping D2_Y08 as the positive control.

### P2 · Local End Week medians exceed the D2.4 budget

Reproduce with the measurement entry from `docs/codex-handoff/carry-over/p7desc-d2b-local/end-week-timing.mjs:34-50` at b4f2f27e. I bundled it in memory with esbuild on Node 24.22.3, Xeon Platinum 8573C, 100 NPCs, 32 warmups and 200 timed commands per case. Each paired run exited 1 against the unchanged <50 ms criterion. Ordinary output hashes matched across revisions. The stressed head produced 68 strays.

| Run order | Base ordinary / neglected (ms) | Head ordinary / neglected (ms) |
| --- | --- | --- |
| Head first | 47.10 / 44.60 | 53.96 / 61.36 |
| Base first | 57.84 / 49.84 | 63.02 / 61.86 |

The initial overlapping head run also missed (54.44 / 72.36 ms), so I excluded it from the paired comparison. The Builder's faster result and the variable base mean these measurements alone cannot identify a universal regression. Recheck both revisions on the same idle evidence runner. Profile the new full-roster passes at `packages/simulation/src/npc-ntr-week.ts:203`, `npc-body-week.ts:45` and `npc-interaction-week.ts:90` before optimizing. If route checks dominate, reuse a per-week Hall lookup while preserving the final gate check and draw order. Keep the threshold unchanged.

## Limits

I did not run the full smoke suite or 500-seed guard bot per task. I read the browser test and checked the report payload and UI consumer in code. I ran focused units and independent Node probes (completed correctness probes exited 0), without repeating the full CI suite or download measurement. The play policies sample three seeds and do not exhaust every command sequence. The warning defect alone warrants a fix even if timing passes elsewhere.

VERDICT: FAIL

# TASK-28 · Independent G4 re-review of PR #156 · P7-DESC D2b fix-1

| Field | Value |
| --- | --- |
| Inspected commit | `e9be2678ff0b19583b7d41624100e419aa991ba5` · fetched PR head, detached |
| Tree | `d416b77031a0d9967ad5642798bb8e6cf267e396` |
| Parent | `0c57d0d6a260e349d98b7c181cab8458d9656001` |
| Base | `3e628b3e88464cf55ec9478abfb1e091379ca79b` |
| Mailbox | Read `b7737bffc5414c2be642b70add367685e2440755`. Refreshed to `8b14532ee8da7995469d31b7e42952835c21f2ad` for publication. Task and protocol unchanged. |
| Run | 2026-12-22 UTC · GPT-6 Codex Cloud · launched by T3 Claude on TUF, resumed PR #156 thread |
| Authority | Protocol v1.6, Tân’s approved TASK-27 design including Decision 7 and Correction 3, fix-1 release `ca898bb2`, TASK-27 review `b65b056b` |

## Results

| Check | Evidence |
| --- | --- |
| Scope | One commit, +22/−4, only `packages/simulation/src/npc-interaction-week.ts` and `packages/simulation/src/__tests__/npc-horny-week.test.ts`. Tree matches the release. Diff check exited 0. |
| TASK-27 P2-1 | Fixed. Replayed seed 1 from 20 neglected weeks through a real stray, Next Week, Talk and End Week. Replayed seed 3 starting strayed with Strangers Live 6, Core 0. Both parent reports had one stale warning. Both fixed reports omit the ntr field entirely. All other report data and the entire returned session matched the parent. Both Planning codecs round-tripped. Peek correctly returned NO_EVENT after recovery. |
| Selective removal | Compared parent and head in memory over 1,000 validated three-NPC inputs with step seeds 0–999. Varied roster order, bond, attention and mind, with a due Peek, another due event and a neglected candidate. All sessions matched. Exactly 140 warnings lacked a surviving plan, and removing just those from the parent yielded the complete fixed reports. One case cancelled two warnings. In 88 cases a warning for another NPC survived a cancellation. |
| Retained rows | 103 cancellation cases retained a row for a recovering NPC and 107 retained a tier-up. All peeked, event, caught, confrontation and excuse rows retained their text and order. 376 retained warnings belonged to NPCs who strayed that week. Every final plan in this matrix had one warning. |
| Clearing and empty reports | At `npc-interaction-week.ts:90-101` the loop visits every NPC and skips the helper for null plans. This is equivalent for valid inputs. `packages/core/src/ntr/invariants.ts:48` forbids a choice without a plan, and `npc-ntr-week.ts:207,215` clears both together. A carried plan is still checked. Both the early return and optional field use the filtered length. A quiet one-NPC control returned undefined. Recovery through Talk correctly retains the action row. |
| Test integrity | Replayed the D2_Y10 inputs on both implementations with five forced planning draws per NPC. Live 24 with completed Talk lost the warning only on fix-1. Live 25, refusal and no action kept it. The two-NPC case changed from [A excuse, A warning, B warning] to [A excuse, B warning]. Both changed tests detect the parent defect. |
| Focused units | Vitest ran npc-horny-week, npc-body-balance, npc-body-week, npc-bonds-week, npc-intents, npc-ntr-behaviour, npc-ntr-command and npc-ntr-imports. 286/286 in eight files, exit 0. Independent replay, comparison and control probes exited 0. |

### TASK-27 P2-2 · Timing

I withdraw the performance objection. I recomputed medians from the 200 samples per case in `carry-over/p7desc-d2b-local/`. The paired cloud results and the clean TUF fix-1 evidence meet the unchanged 50 ms budget. The earlier container measurements were too variable to establish a PR defect.

| Evidence | Ordinary ms | Neglected ms |
| --- | ---: | ---: |
| Cloud base, runs 1 and 2 | 25.41 / 25.04 | 25.41 / 24.94 |
| Cloud parent, runs 1 and 2 | 24.80 / 25.23 | 26.43 / 25.84 |
| TUF parent, r2 | 28.48 | 28.52 |
| TUF fix-1, exact head and tree | 28.34 | 29.27 |

The cloud fix1.json records the parent with two modified files. I used the clean `fix1/end-week-timing.json` at mailbox `8b14532e` for the exact revision. It records 68 strays in the neglected case.

## Findings

No blocking finding remains in PR #156. Household departures precede interaction planning. Later Mansion, recovery, purse and acquisition steps do not cancel surviving NPC warnings or request notices. I found one separate report inconsistency outside the PR.

### P3 · A fatal wound can leave a cancelled crisis card in the report (pre-existing, nonblocking)

`packages/simulation/src/crisis-week.ts:35-41` opens a Demand card. Later, `packages/simulation/src/character-life-command.ts:136-139` sets the stage to fallen and clears pendingCard on death from wounds. The returned crisis report still has stageAfter and cardOpened equal to demand. The fallen screen takes precedence at `packages/ui/src/TileManagement.svelte:292-294`, limiting the impact to report consumers.

Reproduce by loading `packages/persistence/src/__tests__/fixtures/society-v15/life-crime-wound.json`. Set health to 20, crisis stage to warning, hunger streak to demandHungerWeeks minus one, all satisfaction values to zero, food and wheat to zero and workers at field-1 and plain-1 to zero. Round-trip the Planning save and end the week. The 20-point wound leaves fallen/null in state and demand/demand in the report. At health 21 the Demand card survives and the report agrees. Both complete command results matched main exactly.

Handle separately by reconciling the crisis report with the final stage and clearing cardOpened on fatal wounds. Cover both health values and preserve the actual hunger and crime history.

## Limits

Per TASK-28 I did not rerun full smoke or the 500-seed guard bot. I audited raw timing samples without rerunning the benchmark locally. The cancellation search covered the End Week dispatcher and report producers, with targeted runtime probes. It was not an exhaustive exploration of every possible city state.

VERDICT: PASS

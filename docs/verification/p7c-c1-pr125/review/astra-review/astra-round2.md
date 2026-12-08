VERDICT: PASS

# PR #125 · P7-C C1 · Independent review, round 2

Astra · 2026-12-08 · [PR #125](https://github.com/tanntran2000/Build-Settlement/pull/125)

Both round 1 defects are closed at `d283e53854a8712476379f893fda5768615feb98`, tree `532ed4e628d134ff066fcbecbb7f93cfa501f1a4`. This verdict covers the Correction 3 code review. Full smoke at this head exited 1. The subsequent 180 s Playwright edit is outside this commit and has a separate reviewer.

| Reference | Commit |
|---|---|
| Direct parent and RED baseline | `f82ad7483d59710849432a8480372754212f4224` |
| PR base | `4f31c51572b889b0630cf0df0eef57ce7ff08d65` |
| Binding Correction 3, items 1–3 | `00d0a4ad7224b45e59252f68613d5681b6f68cd1`, `docs/superpowers/plans/2026-12-07-p7c-npc-player.md:208` |

## P1 · Closed — Order rest restores the post in the closing week

P7-A applies ordinary rest first. At Stress 100 the ordinary −5 leaves the exhausted NPC at 95. C1 applies the neutral −15, reaches the inclusive threshold of 80, sets `working`, records one recovery and clears `orderedRest`. The assignment survives, so her skills contribute to the next opening. With an opening of 85, P7-A reaches 80 and records recovery itself. C1 takes Stress to 65, sees that she already works, and skips its recovery event. Above the threshold C1 leaves the working flag alone. Both paths pass the same closing world week to the same history writer, which increments the counter once and appends one capped recent entry. See `packages/core/src/data/npc-life.json:65,68`, `packages/simulation/src/npc-life-week.ts:8–13,24–33`, `packages/simulation/src/character-life-command.ts:120–133`, `packages/simulation/src/npc-interaction-week.ts:14–23` and `packages/core/src/trial/items.ts:192–194`.

When C1 adds a recovery, the dispatcher preserves P7-A's exhausted and birthday lists, supplies empty lists if the block was absent, and combines both sources of recovered IDs with a Set and a string sort. It freezes all three arrays, the block and the enclosing report. With zero C1 recoveries, the dispatcher skips the entire merge. The collector is returned separately from the interactions report, so weeks without a C1 recovery keep the prior report fields and serialization order. The mixed-ID ordering and this byte-preservation conclusion follow from the production branches. The new regression uses one NPC. See `packages/simulation/src/character-life-command.ts:122–140` and `packages/simulation/src/npc-interaction-week.ts:25–30`.

The two-case regression uses the portable importer and command dispatcher. It checks final Stress, work eligibility, exactly one dated recent event and counter increment, the report entry, freezing, and the post's actual skills. On the parent, the first case passed the Stress assertion and then failed because the NPC still had `working === false`. See `packages/simulation/src/__tests__/npc-interaction-simple.test.ts:49–57,70–76,470–488` and `delivery/runner/red-astra-1.txt:28–40`.

## P2 · Closed — action stat writes truncate the sum

The nine immediate additive writes cover Talk familiarity and trust, Gift affection, Praise respect and Mind, and Discipline fear, resentment, obedience and Mind. Each truncates the sum of the old value and the effective delta before clamping to [0, 100]. Deferred Order rest Stress uses the same operation. Praise's recognition assignment is already the integer 100. Trait scaling keeps its existing integer-delta semantics. See `packages/simulation/src/npc-interaction-command.ts:11,40–63`, `packages/simulation/src/npc-interaction-week.ts:16–17` and `packages/core/src/interaction/rules.ts:20–29`.

The regression imports familiarity 50.5 through the real v16 codec, dispatches Talk, requires exactly 53 and an integer, compares the full next state, and re-exports the source to check its bytes. The parent produced 53.5. The five-file delta contains no edits to validators, upgrade code, codecs or saved fixtures. See `packages/simulation/src/__tests__/npc-interaction-simple.test.ts:64–76,492–503` and `delivery/runner/red-astra-1.txt:47–59`.

## P3 · Neither prior observation worsened

The stale test title still says ruleset 15 while its assertion expects 16 at `packages/persistence/src/__tests__/society-v9-fixture.test.ts:7`. The portable import/export size boundary still applies at `packages/persistence/src/character-life-save.ts:22,30,41–43`. The 100-NPC round-trip test retains its 1,048,576-byte ceiling, import equality, record byte equality and full-history checks at `packages/simulation/src/__tests__/npc-interaction-imports.test.ts:207–212`. Its only edit is the owner-authorized 60000 ms timeout on line 214.

## Scope and execution evidence

The complete parent-to-head diff contains five modified files, all under `packages/simulation/src/`. The test diff adds two cases without changing any existing assertion. All ten old/new blobs use LF line endings. The raw diff retains mode 100644 on every path, the CR searches matched zero paths in either tree, and `git diff --check` exited 0.

| Changed path under that directory | Added | Removed |
|---|---:|---:|
| `npc-interaction-week.ts` | 12 | 5 |
| `npc-interaction-command.ts` | 9 | 9 |
| `character-life-command.ts` | 6 | 0 |
| `__tests__/npc-interaction-simple.test.ts` | 35 | 0 |
| `__tests__/npc-interaction-imports.test.ts` | 1 | 1 |

I read the execution logs. The Tester retained the working tree throughout this review.

| Supplied runner evidence | Recorded outcome |
|---|---|
| `delivery/runner/red-astra-1.txt:1–19,28–48,67` | At the parent tree, the two selected regressions failed for the predicted reasons. Seventeen tests were filtered out. Vitest exited 1. |
| `delivery/runner/gates-c1-3b.txt` | At the reviewed head and tree, gates 1–7 each exited 0. Vitest reported 3,765/3,765 passing in 185 files. |
| `delivery/runner/smoke-c1-3b.txt` | At the same head and tree, 473 Playwright tests passed and one timed out at 60 s. Smoke exited 1. G5 remains open. |

## Reviewer command record

Commands below are the read-only repository inspection and evidence reads I ran, with their exit codes. The requested external verdict file was the sole document written. CR searches exited 1 with empty output, meaning no match.

```text
[0] git fetch origin
[0] git show -s --format='%H %T %P %s' d283e53854a8712476379f893fda5768615feb98 f82ad7483d59710849432a8480372754212f4224 4f31c51572b889b0630cf0df0eef57ce7ff08d65 00d0a4ad7224b45e59252f68613d5681b6f68cd1
[0] git diff --no-ext-diff --no-textconv --numstat f82ad74 d283e53
[0] git diff --no-ext-diff --no-textconv f82ad74 d283e53
[0] git show --stat --oneline 00d0a4ad7224b45e59252f68613d5681b6f68cd1
[0] Get-Content -Encoding UTF8 -Raw -LiteralPath 'C:/Users/Admin/.t3/local-drafts/p7c-prC1/astra-review/astra-round1.md'
[0] Get-Content -Encoding UTF8 -Raw -LiteralPath 'C:/Users/Admin/.t3/local-drafts/p7c-prC1/delivery/runner/red-astra-1.txt'
[0] Get-Content -Encoding UTF8 -Raw -LiteralPath 'C:/Users/Admin/.t3/local-drafts/p7c-prC1/delivery/GREEN-REPORT.md'
[0] git show d283e53:packages/simulation/src/character-life-command.ts
[0] git show d283e53:packages/simulation/src/npc-life-week.ts
[0] git show d283e53:packages/simulation/src/npc-interaction-command.ts
[0] git show d283e53:packages/simulation/src/npc-interaction-week.ts
[0] git show d283e53:packages/core/src/interaction/rules.ts
[0] git show d283e53:packages/simulation/src/__tests__/npc-interaction-simple.test.ts
[0] git show d283e53:packages/simulation/src/__tests__/npc-interaction-imports.test.ts
[0] git show --format=fuller 00d0a4ad -- docs/superpowers/plans/2026-12-07-p7c-npc-player.md
[0] git diff --check f82ad74 d283e53
[1] git grep -a -l -F -e "`r" f82ad74 -- packages/simulation/src/character-life-command.ts packages/simulation/src/npc-interaction-command.ts packages/simulation/src/npc-interaction-week.ts packages/simulation/src/__tests__/npc-interaction-simple.test.ts packages/simulation/src/__tests__/npc-interaction-imports.test.ts
[1] git grep -a -l -F -e "`r" d283e53 -- packages/simulation/src/character-life-command.ts packages/simulation/src/npc-interaction-command.ts packages/simulation/src/npc-interaction-week.ts packages/simulation/src/__tests__/npc-interaction-simple.test.ts packages/simulation/src/__tests__/npc-interaction-imports.test.ts
[0] Get-Content -Encoding UTF8 -LiteralPath 'C:/Users/Admin/.t3/local-drafts/p7c-prC1/delivery/runner/red-astra-1.txt'
[0] git grep -n -e 'stressResume' -e 'restDrop' -e 'npcLife: Object.freeze' -e 'npcLife.exhausted' d283e53 -- packages/core/src packages/simulation/src
[0] git diff --raw --no-abbrev f82ad74 d283e53
[1] git grep -a -l -P '\x0d' f82ad74 -- packages/simulation/src/character-life-command.ts packages/simulation/src/npc-interaction-command.ts packages/simulation/src/npc-interaction-week.ts packages/simulation/src/__tests__/npc-interaction-simple.test.ts packages/simulation/src/__tests__/npc-interaction-imports.test.ts
[1] git grep -a -l -P '\x0d' d283e53 -- packages/simulation/src/character-life-command.ts packages/simulation/src/npc-interaction-command.ts packages/simulation/src/npc-interaction-week.ts packages/simulation/src/__tests__/npc-interaction-simple.test.ts packages/simulation/src/__tests__/npc-interaction-imports.test.ts
[0] git grep -n -e 'dormant' -e 'npcCityPostActive' -e 'postSkills\[' d283e53 -- packages/core/src/trial/items.ts
[0] git grep -n -e 'SAVE_TOO_LARGE' -e 'uses ruleset 15' -e 'tile-society-16' d283e53 -- packages/persistence/src/character-life-save.ts packages/persistence/src/__tests__/society-v9-fixture.test.ts
[0] Select-String -LiteralPath 'C:/Users/Admin/.t3/local-drafts/p7c-prC1/delivery/GREEN-REPORT.md' -Encoding UTF8 -Pattern 'd283e53|3,765|3765|unit-all-\d+\.txt|red-astra' | Select-Object -First 22
[0] git grep -n -e 'function runHouseholdWeek' -e 'life.working =' d283e53 -- packages/simulation/src/household*
[0] git grep -n -e 'stressRest' d283e53 -- packages/core/src/data/npc-life.json
[0] git show d283e53:packages/simulation/src/household-week.ts
[0] git show d283e53:packages/persistence/src/character-life-save.ts
[0] Get-Content -Encoding UTF8 -LiteralPath 'C:/Users/Admin/.t3/local-drafts/p7c-prC1/delivery/runner/gates-c1-3b.txt' | Select-String -Pattern '^HEAD:|^Tree:|^Command:|Exit code:|3765 passed|185 passed|npc-interaction-simple.test.ts'
[0] Get-Content -Encoding UTF8 -LiteralPath 'C:/Users/Admin/.t3/local-drafts/p7c-prC1/delivery/runner/smoke-c1-3b.txt' | Select-String -Pattern '^HEAD:|^Tree:|^Command:|Exit code:|473 passed|1 failed|Test timeout of'
```

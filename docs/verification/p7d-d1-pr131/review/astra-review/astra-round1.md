VERDICT: FAIL

# PR #131 · Independent review, round 1

Reviewer: Astra · 2026-12-13  
Base: `c0061fe55cccb49171a696103fa358d15d30fe69`  
Head: `92b91f9ed01d91c5f57fbc91aebcbb37259e459f`  
Tree: `8511d496aac89d06a44725b546b3615f405635af`  
Spec: `4881a19` · Plan and Corrections 1–13: `7af6f6a5ed838f4d678f428be6871f01cb020449`

## Findings

**P1 — A historical IndexedDB slot can silently lose its bonds on the next save.** In `packages/persistence/src/session-records.ts:209–216`, the reader fetches `world:bonds` only for the current ruleset. An otherwise valid v16 slot with a surviving, nonempty `world:bonds` row passes the generic schema-version and uniqueness check at line 109. The reader drops that row from the state it passes to the upgrade. `packages/persistence/src/upgrade-v16.ts:65` then supplies an empty array. Continue can return success, and a later save can replace the original nonempty row with the empty one (`packages/ui/src/character-life-session.ts:65`, `packages/ui/src/indexeddb-store.ts:29–31`). The read itself leaves the stored bytes intact. This concerns a mixed-version slot. A genuine v16 slot has no such row.

Correction 1 item 2 (plan line 233) specifies the historical row layout. `STEP0-HOLD.md:159` requires rejecting injected v17 fields before adding defaults. The portable reader already enforces this at `packages/persistence/src/upgrade-v16.ts:62`. Apply the same rule at record reconstruction for v14/v15/v16. Reject the unexpected row with `StoreRecordError.ref === 'world:bonds'`. U005 at `packages/persistence/src/__tests__/upgrade-v16.test.ts:152` generates its historical controls with the writer, which always omits the row. Add the mixed-row case to that test and check that it leaves the prior rows intact.

**P2 — Some malformed v17 values bypass the promised row diagnostic.** `packages/persistence/src/session-records.ts:210` clones the row value before validating it. The exported reader accepts `StoredRecord.value: unknown` (`packages/persistence/src/game-store.ts:3`). A direct caller providing an array containing an uncloneable value gets a native clone error before the `StoreRecordError('world:bonds')` at line 212. Cloning can also normalize a malformed object before the closed-shape validator sees it. Validate the original value and week bound first, then detach the accepted value. The existing final clone at line 218 already detaches the returned state. Extend U005 at line 145 to pin the diagnostic. This case concerns the record-reader API. Ordinary IndexedDB writes already exclude uncloneable values.

**P2 — The committed golden verification tool requires the Builder’s private directory.** `packages/simulation/src/__tests__/fixtures/p7d-d1-path-diff.ts:101–103` unconditionally writes the delivery copy to a hard-coded Windows path, including in verification mode. On a clean checkout without that directory the final write fails after the comparisons succeed. Keep the repository proof reproducible by itself and let the delivery run supply its copy destination. The committed fixture and golden contents match the approved changes.

**P3 — The UI carry test could detect a reset to defaults.** The positive current-session case in `packages/ui/src/__tests__/v16-load.test.ts:97–102` uses an upgraded fixture with empty bonds and zero road. A load implementation that reset either field would pass that comparison. Give the current v17 fixture one valid bond and a nonzero valid road and retain the full-result and JSON comparisons. The product paths inspected carry both fields correctly.

## Other review results

| Requested check | Evidence at the reviewed head |
|---|---|
| Scope and encoding | 97 paths, 24 additions and 73 modifications, +1,606/−228. The Step 0 inventory accounts for 93 paths including Correction 1. The remaining four are `TileManagement.svelte` (C8), `world-npc-session.test.ts` (C9), `npc-interaction-week.test.ts` (C10), and `storage.spec.ts` (C12). The runner list and diff agree in both directions. Out-of-scope paths: **none**. No workflow, manifest, lockfile or dependency changed. Neither revision’s affected blobs contained CR line endings. The same three files retained their BOM at both revisions: `session-records.ts`, `session-records.test.ts`, and `character-life-session.ts`. |
| Determinism | `packages/core/src/world/npc-generator.ts:142` invokes the new draw after the old profile draws. `packages/core/src/bonds/secrets.ts:6–8` creates a separate stream with the world seed and NPC id plus `:secret`. Migration uses the saved world seed, NPC id and city week (`upgrade-v16.ts:30–33`). No new gameplay draw reads a clock or uses `Math.random`. The frozen generator blob is unchanged since RED. Its independently checked SHA-256 is `259bacf455ae0ea82bff710f40edcf9381826d380e59c7680e78e84e60672ebe`. S002/S003 at `npc-bonds-state.test.ts:57,82` cover all 150 projected outputs, repeated generation and 2,000 secret draws. |
| State, commands and architecture | `packages/core/src/bonds/invariants.ts:37–55` checks membership, canonical order, unique pairs, safe integer bounds, degree and lover limits. `world/npc.ts:70–75,99–101` and `character/validate.ts:125–134` enforce time bounds in context. The player validator includes the road. The command dispatcher validates input, operates on detached output and checks the final live state. `packages/simulation/src/world-npc-apply.ts:18–20` makes one joint clone of NPCs and bonds. The 15-call pin at `end-week-checks.test.ts:96,109` remains. The UI dispatches commands without introducing UI dependencies into core or simulation. |
| Persistence | Ruleset 17 is consistent across the trial, tuning and validator. The v14 → v15 → v16 → v17 chain captures detached input and adds the saved-week arc/secret, null refusal week, empty bonds and zero road. Normal historical rows are read without rewriting. Missing v17 rows and ordinary malformed bond data report `world:bonds` (`session-records.ts:109–110,209–212`). World import checks exactly city and outside for historical and current inputs (`upgrade-v16.ts:50`, `world/session.ts:39`, `world-session-save.ts:78`). Character Life and NPC-world remain distinct. See P1/P2 for the record-reader exceptions. |
| UI | `packages/ui/src/TileManagement.svelte:88,120,152,197,209,217,251,272,292,327,334–335` carries bonds through dispatch, command results, autosave, export, import, explicit save, menu save and component updates. `character-life-session.ts:51–53` keeps the loaded player, including road. `world-npc-session.ts:18` returns detached bonds. Inspection of the other UI projections found no full-session rebuild dropping either field. |
| Tests, catalog and fixtures | All 48 modified pre-existing test files are accounted for: 45 in Step 0 plus C9/C10/C12. No weakened assertion, timeout or budget found. The 49→101 growth pin is C2. The separate 116→139 per-NPC interaction pin is expressly approved in Step 0 §8. The 100-NPC case checks 250 unique bonds, degree five, ≤1,048,576 bytes and exact record/portable round trips (`npc-interaction-imports.test.ts:216–225`). C3 retains full-value and byte comparisons. The committed catalog matches the supplied expected object. Independently projecting the D1 fields and ruleset changes out of the ten v17 fixtures and three golden scenarios recovered the base content. All older fixture paths are untouched. |

## Execution evidence

This was a static review of Git objects. The Builder’s exact-head logs record exit 0 for gates 1–7, 3,929/3,929 unit tests, 154/154 architecture tests, and exit 0 for smoke, 506/506. I read the evidence and did not execute the suites or the repository verification tool. GitHub’s required quality gate was in progress when queried. The Tester’s independent rerun was pending in the handoff. No PR comment, repository file update, or worktree operation was performed.

## Commands run

The first command was `git fetch origin` (exit 0). The commands below use B, H and D to abbreviate the base, head and plan SHAs above. PATHS expands to the 97 paths printed by the name-status command. Git grep exited 1 for the two CR searches (no matches) and for the literal export-name lookup in the barrel files (the wildcard re-exports were then confirmed). Other inspection commands exited 0.

```text
git show D:docs/superpowers/plans/2026-12-12-p7d-intents-bonds.md
git diff --name-status B H
git cat-file -p H
git show 4881a19:docs/superpowers/specs/2026-12-12-p7d-intents-bonds-design.md
Get-Content -Encoding UTF8 -Raw -LiteralPath 'C:/Users/Admin/.t3/local-drafts/p7d-prD1/STEP0-HOLD.md'
Get-Content -Encoding UTF8 -Raw -LiteralPath 'C:/Users/Admin/.t3/local-drafts/p7d-prD1/delivery/GREEN-REPORT.md'
Get-Content -Encoding UTF8 -Raw -LiteralPath 'C:/Users/Admin/.t3/local-drafts/p7d-prD1/EXPECTED-npc-bonds.json'
Get-Content -Encoding UTF8 -Raw -LiteralPath 'C:/Users/Admin/.t3/local-drafts/p7d-prD1/delivery/runner/p7d-d1-run.json'
Get-Content -Encoding UTF8 -Raw -LiteralPath 'C:/Users/Admin/.t3/local-drafts/p7d-prD1/STEP0-byte-inventory.json'
git diff -U3 B H -- 'packages/*/src/**' ':!**/__tests__/**'
git diff -U0 B H -- ':(glob)**/*.test.ts' ':(glob)**/*.spec.ts'
git diff --check B H
git show B:packages/core/src/world/npc-generator.ts
git show H:packages/simulation/src/__tests__/npc-bonds-imports.test.ts
git show H:packages/core/src/bonds/__tests__/npc-bonds-data.test.ts
git show H:packages/persistence/src/__tests__/upgrade-v16.test.ts
git show H:packages/simulation/src/__tests__/fixtures/p7d-d1-path-diff.ts
git show H:packages/core/src/data/npc-bonds.json
git show H:packages/core/src/world/npc.ts
git show H:packages/simulation/src/character-life-command.ts
git show H:packages/core/src/world/npc-generator.ts
git show H:packages/core/src/world/arrays.ts
git show H:packages/core/src/domain/canonical-state.ts
git show H:packages/ui/src/__tests__/v16-load.test.ts
git show H:packages/core/src/bonds/__tests__/npc-bonds-state.test.ts
git show H:packages/simulation/src/world-npc.ts
git show H:packages/persistence/src/session-records.ts
git show H:packages/persistence/src/upgrade-v14.ts
git show H:packages/core/src/character/validate.ts
git show H:packages/core/src/world/npc-life.ts
git show H:packages/persistence/src/game-store.ts
git show H:packages/simulation/src/household-week.ts
git show H:packages/ui/src/indexeddb-store.ts
git show H:packages/persistence/src/world-session-save.ts
git show H:packages/simulation/src/npc-acquisition.ts
git show H:packages/simulation/src/__tests__/end-week-checks.test.ts
git show H:packages/ui/src/character-life-session.ts
git grep -l -P '^\x{FEFF}' B -- PATHS
git grep -l -P '\r$' H -- PATHS
git diff --raw --no-abbrev 428159d H -- packages/core/src/bonds/__tests__/fixtures/generator-v16.json
git grep -l -P '^\x{FEFF}' H -- PATHS
git grep -l -P '(?<!\r)$' B -- PATHS
git diff --shortstat B H
git grep -l -P '\r$' B -- PATHS
git show -s --format='%H %T' origin/feat/p7d-d1-bonds-state
git grep -l -P '(?<!\r)$' H -- PATHS
git grep -n -E 'recordsToSession|StoreRecordError' H -- 'packages/ui/src/*.ts' ':!**/__tests__/**'
git grep -n -E 'npcs[ ,}:]|\.npcs|player: *\{' H -- packages/ui/src ':!**/__tests__/**'
git show --raw --no-abbrev --format= 428159d -- packages/core/src/bonds/__tests__/fixtures/generator-v16.json
git grep -n -E 'recordsToSession|sessionToRecords' H -- packages ':!**/__tests__/**'
git show -s --format='%h %p %T %s' 428159d f8fce38 6e1123b 92b91f9
git diff --summary B H
git grep -n -E 'V1[56]_RULESET|tile-society-16' H -- packages ':!**/__tests__/**' ':!**/*.json'
git grep -n -E '250|1048576|1_048_576|60000|toBe\(139\)' H -- packages/simulation/src/__tests__/npc-interaction-imports.test.ts
git show H:packages/simulation/src/world-npc-apply.ts
git show H:packages/ui/src/TileManagement.svelte
git show H:packages/simulation/src/__tests__/fixtures/p7d-d1-path-diff.txt
git grep -n -E 'value.*structuredClone|structuredClone.*value|recordsToSession' H -- packages/persistence/src/__tests__/session-records.test.ts
git show H:packages/simulation/src/__tests__/npc-interaction-imports.test.ts
gh api repos/tanntran2000/Build-Settlement/pulls/131 --jq '[.number, .state, .base.sha, .head.sha, .changed_files, .additions, .deletions] | @tsv'
git diff 4881a19 D -- docs/superpowers/specs/2026-12-12-p7d-intents-bonds-design.md
Test-Path -LiteralPath 'C:/Users/Admin/.t3/local-drafts/p7d-prD1/astra-review/astra-round1.md'
git show H:packages/core/src/bonds/invariants.ts
Get-FileHash -Algorithm SHA256 -InputStream ([IO.MemoryStream]::new([Convert]::FromBase64String((gh api repos/tanntran2000/Build-Settlement/git/blobs/f342269624e0d91095e2d092546a9e9c536ecb8d --jq .content | Out-String)))) | Select-Object -ExpandProperty Hash
git grep -n -A40 'function isMansionState' H -- packages/core/src/mansion
git show B:packages/persistence/src/__tests__/fixtures/society-v16/life-5-weeks.json
git show B:packages/persistence/src/__tests__/fixtures/society-v16/life-crime-death.json
git show H:packages/persistence/src/__tests__/fixtures/society-v17/life-crime-wound.json
git show B:packages/persistence/src/__tests__/fixtures/society-v16/life-crime-raid.json
git show B:packages/persistence/src/__tests__/fixtures/society-v16/life-crime-wound.json
git show H:packages/persistence/src/__tests__/fixtures/society-v17/life-demand-card.json
git show B:packages/persistence/src/__tests__/fixtures/society-v16/life-crime-robbery.json
git show H:packages/persistence/src/__tests__/fixtures/society-v17/life-5-weeks.json
git show H:packages/persistence/src/__tests__/fixtures/society-v17/life-crime-death.json
git show H:packages/persistence/src/__tests__/fixtures/society-v17/life-crime-raid.json
git show H:packages/persistence/src/__tests__/fixtures/society-v17/life-laws.json
git show B:packages/persistence/src/__tests__/fixtures/society-v16/life-new-game.json
git show H:packages/persistence/src/__tests__/fixtures/society-v17/life-new-game.json
git show H:packages/persistence/src/__tests__/fixtures/society-v17/life-crime-robbery.json
git show B:packages/persistence/src/__tests__/fixtures/society-v16/life-rebellion-last-week.json
git show B:packages/persistence/src/__tests__/fixtures/society-v16/life-demand-card.json
git show B:packages/persistence/src/__tests__/fixtures/society-v16/life-laws.json
git show B:packages/simulation/src/__tests__/fixtures/catalog-golden.json
git show H:packages/persistence/src/__tests__/fixtures/society-v17/life-rebellion-last-week.json
git show H:packages/persistence/src/__tests__/fixtures/society-v17/new-game.json
git show B:packages/persistence/src/__tests__/fixtures/society-v16/new-game.json
git show H:packages/simulation/src/__tests__/fixtures/catalog-golden.json
Get-Content -Encoding UTF8 -LiteralPath 'C:/Users/Admin/.t3/local-drafts/p7d-prD1/delivery/runner/d1-smoke-4.txt' -Tail 12
git grep -n -E 'to(HaveBeenCalledTimes|Be)\(15\)|extra copy' H -- packages/simulation/src/__tests__/end-week-checks.test.ts
git grep -n -e 'recordsToSession' -e 'isNpcBondList' H -- packages/persistence/src/index.ts packages/core/src/index.ts
Get-Content -Encoding UTF8 -LiteralPath 'C:/Users/Admin/.t3/local-drafts/p7d-prD1/delivery/runner/d1-gates-3.txt' -Tail 15
gh api repos/tanntran2000/Build-Settlement/commits/H/check-runs --jq '.check_runs[] | [.name,.status,.conclusion,.html_url] | @tsv'
git grep -n -A11 'function isWorldSessionState' H -- packages/core/src
git grep -n -e 'POST_TASK1_END_WEEK_CLONES' -e 'STALE_COMMAND' H -- packages/simulation/src/__tests__/end-week-checks.test.ts packages/simulation/src/__tests__/npc-bonds-imports.test.ts
git grep -n -e 'session-records' -e 'bonds/invariants' H -- packages/persistence/src/index.ts packages/core/src/index.ts
Get-Content -LiteralPath 'C:/Users/Admin/.t3/local-drafts/p7d-prD1/delivery/runner/d1-gates-3.txt' -Encoding UTF8 | Select-String -Pattern '^Exit code:|^Command:|Tests +[0-9,]+ passed|^# pass '
```

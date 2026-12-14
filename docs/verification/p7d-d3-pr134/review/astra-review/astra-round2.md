VERDICT: PASS

# P7-D D3 independent source review, round 2

Reviewer: Astra · 2026-12-14 UTC. The fetched branch `feat/p7d-d3-arcs-secrets` resolves to `79fca36ea2cfe7266427bc8f782d59cbc6be96c9`, tree `2bc2d4834c56fd369a5402456f89d902ffe454fd`. Its sole parent is the round 1 head `fa660caa5097cc018e34a2e1ddc6c5afe110ee6e`. D3 base is `5e9c7760ddf411750584b7699532cba99f72f7ea`. The prior review's SHA-256 matches the supplied value. The open-PR GET returned no rows at lookup time.

## P1 · Both round 1 blockers closed

1. **Secret answers preserve unrelated counters.** At `packages/simulation/src/npc-secret-command.ts:30–34`, the command clones the session and each NPC, then copies the target's counter map before entering the effects loop. The Trust write at line 40 therefore cannot change the values used for the checked counter increment at lines 44–45. Validation precedes publication at line 47. S026 deliberately shares a revealed spy's relationship record with its counters. It checks input state and saved bytes, the entire old counter map plus exactly one `secret.accept`, relationship Trust 60, and counter Trust 50. It compares the **whole successful command result** and serialized next state live versus after a JSON save round trip (`packages/simulation/src/__tests__/npc-secrets.test.ts:258–267`; real codec and public command helpers at lines 37–40). The Builder's parent RED log records the first failure at line 264, actual 60 versus expected 50.
2. **Light eligibility uses opening affection.** At `packages/simulation/src/npc-interaction-command.ts:14–25`, the helper reads the trait and eligible non-target IDs from the command input. It copies each eligible recipient's relationship and clamps the resentment write on the detached result. The successful-force and Discipline callers pass both the clone and the original state at lines 131/148 and 179/214. A033 fixes the force outcome, starts the slave target and bystander on a shared affection-59 record, checks the forced Date log and target affection 64, and compares the target relationship with the no-trait control. It subtracts bystander resentment in that control from the Light result separately for live and reloaded input, checks the inputs, and requires exactly `[0, 0]` (`packages/simulation/src/__tests__/npc-arcs.test.ts:383–402`; real codec at lines 48–49). The Builder's parent RED log records the first failure at line 402, actual `[2, 0]`. Existing A020 also requires the positive effect at opening affection 60 for tiers 1 and 3 (lines 247–255), so disabling the hook would fail coverage.

## P2 · No findings

The fix adds no clock, random draw, unchecked stat update or input mutation. Both command paths retain their existing validation and failure behavior. The Light ID set is local to one invocation. The comparison against a no-trait control isolates the new effect even when the older target write propagates through a shared relationship.

## P3 · Existing notes retained

- Departure coverage remains the round 1 note. The removal paths and End Week ordering are unchanged (`packages/simulation/src/npc-acquisition.ts:125–143`, `packages/simulation/src/household-week.ts:54–87`, `packages/simulation/src/character-life-command.ts:115–149`). The two appended command tests do not exercise same-week departure.
- The two roster sorts remain at `packages/simulation/src/npc-arcs-week.ts:16,38`. Claude's independent run and new-head 100-NPC End Week median are separate, pending evidence as of the handoff. C28 sets a median under 50 ms and a HOLD on a miss. This source verdict does not certify that measurement or G5 readiness.

## Scope and round 1 acceptance

Binding plan `e0b4fcc:docs/superpowers/plans/2026-12-12-p7d-intents-bonds.md:423–430`. Owner decision verbatim: “Sửa cả 2 P1 (Recommended)”.

| Round 1 acceptance area | Round 2 evidence |
|---|---|
| Scope and commit split | Full base-to-head numstat contains the same 15 paths as the D3 allowlist. The sole intervening commit changes four existing entries, +42/−5. The interaction command is +7/−5, secret command +1/−0, arc tests +22/−0, and secret tests +12/−0. Both test hunks append after the prior EOF. No existing assertion, file mode or threshold changed. Both diff whitespace checks exited 0. The search of all eight parent/head blobs found neither CR nor U+FEFF. |
| Arcs, road, reveal and randomness | The object diff excluding the four fix paths is empty (exit 0), covering arc advancement, trait replacement, weekly ordering, reveal gates, seeded draws and catalog data. The full fix diff in the two command files has no hunk in those mechanisms. |
| Decision 11 and R-038 | Only the Light helper and its two call sites change. Admission, Dark effects and neglect retain round 1 acceptance. The pre-existing command clones, target relationship writes and the recipient copy/clamp remain as reviewed. A033 checks the incremental Light effect and leaves legacy R-038 target-write semantics intact. |
| Answers, money and errors | The only secret-command hunk adds the pre-effect counter copy. The guards, wage calculation, reservation, clamps, safe revision and counter increments, dispatcher and validation retain their round 1 behavior. S026 closes the remaining within-NPC replay case. |
| Persistence and test integrity | No codec, schema, existing test body, fixture adjustment or C033 expectation changed in the fix. The two append-only tests run through the public command and real codec. |

## Execution evidence and provenance

I inspected the Builder's raw `delivery/runner/fix1-red.txt`. Against parent product code with the new tests present, Vitest exited 1 with both specified assertion failures and 57 tests filtered by name. The Builder's pre-commit GREEN log records 59/59 across both files, exit 0. At the committed head and tree above, `fix1-gates.txt` records seven exits of 0, architecture 154/154 and unit 4,054/4,054. `fix1-smoke.txt` records 506/506 and exit 0. These are Builder executions. My independent verification used file reads and Git objects. I did not execute a test, build, runner or timing probe.

## Commands run by the reviewer

Commands below are grouped by inspection batch. All returned exit 0 except the CR/BOM Git search, which returned 1 with no matches. The sole output file is this requested UTF-8 draft. The final read-back and SHA-256 commands follow the inspection commands.

```powershell
git fetch origin
git show -s --format='%H %T %P %s' 79fca36 fa660ca 5e9c776 e0b4fcc origin/feat/p7d-d3-arcs-secrets
git diff --no-ext-diff fa660ca 79fca36
Get-Content -Raw -Encoding UTF8 -LiteralPath 'C:/Users/Admin/.t3/local-drafts/p7d-prD3/astra-review/astra-round1.md'
Get-Content -Raw -Encoding UTF8 -LiteralPath 'C:/Users/Admin/.t3/local-drafts/p7d-prD3/delivery/ASTRA-FIX1-REPORT.md'
git diff --numstat 5e9c776 79fca36
git grep -n -i -e 'Correction 28' -e '15.path' -e 'fa660ca' e0b4fcc -- docs/superpowers/plans/2026-12-12-p7d-intents-bonds.md
Get-FileHash -Algorithm SHA256 -LiteralPath 'C:/Users/Admin/.t3/local-drafts/p7d-prD3/astra-review/astra-round1.md'
git show 79fca36:packages/simulation/src/npc-secret-command.ts
git show 79fca36:packages/simulation/src/npc-interaction-command.ts
git show e0b4fcc:docs/superpowers/plans/2026-12-12-p7d-intents-bonds.md | Select-Object -Skip 422 -First 10
Get-Content -Raw -Encoding UTF8 -LiteralPath 'C:/Users/Admin/.t3/local-drafts/p7d-prD3/delivery/runner/fix1-red.txt'
git diff --check 5e9c776 79fca36
git diff --numstat fa660ca 79fca36
git grep -a -l -P -e '\x0D' -e '\x{FEFF}' fa660ca 79fca36 -- packages/simulation/src/npc-secret-command.ts packages/simulation/src/npc-interaction-command.ts packages/simulation/src/__tests__/npc-secrets.test.ts packages/simulation/src/__tests__/npc-arcs.test.ts
git show -s --format='%H %T %D' origin/feat/p7d-d3-arcs-secrets
gh api --method GET 'repos/tanntran2000/Build-Settlement/pulls?state=open&head=tanntran2000%3Afeat%2Fp7d-d3-arcs-secrets' --jq '.[] | [.number, .html_url, .head.sha] | @tsv'
Get-Content -Encoding UTF8 -LiteralPath 'C:/Users/Admin/.t3/local-drafts/p7d-prD3/delivery/runner/p7d-d3-run.json' | Select-String -Pattern 'packages/'
git grep -n -E 'imported|function ok\(|function ready\(|function bytes\(|function fields\(|function fixture\(|mockReturnValue|afterEach' 79fca36 -- packages/simulation/src/__tests__/npc-arcs.test.ts packages/simulation/src/__tests__/npc-secrets.test.ts
git diff --exit-code fa660ca 79fca36 -- . ':(exclude)packages/simulation/src/npc-secret-command.ts' ':(exclude)packages/simulation/src/npc-interaction-command.ts' ':(exclude)packages/simulation/src/__tests__/npc-secrets.test.ts' ':(exclude)packages/simulation/src/__tests__/npc-arcs.test.ts'
git show 79fca36:AGENTS.md
Get-Content -Encoding UTF8 -LiteralPath 'C:/Users/Admin/.t3/local-drafts/p7d-prD3/delivery/runner/fix1-green.txt' | Select-String -Pattern 'HEAD:|Tree:|Tests |passed|Exit code'
Get-Content -Encoding UTF8 -LiteralPath 'C:/Users/Admin/.t3/local-drafts/p7d-prD3/delivery/runner/fix1-gates.txt' | Select-String -Pattern '^HEAD:|^Tree:|^Command:|^Exit code:|4054 passed|4,054|^# pass 154'
Get-Content -Encoding UTF8 -LiteralPath 'C:/Users/Admin/.t3/local-drafts/p7d-prD3/delivery/runner/fix1-smoke.txt' | Select-String -Pattern '^HEAD:|^Tree:|^Command:|^Exit code:|506 passed'
git grep -n -e 'function imported' -e 'function ok(' -e 'function ready(' -e 'const fields' -e 'expect(live)' -e 'function bytes' 79fca36 -- packages/simulation/src/__tests__/npc-secrets.test.ts
git grep -n -e 'structuredClone(state)' -e 'harshResentment(next' -e 'const eligible' 79fca36 -- packages/simulation/src/npc-interaction-command.ts
Get-Content -Encoding UTF8 -LiteralPath 'C:/Users/Admin/.t3/local-drafts/p7d-prD3/delivery/runner/fix1-gates.txt' | Select-String -Pattern '154 passed|pass 154|tests 154'
git diff --summary fa660ca 79fca36
git diff --check fa660ca 79fca36
git show 79fca36:packages/simulation/src/__tests__/npc-arcs.test.ts | Select-Object -Skip 242 -First 18
Get-Content -Encoding UTF8 -TotalCount 1 -LiteralPath 'C:/Users/Admin/.t3/local-drafts/p7d-prD3/astra-review/astra-round2.md'
Get-FileHash -Algorithm SHA256 -LiteralPath 'C:/Users/Admin/.t3/local-drafts/p7d-prD3/astra-review/astra-round2.md' | Format-List Hash,Path
```

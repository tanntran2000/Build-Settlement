VERDICT: FAIL

# P7-D D2 independent review, round 2

Astra · 2026-12-13 · [PR #132](https://github.com/tanntran2000/Build-Settlement/pull/132)

The fetched feature ref and the GitHub PR both identify head `e3766f9cf8cd89ca873e9ba844ccdf90e484243f`. Its tree is `6408c6d764d3832606cb2e4e60f6780f28018029`, its sole parent is the reviewed `71937da7fb932fc69acb00afd790616ff6e4612a`, and the PR base is `e74dc8f7f7536ffe18bacd183664d4e6b359028c`.

## P1 · Blocks merge

**Declining one NPC’s request can mark another NPC as refused.** At `packages/simulation/src/household-week.ts:136`, the dispatcher clones the entire session. At line 144, it stamps the target’s `interaction.lastRefusedWeek` through that clone. Two distinct NPCs can have the same interaction object. The roster validator checks the fields and week bound for each NPC, so it accepts that input (`packages/core/src/world/npc.ts:71`, `packages/core/src/interaction/invariants.ts:13`). A whole-session structured clone preserves the shared reference. The save codec copies each occurrence by value and parses the saved JSON into distinct records (`packages/persistence/src/world-session-save.ts:40` and `:43`, `packages/persistence/src/character-life-save.ts:22` and `:32`).

| Public command and starting values | Live result for A, B | Result after export/import |
| --- | --- | --- |
| Decline A’s request in the two-resident fixture. Only A has a request. Give B the same interaction object as A, with both refusal weeks initially null. | Refusal weeks `[3, 3]` | Refusal weeks `[3, null]` |
| End Week in the same neutral fixture with an empty action log, a shared interaction object, and zero weeks neglected. | Weeks neglected `[2, 2]` | Weeks neglected `[1, 1]` |

These are static traces. The two-resident fixture sets the world week to 3 (`packages/simulation/src/__tests__/acquisition-fixture.ts:29`) and otherwise gives each NPC a fresh interaction record (`packages/simulation/src/__tests__/npc-bonds-week.test.ts:19`). The decline change at line 144 is in the D2 diff against main. It gives B the recent-refusal factor of 100 and a spurious −50 Seek Player score contribution, even though only A was answered (`packages/core/src/bonds/rules.ts:26` and `:38`, `packages/core/src/data/npc-bonds.json:7`). The weekly neglect increment predates D2, but D2 now uses that count for partner eligibility and bond formation (`packages/simulation/src/npc-interaction-week.ts:48`, `packages/core/src/bonds/rules.ts:14`, `packages/simulation/src/npc-bonds-week.ts:112`). This violates the reload criterion in the binding plan at line 26. The defect exists at the reviewed parent and survives the five-file fix.

**Other writes reached from these commands.** Decline writes `relationshipToPlayer.affection` through the same session clone at `packages/simulation/src/household-week.ts:143`. If both neutral NPCs share a relationship starting at affection 50, refusing A yields `[47, 47]` live and `[47, 50]` after reload. Request expiry writes the same field at `packages/simulation/src/npc-interaction-week.ts:53`. Request acceptance takes the other branch at `household-week.ts:139`: `completeConsentAction` writes the selected experience entry, intimacy need, and action-week map at `packages/simulation/src/npc-interaction-command.ts:43`, `:56` and `:57`. With shared needs starting at intimacy 40, accepting A’s request sets B to 100 live while B stays at 40 after reload. These writes predate the fix. Other existing weekly writes include servant contract weeks (`household-week.ts:69`) and training skills (`packages/simulation/src/mansion-week.ts:24`). D2 also writes a request through the household object at `packages/simulation/src/npc-bonds-week.ts:50`. The per-NPC life clone at `packages/simulation/src/npc-life-week.ts:17` protects weekly life changes across NPCs. An identical bond record cannot appear twice in an accepted bond list because its endpoint pair must be unique (`packages/core/src/bonds/invariants.ts:46`).

The decisive regression case is a public decline with shared interaction, comparing the complete live and codec results and asserting `[week, null]` plus unchanged input. The weekly case above independently exercises ownership before neglect and intent scoring. The two copies introduced in this fix correctly close the narrower needs/emotions cases.

## P2 · Round 1 ordering and Authority findings closed

- **Exhaustion and recovery order.** `packages/simulation/src/npc-life-week.ts:57` sorts only the two ID arrays using ordinal string order. The life pass maps the roster in input order at line 17. The dispatcher freezes both arrays and the report at `packages/simulation/src/character-life-command.ts:136`, and sorts and freezes later recovery unions at lines 150–152 and 180–182. The test at `packages/simulation/src/__tests__/npc-bonds-week.test.ts:214` uses two distinct posts, Stress 95, Authority 0 and a 10/60 bond. It checks both exhaustion orders, repeats for recovery, compares full NPCs by ID, verifies roster order, and checks freezing at line 241.
- **Closing Authority.** E15 occupies `packages/simulation/src/__tests__/npc-life-week.test.ts:170–176` in both commits with identical bytes. The only hunk is an insertion after line 176. The public-command test at line 177 expects closing Authority 67 and Hobby. Starting Stress 20 gives 20 + 4 − 4 = 20. Using opening Authority 70 gives 20 + 2 − 4 = 18, which fails the exact assertion at line 188. Both outcomes stay above the floor. The dispatcher supplies closing Authority at `packages/simulation/src/character-life-command.ts:133`.
- **Meeting pairs.** The owner deferred this change unless the 100-NPC measurement missed 50 ms. The supplied Claude medians were 35.12 ms in week 1 and 40.69 ms after 11 weeks with 250 bonds. The meeting code is unchanged in the fix commit.

## P3 · Notes

The two round 1 notes on forced Rest scoring and B015 coverage are unchanged. Neither affects this verdict.

## Correction 20 and verification evidence

The binding plan is `docs/superpowers/plans/2026-12-12-p7d-intents-bonds.md` at `8696f8804e3bd95a2586766ec022537377215f2d`, Corrections 17–20. Owner Tân’s decision was “Sửa P1 + P2 (1)(3) (Recommended)”. The round 1 report’s SHA-256 matches the supplied digest.

| Check | Result at the reviewed head |
| --- | --- |
| 1(a), shared needs | The roster clone is at `packages/simulation/src/world-npc-apply.ts:18`. The dispatcher detaches every NPC’s needs and emotions at `packages/simulation/src/character-life-command.ts:97–100` before household and interaction processing. The test at `packages/simulation/src/__tests__/npc-bonds-week.test.ts:157` checks two Hobby intents and 90/90 intimacy and recognition for both. |
| 1(b), shared emotions | The test at `npc-bonds-week.test.ts:174` covers both ordinary easing and expiry before easing. It pins sadness at [15, 15] or [25, 15] and joy at [20, 20]. The write order is visible at `packages/simulation/src/npc-interaction-week.ts:54–59`. |
| 1(c), declined request | Only the answered NPC gets the two shallow copies at `packages/simulation/src/household-week.ts:145–146`, before the sadness write at line 147. The test at `npc-bonds-week.test.ts:194` pins [30, 20] and checks distinct needs and emotions in the result. All three cases dispatch public commands, compare full results with a real codec round trip, and check the input against a deep snapshot and its original saved bytes. The decline fixture shares needs and emotions only. |
| Scope and bytes | Exactly five permitted paths, +111/−0. The two test files add 88 and 15 lines. The three product files add 4, 2 and 2. Both diff whitespace checks returned 0. All five parent/head blobs had zero CR and zero starting BOM matches. The insertion-only hunks preserve existing assertions. The complete D2 path list contains the 25 previously reviewed paths, with no CI, manifest, lockfile or dependency change. |
| LAW-03/04 and failed commands | The eight new product lines introduce shallow copies of validated numeric records and sorts of newly constructed report arrays. They add no clock, random draw or resource write. Both command paths work on detached state and validate before publishing (`character-life-command.ts:197–199`, `household-week.ts:150–153`). The P1 affects values in a successful result. I found no new partial mutation of the caller’s state on failure. |

I inspected the Builder’s saved outputs. At the parent, the new regressions recorded four expected assertion failures and one passing Authority control (test exit 1). The full two-file GREEN run recorded 82/82 (exit 0). At the reviewed head the Builder’s gate log records seven exits of 0 and 3,991/3,991 unit tests. The full smoke log records 506 passed, exit 0. These are the Builder’s executions. The review brief reserved independent test execution for Claude. The verdict above is based on committed source and the static witnesses, with no claim of an executed reproduction of the new P1.

## Reviewer commands

The first command was `git fetch origin`. The object and file reads below are listed once each. Both CR/BOM searches returned exit 1 with no matches. The other inspection commands completed successfully. The only output artifact is this draft, verified by reading its first line and computing its SHA-256.

```powershell
git fetch origin
git show --no-patch --format='%H %T %P %s' e3766f9cf8cd89ca873e9ba844ccdf90e484243f origin/main origin/feat/p7d-d2-intents-bonds
git diff --stat 71937da7fb932fc69acb00afd790616ff6e4612a e3766f9cf8cd89ca873e9ba844ccdf90e484243f
git show 8696f8804e3bd95a2586766ec022537377215f2d:docs/superpowers/plans/2026-12-12-p7d-intents-bonds.md | Select-Object -Last 165
Get-Content -Raw -Encoding UTF8 -LiteralPath C:/Users/Admin/.t3/local-drafts/p7d-prD2/astra-review/astra-round1.md
Get-Content -Raw -Encoding UTF8 -LiteralPath C:/Users/Admin/.t3/local-drafts/p7d-prD2/delivery/ASTRA-FIX1-REPORT.md
git diff --name-status e74dc8f7f7536ffe18bacd183664d4e6b359028c e3766f9cf8cd89ca873e9ba844ccdf90e484243f
git diff --check 71937da7fb932fc69acb00afd790616ff6e4612a e3766f9cf8cd89ca873e9ba844ccdf90e484243f
git diff --no-ext-diff 71937da7fb932fc69acb00afd790616ff6e4612a e3766f9cf8cd89ca873e9ba844ccdf90e484243f
git show e3766f9:packages/simulation/src/character-life-command.ts
git show e3766f9:packages/simulation/src/household-week.ts
git show e3766f9:packages/simulation/src/npc-life-week.ts
git show e3766f9:packages/simulation/src/npc-interaction-week.ts
git show e3766f9:packages/simulation/src/npc-bonds-week.ts
git show e3766f9:packages/simulation/src/npc-acquisition.ts
git show e3766f9:packages/simulation/src/__tests__/npc-bonds-week.test.ts
git show e3766f9:packages/simulation/src/__tests__/npc-life-week.test.ts
git show e3766f9:packages/core/src/world/npc.ts
git show e3766f9:packages/core/src/character/validate.ts
git show e3766f9:packages/simulation/src/world-npc-apply.ts
git show e3766f9:packages/simulation/src/npc-interaction-command.ts
git show e3766f9:packages/core/src/bonds/invariants.ts
git show e3766f9:packages/simulation/src/mansion-week.ts
git show e3766f9:packages/simulation/src/__tests__/acquisition-fixture.ts
git diff e74dc8f e3766f9 -- packages/simulation/src/household-week.ts packages/simulation/src/npc-interaction-week.ts
git grep -l -P '\x0D' 71937da e3766f9 -- packages/simulation/src/character-life-command.ts packages/simulation/src/household-week.ts packages/simulation/src/npc-life-week.ts packages/simulation/src/__tests__/npc-bonds-week.test.ts packages/simulation/src/__tests__/npc-life-week.test.ts
git grep -l -P '^\x{FEFF}' 71937da e3766f9 -- packages/simulation/src/character-life-command.ts packages/simulation/src/household-week.ts packages/simulation/src/npc-life-week.ts packages/simulation/src/__tests__/npc-bonds-week.test.ts packages/simulation/src/__tests__/npc-life-week.test.ts
git grep -n -E 'isNpcInteraction|lastRefusedWeek|weeksNeglected' e3766f9 -- packages/core/src ':!**/__tests__/**'
git show -s --format='%H %T' origin/feat/p7d-d2-intents-bonds
Get-FileHash -Algorithm SHA256 -LiteralPath C:/Users/Admin/.t3/local-drafts/p7d-prD2/astra-review/astra-round1.md | Select-Object -ExpandProperty Hash
git show e3766f9:packages/core/src/interaction/invariants.ts
git show e3766f9:packages/core/src/bonds/rules.ts
git show e3766f9:packages/persistence/src/character-life-save.ts
git show e3766f9:packages/persistence/src/world-session-save.ts
git show e3766f9:packages/core/src/world/npc-household.ts
git grep -n -E 'completeConsentAction|acceptPendingRefusal|lastActionWeek\[|relationshipToPlayer\.|\.memories\.|\.skills\[' e3766f9 -- packages/simulation/src/npc-interaction-command.ts packages/simulation/src/mansion-week.ts
git grep -n -E 'refuseAffection|expireAffection|refusedRecently' e3766f9 -- packages/core/src/data/npc-interaction.json packages/core/src/data/npc-bonds.json
git grep -n -E 'Correction (17|18|19|20)|P1 \(shared drive records\)|P2 \(1\) \(report order\)|P2 \(3\) \(Authority wiring\)' 8696f88 -- docs/superpowers/plans/2026-12-12-p7d-intents-bonds.md
Get-Content -Encoding UTF8 -LiteralPath C:/Users/Admin/.t3/local-drafts/p7d-prD2/delivery/runner/fix1-red.txt | Select-Object -Last 85
Get-Content -Encoding UTF8 -LiteralPath C:/Users/Admin/.t3/local-drafts/p7d-prD2/delivery/runner/fix1-green.txt | Select-Object -Last 16
Get-Content -Encoding UTF8 -LiteralPath C:/Users/Admin/.t3/local-drafts/p7d-prD2/delivery/runner/fix1-gates.txt | Select-String -Pattern 'e3766f9|6408c6d|exit|3991 passed' | Select-Object -Last 20
Get-Content -Encoding UTF8 -LiteralPath C:/Users/Admin/.t3/local-drafts/p7d-prD2/delivery/runner/fix1-smoke.txt | Select-Object -Last 12
git diff --check e74dc8f e3766f9
git diff --unified=0 71937da e3766f9 -- packages/simulation/src/__tests__/npc-life-week.test.ts
gh api repos/tanntran2000/Build-Settlement/pulls/132 --jq '[.head.sha,.head.ref,.base.sha,.base.ref,.state] | @tsv'
git show e3766f9:packages/core/src/trial/acquisition-replay.ts
git show e3766f9:packages/simulation/src/__tests__/npc-intents.test.ts
git show e3766f9:packages/core/src/data/npc-bonds.json
git grep -n -E 'refusal|lastRefusedWeek' e3766f9 -- packages/simulation/src/__tests__/npc-bonds-week.test.ts
Get-Content -Encoding UTF8 -LiteralPath C:/Users/Admin/.t3/local-drafts/p7d-prD2/delivery/runner/fix1-red.txt | Select-String -Pattern '4 failed|1 passed' | Select-Object -Last 3
Get-Content -Encoding UTF8 -LiteralPath C:/Users/Admin/.t3/local-drafts/p7d-prD2/delivery/runner/fix1-smoke.txt | Select-String -Pattern '506 passed' | Select-Object -Last 1
git diff --numstat 71937da e3766f9
Get-Content -Encoding UTF8 -LiteralPath C:/Users/Admin/.t3/local-drafts/p7d-prD2/delivery/runner/fix1-byte-audit.txt | Select-Object -Last 16
git grep -n -E 'determinism|reload|lastRefusedWeek|refusedRecently' 8696f88 -- docs/superpowers/plans/2026-12-12-p7d-intents-bonds.md | Select-Object -First 14
git grep -n -E 'structuredClone|shared' e3766f9 -- packages/simulation/src/__tests__/end-week-checks.test.ts
Get-Content -Encoding UTF8 -LiteralPath C:/Users/Admin/.t3/local-drafts/p7d-prD2/astra-review/astra-round2.md -TotalCount 1
Get-FileHash -Algorithm SHA256 -LiteralPath C:/Users/Admin/.t3/local-drafts/p7d-prD2/astra-review/astra-round2.md | Select-Object -ExpandProperty Hash
```

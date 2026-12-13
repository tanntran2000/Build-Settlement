VERDICT: PASS

# P7-D D2 independent code review, round 3

Astra · 2026-12-13 · [PR #132](https://github.com/tanntran2000/Build-Settlement/pull/132)

Reviewed head `1b8937452382ab28d7166ec3144a0761be33b111`, tree `b7ae273b11eb712e7f8d77ce9c0eb75276fdf00f`, parent `e3766f9cf8cd89ca873e9ba844ccdf90e484243f`, PR comparison base `e74dc8f7f7536ffe18bacd183664d4e6b359028c`. The fetched feature ref resolves to the reviewed head. The previous review digest matches the supplied SHA-256. The binding plan is `docs/superpowers/plans/2026-12-12-p7d-intents-bonds.md` at `e8cb3f1fb945c3424935e1b1baeb4ffff7a6d599`. Simulation paths below are relative to `packages/simulation/src/`.

## P1 — Round 2 ownership defect closed

- **End Week.** Wages use copy-on-write for unpaid NPCs in `household-week.ts:34–46`. The city adapter clears only top-level post IDs on its roster copy in `world-npc-apply.ts:18–20`. At `character-life-command.ts:97` a separate structured clone for each NPC breaks every cross-NPC reference in that roster before post events, life, household, interaction and mansion updates. The map preserves roster order. Subsequent life copies and household filtering retain that ownership (`npc-life-week.ts:17`, `household-week.ts:85`). Weekly neglect, expiry, drives and intents therefore write owned records. Each new intent has a fresh object and factors array (`npc-bonds-week.ts:30`, `packages/core/src/bonds/rules.ts:41`). Bond endpoints and Mind updates use IDs and numbers. I found no D2 write that reconnects two NPCs in this path.
- **Answer Notice.** The request and renewal/lifelong mutation branches clone the session, independently clone each NPC, then select their target (`household-week.ts:136–141,161–165`). This covers refusal stamps, affection and sadness, accepted intimacy and experience, household notice, renewal contracts and term counters (`household-week.ts:145–151,166–179`, `npc-interaction-command.ts:43–59`). The only C20 shallow copies removed were the End Week loop and the decline copies of needs and emotions, both superseded at those boundaries. The delegated release choice is addressed under P3.
- **Atomicity and determinism.** Both notice branches validate the candidate before returning it. End Week propagates delegated failure before creating its candidate and validates the closing state before publishing it (`character-life-command.ts:93,194–196`, `household-week.ts:128–131,150–153,178–181`). On failure the caller retains the original session. The public error result contains `success: false` and an error, with no session field (`character-life-command.ts:20–24`). No partial state escapes. Clone operations consume no random draws and add no clock. Week and seed still come from the closing world, and the existing sorted iteration, stat clamps and seeded draws are preserved (`character-life-command.ts:136,144`, `npc-bonds-week.ts:6–15,20–30,79–90`). No new LAW-03 or LAW-04 issue found in the reviewed change.

## P2 — No correction required

- **Four discriminating public-command regressions.** `__tests__/npc-bonds-week.test.ts:245,263,282,301` deliberately create live shared references, validate the state, and check identity before dispatch. Helpers at lines 21–22 and 28–30 use the real codec and the public dispatcher. Each case compares the complete successful result against the command on a JSON round trip, checks distinct output references for the affected record, and checks both the input snapshot and serialized bytes. Exact results for NPCs A and B are refusal week `[week, null]`, affection `[47, 50]`, intimacy `[100, 40]` and weeks neglected `[1, 1]`. The Builder recorded all four failing on their value assertions at the parent and all four passing after the fix.
- **Existing protections.** The new tests follow the old final line. C20's needs, emotions, refusal and ordinal report tests at `__tests__/npc-bonds-week.test.ts:157,174,194,214` still distinguish affected values or ordering. The public closing-Authority test at `__tests__/npc-life-week.test.ts:177` is unchanged. C22 changes exactly one existing assertion and adds the approved comment. The constant at `__tests__/end-week-checks.test.ts:96` is 15, the fixture at line 100 has three NPCs, and line 110 requires exactly `POST_TASK1_END_WEEK_CLONES + state.npcs.length`. A nineteenth call fails.
- **Scope and bytes.** The parent-to-head diff contains just the two production files and two tests above, 83 insertions and 9 deletions. The full base-to-head path list contains 25 files and no workflow, package manifest, lockfile or dependency change. The four before/after Git blobs begin with the same import text, have LF endings and a final newline. The Builder's separate worktree byte audit records the original CRLF/LF conventions and no BOM. The base-to-head whitespace check exited 0.

## P3 — Deferred by the owner

- `household-week.ts:158` delegates renewal release directly to acquisition. Its whole-session clone at `npc-acquisition.ts:117` can retain a pre-existing shared object between two surviving NPCs. Release removes the target and its bonds at lines 136–138. Correction 21 item 4 explicitly defers this clone site alongside `npc-interaction-command.ts:116,163`, `world-npc.ts:31` and `mansion-command.ts:40`. The ownership conclusion above applies to End Week and the two local notice mutation branches.
- Meeting-pair generation at `npc-bonds-week.ts:79` stays deferred under C20. Claude's supplied 100-NPC head medians were 41.82 ms in week 1 and 43.59 ms after 11 weeks with 250 bonds, both below the 50 ms budget. The supplied base median was 31.47 ms.

## Verification evidence

The Builder's logs for this head record seven gate exits of 0, 3,995/3,995 unit tests and 506/506 full smoke tests (exit 0). The targeted five-file run after the C22 release passed 153/153. This verdict covers independent static review. The Tester rerun was reported in progress at handoff. I used the existing execution evidence and did not run project scripts, tests or builds.

## Reviewer commands

The following commands read Git objects or existing evidence. The three line-limited reads of the bonds test helper, consent helper and acquisition release returned the requested excerpts with shell status 1. They were source reads. The whitespace check and the recorded test exits are reported separately above.

```powershell
git fetch origin
git show -s --format="%H %T %P %s" 1b8937452382ab28d7166ec3144a0761be33b111 origin/feat/p7d-d2-intents-bonds
git diff e3766f9cf8cd89ca873e9ba844ccdf90e484243f 1b8937452382ab28d7166ec3144a0761be33b111
git diff --name-status e74dc8f7f7536ffe18bacd183664d4e6b359028c 1b8937452382ab28d7166ec3144a0761be33b111
git show e8cb3f1fb945c3424935e1b1baeb4ffff7a6d599:docs/superpowers/plans/2026-12-12-p7d-intents-bonds.md | Select-String -Pattern '^#+ .*?(17|18|19|20|21|22)\b' -Context 0,11
Get-Content -Encoding UTF8 -LiteralPath 'C:/Users/Admin/.t3/local-drafts/p7d-prD2/astra-review/astra-round2.md','C:/Users/Admin/.t3/local-drafts/p7d-prD2/delivery/ASTRA-FIX2-REPORT.md'
git show e8cb3f1fb945c3424935e1b1baeb4ffff7a6d599:docs/superpowers/plans/2026-12-12-p7d-intents-bonds.md | Select-String -Pattern '^### Correction 2[012]' -Context 0,12
git grep -n "^" 1b8937452382ab28d7166ec3144a0761be33b111 -- packages/simulation/src/character-life-command.ts | Select-Object -First 140
git grep -n "^" 1b8937452382ab28d7166ec3144a0761be33b111 -- packages/simulation/src/household-week.ts | Select-Object -Skip 110
git grep -n -E 'structuredClone|END_WEEK|run.*Week|next\.npcs|npc\..*=' 1b8937452382ab28d7166ec3144a0761be33b111 -- packages/simulation/src/world-npc.ts packages/simulation/src/npc-life-week.ts packages/simulation/src/npc-bonds-week.ts packages/simulation/src/npc-acquisition.ts
git show 1b89374:packages/simulation/src/household-week.ts | Select-Object -First 99
git show 1b89374:packages/simulation/src/character-life-command.ts | Select-Object -Skip 110
git show 1b89374:packages/simulation/src/world-npc-apply.ts
git show 1b89374:packages/simulation/src/npc-interaction-week.ts
git show 1b89374:packages/core/src/bonds/rules.ts
git grep -n -E 'AstraR|POST_TASK1_END_WEEK_CLONES|const ok|function ok|function end|const end' 1b89374 -- packages/simulation/src/__tests__/
git show 1b89374:packages/simulation/src/__tests__/npc-bonds-week.test.ts | Select-Object -First 38
git show 1b89374:packages/simulation/src/npc-bonds-week.ts
git diff --check e74dc8f 1b89374
git diff --numstat e3766f9 1b89374
Get-Content -Encoding UTF8 -LiteralPath 'C:/Users/Admin/.t3/local-drafts/p7d-prD2/delivery/runner/fix2-byte-audit.txt' | Select-Object -Last 18
Get-FileHash -Algorithm SHA256 -LiteralPath 'C:/Users/Admin/.t3/local-drafts/p7d-prD2/astra-review/astra-round2.md' | Select-Object -ExpandProperty Hash
Get-Content -Encoding UTF8 -LiteralPath 'C:/Users/Admin/.t3/local-drafts/p7d-prD2/astra-review/astra-round2.md' -TotalCount 24
git cat-file blob e3766f9:packages/simulation/src/__tests__/end-week-checks.test.ts
git cat-file blob e3766f9:packages/simulation/src/__tests__/npc-bonds-week.test.ts
git cat-file blob e3766f9:packages/simulation/src/character-life-command.ts
git cat-file blob e3766f9:packages/simulation/src/household-week.ts
git cat-file blob 1b89374:packages/simulation/src/__tests__/end-week-checks.test.ts
git cat-file blob 1b89374:packages/simulation/src/__tests__/npc-bonds-week.test.ts
git cat-file blob 1b89374:packages/simulation/src/character-life-command.ts
git cat-file blob 1b89374:packages/simulation/src/household-week.ts
git cat-file -s 1b89374:packages/simulation/src/character-life-command.ts
git show 1b89374:packages/simulation/src/npc-interaction-command.ts | Select-Object -Index (29..64)
git show 1b89374:packages/simulation/src/__tests__/end-week-checks.test.ts | Select-Object -Index (93..133)
git show 1b89374:packages/simulation/src/npc-acquisition.ts | Select-Object -Index (115..144)
Get-Content -Encoding UTF8 -LiteralPath 'C:/Users/Admin/.t3/local-drafts/p7d-prD2/delivery/runner/fix2-gates.txt','C:/Users/Admin/.t3/local-drafts/p7d-prD2/delivery/runner/fix2-smoke.txt' | Select-String -Pattern '^Exit code:|3995 passed|506 passed|^Tested HEAD'
Get-FileHash -Algorithm SHA256 -LiteralPath 'C:/Users/Admin/.t3/local-drafts/p7d-prD2/astra-review/astra-round3.md'
```

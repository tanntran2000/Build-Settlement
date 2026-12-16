VERDICT: FAIL

# Haven PR #136 · Astra independent review, round 3

2026-12-15. The fetched branch and the GitHub PR agree on head `bcf31a761389676cb7a190518e4db710a7f6ab91`, tree `ddef20d025d1200c2a787c1a771bd6eaaf91cb28`, against main `2878e4d486afef1f4e3367dc7b40839ae58ce6e6`. I reviewed the delta from parent `f9f086a1258b6ecbb603c648df1a1d92b86e4449` against spec `242f3d3`, plan `b78caaf` through Correction 7, and Claude’s written R1 clarification. Tân’s decision was “Sửa cả 4, Astra lần 3 (Recommended)”.

One P2 remains in R2. R1, R3, R4 and R5 meet their acceptance criteria. There is no open P1. Paths beginning with `guard-bot` below are relative to `packages/simulation/src/__tests__/`. Product filenames in the population table are relative to `packages/simulation/src/`.

## P2 — A genuine forced refusal can escape the three-attempt bound

At `guard-bot/run.ts:107–114` the guard derives the expected action from the pre-command state and saves a detached copy of the submitted command. It passes the mutable original to the executor. At `guard-bot/run.ts:133–140` it compares **that original, after execution**, with the expected action. A change to the command’s fields during dispatch can erase evidence that this was the genuine forced action. The frozen-state check and refusal probe inspect the session (`guard-bot/properties.ts:69–79`, `guard-bot/run.ts:60–66`).

A finite counterexample uses the twelve valid levies and three copies of the **correct** week-1, revision-12 `END_WEEK` from `guard-bot-fixes.test.ts:150–161`. Consider an executor that decrements the supplied revision in place for each `END_WEEK` and then calls the real dispatcher. The dispatcher sees revision 11 and returns the ordinary stale-command refusal, leaving the city at revision 12 (`packages/simulation/src/tile-trial-apply.ts:14–16`; the same refusal is pinned at `guard-bot-fixes.test.ts:79–93`). The watchdog also sees 11, so all three attempts are excluded. The tape ends at step 15 with zero weeks played and `failure: null`. The generated loop can keep issuing the correct end command indefinitely under the same fault (`guard-bot/run.ts:95–105,135–145,150–155`). The parent compared the type captured before dispatch and counted these attempts (`f9f086a:guard-bot/run.ts:105–112,131–138`).

This is a static counterexample to the harness guarantee. The submitted tests exercise a stale command at entry and an executor that refuses a valid command while preserving its fields (`guard-bot-fixes.test.ts:79–94,150–182`). Both cases pass. The narrow correction is to capture the full-field match before calling the executor, or to match the already-recorded pre-dispatch copy. A finite regression should expect P6 on the third genuinely forced attempt at step 15, including on replay. The stale-at-entry control should continue through its valid fourth attempt.

## P3 — Interpretation of generated P4 replay

The clarification resolves the conflict in C7 item 1. A pair of historical tapes documents the divergence observed at recording time. Comparing two fresh runs exercises the current generator and can turn green after a fix. One agreeing pair can also occur while an intermittent or invocation-order-dependent fault persists. A green v2 replay establishes agreement of those two executions. The RED/green test uses a fault that reliably diverges on each pair, and meets the clarified rule (`guard-bot-fixes.test.ts:321–355`, `guard-bot/run.ts:214–225`). This qualification does not reopen R1.

## Acceptance evidence

| Item | Source inspection at the reviewed head |
| --- | --- |
| R1 | The actual determinism test passes the baseline as the reference. The v2 recorder clones both tapes and both hash arrays and retains each used checkpoint. Replay validates trace shape, regenerates both runs from the recorded run settings, and finds the first command or per-step hash difference. The frozen S10 plain/v1 path still supplies recorded commands and bypasses the generator. See `guard-bot.test.ts:215–225,235–241`, `guard-bot/run.ts:95–105,171–180,190–225,227–238` and `guard-bot-self.test.ts:390–410`. |
| R2 | Field matching includes revision, week, current card and selected answer wherever applicable and ignores key order. Stale-at-entry refusals leave the retry budget untouched. The P2 above concerns when the match is evaluated. See `guard-bot/run.ts:24–56,109–114,133–140`. |
| R3 | The guard separately compares cohort count and distinct named IDs with separate allowed changes on every accepted command. An unchanged net total still fails when either component violates its budget. See `guard-bot/properties.ts:22–52`, `guard-bot/run.ts:131–132` and the production flows below. |
| R4 | The guard records a checkpoint only after the actual Planning codec round trip. Serialization carries it for every property. Version-1 P1/P2/P3/P6 play the tape with that checkpoint, P4 applies it to both tape runs, P5 applies it to the reload side, and v2 P4 applies each trace’s checkpoint on regeneration. A failure before an intended reload keeps the plain record shape. See `guard-bot/run.ts:143–164,190–211,222–238` and `guard-bot.test.ts:53–58,198–203`. |
| R5 | Playback rejects a checkpoint beyond a supplied tape before dispatch and verifies the actual reload step after the run. The latter check also catches an in-range step missed by early failure, normal termination or fall. Nonpositive/noninteger steps and a reached Report-phase checkpoint have explicit errors. See `guard-bot/run.ts:93–97,145–163,205–212,222–236`. |

### R3 population flows

| Accepted operation | Cohort and named-roster accounting | Product evidence |
| --- | --- | --- |
| Buy, bid, withdraw | Buy adds one named resident. An open-to-won bid adds one. A continuing bid and withdrawal leave both totals unchanged. | `npc-acquisition.ts:105–114,149–181` |
| Sell, release, answer a notice | Sale, release and a renewal answered with release remove one named resident. Other accepted notice answers retain the resident. | `npc-acquisition.ts:125–143`, `household-week.ts:155–179` |
| Immigration, training and debt | Actual common and elite arrivals increase cohorts. Training and debt move existing people between classes. | `tile-trial-week.ts:106–117`, `society-week.ts:120–130,148–154,186–195` |
| Raid and player death | Raid deaths reduce cohorts by the reported number. Player death changes crisis state and contributes zero to the two counts. | `crime-week.ts:63–74`, `character-life-command.ts:127–130` |
| Wife sacrifice and household departures | Each removes one named resident. The sacrificed wife is removed before household resolution, so she cannot also appear in its departure count. | `character-life-command.ts:113–146`, `household-week.ts:50–87` |
| Weekly market recap and birthdays | Bought, sold and released entries summarize prior commands. Birthdays age existing NPCs. Neither adds a second population change. | `character-life-command.ts:135–143,157–169`, `npc-acquisition.ts:69–89`, `npc-life-week.ts:52–59` |

### Regression tests and execution evidence

The round-3 fixes-test diff adds 130 lines and deletes none. Removing the five new test blocks restores the complete parent file. The Builder’s raw `runner/fix2-red.txt` records 11 prior cases passing and five new cases failing on parent code, child exit 1. Each failure reaches the assertion for the behavior under review.

| New test | Parent behavior and observed first failing assertion |
| --- | --- |
| R1 | Parent v1 plays the second tape twice. The null/empty-array draws have equal state hashes. Playback returns null where P4 at step 1 is expected (`guard-bot-fixes.test.ts:346`). |
| R2 | Parent counts three intentionally stale end commands as forced, giving P6 at step 15 where success is expected (`guard-bot-fixes.test.ts:88`). |
| R3 | Parent’s net headcount accepts +1 cohort and −1 named resident in a valid Report state. It returns null where P1 is expected (`guard-bot-fixes.test.ts:125`). |
| R4 | Parent drops the used step-2 checkpoint from the P1 record. Plain replay returns null where the original reload-only P1 at step 3 is expected (`guard-bot-fixes.test.ts:301`). |
| R5 | Parent silently exhausts a three-command tape with checkpoint 4. No exception is returned where a reach error is expected (`guard-bot-fixes.test.ts:318`). |

I read the Builder’s logs. The precommit targeted runs report 16/16 fix tests and 17/17 frozen self-tests. The three fixed runs took 18.34, 20.86 and 20.40 seconds (Vitest median 20.40 seconds). The deep summary reports 100 runs and 111,308 commands with zero property failures. The gate and smoke logs identify head `bcf31a7` and tree `ddef20d`: gates 1–7 each exited 0, the unit suite passed 4,130 tests, and smoke passed 554/554, exit 0. I ran only read-only review commands. The separate Claude Tester rerun was outside this verdict.

### Scope and file integrity

- The base-to-head path set equals the eight entries in `a1-run.json`, verified SHA-256 `39c8782e9da70f79598a502b35e7b84eab706a7d259007546e4b303bd86d8046`. The parent-to-head change touches five test-side paths. The two C2 re-exports occupy `packages/core/src/index.ts:66–67`. All other changed paths are under simulation tests. Product behavior, workflows, manifests, lockfiles, data, rulesets and game schemas have no diff.
- The frozen self-test has the same blob as `d1068e4`; its raw SHA-256 is `dbd0c6aa615f0eac8ca8a1082348d0a2fbad374461bca4cc27fe34067ca42468`. I decoded the eight GitHub blobs identified by the local raw Git diff and checked their bytes. All eight are valid UTF-8, use LF including the final newline, and have no BOM or CR. The base-to-head whitespace check exited 0.
- The generator blob is unchanged from round 2. It builds command payloads from the supplied bot RNG (`guard-bot/commands.ts:445–481`). The runner creates its own seeded stream, dispatches into a frozen session copy, and changes its local state reference only on success or codec reload (`guard-bot/run.ts:84–114,143–163`). The deliberate output mutations are confined to test fault injection. The round-3 diff leaves fixed, deep and self-check timeouts intact (`guard-bot.test.ts:29–36`).

## Commands run

The following distinct inspection commands exited 0. Some file reads were repeated to retain the complete output. The report write and SHA-256 readback concern only the requested external draft. The Tester retains the existing checkout. This review created no worktree and reclaimed 0 bytes.

```powershell
git fetch origin
git show --no-patch --format='%H %T %P %s' origin/feat/a1-guard-bot origin/main f9f086a b78caaf 242f3d3
git diff --name-status 2878e4d...bcf31a7
git diff --no-ext-diff f9f086a bcf31a7
Get-Content -Raw -Encoding UTF8 -LiteralPath 'C:/Users/Admin/.t3/local-drafts/a1-guard-bot/astra-review/astra-round1.md'
Get-Content -Raw -Encoding UTF8 -LiteralPath 'C:/Users/Admin/.t3/local-drafts/a1-guard-bot/astra-review/astra-round2.md'
Get-Content -Raw -Encoding UTF8 -LiteralPath 'C:/Users/Admin/.t3/local-drafts/a1-guard-bot/brief-fix2-r1-answer.md'
Get-Content -Raw -Encoding UTF8 -LiteralPath 'C:/Users/Admin/.t3/local-drafts/a1-guard-bot/delivery/FIX2-REPORT.md'
git show bcf31a7:packages/simulation/src/__tests__/guard-bot/run.ts
git show bcf31a7:packages/simulation/src/__tests__/guard-bot/properties.ts
git show bcf31a7:packages/simulation/src/__tests__/guard-bot/commands.ts
git show bcf31a7:packages/simulation/src/__tests__/guard-bot/types.ts
git show bcf31a7:packages/simulation/src/__tests__/guard-bot-self.test.ts
git show bcf31a7:packages/simulation/src/__tests__/guard-bot-fixes.test.ts
git show bcf31a7:packages/simulation/src/__tests__/guard-bot.test.ts
git show b78caaf:docs/superpowers/plans/2026-12-15-a1-guard-bot.md
git show --format= --name-only 242f3d3
Get-Content -Raw -Encoding UTF8 -LiteralPath 'C:/Users/Admin/.t3/local-drafts/a1-guard-bot/delivery/runner/fix2-red.txt'
Get-Content -Raw -Encoding UTF8 -LiteralPath 'C:/Users/Admin/.t3/local-drafts/a1-guard-bot/delivery/runner/fix2-new.txt'
Get-Content -Raw -Encoding UTF8 -LiteralPath 'C:/Users/Admin/.t3/local-drafts/a1-guard-bot/delivery/runner/fix2-self.txt'
git show f9f086a:packages/simulation/src/__tests__/guard-bot/run.ts
git show f9f086a:packages/simulation/src/__tests__/guard-bot/properties.ts
git show f9f086a:packages/simulation/src/__tests__/guard-bot-fixes.test.ts
git diff 2878e4d...bcf31a7 -- packages/core/src/index.ts
git show 242f3d3:docs/superpowers/specs/2026-12-15-a1-guard-bot-design.md
Get-Content -Raw -Encoding UTF8 -LiteralPath 'C:/Users/Admin/.t3/local-drafts/a1-guard-bot/delivery/runner/a1-run.json'
Get-FileHash -Algorithm SHA256 -LiteralPath 'C:/Users/Admin/.t3/local-drafts/a1-guard-bot/delivery/runner/a1-run.json' | Select-Object -ExpandProperty Hash
git diff --raw --no-abbrev 2878e4d...bcf31a7
git diff --check 2878e4d...bcf31a7
git diff --exit-code d1068e4 bcf31a7 -- packages/simulation/src/__tests__/guard-bot-self.test.ts
git diff --numstat f9f086a bcf31a7
git show bcf31a7:packages/simulation/src/character-life-command.ts
git show bcf31a7:packages/simulation/src/npc-acquisition.ts
git show bcf31a7:packages/simulation/src/household-week.ts
git show bcf31a7:packages/simulation/src/crime-week.ts
git show bcf31a7:packages/simulation/src/society-week.ts
git show bcf31a7:packages/simulation/src/tile-trial-week.ts
git show bcf31a7:packages/simulation/src/npc-life-week.ts
Select-String -LiteralPath 'C:/Users/Admin/.t3/local-drafts/a1-guard-bot/delivery/runner/fix2-gates.txt','C:/Users/Admin/.t3/local-drafts/a1-guard-bot/delivery/runner/fix2-smoke.txt' -Pattern '^HEAD:', '^Tree:', '^Command:', '^Exit code:', '4130 passed', '554 passed' | ForEach-Object Line
gh api --method GET repos/tanntran2000/Build-Settlement/git/blobs/21c969fa4976aca2b8b8bf7b6a7d219c90c5f025 --jq '.content'
gh api --method GET repos/tanntran2000/Build-Settlement/git/blobs/8e0375fa6d92ee9a7827a7d472f8d96d6e18b972 --jq '.content'
gh api --method GET repos/tanntran2000/Build-Settlement/git/blobs/88e837da3f51a04e8aa669a9dc6997288e39e214 --jq '.content'
gh api --method GET repos/tanntran2000/Build-Settlement/git/blobs/07f449a8597cc343ac43856e2dc8ce141ef0fb5d --jq '.content'
gh api --method GET repos/tanntran2000/Build-Settlement/git/blobs/c837fa569fc627cbde1321020f01f4df2aa96564 --jq '.content'
gh api --method GET repos/tanntran2000/Build-Settlement/git/blobs/c3b2786e6837dbc72072c6838754c05e2fae8672 --jq '.content'
gh api --method GET repos/tanntran2000/Build-Settlement/git/blobs/fd8e9b2548e43912c10ec3d59ea550a556036f95 --jq '.content'
gh api --method GET repos/tanntran2000/Build-Settlement/git/blobs/558e507239b1d459710410135b40a94cb53027ec --jq '.content'
Get-FileHash -Algorithm SHA256 -InputStream ([IO.MemoryStream]::new([Convert]::FromBase64String(((gh api --method GET repos/tanntran2000/Build-Settlement/git/blobs/88e837da3f51a04e8aa669a9dc6997288e39e214 --jq '.content') -join '')))) | Select-Object -ExpandProperty Hash
git show bcf31a7:packages/simulation/src/tile-trial-apply.ts
gh api --method GET repos/tanntran2000/Build-Settlement/pulls/136 --jq '[.number,.head.ref,.head.sha,.base.ref,.base.sha] | @tsv'
Get-Content -Raw -Encoding UTF8 -LiteralPath 'C:/Users/Admin/.t3/local-drafts/a1-guard-bot/delivery/deep-50e/summary.json'
Select-String -LiteralPath 'C:/Users/Admin/.t3/local-drafts/a1-guard-bot/delivery/runner/fix2-fixed-1.txt' -Pattern 'Duration','Tests  ','Exit code:' | ForEach-Object Line
Select-String -LiteralPath 'C:/Users/Admin/.t3/local-drafts/a1-guard-bot/delivery/runner/fix2-fixed-2.txt' -Pattern 'Duration','Tests  ','Exit code:' | ForEach-Object Line
Select-String -LiteralPath 'C:/Users/Admin/.t3/local-drafts/a1-guard-bot/delivery/runner/fix2-fixed-3.txt' -Pattern 'Duration','Tests  ','Exit code:' | ForEach-Object Line
git diff -U0 f9f086a bcf31a7 -- packages/simulation/src/__tests__/guard-bot.test.ts
Test-Path -LiteralPath 'C:/Users/Admin/.t3/local-drafts/a1-guard-bot/astra-review/astra-round3.md'
```

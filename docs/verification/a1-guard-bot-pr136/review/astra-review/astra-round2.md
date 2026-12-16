VERDICT: FAIL

# Haven PR #136 — independent review, round 2

Astra, 2026-12-15. The fetched branch and GitHub PR #136 both identify head `f9f086a1258b6ecbb603c648df1a1d92b86e4449`, tree `524ac42167223ba8461924ee34c4995bf2ef9062`. Its parent is round 1, `9482eab2ef11143f7b21b4cc06a7dc10af5fe341`. The base is `2878e4d486afef1f4e3367dc7b40839ae58ce6e6`. The review applies spec `242f3d3` and plan `7ec80fa`, including Corrections 1–6 and Tân's decision “Sửa cả 6”.

F1 remains a merge blocker. F2 bounds genuine forced retries, but can flag healthy tape playback. F6 catches the original purchase mutant, but only proves the net total across the two populations. F3's PR wording, F4 and F5 meet their requested checks. The counterexamples below follow the committed code. They are review findings about the test harness, not observed failures of gameplay. Paths beginning with `guard-bot` are relative to `packages/simulation/src/__tests__/`.

## P1 — blocks merge

1. **F1 still loses a P4 failure caused by different generated commands.** The actual fixed-set entry compares two independently generated runs, including their commands, then records only the second run (`guard-bot.test.ts:215–225`). Playback twice supplies that one tape, bypasses the generator and compares the two copies (`guard-bot/run.ts:94–103,174–177,187–205`). For example, a persistent generator fault that draws `null` in one run and `[]` in the other at the same step produces P4 even if both receive identical structured refusals and leave identical state. Replaying the second tape twice sends `[]` both times. Both commands and hashes agree and the committed-fixture assertion at `guard-bot.test.ts:235–241` accepts it while the fault persists. The new P4 test starts both sides with the same three levies and varies the executor (`guard-bot-fixes.test.ts:61–76`). It proves the state-hash case. To close F1, exercise a draw-only divergence through recording and fixture playback, showing failure with the fault and success after its removal. Preserve exact recorded-command dispatch for the existing replay contract (`guard-bot-self.test.ts:395–410`).

## P2 — should fix

2. **F2 can label intentional stale commands as failed forced progress on playback.** At `guard-bot/run.ts:39–45,94–109,131–138`, the guard infers “forced” from phase, action count and command type alone. A finite tape can play the twelve valid `SET_LEVY` actions already used at `guard-bot-fixes.test.ts:96–101`, then three `END_WEEK` commands with revision 11 while the city is at revision 12, then the genuine end command with revision 12 and week 1. The real dispatcher correctly returns `STALE_COMMAND` for the first three (`packages/simulation/src/tile-trial-apply.ts:16`). The guard reports P6 at step 15 and never tries the valid step 16. An arbitrary number of ordinary Planning actions alone does **not** trigger the bound. Generated forced commands use the current revision and week (`guard-bot/run.ts:24–36`), but tape playback accepts arbitrary recorded payloads. Recognize the actual forced action, including its state-dependent arguments, or retain equivalent provenance. The two new F2 tests genuinely catch the old unbounded-retry defect on valid forced inputs. They do not exercise this negative control.

3. **F6's combined sum can hide a double count offset in the other population.** `guard-bot/properties.ts:22–25,41–48` collapses cohorts and roster into one number on each side. For an END_WEEK with no arrivals, deaths or departures, consider two unequipped, unbonded named residents A and B. A faulty result can retain A, credit A once more in the free class and its matching cohort, and drop B and B's matching profile. Cohorts change by +1 and the roster by −1. The returned report allows zero and the new check accepts zero. In Report, the guard uses the live validator and skips the Planning codec (`guard-bot/properties.ts:53–63`). The live checks enforce class/cohort consistency and a structurally valid roster with aligned profiles, but do not compare the prior roster (`packages/core/src/trial/state.ts:25–33`, `packages/core/src/character/validate.ts:123–137`). Keep the cohort and named-roster changes separate when matching the already-available transaction and report evidence. The seed-42 test correctly detects an uncompensated +2 purchase. This counterexample limits the stronger “cannot pass a double count” claim.

4. **The recorder drops the checkpoint for a reload-only step failure whose property is P1, P2, P3 or P6.** The fixed suite records the actual reloaded run and supplies its checkpoint at `guard-bot.test.ts:53–58,63–76,198–203`. `guard-bot/run.ts:187–205` serializes and uses the checkpoint only for a failure labeled P5. For example, the alias fault at `guard-bot-fixes.test.ts:42–50` can return an invalid live state at step 3 only after the step-2 reload. The run then records P1. Its portable P1 file replays the plain tape, omits the reload and passes. The suite may additionally record a P5 comparison, but that does not repair the P1 file it also emits. Retain and apply the checkpoint when the original failed execution used it. A plain P1 recording can keep the frozen version-1 shape.

## P3 — notes

- **A positive P5 checkpoint can be outside the tape.** A P5 fixture with three commands and `reloadAt: 4` passes the presence and positive-integer checks. Playback exits at tape exhaustion before step 4, then compares two plain runs (`guard-bot/run.ts:91–95,156–160,199–205`). Validate that the recorded checkpoint was actually reached when accepting a P5 fixture. The new alias test covers a valid checkpoint at step 2.
- **F3 PR wording is correct.** PR body line 13 records 0 builds in 10,253 attempts, 7,977 `RESEARCH_REQUIRED`, 436 insufficient resources and 185 not a mine. Line 20 retains “Chấp nhận 45/48, đi tiếp (Recommended)” verbatim. Lines 3, 5, 9 and 23 still describe the previous plan, seven files, previous-head results and a future push. Keep the 500-seed results attributed to their historical head when refreshing the status. The fetched docs branch did not yet contain `docs/verification/a1-guard-bot-pr136/README.md`, and the targeted risk-register/README search returned no match. The live PR wording is verified. Documentation closeout remains pending.

## Other acceptance evidence

| Check | Evidence at the reviewed head |
| --- | --- |
| F1 implemented cases | Playback compares every step hash for P4 and runs the real codec at the stored Planning step for P5. Both targeted executor faults reappear on portable replay and clear with the real executor (`guard-bot/run.ts:156–160,174–205`, `guard-bot-fixes.test.ts:61–94`). |
| F2 genuine progress | Generated and taped commands share the three-attempt check. END_WEEK requires Report and week +1, NEXT_WEEK requires Planning in the same week, and a forced answer must clear its corresponding blocker. Ordinary successful transitions clear that command's stall count (`guard-bot/run.ts:39–54,129–153`). The tests cover finite tapes, portable replay and generated runs with a self-test-only fuse (`guard-bot-fixes.test.ts:96–129`). |
| F4 fall | The guard captures the pre-command stage, records P6 on a live-city CITY_FALLEN or a fallen-city success/wrong refusal, and terminates normally only after the expected refusal (`guard-bot/run.ts:105–107,126–129,141–155`). All three new cases assert the record and its replay (`guard-bot-fixes.test.ts:131–164`). |
| F5 malformed refusals | Missing error, code or message produces P3. The diagnostic callback requires two nonempty strings, and the unfrozen mutation probe still runs (`guard-bot/properties.ts:71–75`, `guard-bot/run.ts:113–125`). All three tests check the failure, empty diagnostics and replay (`guard-bot-fixes.test.ts:166–183`). |
| F6 current command budgets | BUY adds one named resident. A winning open-to-won BID adds one, a continuing bid and WITHDRAW add zero. SELL, RELEASE and release via renewal notice remove one. Other notice answers retain the resident (`packages/simulation/src/npc-acquisition.ts:105–114,125–181`, `household-week.ts:155–179` in the same directory). |
| F6 weekly flows | Actual common and elite arrivals enter the immigration count. Training and debt transfer people between classes. Raid casualties debit cohorts. Household departures and a wife sacrifice debit the roster, with the wife excluded before household resolution. Market recaps summarize prior commands. The formula matches these individual legitimate flows (`packages/simulation/src/society-week.ts:120–130,148–154,188–195`, `tile-trial-week.ts:106–119,141–143`, `crime-week.ts:63–74`, `household-week.ts:50–87`, `character-life-command.ts:113–145,157–169`, `npc-acquisition.ts:69–89`). This Character Life dispatcher has no resident-birth command. NPC birthdays record an age event on an existing NPC (`character-life-command.ts:18–23`, `npc-life-week.ts:52–59`). Death of the player changes crisis state, outside the cohort-plus-NPC count. |
| Non-vacuous RED cases | The old code replays P4/P5 once, accepts the finite forced-refusal tapes, accepts a live-city fall, throws on the two bad fallen probes, throws or emits incomplete diagnostics on the three malformed refusals, and misses the valid-state +2 purchase. Builder's raw `fix1-red.txt` records all 11 failures at the corresponding assertions (test lines 72, 89, 109, 137, 24, 179 and 218). Its child exited 1. The new test blob hashes to `fabafaef28fa202aa5802603b2eabdef5cfcc360212163b2215e4ab8064ee519`, matching the recorded RED contract. The final targeted log records 11/11, exit 0. |
| Scope and bytes | All eight base-to-head diff paths equal the runner's eight-path allowlist. The round-2 increment touches five. The only production-file diff is the two C2 re-exports at `packages/core/src/index.ts:66–67`. Workflows, manifests, lockfiles, data, schemas, rulesets and product behavior have no diff. All eight raw head blobs decode as strict UTF-8, have LF endings including final LF, and contain no BOM or CR. Frozen self-test SHA-256 is `dbd0c6aa615f0eac8ca8a1082348d0a2fbad374461bca4cc27fe34067ca42468`, with no diff since RED. Runner configuration SHA-256 is `39c8782e9da70f79598a502b35e7b84eab706a7d259007546e4b303bd86d8046`. |
| Bot discipline and limits | Session creation, independent seeded bot RNG, real dispatcher, immutable command input and disposable refusal probe are at `guard-bot/run.ts:9–15,57–63,81–86,105–125`. The generator is unchanged, retains weighted invalid choices and its malformed draw (`guard-bot/commands.ts:445–481`). The new population check reads state and report. Deliberate writes are in injected test executors. No game RNG call or direct game-state mutation was added to the bot. Existing fixed and deep timeouts at `guard-bot.test.ts:29–36` have no round-2 diff. |

## Execution evidence and limits

This was a read-only independent review. The Builder's exact-head gate and smoke logs name the SHA and tree above. All seven gate commands exited 0, including 4,125 unit tests across 201 files. Full smoke reported 554 passed and exited 0. `FIX1-REPORT.md:41–55` attributes 17/17 frozen self-tests, a 23.20 s standalone Vitest median and 111,308 commands across 100 deep runs to the Builder. Those executions establish what their cases covered. I did not run tests, builds or repository scripts, or rely on a pending Tester verdict.

## Commands and file reads

The first command was `git fetch origin` (exit 0). The invocations below list the object inspections, read-only repository GETs and local evidence reads used for the review. The no-match birth/emigration search and the two docs closeout checks indicate absence in the named scope. No review comment was posted. Only the requested local verdict was written and SHA-256 hashed.

```powershell
git fetch origin
Get-Content -Raw -Encoding UTF8 'C:/Users/Admin/.t3/local-drafts/a1-guard-bot/astra-review/astra-round1.md'
Get-Content -Raw -Encoding UTF8 'C:/Users/Admin/.t3/local-drafts/a1-guard-bot/astra-brief-round1.md'
Get-Content -Raw -Encoding UTF8 'C:/Users/Admin/.t3/local-drafts/a1-guard-bot/delivery/FIX1-REPORT.md'
Get-Content -Raw -Encoding UTF8 'C:/Users/Admin/.t3/local-drafts/a1-guard-bot/delivery/runner/a1-run.json'
git show --no-patch --format='%H %T %P' origin/feat/a1-guard-bot origin/main 9482eab 7ec80fa 242f3d3
git diff --name-status 2878e4d...f9f086a
git diff --name-status 9482eab f9f086a
gh pr view 136 --repo tanntran2000/Build-Settlement --json body,headRefOid,url
git show 7ec80fa:docs/superpowers/plans/2026-12-15-a1-guard-bot.md
git show f9f086a:packages/simulation/src/__tests__/guard-bot/run.ts
git show f9f086a:packages/simulation/src/__tests__/guard-bot/properties.ts
git show f9f086a:packages/simulation/src/__tests__/guard-bot/types.ts
git show f9f086a:packages/simulation/src/__tests__/guard-bot-fixes.test.ts
git show f9f086a:packages/simulation/src/__tests__/guard-bot.test.ts
git diff 2878e4d f9f086a -- packages/core/src/index.ts
git diff --check 2878e4d f9f086a
git diff --exit-code d1068e4 f9f086a -- packages/simulation/src/__tests__/guard-bot-self.test.ts
git diff 9482eab f9f086a
git show 242f3d3:docs/superpowers/specs/2026-12-15-a1-guard-bot-design.md
git diff --no-abbrev --raw 2878e4d f9f086a
git grep -n -i -E 'birth|newborn|soldiersKilled|wifeSaved|immigration|classes\.[a-z]+ [+-]=|cohort\.count [+-]=|npcs\.(push|splice)|\.npcs = ' f9f086a -- packages/simulation/src ':!**/__tests__/**'
git grep -n -i -E 'birth|newborn|soldiersKilled|wifeSaved|classes\.[a-z]+ [+-]=|cohort\.count [+-]=|\.npcs = ' f9f086a -- packages/core/src ':!**/__tests__/**'
git show f9f086a:packages/simulation/src/__tests__/guard-bot/commands.ts
git show 9482eab:packages/simulation/src/__tests__/guard-bot/run.ts
git show f9f086a:packages/simulation/src/character-life-command.ts
git show f9f086a:packages/simulation/src/npc-acquisition.ts
git show f9f086a:packages/simulation/src/household-week.ts
git show f9f086a:packages/simulation/src/crime-week.ts
git show f9f086a:packages/simulation/src/society-week.ts
git show f9f086a:packages/simulation/src/tile-trial-week.ts
git grep -n -E 'societyPopulation|classes\.free|\.cohorts|pendingCard =|pendingCard=' f9f086a -- 'packages/simulation/src/*crisis*.ts' 'packages/simulation/src/*law*.ts' 'packages/simulation/src/*order*.ts' 'packages/simulation/src/*apply*.ts' ':!**/__tests__/**'
git grep -n -i -E 'newborn|new.birth|give.birth|births|birthRate|emigr|desert|expel' f9f086a -- packages/simulation/src packages/core/src ':!**/__tests__/**'
git show f9f086a:packages/core/src/character/validate.ts
git show f9f086a:packages/core/src/trial/state.ts
git show f9f086a:packages/core/src/world/npc.ts
git show f9f086a:packages/simulation/src/npc-life-week.ts
git show f9f086a:packages/simulation/src/__tests__/guard-bot-self.test.ts
git show f9f086a:packages/simulation/src/tile-trial-apply.ts
Get-FileHash -Algorithm SHA256 -LiteralPath 'C:/Users/Admin/.t3/local-drafts/a1-guard-bot/delivery/runner/a1-run.json' | Select-Object -ExpandProperty Hash
Get-Content -Raw -Encoding UTF8 'C:/Users/Admin/.t3/local-drafts/a1-guard-bot/delivery/runner/fix1-red.txt'
Get-Content -Raw -Encoding UTF8 'C:/Users/Admin/.t3/local-drafts/a1-guard-bot/delivery/runner/fix1-new-final.txt'
gh api --method GET repos/tanntran2000/Build-Settlement/git/blobs/21c969fa4976aca2b8b8bf7b6a7d219c90c5f025 --jq '.content'
gh api --method GET repos/tanntran2000/Build-Settlement/git/blobs/6adef294327c1d39b67844886d122bff613295bb --jq '.content'
gh api --method GET repos/tanntran2000/Build-Settlement/git/blobs/88e837da3f51a04e8aa669a9dc6997288e39e214 --jq '.content'
gh api --method GET repos/tanntran2000/Build-Settlement/git/blobs/dbb66408a8d64164ccd9eddd6605444f62a29971 --jq '.content'
gh api --method GET repos/tanntran2000/Build-Settlement/git/blobs/c837fa569fc627cbde1321020f01f4df2aa96564 --jq '.content'
gh api --method GET repos/tanntran2000/Build-Settlement/git/blobs/ee3ebf8bae585945ed66c6b07f061b47e5655cf6 --jq '.content'
gh api --method GET repos/tanntran2000/Build-Settlement/git/blobs/6b4f19047ad831447027c4ba4b458eb9f217e65e --jq '.content'
gh api --method GET repos/tanntran2000/Build-Settlement/git/blobs/33c12d78e8e26a97c4408b1bad9f769fd1e56b51 --jq '.content'
git grep -n -E 'expectedWeek|STALE_COMMAND' f9f086a -- packages/simulation/src/tile-trial-command.ts packages/simulation/src/tile-trial-apply.ts packages/simulation/src/world-npc-apply.ts packages/simulation/src/world-command.ts
git show f9f086a:packages/simulation/src/character-life-observation.ts
git show f9f086a:packages/simulation/src/world-npc-apply.ts
git diff --exit-code 242f3d3 7ec80fa -- docs/superpowers/specs/2026-12-15-a1-guard-bot-design.md
git diff 764f4c7 7ec80fa -- docs/superpowers/plans/2026-12-15-a1-guard-bot.md
git diff --exit-code 9482eab f9f086a -- packages/simulation/src/__tests__/guard-bot/commands.ts packages/simulation/src/__tests__/guard-bot-self.test.ts
gh pr view 136 --repo tanntran2000/Build-Settlement --json body
Get-FileHash -Algorithm SHA256 -InputStream ([IO.MemoryStream]::new([Convert]::FromBase64String(((gh api --method GET repos/tanntran2000/Build-Settlement/git/blobs/6adef294327c1d39b67844886d122bff613295bb --jq '.content') -join '')))) | Select-Object -ExpandProperty Hash
Get-FileHash -Algorithm SHA256 -InputStream ([IO.MemoryStream]::new([Convert]::FromBase64String(((gh api --method GET repos/tanntran2000/Build-Settlement/git/blobs/88e837da3f51a04e8aa669a9dc6997288e39e214 --jq '.content') -join '')))) | Select-Object -ExpandProperty Hash
Select-String -LiteralPath 'C:/Users/Admin/.t3/local-drafts/a1-guard-bot/delivery/runner/fix1-gates.txt','C:/Users/Admin/.t3/local-drafts/a1-guard-bot/delivery/runner/fix1-smoke.txt' -Pattern '^HEAD:','^Tree:','^Command:','^Exit code:','4,125|4125 passed|554 passed|201 passed' | ForEach-Object Line
git grep -n -i -E '10,253|10 253|7,977|Deep Mining never completed' origin/docs/a1-guard-bot -- docs/verification/a1-guard-bot-pr136/README.md 'docs/*PLAYTEST-RISK-REGISTER*'
git cat-file -e origin/docs/a1-guard-bot:docs/verification/a1-guard-bot-pr136/README.md
```

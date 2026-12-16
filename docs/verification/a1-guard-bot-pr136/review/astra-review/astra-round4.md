VERDICT: PASS

# Haven PR #136 · Astra independent review, round 4

R2b only. The round-3 P2 is closed. No new P1, P2 or P3 finding in this delta.

Reviewed 2026-12-16. Fetched branch `feat/a1-guard-bot` at `d642dda2e649e425a6e1a3ebd7b6cd3952ea0b25`, tree `6b302e07ddbec7b6f7bdb445ee3b2643b2d7858c`. Round-3 parent `bcf31a761389676cb7a190518e4db710a7f6ab91`. Base `2878e4d486afef1f4e3367dc7b40839ae58ce6e6`. Authority is Correction 8 in `b4e3542:docs/superpowers/plans/2026-12-15-a1-guard-bot.md:233–237`. Tân’s instruction was “Sửa nhỏ R2, Astra xem lại riêng R2 (Recommended)”.

## Closure evidence

Paths below are relative to `packages/simulation/src/__tests__/`. Line numbers refer to the reviewed head unless marked otherwise.

- **Forced attempt.** At `guard-bot/run.ts:109–115`, the runner derives the expected action from the frozen pre-command state, records a clone of the submitted command, and compares that clone before passing the mutable command to the executor. At `guard-bot/run.ts:134–146`, the captured boolean controls the stall increment. Three qualifying refusals produce P6 at the third attempt. The refusal probe at lines 117–128 does not increment the counter.
- **Regression on the parent.** At `guard-bot-fixes.test.ts:357–375`, twelve valid levies bring the city to revision 12. Three week-1 end commands each enter at revision 12, and the injected executor changes each to 11 before calling the real dispatcher. The parent’s comparison at `bcf31a7:guard-bot/run.ts:136` sees revision 11 and excludes all three. The finite tape then ends with a null failure. The Builder’s raw RED log confirms exactly that result at the first P6 assertion, line 371, with 16 prior cases passing and only R2b failing, Vitest exit 1. The corrected test requires P6 at step 15, zero weeks advanced, three attempts and zero acceptances. It checks both the recorded commands and the original tape.
- **Replay and control.** At `guard-bot-fixes.test.ts:376–386`, the test serializes and parses the fixture, installs the mutation on the dispatcher that replay actually calls, and expects the same step-15 P6 and intact tape. Version-1 P6 playback obtains its result by executing the recorded commands (`guard-bot/run.ts:89,196,204–213,235–236`). Restoring the dispatcher changes that same fixture’s outcome to one week advanced and no failure. The test checks the serialized fixture after each playback.
- **Ordinary refusals.** The predicate still compares the complete expected field set (`guard-bot/run.ts:39–48`). The existing control submits three revisions already stale at entry followed by the valid fourth action. It requires ordinary stale refusals at steps 13–15, four attempts, one acceptance and one week advanced (`guard-bot-fixes.test.ts:79–94`).
- **Delta and integrity.** The two-file diff adds 32 lines and removes zero in the fixes test. All 19,016 parent bytes are an exact prefix of the head blob, preserving the 16 previous tests and their helpers. The new case uses the existing 10,000 ms timeout (`guard-bot-fixes.test.ts:11,387`). The runner adds two lines and removes one. No timeout changed. Both changed blobs and the frozen self-test decode as strict UTF-8, end in LF and contain no CR or BOM. The frozen `guard-bot-self.test.ts` blob is 26,974 bytes, SHA-256 `dbd0c6aa615f0eac8ca8a1082348d0a2fbad374461bca4cc27fe34067ca42468`. The delta whitespace check exited 0.

The Builder’s precommit GREEN log records 17/17 fixes cases, exit 0. The committed-head gate log identifies the reviewed SHA and tree, seven exit codes of 0, and 4,131/4,131 unit tests. These are reads of existing execution evidence. This independent verdict covers the R2b source review. The separate Tester rerun is outside its scope.

## Reviewer commands

All inspection commands below exited 0. Git object reads and repository GETs supplied committed data. The fetched blob bytes were decoded in memory for the UTF-8, LF, BOM and prefix comparisons. Only the requested external draft was written.

```powershell
git fetch origin
git show -s --format='%H %T %P %s' d642dda origin/feat/a1-guard-bot bcf31a7 origin/main
git diff --numstat bcf31a7 d642dda
git diff --no-ext-diff bcf31a7 d642dda
Get-Content -Raw -Encoding UTF8 -LiteralPath 'C:/Users/Admin/.t3/local-drafts/a1-guard-bot/astra-review/astra-round3.md'
Get-Content -Raw -Encoding UTF8 -LiteralPath 'C:/Users/Admin/.t3/local-drafts/a1-guard-bot/delivery/FIX3-REPORT.md'
git grep -n -A 55 -i 'Correction 8' b4e3542 -- docs/superpowers/plans/2026-12-15-a1-guard-bot.md
git grep -n '^' d642dda -- packages/simulation/src/__tests__/guard-bot/run.ts
git grep -n -E '^it\(|^const TIMEOUT|^const realExecute|^afterEach|^function portable|^function returned' d642dda -- packages/simulation/src/__tests__/guard-bot-fixes.test.ts
git show d642dda:packages/simulation/src/__tests__/guard-bot-fixes.test.ts
git diff --check bcf31a7 d642dda
git diff --raw --no-abbrev 2878e4d...d642dda
Get-Content -Raw -Encoding UTF8 -LiteralPath 'C:/Users/Admin/.t3/local-drafts/a1-guard-bot/delivery/runner/fix3-red.txt','C:/Users/Admin/.t3/local-drafts/a1-guard-bot/delivery/runner/fix3-new.txt'
gh api --method GET repos/tanntran2000/Build-Settlement/git/blobs/f47373968dd13f67a91b497a02150a5269624475 --jq '.content'
gh api --method GET repos/tanntran2000/Build-Settlement/git/blobs/ea650c74cc24d82ef8dada965adbbef6b921b374 --jq '.content'
gh api --method GET repos/tanntran2000/Build-Settlement/git/blobs/88e837da3f51a04e8aa669a9dc6997288e39e214 --jq '.content'
gh api --method GET repos/tanntran2000/Build-Settlement/git/blobs/8e0375fa6d92ee9a7827a7d472f8d96d6e18b972 --jq '.content'
[BitConverter]::ToString([Security.Cryptography.SHA256]::Create().ComputeHash([Convert]::FromBase64String((gh api --method GET repos/tanntran2000/Build-Settlement/git/blobs/88e837da3f51a04e8aa669a9dc6997288e39e214 --jq '.content') -join ''))).Replace('-','').ToLowerInvariant()
Select-String -LiteralPath 'C:/Users/Admin/.t3/local-drafts/a1-guard-bot/delivery/runner/fix3-gates.txt' -Pattern '^HEAD:', '^Tree:', 'guard-bot-fixes.test.ts', '4131 passed', '^Exit code:' | Select-Object -ExpandProperty Line
Get-FileHash -Algorithm SHA256 -LiteralPath 'C:/Users/Admin/.t3/local-drafts/a1-guard-bot/astra-review/astra-round4.md'
```

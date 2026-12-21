# E2b.2 fix-1: TASK-11 P2 delivery

Steps 1-10 completed. The PR branch was fast-forward pushed; TASK-12 launch remains with T3 Claude on TUF.

- PR: https://github.com/tanntran2000/Build-Settlement/pull/146
- Builder: gpt-6.1-sol, xhigh; owner resumed with "tiep tuc di".
- Commit: `cba2b674e709cfb26cd7ca76d80d25b40fe41375`; tree: `a1132ace5cf36de7ed63fcad214ec5ec3c6b8628`.
- Parent: `ff34a58db1945ea26bbd87db3ede0a7718396cc2`; pinned timing base: `000cf9744f44da28df01acddae0e29151889d37e`.

## Change

A valid historical card with an id matching a later event no longer suppresses the later confrontation. The existing same-week card prevents duplicates; a new event uses the first unused id. The supplied hash-guarded script added two save/reload regression cases and preserved CRLF. No existing assertion or expected value changed, and no draw or threshold changed.

Initial W was clean on the required branch at `1db3bf9ee9ce2e31dcc02e6592f22bd3769692ba`; remote was `ff34a58db1945ea26bbd87db3ede0a7718396cc2`. The authorized `--ff-only` moved W to that remote head/tree `327e0f85072483db1e9c01e98c359db6688d4bd4`. Main remained `6183641ebbb7b2d5ee1e166b462cf6eda01eba44`.

Script SHA-256: `5ba2ad1ae0b45525c706e3b1029771e23d881ddaeb4e5daf3fc9404cc0c319ff` (matches the release). Per-file pre/post LF hashes and CRLF detection are recorded in `runner/e2b2-fix1-apply.txt`.

```text
 packages/simulation/src/__tests__/npc-ntr-behaviour.test.ts | 12 ++++++++++++
 packages/simulation/src/npc-ntr-week.ts                     |  6 ++++--
 2 files changed, 16 insertions(+), 2 deletions(-)
```

## Results

| Check | Result |
| --- | --- |
| Typecheck / lint | exit 0 / 0 |
| Focused | 342/342 in 7 files; 0 failed, 0 pending; behaviour 51/51 |
| Gates | 7/7 exit 0; architecture 154/154; unit 4635/4635 in 210 files |
| Full CI=1 smoke | 554/554; 554 passed (24.5m) |
| First-download | 208218 B gzip; cap 250000 B; Playwright expected=11, unexpected=0, skipped=0, flaky=0 |
| Quiet | round 1; mean 5.4%, peak 12%; limits 30/50; ports 4173/4174 free |

## Timing (milliseconds)

Full END_WEEK dispatch, 100 eligible NPCs per checkpoint, one cold sample, 32 warm-ups and 200 measured samples. Candidate timing passed on the first run with every warmed median strictly below 50 ms. No rerun, new timeout or threshold. The existing pinned base measurement (UTC 2026-12-19T07:59:09.411Z to 2026-12-19T07:59:32.280Z) was reused; candidate measurement UTC 2026-12-20T23:49:33.512Z to 2026-12-20T23:49:55.472Z. All three checkpoint input files were reused byte-for-byte by the unchanged measurement helper.

| Checkpoint | Build | Cold | Median | p95 | Max |
| --- | --- | ---: | ---: | ---: | ---: |
| S1 | base 000cf974 | 49.081 | 20.782 | 23.652 | 26.522 |
| S1 | fix-1 cba2b674 | 40.879 | 20.116 | 23.382 | 24.926 |
| S12 | base 000cf974 | 29.663 | 26.390 | 29.061 | 30.532 |
| S12 | fix-1 cba2b674 | 36.316 | 26.043 | 30.015 | 32.004 |
| B | base 000cf974 | 27.400 | 24.975 | 27.397 | 28.741 |
| B | fix-1 cba2b674 | 25.261 | 24.844 | 27.708 | 31.938 |

| Checkpoint | Input SHA-256 (both) | Base result SHA-256 | Fix-1 result SHA-256 |
| --- | --- | --- | --- |
| `S1` | `fe0e784d48b78b62c879240420664dba3a68d63d0fd80987ca0d430b1a5b00e0` | `3796bd2c318ad1361bf9ff8b65dc2a2b8b1e1d3fd30f07f022b01470731a567e` | `3796bd2c318ad1361bf9ff8b65dc2a2b8b1e1d3fd30f07f022b01470731a567e` |
| `S12` | `dd5e5e1e1a39674a2ae0dcb3c0a84def219d977206c75c7b3b03d6b8cc514fd9` | `09f12c50ba7c041cf077e4247b0b0b9f2c728e92be70662acaf688c0d1209c95` | `4dd53d227c8fa0c0429ea4ced4d7a5afa52dbfd3efedc705798eef3c0c5bd767` |
| `B` | `5e6bfc07cd875e9a1f5aa23fd930957dd2d48e7990d05a679e9b670e4f07881a` | `af90f99ad520e46b83e773884c8b8714c35c637b3810117416f2977d2cbb0386` | `7f3569e5c1c13ee6b455ee9c0515ce6146d096ebedaa86932ce455101024185a` |

Oracle SHA-256 before/after: `010bb061277f8e605b58be59c5a67b2f909a307bbe10a7a092e4956382070834` / `010bb061277f8e605b58be59c5a67b2f909a307bbe10a7a092e4956382070834`. The frozen oracle was not recaptured. Raw samples and full precision are in `e2b2-timing-base.json` and `e2b2-fix1-timing.json`; corresponding checkpoint input files are alongside them.

## Commands and full logs

Every implementation, test, commit, quiet, timing, gate, smoke, size and push command ran through the unchanged shared runner. Each log names its HEAD/tree, commands, full output, exit codes and UTC timestamps.

| Phase | Command | Exit | UTC start | UTC end |
| --- | --- | ---: | --- | --- |
| apply | `node C:/Users/ADMIN/.t3/local-drafts/p7e-e2b2/fix1-card-id.cjs C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p7e-e2b2` | 0 | 2026-12-20T23:46:57.368Z | 2026-12-20T23:46:57.437Z |
| typecheck | `npm run typecheck` | 0 | 2026-12-20T23:47:00.838Z | 2026-12-20T23:47:22.079Z |
| lint | `npm run lint` | 0 | 2026-12-20T23:47:25.346Z | 2026-12-20T23:47:35.686Z |
| focused | `npx vitest run packages/core/src/ntr/__tests__/npc-ntr-data.test.ts packages/simulation/src/__tests__/npc-ntr-week.test.ts packages/simulation/src/__tests__/npc-ntr-c14.test.ts packages/simulation/src/__tests__/npc-interaction-simple.test.ts packages/simulation/src/__tests__/guard-bot.test.ts packages/simulation/src/__tests__/guard-bot-self.test.ts packages/simulation/src/__tests__/npc-ntr-behaviour.test.ts --reporter=json --outputFile=C:/Users/ADMIN/.t3/local-drafts/p7e-e2b2/delivery/fix1-vitest.json` | 0 | 2026-12-20T23:47:45.886Z | 2026-12-20T23:49:02.127Z |
| commit | `git add -A -- packages/simulation/src/__tests__/npc-ntr-behaviour.test.ts packages/simulation/src/npc-ntr-week.ts` | 0 | 2026-12-20T23:49:13.617Z | 2026-12-20T23:49:13.670Z |
| commit | `git commit -F C:\Users\ADMIN\.t3\local-drafts\p7e-e2b2\fix1-commit-message.txt` | 0 | 2026-12-20T23:49:13.670Z | 2026-12-20T23:49:13.774Z |
| quiet | `powershell.exe -NoProfile -Command $s=@();for($i=0;$i -lt 5;$i++){Start-Sleep -Seconds 1;$c=Get-CimInstance Win32_PerfFormattedData_PerfOS_Processor -Filter "Name='_Total'";$s+=[double]$c.PercentProcessorTime};$l=@([System.Net.NetworkInformation.IPGlobalProperties]::GetIPGlobalProperties().GetActiveTcpListeners()|?{$_.Port -eq 4173 -or $_.Port -eq 4174}|%{$_.ToString()});[pscustomobject]@{samples=$s;listeners=$l}|ConvertTo-Json -Compress` | 0 | 2026-12-20T23:49:17.177Z | 2026-12-20T23:49:24.705Z |
| timing | `npm test -- packages/simulation/src/__tests__/npc-interaction-simple.test.ts --testNamePattern=across60` | 0 | 2026-12-20T23:49:31.513Z | 2026-12-20T23:49:55.524Z |
| gates | `git diff --check origin/main...HEAD` | 0 | 2026-12-20T23:50:00.619Z | 2026-12-20T23:50:00.685Z |
| gates | `npm run lint` | 0 | 2026-12-20T23:50:00.685Z | 2026-12-20T23:50:08.651Z |
| gates | `npm run typecheck` | 0 | 2026-12-20T23:50:08.652Z | 2026-12-20T23:50:28.064Z |
| gates | `npm run check:architecture` | 0 | 2026-12-20T23:50:28.064Z | 2026-12-20T23:50:31.989Z |
| gates | `npm run test:architecture` | 0 | 2026-12-20T23:50:31.989Z | 2026-12-20T23:50:48.955Z |
| gates | `npm test` | 0 | 2026-12-20T23:50:48.956Z | 2026-12-20T23:52:26.765Z |
| gates | `npm run build` | 0 | 2026-12-20T23:52:26.765Z | 2026-12-20T23:52:40.630Z |
| smoke | `npm run test:smoke` | 0 | 2026-12-20T23:52:48.406Z | 2026-12-21T00:17:21.610Z |
| size | `npx playwright test tests/e2e/first-download.spec.ts --reporter=json` | 0 | 2026-12-21T00:17:26.590Z | 2026-12-21T00:17:49.634Z |
| push | `git push -u origin feat/p7e-e2b2-ntr-behaviour` | 0 | 2026-12-21T00:18:03.328Z | 2026-12-21T00:18:06.087Z |
| push | `git ls-remote --heads origin feat/p7e-e2b2-ntr-behaviour` | 0 | 2026-12-21T00:18:06.088Z | 2026-12-21T00:18:07.906Z |

## Push and handoff

Verified remote ref after regular push:

```text
cba2b674e709cfb26cd7ca76d80d25b40fe41375	refs/heads/feat/p7e-e2b2-ntr-behaviour
```

W is retained at the tested head with dependencies for review. No deletion, cleanup, force push, rebase, stash, reset or extra merge was performed. The earlier owner HOLD had stopped before fix-1 began; execution resumed only after the relayed "tiep tuc di".

T3 Claude on TUF relays these files add/overwrite only into `carry-over/p7e-e2b2-local/` and handles the independent review launch separately. This Builder stops at step 10; no TASK-12 launch, merge or separate evidence branch.

Current fix-1 entry files: `FIX1-REPORT.md`, `FIX1-RESULTS.json`, `FIX1.patch`, `fix1-vitest.json`, `fix1-first-download.json`, `e2b2-fix1-timing.json` plus its three input files, and `runner/e2b2-fix1-*.txt`. Complete retained file inventory is in `FIX1-FILES.txt`. Existing GREEN and RED evidence is retained.

# P7-E E2b.1 TUF GREEN delivery

Head: `bbcdcf3e203af1c5c77bb33fd4280da0b1bc7bb1`  
Tree: `e1f88dd5cac803419677d8053b2a1fe8b623f72b`  
Base: `d1265edd102df4185ddf4a36d9517952ca05f367`  
Branch: `feat/p7e-e2b1-long-contact`  
Builder: gpt-6.1-sol / xhigh; 2026-12-19T03:04:04.207Z

Long contact uses pre-outcome Strangers Live, the own-post bonus, and the approved population-weighted manager-post rows. Venue/Slum weights and regular draws 1/2/3 remain unchanged.

Owner decisions, verbatim: "Duyệt cả 5 theo A"; "Duyệt gửi r5"; "Duyệt ngưỡng 30/50". Releases r2–r5 and the initial GREEN brief are in releases/.

## Results

| Check | Result | Raw evidence |
|---|---|---|
| Focused GREEN | 197/197 | runner/e2b1-green-r5.txt |
| Gates 1–7 at final head | all seven exit 0 | runner/e2b1-gates-r5.txt |
| Unit suite | 4,561/4,561 in 209 files | runner/e2b1-gates-r5.txt |
| Architecture tests | 154/154 | runner/e2b1-gates-r5.txt |
| Full smoke | 554 passed, CI=1 | runner/e2b1-smoke-r5.txt |
| First-download checks | 11 passed; 206873 B gzip < 250,000 B | runner/e2b1-size-r5.txt |
| Quiet | round 1; samples 11/7/13/14/10%; mean 11%, peak 14%; limits 30/50; ports free | runner/e2b1-quiet-r3.txt |
| Code push | remote equals final head | runner/e2b1-push.txt |

## Timing (ms)

32 warm-ups and 200 measured samples per checkpoint. Both warmed medians are below 50 ms; first attempt passed. The existing helper and frozen oracle were retained.

| Checkpoint | Cold | Median | p95 | Max |
|---|---:|---:|---:|---:|
| S1 | 54.216 | 26.122 | 29.232 | 32.592 |
| S12 | 30.356 | 31.041 | 34.730 | 38.804 |

S1 result SHA-256: `3796bd2c318ad1361bf9ff8b65dc2a2b8b1e1d3fd30f07f022b01470731a567e`  
S12 result SHA-256: `09f12c50ba7c041cf077e4247b0b0b9f2c728e92be70662acaf688c0d1209c95`

Raw samples and inputs: runner/e2b1-timing-r5.json and its S1/S12-input.json siblings.

## Scope and history

Two commits: `5024b400a8e6fb78c8a6cb5de24595f23ef7c5fa`, `bbcdcf3e203af1c5c77bb33fd4280da0b1bc7bb1`. The final range changes exactly the seven allowed paths. The second commit changes only the approved D001 read through unknown; its assertion is unchanged. That is the sole test edit after accepted RED. Focused tests ran before the second commit; the complete unit suite, gates, smoke and timing ran at the final committed head.

The original editor HOLD, CRLF oracle diagnostic, blocked PowerShell script, r4 oracle-repair transcript and failed r4 typecheck log are retained. The r4 repair restored only the tracked oracle bytes from Git with a one-command autocrlf override; Git config and the committed oracle blob did not change. Oracle SHA-256: `010bb061277f8e605b58be59c5a67b2f909a307bbe10a7a092e4956382070834`. Earlier timing and quiet logs remain historical evidence.

The build emitted a chunk-size warning and exited 0; first-download bytes satisfy the separately measured cap. No dependency, timeout, performance cap, frozen fixture, or E2b.2 behavior changed.

Code ref: `refs/heads/feat/p7e-e2b1-long-contact`. Evidence is to be committed/pushed to `refs/heads/evidence/p7e-e2b1-tuf`; its commit is reported separately to avoid a self-reference. No PR was opened; independent Tester review is pending.

Execution worktree is retained for review and follow-up. The original docs checkout and unrelated retained city worktree are untouched. No storage was reclaimed in this release.

Full machine-readable results: GREEN-RESULTS.json. Logs record commands, output, UTC times and exits.

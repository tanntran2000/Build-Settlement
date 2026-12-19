# E2b.1 setup + RED handback

**HOLD: 37 intended failures, 160 passing controls; baseline 168/168.** Builder **gpt-6.1-sol / xhigh**. No product edit, commit or push.

Open [RED-REPORT.md](delivery/RED-REPORT.md) for every expected/actual and assertion line. RED-RESULTS.json includes all statuses/source hashes; RED.patch is the two-file review diff.

| Item | Evidence |
|---|---|
| Binding | Brief 66d4b46; plan Correction 16 blob dae6040d5c7e7caa23465c446dda290a9df64e28 / SHA-256 838fbca88d9333d8add01eb2b9b406ee092697e8daab1e5b20475b8c352d01e1; owner "Duyệt cả 5 theo A" |
| Worktree | C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p7e-e2b1; feat/p7e-e2b1-long-contact; HEAD/base d1265edd102df4185ddf4a36d9517952ca05f367; tree f837c758c9c4b284ebe63e7e1d438ab4d3a4336f |
| Setup | npm ci via shared runner: exit0, 181 packages; no lockfile/allowScripts change. esbuild install-script warning did not prevent baseline/RED execution. |
| Baseline | delivery/baseline.json and runner/e2b1-baseline.txt: 168/168, exit0 |
| RED | delivery/red.json and full verbose log: 197 total, 37 intended assertion failures, 160 passing controls; Vitest1 / runner0 |

Only the two test paths changed within the exact seven-path allowlist. Five product blobs and the frozen oracle match HEAD. CRLF/no BOM and no blank EOF preserved. No full gates, smoke, build, timing or server.

Execution ruling: the brief’s explicit worktree path is not selectable through native handoff, which also detaches the session. The authorized git worktree command used the specified path/base. No delegate/new thread; other checkouts untouched.

Scripts retain reproducible test edits and evidence generation. All project executions used _shared/haven-run.cjs. Filesystem hashing/manifest verification is artifact bookkeeping. The extra verbose capture changed no code.

Prior p7e-e2b housekeeping/README and real manifest are refreshed. Retain root clone, unrelated city worktree, this E2b.1 RED worktree and prior zero-file junction residue. Reclaimed this turn 0 B.

SHA256SUMS.txt covers every file except itself, including scripts/config/logs/JSON/patch, generated after runner logs close.

**Next action (under two minutes): open delivery/RED-REPORT.md and review the failure summary.**

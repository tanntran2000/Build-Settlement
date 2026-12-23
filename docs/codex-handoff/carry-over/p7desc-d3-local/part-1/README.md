# P7-DESC D3 part 1

Head 05352b2b1365ad6ae1a0426a5416c96447a9879c; tree 8ca5866e667464f442f28464d43aa5975064affd; remote origin refs/heads/feat/p7desc-d3 equals head.

1. Relay REPORT.md and STATUS.json: RED/GREEN, seven gates and push are evidenced; smoke/size/timing remain PENDING.
2. Read BULLET-TO-TEST.md and INDEPENDENT-REVIEW.md for all 15 acceptance bullets and the independent verdict.
3. Verify SHA256SUMS.txt with evidence-tools/verify-manifest.ps1 (PowerShell 5.1, Get-FileHash and Join-Path; no Path.GetRelativePath). Every packet file except the manifest itself is listed.
4. Read ORCHESTRATOR-RULING.md: offline cut-offs are not failed attempts and use no repair. Part 2 will hold a fresh whole smoke-r2 and remaining measurements.

This is a static snapshot inside the existing delivery folder. Active or interrupted smoke output is retained outside this part-1 snapshot, so later log writes cannot invalidate these hashes. No trace.zip, email address or file >=5000000 B is included.

PowerShell invocation on this machine: powershell.exe -NoProfile -ExecutionPolicy Bypass -File evidence-tools/verify-manifest.ps1. This setting applies only to that verifier process. Node manifest readback also passes. One allowed evidence invocation repair was used; offline cut-offs consume none.

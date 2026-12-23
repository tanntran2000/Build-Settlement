# P7-DESC D3 part 2

Head 05352b2b1365ad6ae1a0426a5416c96447a9879c; tree 8ca5866e667464f442f28464d43aa5975064affd; remote origin refs/heads/feat/p7desc-d3 equals head.

1. Read REPORT.md and STATUS.json for all completed runtime results; read ../part-1/REPORT.md for RED/GREEN, seven gates and the 15-bullet acceptance map.
2. Read runner/smoke-r2.txt, first-download.json, end-week-timing.json and BALANCE-SUMMARY.json for raw evidence. SMOKE-HISTORY.md preserves the offline-run outcome without certifying it as a clean pass.
3. Verify this packet with powershell.exe -NoProfile -ExecutionPolicy Bypass -File evidence-tools/verify-manifest.ps1. The policy applies only to that verifier process; the script uses PowerShell 5.1 Get-FileHash/Join-Path, not Path.GetRelativePath. Node finalization reads back all entries as well.
4. Relay both part-1 and part-2 packets to the Orchestrator for cloud guard/review. No PR was opened on TUF.

Every packet file except SHA256SUMS.txt itself is listed. Verification logs written after finalization remain in ../remaining-order-runner so their ongoing writes cannot invalidate this packet.

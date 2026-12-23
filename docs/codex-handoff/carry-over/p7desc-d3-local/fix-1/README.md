# P7-DESC D3 fix-1

Head eb68fbe756ed7bd150711fddff3d963e2adb5fdf; tree ff81c5c79ebddecbe87cc125e5d7486ef0f5f124; base 05352b2b1365ad6ae1a0426a5416c96447a9879c; origin refs/heads/feat/p7desc-d3 equals head. Existing PR: https://github.com/tanntran2000/Build-Settlement/pull/157.

1. Read REPORT.md and STATUS.json for exact RED/GREEN, seven new-head gates, normal push and post-push size.
2. Read FIX1-AUDIT.md and TASK-29-review.md for the one-line validator fix, stronger rare-item pins, balance comment and deferred D5 UI finding.
3. Read d3-part-2/ for the preserved completed D3 smoke/timing/balance at 05352b2b1365ad6ae1a0426a5416c96447a9879c; those measurements carry forward by the fix brief. Full smoke at the fix head is cloud/CI work, not run on TUF.
4. Verify SHA256SUMS.txt with Node through the shared runner: run:<fresh-label> -- node evidence-tools/verify-checksums-fix1.cjs <absolute-delivery-folder>. The same Node verifier checks the nested d3-part-2 folder. Do not execute historical PowerShell instructions in that preserved packet; current checks are Node-only.
5. Relay this folder to the Orchestrator for exact-head cloud smoke/review. New-head source/test patches match the released trees; no new PR or force push.

The root manifest covers all packet files except itself, including the nested manifest. No trace.zip, email address or file >=5000000 B is included. Finalization runner logs live outside this packet.

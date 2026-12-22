# D1a delivery index

Pushed 59f64f5109c278fb449e4daa5fbff26fa94323e9 to refs/heads/feat/p7desc-d1a-condition-data; no PR. Read REPORT.md for exact-head results and RESULTS.json for machine-readable provenance. RED.patch contains the test-only base delta; FINAL.patch is the full six-file patch. runner/ holds unabridged command output, exit codes and UTC times. size-results.json is the actual Playwright JSON report; size-assets/ preserves its measured raw inputs with the unchanged measurement-script.ts. source-format.json pins preserved source formats and unchanged RED assertions. The run config, commit-message file and binding release/Correction1 are included.

All commands ran through the unchanged shared haven-run.cjs. author-green.mjs and validator-addition.txt are the actual product authoring input; package-evidence.mjs only collects existing evidence. These local files are outside the repository and never committed. SHA256SUMS.txt covers every delivery file except itself. No passing trace.zip or unrequested browser artifact was copied.

Next action (under1 minute): relay this delivery folder for the independent Tester pass.
# E4b delivery — compilation HOLD

Read RED-REPORT.md, then runner/e4b-red-typecheck.txt for the exact first failure. Base a098d4d962e27c52c590fdae30a208ff6441e96b. The pre-edit baseline passed39/39; the prepared RED has not run because typecheck exited1.

STEP0-CHECK.md and allowlist.json pin the approved15-path subset. RED.patch is the eight-file test-only diff; RED-EDIT.json retains original/current hashes and EOL/BOM. ORACLE.json proves the single approved r4 restore. RED-RESULTS.json is the machine-readable handoff. SHA256SUMS.txt covers every delivery file except itself.

Retain both E4a and E4b environments. No product edits, commit or push. Do not re-run the one-time author-red.cjs. Runner HOLD.txt remains active. Relay the parent p7e-e4b/ folder add/overwrite-only for the owner/Orchestrator release before further runner work.

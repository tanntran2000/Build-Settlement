# D1a Fix1 delivery index

Pushed f2d7ef36a29942bbd0e8bc7ee30486216addb443 to refs/heads/feat/p7desc-d1a-condition-data; existing PR152. Read REPORT.md and RESULTS.json. RED.patch shows the five regression cases before the fix; FINAL.patch shows the two-file delta from 59f64f5109c278fb449e4daa5fbff26fa94323e9. runner/ contains full commands, stdout/stderr, exits and UTC times. size-results.json and size-assets/ preserve the raw measurement and annotated inputs; measurement-script.ts is unchanged at the tested head.

The approved script, runner config, unchanged shared runner, UTF-8 LF commit message and binding releases are included. package-evidence.mjs only collects existing results; it runs no tests/builds. SHA256SUMS.txt covers every delivery file except itself. Passing trace.zip files were not copied.

Next action (under1 minute): relay this fix1 folder for independent verification.
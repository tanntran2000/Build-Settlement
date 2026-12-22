# P7-DESC D1c fix-1 delivery

Head 2d606fadaad33a3de147bddddb2e682a2e7ff289; tree a0bd194524911a4f59c968ebda958ca21c7bade8; fix base 3d6e032922eb8ea468fe1ad7c29f1b36b1f8a99c.
Remote: origin refs/heads/feat/p7desc-d1c-figure.
Existing PR: https://github.com/tanntran2000/Build-Settlement/pull/154.

1. Read REPORT.md for the two validation fixes, exact-head results, scope and handoff.
2. RED.patch and red-results.json show the released tests-only delta and the expected 38 failures / 28 passes before the product edit.
3. FINAL.patch contains only the two approved paths. The runner logs preserve commands, full output, exit codes, UTC times and tested hashes. first-download.json is the raw size-run JSON stdout.
4. SHA256SUMS.txt hashes every other delivery file after the final runner command. Delivery contains no email addresses or trace.zip; each file is below 5 MB.
5. Relay this folder under carry-over/p7desc-d1c-local/fix-1/ using add/overwrite only. PR #154 updates on the same branch.

# P7-DESC D1c delivery

Pushed head 3d6e032922eb8ea468fe1ad7c29f1b36b1f8a99c; tree 962f514d7053b42a1df6272576f696ac79c6447b; base 3bd5b84cf37014a1f41f80f71c6d64d154655430.
Remote: origin refs/heads/feat/p7desc-d1c-figure.

1. Read REPORT.md for the result, exact-head totals, acceptance mapping and the single packaging correction.
2. Read runner/d1c-red.txt and red-results.json for the three passing D1C04 cases before the product edit; RED.patch is the exact released tests-only patch.
3. Read runner/d1c-gates.txt, runner/d1c-smoke.txt and runner/d1c-size.txt for commands, full stdout/stderr, exit codes, UTC times and tested hashes. first-download.json is the raw JSON reporter stdout with the gzip annotation.
4. FINAL.patch contains all six committed paths. SHA256SUMS.txt hashes every other delivery file after the final runner command. No file may reach 5 MB, contain an email address or be trace.zip.
5. Relay this folder under carry-over/p7desc-d1c-local/ with add/overwrite only. The Builder opened no PR.
